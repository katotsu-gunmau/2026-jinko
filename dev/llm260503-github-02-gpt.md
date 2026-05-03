# prompt to gpt

はい。おそらく **GitHub Pages** のことです。
GitHub のリポジトリ内に置いた **HTML / CSS / JavaScript** を、そのままウェブサイトとして公開できます。GitHub 公式にも、GitHub Pages は HTML・CSS・JavaScript ファイルをリポジトリから公開する静的サイトホスティングサービスだと説明されています。([GitHub Docs][1])

## JavaScript は動きますか？

**動きます。**

たとえば、以下のような構成なら普通にブラウザ上で JavaScript が実行されます。

```text
my-demo/
├── index.html
├── style.css
└── script.js
```

ただし重要なのは、GitHub Pages は基本的に **静的サイト用** です。
つまり、ブラウザ側で動く JavaScript は動きますが、サーバ側で動く Node.js、Python、PHP、データベース処理などはそのままでは動きません。GitHub Pages は静的ファイルを公開する仕組みです。([GitHub Docs][2])

したがって、たとえば先生が作っているような

```text
07.html
09.html
```

のような **HTML + JavaScript のデモ** は、GitHub Pages にかなり向いています。

---

## 一番シンプルなやり方

たとえば `gradient-demo` というリポジトリを作るとします。

### 1. GitHub で新しいリポジトリを作る

GitHub で新規リポジトリを作ります。

例：

```text
gradient-demo
```

公開用なら Public にしておくのが簡単です。

---

### 2. リポジトリにファイルを置く

たとえば、最低限これを置きます。

```text
index.html
```

中身の例：

```html
<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <title>Gradient Demo</title>
</head>
<body>
  <h1>Gradient Demo</h1>

  <button id="btn">Click</button>
  <p id="message"></p>

  <script>
    document.getElementById("btn").addEventListener("click", () => {
      document.getElementById("message").textContent =
        "JavaScript is running!";
    });
  </script>
</body>
</html>
```

これだけでも JavaScript の動作確認ができます。

---

### 3. GitHub Pages を有効にする

リポジトリ画面で、

```text
Settings
→ Pages
→ Build and deployment
→ Source: Deploy from a branch
→ Branch: main
→ Folder: /root
→ Save
```

のように設定します。

GitHub 公式ドキュメントでも、リポジトリを作成し、Pages の公開元を設定してサイトを公開する流れが説明されています。([GitHub Docs][2])

---

### 4. 公開 URL にアクセスする

しばらくすると、次のような URL で見られます。

```text
https://ユーザー名.github.io/リポジトリ名/
```

たとえば GitHub ユーザー名が `katotsu`、リポジトリ名が `gradient-demo` なら、

```text
https://katotsu.github.io/gradient-demo/
```

のようになります。

---

## 複数の HTML デモを置く場合

いまの用途なら、こういう構成がよさそうです。

```text
gradient-demo/
├── index.html
├── 07.html
├── 09.html
├── 10.html
├── js/
│   └── common.js
└── css/
    └── style.css
```

`index.html` を目次ページにして、

```html
<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <title>Optimization Demos</title>
</head>
<body>
  <h1>Optimization Demos</h1>

  <ul>
    <li><a href="./07.html">1D Gradient Descent</a></li>
    <li><a href="./09.html">Gradient Vector Demo</a></li>
    <li><a href="./10.html">2D Gradient Descent on Surface</a></li>
  </ul>
</body>
</html>
```

のようにしておくと便利です。

公開後は、たとえば

```text
https://ユーザー名.github.io/gradient-demo/07.html
https://ユーザー名.github.io/gradient-demo/09.html
```

のように直接アクセスできます。

---

## 注意点

GitHub Pages で動くのは、基本的に次のようなものです。

```text
HTML
CSS
JavaScript
画像
SVG
JSON
WebAssembly
```

一方で、次のようなものは普通のサーバのようには動きません。

```text
Node.js サーバ
Python Flask / Django
PHP
MySQL / PostgreSQL
ファイル書き込みを伴う処理
ユーザーごとのログイン処理
```

なので、**教育用の JavaScript デモを公開する用途にはかなり向いている**一方、**サーバ側で計算して結果を返すアプリ**には向きません。

今回の勾配降下法デモのように、ブラウザ内で JavaScript が計算して、Canvas や SVG や Plotly などで描画するタイプなら問題なく使えます。

[1]: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages?utm_source=chatgpt.com "What is GitHub Pages?"
[2]: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site?utm_source=chatgpt.com "Creating a GitHub Pages site"

