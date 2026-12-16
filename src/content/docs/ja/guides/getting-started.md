---
draft: false
title: はじめに
description: Ridgeline を手元で起動し、プロジェクト名とロゴを設定して、英語と日本語のトップページを作ります。
publishedAt: 2026-08-30
updatedAt: 2026-12-17
tags:
  - セットアップ
  - 初心者
sidebar:
  order: 1
---

このサイト自体がテンプレートの使用例です。言語を切り替えると、このガイドの英語版を読めます。[トップページ](/ja/)でテーマを切り替えると、表紙の風景が昼と夜で変わります。

## テンプレートを取得する

Git、[Node.js](https://nodejs.org/) 22.12.0 以降、[pnpm](https://pnpm.io/installation) を用意します。[テンプレートのリポジトリ](https://github.com/karanabe/astro-theme-ridgeline)を試すには、プロジェクトを保存したいディレクトリで次のコマンドを実行します。

```sh title="ターミナル"
git clone https://github.com/karanabe/astro-theme-ridgeline.git
cd astro-theme-ridgeline
```

自分のプロジェクトで使う場合は、テンプレートからリポジトリを作成し、そちらをクローンしてください。以降のコマンドは `package.json` があるディレクトリで実行します。

## 両言語のページを確認する

```sh title="ターミナル"
pnpm install
pnpm dev
```

ターミナルに表示された URL を開きます。既定の URL は `http://localhost:4321/` です。英語版は `/`、日本語版は `/ja/` で開けます。スマートフォンではメニューから言語とテーマを切り替えられます。

開発サーバーはバックグラウンドで動作します。起動したままファイルを編集できます。

| 操作 | コマンド |
| --- | --- |
| 起動状態と URL を確認する | `pnpm dev:status` |
| ページが開かないときにログを読む | `pnpm dev:logs` |
| 作業が終わったら停止する | `pnpm dev:stop` |

## プロジェクト情報を設定する

`astro.config.mjs` の先頭付近にある `project` オブジェクトを編集します。以下の名前、説明、URL は記入例です。`repository` にはドキュメントを管理するリポジトリ、`site` にはサイトの公開先を指定してください。

```js title="astro.config.mjs"
const project = {
  title: 'Acme CLI Docs',
  description: 'Install and use the Acme command-line tools.',
  repository: 'https://github.com/acme/acme-cli',
  site: 'https://docs.acme.example',
  features: {
    notes: true,
  },
};
```

- `editLink.baseUrl` のブランチ名を既定のブランチに合わせます。たとえば `main` なら、`/edit/master/` を `/edit/main/` に変更します。
- 日付付きのお知らせが不要なら `features.notes` を `false` にします。トップページの Notes へのリンクが[ドキュメントのタグ検索](/ja/tags/)に切り替わります。
- `package.json` の `name` を変更し、`public/favicon.svg` を自分のロゴに差し替えます。

両言語のページを再読み込みし、ヘッダーの名前とロゴを確認します。GitHub アイコンとこのページの編集リンクから、自分のリポジトリが開くことも確かめます。

## 表紙をカスタマイズする

`src/content/docs/index.mdx` と `src/content/docs/ja/index.mdx` を一緒に編集します。ヘッダーには共通の `project.title` が表示されます。トップページの文言は言語ごとに設定できます。

1. ページの `title` と `description` を翻訳し、`hero.title` と `hero.tagline` を設定します。たとえば `Acme <span>CLI</span>` と書くと、2 行目に「CLI」がアクセントカラーで表示されます。
2. `hero.actions` のボタンと、その下の `SectionLink` の文言とリンク先を変更します。日本語版では対応する `/ja/` 以下のページにリンクします。
3. `src/styles/theme.css` の既存の `:root` にある `--project-accent-hue` を変更します。ここでは既定の青（`226`）を紫に変えてみます。

```css title="src/styles/theme.css"
:root {
  --project-accent-hue: 258;
}
```

ライト・ダーク両モードでリンクとボタンの見やすさを確認します。イラストの色は変わりません。風景の差し替えやナビゲーションの変更方法は[テンプレート設定](/ja/reference/configuration/)にまとめています。

## 最初のページを追加する

[英語と日本語でガイドを書く](/ja/guides/writing-pages/)の手順で、対になる Markdown ファイルを作成します。[コンテンツ表示サンプル](/ja/guides/showcase/)には、ページにコピーして使えるタブ、数式、図の記述例があります。

`pnpm build` を実行すると `dist/` に静的サイトが生成されます。公開前に[本番ビルドのプレビューと公開設定](/ja/guides/publishing/)を確認してください。
