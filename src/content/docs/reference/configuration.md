---
draft: false
title: Template configuration
description: Files and settings intended to be changed when adopting the starter.
publishedAt: 2026-08-30
updatedAt: 2026-12-16
tags:
  - configuration
  - reference
sidebar:
  order: 1
---

The starter keeps project-specific choices in a few visible locations. Change these files instead of overriding generated output or package internals.

## Project settings

| Setting | Location | Effect |
| --- | --- | --- |
| Project title | `astro.config.mjs` | Header, metadata, and browser title |
| Repository URL | `astro.config.mjs` | GitHub and page edit links |
| Logo and favicon | `public/favicon.svg` | Header and browser tab |
| Landscape | `src/assets/ridge-day.png` and `src/assets/ridge-night.png` | Home page and desktop sidebar |
| Site URL | `astro.config.mjs` | Canonical metadata and sitemap URLs |
| Accent hue | `src/styles/theme.css` | Accent palette in light and dark modes |
| Layout rules | `src/styles/site.css` | Typography, spacing, navigation, and landing page |
| Navigation | `astro.config.mjs` | Sidebar groups and labels |
| Notes feature | `astro.config.mjs` | Notes header navigation, routes, and search entries |
| Page metadata | `src/content.config.ts` | Publication dates, update dates, and tags |

Both languages use `project.title`. When changing `project.repository`, replace `master` in `editLink.baseUrl` with your branch name. Edit the home page headings and links in both `index.mdx` files. A `<span>` in `hero.title` starts a new line in the accent color. When Notes is disabled, the home page links to the tag explorer in its place.

The in-page table of contents includes H2 through H4 headings in both languages. Set this range with `tableOfContents.minHeadingLevel` and `tableOfContents.maxHeadingLevel` in the Starlight configuration in `astro.config.mjs`. The same headings appear in the mobile table of contents.

## Locale layout

English is the root locale and Japanese uses the `ja` directory. Every translated pair should have the same path after the locale segment.

```text
/guides/getting-started/     → src/content/docs/guides/getting-started.md
/ja/guides/getting-started/  → src/content/docs/ja/guides/getting-started.md
```

Starlight provides translated interface labels and connects matching pages in the language picker.

## Notes

Notes is an optional place for dated project updates, decisions, and experiments. It uses regular Markdown pages organized under `src/content/docs/notes/YYYY-MM/`, with matching Japanese files under `src/content/docs/ja/notes/YYYY-MM/`. The landing pages introduce the section and group published notes by month, newest first. Notes is linked from the header and does not appear in the documentation sidebar.

Turn the feature on or off in the `project.features` object in `astro.config.mjs`:

```js title="astro.config.mjs"
const project = {
  // Project metadata...
  features: {
    notes: true,
  },
};
```

Set `notes` to `false` to omit the Notes header link, content routes, dedicated tag explorer, and Pagefind entries from development and production builds. The source files stay in place, so setting the value back to `true` restores the feature.

To add a memo, copy a paired sample, such as `notes/2026-09/welcome.md`, to the appropriate `YYYY-MM` directory and update its frontmatter and body. Create the Japanese page at the matching relative path. The filename does not need to contain a date. `publishedAt`, not the source directory, controls its position and month in the Notes index. Set the optional `slug` field when the public URL should omit the source month, and add `updatedAt` when an existing note changes meaning.

The right page sidebar on each Notes landing page lists compact `YYYY-MM (count)` rows. Expand a month to see direct links to all of its articles. When a locale has more than ten notes, Previous and Next controls appear below the main list and store the current position in the `?page=` URL parameter. JavaScript-disabled browsers receive the complete list instead. Change `NOTES_PER_PAGE` in `src/components/NotesIndex.astro` to adjust the threshold and page size.

Documentation tags are searched at `/tags/` and `/ja/tags/`; these pages exclude Notes. Notes tags use `/notes/tags/` and `/ja/notes/tags/`, which exclude guides and reference pages. Each Notes landing page links to the matching tag explorer.

## Syntax highlighting

Code blocks use the following Expressive Code configuration:

```js title="astro.config.mjs"
expressiveCode: {
  themes: ['slack-ochin', 'tokyo-night'],
  useStarlightUiThemeColors: true,
  styleOverrides: { borderRadius: '0.75rem' },
}
```

`slack-ochin` is used in light mode and `tokyo-night` in dark mode. Starlight UI colors keep frames and controls visually connected to the surrounding page.

