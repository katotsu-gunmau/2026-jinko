const X0 = -2;
const X_LAST = 2;
const THRESHOLD = 1e6;

function makeX(m, delta) {
  const x = new Array(m);
  x[0] = X0;
  x[m - 1] = X_LAST;

  for (let i = 1; i <= m - 2; i++) {
    x[i] = X0 + i * delta;
  }

  return x;
}

function makeS(x) {
  return x.map(v => (v - X0) / (X_LAST - X0));
}

function makeKnots(s) {
  const m = s.length;
  const xi = new Array(m + 3).fill(0);

  xi[0] = xi[1] = xi[2] = 0;

  for (let j = 1; j <= m - 3; j++) {
    xi[j + 2] = 0.5 * (s[j] + s[j + 1]);
  }

  xi[m] = xi[m + 1] = xi[m + 2] = 1;

  return xi;
}

function basisQuadratic(t, xi, m) {
  if (Math.abs(t - 1) < 1e-14) {
    const out = new Array(m).fill(0);
    out[m - 1] = 1;
    return out;
  }

  let N = new Array(m + 2).fill(0);

  for (let i = 0; i <= m + 1; i++) {
    N[i] = xi[i] <= t && t < xi[i + 1] ? 1 : 0;
  }

  for (let k = 1; k <= 2; k++) {
    const next = new Array(m + 2 - k).fill(0);

    for (let i = 0; i <= m + 1 - k; i++) {
      let v = 0;

      const den1 = xi[i + k] - xi[i];
      if (den1 !== 0) {
        v += ((t - xi[i]) / den1) * N[i];
      }

      const den2 = xi[i + k + 1] - xi[i + 1];
      if (den2 !== 0) {
        v += ((xi[i + k + 1] - t) / den2) * N[i + 1];
      }

      next[i] = v;
    }

    N = next;
  }

  return N.slice(0, m);
}

function makeA(m, delta) {
  const x = makeX(m, delta);
  const s = makeS(x);
  const xi = makeKnots(s);

  const A = [];

  for (let i = 0; i < m; i++) {
    A.push(basisQuadratic(s[i], xi, m));
  }

  return A;
}

function transpose(A) {
  const n = A.length;
  const p = A[0].length;
  const T = Array.from({ length: p }, () => new Array(n).fill(0));

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < p; j++) {
      T[j][i] = A[i][j];
    }
  }

  return T;
}

function matMul(A, B) {
  const n = A.length;
  const p = A[0].length;
  const q = B[0].length;

  const C = Array.from({ length: n }, () => new Array(q).fill(0));

  for (let i = 0; i < n; i++) {
    for (let k = 0; k < p; k++) {
      const aik = A[i][k];
      for (let j = 0; j < q; j++) {
        C[i][j] += aik * B[k][j];
      }
    }
  }

  return C;
}

function jacobiEigenvaluesSym(A) {
  const n = A.length;
  const B = A.map(row => row.slice());

  const maxIter = 100 * n * n;
  const tol = 1e-16;

  for (let iter = 0; iter < maxIter; iter++) {
    let p = 0;
    let q = 1;
    let maxOff = 0;

    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const v = Math.abs(B[i][j]);
        if (v > maxOff) {
          maxOff = v;
          p = i;
          q = j;
        }
      }
    }

    if (maxOff < tol) break;

    const app = B[p][p];
    const aqq = B[q][q];
    const apq = B[p][q];

    const angle = 0.5 * Math.atan2(2 * apq, aqq - app);
    const c = Math.cos(angle);
    const s = Math.sin(angle);

    for (let k = 0; k < n; k++) {
      if (k === p || k === q) continue;

      const bkp = B[k][p];
      const bkq = B[k][q];

      B[k][p] = B[p][k] = c * bkp - s * bkq;
      B[k][q] = B[q][k] = s * bkp + c * bkq;
    }

    B[p][p] = c * c * app - 2 * s * c * apq + s * s * aqq;
    B[q][q] = s * s * app + 2 * s * c * apq + c * c * aqq;
    B[p][q] = 0;
    B[q][p] = 0;
  }

  return B.map((row, i) => row[i]).sort((a, b) => a - b);
}

function cond2(A) {
  const At = transpose(A);
  const AtA = matMul(At, A);

  const eig = jacobiEigenvaluesSym(AtA);

  const lambdaMin = eig[0];
  const lambdaMax = eig[eig.length - 1];

  if (!(lambdaMin > 0) || !(lambdaMax > 0)) {
    return Infinity;
  }

  return Math.sqrt(lambdaMax / lambdaMin);
}

function isStable(m, delta, threshold = THRESHOLD) {
  const A = makeA(m, delta);
  const kappa = cond2(A);

  return {
    ok: Number.isFinite(kappa) && kappa <= threshold,
    kappa,
  };
}

function findSmallDelta(m, threshold = THRESHOLD) {
  /*
    x_0 = -2, x_{m-1} = 2 とし、
    すべての隣接間隔が delta 以上になるようにするため、
    delta の上限は

        delta <= 4 / (m - 1)

    とする。
  */
  const maxDelta = (X_LAST - X0) / (m - 1);

  let lo = 0;
  let hi = maxDelta;

  if (!isStable(m, hi, threshold).ok) {
    return {
      m,
      delta: null,
      kappa: null,
      maxDelta,
      status: "not found",
    };
  }

  for (let iter = 0; iter < 80; iter++) {
    const mid = 0.5 * (lo + hi);
    const { ok } = isStable(m, mid, threshold);

    if (ok) {
      hi = mid;
    } else {
      lo = mid;
    }
  }

  const { kappa } = isStable(m, hi, threshold);

  return {
    m,
    delta: hi,
    kappa,
    maxDelta,
    status: "ok",
  };
}

const results = [];

for (let m = 4; m <= 15; m++) {
  results.push(findSmallDelta(m, THRESHOLD));
}

console.table(results);
