// Static site generator for https://bimcontour.github.io/.
// Run with `node scripts/build.mjs` (or `npm run build`) from the repository root.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as mdi from '@mdi/js';
import { Marked } from 'marked';
import {
  GITHUB_ORG,
  PORTAL_REPO,
  SITE_ORIGIN,
  UPDATED,
  groupById,
  groups,
  projects,
  projectBySlug,
  ui,
} from '../src/content.mjs';
import {
  REVIT_PLUGINS_SOURCE,
  revitPluginBySlug,
  revitPluginGroups,
  revitPlugins,
} from '../src/revit-plugins.mjs';
import { revitPluginScreenshots, revitPluginVideos } from '../src/revit-plugin-extras.mjs';
import { revitPluginNarratives } from '../src/revit-plugin-narrative.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');
const REVIT_PLUGINS_SLUG = 'bimcontour-revit-plugins';
const REVIT_GUIDES_DIR = path.join(SRC, 'revit-plugins');
const REVIT_RELEASES_URL = 'https://github.com/BimContour/bimcontour-revit-plugins/releases/latest';
const LANGS = ['ru', 'en'];

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (character) => {
    switch (character) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      default:
        return '&#39;';
    }
  });

const ICONS = {
  'arrow-right': '<path d="M4.5 12h15m-6-6 6 6-6 6"/>',
  'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
  check: '<path d="m5 12.5 4.2 4.2L19 6.8"/>',
  chart: '<path d="M4 20V4m0 16h16M8.5 16v-4.5M12.5 16V8M16.5 16v-6.5"/>',
  upload: '<path d="M12 16V4m0 0L8 8m4-4 4 4M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/>',
  database:
    '<path d="M4 6c0-1.66 3.58-3 8-3s8 1.34 8 3-3.58 3-8 3-8-1.34-8-3Zm0 0v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/>',
  layers:
    '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  grid:
    '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
  layout:
    '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M9 20V9"/>',
  sparkles:
    '<path d="m11 3 1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9L11 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/>',
  cube:
    '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.27 6.96 8.73 5.05 8.73-5.05M12 22.08V12"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.2 9h17.6M3.2 15h17.6"/>',
  download:
    '<path d="M12 3v12m0 0 4-4m-4 4-4-4M5 19v1a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1"/>',
  shield:
    '<path d="M12 3 5 6v5c0 4.4 2.9 8 7 10 4.1-2 7-5.6 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  terminal: '<path d="m5 7 5 5-5 5m8 1h6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M4 19a2.5 2.5 0 0 1 2.5-2.5H20"/>',
  github:
    '<path fill="currentColor" stroke="none" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.04c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.02 1.76 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18.92-.26 1.9-.38 2.87-.39.97 0 1.96.13 2.88.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.42.36.79 1.07.79 2.17v3.22c0 .31.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>',
};

