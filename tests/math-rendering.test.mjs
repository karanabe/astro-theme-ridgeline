import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import katex from 'katex';
import config from '../astro.config.mjs';

const require = createRequire(import.meta.url);
const renderer = await config.markdown.processor.createRenderer({ syntaxHighlight: false });

for (const integration of ['rehype-katex', 'mermaid']) {
	test(`${integration} uses the KaTeX version that supplies the site stylesheet`, () => {
		const integrationRequire = createRequire(require.resolve(integration));
		assert.equal(integrationRequire('katex').version, katex.version);
	});
}

test('Markdown renders inline and display math with accessible MathML', async () => {
	const { code } = await renderer.render('$E=mc^2$\n\n$$\n\\frac{1}{2}\n$$');
	assert.equal((code.match(/<math\b/g) ?? []).length, 2);
	assert.match(code, /class="katex-display"/);
	assert.match(code, /<mfrac>/);
	assert.match(code, /class="katex-html" aria-hidden="true"/);
});

test('Markdown supports new KaTeX commands and matching prefixed styles', async () => {
	const { code } = await renderer.render(String.raw`$x \mapsfrom y$`);
	const css = await readFile(require.resolve('katex/dist/katex.min.css'), 'utf8');
	assert.match(code, /<mo[^>]*>↤<\/mo>/);
	assert.match(code, /class="katex-base"/);
	assert.match(css, /\.katex-base\b/);
});

test('invalid TeX remains readable instead of aborting the Markdown build', async () => {
	const { code } = await renderer.render(String.raw`$\frac{$`);
	assert.match(code, /class="katex-error"/);
	assert.ok(code.includes('\\frac{'));
});
