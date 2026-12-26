// Zero-dependency static site generator for https://bimcontour.github.io/.
// Run with `node scripts/build.mjs` (or `npm run build`) from the repository root.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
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

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');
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
  github:
    '<path fill="currentColor" stroke="none" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.04c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.02 1.76 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18.92-.26 1.9-.38 2.87-.39.97 0 1.96.13 2.88.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.42.36.79 1.07.79 2.17v3.22c0 .31.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>',
};

function icon(name, size = 20, stroke = 1.8) {
  const body = ICONS[name];
  if (!body) throw new Error(`Unknown icon: ${name}`);
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

const homePath = (lang) => (lang === 'en' ? '/en/' : '/');
const projectPath = (slug, lang) => `${lang === 'en' ? '/en' : ''}/projects/${slug}/`;
const legacyProjectPath = (project, lang) =>
  project.legacyAlias ? `/${project.legacyAlias}/${lang === 'en' ? 'en/' : ''}` : null;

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
          <li><a href="https://bimcontour.github.io/bimcontour-site/" ${externalAttrs}>${escapeHtml(lang === 'ru' ? 'Каталог плагинов' : 'Plugin catalogue')}<span class="ext-arrow" aria-hidden="true">↗</span></a></li>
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
    <a class="card-link card-link--overview" href="${href}">${escapeHtml(t.overview)} ${icon('arrow-right', 17)}</a>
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
          <a class="btn btn--primary" href="${project.repo}" ${externalAttrs}>${icon('github', 18)} ${escapeHtml(d.githubPrimary)}</a>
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

<section class="project-content">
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
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}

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
console.log(`Built ${2 + projects.length * 2 + legacyAliases} pages into ${DIST}`);