function icon(name, size = 20, stroke = 1.8) {
  const body = ICONS[name];
  if (!body) throw new Error(`Unknown icon: ${name}`);
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

function pluginIcon(name, size = 24) {
  const exportName = `mdi${name
    .split('-')
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join('')}`;
  const body = mdi[exportName];
  if (!body) throw new Error(`Unknown plugin icon: ${name} (${exportName})`);
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="${body}"/></svg>`;
}

const homePath = (lang) => (lang === 'en' ? '/en/' : '/');
const projectPath = (slug, lang) => `${lang === 'en' ? '/en' : ''}/projects/${slug}/`;
const pluginPath = (slug, lang) => `${projectPath(REVIT_PLUGINS_SLUG, lang)}${slug}/`;
const legacyProjectPath = (project, lang) =>
  project.legacyAlias ? `/${project.legacyAlias}/${lang === 'en' ? 'en/' : ''}` : null;
const revitGroupById = new Map(revitPluginGroups.map((group) => [group.id, group]));

function localizeHref(href, lang) {
  if (lang === 'en' && (href.startsWith('/projects/') || href.startsWith('/#') || href === '/')) {
    return href === '/' ? '/en/' : `/en${href}`;
  }
  return href;
}

const externalAttrs = 'target="_blank" rel="noopener noreferrer"';

function brand(lang, t, { footer = false } = {}) {
  const href = homePath(lang);
  return `<a class="brand" href="${href}" aria-label="BimContour — ${escapeHtml(footer ? t.footer.projects : t.nav.projects)}">
    <img class="brand__mark" src="/assets/logo.svg" width="38" height="38" alt="">
    <span class="brand__text">
      <span class="brand__name">BimContour</span>
      ${footer ? '' : `<span class="brand__sub">${escapeHtml(t.brandSub)}</span>`}
    </span>
  </a>`;
}

function header(lang, t, alternatePath) {
  const other = lang === 'ru' ? 'en' : 'ru';
  const otherT = ui[other];
  const prefix = lang === 'en' ? '/en' : '';
  return `<header class="site-header">
  <div class="container header-inner">
    ${brand(lang, t)}
    <nav class="main-nav" aria-label="${escapeHtml(t.navAria)}">
      <a href="${prefix}/#projects">${escapeHtml(t.nav.projects)}</a>
      <a href="${prefix}/#architecture">${escapeHtml(t.nav.architecture)}</a>
      <a href="${prefix}/#start">${escapeHtml(t.nav.start)}</a>
    </nav>
    <div class="header-actions">
      <a class="lang-switch" href="${alternatePath}" hreflang="${other}" lang="${other}" title="${escapeHtml(t.switchTitle)}" aria-label="${escapeHtml(t.switchAria)}">${escapeHtml(t.switchLabel)}</a>
      <a class="header-github" href="${GITHUB_ORG}" ${externalAttrs} aria-label="${escapeHtml(t.githubOrgAria)}">${icon('github', 18)}<span>${escapeHtml(t.github)}</span></a>
    </div>
  </div>
</header>`;
}

function footer(lang, t) {
  const footerProjects = [
    'bimcontour-bi',
    'bimcontour-revit-plugins',
    'bim-viewer',
    'bimcontour-revit-template',
    'mcp',
  ];
  const projectLinks = footerProjects
    .map((slug) => {
      const project = projectBySlug.get(slug);
      return `<li><a href="${projectPath(slug, lang)}">${escapeHtml(project.name[lang])}</a></li>`;
    })
    .join('\n        ');
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        ${brand(lang, t, { footer: true })}
        <p>${escapeHtml(t.footer.about)}</p>
      </div>
      <nav class="footer-col" aria-label="${escapeHtml(t.footer.projects)}">
        <h2>${escapeHtml(t.footer.projects)}</h2>
        <ul>
        ${projectLinks}
        </ul>
      </nav>
      <nav class="footer-col" aria-label="${escapeHtml(t.footer.organization)}">
        <h2>${escapeHtml(t.footer.organization)}</h2>
        <ul>
          <li><a href="${GITHUB_ORG}" ${externalAttrs}>${escapeHtml(t.footer.orgProfile)}<span class="ext-arrow" aria-hidden="true">↗</span></a></li>
          <li><a href="${projectPath(REVIT_PLUGINS_SLUG, lang)}#catalogue">${escapeHtml(t.catalogue.navLabel)}</a></li>
          <li><a href="https://github.com/BimContour/bimcontour-revit-plugins/releases/latest" ${externalAttrs}>${escapeHtml(t.footer.releases)}<span class="ext-arrow" aria-hidden="true">↗</span></a></li>
          <li><a href="${PORTAL_REPO}" ${externalAttrs}>${escapeHtml(t.footer.portalSource)}<span class="ext-arrow" aria-hidden="true">↗</span></a></li>
        </ul>
      </nav>
    </div>
    <div class="footer-bottom">
      <span>${escapeHtml(t.footer.rights)} · ${escapeHtml(t.footer.licence)}</span>
      <a href="#top">${escapeHtml(t.footer.backTop)}</a>
    </div>
  </div>
</footer>`;
}

function layout({ lang, title, description, path: currentPath, ruPath, enPath, body, bodyId = '', noindex = false, structuredData = '' }) {
  const t = ui[lang];
  const canonical = `${SITE_ORIGIN}${currentPath}`;
  const alternate = enPath && ruPath
    ? `<link rel="alternate" hreflang="ru" href="${SITE_ORIGIN}${ruPath}">
<link rel="alternate" hreflang="en" href="${SITE_ORIGIN}${enPath}">
<link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}${ruPath}">`
    : '';
  const alternateForHeader = lang === 'ru' ? (enPath || currentPath) : (ruPath || currentPath);
  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow'}">
  <meta name="theme-color" content="#071120">
  <script>document.documentElement.classList.add('has-js');</script>
  <link rel="canonical" href="${canonical}">
  ${alternate}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="BimContour">
  <meta property="og:locale" content="${lang === 'ru' ? 'ru_RU' : 'en_US'}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${SITE_ORIGIN}/assets/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${lang === 'ru' ? 'BimContour — проекты открытой BIM-экосистемы' : 'BimContour — projects of an open BIM ecosystem'}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/og.png">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/styles.css">
  ${structuredData ? `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body${bodyId ? ` id="${bodyId}"` : ''}>
  <a class="skip-link" href="#main">${escapeHtml(t.skip)}</a>
  ${header(lang, t, alternateForHeader)}
  <main id="main">
${body}
  </main>
  ${footer(lang, t)}
</body>
</html>
`;
}

function projectCard(project, lang, t) {
  const group = groupById.get(project.group);
  const href = projectPath(project.slug, lang);
  return `<article class="project-card accent-${group.id}">
  <div class="card-head">
    <span class="card-icon">${icon(project.icon, 25)}</span>
    <span class="card-kind">${escapeHtml(group.short[lang])}</span>
  </div>
  <h4><a href="${href}">${escapeHtml(project.name[lang])}</a></h4>
  <p class="card-summary">${escapeHtml(project.summary[lang])}</p>
  <ul class="chips" aria-label="${lang === 'ru' ? 'Ключевые особенности' : 'Key features'}">
    ${project.chips.map((chip) => `<li>${escapeHtml(chip[lang])}</li>`).join('\n    ')}
  </ul>
  <div class="card-actions">
    <a class="card-link card-link--overview" href="${href}">${escapeHtml(project.cardLabel?.[lang] ?? t.overview)} ${icon('arrow-right', 17)}</a>
    <a class="card-link card-link--source" href="${project.repo}" ${externalAttrs}>${icon('github', 16)} ${escapeHtml(t.source)}</a>
  </div>
</article>`;
}

function hero(t) {
  const h = t.hero;
  const stats = h.stats
    .map(
      (stat) => `<div class="stat">
          <div class="stat__value${stat.value === 'MIT' ? ' stat__value--word' : ''}">${escapeHtml(stat.value)}</div>
          <div class="stat__label">${escapeHtml(stat.label)}</div>
        </div>`,
    )
    .join('\n        ');
  const nodes = [
    ['top', h.orbitTop],
    ['right', h.orbitRight],
    ['bottom', h.orbitBottom],
    ['left', h.orbitLeft],
  ]
    .map(
      ([position, node]) => `<div class="orbit__node orbit__node--${position}">
        <span class="orbit__dot"></span>
        <span><strong>${escapeHtml(node.name)}</strong><small>${escapeHtml(node.meta)}</small></span>
      </div>`,
    )
    .join('\n      ');
  return `<section class="hero">
  <div class="container hero__inner">
    <div class="hero__copy">
      <p class="hero__eyebrow"><span class="pulse-dot"></span>${escapeHtml(h.eyebrow)}</p>
      <h1>${escapeHtml(h.titleLine1)}<br><span class="gradient-text">${escapeHtml(h.titleLine2)}</span></h1>
      <p class="hero__lead">${escapeHtml(h.lead)}</p>
      <div class="hero__actions">
        <a class="btn btn--primary btn--lg" href="#projects">${escapeHtml(h.primary)} ${icon('arrow-right', 19)}</a>
        <a class="btn btn--ghost btn--lg" href="#architecture">${escapeHtml(h.secondary)}</a>
      </div>
      <div class="hero__stats" aria-label="${escapeHtml(t.projects.kicker)}">
        ${stats}
      </div>
    </div>
    <div class="hero__visual" aria-hidden="true">
      <div class="orbit">
        <span class="orbit__ring orbit__ring--one"></span>
        <span class="orbit__ring orbit__ring--two"></span>
        <span class="orbit__ring orbit__ring--three"></span>
        <div class="orbit__core">
          <img src="/assets/logo.svg" width="56" height="56" alt="">
          <span class="orbit__brand">${escapeHtml(h.orbitBrand)}</span>
          <span class="orbit__caption">${escapeHtml(h.orbitCaption)}</span>
        </div>
        ${nodes}
      </div>
    </div>
  </div>
</section>`;
}

function architecture(t, lang) {
  const a = t.architecture;
  const flowNode = (iconName, title, meta, modifier = '') =>
    `<div class="flow-node ${modifier}"><span class="flow-node__icon">${icon(iconName, 19)}</span><span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(meta)}</small></span></div>`;
  const arrow = `<span class="flow-arrow" aria-hidden="true">${icon('arrow-right', 20)}</span>`;
  const flow = [
    flowNode('cube', a.flowRevit.title, a.flowRevit.meta, 'flow-node--source'),
    arrow,
    flowNode('upload', a.flowExporter.title, a.flowExporter.meta),
    arrow,
    flowNode('database', a.flowStorage.title, a.flowStorage.meta, 'flow-node--storage'),
    arrow,
    `<div class="flow-branch">${flowNode('chart', a.flowBi.title, a.flowBi.meta, 'flow-node--product')}${flowNode('cube', a.flowViewer.title, a.flowViewer.meta, 'flow-node--product')}</div>`,
  ].join('\n        ');
  const cards = a.cards
    .map(
      (card) => `<article class="arch-card">
        <p class="arch-label">${escapeHtml(card.label)}</p>
        <h3>${escapeHtml(card.title)}</h3>
        <p>${escapeHtml(card.text)}</p>
        <div class="arch-links">
          ${card.links.map((link) => `<a href="${projectPath(link.slug, lang)}">${escapeHtml(link.label)} ${icon('arrow-up-right', 13)}</a>`).join('\n          ')}
        </div>
      </article>`,
    )
    .join('\n      ');
  return `<section class="section section--flow" id="architecture">
  <div class="container">
    <header class="section-head">
      <p class="kicker">${escapeHtml(a.kicker)}</p>
      <h2>${escapeHtml(a.title)}</h2>
      <p class="section-head__lead">${escapeHtml(a.lead)}</p>
    </header>
    <div class="flow-card accent-analytics">
      <div class="flow-card__head">
        <div>
          <p class="flow-eyebrow">${escapeHtml(a.dataLabel)}</p>
          <h3>${escapeHtml(a.dataTitle)}</h3>
        </div>
        <span class="flow-badge">Revit → Exporter → Storage → BI</span>
      </div>
      <div class="data-flow">
        ${flow}
      </div>
      <p class="flow-note"><strong>${escapeHtml(a.extraLabel)}:</strong> ${escapeHtml(a.extraText)}</p>
    </div>
    <div class="arch-cards">
      ${cards}
    </div>
  </div>
</section>`;
}

function startPaths(t, lang) {
  const s = t.start;
  const cards = s.cards
    .map((card) => {
      const actions = card.actions
        .map((action) => {
          const href = localizeHref(action.href, lang);
          const attrs = action.external ? ` ${externalAttrs}` : '';
          if (action.style === 'primary') {
            return `<a class="btn btn--dark" href="${escapeHtml(href)}"${attrs}>${escapeHtml(action.label)}${action.external ? ` ${icon('arrow-up-right', 16)}` : ''}</a>`;
          }
          return `<a class="btn--text" href="${escapeHtml(href)}">${escapeHtml(action.label)} ${icon('arrow-right', 15)}</a>`;
        })
        .join('\n          ');
      return `<article class="start-card">
        <span class="start-icon">${icon(card.icon, 23)}</span>
        <h3>${escapeHtml(card.title)}</h3>
        <p>${escapeHtml(card.text)}</p>
        <div class="start-actions">
          ${actions}
        </div>
      </article>`;
    })
    .join('\n      ');
  return `<section class="section" id="start">
  <div class="container">
    <header class="section-head">
      <p class="kicker">${escapeHtml(s.kicker)}</p>
      <h2>${escapeHtml(s.title)}</h2>
      <p class="section-head__lead">${escapeHtml(s.lead)}</p>
    </header>
    <div class="start-grid">
      ${cards}
    </div>
  </div>
</section>`;
}

function homeBody(lang, t) {
  const groupedSections = groups
    .map((group, index) => {
      const groupProjects = projects.filter((project) => project.group === group.id);
      const cards = groupProjects.map((project) => projectCard(project, lang, t)).join('\n        ');
      return `<section class="project-group accent-${group.id}" aria-labelledby="group-${group.id}">
      <div class="group-head">
        <div class="group-title">
          <span class="group-icon">${icon(group.icon, 21)}</span>
          <div>
            <p class="group-index">${String(index + 1).padStart(2, '0')} · ${escapeHtml(group.short[lang])}</p>
            <h3 id="group-${group.id}">${escapeHtml(group.name[lang])}</h3>
          </div>
        </div>
        <p class="group-lead">${escapeHtml(group.lead[lang])}</p>
      </div>
      <div class="cards" data-count="${groupProjects.length}">
        ${cards}
      </div>
    </section>`;
    })
    .join('\n    ');
  return `${hero(t)}
<section class="section" id="projects">
  <div class="container">
    <header class="section-head">
      <p class="kicker">${escapeHtml(t.projects.kicker)}</p>
      <h2>${escapeHtml(t.projects.title)}</h2>
      <p class="section-head__lead">${escapeHtml(t.projects.lead)}</p>
    </header>
    ${groupedSections}
  </div>
</section>
${architecture(t, lang)}
${startPaths(t, lang)}`;
}

// Revit plugin catalogue and the user guides rendered from the committed Markdown snapshot.
const manualMarkdown = new Marked({
  gfm: true,
  renderer: {
    html(token) {
      return escapeHtml(token.text);
    },
  },
});
const guideCache = new Map();

function guideCountLabel(count, lang) {
  if (lang === 'en') return `${count} guide ${count === 1 ? 'chapter' : 'chapters'}`;
  const mod10 = count % 10;
  const mod100 = count % 100;
  const word = mod10 === 1 && mod100 !== 11 ? 'раздел' : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? 'раздела' : 'разделов';
  return `${count} ${word} инструкции`;
}

function decodeHeadingText(value) {
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/&(#x?[0-9a-f]+|amp|lt|gt|quot|apos|nbsp);/gi, (entity, code) => {
      if (code === 'amp') return '&';
      if (code === 'lt') return '<';
      if (code === 'gt') return '>';
      if (code === 'quot') return '"';
      if (code === 'apos') return "'";
      if (code === 'nbsp') return ' ';
      const numeric = code.startsWith('#x') ? Number.parseInt(code.slice(2), 16) : Number(code.slice(1));
      return Number.isFinite(numeric) ? String.fromCodePoint(numeric) : entity;
    });
}

function headingSlug(value) {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function readRevitGuide(plugin) {
  if (guideCache.has(plugin.slug)) return guideCache.get(plugin.slug);
  const directory = path.join(REVIT_GUIDES_DIR, plugin.slug);
  const files = fs
    .readdirSync(directory)
    .filter((name) => name.endsWith('.md'))
    .sort();
  if (files.length === 0) throw new Error(`No user guide found for ${plugin.slug}`);

  const usedSlugs = new Map();
  const chapters = files.map((filename, index) => {
    const number = String(index + 1).padStart(2, '0');
    const id = `chapter-${number}`;
    const raw = fs.readFileSync(path.join(directory, filename), 'utf8').replace(/\r\n?/g, '\n').trim();
    const title = raw.match(/^#\s+(.+)$/m)?.[1]?.trim();
    if (!title) throw new Error(`${plugin.slug}/${filename}: missing guide title`);
    const source = raw.replace(/^#\s+.+\n?/, '');
    let html = manualMarkdown.parse(source);
    html = html.replace(/<h([1-6])>(.*?)<\/h\1>/g, (whole, level, inner) => {
      const depth = Math.min(Number(level) + 2, 6);
      const base = headingSlug(decodeHeadingText(inner)) || 'section';
      const occurrence = usedSlugs.get(base) ?? 0;
      usedSlugs.set(base, occurrence + 1);
      const slug = occurrence === 0 ? base : `${base}-${occurrence}`;
      return `<h${depth} id="${escapeHtml(slug)}">${inner}</h${depth}>`;
    });
    // The plugin's built-in help links its pages as page-N.html; on the portal
    // they become in-page chapter anchors.
    html = html.replace(/href="page-(\d+)\.html(#[^"]*)?"/g, (whole, page) => `href="#chapter-${String(Number(page)).padStart(2, '0')}"`);
    html = html.replace(/<table>/g, '<div class="manual-table" tabindex="0"><table>').replace(/<\/table>/g, '</table></div>');
    html = html.replace(/<a href="(https?:\/\/[^"]+)">/g, `<a href="$1" ${externalAttrs}>`);
    return { number, id, title, html };
  });
  guideCache.set(plugin.slug, chapters);
  return chapters;
}

function pluginSummary(plugin, lang) {
  const tagline = plugin.tagline[lang].trim();
  const name = plugin.name[lang].trim();
  if (tagline.toLocaleLowerCase() === name.toLocaleLowerCase() || tagline.length < 24) return plugin.description[lang];
  return tagline;
}

function revitCatalogue(lang, t) {
  const c = t.catalogue;
  const total = revitPlugins.length;
  const fill = (template, values) => template.replace(/\{(\w+)\}/g, (whole, key) => String(values[key] ?? whole));
  const groupCounts = new Map(revitPluginGroups.map((group) => [group.id, revitPlugins.filter((plugin) => plugin.group === group.id).length]));
  const filters = [
    `<button class="catalogue-filter" type="button" data-catalogue-filter="all" aria-pressed="true" aria-controls="plugin-catalogue">${escapeHtml(c.all)} <span>${total}</span></button>`,
    ...revitPluginGroups.map(
      (group) =>
        `<button class="catalogue-filter" type="button" data-catalogue-filter="${group.id}" aria-pressed="false" aria-controls="plugin-catalogue">${escapeHtml(group.name[lang])} <span>${groupCounts.get(group.id)}</span></button>`,
    ),
  ].join('\n        ');
  const cards = revitPlugins
    .map((plugin) => {
      const group = revitGroupById.get(plugin.group);
      const href = pluginPath(plugin.slug, lang);
      const search = [plugin.name[lang], plugin.tagline[lang], plugin.description[lang], group.name[lang], plugin.module, plugin.slug].join(' ');
      return `<li class="catalogue-item" data-plugin="${plugin.slug}" data-group="${group.id}" data-search="${escapeHtml(search)}">
          <article class="project-card catalogue-card accent-revit">
            <div class="card-head">
              <span class="card-icon">${pluginIcon(plugin.icon, 25)}</span>
              <span class="card-kind">${escapeHtml(group.name[lang])}</span>
            </div>
            <h3><a href="${href}">${escapeHtml(plugin.name[lang])}</a></h3>
            <p class="card-summary">${escapeHtml(plugin.description[lang])}</p>
            <div class="catalogue-card__footer">
              <span class="catalogue-card__guide">${icon('book', 16)} ${escapeHtml(guideCountLabel(readRevitGuide(plugin).length, lang))}</span>
              <a class="card-link card-link--overview" href="${href}">${escapeHtml(c.open)} ${icon('arrow-right', 17)}</a>
            </div>
          </article>
        </li>`;
    })
    .join('\n        ');
  return `<section class="section catalogue-section accent-revit" id="catalogue" aria-labelledby="catalogue-title">
  <div class="container">
    <header class="section-head catalogue-head">
      <p class="kicker">${escapeHtml(c.kicker)}</p>
      <h2 id="catalogue-title">${escapeHtml(c.title)}</h2>
      <p class="section-head__lead">${escapeHtml(fill(c.lead, { count: total }))}</p>
    </header>
    <div class="catalogue-tools">
      <label class="catalogue-search" for="plugin-search">
        ${icon('search', 18)}
        <span class="visually-hidden">${escapeHtml(c.searchLabel)}</span>
        <input id="plugin-search" type="search" placeholder="${escapeHtml(c.searchPlaceholder)}" autocomplete="off" spellcheck="false" aria-controls="plugin-catalogue">
      </label>
      <p class="catalogue-count" id="catalogue-count" role="status" aria-live="polite" data-showing-template="${escapeHtml(c.showing)}" data-total="${total}">${escapeHtml(fill(c.showing, { shown: total, total }))}</p>
    </div>
    <div class="catalogue-filters" role="group" aria-label="${escapeHtml(c.filtersLabel)}">
        ${filters}
    </div>
    <ul class="plugin-catalogue-grid" id="plugin-catalogue">
        ${cards}
    </ul>
    <p class="catalogue-empty" id="catalogue-empty" role="status" hidden>${escapeHtml(c.empty)}</p>
  </div>
  <script src="/assets/catalogue.js" defer></script>
</section>`;
}

function pluginStructuredData(plugin, lang, t) {
  const group = revitGroupById.get(plugin.group);
  const product = projectBySlug.get(REVIT_PLUGINS_SLUG);
  const url = `${SITE_ORIGIN}${pluginPath(plugin.slug, lang)}`;
  const projectUrl = `${SITE_ORIGIN}${projectPath(REVIT_PLUGINS_SLUG, lang)}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: plugin.name[lang],
        description: plugin.description[lang],
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Autodesk Revit plugin',
        operatingSystem: 'Windows',
        url,
        downloadUrl: REVIT_RELEASES_URL,
        isAccessibleForFree: true,
        license: `${REVIT_PLUGINS_SOURCE.repository}/blob/main/LICENSE`,
        inLanguage: lang === 'ru' ? 'ru-RU' : 'en',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.detail.home, item: `${SITE_ORIGIN}${homePath(lang)}` },
          { '@type': 'ListItem', position: 2, name: product.name[lang], item: projectUrl },
          { '@type': 'ListItem', position: 3, name: group.name[lang], item: projectUrl },
          { '@type': 'ListItem', position: 4, name: plugin.name[lang], item: url },
        ],
      },
    ],
  };
}

function pluginPageBody(plugin, lang, t) {
  const c = t.catalogue;
  const group = revitGroupById.get(plugin.group);
  const product = projectBySlug.get(REVIT_PLUGINS_SLUG);
  const projectHref = projectPath(REVIT_PLUGINS_SLUG, lang);
  const guide = readRevitGuide(plugin);
  const fill = (template, value) => template.replace('{count}', String(value));
  const sourceUrl = `${REVIT_PLUGINS_SOURCE.repository}/tree/main/src/${plugin.module}`;
  const toc = guide
    .map(
      (chapter) =>
        `<li><a href="#${chapter.id}"><span class="manual-toc__num">${chapter.number}</span><span>${escapeHtml(chapter.title)}</span></a></li>`,
    )
    .join('\n            ');
  const chapters = guide
    .map(
      (chapter) => `<section class="manual-chapter" id="${chapter.id}" aria-labelledby="${chapter.id}-title">
            <div class="manual-chapter__head"><span class="manual-chapter__num">${chapter.number}</span><h3 id="${chapter.id}-title">${escapeHtml(chapter.title)}</h3></div>
            <div class="manual-prose">${chapter.html}</div>
          </section>`,
    )
    .join('\n          ');
  const siblings = revitPlugins.filter((item) => item.group === plugin.group && item.slug !== plugin.slug).slice(0, 4);
  const siblingCards = siblings
    .map(
      (item) => `<a class="related-card accent-revit" href="${pluginPath(item.slug, lang)}">
        <span class="related-icon">${pluginIcon(item.icon, 21)}</span>
        <span class="related-body"><strong>${escapeHtml(item.name[lang])}</strong><small>${escapeHtml(pluginSummary(item, lang))}</small></span>
        <span class="related-arrow">${icon('arrow-right', 18)}</span>
      </a>`,
    )
    .join('\n      ');
  const languageNote = c.languageNote
    ? `<div class="callout manual-language-note" role="note"><span class="callout__icon">${icon('globe', 16)}</span><p>${escapeHtml(c.languageNote)}</p></div>`
    : '';
  const fb = c.feedback;
  const vids = c.videos;
  const videos = revitPluginVideos[plugin.slug] ?? [];
  const issueUrl = (template, prefix) => {
    const url = new URL(`${REVIT_PLUGINS_SOURCE.repository}/issues/new`);
    url.searchParams.set('template', template);
    url.searchParams.set('title', `${prefix} ${plugin.name.en}`);
    return url.toString();
  };
  const feedbackCards = [
    { template: 'bug_report.yml', prefix: '[Bug]:', iconName: 'bug-outline', title: fb.bugTitle, text: fb.bugText },
    { template: 'question.yml', prefix: '[Question]:', iconName: 'help-circle-outline', title: fb.questionTitle, text: fb.questionText },
    { template: 'feature_request.yml', prefix: '[Feature]:', iconName: 'lightbulb-on-outline', title: fb.ideaTitle, text: fb.ideaText },
  ]
    .map(
      ({ template, prefix, iconName, title, text }) => `<a class="feedback-card" href="${escapeHtml(issueUrl(template, prefix))}" ${externalAttrs}>
            <span class="feedback-card__icon">${pluginIcon(iconName, 23)}</span>
            <span class="feedback-card__body"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(text)}</span></span>
            <span class="feedback-card__arrow">${icon('arrow-up-right', 18)}</span>
          </a>`,
    )
    .join('\n          ');
  const videoItems = videos
    .map((video) => {
      if (typeof video?.url !== 'string' || !video.url.startsWith('https://')) {
        throw new Error(`${plugin.slug}: video URL must use HTTPS`);
      }
      const title = video.title?.[lang] ?? video.title?.ru ?? video.title?.en;
      const description = video.description?.[lang] ?? video.description?.ru ?? video.description?.en ?? '';
      if (!title) throw new Error(`${plugin.slug}: video title is missing`);
      return `<li><a class="video-card" href="${escapeHtml(video.url)}" ${externalAttrs}>
            <span class="video-card__icon">${pluginIcon('play-circle-outline', 32)}</span>
            <span class="video-card__body"><strong>${escapeHtml(title)}</strong>${description ? `<span>${escapeHtml(description)}</span>` : ''}</span>
            <span class="video-card__arrow">${icon('arrow-up-right', 18)}</span>
          </a></li>`;
    })
    .join('\n          ');
  const videoContent = videoItems
    ? `<ul class="video-grid">
          ${videoItems}
        </ul>`
    : `<div class="video-empty">
          <span class="video-empty__icon">${pluginIcon('movie-open-outline', 33)}</span>
          <h3>${escapeHtml(vids.emptyTitle)}</h3>
          <p>${escapeHtml(vids.emptyText)}</p>
          <a class="btn--text video-empty__action" href="#feedback">${escapeHtml(vids.suggestAction)} ${icon('arrow-right', 15)}</a>
        </div>`;
  const sc = c.screenshots;
  const screenshots = revitPluginScreenshots[plugin.slug] ?? [];
  const screenshotItems = screenshots
    .map((shot) => {
      if (typeof shot?.src !== 'string' || !shot.src.startsWith('/assets/plugin-shots/')) {
        throw new Error(`${plugin.slug}: screenshot must reference /assets/plugin-shots/`);
      }
      const assetFile = path.join(SRC, shot.src.replace(/^\/assets\//, 'assets/'));
      if (!fs.existsSync(assetFile)) throw new Error(`${plugin.slug}: missing screenshot ${shot.src}`);
      if (!Number.isInteger(shot.width) || !Number.isInteger(shot.height) || shot.width <= 0 || shot.height <= 0) {
        throw new Error(`${plugin.slug}: invalid screenshot dimensions for ${shot.src}`);
      }
      const caption = shot.caption?.[lang] ?? shot.caption?.ru;
      if (!caption) throw new Error(`${plugin.slug}: screenshot caption is missing for ${shot.src}`);
      const href = escapeHtml(shot.src);
      return `<figure class="manual-shot">
              <a class="manual-shot__link" href="${href}" ${externalAttrs} aria-label="${escapeHtml(`${sc.openFull}: ${caption}`)}"><img src="${href}" width="${shot.width}" height="${shot.height}" alt="${escapeHtml(caption)}" loading="lazy" decoding="async"></a>
              <figcaption><span class="manual-shot__caption">${escapeHtml(caption)}</span><a class="manual-shot__open" href="${href}" ${externalAttrs}>${pluginIcon('magnify-plus-outline', 16)} ${escapeHtml(sc.openFull)}</a></figcaption>
            </figure>`;
    })
    .join('\n            ');
  const screenshotsContent = screenshotItems
    ? `<section class="manual-gallery" aria-labelledby="manual-screenshots-title">
            <p class="manual-gallery__kicker">${pluginIcon('image-multiple-outline', 18)}<span>${escapeHtml(sc.kicker)}</span></p>
            <h3 id="manual-screenshots-title">${escapeHtml(sc.title)}</h3>
            <div class="manual-gallery__items">
            ${screenshotItems}
            </div>
            <p class="manual-gallery__note">${escapeHtml(sc.note)}</p>
          </section>`
    : `<section class="manual-gallery manual-gallery--empty" aria-labelledby="manual-screenshots-title">
            <p class="manual-gallery__kicker">${pluginIcon('image-multiple-outline', 18)}<span>${escapeHtml(sc.kicker)}</span></p>
            <h3 id="manual-screenshots-title">${escapeHtml(sc.title)}</h3>
            <div class="manual-gallery__empty">
              <span class="manual-gallery__empty-icon">${pluginIcon('monitor-screenshot', 30)}</span>
              <div><strong>${escapeHtml(sc.emptyTitle)}</strong><p>${escapeHtml(sc.emptyText)}</p></div>
            </div>
          </section>`;
  const narrative = revitPluginNarratives[plugin.slug];
  if (!narrative) throw new Error(`${plugin.slug}: description narrative is missing`);
  const narrativeText = (key) => {
    const text = narrative[key]?.[lang];
    if (typeof text !== 'string' || !text.trim()) throw new Error(`${plugin.slug}: ${key}.${lang} narrative is missing`);
    return text.trim();
  };
  const tabs = [
    { name: 'description', label: c.tabDescription, glyph: pluginIcon('information-outline', 18) },
    { name: 'instruction', label: c.tabGuide, glyph: icon('book', 17) },
    { name: 'feedback', label: c.tabFeedback, glyph: pluginIcon('message-text-outline', 18) },
    { name: 'videos', label: c.tabVideos, glyph: pluginIcon('play-circle-outline', 18) },
  ];
  const tabButtons = tabs
    .map(
      (tab, index) =>
        `<button class="plugin-tab" type="button" role="tab" id="tab-${tab.name}" aria-controls="${tab.name}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}" data-plugin-tab="${tab.name}">${tab.glyph}<span>${escapeHtml(tab.label)}</span></button>`,
    )
    .join('\n          ');
  return `<section class="project-hero plugin-hero accent-revit">
  <div class="container">
    <nav class="breadcrumbs" aria-label="${lang === 'ru' ? 'Навигационная цепочка' : 'Breadcrumb'}">
      <a href="${homePath(lang)}">${escapeHtml(t.detail.home)}</a>
      <span class="breadcrumbs__sep" aria-hidden="true">/</span>
      <a href="${projectHref}#catalogue">${escapeHtml(product.name[lang])}</a>
      <span class="breadcrumbs__sep" aria-hidden="true">/</span>
      <span aria-current="page">${escapeHtml(plugin.name[lang])}</span>
    </nav>
    <div class="project-hero__grid">
      <div>
        <p class="hero__eyebrow"><span class="pulse-dot"></span>${escapeHtml(c.pluginKicker)} · ${escapeHtml(group.name[lang])}</p>
        <div class="project-title-row">
          <span class="project-title-icon">${pluginIcon(plugin.icon, 31)}</span>
          <h1>${escapeHtml(plugin.name[lang])}</h1>
        </div>
        <p class="project-tagline">${escapeHtml(pluginSummary(plugin, lang))}</p>
        <ul class="chips project-chips" aria-label="${lang === 'ru' ? 'Ключевые особенности' : 'Key features'}">
          <li>${escapeHtml(group.name[lang])}</li>
          <li>${escapeHtml(guideCountLabel(guide.length, lang))}</li>
          <li>Revit 2022–2027</li>
          <li>MIT</li>
        </ul>
        <div class="project-actions">
          <a class="btn btn--primary" href="#instruction">${icon('book', 18)} ${escapeHtml(c.readGuide)}</a>
          <a class="btn btn--ghost" href="${projectHref}#catalogue">${icon('grid', 17)} ${escapeHtml(c.backToCatalogue)}</a>
        </div>
      </div>
      <div class="project-emblem" aria-hidden="true">
        <span class="emblem__inner">${pluginIcon(plugin.icon, 79)}</span>
        <span class="emblem__tag">${escapeHtml(group.name[lang])}</span>
      </div>
    </div>
  </div>
</section>

<section class="project-content plugin-content plugin-tabs-page accent-revit">
  <div class="plugin-tabs" data-plugin-tabs>
    <div class="plugin-tabbar">
      <div class="container">
        <div class="plugin-tablist" role="tablist" aria-label="${escapeHtml(c.tabsLabel)}">
          ${tabButtons}
        </div>
      </div>
    </div>
    <div class="container project-layout plugin-tab-layout">
      <div class="project-main">
        <section class="content-section plugin-panel plugin-description is-active" id="description" role="tabpanel" aria-labelledby="tab-description" tabindex="0">
          <div class="plugin-value-cards">
            <article class="plugin-value-card plugin-value-card--pain">
              <span class="plugin-value-card__icon" aria-hidden="true">${pluginIcon('alert-circle-outline', 24)}</span>
              <h2>${escapeHtml(c.painTitle)}</h2>
              <p>${escapeHtml(narrativeText('pain'))}</p>
            </article>
            <article class="plugin-value-card plugin-value-card--why">
              <span class="plugin-value-card__icon" aria-hidden="true">${pluginIcon('check-decagram-outline', 24)}</span>
              <h2>${escapeHtml(c.whyTitle)}</h2>
              <p>${escapeHtml(narrativeText('why'))}</p>
            </article>
          </div>
          <section class="plugin-description-copy" aria-labelledby="plugin-description-title">
            <p class="kicker">${escapeHtml(c.aboutKicker)}</p>
            <h2 id="plugin-description-title">${escapeHtml(c.aboutTitle)}</h2>
            <p class="prose">${escapeHtml(plugin.description[lang])}</p>
          </section>
        </section>
        <section class="content-section plugin-panel manual" id="instruction" role="tabpanel" aria-labelledby="tab-instruction">
          <p class="kicker">${escapeHtml(c.instructionKicker)}</p>
          <h2 id="instruction-title">${escapeHtml(c.instructionTitle)}</h2>
          <p class="prose manual-intro">${escapeHtml(fill(c.instructionLead, guide.length))}</p>
          ${languageNote}
          ${screenshotsContent}
          <nav class="manual-toc manual-toc--inline" aria-labelledby="manual-contents-title">
            <p class="manual-toc__title" id="manual-contents-title">${icon('book', 16)} ${escapeHtml(c.contents)}</p>
            <ol>
              ${toc}
            </ol>
          </nav>
          <div class="manual-chapters">
            ${chapters}
          </div>
        </section>
        <section class="content-section plugin-panel plugin-feedback" id="feedback" role="tabpanel" aria-labelledby="tab-feedback">
          <p class="kicker">${escapeHtml(fb.kicker)}</p>
          <h2>${escapeHtml(fb.title)}</h2>
          <p class="prose">${escapeHtml(fb.lead)}</p>
          <div class="feedback-options">
          ${feedbackCards}
          </div>
          <div class="callout feedback-note" role="note"><span class="callout__icon">${icon('shield', 16)}</span><p>${escapeHtml(fb.note)}</p></div>
        </section>
        <section class="content-section plugin-panel plugin-videos" id="videos" role="tabpanel" aria-labelledby="tab-videos">
          <p class="kicker">${escapeHtml(vids.kicker)}</p>
          <h2>${escapeHtml(vids.title)}</h2>
          <p class="prose">${escapeHtml(vids.lead)}</p>
          ${videoContent}
        </section>
      </div>
      <aside class="project-aside">
        <nav class="manual-toc manual-toc--side" aria-labelledby="manual-side-contents-title" data-manual-toc>
          <div class="manual-toc__head">
            <p class="manual-toc__title" id="manual-side-contents-title">${icon('book', 16)} ${escapeHtml(c.contents)}</p>
            <span class="manual-toc__count" role="img" aria-label="${escapeHtml(fill(c.factGuidesValue, guide.length))}">${guide.length}</span>
          </div>
          <ol>
            ${toc}
          </ol>
        </nav>
        <section class="side-card side-card--official" aria-label="${escapeHtml(c.installationKicker)}">
          <p class="side-kicker">${escapeHtml(c.installationKicker)}</p>
          <div class="official-list">
            <a href="${REVIT_RELEASES_URL}" ${externalAttrs}><span>${escapeHtml(c.installAction)}</span>${icon('download', 16)}</a>
          </div>
        </section>
        <section class="side-card" aria-label="${escapeHtml(c.factsTitle)}">
          <p class="side-kicker">${escapeHtml(c.factsTitle)}</p>
          <dl class="facts">
            <div><dt>${escapeHtml(c.factGroup)}</dt><dd>${escapeHtml(group.name[lang])}</dd></div>
            <div><dt>${escapeHtml(c.factModule)}</dt><dd class="fact-module"><code>${escapeHtml(plugin.module)}</code></dd></div>
            <div><dt>${escapeHtml(c.factGuides)}</dt><dd>${escapeHtml(fill(c.factGuidesValue, guide.length))}</dd></div>
            <div><dt>${escapeHtml(c.factSource)}</dt><dd><a class="fact-link" href="${sourceUrl}" ${externalAttrs}>${icon('github', 15)} ${escapeHtml(c.factSourceLink)}</a></dd></div>
          </dl>
        </section>
      </aside>
    </div>
  </div>
  ${
    siblings.length
      ? `<div class="container related-section plugin-more">
    <div class="related-head">
      <div>
        <p class="kicker plugin-more__kicker">${escapeHtml(c.otherKicker)}</p>
        <h2>${escapeHtml(c.otherTitle)}</h2>
      </div>
      <p>${escapeHtml(group.lead[lang])}</p>
    </div>
    <div class="related-grid">
      ${siblingCards}
    </div>
  </div>`
      : ''
  }
  <script src="/assets/plugin-tabs.js" defer></script>
</section>`;
}

function projectPageBody(project, lang, t) {
  const group = groupById.get(project.group);
  const d = t.detail;
  const name = project.name[lang];
  const other = lang === 'ru' ? 'en' : 'ru';
  const officialLinks = project.official || [];
  const officialButtons = officialLinks
    .map(
      (link) => `<a class="btn btn--ghost" href="${link.url}" ${externalAttrs}>${escapeHtml(link.label[lang])} ${icon('arrow-up-right', 17)}</a>`,
    )
    .join('\n        ');
  const officialCard = officialLinks.length
    ? `<section class="side-card side-card--official" aria-label="${escapeHtml(d.factSite)}">
        <p class="side-kicker">${escapeHtml(d.factSite)}</p>
        <div class="official-list">
          ${officialLinks.map((link) => `<a href="${link.url}" ${externalAttrs}><span>${escapeHtml(link.label[lang])}</span>${icon('arrow-up-right', 16)}</a>`).join('\n          ')}
        </div>
      </section>`
    : '';
  const locationLines = [
    project.slug === 'mcp' ? `<p class="fact-location">${escapeHtml(d.mcpRepoNote)}</p>` : '',
    project.location ? `<p class="fact-location">${escapeHtml(project.location[lang])}</p>` : '',
  ]
    .filter(Boolean)
    .join('');
  const facts = `<section class="side-card" aria-label="${escapeHtml(d.factsTitle)}">
      <p class="side-kicker">${escapeHtml(d.factsTitle)}</p>
      <dl class="facts">
        <div><dt>${escapeHtml(d.factStatus)}</dt><dd><span class="status-value">${escapeHtml(d.statusValue)}</span></dd></div>
        <div><dt>${escapeHtml(d.factCategory)}</dt><dd>${escapeHtml(group.name[lang])}</dd></div>
        <div><dt>${escapeHtml(d.factStack)}</dt><dd class="fact-stack">${escapeHtml(project.stack)}</dd></div>
        <div><dt>${escapeHtml(d.factRepo)}</dt><dd><a class="fact-link" href="${project.repo}" ${externalAttrs}>${icon('github', 15)} ${escapeHtml(project.repoLabel)}</a>${locationLines}</dd></div>
      </dl>
    </section>`;
  const related = project.related
    .map((slug) => {
      const rel = projectBySlug.get(slug);
      const relGroup = groupById.get(rel.group);
      return `<a class="related-card accent-${relGroup.id}" href="${projectPath(slug, lang)}">
        <span class="related-icon">${icon(rel.icon, 21)}</span>
        <span class="related-body"><strong>${escapeHtml(rel.name[lang])}</strong><small>${escapeHtml(rel.tagline[lang])}</small></span>
        <span class="related-arrow">${icon('arrow-up-right', 18)}</span>
      </a>`;
    })
    .join('\n      ');
  const qs = project.quickstart;
  let quickBody = '';
  if (qs) {
    const codeBlock = qs.code
      ? `<div class="code-window">
          <div class="code-bar">
            <span class="code-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="code-label">${icon('terminal', 15)} ${lang === 'ru' ? 'Команды' : 'Commands'}</span>
          </div>
          <pre tabindex="0" aria-label="${lang === 'ru' ? 'Пример команд' : 'Example commands'}"><code>${escapeHtml(qs.code)}</code></pre>
        </div>`
      : '';
    const steps = qs.steps ? `<ol class="quick-steps">${qs.steps.map((step) => `<li>${escapeHtml(step[lang])}</li>`).join('')}</ol>` : '';
    const warning = project.slug === 'mcp';
    const note = qs.note
      ? `<div class="callout${warning ? ' callout--warning' : ''}" role="note"><span class="callout__icon">${icon('shield', 16)}</span><p>${escapeHtml(qs.note[lang])}</p></div>`
      : '';
    quickBody = `<section class="content-section" id="quickstart">
        <p class="kicker">${escapeHtml(d.quickKicker)}</p>
        <h2>${escapeHtml(qs.title[lang])}</h2>
        <p class="prose">${escapeHtml(qs.intro[lang])}</p>
        ${steps}${codeBlock}${note}
      </section>`;
  }
  const officialSections = officialButtons ? '' : '';
  const catalogueSection = project.catalogue ? revitCatalogue(lang, t) : '';
  return `<section class="project-hero accent-${group.id}">
  <div class="container">
    <nav class="breadcrumbs" aria-label="${lang === 'ru' ? 'Навигационная цепочка' : 'Breadcrumb'}">
      <a href="${homePath(lang)}">${escapeHtml(d.home)}</a>
      <span class="breadcrumbs__sep" aria-hidden="true">/</span>
      <a href="${homePath(lang)}#projects">${escapeHtml(d.projects)}</a>
      <span class="breadcrumbs__sep" aria-hidden="true">/</span>
      <span aria-current="page">${escapeHtml(name)}</span>
    </nav>
    <div class="project-hero__grid">
      <div>
        <p class="hero__eyebrow"><span class="pulse-dot"></span>${escapeHtml(d.kicker)} · ${escapeHtml(group.name[lang])}</p>
        <div class="project-title-row">
          <span class="project-title-icon">${icon(project.icon, 29)}</span>
          <h1>${escapeHtml(name)}</h1>
        </div>
        <p class="project-tagline">${escapeHtml(project.tagline[lang])}</p>
        <ul class="chips project-chips" aria-label="${lang === 'ru' ? 'Ключевые особенности' : 'Key features'}">
          ${project.chips.map((chip) => `<li>${escapeHtml(chip[lang])}</li>`).join('\n          ')}
        </ul>
        <div class="project-actions">
          ${
            project.catalogue
              ? `<a class="btn btn--primary" href="#catalogue">${icon('grid', 18)} ${escapeHtml(t.catalogue.navLabel)}</a>
          <a class="btn btn--ghost" href="${project.repo}" ${externalAttrs}>${icon('github', 18)} ${escapeHtml(d.githubPrimary)}</a>`
              : `<a class="btn btn--primary" href="${project.repo}" ${externalAttrs}>${icon('github', 18)} ${escapeHtml(d.githubPrimary)}</a>`
          }
          ${officialButtons}
        </div>
      </div>
      <div class="project-emblem" aria-hidden="true">
        <span class="emblem__inner">${icon(project.icon, 79, 1.45)}</span>
        <span class="emblem__tag">${escapeHtml(group.short[lang])}</span>
      </div>
    </div>
  </div>
</section>

${catalogueSection ? `${catalogueSection}\n\n` : ''}<section class="project-content">
  <div class="container project-layout">
    <div class="project-main">
      <section class="content-section">
        <p class="kicker">${escapeHtml(d.aboutKicker)}</p>
        <h2>${escapeHtml(d.aboutTitle)}</h2>
        ${project.overview.map((paragraph) => `<p class="prose">${escapeHtml(paragraph[lang])}</p>`).join('\n        ')}
      </section>
      <section class="content-section">
        <p class="kicker">${escapeHtml(d.featuresKicker)}</p>
        <h2>${escapeHtml(d.featuresTitle)}</h2>
        <ul class="feature-list">
          ${project.highlights.map((item) => `<li><span class="feature-check">${icon('check', 15, 2.1)}</span><span>${escapeHtml(item[lang])}</span></li>`).join('\n          ')}
        </ul>
      </section>
      ${quickBody}
    </div>
    <aside class="project-aside">
      ${officialCard}
      ${facts}
    </aside>
  </div>
  <div class="container related-section">
    <div class="related-head">
      <div>
        <p class="kicker" style="color: var(--blue-dark); margin-bottom: 8px;">${escapeHtml(d.relationsKicker)}</p>
        <h2>${escapeHtml(d.relationsTitle)}</h2>
      </div>
      <p>${escapeHtml(d.relationsLead)}</p>
    </div>
    <div class="related-grid">
      ${related}
    </div>
  </div>
</section>`;
}

function buildHome(lang) {
  const t = ui[lang];
  const ruPath = '/';
  const enPath = '/en/';
  const current = homePath(lang);
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_ORIGIN}/#organization`,
        name: 'BimContour',
        url: SITE_ORIGIN + '/',
        description: 'Open-source Autodesk Revit tools and local BIM reporting.',
        sameAs: [GITHUB_ORG],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        name: 'BimContour — portal projects',
        url: `${SITE_ORIGIN}/`,
        inLanguage: ['ru', 'en'],
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      },
    ],
  };
  return layout({
    lang,
    title: t.metaHomeTitle,
    description: t.metaHomeDesc,
    path: current,
    ruPath,
    enPath,
    body: homeBody(lang, t),
    bodyId: 'top',
    structuredData,
  });
}

