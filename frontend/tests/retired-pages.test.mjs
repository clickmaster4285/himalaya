// tests/retired-pages.test.mjs
// Deleted guides (lib/seo/retired-pages.ts): every one leaves the article list,
// links and sitemaps; redirects reach a live page in one hop; the rest are 410.
// Run: npm run test:erp   (Node 24+)
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Resolve the app's "@/…" alias and extensionless TS imports, as Next does.
const root = fileURLToPath(new URL('..', import.meta.url));
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith('@/')) specifier = pathToFileURL(`${root}${specifier.slice(2)}.ts`).href;
    else if (specifier.startsWith('.') && !/\.[cm]?[jt]s$/.test(specifier) && context.parentURL?.endsWith('.ts'))
      specifier = `${specifier}.ts`;
    return next(specifier, context);
  },
});

const {
  RETIRED_PAGE_REDIRECTS,
  GONE_PAGE_PATHS,
  isGonePage,
  isRetiredPage,
  withoutRetiredArticles,
  withoutRetiredLinks,
  withoutRetiredLinksDeep,
} = await import('../lib/seo/retired-pages.ts');
const { VILLA_BLOG_POSTS } = await import('../lib/villa-blog-posts.ts');
const { articlesBySlugBatch1 } = await import('../content/articles-batch1.ts');
const { legacyRedirects, legacyRedirects301 } = await import('../lib/seo/legacy-redirects.ts');
const { intentRedirects } = await import('../lib/seo/intent-canonicals.ts');
const { isRemovedPage } = await import('../lib/seo/removed-pages.ts');

const retired = [...Object.keys(RETIRED_PAGE_REDIRECTS), ...GONE_PAGE_PATHS];
const isPost = (path) => /^\/blogs?\//.test(path);
// One-segment destinations that are routes in app/, not guides.
const ROUTES = new Set(['/accommodations', '/dining', '/events', '/virtual-tour']);
// Deleted pages that were route folders in app/, plus two addresses from the
// deletion list that are misspelt and never had a guide.
const NOT_GUIDES = new Set([
  '/corporate/build-stronger-teams-together',
  '/corporate/plan-your-next-corporate-retreat',
  '/corporate/professional-conference-venue',
  '/himalaya-villas-bhurban-murree-rest-house',
  '/holiday-homes-murree',
  '/murree-hotel-packages',
  '/music/reserve-our-concert-venue',
  '/music/reserve-our-cultural-venue',
  '/music/reserve-our-dj-party-venue',
  '/music/reserve-our-live-music-venue',
  '/music/reserve-our-sufi-qawwali-venue',
  '/wedding-venue-near-islamabad',
  '/bhurban-cedar-estate-from-uk-londo',
  '/cedar-estate-dawn-walk-himalaya-villa',
]);
const retiredGuides = retired.filter((path) => !isPost(path) && !NOT_GUIDES.has(path));
const retiredPosts = retired.filter((path) => path.startsWith('/blogs/'));
const live = withoutRetiredArticles(articlesBySlugBatch1);
const allRedirects = [...legacyRedirects301, ...legacyRedirects, ...intentRedirects];

test('every deleted path was a real guide, and is listed once', () => {
  assert.equal(new Set(retired).size, retired.length);
  assert.deepEqual(retiredGuides.filter((path) => !(path.slice(1) in articlesBySlugBatch1)), []);
});

test('the 24 deleted blog posts leave the post list', () => {
  assert.equal(retiredPosts.length, 24);
  const deleted = (path) => isRetiredPage(path.toLowerCase());
  assert.deepEqual(VILLA_BLOG_POSTS.filter((p) => deleted(`/blogs/${p.slug}`) || deleted(p.href ?? '/')), []);
});

test('ERP links to deleted pages go to the replacement, or become plain text', () => {
  assert.equal(
    withoutRetiredLinks('<p><a class="x" href="https://himalayavillas.com/blogs/murree-bhurban-hotel/">Hotel</a></p>'),
    '<p><a class="x" href="/hotels-in-bhurban-murree">Hotel</a></p>',
  );
  assert.equal(withoutRetiredLinks('See <a href="/blogs/amenities-that-matter">amenities</a>.'), 'See amenities.');
  const kept = { n: 1, items: ['<a href="/blogs/what-is-accommodation">Accommodation</a>', '<a href="https://example.com/blogs/murree-bhurban-hotel">x</a>'] };
  assert.deepEqual(withoutRetiredLinksDeep(kept), kept);
});

test('deleted guides leave the article list; every other guide stays', () => {
  assert.deepEqual(Object.keys(live).filter(isRetiredPage), []);
  assert.deepEqual(Object.values(live).filter((article) => isRetiredPage(article.slug)).map((a) => a.slug), []);
  assert.equal(Object.keys(live).length, Object.keys(articlesBySlugBatch1).length - retiredGuides.length);
  assert.deepEqual(Object.keys(live).filter((slug) => /^pakistani?-/.test(slug)), []);
});

test('no remaining guide mentions a deleted URL', () => {
  const found = Object.entries(live).flatMap(([slug, article]) =>
    [...JSON.stringify(article).matchAll(/\/[a-z0-9]+(?:-[a-z0-9]+)+/g)]
      .map(([path]) => path)
      .filter(isRetiredPage)
      .map((path) => `${slug} → ${path}`),
  );
  assert.deepEqual(found, []);
});

test('redirects reach a live page in one hop, and none points at a deleted page', () => {
  const sources = new Set(allRedirects.map((r) => r.source.toLowerCase()));
  for (const { source, destination } of allRedirects) assert.equal(isRetiredPage(destination), false, source);
  for (const [source, destination] of Object.entries(RETIRED_PAGE_REDIRECTS)) {
    assert.equal(sources.has(destination), false, `${source} chains through ${destination}`);
    assert.equal(isRemovedPage(destination), false, destination);
    // Guides must exist; section pages (/accommodations/…, /events/…) are routes.
    if (destination.lastIndexOf('/') === 0 && !ROUTES.has(destination)) assert.ok(destination.slice(1) in live, destination);
    assert.equal(legacyRedirects301.find((r) => r.source === source)?.statusCode, 301, source);
  }
  for (const path of GONE_PAGE_PATHS) assert.equal(sources.has(path), false, path);
});

test('410 check ignores case and a trailing slash, and leaves other pages alone', () => {
  assert.equal(isGonePage('/Viva-Pines-Murree-Guide/'), true);
  for (const path of ['/Murree-In-June', '/music/reserve-our-concert-venue', '/blogs/seasons-in-the-hills', '/blog/seasons-in-the-hills', '/blogs/bhurban-mountain-escape', '/blog/bhurban-mountain-escape']) {
    assert.equal(isGonePage(path), true, path);
  }
  for (const path of ['/', '/murree-in-december', '/best-time-to-visit-murree', '/accommodations/villas']) {
    assert.equal(isGonePage(path), false, path);
  }
});
