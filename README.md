# Ridgeline

An [Astro Starlight](https://starlight.astro.build/) template for open-source documentation in English and Japanese, with full-text search and optional project notes.

View the live demo in [English](https://ridgeline.foundation2.dev/) or [日本語](https://ridgeline.foundation2.dev/ja/).

## Try it locally

You'll need Git, [Node.js](https://nodejs.org/) 22.12.0 or later, and [pnpm](https://pnpm.io/installation).

```sh
git clone https://github.com/karanabe/astro-theme-ridgeline.git
cd astro-theme-ridgeline
pnpm install
pnpm dev
```

Open the URL printed in your terminal. Stop the background server with `pnpm dev:stop`.

To make it yours, edit `project` in [astro.config.mjs](./astro.config.mjs) and replace the sample pages in `src/content/docs/`. Before deploying, set `SITE_URL` in your host's build environment or replace the default `project.site` value (`https://docs.example.com`).

Run `pnpm build` to generate the static site in `dist/`. To build the Ridgeline demo in a POSIX shell, pass the URL directly to the command.

```sh
SITE_URL=https://ridgeline.foundation2.dev pnpm build
```

The generated `robots.txt` points to `/sitemap-index.xml` on your domain. The sitemap links English and Japanese versions and includes `lastmod` for pages with an `updatedAt` date.

## Deploy to Cloudflare Workers (optional)

1. Set `name` in [wrangler.jsonc](./wrangler.jsonc) to match your Worker name. The default is `astro-theme-ridgeline`.
2. In [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/), set the build command to `pnpm build`, the deploy command to `npx wrangler deploy`, and the build variable `SITE_URL` to your full public URL.
3. Add your [custom domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) in the Cloudflare dashboard under **Settings → Domains & Routes**. The configuration disables the default `workers.dev` address.

If you use another host, you can remove `wrangler.jsonc`.

## License

<sup>
Licensed under the <a href="LICENSE">MIT License</a>.
</sup>

<br>

<sub>
Unless you explicitly state otherwise, any contribution you intentionally submit
for inclusion in this project will be licensed under the MIT License without
any additional terms or conditions.
</sub>