function buildProject(project, lang, { noindex = false } = {}) {
  const t = ui[lang];
  const name = project.name[lang];
  const title = lang === 'ru' ? `${name} — BimContour | веб-обзор проекта` : `${name} — BimContour | project web review`;
  return layout({
    lang,
    title,
    description: project.summary[lang],
    path: projectPath(project.slug, lang),
    ruPath: projectPath(project.slug, 'ru'),
    enPath: projectPath(project.slug, 'en'),
    body: projectPageBody(project, lang, t),
    bodyId: 'top',
    noindex,
  });
}

function buildPluginPage(plugin, lang, { noindex = false } = {}) {
  const t = ui[lang];
  const name = plugin.name[lang];
  const title =
    lang === 'ru'
      ? `${name} — BimContour Revit Plugins | инструкция`
      : `${name} — BimContour Revit Plugins | user guide`;
  return layout({
    lang,
    title,
    description: plugin.description[lang],
    path: pluginPath(plugin.slug, lang),
    ruPath: pluginPath(plugin.slug, 'ru'),
    enPath: pluginPath(plugin.slug, 'en'),
    body: pluginPageBody(plugin, lang, t),
    bodyId: 'top',
    noindex,
    structuredData: pluginStructuredData(plugin, lang, t),
  });
}

