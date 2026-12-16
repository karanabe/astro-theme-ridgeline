---
draft: false
title: はじめに
description: 手元でサイトを起動し、プロジェクト名や配色を変更して、公開用のファイルを作成します。
publishedAt: 2026-08-30
updatedAt: 2026-12-16
tags:
  - セットアップ
  - 初心者
sidebar:
  order: 1
---

このテンプレートから作成したリポジトリを開き、`package.json` があるディレクトリで作業します。

:::note[公開前の確認]
公開前にサンプル名の「Ridgeline」、テンプレートのリポジトリ URL、サイト URL を自分のプロジェクトのものに変更してください。
:::

## 依存関係をインストールする

Node.js 22.12.0 以降と [pnpm](https://pnpm.io/) を使います。

```sh title="ターミナル"
pnpm install
pnpm dev
```

開発サーバーはバックグラウンドで動作します。ターミナルに表示された URL を開き、日本語版はパスに `/ja/` を指定して確認します。状態確認、ログ表示、停止には `pnpm dev:status`、`pnpm dev:logs`、`pnpm dev:stop` を使います。

## プロジェクト情報を設定する

`astro.config.mjs` を開き、`project` オブジェクトの値を変更します。

```js title="astro.config.mjs"
const project = {
  title: 'Acme CLI Docs',
  description: 'Command-line tools for dependable release automation.',
  repository: 'https://github.com/acme/acme-cli',
  site: 'https://docs.acme.example',
  features: {
    notes: true,
  },
};
```

プロジェクト情報は、ブラウザーのタイトル、説明メタデータ、正規URL、サイトマップ、GitHubリンク、編集リンクに使われます。Notesセクションが不要なプロジェクトでは、`features.notes` を `false` にしてください。

両言語のヘッダーに `project.title` が表示されます。`editLink.baseUrl` の `master` を対象のブランチ名に変更し、`public/favicon.svg` を自分のロゴに差し替えてください。

## アクセントカラーを選ぶ

`src/styles/theme.css` の先頭付近にある `--project-accent-hue` だけを変更します。

```css title="src/styles/theme.css"
:root {
  --project-accent-hue: 215; /* blue */
}
```

ライト・ダーク両方の配色、ナビゲーションのハイライト、リンク、ランディングページの装飾が、この色相から生成されます。

## サンプルコンテンツを置き換える

まず `src/content/docs/index.mdx` と `src/content/docs/ja/index.mdx` で、トップページの見出し、説明、リンクを編集します。[テンプレート設定](/ja/reference/configuration/)で表紙の画像やナビゲーションの設定箇所を確認できます。

英語はサイトのルートで公開されます。日本語は `src/content/docs/ja/` 内に同じ相対パスで配置します。

```text title="対応する翻訳ページ"
src/content/docs/guides/installation.md
src/content/docs/ja/guides/installation.md
```

通常のコンテンツには `.md`、StarlightやAstroのコンポーネントが必要なページには `.mdx` を使います。言語切り替えで対応ページを結べるよう、ファイル名を揃えてください。

## 公開前にビルドする

```sh title="ターミナル"
pnpm build
```

静的な出力は `dist/` に生成されます。本番ビルドでは、両言語の検索インデックスも作成されます。

:::tip[表示をまとめて確認する]
置き換える前に[コンポーネントとコードの表示サンプル](/ja/guides/showcase/)を開いてください。文字組み、余白、ナビゲーション、シンタックステーマ、よく使う記法を1ページで確認できます。
:::
