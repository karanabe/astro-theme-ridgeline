---
title: Write a bilingual guide
description: Create two Markdown files, switch between translations, and find your published guide by tag.
tags: [documentation, multilingual]
sidebar:
  order: 2
---

Start the [local preview](/guides/getting-started/) and leave it running. You'll add a short guide that helps a contributor find the development server's URL.

## Create matching files

Under `src/content/docs/`, save the English example as `guides/server-status.md` and the Japanese example as `ja/guides/server-status.md`.

The block between the two `---` lines is frontmatter. Starlight uses the `title` as the page heading, so start any sections in the body at `##`.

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

The link in the Japanese body also starts with `/ja/` so the reader stays in Japanese.

## Preview the drafts

1. Open `/guides/server-status/` directly on your development server.
2. Switch to Japanese. Check that the address changes to `/ja/guides/server-status/` and the command stays the same.
3. Follow the link below the command. It should open the Japanese setup guide.

:::caution[Keep both versions in draft]
Set `draft: true` in both files until they're ready. A published English page can appear at the URL of a draft Japanese translation. Keep private files outside `public/` because the build copies its contents to `dist/`.
:::

## Make the guide discoverable

Change `draft` to `false` in both files. Check the **Guides** sidebar and select **setup** in [documentation tags](/tags/). Switch to Japanese and try **セットアップ**. The tag list only includes pages with at least one tag and hides drafts even during development.

For a reference page, use `reference/` and `ja/reference/` under `src/content/docs/`. Both sidebar groups update automatically. See [template configuration](/reference/configuration/) for dates, tag display, and sidebar order.

## Add a dated update with Notes

If `project.features.notes` is enabled, try announcing your new guide. Use the two `notes/2026-09/welcome.md` files as models. Keep `notes/index.mdx` and `notes/tags.mdx` in both languages.

1. Create `src/content/docs/notes/2026-12/server-guide.md` and `src/content/docs/ja/notes/2026-12/server-guide.md`. Use the month of publication for your own files.
2. Give each note its own title, description, and tags. Set `publishedAt` to the publication date in both files. Replace any copied `slug` with a unique path or remove it.
3. Link to the new guide in the same language. Here's an example for the English file.

```md title="src/content/docs/notes/2026-12/server-guide.md"
---
title: New guide to the local preview
description: Find the preview URL without restarting the server.
publishedAt: 2026-12-16
slug: notes/server-guide
tags: [project]
---

[Check the development server](/guides/server-status/)
to find the current URL.
```

For Japanese, use `slug: ja/notes/server-guide` and link to `/ja/guides/server-status/`. The resulting URLs are `/notes/server-guide/` and `/ja/notes/server-guide/`. Open **Notes** in the header to check the month and try its separate tag search.

## Choose a page format

Use `.md` for prose, code, equations, and diagrams. Use `.mdx` for components such as tabs. Compare the [content showcase](/guides/showcase/) with the [long-form reading sample](/guides/reading-sample/), then [check the production build](/guides/publishing/).
