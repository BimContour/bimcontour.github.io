# BimContour — organization portal

Public source of <https://bimcontour.github.io/>: a bilingual (RU / EN) overview of eight engineering projects in the [BimContour](https://github.com/BimContour) organization.

The portal is a static site generated with Node.js. Each project has:

- a card on the home page with a short overview, key features, a project-page link, and a link to its source code;
- its own page in Russian and English with capabilities, links, ecosystem connections, and a quick-start section where applicable;
- the same information on the home page’s ecosystem map, which shows how the Revit and BIM analytics tracks fit together.

The **BimContour Revit Plugins** project additionally publishes the complete plugin catalogue and the official user guides. Every plugin has a short description and its own tabbed page in the shared portal template.

## Projects in the overview

| Project | Source | Project page |
|---|---|---|
| BimContour BI | [bimcontour-bi](https://github.com/BimContour/bimcontour-bi) | [bimcontour.github.io/projects/bimcontour-bi](https://bimcontour.github.io/projects/bimcontour-bi/) |
| BimContour Exporter | [bimcontour-exporter](https://github.com/BimContour/bimcontour-exporter) | [bimcontour.github.io/projects/revit-data-exporter](https://bimcontour.github.io/projects/revit-data-exporter/) |
| BimContour Storage | [bimcontour-storage](https://github.com/BimContour/bimcontour-storage) | [bimcontour.github.io/projects/bimcontour-storage](https://bimcontour.github.io/projects/bimcontour-storage/) |
| BI Platform | [bimcontour-bi-platform](https://github.com/BimContour/bimcontour-bi-platform) | [bimcontour.github.io/projects/bi-platform](https://bimcontour.github.io/projects/bi-platform/) |
| BimContour Revit Plugins | [bimcontour-revit-plugins](https://github.com/BimContour/bimcontour-revit-plugins) | [bimcontour.github.io/projects/bimcontour-revit-plugins](https://bimcontour.github.io/projects/bimcontour-revit-plugins/) |
| BimContour Revit Template | [bimcontour-revit-template](https://github.com/BimContour/bimcontour-revit-template) | [bimcontour.github.io/projects/bimcontour-revit-template](https://bimcontour.github.io/projects/bimcontour-revit-template/) |
| BimContour MCP | part of [bimcontour-revit-template](https://github.com/BimContour/bimcontour-revit-template/tree/main/src/BimContour.Revit.Mcp) | [bimcontour.github.io/projects/mcp](https://bimcontour.github.io/projects/mcp/) |
| BimContour Viewer 3D | [bimcontour-viewer](https://github.com/BimContour/bimcontour-viewer) | [bimcontour.github.io/projects/bim-viewer](https://bimcontour.github.io/projects/bim-viewer/) |

The portal is the single source of the BimContour project template and renders every project page in Russian and English. The public web presence is deliberately not listed as a project: the portal shows eight engineering projects and keeps their documentation, links, and ecosystem connections in one place.

## Revit plugin catalogue and user guides

- [English project page and catalogue](https://bimcontour.github.io/en/projects/bimcontour-revit-plugins/) · [Russian version](https://bimcontour.github.io/projects/bimcontour-revit-plugins/)
- Canonical plugin route: `/projects/bimcontour-revit-plugins/<slug>/` (Russian) or `/en/projects/bimcontour-revit-plugins/<slug>/` (English)
- [Example plugin page with its guide](https://bimcontour.github.io/en/projects/bimcontour-revit-plugins/code-schedules/)

The `#catalogue` section of the project page lists all **25 current plugins** with official descriptions. Cards can be filtered by the official Revit ribbon groups — Semantic model, Parameters, Model — and searched by name or task. Search is a progressive enhancement in `src/assets/catalogue.js`; without JavaScript the complete catalogue remains readable.

Every plugin page uses the portal header, footer, hero, cards, and stylesheet. Instead of rendering all long material in one flow, its content is split into four tabs:

| Tab (RU / EN) | Content |
|---|---|
| **Описание** / Description | The default tab, in three parts: **«Какую боль решает» / The problem it solves**, **«Зачем он нужен» / Why you need it**, and **«Описание» / What the plugin does** with the short official capabilities description. |
| **Руководство пользователя** / User guide | A genuine screenshot of the plugin window, the chapter contents, and the complete **Инструкция**. All 25 plugins are covered; there are currently 100 chapters across them. |
| **Оставить обратную связь** / Leave feedback | Three actionable links to the official GitHub issue forms: bug report, usage question, and improvement idea. The current English plugin name is prefilled into each form title. The form itself is hosted by GitHub; the static portal stores or sends no feedback data. |
| **Видеоматериалы** / Videos | Official video guides and demonstrations when available; otherwise a clear empty state with a link to suggest a video through the feedback tab. No official videos have been published yet. |

The tab bar is keyboard accessible (arrow keys, Home and End), updates the URL hash, and keeps the selected tab visible. Existing direct links such as `#instruction`, `#feedback`, `#videos` and chapter anchors reopen the right tab and scroll below the sticky bar. On phones and narrow tablets the four names form a visible two-column grid; wider screens show a single row. Without JavaScript the tab bar is hidden and all four panels remain readable in normal document flow.

On wide screens (viewport wider than 940 px) the User guide tab moves its chapter contents into the sticky right sidebar, replacing the installation and plugin-facts cards while that tab is open. The contents stay beside the article during scrolling and highlight the chapter currently being read; the installation and facts cards return on the other tabs. A long list scrolls inside the sidebar, stays within the viewport, and automatically reveals the active link. At 940 px and below — and without JavaScript — the same navigation is rendered inline before the chapters, and the sidebar copy stays hidden. Both copies link to the identical chapter anchors; `src/assets/plugin-tabs.js` switches the layout state and runs the scroll spy.

The source guides come from the plugin team in Russian; English pages keep the original guide text and label interface elements as such, with a visible note explaining the language.

### Pain, value and official description

The default Description tab answers three questions in order. **«Какую боль решает» / The problem it solves** describes the practical routine, risk, or missing Revit capability that makes the work difficult. **«Зачем он нужен» / Why you need it** explains the outcome for the BIM team and the plugin’s approach to that problem. **«Описание» / What the plugin does** keeps the short official functional description from the generated plugin record. The first two blocks are editorial product copy, not claims of new functionality: their facts come from the synchronized official `docs-for-user` guides.

The bilingual pain-and-value paragraphs for all 25 plugins live in `src/revit-plugin-narrative.mjs`, keyed by the same slug as the generated plugin records. The block headings live in `src/content.mjs` (`painTitle`, `whyTitle`, `aboutKicker`, `aboutTitle`). The build escapes the copy as plain text and fails if a plugin has no narrative in either language. Tests also require every paragraph to be unique, complete, and localized. When a plugin’s capabilities change, update its official description and guides through the synchronizer and review the editorial narrative against them. When adding a plugin, add its narrative entry before building.

### Plugin data and guide snapshot

`src/revit-plugins.mjs` is generated from the official [BimContour/bimcontour-revit-plugins](https://github.com/BimContour/bimcontour-revit-plugins) checkout. The generator reads each module’s `*Plugin.cs` (`DisplayText`, `ToolTipText`, `DescriptionText` and ribbon group), `icons.json`, and every `src/<Module>/docs-for-user/*.md` file. Product names, descriptions, groups, ordering, and guide text are therefore taken from the plugin source rather than retyped in the portal.

| Snapshot | Contents |
|---|---|
| `src/revit-plugins.mjs` | Generated RU / EN catalogue records, ribbon groups, and source revision |
| `src/revit-plugins/<slug>/NN.md` | Verbatim Markdown chapters copied from the official module guides |
| `scripts/sync-revit-plugins.mjs` | Repeatable synchroniser and `--check` drift detector |

To refresh the catalogue after the official plugin repository changes:

```sh
npm ci
git clone https://github.com/BimContour/bimcontour-revit-plugins.git ../bimcontour-revit-plugins
npm run sync:plugins -- --source ../bimcontour-revit-plugins
npm test
```

When a new module appears, update `pluginSlugByModule` in `scripts/sync-revit-plugins.mjs`; the synchroniser fails with the expected and actual module lists instead of silently dropping a plugin. Check the committed snapshot against a fresh official checkout with `npm run sync:plugins -- --source <checkout> --check`. The committed snapshot is current for plugin repository commit `2b32318` and installer v1.0.3. Do not edit generated plugin records or copied guides by hand.

The build renders Markdown with `marked` and uses official plugin symbols from `@mdi/js`. Raw HTML in a guide is escaped, table cells are wrapped for horizontal scrolling, built-in `page-N.html` help links become in-page chapter anchors, and headings receive unique IDs for the table of contents and cross-references.

### Interface screenshots

Each User guide tab starts with an **«Интерфейс плагина» / “Plugin interface”** gallery. All **25 current plugins have a genuine screenshot** of their modeless window, shown with a localized caption, meaningful alternative text, reserved image dimensions, and links to open the original PNG in full size. The screenshot leads the guide before its table of contents so a reader can immediately connect the instructions with the actual plugin window.

The captures were made on 2026-12-26 from the installed BimContour modules in Autodesk Revit 2024.3, using a temporary copy of Autodesk’s Snowdon Towers sample model. Each PNG contains only the plugin’s own window — not the desktop, Revit account chrome, or the model. They show the initial window of each tool before a calculation or model-changing command is run. Some therefore show empty result tables, a selection prompt, or the initial validation state; the captions describe what is visible. The Smart Marks capture also documents that the demonstration document has no room tag types loaded. A local Windows profile path and report filename in the Code Schedules capture were replaced with a neutral BIM filling-table filename before publishing.

Captions and dimensions live in `revitPluginScreenshots` in `src/revit-plugin-extras.mjs`; the PNG files are committed under `src/assets/plugin-shots/<plugin-slug>/window.png` and copied to the site by the build. The gallery note tells readers that the captures use Revit 2024 and a demonstration model, and that window contents depend on the plugin version and document settings. A plugin added in the future without a capture still gets an explicit **«Скриншоты пока не опубликованы» / “Screenshots not published yet”** state; no invented or generic image is substituted.

To refresh or add a screenshot, put a PNG of the plugin window below `src/assets/plugin-shots/<slug>/`, add its path, actual pixel dimensions, and RU / EN caption to `revitPluginScreenshots`, then run `npm test`. Tests verify the manifest, PNG signature and dimensions, copied asset, captions, and rendered markup; the current expectation is complete coverage of all 25 plugins. Remove personal paths, project data, and account chrome before committing a capture.

### Video materials

`src/revit-plugin-extras.mjs` is also the manually maintained registry for public video materials that are not part of the plugin source tree. It currently has no video entries because the plugin team has not published official videos yet. Add entries under a plugin slug using HTTPS links and localized `title` and `description` objects (the exact shape is documented in the file). The Videos tab automatically switches from the empty state to a card grid with external links. Feedback labels and actions live in `src/content.mjs`; the three targets use the templates in the official repository’s `.github/ISSUE_TEMPLATE/`.

### Legacy plugin catalogue addresses

The former standalone `/bimcontour-bi/` and `/bimcontour-site/` websites are retired. Their addresses remain compatibility aliases rendered from this portal’s template in both languages, with a canonical URL pointing to the current page and `noindex` metadata so only canonical pages appear in the sitemap:

| Legacy address | Canonical destination |
|---|---|
| `/bimcontour-bi/` | [`/projects/bimcontour-bi/`](https://bimcontour.github.io/projects/bimcontour-bi/) |
| `/bimcontour-bi/en/` | [`/en/projects/bimcontour-bi/`](https://bimcontour.github.io/en/projects/bimcontour-bi/) |
| `/bimcontour-site/` | [`/projects/bimcontour-revit-plugins/`](https://bimcontour.github.io/projects/bimcontour-revit-plugins/) |
| `/bimcontour-site/en/` | [`/en/projects/bimcontour-revit-plugins/`](https://bimcontour.github.io/en/projects/bimcontour-revit-plugins/) |
| `/bimcontour-site/plugins/` and `/en/plugins/` | The plugin catalogue on the current project page |
| `/bimcontour-site/plugins/<old-slug>/` and `/en/plugins/<old-slug>/` | The matching current plugin page with its guide |

`LEGACY_PLUGIN_ROUTES` in `scripts/build.mjs` maps the 18 former plugin slugs to current modules. Legacy pages render the current shared template, stay out of the sitemap, and exist only as compatibility pages. All navigation, project cards, quick-start links, plugin cards, and release references use canonical portal routes. The old addresses are not separate sites and have no standalone styles or deployment.

## Local development

Requires Node.js 22 or newer. Build-time packages are installed from the committed lockfile.

```sh
npm ci
npm run build       # regenerate dist/
npm run preview     # http://127.0.0.1:4173/
npm test            # build, then check content, guides, markup, metadata, and links
npm run sync:plugins -- --source ../bimcontour-revit-plugins --check
```

The preview server is `scripts/serve.mjs`; pass a directory or port if needed: `node scripts/serve.mjs dist 8080`.

## Editing the portal

Repository documentation, code comments, and commit messages are written in English, following the organization’s contributing guidelines. Russian copy under `src/content.mjs` and the vendored user guides is product content, not repository prose.

| Path | Purpose |
|---|---|
| `src/content.mjs` | Groups, all eight project records, and every RU / EN interface string, including catalogue, description-block and tab labels, feedback copy, and video empty states |
| `src/revit-plugins.mjs` | Generated Revit catalogue metadata and source revision |
| `src/revit-plugins/` | Committed snapshot of official module guides |
| `src/revit-plugin-narrative.mjs` | Manually maintained RU / EN descriptions of the practical pain and the value of each plugin |
| `src/revit-plugin-extras.mjs` | Manually maintained registries for interface screenshot captions and official public video materials |
| `scripts/build.mjs` | Static generator: project pages, searchable catalogue, tabbed plugin pages with pain/value descriptions, rendered manual, feedback actions, sitemap, robots.txt, 404 |
| `scripts/sync-revit-plugins.mjs` | Imports the catalogue and guides from the official plugin checkout; supports `--check` |
| `src/styles.css` | Responsive design system for the portal, catalogue, plugin pages, and manual typography |
| `src/assets/` | Logo, favicon, Open Graph artwork, progressive enhancements for catalogue search/filters and plugin tabs, and `plugin-shots/` with committed official interface screenshots |
| `tests/portal.test.mjs` | Content invariants, narrative coverage and order, full guide coverage, inline and sidebar contents navigation, tab relationships, feedback targets, video states, screenshot assets and captions, generated output, metadata, sitemap, aliases, and broken-link checks |
| `dist/` | Generated output (git-ignored); never edit it by hand |

To update a project, edit its record in `src/content.mjs` and run `npm test`. When adding a project:

1. Add a record with a unique `slug`, `group`, bilingual fields, `repo`, and `related` slugs.
2. Add the slug to `tests/portal.test.mjs` (`expectedSlugs`) and to the appropriate group in the content model; the generator creates both language pages automatically.
3. Add its icon to `ICONS` in `scripts/build.mjs` if a new icon is needed.
4. Update the project count and any changed metrics in the hero copy and Open Graph artwork when they stop being accurate.

Official descriptions, names, and guides are not edited in `src/content.mjs`: change them in the official plugin repository and run the synchroniser. The pain-and-value narrative is portal editorial copy in `src/revit-plugin-narrative.mjs`, while screenshots and videos are maintained in `src/revit-plugin-extras.mjs`, as described above. After a release or metrics change, update the installer version in `src/content.mjs`, the counts where they appear, and `src/assets/og.svg`, then render `src/assets/og.png` at 1200 × 630.

Facts are sourced from the public repositories and their READMEs. The overview is dated 2026-12-26. The MCP review deliberately highlights that the documented default “Power mode” allows model mutations and C# execution through `send_code`.

## Deployment

The site is designed for the organization root site at <https://bimcontour.github.io/>. `.github/workflows/pages.yml` tests, builds, and deploys `dist/` with GitHub Actions whenever `main` receives a push or the workflow is run manually. In the repository settings, **Pages → Build and deployment → Source** must be set to **GitHub Actions**. No custom domain or CNAME is required.

GitHub Pages must stay disabled in the retired standalone-site repositories. Their old project paths are owned by this portal’s Pages artifact; publishing another site from those repositories would replace the shared template at those addresses.

`.github/workflows/ci.yml` runs the same tests and build on pull requests and pushes.

## License

[MIT](LICENSE) © 2026 BimContour
