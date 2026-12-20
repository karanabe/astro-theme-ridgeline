---
draft: false
title: テンプレート設定
description: スターター導入時に変更するファイルと設定の一覧です。
publishedAt: 2026-08-30
updatedAt: 2026-12-20
tags:
  - 設定
  - リファレンス
sidebar:
  order: 1
---

初めて設定する場合は、[はじめに](/ja/guides/getting-started/)の手順に沿って進めてください。設定は以下のソースファイルで変更します。`dist/` と `.astro/` はビルド時に Astro が再生成します。

## プロジェクト設定

`astro.config.mjs` の先頭付近に `project` オブジェクトがあり、`starlight()` の中に `editLink` があります。

| 設定 | 反映先 |
| --- | --- |
| `project.title` | 両言語共通のヘッダー名とブラウザーのタイトル |
| `project.description` | サイトの既定の説明文 |
| `project.repository` | GitHub リンクと編集リンクのベース URL |
| `editLink.baseUrl` | ブランチ名を含む編集用 URL。初期設定のブランチは `master` |
| `project.site` | 正規 URL、サイトマップの各項目、`robots.txt` 内のサイトマップ URL に使う公開先 |
| `project.features.notes` | Notes のナビゲーション、ページ、検索対象。初期設定では有効 |

シェルまたはホスティング先のビルド環境で `SITE_URL` を設定すると、その値が `project.site` より優先されます。`SITE_URL` が未設定または空欄の場合は `project.site`（初期値は `https://docs.example.com`）を使います。この設定ファイルは `.env` を読み込みません。

## 表紙と配色

- **ロゴ**　`public/favicon.svg` をヘッダーとブラウザーのタブに使います。
- **トップページ**　`src/content/docs/index.mdx` と `src/content/docs/ja/index.mdx` で `hero.title`、`hero.tagline`、`hero.actions` と `SectionLink` のカードを設定します。見出しの一部を `<span>` で囲むと、2 行目にアクセントカラーで表示されます。`<wbr>` で、画面が狭いときに折り返せる位置を指定できます。
- **アクセントカラー**　`src/styles/theme.css` の `--project-accent-hue` に色相を指定します。青は `226`（既定値）、紫は `258`、ピンクは `330`、緑は `160`、オレンジは `28` です。
- **風景**　`src/assets/` の `ridge-day.png` と `ridge-night.png` を差し替えます。720 × 270 ピクセルの画像が表紙とデスクトップのサイドバー下部に表示されます。左側は見出しのために空け、スマートフォンでも見せたい部分を右側に置きます。両テーマの `--project-sky` と `--project-landscape` を新しい背景色と画像パスに合わせます。各セクションのアイコンは同じディレクトリの `guide.svg`、`terminal.svg`、`notes.svg` です。

## ナビゲーション

`astro.config.mjs` の `sidebar` 配列は、`guides/` から「ガイド」を、`reference/` から「リファレンス」を自動生成します。読む順番が決まっている場合は、各ページの frontmatter に `sidebar.order` を指定します。数値が小さい順に並びます。`sidebar.hidden: true` で一覧からリンクを外せます。ページ自体は公開 URL から開けます。

グループを増やすには、`src/content/docs/tutorials/` と `src/content/docs/ja/tutorials/` に対になるページを作り、`sidebar` に次の項目を追加します。

```js title="astro.config.mjs"
{
  label: 'Tutorials',
  translations: { ja: 'チュートリアル' },
  items: [{ autogenerate: { directory: 'tutorials' } }],
},
```

