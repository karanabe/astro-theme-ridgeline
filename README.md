# Ridgeline

Ridgeline is an Astro Starlight documentation template for open-source projects. Its illustrated cover changes from daylight to moonlight with the reader’s theme. It ships with an English root site, matching Japanese routes, an optional Notes section, separate tag explorers for documentation and Notes, a configurable accent color, KaTeX equations, Mermaid diagrams, fast system fonts, and code blocks styled with Slack Ochin and Tokyo Night.

Use this README as the documentation setup guide after creating a project from the template.

## 1. Install and preview

Requirements:

- Node.js 22.12.0 or later, as required by Astro and Mermaid
- [pnpm](https://pnpm.io/)

```sh
pnpm install
pnpm dev
```

The development server runs in the background at `http://localhost:4321` by default.

The mobile documentation menu uses the browser's native Popover API. [Starlight 0.42](https://github.com/withastro/starlight/blob/main/packages/starlight/CHANGELOG.md#0420) requires Chrome/Edge 116+, Firefox 125+, or Safari 17+.

[Mermaid 12](https://github.com/mermaid-js/mermaid/releases/tag/mermaid%4012.0.0) diagrams additionally require an ES2024-capable browser, including Safari 17.4 or later.

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server in background mode |
| `pnpm dev:status` | Show the background server status |
| `pnpm dev:logs` | Read development server logs |
| `pnpm dev:stop` | Stop the background server |
| `pnpm test` | Check draft build exclusion, KaTeX dependency alignment, and Markdown math rendering |
| `pnpm build` | Build the production site and search index |
| `pnpm preview` | Preview the production build |

## 2. Set the project identity

Edit the `project` object at the top of `astro.config.mjs`:

```js
const project = {
  title: 'Ridgeline',
  description: 'An open-source documentation starter in English and Japanese.',
  repository: 'https://github.com/karanabe/oss-docs-starter',
  site: 'https://docs.example.com',
  features: {
    notes: true,
  },
};
```

The header uses `project.title` for both languages. Replace the template repository URL with your own for the GitHub and page edit links. Set the branch in `editLink.baseUrl` to your default branch (the starter uses `master`). Replace the reserved `example.com` address with your public site URL for canonical metadata and the sitemap.

Rename the package in `package.json`, and replace `public/favicon.svg` to update both the header logo and the browser tab icon.

## 3. Choose a project color

Change one value near the top of `src/styles/theme.css`:

```css
:root {
  --project-accent-hue: 226;
}
```

Suggested hue values include `226` for blue, `258` for violet, `330` for pink, `160` for green, and `28` for orange. This sets the accent for links, buttons, navigation, and the highlighted line of the home page title. Check text and button contrast in both themes after changing the palette. The illustrations keep their own colors.

### Customize the cover

Edit `src/content/docs/index.mdx` and `src/content/docs/ja/index.mdx` together. Set `hero.title`, `hero.tagline`, and `hero.actions` in frontmatter. A short phrase inside `<span>` starts a second line in the accent color. Update the `SectionLink` destinations and text below the hero when replacing the sample pages. Disabling Notes automatically swaps its link for the documentation tag explorer.

Replace `src/assets/ridge-day.png` and `ridge-night.png` to change the landscape on the cover and at the foot of the desktop sidebar. Both files are 720 × 270 pixels. Keep the left side clear for the heading and place the main subject toward the right so it stays visible on phones. Adjust the background and image variables in `src/styles/theme.css` if the new artwork uses a different sky color or file format. The three section icons live alongside the landscapes in `src/assets/`.

## 4. Write content in both languages

Starlight maps Markdown and MDX files in `src/content/docs/` to routes. English is served without a locale prefix; Japanese uses `/ja/`.

```text
src/content/docs/
├── index.mdx                         → /
├── guides/getting-started.md         → /guides/getting-started/
├── notes/index.mdx                   → /notes/
├── notes/tags.mdx                    → /notes/tags/
├── notes/2026-09/welcome.md          → /notes/welcome/ (via `slug`)
├── reference/configuration.md        → /reference/configuration/
├── tags.mdx                          → /tags/
└── ja/
    ├── index.mdx                     → /ja/
    ├── guides/getting-started.md     → /ja/guides/getting-started/
    ├── notes/index.mdx               → /ja/notes/
    ├── notes/tags.mdx                → /ja/notes/tags/
    ├── notes/2026-09/welcome.md      → /ja/notes/welcome/ (via `slug`)
    ├── reference/configuration.md    → /ja/reference/configuration/
    └── tags.mdx                      → /ja/tags/
```

Create the English and Japanese files at matching relative paths so the language picker can connect them. English is the primary copy, but both versions should describe the same current behavior.

Start each page with frontmatter:

```yaml
---
title: Install the CLI
description: Install the CLI and verify the first command.
draft: false
publishedAt: 2026-08-20
updatedAt: 2026-08-28
tags:
  - installation
  - cli
sidebar:
  order: 1
---
```

Set `draft: true` to keep a Markdown or MDX page out of production builds. Starlight's built-in `draft` field accepts a boolean and defaults to `false` when omitted. Draft content is excluded from generated pages in `dist/`, the sitemap, Pagefind search, autogenerated navigation, Notes lists and archives, and tag explorers. Preview a draft by opening its URL directly while running `pnpm dev`; Notes lists and tag explorers hide drafts even during development. Set `draft: false` to publish it on the next build. Mark every translation as a draft to withhold the article in all languages; a published English page can still appear as fallback content at a draft Japanese translation's URL. Keep files intended to remain unpublished out of `public/`, which Astro copies to `dist/` independently of frontmatter.

`publishedAt`, `updatedAt`, and `tags` are optional. Regular pages show the description below the title, followed by a small metadata row when dates or tags are provided. The row uses `updatedAt`, falling back to `publishedAt`, and shows up to three tags directly; four or more tags are collapsed behind a tag count. Splash pages omit the metadata row. Dates and tags are also retained in the page's HTML metadata. Use ISO dates and keep tag spellings consistent within each language.

Use `.md` for ordinary pages. Use `.mdx` when importing a Starlight component such as `Steps`, `Tabs`, or `TabItem`. The included content showcase demonstrates procedures, tabs, asides, equations, diagrams, tables, code titles, highlighted lines, and diffs. The paired [long-form reading sample](./src/content/docs/guides/reading-sample.md) and [Japanese version](./src/content/docs/ja/guides/reading-sample.md) show how longer paragraphs and terminal examples read together before you replace the sample content.

Add a Mermaid diagram to either format with a fenced `mermaid` block:

````md
```mermaid
flowchart LR
    accTitle: Release workflow
    accDescr: A change is checked before it is released.
    Change --> Check --> Release
```
````

Diagrams use the `dagre` layout, the `neo` look, and colors derived from the project accent. They switch automatically between light and dark colors. The explicit layout in `src/scripts/mermaid.ts` preserves the existing diagram placement with Mermaid 12, whose default is ELK. The Mermaid renderer is loaded only on pages that contain a diagram. Include `accTitle` and `accDescr` so the same idea remains available to people using assistive technology.

The included content showcase provides matching English and Japanese examples of a flowchart, sequence diagram, class diagram, and architecture diagram.

Write inline math between single dollar signs and display math between double dollar signs. Both Markdown and MDX pages render the notation with KaTeX at build time, so equations do not require client-side JavaScript.

```md
The energy equation is $E = mc^2$.

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}
$$
```

Escape a literal dollar sign as `\$` when it could otherwise be interpreted as math. See the content showcase for rendered inline and display examples.

The KaTeX version is defined once in the `pnpm-workspace.yaml` catalog. Both `package.json` and scoped overrides for `rehype-katex` and Mermaid reference this version so their generated markup matches the site's stylesheet. The overrides extend the integrations' declared KaTeX 0.16 ranges; run `pnpm test` and `pnpm build` after changing them. Remove an override when its integration supports the configured KaTeX version directly.

## 5. Publish project Notes

Notes is a small blog-like section for dated project updates, decisions, experiments, and discoveries. Organize English Markdown files under `src/content/docs/notes/YYYY-MM/` and matching Japanese files under `src/content/docs/ja/notes/YYYY-MM/`. The included landing pages introduce Notes and group entries by publication month, newest first. Notes stays out of the documentation sidebar.

Copy a paired sample, such as `notes/2026-09/welcome.md`, to the appropriate month directory in both languages, then update its frontmatter and body. The filename does not need to contain a date. `publishedAt`, rather than the directory name, controls sorting and monthly grouping. Add an optional `slug` when the public URL should not mirror the source directories, and add `updatedAt` when a published note changes meaning.

The right page sidebar becomes a compact monthly Notes archive on each landing page. Expand a `YYYY-MM (count)` row to see direct links to every article in that month. The main list adds Previous and Next controls only after it grows beyond ten entries and preserves the selected page in the `?page=` URL parameter. Change `NOTES_PER_PAGE` in `src/components/NotesIndex.astro` if the project needs a different page size. Without JavaScript, the landing page keeps every note visible.

Documentation tags are searched at `/tags/` and `/ja/tags/`. Notes has independent tag explorers at `/notes/tags/` and `/ja/notes/tags/`, linked from each Notes landing page. The two scopes do not mix results.

The feature is controlled from the `project` object in `astro.config.mjs`:

```js
features: {
  notes: true,
},
```

Set `notes` to `false` to remove Notes header navigation, routes, tag explorer, and Pagefind entries from both development and production builds. The Markdown source remains available to restore later by setting the value back to `true`.

## 6. Shape the navigation

`astro.config.mjs` autogenerates only the Guides and Reference groups in the documentation sidebar and translates their labels for Japanese. Notes is intentionally available from the header instead of the sidebar. Add a new documentation section by adding a sidebar group and matching English/Japanese content directories.

On mobile, the docs, optional Notes, and tag links move into the navigation menu to leave room for the site title. Pages without a sidebar, including the homepage and tag explorer, provide a compact menu with the same links and theme and language controls.

The documentation tag explorers at `/tags/` and `/ja/tags/` exclude Notes. The Notes explorers at `/notes/tags/` and `/ja/notes/tags/` exclude guides and reference pages. Each explorer also stays within its language, so Japanese queries never return English fallback content. The regular Pagefind search index still covers both content types and keeps its language indexes separate.

Use stable, descriptive filenames. Moving a content file changes its public URL unless its frontmatter defines a stable `slug`; add an Astro redirect when changing an already published route.

## 7. Adjust the visual system

- `src/styles/theme.css` contains project color tokens and neutral surfaces.
- `src/styles/site.css` contains English and Japanese typography, compact page metadata, consistent aside surfaces, navigation states, code-block and diagram finishing, responsive rules, and the landing page.
- `src/components/PageTitle.astro` renders the page description and optional date and tags. `PrimaryNavigation.astro` supplies the shared docs, optional Notes, and tag links used in desktop and mobile navigation.
- `src/lib/notes.ts` selects, sorts, and groups Notes for the shared landing-page UI.
- `src/components/NotesIndex.astro` renders each locale's paginated Notes list. `NotesArchive.astro` and `SiteTableOfContents.astro` replace the landing page's right table of contents with the monthly archive. `TagExplorer.astro` keeps documentation and Notes tags in separate scopes.
- `astro.config.mjs` selects Slack Ochin for light code blocks and Tokyo Night for dark code blocks.

Both languages share the same local font stack: Inter Variable, Inter, system UI fonts, then Segoe UI Variable and Segoe UI. Japanese body text uses the browser and operating system's fallback. Blockquotes select Source Han Code JP's local upright faces for Japanese characters when installed, allowing synthesized italics because that family's italic faces leave Japanese glyphs upright. Other characters and systems without that font use the shared stack. Code has a separate monospace stack, starting with SFMono-Regular and Consolas. No font files are bundled or downloaded; installed fonts and browser settings determine the rendered faces.

Japanese headings use language-specific spacing and line height. For a short hero title, an optional `<wbr>` in `hero.title` marks a natural phrase boundary without forcing a line break on every screen size.

Article text uses a maximum width of 43rem and a line height of 1.8 in English and 2 in Japanese. Separate spacing for paragraphs, lists, tables, and each heading level helps longer pages remain readable. Section spacing applies to Starlight's heading wrappers as well as plain headings. Long inline code can wrap within prose; fenced terminal blocks retain their horizontal scrolling and the configured syntax themes. The reading sample in Guides is the quickest place to review these choices across a full page.

The desktop and mobile tables of contents include H2 through H4 in both languages. Adjust the heading range with Starlight's `tableOfContents` option in `astro.config.mjs`.

## 8. Validate before publishing

```sh
pnpm test
pnpm build
```

Confirm the build creates the English and Japanese versions of every page. For styling changes, also inspect desktop and mobile widths in light and dark modes, including keyboard focus, the current page in the left sidebar, the current heading in the right sidebar, and long code lines.

Production output is written to `dist/` and can be deployed to any static hosting provider.

## Project structure

```text
.
├── public/                 # Static files such as the favicon
├── src/
│   ├── assets/            # Day and night landscapes and section icons
│   ├── components/        # Header metadata, navigation, section links, Notes, and tag explorer UI
│   ├── content/docs/      # English and Japanese documentation
│   ├── plugins/           # Markdown transformations, including Mermaid fences
│   ├── scripts/           # Browser-side Mermaid rendering and theme syncing
│   ├── styles/            # Project theme and layout rules
│   └── content.config.ts  # Starlight collection and metadata schema
├── astro.config.mjs       # Project, locale, sidebar, and code settings
├── pnpm-workspace.yaml    # Shared KaTeX version, integration overrides, and build scripts
├── tests/                 # Math rendering and dependency compatibility checks
├── AGENTS.md              # Documentation rules for AI coding agents
├── LICENSE                # MIT license terms
└── package.json
```

For framework details, see the [Starlight documentation](https://starlight.astro.build/) and [Astro documentation](https://docs.astro.build/).

## License

This template is available under the [MIT License](./LICENSE).
