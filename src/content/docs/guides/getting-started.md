---
draft: false
title: Getting started
description: Run Ridgeline locally, add your project name and logo, and customize both home pages.
publishedAt: 2026-08-30
updatedAt: 2026-12-17
tags:
  - setup
  - beginner
sidebar:
  order: 1
---

This site is the sample project. Switch languages to see the same guide in Japanese, or switch themes to see the landscape change on the [home page](/).

## Get the starter

Install Git, [Node.js](https://nodejs.org/) 22.12.0 or later, and [pnpm](https://pnpm.io/installation). To try the [starter repository](https://github.com/karanabe/astro-theme-ridgeline), run the following commands in a directory where you keep projects.

```sh title="Terminal"
git clone https://github.com/karanabe/astro-theme-ridgeline.git
cd astro-theme-ridgeline
```

For your own project, create a repository from the template and clone your copy. Run the remaining commands in the directory containing `package.json`.

## Preview both languages

```sh title="Terminal"
pnpm install
pnpm dev
```

Open the URL printed in your terminal, usually `http://localhost:4321/`. The English home page is at `/` and the Japanese one is at `/ja/`. On a phone, open the menu to find the language and theme controls.

The server runs in the background. Keep it running while you edit.

| Task | Command |
| --- | --- |
| Check the running server and its URL | `pnpm dev:status` |
| Read the logs if a page fails to load | `pnpm dev:logs` |
| Stop the server when you're done | `pnpm dev:stop` |

## Set the project identity

Edit the existing `project` object near the top of `astro.config.mjs`. Replace the sample name, description, and URLs below with your own. Use the repository that contains the documentation and the public address where the site will live.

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

- Match the branch in `editLink.baseUrl` to your default branch. For example, change `/edit/master/` to `/edit/main/` for `main`.
- Set `features.notes` to `false` if you don't need dated updates. The home page will link to [documentation tags](/tags/) in place of Notes.
- Change `name` in `package.json` and replace `public/favicon.svg` with your logo.

Reload both languages. The header should show your project title and logo. Check that the GitHub icon and the edit link on this page open your repository.

## Customize the cover

Edit `src/content/docs/index.mdx` and `src/content/docs/ja/index.mdx` together. The header takes its name from `project.title`, while each home page has its own text.

1. Translate the page `title` and `description`, then set `hero.title` and `hero.tagline`. For example, `Acme <span>CLI</span>` puts “CLI” on a second line in the accent color.
2. Change the labels and destinations in `hero.actions` and the `SectionLink` components below. Use the matching `/ja/` destinations in Japanese.
3. Change `--project-accent-hue` in the existing `:root` rule in `src/styles/theme.css`. Try violet in place of the default blue (`226`).

```css title="src/styles/theme.css"
:root {
  --project-accent-hue: 258;
}
```

Check links and buttons in light and dark mode. The illustrations keep their original colors. See [template configuration](/reference/configuration/) to replace the landscapes or change the navigation.

## Add your first page

Follow [Write a bilingual guide](/guides/writing-pages/) to create a pair of Markdown files. The [content showcase](/guides/showcase/) includes examples you can copy into a page to add tabs, equations, and diagrams.

Run `pnpm build` to generate the static site in `dist/`. Before sharing it, [preview the production build and check the publishing settings](/guides/publishing/).
