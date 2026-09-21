import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { constants } from 'node:fs';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));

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
				});
			}
		}
	}

	for (const pass of ['initial build', 'rebuild after changing publication status']) {
		for (const article of articles) {
			await mkdir(dirname(article.file), { recursive: true });
			await writeFile(article.file, [
				'---',
				`title: ${article.marker}`,
				`description: ${article.marker}`,
				`slug: ${article.route}`,
				...(article.draft === undefined ? [] : [`draft: ${article.draft}`]),
				'publishedAt: 2026-09-22',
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
			if (article.draft) {
				await assert.rejects(stat(html), { code: 'ENOENT' }, `${pass}: draft route was generated`);
			} else {
				assert.ok((await readFile(html, 'utf8')).includes(article.marker), `${pass}: published page missing`);
				assert.ok(searchContent.includes(article.marker), `${pass}: published search entry missing`);
			}
		}

		// Keep omitted fields unchanged; exercise both publishing and withdrawing cached pages.
		for (const article of articles) {
			if (article.draft !== undefined) article.draft = !article.draft;
		}
	}
});
