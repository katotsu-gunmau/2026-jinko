# prompt to codex

javascript の helloworld みたいなの作って。
01.html っていう名前で。

https://ts.inf.gunma-u.ac.jp/katolab1/26/26.05/26.05.02/01.html

---

つぎに 02.html を書き換えます。

以下の matlab コードを考えます。

fh_feaext = @(tea1)[ sin(3 * tea1); cos(0.8 * tea1); tea1.^2; ones(1,numel(tea1))];
w_orac  = [4,1,-1.5,0.0]';
fh_orac = @(tea1)w_orac'*fh_feaext(tea1); 
nfeas   = numel(w_orac);

teas_grid = -3:0.01:3; 
ys_grid = fh_orac(teas_grid);

これを javascript で実行したい。
さらに ( teas_grid, ys_grid ) の曲線をプロットしたい。

---

javascript 内で、線形連立方程式は解けますか？

---

たとえば、math.js をブラウザから使う場合は、
まずどこかからダウンロードすればいいですか？

---


$(t_{i},y_{i})$ $(i=1,\dots,5)$ を適当に生成します。
Gaussian process を使って、この5点をだいたいつなぐ
ような関数を作り出してプロットしたいです。
その際に連立方程式を解くことになると思います。
係数行列が特異にならないよう、正則化してください。

まずはその理論を 03.md に markdown で書いてください。

---

03.html に移動します。

$(t_{i},y_{i})$ $(i=1,\dots,n)$ を考えます。
$n=5$ とします。

$t_{i} = i-3$ $y_{i}=0.25t_{i}^{2}$ と設定します。
これから、
$\bm{k}(t) = \left[ \kappa(t,t_{1},\dots,\kappa(t,t_{n}\right]^\top$
とし、
$\mu(t) = \bm{k}(t)^\top\bm{\alpha}$ 
とします。
$\bm{\alpha}$ の値は gaussian process で
決定することにします。

$(t_{i},y_{i})$ および $(t,\mu(t))$ をプロットしてください。

---

04.html に移動します。

$m\in\mathbb{N}$ とする。$n=2$ とする。$i=0,1,\dots,m-1$ に対して$(x_{i},y_{i})\in\mathbb{R}\times\mathbb{R}$ とする。$x_{0}<x_{1}<\dots<x_{m-1}$ とする。$\tau:[x_{0},x_{m-1}]\to[0,1]$を
$$
\tau(x) := 
\frac{x-x_{0}}{x_{m-1}-x_{0}}
$$
し、$t_{i} := \tau(x_{i})$とする。$g:[0,1]\to\mathbb{R}$ を
$$
g(t) := \sum_{i=0}^{m-n-2}y_{i}b_{i,n}(t)
$$
とする。$b_{i,n}(t)$ は B-スプライン基底関数である。
\[
b_{j,0}(t) :=
\begin{cases}
1 & \text{if } t_j \le t < t_{j+1},\\
0 & \text{otherwise},
\end{cases}
\qquad
j = 0,\ldots,m-2
\]

\[
b_{j,k}(t) :=
\frac{t-t_j}{t_{j+k}-t_j} b_{j,k-1}(t)
+
\frac{t_{j+k+1}-t}{t_{j+k+1}-t_{j+1}} b_{j+1,k-1}(t),
\qquad
j = 0,\ldots,m-k-2.
\]

$m=5$ として、$(x_{i},y_{i})\in[-2,2]\times[-1,2]$ を適当に設定して、これらの点と B-スプライン曲線をプロットしてください。
$x_{0}=-2$, $x_{m-1}=2$ とします。

---
