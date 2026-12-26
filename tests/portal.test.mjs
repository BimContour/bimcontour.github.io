import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { GITHUB_ORG, SITE_ORIGIN, groups, projects, projectBySlug, ui } from '../src/content.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const LANGS = ['ru', 'en'];

execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: ROOT, stdio: 'pipe' });

const read = (relative) => fs.readFileSync(path.join(DIST, relative), 'utf8');
const pagePath = (slug, lang) => `${lang === 'en' ? 'en/' : ''}projects/${slug}/index.html`;
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const expectedSlugs = [
  'bimcontour-bi',
  'revit-data-exporter',
  'bimcontour-storage',
  'bi-platform',
  'bimcontour-revit-plugins',
  'bimcontour-revit-template',
  'mcp',
  'bim-viewer',
];

const palette = [];
for (const lang of LANGS) {
  palette.push([`/${lang === 'en' ? 'en/' : ''}`, lang === 'ru' ? 'ru' : 'en', lang === 'ru' ? '/en/' : '/']);
  for (const project of projects) {
    const route = `/${lang === 'en' ? 'en/' : ''}projects/${project.slug}/`;
    const other = lang === 'ru' ? '/en/' : '/';
    palette.push([route, lang, `${other}projects/${project.slug}/`]);
  }
}

const legacyRoutes = [
  ['/bimcontour-bi/', 'ru', '/projects/bimcontour-bi/', 'bimcontour-bi'],
  ['/bimcontour-bi/en/', 'en', '/en/projects/bimcontour-bi/', 'bimcontour-bi'],
  ['/bimcontour-site/', 'ru', '/projects/bimcontour-revit-plugins/', 'bimcontour-revit-plugins'],
  ['/bimcontour-site/en/', 'en', '/en/projects/bimcontour-revit-plugins/', 'bimcontour-revit-plugins'],
];

function allHtmlFiles(directory = DIST) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...allHtmlFiles(full));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

