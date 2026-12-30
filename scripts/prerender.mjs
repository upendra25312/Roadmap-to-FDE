// Writes a static HTML file for every page, a 404 page and the sitemap into dist/.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PAGES, SITE_URL, documentTitle, jsonLdFor, chunkName, preloadPage, render } from '../dist-ssr/entry-server.js';

const template = readFileSync('dist/index.html', 'utf8');
const assets = readdirSync('dist/assets');
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`);
  return html.replace(pattern, () => value);
}

async function page(meta) {
  await preloadPage(meta.path);
  const title = escape(documentTitle(meta));
  const description = escape(meta.description);
  const url = `${SITE_URL}${meta.path}`;
  let html = swap(template, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  for (const [attr, name, value] of [
    ['name', 'description', description],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', url],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
  ]) {
    html = swap(html, new RegExp(`<meta\\s+${attr}="${name}"\\s+content="[^"]*"\\s*/?>`), `<meta ${attr}="${name}" content="${value}" />`);
  }
  html = swap(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
  const ld = jsonLdFor(meta);
  if (ld.length) {
    const scripts = ld
      .map((obj) => `    <script type="application/ld+json">${JSON.stringify(obj).replaceAll('<', '\\u003c')}</script>`)
      .join('\n');
    html = swap(html, /<\/head>/, `${scripts}\n  </head>`);
  }
  // Ahead of the main script, so the page's code is already there when the main script asks for it.
  const name = chunkName(meta.path);
  if (name) {
    const file = assets.find((f) => f.startsWith(`${name}-`) && f.endsWith('.js'));
    if (!file) throw new Error(`prerender: no script file for ${name}`);
    html = swap(html, /<script type="module"/, `<script type="module" crossorigin src="/assets/${file}"></script>\n    <script type="module"`);
  }
  return swap(html, /<div id="root"><\/div>/, `<div id="root">${render(meta.path)}</div>`);
}

for (const meta of PAGES) {
  const dir = join('dist', meta.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), await page(meta));
}

// GitHub Pages serves this for unknown addresses; the app then shows the home page.
writeFileSync('dist/404.html', template.replace('<head>', '<head>\n    <meta name="robots" content="noindex" />'));
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`
);
console.log(`prerendered ${PAGES.length} pages`);
