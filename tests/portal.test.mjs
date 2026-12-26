import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { GITHUB_ORG, SITE_ORIGIN, groups, projects, projectBySlug, ui } from '../src/content.mjs';
import {
  REVIT_PLUGINS_SOURCE,
  revitPluginBySlug,
  revitPluginGroups,
  revitPlugins,
} from '../src/revit-plugins.mjs';
import { revitPluginScreenshots, revitPluginVideos } from '../src/revit-plugin-extras.mjs';
import { revitPluginNarratives } from '../src/revit-plugin-narrative.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const LANGS = ['ru', 'en'];

execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: ROOT, stdio: 'pipe' });

const read = (relative) => fs.readFileSync(path.join(DIST, relative), 'utf8');
const pagePath = (slug, lang) => `${lang === 'en' ? 'en/' : ''}projects/${slug}/index.html`;
const pluginPagePath = (slug, lang) => `${lang === 'en' ? 'en/' : ''}projects/bimcontour-revit-plugins/${slug}/index.html`;
const projectSlug = 'bimcontour-revit-plugins';
const projectRoute = (slug, lang) => `/${lang === 'en' ? 'en/' : ''}projects/${slug}/`;
const pluginRoute = (slug, lang) => `${projectRoute(projectSlug, lang)}${slug}/`;
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const decodeEntities = (value) =>
  value.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (entity, code) => {
    if (code === 'amp') return '&';
    if (code === 'lt') return '<';
    if (code === 'gt') return '>';
    if (code === 'quot') return '"';
    if (code === 'apos') return "'";
    if (code === 'nbsp') return ' ';
    const numeric = code[1].toLowerCase() === 'x' ? Number.parseInt(code.slice(2), 16) : Number(code.slice(1));
    return Number.isFinite(numeric) ? String.fromCodePoint(numeric) : entity;
  });
const compactText = (value) => value.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
// A readable text projection of the Markdown used by the plugin team. Comparing
// letters and digits ignores formatting and whitespace while still detecting
// any truncated paragraph, table, list, or code sample.
const markdownComparableText = (markdown) =>
  decodeEntities(markdown)
    .replace(/```[^\n]*\n/g, '')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*\|?(?:\s*:?-+:?\s*\|)+\s*:?-*:?\s*$/gm, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*|__|`/g, '')
    .replace(/^(?:[-*+]|\d+\.)\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/\|/g, ' ')
    .replace(/^\s*---+\s*$/gm, ' ');
const REVIT_GUIDES_SRC = path.join(ROOT, 'src', 'revit-plugins');
const guideFiles = (slug) =>
  fs
    .readdirSync(path.join(REVIT_GUIDES_SRC, slug))
    .filter((name) => name.endsWith('.md'))
    .sort();
const groupFor = (plugin) => revitPluginGroups.find((group) => group.id === plugin.group);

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

const legacyProjectRoutes = [
  ['/bimcontour-bi/', 'ru', '/projects/bimcontour-bi/', 'bimcontour-bi'],
  ['/bimcontour-bi/en/', 'en', '/en/projects/bimcontour-bi/', 'bimcontour-bi'],
  ['/bimcontour-site/', 'ru', '/projects/bimcontour-revit-plugins/', 'bimcontour-revit-plugins'],
  ['/bimcontour-site/en/', 'en', '/en/projects/bimcontour-revit-plugins/', 'bimcontour-revit-plugins'],
  ['/bimcontour-site/plugins/', 'ru', '/projects/bimcontour-revit-plugins/', 'bimcontour-revit-plugins'],
  ['/bimcontour-site/en/plugins/', 'en', '/en/projects/bimcontour-revit-plugins/', 'bimcontour-revit-plugins'],
];

// Former standalone catalogue plugin slugs mapped to their current modules.
const legacyPluginRoutes = Object.entries({
  codes: 'assigner-class',
  schedules: 'code-schedules',
  'stub-code': 'stub-code',
  'mass-by-section': 'element-length',
  'params-by-filter': 'filter-assigner',
  'level-param': 'level-parameter',
  'section-param': 'section-parameter',
  'room-purpose': 'room-purpose',
  'param-transfer': 'parameter-manager',
  'param-validator': 'parameter-validator',
  duplicates: 'duplicate-finder',
  tep: 'tep',
  'model-init': 'model-initializator',
  'model-compare': 'model-comparer',
  'linked-finder': 'linked-element-finder',
  'wall-by-face': 'wall-by-face',
  'smart-contour': 'smart-contour',
  'smart-marks': 'smart-marks',
}).flatMap(([oldSlug, newSlug]) =>
  LANGS.map((lang) => [
    `/bimcontour-site/${lang === 'en' ? 'en/' : ''}plugins/${oldSlug}/`,
    lang,
    `${lang === 'en' ? '/en' : ''}/projects/bimcontour-revit-plugins/${newSlug}/`,
    newSlug,
  ]),
);

