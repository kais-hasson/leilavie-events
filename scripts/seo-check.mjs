/**
 * Checks the built pages the way a search engine reads them. Run it after a build:
 *
 *   npm run build && npm run test:seo
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';

const DIST = 'dist/leilavie-events/browser';
const SITE = /siteUrl: '([^']+)'/.exec(readFileSync('src/environments/environment.ts', 'utf8'))[1];
const HEAVY = 400 * 1024;
const problems = [];
let checks = 0;

function check(where, ok, message) {
  checks++;
  if (!ok) problems.push(`${where}: ${message}`);
}

const { routes } = JSON.parse(readFileSync('dist/leilavie-events/prerendered-routes.json', 'utf8'));
const paths = Object.keys(routes);
const canonicals = new Map();

for (const path of paths) {
  const { document } = new JSDOM(readFileSync(join(DIST, path, 'index.html'), 'utf8')).window;
  const all = (selector) => [...document.querySelectorAll(selector)];
  const meta = (name) =>
    document.querySelector(`meta[name="${name}"], meta[property="${name}"]`)?.content ?? '';
  const canonical = document.querySelector('link[rel="canonical"]')?.href ?? '';
  const indexed = !meta('robots').includes('noindex');
  const title = document.title;

  check(path, document.documentElement.lang, 'the page has no language');
  check(path, meta('viewport'), 'no viewport');
  check(path, title.length >= 10 && title.length <= 75, `title of ${title.length} characters`);
  check(path, all('h1').length === 1, `${all('h1').length} main headings (h1)`);
  if (indexed) {
    const { length } = meta('description');
    check(path, length >= 70 && length <= 170, `description of ${length} characters`);
    check(path, canonical.startsWith(`${SITE}/`), `canonical address "${canonical}"`);
    for (const name of ['og:title', 'og:description', 'og:url', 'og:image', 'twitter:card']) {
      check(path, meta(name), `no ${name}`);
    }
    const image = meta('og:image').replace(SITE, '');
    check(path, existsSync(join(DIST, image)), `the share picture ${image} does not exist`);
    canonicals.set(canonical, title);
    try {
      const data = JSON.parse(document.getElementById('business-data')?.textContent ?? '');
      check(path, data.name && data.url && data['@type'], 'incomplete business data');
    } catch {
      check(path, false, 'no readable business data');
    }
  }
  for (const image of all('img')) {
    check(path, image.hasAttribute('alt'), `picture without alt: ${image.src}`);
    const file = join(DIST, decodeURI(image.getAttribute('src') ?? ''));
    if (image.getAttribute('src')?.startsWith('/assets/')) {
      check(path, existsSync(file), `missing picture ${image.src}`);
      check(path, existsSync(file) && statSync(file).size <= HEAVY, `heavy picture ${image.src}`);
    }
  }
  for (const link of all('a[href]')) {
    const href = link.getAttribute('href');
    const name = link.textContent.trim() || link.getAttribute('aria-label');
    check(path, name, `link without a name: ${href}`);
    // Pages behind a sign-in are drawn in the browser, so they have no file.
    if (href.startsWith('/') && !/^\/(login|signup|account|admin)/.test(href)) {
      check(path, paths.includes(href.split(/[?#]/)[0]), `broken link ${href}`);
    }
  }
}

const robots = existsSync(join(DIST, 'robots.txt'))
  ? readFileSync(join(DIST, 'robots.txt'), 'utf8')
  : '';
check('robots.txt', robots.includes(`Sitemap: ${SITE}/sitemap.xml`), 'does not name the sitemap');
check('robots.txt', !/^Disallow: \/\s*$/m.test(robots), 'blocks the whole site');
const sitemap = existsSync(join(DIST, 'sitemap.xml'))
  ? readFileSync(join(DIST, 'sitemap.xml'), 'utf8')
  : '';
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
for (const url of listed)
  check('sitemap.xml', canonicals.has(url), `${url} is not a page to index`);
for (const url of canonicals.keys())
  check('sitemap.xml', listed.includes(url), `${url} is missing`);

console.log(`${paths.length} pages, ${checks} checks, ${problems.length} problems`);
problems.forEach((problem) => console.log(`  ✗ ${problem}`));
process.exitCode = problems.length ? 1 : 0;