test('content model covers eight projects in three groups with complete localisations', () => {
  assert.deepEqual(projects.map((project) => project.slug), expectedSlugs);
  assert.equal(new Set(projects.map((project) => project.slug)).size, projects.length);
  assert.deepEqual(groups.map((group) => group.id), ['analytics', 'revit', 'viewer']);
  assert.equal(projectBySlug.size, 8);
  assert.equal(projectBySlug.has('bimcontour-site'), false);
  assert.equal(groups.some((group) => group.id === 'web'), false);

  for (const project of projects) {
    assert.ok(groups.some((group) => group.id === project.group), `${project.slug}: unknown group`);
    assert.match(project.repo, /^https:\/\/github\.com\/BimContour\//);
    for (const lang of LANGS) {
      for (const field of ['name', 'tagline', 'summary']) {
        assert.ok(project[field][lang].trim().length > 5, `${project.slug}.${field}.${lang}`);
      }
      assert.ok(project.overview.length >= 2, `${project.slug}: overview.${lang}`);
      assert.ok(project.highlights.length >= 5, `${project.slug}: highlights.${lang}`);
      assert.ok(project.chips.length >= 2, `${project.slug}: chips.${lang}`);
      assert.ok(project.quickstart.title[lang] && project.quickstart.intro[lang]);
      for (const paragraph of project.overview) assert.ok(paragraph[lang].trim().length > 30);
      for (const item of project.highlights) assert.ok(item[lang].trim().length > 15);
      assert.ok(project.stack.length > 0);
    }
    for (const related of project.related) {
      assert.ok(projectBySlug.has(related), `${project.slug}: unknown related ${related}`);
      assert.notEqual(related, project.slug);
    }
    for (const link of project.official || []) {
      assert.match(link.url, /^https:\/\//);
      assert.ok(link.label.ru && link.label.en);
    }
  }
  for (const lang of LANGS) {
    assert.equal(ui[lang].hero.stats.find((stat) => stat.value === '8') !== undefined, true);
    assert.equal(ui[lang].hero.stats.find((stat) => stat.value === '18') !== undefined, true);
    assert.equal(ui[lang].hero.stats.find((stat) => stat.value === '101') !== undefined, true);
  }
});

test('MCP points to its real home inside Revit Template and carries the safety warning', () => {
  const mcp = projectBySlug.get('mcp');
  assert.equal(mcp.repo, 'https://github.com/BimContour/bimcontour-revit-template');
  assert.match(mcp.location.ru, /BimContour\.Revit\.Mcp/);
  assert.match(mcp.quickstart.code, /BimContour\.Revit\.Mcp\.Server\.exe/);
  for (const lang of LANGS) {
    assert.match(mcp.quickstart.note[lang], /Режим силы|Power mode/);
    assert.match(mcp.quickstart.note[lang], /send_code/);
    const html = read(pagePath('mcp', lang));
    assert.match(html, /class="callout callout--warning"/);
    assert.match(html, /src\/BimContour\.Revit\.Mcp/);
    assert.match(html, /https:\/\/github\.com\/BimContour\/bimcontour-revit-template\/tree\/main\/src\/BimContour\.Revit\.Mcp\/docs-for-user/);
  }
});

test('expected static routes and assets are generated', () => {
  assert.equal(allHtmlFiles().length, 19 + legacyRoutes.length, '18 canonical pages, four legacy aliases and 404.html');
  assert.equal(fs.existsSync(path.join(DIST, 'projects', 'bimcontour-site')), false);
  assert.equal(fs.existsSync(path.join(DIST, 'en', 'projects', 'bimcontour-site')), false);
  for (const [route] of palette) {
    const relative = route === '/' ? 'index.html' : `${route.slice(1)}index.html`;
    assert.ok(fs.existsSync(path.join(DIST, relative)), `missing ${relative}`);
  }
  for (const asset of ['styles.css', 'logo.svg', 'favicon.svg', 'og.svg', 'og.png']) {
    assert.ok(fs.statSync(path.join(DIST, 'assets', asset)).size > 100, `missing asset ${asset}`);
  }
  assert.ok(fs.existsSync(path.join(DIST, '.nojekyll')));
  assert.ok(fs.existsSync(path.join(DIST, '404.html')));
  const png = fs.readFileSync(path.join(DIST, 'assets', 'og.png'));
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  assert.ok(fs.statSync(path.join(DIST, 'assets', 'og.png')).size < 1_000_000, 'OG image should stay lightweight');
});

test('home page in both languages links every project to its web review and source code', () => {
  for (const lang of LANGS) {
    const html = read(lang === 'ru' ? 'index.html' : 'en/index.html');
    const t = ui[lang];
    assert.match(html, new RegExp(`<html lang="${t.htmlLang}">`));
    assert.ok(html.includes(`<title>${escapeHtml(t.metaHomeTitle)}</title>`));
    assert.ok(html.includes(`rel="canonical" href="${SITE_ORIGIN}${lang === 'ru' ? '/' : '/en/'}"`));
    assert.equal((html.match(/class="project-card /g) || []).length, 8);
    assert.equal((html.match(/class="card-link card-link--overview"/g) || []).length, 8);
    assert.equal((html.match(/class="card-link card-link--source"/g) || []).length, 8);
    assert.equal(html.includes('projects/bimcontour-site/'), false, `${lang}: the catalogue must not be listed as a project`);
    for (const project of projects) {
      const href = `/${lang === 'en' ? 'en/' : ''}projects/${project.slug}/`;
      assert.ok(html.includes(`href="${href}"`), `${lang}: no overview link for ${project.slug}`);
      assert.ok(html.includes(escapeHtml(project.name[lang])), `${lang}: no card title for ${project.slug}`);
      assert.ok(html.includes(`href="${project.repo}"`), `${lang}: no source link for ${project.slug}`);
    }
    assert.ok(html.includes(`${escapeHtml(GITHUB_ORG)}`));
    assert.ok(html.includes('id="architecture"'));
    assert.ok(html.includes('id="start"'));
    assert.ok(html.includes('application/ld+json'));
    assert.ok(!html.includes('[object Object]'));
    assert.ok(!html.includes('undefined'));
    assert.equal(html.includes('Веб-экосистема'), false);
    assert.equal(html.includes('Точки входа'), false);
    assert.equal(html.includes('Web ecosystem'), false);
    assert.equal(html.includes('Entry points'), false);
    assert.equal(html.includes('04 ·'), false);
  }
  const ru = read('index.html');
  assert.ok(ru.includes('Веб-обзор'));
  assert.ok(ru.includes('Восемь проектов одной открытой экосистемы'));
  assert.ok(ru.includes('8 проектов · один контур'));
  const en = read('en/index.html');
  assert.ok(en.includes('Web review'));
  assert.ok(en.includes('Eight projects, one open ecosystem'));
  assert.ok(en.includes('8 projects · one contour'));
});

test('every project has a complete bilingual web review with metadata and actions', () => {
  for (const project of projects) {
    for (const lang of LANGS) {
      const html = read(pagePath(project.slug, lang));
      const t = ui[lang];
      const other = lang === 'ru' ? 'en' : 'ru';
      const own = `/${lang === 'en' ? 'en/' : ''}projects/${project.slug}/`;
      const alternate = `/${other === 'en' ? 'en/' : ''}projects/${project.slug}/`;
      assert.match(html, new RegExp(`<html lang="${t.htmlLang}">`));
      assert.equal((html.match(/<h1>/g) || []).length, 1, `${project.slug}/${lang}: one h1`);
      assert.equal((html.match(/<h2>/g) || []).length >= 3, true, `${project.slug}/${lang}: content sections`);
      assert.ok(html.includes(`<h1>${escapeHtml(project.name[lang])}</h1>`));
      assert.ok(html.includes(`rel="canonical" href="${SITE_ORIGIN}${own}"`));
      assert.ok(html.includes(`rel="alternate" hreflang="${other}" href="${SITE_ORIGIN}${alternate}"`));
      assert.ok(html.includes(`class="lang-switch" href="${alternate}" hreflang="${other}"`), 'language switch should target translation');
      assert.ok(html.includes(`href="${project.repo}"`));
      assert.equal((html.match(/class="feature-list"/g) || []).length, 1);
      assert.equal((html.match(/class="feature-check"/g) || []).length, project.highlights.length);
      assert.equal((html.match(/class="chips project-chips"/g) || []).length, 1);
      assert.equal((html.match(/class="related-card /g) || []).length, project.related.length);
      for (const item of project.highlights) assert.ok(html.includes(escapeHtml(item[lang])));
      for (const paragraph of project.overview) assert.ok(html.includes(escapeHtml(paragraph[lang])));
      for (const related of project.related) {
        assert.ok(html.includes(`href="/${lang === 'en' ? 'en/' : ''}projects/${related}/"`));
      }
      for (const link of project.official || []) {
        assert.ok(html.includes(`href="${link.url}"`));
        assert.ok(html.includes(escapeHtml(link.label[lang])));
      }
      if (project.quickstart.code) {
        assert.ok(html.includes('class="code-window"'));
        assert.ok(html.includes(escapeHtml(project.quickstart.code.split('\n')[0])));
      }
      if (project.quickstart.steps) {
        assert.equal((html.match(/<li>/g) || []).length >= project.quickstart.steps.length, true);
      }
      assert.ok(html.includes('id="quickstart"'));
      assert.ok(html.includes(escapeHtml(project.quickstart.title[lang])));
      assert.ok(html.includes(escapeHtml(t.detail.relationsTitle)));
      assert.ok(!html.includes('[object Object]'));
      assert.ok(!html.includes('undefined'));
    }
  }
});

test('quick starts contain the commands and warnings users actually need', () => {
  const bi = read(pagePath('bimcontour-bi', 'ru'));
  assert.ok(bi.includes('git clone --recurse-submodules https://github.com/BimContour/bimcontour-bi.git'));
  assert.ok(bi.includes('node platform/build.mjs'));
  assert.ok(bi.includes('http://localhost:8790'));
  const storage = read(pagePath('bimcontour-storage', 'en'));
  assert.ok(storage.includes('127.0.0.1:8788'));
  assert.ok(storage.includes('Node.js 22+'));
  const exporter = read(pagePath('revit-data-exporter', 'ru'));
  assert.ok(exporter.includes('powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\build.ps1'));
  const template = read(pagePath('bimcontour-revit-template', 'en'));
  assert.ok(template.includes('make build REVIT=24'));
  assert.ok(template.includes('make deploy REVIT=24'));
  assert.ok(template.includes('Debug'));
  const viewer = read(pagePath('bim-viewer', 'ru'));
  assert.ok(viewer.includes('127.0.0.1:8789'));
  assert.ok(viewer.includes('Three.js'));
  const plugins = read(pagePath('bimcontour-revit-plugins', 'ru'));
  assert.ok(plugins.includes('18 плагинов'));
  assert.ok(plugins.includes('v1.0.3'));
  assert.ok(plugins.includes('https://github.com/BimContour/bimcontour-revit-plugins/releases/latest'));
  const mcp = read(pagePath('mcp', 'en'));
  assert.ok(mcp.includes('Power mode'));
  assert.ok(mcp.includes('101'));
  assert.ok(mcp.includes('C:\\\\Users\\\\&lt;user&gt;'));
});

test('retired standalone websites serve the shared bilingual BimContour template', () => {
  const bi = projectBySlug.get('bimcontour-bi');
  const plugins = projectBySlug.get('bimcontour-revit-plugins');
  assert.equal(bi.legacyAlias, 'bimcontour-bi');
  assert.equal(bi.official, undefined);
  assert.equal(plugins.legacyAlias, 'bimcontour-site');
  assert.deepEqual(
    plugins.official?.map((link) => link.url),
    ['https://github.com/BimContour/bimcontour-revit-plugins/releases/latest'],
    'the plugin project should keep only its maintained release destination',
  );
  const sitemap = read('sitemap.xml');
  for (const [alias, lang, canonicalPath, slug] of legacyRoutes) {
    const project = projectBySlug.get(slug);
    const html = read(`${alias.slice(1)}index.html`);
    const t = ui[lang];
    assert.match(html, new RegExp(`<html lang="${t.htmlLang}">`), `${alias}: language`);
    assert.ok(html.includes('<meta name="robots" content="noindex, follow">'), `${alias}: noindex`);
    assert.ok(html.includes(`rel="canonical" href="${SITE_ORIGIN}${canonicalPath}"`), `${alias}: canonical`);
    assert.ok(html.includes('href="/assets/styles.css"'), `${alias}: shared stylesheet`);
    assert.ok(html.includes('src="/assets/logo.svg"'), `${alias}: shared logo`);
    assert.ok(html.includes('class="site-header"'), `${alias}: shared header`);
    assert.ok(html.includes(`<h1>${escapeHtml(project.name[lang])}</h1>`), `${alias}: project heading`);
    assert.ok(html.includes(escapeHtml(project.overview[0][lang])), `${alias}: project copy`);
    assert.ok(!html.includes('href="styles.css"'), `${alias}: old standalone stylesheet must not be used`);
    assert.ok(!sitemap.includes(`${SITE_ORIGIN}${alias}`), `${alias}: compatibility alias must stay out of sitemap`);
  }
});

test('all internal href and src references resolve to generated files', () => {
  const htmlFiles = allHtmlFiles();
  let checked = 0;
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const raw = match[1].replaceAll('&amp;', '&');
      if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(raw) || raw.startsWith('#')) continue;
      if (raw === '/404.html') continue;
      const pathname = decodeURIComponent(raw.split('#')[0].split('?')[0]);
      assert.ok(pathname.startsWith('/'), `${path.relative(DIST, file)}: expected root-relative link, got ${raw}`);
      const candidate = pathname.endsWith('/') ? path.join(DIST, pathname, 'index.html') : path.join(DIST, pathname);
      assert.ok(fs.existsSync(candidate), `${path.relative(DIST, file)}: broken internal link ${raw}`);
      checked += 1;
    }
  }
  assert.ok(checked > 250, `expected a thorough link check, checked ${checked}`);
});

test('sitemap, robots.txt, canonical URLs and 404 are consistent', () => {
  const sitemap = read('sitemap.xml');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].replaceAll('&amp;', '&'));
  assert.equal(locs.length, 18);
  assert.equal(new Set(locs).size, 18);
  assert.ok(sitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'));
  for (const loc of locs) {
    assert.ok(loc.startsWith(`${SITE_ORIGIN}/`));
    const relative = loc.slice(SITE_ORIGIN.length + 1);
    assert.ok(fs.existsSync(path.join(DIST, relative, 'index.html')), `sitemap points to missing ${loc}`);
  }
  assert.ok(locs.includes(`${SITE_ORIGIN}/`));
  assert.ok(locs.includes(`${SITE_ORIGIN}/en/`));
  for (const project of projects) {
    assert.ok(locs.includes(`${SITE_ORIGIN}/projects/${project.slug}/`));
    assert.ok(locs.includes(`${SITE_ORIGIN}/en/projects/${project.slug}/`));
  }
  const robots = read('robots.txt');
  assert.ok(robots.includes('Allow: /'));
  assert.ok(robots.includes(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`));
  const four = read('404.html');
  assert.ok(four.includes('noindex, follow'));
  assert.ok(four.includes('404'));
  assert.ok(four.includes('href="/"'));
});

test('generated pages do not reference retired repository names or leak build noise', () => {
  const stale = [
    'BimContour/bim-viewer',
    'BimContour/bi-platform',
    'BimContour/revit-data-exporter',
    'BimContour/bimcontour-plugins',
    'BimContour/bim-contour',
    'bimcontour-site',
  ];
  for (const file of [...allHtmlFiles(), path.join(DIST, 'sitemap.xml')]) {
    const text = fs.readFileSync(file, 'utf8');
    for (const value of stale) assert.ok(!text.includes(value), `${path.relative(DIST, file)} includes stale ${value}`);
  }
});