const legacyAliasCount = legacyProjectRoutes.length + legacyPluginRoutes.length;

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
    assert.equal(ui[lang].hero.stats.find((stat) => stat.value === String(revitPlugins.length)) !== undefined, true);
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
  assert.equal(
    allHtmlFiles().length,
    19 + revitPlugins.length * 2 + legacyAliasCount,
    'canonical project and plugin pages, legacy aliases and 404.html',
  );
  assert.equal(fs.existsSync(path.join(DIST, 'projects', 'bimcontour-site')), false);
  assert.equal(fs.existsSync(path.join(DIST, 'en', 'projects', 'bimcontour-site')), false);
  for (const [route] of palette) {
    const relative = route === '/' ? 'index.html' : `${route.slice(1)}index.html`;
    assert.ok(fs.existsSync(path.join(DIST, relative)), `missing ${relative}`);
  }
  for (const plugin of revitPlugins) {
    for (const lang of LANGS) {
      assert.ok(fs.existsSync(path.join(DIST, pluginPagePath(plugin.slug, lang))), `${plugin.slug}/${lang}: page missing`);
    }
  }
  for (const asset of ['styles.css', 'catalogue.js', 'plugin-tabs.js', 'logo.svg', 'favicon.svg', 'og.svg', 'og.png']) {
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
    const pluginProjectHref = `/${lang === 'en' ? 'en/' : ''}projects/${projectSlug}/`;
    assert.ok(html.includes(`href="${pluginProjectHref}#catalogue"`), `${lang}: home should link to the plugin catalogue`);
    assert.ok(html.includes(`href="${pluginProjectHref}#quickstart"`), `${lang}: home should link to plugin installation`);
    assert.ok(html.includes(escapeHtml(ui[lang].catalogue.navLabel)), `${lang}: home should name the plugin catalogue`);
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
  assert.ok(plugins.includes('25 плагинов'));
  assert.ok(plugins.includes('v1.0.3'));
  assert.ok(plugins.includes('https://github.com/BimContour/bimcontour-revit-plugins/releases/latest'));
  const mcp = read(pagePath('mcp', 'en'));
  assert.ok(mcp.includes('Power mode'));
  assert.ok(mcp.includes('101'));
  assert.ok(mcp.includes('C:\\\\Users\\\\&lt;user&gt;'));
});

