---
draft: false
title: Getting started
description: Preview the site, customize its name and colors, and build it for publication.
publishedAt: 2026-08-30
updatedAt: 2026-12-16
tags:
  - setup
  - beginner
sidebar:
  order: 1
---

Create a repository from the template. Run the commands below in the directory containing `package.json`.

:::note[Before you publish]
Replace the sample name “Ridgeline”, the template repository URL, and the example site URL with your own values.
:::

## Install dependencies

Use Node.js 22.12.0 or later and [pnpm](https://pnpm.io/).

```sh title="Terminal"
pnpm install
pnpm dev
```

The server runs in the background. Open the URL shown in the terminal and visit `/ja/` to check the Japanese version. Use `pnpm dev:status`, `pnpm dev:logs`, and `pnpm dev:stop` to inspect or stop it.

## Set the project identity

Open `astro.config.mjs` and update the values in the `project` object:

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

The metadata values drive the browser title, description metadata, canonical URL, sitemap, GitHub link, and edit links. Set `features.notes` to `false` when the project does not need a Notes section.

The header uses `project.title` in both languages. Set the branch in `editLink.baseUrl` to match your repository and replace `public/favicon.svg` with your logo.

## Choose the accent color

Edit the single `--project-accent-hue` value near the top of `src/styles/theme.css`.

```css title="src/styles/theme.css"
:root {
  --project-accent-hue: 215; /* blue */
}
```

The light and dark palettes, navigation highlights, links, and landing-page details are derived from this hue.

## Replace the sample content

Start with the heading, description, and links in `src/content/docs/index.mdx` and `src/content/docs/ja/index.mdx`. See [template configuration](/reference/configuration/) for the cover images and navigation settings.

English is served from the site root. Japanese pages use the same relative path inside `src/content/docs/ja/`:

```text title="Matching translated pages"
src/content/docs/guides/installation.md
src/content/docs/ja/guides/installation.md
```

Use `.md` for ordinary content and `.mdx` when a page needs a Starlight or Astro component. Keep filenames stable so the language switcher can connect translations.

## Build before publishing

```sh title="Terminal"
pnpm build
```

The static output is written to `dist/`. A successful production build also creates the search index for both languages.

:::tip[See the visual system]
Open the [component and code showcase](/guides/showcase/) before replacing it. It demonstrates the typography, spacing, navigation, syntax themes, and common authoring patterns in one page.
:::
