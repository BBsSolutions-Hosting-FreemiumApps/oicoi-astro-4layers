// Verificatie van de Astro-build-output tegen basis-0/content/pages.json.
// Draait na `astro build` (npm run verify = build + test):
// - alle 5 routes bestaan in dist/
// - elke pagina toont titel + meta description uit pages.json
// - de homepage bevat de hero (kop + cta) en de 3 highlights uit pages.json
// - /diensten heeft een page-header + 4 dienst-items; /contact een contact-block
// - de gebundelde CSS bevat zowel de tokens als het theme
// - geen client-side JS in de output; geen lekken van interne bron-data
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(here, '..');
const repoRoot = join(projectRoot, '..');
const dist = join(projectRoot, 'dist');

const source = JSON.parse(readFileSync(join(repoRoot, 'basis-0/content/pages.json'), 'utf8'));
const pages = source.pages;

const routeFile = (slug) => join(dist, slug === '/' ? 'index.html' : `${slug.slice(1)}/index.html`);
const readRoute = (slug) => readFileSync(routeFile(slug), 'utf8');

// Astro escape't tekstuele waarden naar HTML-entities (bijv. "&" → "&amp;");
// verwachte waarden uit pages.json daarom met dezelfde escaping vergelijken.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

test('build-output bestaat (dist/)', () => {
  assert.ok(existsSync(dist), 'dist/ ontbreekt — draai eerst npm run build');
});

test('alle pagina-slugs uit pages.json bestaan als route in dist/', () => {
  assert.equal(pages.length, 5, 'pages.json bevat 5 pagina’s');
  for (const page of pages) assert.ok(existsSync(routeFile(page.slug)), `route ontbreekt: ${page.slug}`);
});

test('elke pagina toont title en meta description uit pages.json', () => {
  for (const page of pages) {
    const html = readRoute(page.slug);
    assert.ok(html.includes(`<title>${esc(page.title)}</title>`), `titel ontbreekt op ${page.slug}`);
    assert.ok(
      html.includes(`<meta name="description" content="${esc(page.description)}">`),
      `meta description ontbreekt op ${page.slug}`
    );
  }
});

test('homepage bevat de hero (kop + cta) en de highlights uit pages.json', () => {
  const home = pages.find((p) => p.slug === '/');
  const html = readRoute('/');
  const hero = home.sections.find((s) => s.type === 'hero');
  const highlights = home.sections.find((s) => s.type === 'highlights');

  // Hero: kop, subheading en de cta via de globale cta-whitelist.
  assert.ok(html.includes(`<h1>${esc(hero.heading)}</h1>`), 'hero-kop ontbreekt');
  assert.ok(html.includes(esc(hero.subheading)), 'hero-subheading ontbreekt');
  assert.ok(html.includes(`<a class="cta" href="${esc(source.cta[hero.ctaKey].href)}">${esc(source.cta[hero.ctaKey].label)}</a>`), 'hero-cta ontbreekt of wijkt af van de cta-whitelist');

  // Highlights: alle items met titel en body.
  assert.ok(html.includes(`<h2>${esc(highlights.heading)}</h2>`), 'highlights-kop ontbreekt');
  for (const item of highlights.items) {
    assert.ok(html.includes(`<h3>${esc(item.title)}</h3>`), `highlight-titel ontbreekt: ${item.title}`);
    assert.ok(html.includes(esc(item.body)), `highlight-body ontbreekt: ${item.title}`);
  }
});

test('/diensten heeft page-header + 4 diensten; /contact heeft contact-block; /privacy heeft page-header', () => {
  const diensten = pages.find((p) => p.id === 'diensten');
  const htmlDiensten = readRoute('/diensten');
  const pageHeader = diensten.sections.find((s) => s.type === 'page-header');
  const items = diensten.sections.find((s) => s.type === 'highlights');
  assert.ok(htmlDiensten.includes(`<h1>${esc(pageHeader.heading)}</h1>`), 'page-header-kop ontbreekt op /diensten');
  assert.equal(items.items.length, 4, '4 dienst-items verwacht');
  for (const item of items.items) assert.ok(htmlDiensten.includes(`<h3>${esc(item.title)}</h3>`), `dienst-titel ontbreekt: ${item.title}`);

  const contact = pages.find((p) => p.id === 'contact');
  const contactBlock = contact.sections.find((s) => s.type === 'contact-block');
  const htmlContact = readRoute('/contact');
  assert.ok(htmlContact.includes(`<h2>${esc(contactBlock.heading)}</h2>`), 'contact-block-kop ontbreekt op /contact');
  assert.ok(htmlContact.includes(esc(contactBlock.body)), 'contact-block-body ontbreekt op /contact');

  const privacy = pages.find((p) => p.id === 'privacy');
  const privacyHeader = privacy.sections.find((s) => s.type === 'page-header');
  const htmlPrivacy = readRoute('/privacy');
  assert.ok(htmlPrivacy.includes(`<h1>${esc(privacyHeader.heading)}</h1>`), 'page-header-kop ontbreekt op /privacy');
});

test('de gebundelde CSS bevat de tokens én het theme', () => {
  const astroDir = join(dist, '_astro');
  assert.ok(existsSync(astroDir), 'dist/_astro ontbreekt — CSS niet gebundeld?');
  const cssFiles = readdirSync(astroDir).filter((f) => f.endsWith('.css'));
  assert.ok(cssFiles.length > 0, 'geen gebundelde CSS gevonden');
  const css = cssFiles.map((f) => readFileSync(join(astroDir, f), 'utf8')).join('\n');
  assert.ok(css.includes('--color-bg'), 'tokens.css-variabelen ontbreken in de bundel');
  assert.ok(css.includes('.highlights'), 'theme.css-regels ontbreken in de bundel');
  for (const page of pages) {
    const html = readRoute(page.slug);
    assert.ok(/<link rel="stylesheet" href="[^"]*\.css">/.test(html), `stylesheet-link ontbreekt op ${page.slug}`);
  }
});

test('geen client-side JS in de output', () => {
  for (const page of pages) assert.ok(!/<script[\s>]/i.test(readRoute(page.slug)), `script-tag gevonden op ${page.slug}`);
});

test('interne top-level keys (meta/visibility) lekken niet in de output', () => {
  for (const page of pages) {
    const html = readRoute(page.slug);
    assert.ok(!html.includes('visibility'), `"visibility" lekt op ${page.slug}`);
    assert.ok(!html.includes('$schema'), `"$schema" lekt op ${page.slug}`);
  }
});
