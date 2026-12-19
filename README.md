# Ridgeline

An [Astro Starlight](https://starlight.astro.build/) template for open-source documentation in English and Japanese, with full-text search and optional project notes.

## Try it locally

You'll need Git, [Node.js](https://nodejs.org/) 22.12.0 or later, and [pnpm](https://pnpm.io/installation).

```sh
git clone https://github.com/karanabe/astro-theme-ridgeline.git
cd astro-theme-ridgeline
pnpm install
pnpm dev
```

Open the URL printed in your terminal. Stop the background server with `pnpm dev:stop`.

To make it yours, edit `project` in [astro.config.mjs](./astro.config.mjs) and replace the sample pages in `src/content/docs/`. Set `project.site` to your public URL before deploying.

Run `pnpm build` to generate the static site in `dist/`. The generated `robots.txt` points to `/sitemap-index.xml` on your domain. The sitemap links English and Japanese versions and includes `lastmod` for pages with an `updatedAt` date.

### License

<sup>
Licensed under the <a href="LICENSE">MIT License</a>.
</sup>

<br>

<sub>
Unless you explicitly state otherwise, any contribution you intentionally submit
for inclusion in this project will be licensed under the MIT License without
any additional terms or conditions.
</sub>