## Math and diagrams

`pnpm-workspace.yaml` defines the KaTeX version in a catalog. The direct dependency in `package.json` and overrides for `rehype-katex` and Mermaid all use that version, keeping math markup compatible with `katex/dist/katex.min.css`. These overrides extend the integrations' declared KaTeX 0.16 ranges.

After updating KaTeX or either integration, run `pnpm test` and `pnpm build`, then inspect equations and diagrams in both languages and color modes. Remove an override when its integration supports the configured version directly.

`src/scripts/mermaid.ts` explicitly selects `layout: 'dagre'`, `look: 'neo'`, and `theme: 'base'` with project color tokens. This preserves the existing layout and palette after Mermaid 12 changed its defaults. Mermaid requires Node.js 22.12.0 or later and an ES2024-capable browser, including Safari 17.4 or later. Its renderer is loaded only on pages containing diagrams; Markdown equations are rendered at build time.

## Page frontmatter

Use a title and a concise search description on every page. Publication dates, update dates, tags, and sidebar order are optional.

```yaml
---
title: Install the CLI
description: Install the CLI on macOS, Linux, or Windows.
draft: false
publishedAt: 2026-08-20
updatedAt: 2026-08-28
tags:
  - installation
  - cli
sidebar:
  order: 2
---
```

`draft` accepts `true` or `false` and defaults to `false` when omitted. Set `draft: true` in any Markdown or MDX page to exclude its content from production output in `dist/`, including generated pages, the sitemap, Pagefind search, autogenerated navigation, Notes lists and archives, and tag explorers. Open the draft's URL directly during `pnpm dev` to preview it; Notes lists and tag explorers hide drafts in development too. Set `draft: false` to publish it on the next build.

Set `draft: true` on every translation to withhold an article in all languages. A published English page can still appear as fallback content at the URL of a draft Japanese translation. Files in `public/` are always copied to `dist/`, so keep unpublished files outside that directory.

`description` appears below the page title on pages without a hero. Keep it short enough to introduce the subject before the main content.

`publishedAt` and `updatedAt` accept ISO dates. Regular pages show a small metadata row below the description when dates or tags are provided. The displayed date is `updatedAt`, or `publishedAt` when no update date is set. Dates are formatted in the page's language using UTC to avoid shifting calendar dates between time zones.

Up to three tags appear directly in the row. Four or more tags are collapsed behind a count that readers can open with a pointer or keyboard. Pages without dates or tags omit the row, as do splash pages. Dates and tags are also emitted as HTML metadata.

The header links to `/tags/`, where readers can search English documentation titles, descriptions, and tags. Japanese documentation uses localized tags and is queried separately at `/ja/tags/`; the two languages and the Notes scope are never combined. Keep tags short and reuse the same spelling within each language instead of creating near-duplicates.

On mobile, the docs, optional Notes, and tag links are inside the navigation menu. Pages without a sidebar have a compact menu that also includes theme and language controls.

Use `template: splash` only for wide pages such as the landing page. Regular documentation pages should keep the default layout so both navigation sidebars remain available.

## Typography and content surfaces

`src/styles/site.css` controls the shared appearance for project documentation and explanatory articles. Japanese headings use their own spacing and line height with local system fonts. An optional `<wbr>` in `hero.title` can mark a natural phrase boundary for responsive wrapping.

Both languages share a font stack that tries Inter Variable, Inter, system UI fonts, then Segoe UI Variable and Segoe UI. Japanese body text uses the browser and operating system's fallback. The shared weight rules apply to both languages, with body text at its normal weight and article headings at `650`.

Blockquotes use smaller italic text with a subtle neutral background. Japanese quotes use `--sl-text-sm`. When Source Han Code JP is installed, quotes select its local regular and bold faces for Japanese characters and allow the browser to synthesize italics, because that family's italic faces keep Japanese glyphs upright. Other characters and systems without that font use the shared font stack. This exception is scoped to quotes and does not download fonts.

Code has a separate monospace stack: SFMono-Regular, Consolas, Liberation Mono, Menlo, then `monospace`. Developer tools can therefore show Consolas when the inspected element contains code. The rendered fonts depend on installed fonts, browser settings, and the inspected text. The site does not bundle or download fonts.

Asides share rounded corners and a subtle background. Notes and tips follow the project accent; cautions and dangers retain their warning colors, labels, and icons. Change the accent through `--project-accent-hue` in `src/styles/theme.css`.