`src/components/PrimaryNavigation.astro` がヘッダーとモバイルメニューのリンクを管理します。モバイルではメニューからテーマと言語も変更できます。[Starlight 0.42 のモバイルメニュー](https://github.com/withastro/starlight/blob/main/packages/starlight/CHANGELOG.md#0420)は Popover API を使います。Chrome または Edge 116 以降、Firefox 125 以降、Safari 17 以降を使用してください。

目次にはデスクトップ、モバイルともに H2 から H4 までが表示されます。範囲は `astro.config.mjs` の `tableOfContents.minHeadingLevel` と `tableOfContents.maxHeadingLevel` で変更できます。

## 言語ごとの配置

英語版はサイトのルートにあります。Starlight は `ja/` 以下で同じパスを持つページを日本語版として扱います。

```text
/guides/getting-started/     → src/content/docs/guides/getting-started.md
/ja/guides/getting-started/  → src/content/docs/ja/guides/getting-started.md
```

ファイルを移動すると URL が変わることがあります。パスを維持したい場合は `guides/setup` と `ja/guides/setup` のように各言語の `slug` を指定します。公開済みの URL を変更する場合は、リンクを更新し、両言語の旧 URL に [Astro のリダイレクト](https://docs.astro.build/ja/guides/routing/#リダイレクトの設定)を設定します。

## ページのfrontmatter

すべてのページにタイトルと、検索結果向けの簡潔な説明を書きます。公開日、更新日、タグ、サイドバーの表示順は任意です。このテンプレートでは `src/content.config.ts` で [Starlight の frontmatter](https://starlight.astro.build/ja/reference/frontmatter/) を拡張しています。

```yaml
---
title: CLIをインストールする
description: macOS、Linux、WindowsにCLIをインストールします。
draft: false
publishedAt: 2026-08-20
updatedAt: 2026-08-28
tags:
  - インストール
  - CLI
sidebar:
  order: 2
---
```

`draft` には `true` または `false` を指定します。省略時は `false` です。Markdown・MDXの各ページに `draft: true` を設定すると、その内容は本番ビルドの `dist/` に出力されず、ページ、サイトマップ、Pagefind検索、自動生成ナビゲーション、Notesの記事一覧と月別アーカイブ、タグ検索から除外されます。`pnpm dev` では下書きのURLを直接開いてプレビューできます。Notesの記事一覧とタグ検索では開発中も下書きを表示しません。`draft: false` に戻すと、次回ビルドから公開されます。

すべての言語で非公開にするには、各翻訳にも `draft: true` を設定してください。英語版が公開されている場合、日本語の下書きと同じURLに英語版がフォールバックとして出力されることがあります。`public/` のファイルは常に `dist/` にコピーされるため、非公開のファイルはこのディレクトリに置かないでください。

`description` は、ヒーローのないページでタイトルの下に表示されます。本文に入る前に内容が伝わる短い説明にしてください。

`publishedAt` と `updatedAt` にはISO形式の日付を指定します。通常のページでは、日付やタグがある場合に説明の下へ小さなメタデータ行を表示します。日付は `updatedAt` を優先し、未指定の場合は `publishedAt` を使います。ページの言語に合わせて表示し、タイムゾーンによる日付のずれを避けるためUTCで整形します。

各言語の `updatedAt` には、そのページの内容を最後に大きく変更した日付を設定します。サイトマップの `<lastmod>` には UTC の日付を `YYYY-MM-DD` 形式で出力します。`updatedAt` が未指定または空欄のページではタグを省略します。

タグは3件まで直接表示します。4件以上は件数の表示に折りたたみ、ポインターやキーボードで開いて確認できます。日付とタグがないページやsplashページでは、メタデータ行を表示しません。日付とタグはHTMLのメタデータにも出力します。

`template: splash` は、ランディングページのように横幅が必要なページだけに使います。通常のドキュメントページは、左右のナビゲーションを利用できる標準レイアウトのままにします。

## Notes

`astro.config.mjs` で `project.features.notes` を `false` にすると、Notes のヘッダーリンク、ページ、専用タグ検索、Pagefind の検索対象が除外されます。トップページにはドキュメントのタグ検索へのリンクが表示されます。ソースファイルは残るので、`true` に戻すと再び利用できます。

[ノートの記述例](/ja/guides/writing-pages/#notes-で公開を知らせる)を参考に、英語版は `src/content/docs/notes/YYYY-MM/`、日本語版は `src/content/docs/ja/notes/YYYY-MM/` に保存します。ファイル名は `welcome.md` のような短い名前で構いません。URL から年月を省くには `slug` を設定します。

| 設定やファイル | 動作 |
| --- | --- |
| `src/lib/notes.ts` | `publishedAt` を基準に月別にまとめ、新しい順に並べます。公開日がなければ `updatedAt` を使い、どちらもなければ「日付なし」に分類します。 |
| `src/components/NotesIndex.astro` | 1 ページに `NOTES_PER_PAGE` 件（既定値 `10`）を表示します。「前へ」「次へ」で `?page=` を更新します。JavaScript 無効時は全件を表示します。 |
| `src/components/` 内の `NotesArchive.astro` と `SiteTableOfContents.astro` | Notes 一覧の目次を月別アーカイブに切り替えます。件数が表示された月を開くと記事を選べます。 |

## 全文検索とタグ検索

Pagefind ではドキュメントと Notes の本文を言語ごとに検索できます。[ドキュメントのタグ検索](/ja/tags/)では、タグのある文書のタイトル、説明、タグを検索できます。ノート専用のタグ検索は `/ja/notes/tags/` です。英語版のパスは `/tags/` と `/notes/tags/` です。どちらのタグ検索にも、他の言語の記事や下書きは表示されません。

一覧は `src/components/TagExplorer.astro` が生成します。`src/content.config.ts` のスキーマはタグの前後の空白を取り除き、空のタグや同じページ内の重複をエラーにします。言語ごとに表記を揃えてください。

## シンタックスハイライト

コードブロックでは、次のExpressive Code設定を使用します。

```js title="astro.config.mjs"
expressiveCode: {
  themes: ['slack-ochin', 'tokyo-night'],
  useStarlightUiThemeColors: true,
  styleOverrides: { borderRadius: '0.75rem' },
}
```

ライトモードでは `slack-ochin`、ダークモードでは `tokyo-night` を使います。StarlightのUIカラーを利用することで、フレームや操作ボタンがページ全体になじみます。

## 数式と図

`pnpm-workspace.yaml` のカタログでKaTeXのバージョンを定義します。`package.json` の直接依存と、`rehype-katex`・Mermaid向けの依存バージョン上書き設定が同じバージョンを参照し、数式のHTMLと `katex/dist/katex.min.css` の互換性を保ちます。この上書き設定は、両パッケージが宣言するKaTeX 0.16系の範囲を拡張します。

KaTeXまたは連携パッケージの更新後は `pnpm test` と `pnpm build` を実行し、日英・ライト／ダーク両モードで数式と図を確認してください。連携パッケージが指定バージョンに直接対応したら、その上書き設定を削除します。

`src/plugins/rehype-mermaid.mjs` は `mermaid` コードブロックを図の表示領域に変換します。`src/scripts/mermaid.ts` は `layout: 'dagre'`、`look: 'neo'`、`theme: 'base'` とプロジェクトの色トークンを明示的に指定します。Mermaid 12で既定値が変わった後も、既存の配置と配色を維持するためです。[Mermaid 12](https://github.com/mermaid-js/mermaid/releases/tag/mermaid%4012.0.0) には Node.js 22.12.0以降とES2024に対応するブラウザーが必要です。Safariでは17.4以降を使用してください。図の描画処理は図を含むページでのみ読み込み、Markdownの数式はビルド時に描画します。

## 文字組みと補足欄

`src/styles/site.css` は、プロジェクトドキュメントと解説記事に共通の見た目を管理します。日本語の見出しには専用の字間と行高を設定し、ローカルのシステムフォントを使います。本文の最大幅は `43rem`、行高は英語が `1.8`、日本語が `2` です。[長文の表示サンプル](/ja/guides/reading-sample/)で段落の余白やコードの横スクロールを確認できます。

英日で共通のフォント指定を使い、Inter Variable、Inter、OSのUIフォント、Segoe UI Variable、Segoe UIの順に探します。日本語の本文はブラウザーとOSのフォールバックに任せます。太さも英日共通で、本文は通常のウェイト、記事の主要な見出しは `650` を使います。

引用は少し小さい斜体と、ごく薄い無彩色の背景で表示します。日本語の引用サイズは `--sl-text-sm` です。Source Han Code JPがインストールされている場合、引用内の日本語にはローカルの通常体・太字体を選び、ブラウザーによる斜体の合成を許可します。このフォントのItalic書体では日本語の字形が直立したままになるためです。それ以外の文字と、このフォントがない環境では共通のフォント指定を使います。この例外は引用内に限られ、フォントのダウンロードは行いません。

コード用の等幅フォントは SFMono-Regular、Consolas、Liberation Mono、Menlo、`monospace` の順に探します。本文とコードには端末のフォントを、数式には KaTeX に付属するフォントを使います。

補足欄は角丸と淡い背景を共通にしています。注記とヒントにはプロジェクトのアクセント色を使い、注意と危険には警告の色・ラベル・アイコンを維持します。アクセント色は `src/styles/theme.css` の `--project-accent-hue` で変更してください。
