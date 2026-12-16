---
title: 英語と日本語でガイドを書く
description: 2 つの Markdown ファイルを作り、言語を切り替えて、公開したガイドをタグから探します。
tags: [ドキュメント, 多言語]
sidebar:
  order: 2
---

[ローカルプレビュー](/ja/guides/getting-started/)を起動したまま、開発に参加する人がサーバーの URL を調べるための短いガイドを作ります。

## 対になるファイルを作る

`src/content/docs/` の中に、英語版を `guides/server-status.md`、日本語版を `ja/guides/server-status.md` として保存します。

ファイルの先頭で `---` と `---` に囲まれた設定を frontmatter と呼びます。Starlight が `title` をページの見出しとして表示するので、本文の見出しは `##` から始めます。

````md title="src/content/docs/guides/server-status.md"
---
title: Check the development server
description: Find the local preview URL.
draft: true
tags: [setup]
---

Run this command in the project directory.

```sh
pnpm dev:status
```

Open the URL in the output. If the server is stopped,
follow [Getting started](/guides/getting-started/).
````

````md title="src/content/docs/ja/guides/server-status.md"
---
title: 開発サーバーの状態を確認する
description: ローカルプレビューの URL を調べます。
draft: true
tags: [セットアップ]
---

プロジェクトのディレクトリで次のコマンドを実行します。

```sh
pnpm dev:status
```

表示された URL を開きます。サーバーが停止中なら
[起動手順](/ja/guides/getting-started/)を確認してください。
````

日本語版の本文では、リンク先も `/ja/` から始めると日本語のまま読み進められます。

## 下書きを確認する

1. 開発サーバーの `/guides/server-status/` を直接開きます。
2. 言語を日本語に切り替えます。URL が `/ja/guides/server-status/` に変わり、コマンドは同じままであることを確認します。
3. コマンドの下のリンクから日本語の起動手順を開けるか確かめます。

:::caution[下書きは両言語に設定する]
公開の準備ができるまで、両方のファイルに `draft: true` を指定します。英語版だけを公開すると、日本語版の下書きと同じ URL に英語版が表示されることがあります。`public/` の中身はビルド時に `dist/` にコピーされるので、非公開のファイルは置かないでください。
:::

## サイドバーとタグから探す

両方のファイルで `draft` を `false` に変更します。サイドバーの「ガイド」に記事が追加されたら、[ドキュメントのタグ検索](/ja/tags/)で「セットアップ」を選びます。英語に切り替えて「setup」でも試してください。タグ検索にはタグが 1 つ以上あるページが表示されます。下書きは開発中も検索結果に出ません。

リファレンスを作る場合は `src/content/docs/` 以下の `reference/` と `ja/reference/` を使います。どちらのグループもサイドバーに自動で反映されます。日付やタグの表示、サイドバーの並び順は[テンプレート設定](/ja/reference/configuration/)で確認できます。

## Notes で公開を知らせる

`project.features.notes` が有効なら、新しいガイドを紹介するノートを追加してみましょう。両言語の `notes/2026-09/welcome.md` が見本です。一覧の `notes/index.mdx` とタグ検索の `notes/tags.mdx` は両言語とも残しておきます。

1. `src/content/docs/notes/2026-12/server-guide.md` と `src/content/docs/ja/notes/2026-12/server-guide.md` を作ります。実際の記事では公開する年月に合わせてください。
2. 言語ごとにタイトル、説明、タグを設定し、`publishedAt` に同じ公開日を指定します。見本をコピーした場合は `slug` を固有のパスに書き換えるか、設定を削除します。
3. 同じ言語のガイドにリンクします。以下は日本語版の例です。

```md title="src/content/docs/ja/notes/2026-12/server-guide.md"
---
title: プレビューの確認手順を追加しました
description: サーバーを再起動せずにプレビューの URL を調べられます。
publishedAt: 2026-12-16
slug: ja/notes/server-guide
tags: [プロジェクト]
---

[開発サーバーの状態を確認する](/ja/guides/server-status/)で
現在の URL を調べる方法を紹介しています。
```

英語版では `slug: notes/server-guide` を指定し、`/guides/server-status/` にリンクします。公開先は `/notes/server-guide/` と `/ja/notes/server-guide/` です。ヘッダーの「Notes」を開き、記事が入った月を確認して、ノート専用のタグ検索も試してみてください。

## ページの形式を選ぶ

文章、コード、数式、図には `.md` を使えます。タブなどのコンポーネントを使う場合は `.mdx` を選びます。[コンテンツ表示サンプル](/ja/guides/showcase/)と[長文の表示サンプル](/ja/guides/reading-sample/)を見比べて、[本番ビルドを確認](/ja/guides/publishing/)しましょう。
