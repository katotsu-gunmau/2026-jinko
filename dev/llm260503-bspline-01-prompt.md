# prompt to gpt

数式交じりの画像を OCR できますか？
できるなら添付画像を markdown にしてスニペットに入れて。

---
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

$f$ を $g$ と $\tau$ の合成関数とする：
$$
f(x) = g(\tau(x)). 
$$

この B-spline 曲線の性質を知りたいです。
* $f(x_{0})=0$ ですか？
* $f(x_{m-1})=0$ ですか？

---

ほしいのは clamped B-spline です。
$g$ の定義をこれに書き換えてください。

---