function buildNotFound() {
  const t = ui.ru;
  const body = `<section class="not-found">
  <div class="container">
    <div class="not-found__code" aria-hidden="true">404</div>
    <h1>${escapeHtml(t.notFound.title)}</h1>
    <p>${escapeHtml(t.notFound.text)}</p>
    <a class="btn btn--primary btn--lg" href="/">${escapeHtml(t.notFound.action)} ${icon('arrow-right', 18)}</a>
  </div>
</section>`;
  const html = layout({
    lang: 'ru',
    title: `404 — ${t.notFound.title} | BimContour`,
    description: t.notFound.text,
    path: '/404.html',
    ruPath: '',
    enPath: '',
    body,
    noindex: true,
  });
  return html.replace('href="#top"', 'href="/"');
}

function write(relativePath, contents) {
  const filePath = relativePath.endsWith('/') ? `${relativePath}index.html` : relativePath;
  const destination = path.join(DIST, ...filePath.split('/').filter(Boolean));
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, contents, 'utf8');
}

function sitemapEntry(loc, ru, en, priority = '0.7') {
  const link = (lang, href) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${SITE_ORIGIN}${href}"/>`;
  return `  <url>
    <loc>${SITE_ORIGIN}${loc}</loc>
    <lastmod>${UPDATED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
    ${link('ru', ru)}
    ${link('en', en)}
    ${link('x-default', ru)}
  </url>`;
}