test('Revit plugin catalogue data covers every current module and its complete guide snapshot', () => {
  assert.deepEqual(
    revitPlugins.map((plugin) => plugin.slug),
    [
      'assigner-class',
      'code-schedules',
      'parameter-validator',
      'filter-assigner',
      'level-parameter',
      'parameter-manager',
      'room-purpose',
      'section-parameter',
      'stub-code',
      'curtain-wall-rounding',
      'cutoff',
      'duplicate-finder',
      'element-area',
      'element-length',
      'element-volume',
      'linked-element-finder',
      'model-comparer',
      'model-initializator',
      'mullion-merge',
      'panel-to-wall',
      'railing-flip',
      'smart-contour',
      'smart-marks',
      'tep',
      'wall-by-face',
    ],
  );
  assert.deepEqual(revitPluginGroups.map((group) => group.id), ['semantic', 'parameters', 'model']);
  assert.equal(revitPlugins.length, 25);
  assert.equal(revitPluginBySlug.size, revitPlugins.length);
  assert.equal(new Set(revitPlugins.map((plugin) => plugin.module)).size, revitPlugins.length);
  assert.equal(REVIT_PLUGINS_SOURCE.repository, 'https://github.com/BimContour/bimcontour-revit-plugins');
  assert.match(REVIT_PLUGINS_SOURCE.commit, /^[a-f0-9]{40}$/);
  assert.equal(REVIT_PLUGINS_SOURCE.modules, revitPlugins.length);
  assert.equal(REVIT_PLUGINS_SOURCE.synced, '2026-12-26');
  assert.equal(REVIT_PLUGINS_SOURCE.guides, 100);

  const groupCounts = {};
  let guideTotal = 0;
  for (const plugin of revitPlugins) {
    assert.match(plugin.module, /^BimContour\.Revit\.[A-Za-z]+$/);
    assert.ok(revitPluginGroups.some((group) => group.id === plugin.group), `${plugin.slug}: unknown group`);
    groupCounts[plugin.group] = (groupCounts[plugin.group] ?? 0) + 1;
    assert.match(plugin.icon, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    for (const lang of LANGS) {
      assert.ok(plugin.name[lang].length >= 3, `${plugin.slug}.name.${lang}`);
      assert.ok(plugin.tagline[lang].length >= 3, `${plugin.slug}.tagline.${lang}`);
      assert.ok(plugin.description[lang].length > 30, `${plugin.slug}.description.${lang} is not descriptive`);
    }
    const files = guideFiles(plugin.slug);
    assert.ok(files.length >= 1, `${plugin.slug}: guide files missing`);
    guideTotal += files.length;
    for (const [index, filename] of files.entries()) {
      assert.equal(filename, `${String(index + 1).padStart(2, '0')}.md`, `${plugin.slug}: non-sequential guide snapshot`);
      const markdown = fs.readFileSync(path.join(REVIT_GUIDES_SRC, plugin.slug, filename), 'utf8');
      assert.match(markdown, /^# .+\n/, `${plugin.slug}/${filename}: chapter title`);
      assert.ok(markdown.length > 300, `${plugin.slug}/${filename}: unexpected short guide`);
      assert.ok(!markdown.includes('\r'), `${plugin.slug}/${filename}: normalize line endings`);
    }
  }
  assert.deepEqual(groupCounts, { semantic: 3, parameters: 6, model: 16 });
  assert.equal(guideTotal, REVIT_PLUGINS_SOURCE.guides);
  for (const lang of LANGS) {
    assert.ok(ui[lang].catalogue.instructionTitle === 'Инструкция');
    assert.ok(ui[lang].catalogue.lead.includes('{count}'));
  }
});

test('the Revit project page is a searchable catalogue with every plugin description', () => {
  for (const lang of LANGS) {
    const html = read(pagePath(projectSlug, lang));
    const c = ui[lang].catalogue;
    const start = html.indexOf('<section class="section catalogue-section');
    const end = html.indexOf('</section>', start);
    assert.ok(start > 0 && end > start, `${lang}: catalogue section missing`);
    const catalogue = html.slice(start, end);
    assert.equal((catalogue.match(/<article class="project-card catalogue-card accent-revit">/g) || []).length, revitPlugins.length);
    assert.equal((catalogue.match(/<li class="catalogue-item" data-plugin="/g) || []).length, revitPlugins.length);
    assert.equal((catalogue.match(/data-catalogue-filter="/g) || []).length, revitPluginGroups.length + 1);
    assert.ok(catalogue.includes('id="catalogue-title"'));
    assert.ok(catalogue.includes('id="plugin-search"'));
    assert.ok(catalogue.includes(`placeholder="${escapeHtml(c.searchPlaceholder)}"`));
    assert.ok(catalogue.includes(`data-showing-template="${escapeHtml(c.showing)}"`));
    assert.ok(catalogue.includes('src="/assets/catalogue.js"'));
    assert.ok(catalogue.includes(escapeHtml(c.lead.replace('{count}', String(revitPlugins.length)))));
    assert.ok(catalogue.includes(escapeHtml(c.open)));
    for (const group of revitPluginGroups) {
      assert.ok(catalogue.includes(escapeHtml(group.name[lang])), `${lang}: group ${group.id} missing from filters`);
      const count = revitPlugins.filter((plugin) => plugin.group === group.id).length;
      assert.ok(catalogue.includes(`data-catalogue-filter="${group.id}"`), `${lang}: filter for ${group.id}`);
      assert.ok(catalogue.includes(`${escapeHtml(group.name[lang])} <span>${count}</span>`), `${lang}: count for ${group.id}`);
    }
    for (const plugin of revitPlugins) {
      const cardClass = `href="${pluginRoute(plugin.slug, lang)}"`;
      assert.ok(catalogue.includes(cardClass), `${lang}/${plugin.slug}: missing card link`);
      const cardStart = catalogue.indexOf(`data-plugin="${plugin.slug}"`);
      assert.ok(cardStart > 0, `${lang}/${plugin.slug}: missing card`);
      const cardEnd = catalogue.indexOf('</li>', cardStart);
      const card = catalogue.slice(cardStart, cardEnd);
      assert.ok(card.includes(escapeHtml(plugin.name[lang])), `${lang}/${plugin.slug}: no name`);
      assert.ok(card.includes(escapeHtml(plugin.description[lang])), `${lang}/${plugin.slug}: no description`);
      assert.ok(card.includes(escapeHtml(groupFor(plugin).name[lang])), `${lang}/${plugin.slug}: no group`);
      assert.ok(card.includes(`${guideFiles(plugin.slug).length} `), `${lang}/${plugin.slug}: no guide chapter count`);
      assert.ok(card.includes(`data-group="${plugin.group}"`), `${lang}/${plugin.slug}: filter data`);
      assert.ok(card.includes(`data-search="`), `${lang}/${plugin.slug}: search data`);
    }
    const project = projectBySlug.get(projectSlug);
    const hero = html.slice(html.indexOf('<section class="project-hero'), html.indexOf('<section class="section catalogue-section'));
    assert.ok(hero.includes('href="#catalogue"'), `${lang}: catalogue is not the primary hero action`);
    assert.ok(hero.includes(escapeHtml(c.navLabel)));
    assert.ok(hero.includes(escapeHtml(project.tagline[lang])));
    const home = read(lang === 'ru' ? 'index.html' : 'en/index.html');
    assert.ok(home.includes(`href="${projectRoute(projectSlug, lang)}#catalogue"`), `${lang}: home and footer catalogue link`);
  }
});

test('every plugin page renders its complete description and full Инструкция in the portal template', () => {
  for (const plugin of revitPlugins) {
    const group = groupFor(plugin);
    const guide = guideFiles(plugin.slug);
    for (const lang of LANGS) {
      const html = read(pluginPagePath(plugin.slug, lang));
      const t = ui[lang];
      const c = t.catalogue;
      const other = lang === 'ru' ? 'en' : 'ru';
      const own = pluginRoute(plugin.slug, lang);
      const alternate = pluginRoute(plugin.slug, other);
      const expectedTitle =
        lang === 'ru'
          ? `${plugin.name.ru} — BimContour Revit Plugins | инструкция`
          : `${plugin.name.en} — BimContour Revit Plugins | user guide`;

      assert.match(html, new RegExp(`<html lang="${t.htmlLang}">`), `${plugin.slug}/${lang}: html lang`);
      assert.ok(html.includes(`<title>${escapeHtml(expectedTitle)}</title>`), `${plugin.slug}/${lang}: title`);
      assert.ok(html.includes(`<meta name="description" content="${escapeHtml(plugin.description[lang])}">`));
      assert.ok(html.includes(`rel="canonical" href="${SITE_ORIGIN}${own}"`), `${plugin.slug}/${lang}: canonical`);
      assert.ok(html.includes(`rel="alternate" hreflang="${other}" href="${SITE_ORIGIN}${alternate}"`));
      assert.ok(html.includes(`class="lang-switch" href="${alternate}" hreflang="${other}"`), `${plugin.slug}/${lang}: language switch`);
      assert.ok(!html.includes('<meta name="robots" content="noindex'));
      assert.equal((html.match(/<h1>/g) || []).length, 1, `${plugin.slug}/${lang}: one h1`);
      assert.ok(html.includes(`<h1>${escapeHtml(plugin.name[lang])}</h1>`));
      assert.ok(html.includes(escapeHtml(c.aboutTitle)));
      assert.ok(html.includes(`<p class="prose">${escapeHtml(plugin.description[lang])}</p>`), `${plugin.slug}/${lang}: full description`);
      assert.ok(html.includes('<h2 id="instruction-title">Инструкция</h2>'), `${plugin.slug}/${lang}: instruction heading`);
      assert.ok(html.includes(`<p class="prose manual-intro">${escapeHtml(c.instructionLead.replace('{count}', String(guide.length)))}</p>`));
      assert.ok(html.includes('href="/assets/styles.css"'), `${plugin.slug}/${lang}: shared stylesheet`);
      assert.ok(html.includes('class="site-header"'), `${plugin.slug}/${lang}: shared header`);
      assert.ok(html.includes('href="#instruction"'), `${plugin.slug}/${lang}: read guide action`);
      assert.ok(html.includes(`href="${projectRoute(projectSlug, lang)}#catalogue"`), `${plugin.slug}/${lang}: back to catalogue`);
      assert.ok(html.includes('https://github.com/BimContour/bimcontour-revit-plugins/releases/latest'));
      assert.ok(html.includes(`https://github.com/BimContour/bimcontour-revit-plugins/tree/main/src/${plugin.module}`));
      assert.ok(html.includes(escapeHtml(group.name[lang])));
      assert.ok(html.includes(escapeHtml(plugin.module)));
      assert.ok(!html.includes('[object Object]'));
      assert.ok(!html.includes('undefined'));
      assert.ok(!html.includes('href="page-'), `${plugin.slug}/${lang}: non-portal help link leaked`);

      if (lang === 'en') {
        assert.ok(html.includes('class="callout manual-language-note"'));
        assert.ok(html.includes(escapeHtml(c.languageNote)));
      } else {
        assert.ok(!html.includes('class="callout manual-language-note"'));
      }

      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => decodeEntities(match[1]));
      assert.equal(new Set(ids).size, ids.length, `${plugin.slug}/${lang}: duplicate element ids`);
      const idSet = new Set(ids);
      for (const match of html.matchAll(/href="(#[^"]+)"/g)) {
        assert.ok(idSet.has(decodeURIComponent(match[1].slice(1))), `${plugin.slug}/${lang}: broken in-page anchor ${match[1]}`);
      }

      const chapterRegex = /<section class="manual-chapter" id="(chapter-\d{2})" aria-labelledby="\1-title">\s*<div class="manual-chapter__head"><span class="manual-chapter__num">(\d{2})<\/span><h3 id="\1-title">([^<]+)<\/h3><\/div>/g;
      const chapters = [...html.matchAll(chapterRegex)];
      assert.equal(chapters.length, guide.length, `${plugin.slug}/${lang}: chapter count`);
      assert.equal((html.match(/class="manual-toc__num"/g) || []).length, guide.length * 2, `${plugin.slug}/${lang}: inline and sidebar tables of contents`);
      const withoutScripts = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ');
      const visibleText = compactText(decodeEntities(withoutScripts.replace(/<[^>]*>/g, ' ')));
      for (const [index, filename] of guide.entries()) {
        const raw = fs.readFileSync(path.join(REVIT_GUIDES_SRC, plugin.slug, filename), 'utf8');
        const sourceTitle = raw.match(/^# (.+)\n/)[1];
        const chapter = chapters[index];
        assert.equal(chapter[1], `chapter-${String(index + 1).padStart(2, '0')}`, `${plugin.slug}/${lang}: chapter numbering`);
        assert.equal(decodeEntities(chapter[3]), sourceTitle, `${plugin.slug}/${lang}/${filename}: chapter heading`);
        assert.ok(html.includes(`href="#${chapter[1]}"`), `${plugin.slug}/${lang}/${filename}: contents link`);
        // The complete chapter, not just its heading or a summary, must be on the page.
        const expected = compactText(markdownComparableText(raw));
        assert.ok(expected.length > 150, `${plugin.slug}/${filename}: source guide unexpectedly small`);
        assert.ok(visibleText.includes(expected), `${plugin.slug}/${lang}/${filename}: rendered instruction is incomplete`);
      }
      const expectedSiblings = Math.min(4, revitPlugins.filter((item) => item.group === plugin.group && item.slug !== plugin.slug).length);
      const moreSection = html.slice(html.indexOf('class="container related-section plugin-more"'));
      assert.equal((moreSection.match(/class="related-card accent-revit"/g) || []).length, expectedSiblings);
      assert.ok(html.includes('application/ld+json'));
      const structured = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
      const application = structured['@graph'].find((node) => node['@type'] === 'SoftwareApplication');
      assert.equal(application.name, plugin.name[lang]);
      assert.equal(application.url, `${SITE_ORIGIN}${own}`);
      assert.equal(application.downloadUrl, 'https://github.com/BimContour/bimcontour-revit-plugins/releases/latest');
    }
  }
  const cutoff = read(pluginPagePath('cutoff', 'ru'));
  assert.ok(cutoff.includes('&lt;Id объёма&gt;'), 'literal markup in the guide must be escaped');
  assert.ok(!cutoff.includes('<Id объёма>'));
  const panel = read(pluginPagePath('panel-to-wall', 'ru'));
  assert.ok(panel.includes('&lt;NewWallTypeNamePrefix&gt;'));
  assert.ok(!panel.includes('<NewWallTypeNamePrefix>'));
});

test('every plugin has a distinct bilingual pain-and-value narrative', () => {
  assert.deepEqual(Object.keys(revitPluginNarratives).sort(), revitPlugins.map((plugin) => plugin.slug).sort());
  const texts = new Set();
  for (const plugin of revitPlugins) {
    const narrative = revitPluginNarratives[plugin.slug];
    for (const lang of LANGS) {
      for (const [key, maxLength] of [['pain', 360], ['why', 420]]) {
        const text = narrative[key][lang];
        assert.equal(typeof text, 'string', `${plugin.slug}.${key}.${lang}: must be text`);
        assert.equal(text, text.trim(), `${plugin.slug}.${key}.${lang}: no surrounding whitespace`);
        assert.ok(text.length >= 100 && text.length <= maxLength, `${plugin.slug}.${key}.${lang}: concise complete paragraph`);
        assert.ok(!/[<>{}]/.test(text), `${plugin.slug}.${key}.${lang}: plain text only, no template placeholders`);
        if (lang === 'ru') assert.match(text, /[А-Яа-яЁё]/, `${plugin.slug}.${key}.ru: Russian copy expected`);
        else assert.ok(!/[А-Яа-яЁё]/.test(text), `${plugin.slug}.${key}.en: English copy expected`);
        texts.add(text);
      }
      assert.notEqual(narrative.pain[lang], narrative.why[lang]);
    }
  }
  assert.equal(texts.size, 100, 'all four editorial paragraphs per plugin are unique');
});

test('default description tab leads with the pain, then the value, then the official description', () => {
  for (const plugin of revitPlugins) {
    const narrative = revitPluginNarratives[plugin.slug];
    for (const lang of LANGS) {
      const html = read(pluginPagePath(plugin.slug, lang));
      const c = ui[lang].catalogue;
      const start = html.indexOf('<section class="content-section plugin-panel plugin-description is-active"');
      const end = html.indexOf('id="instruction"', start);
      assert.ok(start > 0 && end > start, `${plugin.slug}/${lang}: default description panel missing`);
      const panel = html.slice(start, end);
      const painHeading = `<h2>${escapeHtml(c.painTitle)}</h2>`;
      const whyHeading = `<h2>${escapeHtml(c.whyTitle)}</h2>`;
      const descriptionHeading = `<h2 id="plugin-description-title">${escapeHtml(c.aboutTitle)}</h2>`;
      const painIndex = panel.indexOf(painHeading);
      const whyIndex = panel.indexOf(whyHeading);
      const descriptionIndex = panel.indexOf(descriptionHeading);
      assert.ok(painIndex > 0 && whyIndex > painIndex && descriptionIndex > whyIndex, `${plugin.slug}/${lang}: pain → value → description order`);
      assert.ok(panel.includes('<article class="plugin-value-card plugin-value-card--pain">'));
      assert.ok(panel.includes(`<p>${escapeHtml(narrative.pain[lang])}</p>`), `${plugin.slug}/${lang}: pain paragraph`);
      assert.ok(panel.includes('<article class="plugin-value-card plugin-value-card--why">'));
      assert.ok(panel.includes(`<p>${escapeHtml(narrative.why[lang])}</p>`), `${plugin.slug}/${lang}: value paragraph`);
      assert.ok(panel.includes(`<p class="kicker">${escapeHtml(c.aboutKicker)}</p>`));
      assert.ok(panel.includes(`<section class="plugin-description-copy" aria-labelledby="plugin-description-title">`));
      assert.ok(panel.includes(`<p class="prose">${escapeHtml(plugin.description[lang])}</p>`), `${plugin.slug}/${lang}: official capabilities description`);
      assert.ok(!panel.includes('manual-gallery'), `${plugin.slug}/${lang}: screenshots stay in the guide tab`);
      assert.ok(!panel.includes('[object Object]'));
    }
  }
});

test('each plugin page uses four progressively enhanced tabs with linked tabpanels', () => {
  for (const plugin of revitPlugins) {
    for (const lang of LANGS) {
      const html = read(pluginPagePath(plugin.slug, lang));
      const c = ui[lang].catalogue;
      const expectedTabs = [
        ['description', c.tabDescription],
        ['instruction', c.tabGuide],
        ['feedback', c.tabFeedback],
        ['videos', c.tabVideos],
      ];
      assert.ok(html.includes(`<script>document.documentElement.classList.add('has-js');</script>`));
      assert.ok(html.includes('class="project-content plugin-content plugin-tabs-page accent-revit"'), `${plugin.slug}/${lang}: tab page class`);
      assert.equal((html.match(/data-plugin-tabs/g) || []).length, 1, `${plugin.slug}/${lang}: one tabs root`);
      assert.ok(html.includes(`class="plugin-tablist" role="tablist" aria-label="${escapeHtml(c.tabsLabel)}"`));
      assert.equal((html.match(/role="tab"/g) || []).length, 4, `${plugin.slug}/${lang}: four tabs`);
      assert.equal((html.match(/role="tabpanel"/g) || []).length, 4, `${plugin.slug}/${lang}: four panels`);
      assert.equal((html.match(/role="tab"[^>]*aria-selected="true"/g) || []).length, 1);
      assert.equal((html.match(/role="tab"[^>]*tabindex="0"/g) || []).length, 1);
      assert.equal((html.match(/class="content-section plugin-panel[^"]* is-active"/g) || []).length, 1);
      for (const [index, [name, label]] of expectedTabs.entries()) {
        const selected = index === 0;
        const button = `<button class="plugin-tab" type="button" role="tab" id="tab-${name}" aria-controls="${name}" aria-selected="${selected}" tabindex="${selected ? 0 : -1}" data-plugin-tab="${name}">`;
        assert.ok(html.includes(button), `${plugin.slug}/${lang}: ${name} tab attributes`);
        assert.ok(html.includes(`<span>${escapeHtml(label)}</span></button>`), `${plugin.slug}/${lang}: ${name} tab label`);
        const panelTabIndex = selected ? ' tabindex="0"' : '';
        assert.match(
          html,
          new RegExp(`<section class="[^"]*\\bplugin-panel\\b[^"]*" id="${name}" role="tabpanel" aria-labelledby="tab-${name}"${panelTabIndex}>`),
          `${plugin.slug}/${lang}: ${name} tabpanel relationship`,
        );
      }
      assert.equal((html.match(/src="\/assets\/plugin-tabs\.js"/g) || []).length, 1);
      assert.ok(!/role="tabpanel"[^>]*\bhidden\b/.test(html), 'inactive panels stay readable without JavaScript');
      for (const panelHeading of [c.aboutTitle, c.instructionTitle, c.feedback.title, c.videos.title]) {
        assert.ok(html.includes(escapeHtml(panelHeading)), `${plugin.slug}/${lang}: missing panel heading ${panelHeading}`);
      }
    }
  }
});

test('feedback tabs open the correct prefilled official GitHub form for the plugin', () => {
  const forms = [
    ['bug_report.yml', '[Bug]:', 'bugTitle', 'bugText'],
    ['question.yml', '[Question]:', 'questionTitle', 'questionText'],
    ['feature_request.yml', '[Feature]:', 'ideaTitle', 'ideaText'],
  ];
  for (const plugin of revitPlugins) {
    for (const lang of LANGS) {
      const html = read(pluginPagePath(plugin.slug, lang));
      const fb = ui[lang].catalogue.feedback;
      const start = html.indexOf('id="feedback" role="tabpanel"');
      const end = html.indexOf('id="videos" role="tabpanel"', start);
      assert.ok(start > 0 && end > start, `${plugin.slug}/${lang}: feedback panel missing`);
      const section = html.slice(start, end);
      assert.ok(section.includes(`<p class="kicker">${escapeHtml(fb.kicker)}</p>`));
      assert.ok(section.includes(`<h2>${escapeHtml(fb.title)}</h2>`));
      assert.ok(section.includes(escapeHtml(fb.lead)));
      assert.ok(section.includes(escapeHtml(fb.note)));
      assert.ok(!section.includes('<form'), 'static feedback links must not pretend to submit a form');
      const links = [...section.matchAll(/<a class="feedback-card" href="([^"]+)" target="_blank" rel="noopener noreferrer">/g)];
      assert.equal(links.length, 3, `${plugin.slug}/${lang}: three feedback actions`);
      for (const [index, [template, prefix, titleKey, textKey]] of forms.entries()) {
        const url = new URL(decodeEntities(links[index][1]));
        assert.equal(`${url.origin}${url.pathname}`, 'https://github.com/BimContour/bimcontour-revit-plugins/issues/new');
        assert.equal(url.searchParams.get('template'), template, `${plugin.slug}/${lang}: ${template}`);
        assert.equal(url.searchParams.get('title'), `${prefix} ${plugin.name.en}`, `${plugin.slug}/${lang}: prefilled title`);
        assert.ok(section.includes(`<strong>${escapeHtml(fb[titleKey])}</strong>`), `${plugin.slug}/${lang}: ${titleKey}`);
        assert.ok(section.includes(`<span>${escapeHtml(fb[textKey])}</span>`), `${plugin.slug}/${lang}: ${textKey}`);
      }
    }
  }
});

test('video tabs show official videos when present and an honest empty state otherwise', () => {
  assert.ok(Object.values(revitPluginVideos).every((videos) => Array.isArray(videos)));
  assert.equal(Object.values(revitPluginVideos).flat().length, 0, 'no official plugin videos are published yet');
  for (const plugin of revitPlugins) {
    for (const lang of LANGS) {
      const html = read(pluginPagePath(plugin.slug, lang));
      const vids = ui[lang].catalogue.videos;
      const start = html.indexOf('id="videos" role="tabpanel"');
      const end = html.indexOf('<script src="/assets/plugin-tabs.js"', start);
      assert.ok(start > 0 && end > start, `${plugin.slug}/${lang}: videos panel missing`);
      const section = html.slice(start, end);
      assert.ok(section.includes(`<p class="kicker">${escapeHtml(vids.kicker)}</p>`));
      assert.ok(section.includes(`<h2>${escapeHtml(vids.title)}</h2>`));
      assert.ok(section.includes(escapeHtml(vids.lead)));
      const videos = revitPluginVideos[plugin.slug] ?? [];
      if (videos.length === 0) {
        assert.ok(section.includes('class="video-empty"'), `${plugin.slug}/${lang}: empty video state`);
        assert.ok(section.includes(`<h3>${escapeHtml(vids.emptyTitle)}</h3>`));
        assert.ok(section.includes(`<p>${escapeHtml(vids.emptyText)}</p>`));
        assert.ok(section.includes(`class="btn--text video-empty__action" href="#feedback">${escapeHtml(vids.suggestAction)}`));
        assert.ok(!section.includes('class="video-grid"'));
      } else {
        assert.ok(section.includes('class="video-grid"'));
        for (const video of videos) {
          assert.match(video.url, /^https:\/\//);
          assert.ok(section.includes(`href="${escapeHtml(video.url)}"`));
          assert.ok(section.includes(`<strong>${escapeHtml(video.title[lang])}</strong>`));
        }
      }
    }
  }
});

test('official interface screenshots are valid, localized PNG assets with captions', () => {
  const entries = Object.entries(revitPluginScreenshots);
  assert.equal(entries.length, 25, 'every current plugin has a genuine interface capture');
  let total = 0;
  for (const [slug, screenshots] of entries) {
    assert.ok(revitPluginBySlug.has(slug), `${slug}: screenshot target is not a current plugin`);
    assert.ok(Array.isArray(screenshots) && screenshots.length > 0, `${slug}: screenshot list`);
    for (const shot of screenshots) {
      total += 1;
      assert.match(shot.src, new RegExp(`^/assets/plugin-shots/${slug}/[a-z0-9-]+\\.png$`));
      assert.ok(Number.isInteger(shot.width) && shot.width > 0);
      assert.ok(Number.isInteger(shot.height) && shot.height > 0);
      for (const lang of LANGS) assert.ok(shot.caption[lang].trim().length > 30, `${slug}: ${lang} caption`);
      const sourceFile = path.join(ROOT, 'src', 'assets', shot.src.replace(/^\/assets\//, ''));
      const distFile = path.join(DIST, 'assets', shot.src.replace(/^\/assets\//, ''));
      const bytes = fs.readFileSync(sourceFile);
      assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${slug}: PNG signature`);
      assert.equal(bytes.readUInt32BE(16), shot.width, `${slug}: width matches PNG`);
      assert.equal(bytes.readUInt32BE(20), shot.height, `${slug}: height matches PNG`);
      assert.deepEqual(fs.readFileSync(distFile), bytes, `${slug}: screenshot copied to dist`);
      assert.ok(bytes.length > 15_000 && bytes.length < 400_000, `${slug}: reasonable screenshot weight`);
    }
  }
  assert.equal(total, 25);
  assert.equal(new Set(entries.flatMap(([, shots]) => shots.map((shot) => shot.src))).size, total);
  const withoutScreenshots = revitPlugins.filter((plugin) => !revitPluginScreenshots[plugin.slug]).map((plugin) => plugin.slug);
  assert.deepEqual(withoutScreenshots, []);
});

test('every guide exposes the same chapter links inline and in the sidebar contents', () => {
  const tabsScript = fs.readFileSync(path.join(ROOT, 'src', 'assets', 'plugin-tabs.js'), 'utf8');
  const styles = fs.readFileSync(path.join(ROOT, 'src', 'styles.css'), 'utf8');
  assert.ok(tabsScript.includes('root.dataset.activeTab = name'), 'tabs expose the active panel for the sidebar layout');
  assert.ok(tabsScript.includes("item.link.setAttribute('aria-current', 'location')"), 'scroll spy marks the current chapter');
  assert.ok(styles.includes('.has-js .plugin-tabs[data-active-tab="instruction"] .manual-toc--side'), 'sidebar contents are shown for the active guide only');
  assert.ok(styles.includes('.has-js .plugin-tabs[data-active-tab="instruction"] .manual-toc--inline'), 'inline contents yield to the sidebar on wide screens');
  assert.ok(styles.includes('max-height: calc(100dvh - 181px)'), 'long sidebar contents stay inside the viewport with their own scroll area');

  const hrefs = (navigation) => [...navigation.matchAll(/<a href="#(chapter-\d{2})">/g)].map((match) => match[1]);
  for (const plugin of revitPlugins) {
    const expected = guideFiles(plugin.slug).map((_, index) => `chapter-${String(index + 1).padStart(2, '0')}`);
    for (const lang of LANGS) {
      const html = read(pluginPagePath(plugin.slug, lang));
      const c = ui[lang].catalogue;
      const inline = html.match(/<nav class="manual-toc manual-toc--inline" aria-labelledby="manual-contents-title">([\s\S]*?)<\/nav>/);
      const side = html.match(/<nav class="manual-toc manual-toc--side" aria-labelledby="manual-side-contents-title" data-manual-toc>([\s\S]*?)<\/nav>/);
      assert.ok(inline && side, `${plugin.slug}/${lang}: both contents navigations`);
      assert.deepEqual(hrefs(inline[1]), expected, `${plugin.slug}/${lang}: inline contents match the guide`);
      assert.deepEqual(hrefs(side[1]), expected, `${plugin.slug}/${lang}: sidebar contents match the guide`);
      const instructionStart = html.indexOf('id="instruction"');
      const inlineStart = html.indexOf('<nav class="manual-toc manual-toc--inline"');
      assert.ok(inlineStart > instructionStart && inlineStart < html.indexOf('class="manual-chapters"', inlineStart), 'inline contents sit between the gallery and chapters');
      const asideStart = html.indexOf('<aside class="project-aside">');
      const sideStart = html.indexOf('<nav class="manual-toc manual-toc--side"');
      const asideEnd = html.indexOf('</aside>', asideStart);
      assert.ok(asideStart > instructionStart && sideStart > asideStart && sideStart < asideEnd, 'sidebar contents live in the page aside');
      assert.ok(sideStart < html.indexOf('class="side-card side-card--official"', asideStart), 'sidebar contents come before the installation card');
      assert.ok(side[1].includes(`id="manual-side-contents-title"`));
      const countLabel = escapeHtml(c.factGuidesValue.replace('{count}', String(expected.length)));
      assert.ok(side[1].includes(`aria-label="${countLabel}">${expected.length}</span>`), `${plugin.slug}/${lang}: chapter counter`);
    }
  }
});

test('user guide tabs show screenshots before the contents or an explicit empty state', () => {
  for (const plugin of revitPlugins) {
    const screenshots = revitPluginScreenshots[plugin.slug] ?? [];
    for (const lang of LANGS) {
      const html = read(pluginPagePath(plugin.slug, lang));
      const sc = ui[lang].catalogue.screenshots;
      const start = html.indexOf('<section class="manual-gallery');
      const end = html.indexOf('<nav class="manual-toc manual-toc--inline"', start);
      assert.ok(start > html.indexOf('id="instruction"'), `${plugin.slug}/${lang}: gallery belongs to the guide tab`);
      assert.ok(start > 0 && end > start, `${plugin.slug}/${lang}: screenshot gallery missing`);
      const gallery = html.slice(start, end);
      assert.ok(gallery.includes(`<span>${escapeHtml(sc.kicker)}</span>`));
      assert.ok(gallery.includes(`<h3 id="manual-screenshots-title">${escapeHtml(sc.title)}</h3>`));
      if (screenshots.length > 0) {
        assert.ok(gallery.includes('class="manual-gallery"'));
        assert.ok(!gallery.includes('manual-gallery--empty'));
        assert.equal((gallery.match(/<figure class="manual-shot">/g) || []).length, screenshots.length);
        assert.ok(gallery.includes(escapeHtml(sc.note)));
        for (const shot of screenshots) {
          const caption = escapeHtml(shot.caption[lang]);
          assert.ok(gallery.includes(`aria-label="${escapeHtml(`${sc.openFull}: ${shot.caption[lang]}`)}"`));
          assert.ok(
            gallery.includes(`<img src="${shot.src}" width="${shot.width}" height="${shot.height}" alt="${caption}" loading="lazy" decoding="async">`),
            `${plugin.slug}/${lang}: responsive image markup`,
          );
          assert.ok(gallery.includes(`<span class="manual-shot__caption">${caption}</span>`));
          assert.equal(gallery.split(`href="${shot.src}"`).length - 1, 2, 'image and caption link to full size');
          assert.ok(gallery.includes(`target="_blank" rel="noopener noreferrer"`));
          assert.ok(gallery.includes(`</svg> ${escapeHtml(sc.openFull)}</a>`));
        }
      } else {
        assert.ok(gallery.includes('class="manual-gallery manual-gallery--empty"'));
        assert.ok(gallery.includes(`<strong>${escapeHtml(sc.emptyTitle)}</strong>`));
        assert.ok(gallery.includes(`<p>${escapeHtml(sc.emptyText)}</p>`));
        assert.ok(!gallery.includes('<img'), `${plugin.slug}/${lang}: no placeholder image is shown`);
        assert.ok(!gallery.includes('manual-shot__link'));
        assert.ok(!gallery.includes(escapeHtml(sc.note)));
      }
    }
  }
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
  for (const [alias, lang, canonicalPath, slug] of legacyProjectRoutes) {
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

test('the old catalogue landing keeps working and the plugin listings use the same template', () => {
  const project = projectBySlug.get(projectSlug);
  for (const [alias, lang] of [
    ['/bimcontour-site/plugins/', 'ru'],
    ['/bimcontour-site/en/plugins/', 'en'],
  ]) {
    const html = read(`${alias.slice(1)}index.html`);
    assert.match(html, new RegExp(`<html lang="${ui[lang].htmlLang}">`));
    assert.ok(html.includes('<meta name="robots" content="noindex, follow">'));
    assert.ok(html.includes(`rel="canonical" href="${SITE_ORIGIN}${projectRoute(projectSlug, lang)}"`));
    assert.ok(html.includes('id="catalogue"'));
    assert.equal((html.match(/class="project-card catalogue-card/g) || []).length, revitPlugins.length);
    assert.ok(html.includes('src="/assets/catalogue.js"'));
    assert.ok(html.includes('href="/assets/styles.css"'));
  }
});

test('every former plugin catalogue URL resolves to its current plugin page', () => {
  const sitemap = read('sitemap.xml');
  assert.equal(legacyPluginRoutes.length, 36);
  for (const [alias, lang, canonicalPath, newSlug] of legacyPluginRoutes) {
    const html = read(`${alias.slice(1)}index.html`);
    const plugin = revitPluginBySlug.get(newSlug);
    assert.ok(plugin, `${alias}: target plugin missing`);
    assert.match(html, new RegExp(`<html lang="${ui[lang].htmlLang}">`), `${alias}: language`);
    assert.ok(html.includes('<meta name="robots" content="noindex, follow">'), `${alias}: noindex`);
    assert.ok(html.includes(`rel="canonical" href="${SITE_ORIGIN}${canonicalPath}"`), `${alias}: canonical`);
    assert.ok(html.includes(`<h1>${escapeHtml(plugin.name[lang])}</h1>`), `${alias}: target plugin heading`);
    assert.ok(html.includes(`<h2 id="instruction-title">Инструкция</h2>`), `${alias}: embedded guide`);
    assert.ok(html.includes('href="/assets/styles.css"'), `${alias}: portal stylesheet`);
    assert.ok(html.includes('class="site-header"'), `${alias}: portal header`);
    assert.ok(!html.includes('href="styles.css"'), `${alias}: old standalone stylesheet must not be used`);
    assert.ok(!sitemap.includes(`${SITE_ORIGIN}${alias}`), `${alias}: alias must stay out of sitemap`);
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
  const expectedUrls = 18 + revitPlugins.length * 2;
  assert.equal(locs.length, expectedUrls);
  assert.equal(new Set(locs).size, expectedUrls);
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
  for (const plugin of revitPlugins) {
    for (const lang of LANGS) {
      assert.ok(locs.includes(`${SITE_ORIGIN}${pluginRoute(plugin.slug, lang)}`), `${plugin.slug}/${lang}: not in sitemap`);
    }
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
