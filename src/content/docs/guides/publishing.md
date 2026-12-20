---
title: Publish the site
description: Replace the samples, test the production build, and deploy the static files to your host.
updatedAt: 2026-12-20
tags: [setup, deployment]
sidebar:
  order: 3
---

## Check what will go live

- Set `SITE_URL` to your full public URL in your host's build environment. If you leave it unset, replace `https://docs.example.com` in `project.site` in `astro.config.mjs` so canonical links and the sitemap use your domain.
- Replace the sample guides, reference pages, and dated notes in both languages. Keep `guides/getting-started.md` as your entry point or change the **Docs** link in `src/components/PrimaryNavigation.astro`. Update the buttons and section links in both home pages before removing their destinations.
- Set `draft: false` in both versions of each [finished page](/guides/writing-pages/). Keep `draft: true` in both versions of unfinished pages. Check that `public/` contains only files you intend to publish.

## Build and preview

Run these commands from the repository root. If the background development server is running, stop it first with `pnpm dev:stop`.

```sh title="Terminal"
pnpm test
pnpm build
pnpm preview
```

The tests check draft exclusion, sitemap entries, KaTeX versions, and equation rendering. The build writes the static pages, `robots.txt`, sitemap files, and Pagefind search index to `dist/`. The preview serves those files locally. Rebuild after editing the source to see changes in the preview.

## Verify the output

Open the preview URL printed in the terminal.

1. Visit `/` and `/ja/`. Follow the main action on each home page and switch languages on the destination page. Check the translated text as well as the URL.
2. Search for a phrase from a published guide in each language. Try a unique phrase from a draft and verify that it has no results.
3. Check the sidebar, heading links, GitHub link, and edit link. If Notes is enabled, try its monthly archive and tag search.
4. Use the keyboard to navigate in both color modes. At phone width, check the menu, long code lines, and the [sample diagrams](/guides/showcase/) if you kept them.
5. Open `/robots.txt` and check that the sitemap URL points to `/sitemap-index.xml` on your public domain. In the preview, open `/sitemap-index.xml` and check that the files it lists include both languages.

## Deploy the static files

The starter uses paths such as `/guides/` and `/ja/` that start at the domain root. For a site under a subdirectory, review [Astro's base setting](https://docs.astro.build/en/reference/configuration-reference/#base) and adapt the root-relative links in content and components before publishing.

If your host builds from Git, use these settings.

| Setting | Value |
| --- | --- |
| Project directory | Directory containing `package.json` |
| Node.js | 22.12.0 or later |
| Install command | `pnpm install --frozen-lockfile` |
| Build command | `pnpm build` |
| Publish directory | `dist` |

For a manual deployment, upload the contents of `dist/` to your host's web root. Check both home pages and open a guide directly at its public URL. See [Astro's deployment guides](https://docs.astro.build/en/guides/deploy/) for provider-specific steps.