function buildSitemap() {
  const entries = [
    sitemapEntry('/', '/', '/en/', '1.0'),
    sitemapEntry('/en/', '/', '/en/', '0.9'),
    ...projects.flatMap((project) => [
      sitemapEntry(projectPath(project.slug, 'ru'), projectPath(project.slug, 'ru'), projectPath(project.slug, 'en')),
      sitemapEntry(projectPath(project.slug, 'en'), projectPath(project.slug, 'ru'), projectPath(project.slug, 'en')),
    ]),
    ...revitPlugins.flatMap((plugin) => [
      sitemapEntry(pluginPath(plugin.slug, 'ru'), pluginPath(plugin.slug, 'ru'), pluginPath(plugin.slug, 'en'), '0.6'),
      sitemapEntry(pluginPath(plugin.slug, 'en'), pluginPath(plugin.slug, 'ru'), pluginPath(plugin.slug, 'en'), '0.6'),
    ]),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}

// Old standalone catalogue routes. The 18 former plugin pages now render the
// corresponding current plugin page under the Revit Plugins project.
const LEGACY_PLUGIN_ROUTES = {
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
};

function main() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });
  fs.cpSync(path.join(SRC, 'assets'), path.join(DIST, 'assets'), { recursive: true });
  fs.copyFileSync(path.join(SRC, 'styles.css'), path.join(DIST, 'assets', 'styles.css'));

  let legacyAliases = 0;
  for (const lang of LANGS) {
    write(homePath(lang), buildHome(lang));
    for (const project of projects) {
      const output = `${projectPath(project.slug, lang)}index.html`;
      write(output, buildProject(project, lang));
      const legacyPath = legacyProjectPath(project, lang);
      if (legacyPath) {
        write(legacyPath, buildProject(project, lang, { noindex: true }));
        legacyAliases += 1;
      }
    }
    for (const plugin of revitPlugins) {
      write(`${pluginPath(plugin.slug, lang)}index.html`, buildPluginPage(plugin, lang));
    }
    const legacyPrefix = `bimcontour-site/${lang === 'en' ? 'en/' : ''}plugins/`;
    write(legacyPrefix, buildProject(projectBySlug.get(REVIT_PLUGINS_SLUG), lang, { noindex: true }));
    legacyAliases += 1;
    for (const [oldSlug, newSlug] of Object.entries(LEGACY_PLUGIN_ROUTES)) {
      const plugin = revitPluginBySlug.get(newSlug);
      if (!plugin) throw new Error(`Unknown legacy plugin target: ${newSlug}`);
      write(`${legacyPrefix}${oldSlug}/`, buildPluginPage(plugin, lang, { noindex: true }));
      legacyAliases += 1;
    }
  }
  write('404.html', buildNotFound());
  write('sitemap.xml', buildSitemap());
  write(
    'robots.txt',
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`,
  );
  write('.nojekyll', '');
  return legacyAliases;
}

const legacyAliases = main();
console.log(`Built ${2 + projects.length * 2 + revitPlugins.length * 2 + legacyAliases} pages into ${DIST}`);
