# BimContour — organization portal

Public source of <https://bimcontour.github.io/>: a bilingual (RU / EN) overview of eight engineering projects in the [BimContour](https://github.com/BimContour) organization.

The portal is a zero-dependency static site generated with Node.js. Each project has:

- a card on the home page with a short overview, key features, a **web review** link, and a link to its source code;
- its own web review page in Russian and English with capabilities, links, ecosystem connections, and a quick-start section where applicable;
- the same information on the home page’s ecosystem map, which shows how the Revit and BIM analytics tracks fit together.

## Projects in the overview

| Project | Source | Web review |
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

The former standalone `/bimcontour-bi/` and `/bimcontour-site/` websites are retired. Their addresses remain compatibility aliases rendered from this portal's template in both languages, with a canonical URL pointing to the project page and `noindex` metadata so only the canonical pages appear in the sitemap:

| Legacy address | Canonical project page |
|---|---|
| `/bimcontour-bi/` | [`/projects/bimcontour-bi/`](https://bimcontour.github.io/projects/bimcontour-bi/) |
| `/bimcontour-bi/en/` | [`/en/projects/bimcontour-bi/`](https://bimcontour.github.io/en/projects/bimcontour-bi/) |
| `/bimcontour-site/` | [`/projects/bimcontour-revit-plugins/`](https://bimcontour.github.io/projects/bimcontour-revit-plugins/) |
| `/bimcontour-site/en/` | [`/en/projects/bimcontour-revit-plugins/`](https://bimcontour.github.io/en/projects/bimcontour-revit-plugins/) |

All navigation, project cards, quick-start links, and release references use the canonical portal routes. The legacy addresses are not separate sites and have no standalone styles or deployment.

## Local development

Requires Node.js 22 or newer. There are no runtime or build dependencies.

```sh
npm run build     # regenerate dist/
npm run preview   # http://127.0.0.1:4173/
npm test          # build, then check content, markup, metadata, and internal links
```

The preview server is `scripts/serve.mjs`; pass a directory or port if needed: `node scripts/serve.mjs dist 8080`.

## Editing the portal

Repository documentation, code comments, and commit messages are written in English, following the organization’s contributing guidelines. Russian copy under `src/content.mjs` is product localization for the Russian version of the public website, not repository prose.

| Path | Purpose |
|---|---|
| `src/content.mjs` | Single source of truth: groups, all eight project records, and every RU / EN interface string |
| `scripts/build.mjs` | Dependency-free generator: HTML templates, icons, home page, project pages, sitemap, robots.txt, 404 |
| `src/styles.css` | Responsive design system for the portal |
| `src/assets/` | Logo, favicon, Open Graph source SVG and rendered PNG |
| `tests/portal.test.mjs` | Content invariants plus generated-output, metadata, sitemap, and broken-link checks |
| `dist/` | Generated output (git-ignored); never edit it by hand |

To update a project, edit its record in `src/content.mjs` and run `npm test`. When adding a project:

1. Add a record with a unique `slug`, `group`, bilingual fields, `repo`, and `related` slugs.
2. Add the slug to `tests/portal.test.mjs` (`expectedSlugs`) and to the appropriate group in the content model; the generator creates both language pages automatically.
3. Add its icon to `ICONS` in `scripts/build.mjs` if a new icon is needed.
4. Update the project count and any changed metrics in the hero copy and Open Graph artwork when they stop being accurate.

Facts are sourced from the public repositories and their READMEs. The overview is dated 2026-12-26; release-specific details such as the plugin installer version should be refreshed as projects evolve. The MCP review deliberately highlights that the documented default “Power mode” allows model mutations and C# execution through `send_code`.

## Deployment

The site is designed for the organization root site at <https://bimcontour.github.io/>. `.github/workflows/pages.yml` tests, builds, and deploys `dist/` with GitHub Actions whenever `main` receives a push or the workflow is run manually. In the repository settings, **Pages → Build and deployment → Source** must be set to **GitHub Actions**. No custom domain or CNAME is required.

GitHub Pages must stay disabled in the retired standalone-site repositories. Their old project paths are owned by this portal's Pages artifact; publishing another site from those repositories would replace the shared template at those addresses.

`.github/workflows/ci.yml` runs the same tests and build on pull requests and pushes.

## License

[MIT](LICENSE) © 2026 BimContour
