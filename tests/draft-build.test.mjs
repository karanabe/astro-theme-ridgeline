import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { constants } from 'node:fs';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';
import config from '../astro.config.mjs';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));

async function readSitemap(output, site) {
	const url = (path) => new URL(path, site).href;
	const robots = await readFile(join(output, 'robots.txt'), 'utf8');
	assert.ok(robots.split('\n').includes(`Sitemap: ${url('/sitemap-index.xml')}`));
	const index = await readFile(join(output, 'sitemap-index.xml'), 'utf8');
	assert.ok(index.includes(`<loc>${url('/sitemap-0.xml')}</loc>`));
	assert.match(index, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
	const xml = await readFile(join(output, 'sitemap-0.xml'), 'utf8');
	const entries = new Map();
	for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
		const loc = entry.match(/<loc>([^<]+)<\/loc>/)[1];
		assert.ok(!entries.has(loc), `Duplicate sitemap URL: ${loc}`);
		entries.set(loc, entry);
	}
	for (const path of ['/', '/ja/']) {
		const html = await readFile(join(output, path, 'index.html'), 'utf8');
		assert.ok(html.includes(`rel="canonical" href="${url(path)}"`));
		const entry = entries.get(url(path));
		assert.ok(entry?.includes(`hreflang="en" href="${url('/')}"`));
		assert.ok(entry.includes(`hreflang="ja" href="${url('/ja/')}"`));
	}
	assert.doesNotMatch(xml, /\/(?:ja\/)?404(?:\/|\.html)?</);
	return entries;
}

test('production builds exclude drafts and respect publication changes on rebuild', async (t) => {
	// Build a copy so fixture articles and generated output never modify the working site.
	const root = await mkdtemp(join(tmpdir(), 'docs-draft-build-'));
	t.after(() => rm(root, { recursive: true, force: true }));
	for (const path of ['src', 'public', 'astro.config.mjs', 'package.json', 'tsconfig.json', 'node_modules']) {
		await cp(join(projectRoot, path), join(root, path), {
			recursive: true,
			verbatimSymlinks: true,
			mode: constants.COPYFILE_FICLONE,
		});
	}

	const articles = [];
	for (const locale of ['', 'ja/']) {
		for (const scope of ['guides', 'notes']) {
			for (const state of ['draft', 'published', 'omitted']) {
				const name = `draft-check-${scope}-${state}`;
				const route = `${locale}${scope}/${name}`;
				articles.push({
					route,
					file: join(root, 'src/content/docs', locale, scope,
						`${scope === 'notes' ? '2026-09/' : ''}${name}.${scope === 'notes' ? 'md' : 'mdx'}`),
					marker: `DraftCheck${locale ? 'Japanese' : 'English'}${scope}${state}`,
					draft: state === 'omitted' ? undefined : state === 'draft',
					updatedAt: locale ? '2026-09-24' : '2026-09-23',
				});
			}
		}
	}

	for (const [pass, env] of [
		['initial build', {}],
		['rebuild after changing publication status and site URL', { SITE_URL: 'https://preview.example.org' }],
	]) {
		const site = env.SITE_URL ?? config.site;
		for (const article of articles) {
			await mkdir(dirname(article.file), { recursive: true });
			await writeFile(article.file, [
				'---',
				`title: ${article.marker}`,
				`description: ${article.marker}`,
				`slug: ${article.route}`,
				...(article.draft === undefined ? [] : [`draft: ${article.draft}`]),
				'publishedAt: 2026-09-22',
				...(article.updatedAt === undefined ? [] : [`updatedAt: ${article.updatedAt}`]),
				`tags: [${article.marker}]`,
				'---',
				article.marker,
			].join('\n'));
		}

		try {
			execFileSync(process.execPath, [join(root, 'node_modules/astro/bin/astro.mjs'), 'build'], {
				cwd: root,
				env: {
					...process.env,
					...env,
					ASTRO_TELEMETRY_DISABLED: '1',
					// Match pnpm's CLI shim when resolving bundled native dependencies.
					NODE_PATH: [join(root, 'node_modules/.pnpm/node_modules'), process.env.NODE_PATH]
						.filter(Boolean).join(delimiter),
				},
				stdio: 'pipe',
				timeout: 120_000,
				maxBuffer: 10 * 1024 * 1024,
			});
		} catch (error) {
			assert.fail(`${pass} failed:\n${error.stdout}\n${error.stderr}`);
		}

		const output = join(root, 'dist');
		const sitemap = await readSitemap(output, site);
		const files = await readdir(output, { recursive: true });
		let searchContent = '';
		for (const file of files.filter((path) => /\.(html|xml|json|js|pf_fragment)$/.test(path))) {
			const bytes = await readFile(join(output, file));
			const content = (bytes[0] === 0x1f && bytes[1] === 0x8b ? gunzipSync(bytes) : bytes).toString();
			if (file.endsWith('.pf_fragment')) searchContent += content;
			for (const article of articles.filter(({ draft }) => draft)) {
				assert.ok(!content.includes(article.marker), `${pass}: draft content leaked into ${file}`);
				assert.ok(!content.includes(`/${article.route}/`), `${pass}: draft link leaked into ${file}`);
			}
		}
		for (const article of articles) {
			const html = join(output, article.route, 'index.html');
			const entry = sitemap.get(new URL(`/${article.route}/`, site).href);
			if (article.draft) {
				assert.equal(entry, undefined, `${pass}: draft in sitemap`);
				await assert.rejects(stat(html), { code: 'ENOENT' }, `${pass}: draft route was generated`);
			} else {
				assert.ok(entry, `${pass}: missing sitemap entry for ${article.route}`);
				const lastmod = entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
				assert.equal(lastmod, article.updatedAt || undefined,
					`${pass}: incorrect lastmod for ${article.route}`);
				assert.ok((await readFile(html, 'utf8')).includes(article.marker), `${pass}: published page missing`);
				assert.ok(searchContent.includes(article.marker), `${pass}: published search entry missing`);
			}
		}

		// Exercise both an empty date and an omitted field on pages that stay published.
		for (const article of articles) {
			if (article.draft !== undefined) article.draft = !article.draft;
			else article.updatedAt = article.route.includes('notes/') ? '' : undefined;
		}
	}
});
