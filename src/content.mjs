// Single source of truth for portal content. RU is the primary locale, EN is the full translation.
// A project without a separate repository (MCP) links to its sources inside Revit Template.
// `legacyAlias` keeps an old standalone project-site path on the same template without
// adding the alias to the canonical sitemap. Revit plugin records and their user guides live
// in `revit-plugins.mjs` and `revit-plugins/`, generated from the official plugin repository.

import { revitPlugins } from './revit-plugins.mjs';

const L = (ru, en) => ({ ru, en });
const REVIT_PLUGIN_COUNT = revitPlugins.length;

export const SITE_ORIGIN = 'https://bimcontour.github.io';
export const GITHUB_ORG = 'https://github.com/BimContour';
export const PORTAL_REPO = 'https://github.com/BimContour/bimcontour.github.io';
export const UPDATED = '2026-12-26';

export const groups = [
  {
    id: 'analytics',
    icon: 'chart',
    name: L('BIM-аналитика', 'BIM analytics'),
    short: L('Данные и отчёты', 'Data and reports'),
    lead: L(
      'Сквозной путь данных от модели Revit до локального отчёта: выгрузка, версии, расчёт объёмов и визуальная проверка.',
      'An end-to-end path from a Revit model to a local report: export, versioned storage, quantity calculation, and visual review.',
    ),
  },
  {
    id: 'revit',
    icon: 'layout',
    name: L('Revit-разработка', 'Revit development'),
    short: L('Плагины и платформа', 'Plugins and platform'),
    lead: L(
      'Готовые инструменты для модели, общая платформа для собственных модулей и MCP-доступ для ИИ-агентов.',
      'Ready-to-use model tools, a shared platform for custom modules, and MCP access for AI agents.',
    ),
  },
  {
    id: 'viewer',
    icon: 'cube',
    name: L('3D-просмотр', '3D viewing'),
    short: L('Геометрия модели', 'Model geometry'),
    lead: L(
      'Открытый просмотрщик BIM-геометрии в браузере, который работает самостоятельно и внутри BimContour BI.',
      'An open BIM geometry viewer for the browser that works standalone and inside BimContour BI.',
    ),
  },
];

export const projects = [
  {
    slug: 'bimcontour-bi',
    legacyAlias: 'bimcontour-bi',
    group: 'analytics',
    icon: 'chart',
    name: L('BimContour BI', 'BimContour BI'),
    tagline: L(
      'Локальная BIM-аналитика: отчёты, позиции и 3D-проверка рядом с моделью.',
      'Local BIM analytics: reports, quantity items, and 3D review next to the model.',
    ),
    summary: L(
      'Сервис загружает данные модели в локальный SQLite, считает объёмы по настраиваемым позициям и связывает строки отчёта с 3D-элементами.',
      'Loads model data into local SQLite, calculates quantities by configurable report items, and links report rows to 3D elements.',
    ),
    overview: [
      L(
        'BimContour BI — открытый сервис для локальной BIM-отчётности. Он принимает данные из BimContour Storage или Tangl Cloud, сохраняет версии моделей в SQLite и рассчитывает объёмы по позициям с понятными правилами и формулами.',
        'BimContour BI is an open-source service for local BIM reporting. It takes data from BimContour Storage or Tangl Cloud, keeps model versions in SQLite, and calculates quantities by report items using explicit rules and formulas.',
      ),
      L(
        'Публичная версия поставляется с синтетическим демо-набором: интерфейс, отчёты и 3D можно изучить без токенов и данных реальных проектов.',
        'The public release ships with a synthetic demo dataset, so the interface, reports, and 3D view can be explored without tokens or real project data.',
      ),
    ],
    highlights: [
      L(
        'Реестр независимых отчётов: модели, позиции, снимки данных, настройки и история версий.',
        'A registry of independent reports with their own models, items, data snapshots, settings, and version history.',
      ),
      L(
        'Многоуровневая матрица объёмов с фильтрами, статусами заполнения, ручными корректировками и детализацией до элементов.',
        'A multi-level quantity matrix with filters, completion statuses, manual adjustments, and drill-down to individual elements.',
      ),
      L(
        'Конструктор позиций: условия И / ИЛИ / НЕ по полям модели, формулы, предпросмотр и экспорт JSON / XLSX.',
        'A report-item builder with AND / OR / NOT conditions on model fields, formulas, previews, and JSON / XLSX export.',
      ),
      L(
        'Детальные листы: монолит, фасад, двери, помещения, сверка экспликации и ТЭП.',
        'Detail sheets for cast-in-place concrete, façades, doors, rooms, room matching, and technical and economic indicators.',
      ),
      L(
        'Двусторонняя связь таблиц и 3D: строка подсвечивает элементы, клик по геометрии открывает статью и свойства.',
        'Two-way table and 3D selection: a row highlights elements, while clicking geometry opens the matching item and properties.',
      ),
    ],
    chips: [L('Отчёты и позиции', 'Reports and items'), L('SQLite', 'SQLite'), L('3D-синхронизация', '3D sync')],
    stack: 'Node.js 24 · Fastify 5 · SQLite · Vue 3 · Vite 7 · Three.js',
    quickstart: {
      title: L('Локальный запуск', 'Run locally'),
      intro: L(
        'Нужны Git и Node.js 24. Команды — из README проекта.',
        'Requires Git and Node.js 24. Commands follow the project README.',
      ),
      code: [
        'git clone --recurse-submodules https://github.com/BimContour/bimcontour-bi.git',
        'cd bimcontour-bi',
        'node platform/build.mjs',
        'cd generated',
        'npm ci',
        'npm ci --prefix web',
        'npm run build',
        'npm start',
      ].join('\n'),
      note: L(
        'Приложение откроется на http://localhost:8790 с синтетическими демо-данными. Для живых моделей запустите Storage на порту 8788 и выгрузите модель через Exporter.',
        'Open http://localhost:8790 for the synthetic demo. For live models, start Storage on port 8788 and export a model with the Exporter.',
      ),
    },
    repo: 'https://github.com/BimContour/bimcontour-bi',
    repoLabel: 'BimContour/bimcontour-bi',
    related: ['revit-data-exporter', 'bimcontour-storage', 'bi-platform', 'bim-viewer'],
  },
  {
    slug: 'revit-data-exporter',
    group: 'analytics',
    icon: 'upload',
    name: L('BimContour Exporter', 'BimContour Exporter'),
    tagline: L(
      'Выгрузка данных и геометрии активной модели Revit в локальное хранилище.',
      'Exports active-view Revit data and geometry to local storage.',
    ),
    summary: L(
      'Открытый Revit add-in публикует видимые элементы, параметры, материалы, объёмы и геометрию в BimContour Storage.',
      'An open Revit add-in publishes visible elements, parameters, materials, quantities, and geometry to BimContour Storage.',
    ),
    overview: [
      L(
        'BimContour Exporter работает внутри Autodesk Revit и отправляет данные активного вида в BimContour Storage. Модель не изменяется: плагин читает видимые элементы, параметры экземпляров и типов, вложенные параметры, материалы, количественные показатели и габариты.',
        'BimContour Exporter runs inside Autodesk Revit and sends active-view data to BimContour Storage. It does not modify the model: the add-in reads visible elements, instance and type parameters, nested parameters, materials, quantities, and bounds.',
      ),
      L(
        'Геометрию можно передать для 3D-просмотра с учётом сечения, границ вида и уровня детализации. Чтение и загрузка идут асинхронно, а прогресс обновляется по мере обхода элементов.',
        'Geometry can be published for 3D review while respecting sections, crop bounds, and detail levels. Reading and upload run asynchronously, with progress reported as elements are processed.',
      ),
    ],
    highlights: [
      L(
        'Читает активный вид Revit: идентификаторы, имена, типы, категории, параметры экземпляра и типа.',
        'Reads the active Revit view: identifiers, names, types, categories, and instance and type parameters.',
      ),
      L(
        'Передаёт вложенные параметры-ссылки до четырёх уровней с защитой от циклов.',
        'Resolves nested referenced parameters up to four levels deep with cycle protection.',
      ),
      L(
        'Сохраняет исходные пути полей и приводит длины к миллиметрам, площади — к м², объёмы — к м³, углы — к градусам, массу — к килограммам.',
        'Preserves original field paths and normalises lengths to millimetres, areas to m², volumes to m³, angles to degrees, and mass to kilograms.',
      ),
      L(
        'Загружает строки чанками и геометрию для 3D; поддерживает отмену незавершённой выгрузки.',
        'Uploads rows in chunks plus optional geometry and supports cancelling an incomplete export.',
      ),
      L(
        'Настраивает адрес Storage, токен, размер пакета и выгрузку геометрии в локальном диалоге.',
        'Configures the Storage URL, token, batch size, and geometry export in a local dialog.',
      ),
    ],
    chips: [L('Revit add-in', 'Revit add-in'), L('REST-выгрузка', 'REST upload'), L('Геометрия', 'Geometry')],
    stack: 'Windows · .NET Framework 4.8 · Revit API · WPF-UI',
    quickstart: {
      title: L('Сборка из исходников', 'Build from source'),
      intro: L(
        'Нужны Windows и .NET SDK версии из global.json. Скрипт собирает add-in и Fluent-модуль.',
        'Requires Windows and the .NET SDK pinned in global.json. The script builds the add-in and its Fluent module.',
      ),
      code: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\build.ps1',
      note: L(
        'Результат появится в src\\BimContour.Export.Revit\\bin\\x64\\Release\\net48. Настройка подключения к Storage и установка в Revit описаны в README репозитория.',
        'The output is written to src\\BimContour.Export.Revit\\bin\\x64\\Release\\net48. Storage settings and Revit installation are covered in the repository README.',
      ),
    },
    repo: 'https://github.com/BimContour/bimcontour-exporter',
    repoLabel: 'BimContour/bimcontour-exporter',
    related: ['bimcontour-storage', 'bimcontour-bi', 'bim-viewer'],
  },
  {
    slug: 'bimcontour-storage',
    group: 'analytics',
    icon: 'database',
    name: L('BimContour Storage', 'BimContour Storage'),
    tagline: L(
      'Локальное версионируемое хранилище выгрузок Revit с REST API.',
      'Local versioned storage and a REST API for Revit exports.',
    ),
    summary: L(
      'Принимает данные от Exporter, хранит неизменяемые версии моделей в SQLite и отдаёт строки, параметры и геометрию для BI и Viewer.',
      'Accepts Exporter uploads, keeps immutable model versions in SQLite, and serves rows, parameters, and geometry to BI and Viewer.',
    ),
    overview: [
      L(
        'BimContour Storage — локальный сервер и хранилище результатов выгрузки из Revit. Он принимает строки элементов и геометрию чанками, публикует версию только после завершения выгрузки и дальше хранит её неизменяемой. Повторная выгрузка той же модели добавляет новую версию.',
        'BimContour Storage is a local server and data store for Revit exports. It accepts element rows and geometry in chunks, publishes a version only when the upload is complete, and keeps it immutable afterwards. Exporting the same model again adds a new version.',
      ),
      L(
        'Сервис работает независимо от Tangl Cloud и не отправляет телеметрию. По умолчанию он слушает только 127.0.0.1 на порту 8788, а данные хранит в SQLite и каталоге промежуточных загрузок на диске.',
        'The service runs independently of Tangl Cloud and sends no telemetry. By default it listens only on 127.0.0.1:8788 and keeps data in SQLite plus a local directory for staged uploads.',
      ),
    ],
    highlights: [
      L(
        'Протокол публикации: открыть выгрузку, загрузить чанки и геометрию, завершить публикацию или отменить её.',
        'A publication protocol: open an export, upload chunks and geometry, then complete or cancel it.',
      ),
      L(
        'Каталог опубликованных моделей и версий с количеством элементов, полей и геометрии.',
        'A catalogue of published models and versions with element, field, and geometry counts.',
      ),
      L(
        'Выборка строк по нужным полям, поиск элемента по ElNum или GUID и постраничная выдача геометрии.',
        'Reads selected row fields, looks up an element by ElNum or GUID, and pages through geometry.',
      ),
      L(
        'Сохраняет исходные ключи параметров, включая вложенные Pars.*, Boundings.* и Materials.*.',
        'Retains original parameter keys, including nested Pars.*, Boundings.*, and Materials.* paths.',
      ),
      L(
        'Опциональный токен загрузки, настраиваемый каталог данных и лимиты размеров запросов.',
        'Optional upload token, configurable data directory, and request-size limits.',
      ),
    ],
    chips: [L('Fastify 5', 'Fastify 5'), L('SQLite', 'SQLite'), L('REST API', 'REST API')],
    stack: 'Node.js 22+ · Fastify 5 · better-sqlite3 · node:test',
    quickstart: {
      title: L('Локальный запуск', 'Run locally'),
      intro: L('Нужен Node.js 22 или новее.', 'Requires Node.js 22 or newer.'),
      code: 'npm install\nnpm start',
      note: L(
        'Сервер доступен на http://127.0.0.1:8788: проверка — GET /api/health, сводка — GET /api/summary. Переменные окружения и полный справочник API — в репозитории.',
        'The server listens on http://127.0.0.1:8788: use GET /api/health for health and GET /api/summary for totals. Environment variables and the full API reference are in the repository.',
      ),
    },
    repo: 'https://github.com/BimContour/bimcontour-storage',
    repoLabel: 'BimContour/bimcontour-storage',
    related: ['revit-data-exporter', 'bimcontour-bi', 'bim-viewer'],
  },
  {
    slug: 'bi-platform',
    group: 'analytics',
    icon: 'layers',
    name: L('BI Platform', 'BI Platform'),
    tagline: L(
      'Общее серверное и Vue-ядро для продуктов BimContour BI.',
      'Shared server and Vue core for BimContour BI products.',
    ),
    summary: L(
      'Платформа для линейки BIM-аналитики: продукт добавляет адаптеры источников и собственный интерфейс, а сборка составляет из них единое приложение.',
      'The platform behind the BIM analytics line: each product adds data-source adapters and its own UI profile, and the build composes a single application.',
    ),
    overview: [
      L(
        'BI Platform содержит общую серверную логику и Vue-компоненты для продуктов BimContour BI. Продукт подключает её как Git-submodule platform, поставляет собственные адаптеры источников данных и UI-профиль, а платформа обеспечивает отчёты, позиции, семантические листы, просмотр моделей и сборку приложения.',
        'BI Platform contains the shared server logic and Vue components for BimContour BI products. A product pins it as the platform Git submodule and supplies its own data-source adapters and UI profile, while the platform provides reports, items, semantic sheets, model viewing, and application composition.',
      ),
      L(
        'Так BimContour BI остаётся компактным продуктом поверх общего ядра: обновления логики и интерфейса приходят из одного источника, а продукт сохраняет собственный источник данных, профиль и сценарии.',
        'This keeps BimContour BI a compact product over a shared core: logic and UI updates come from one source, while the product keeps its own data source, profile, and workflows.',
      ),
    ],
    highlights: [
      L(
        'Общая серверная часть для отчётов, позиций, снимков данных, формул и версий.',
        'Shared server code for reports, items, data snapshots, formulas, and versions.',
      ),
      L(
        'Переиспользуемые Vue-компоненты: матрицы, таблицы, заголовки листов, шапка приложения и темы.',
        'Reusable Vue components: matrices, tables, sheet headers, the application header, and themes.',
      ),
      L(
        'Семантические страницы и расчёты: планы, фасады, помещения, двери и ТЭП.',
        'Semantic pages and calculations for plans, façades, rooms, doors, and technical and economic indicators.',
      ),
      L(
        'Сборка node platform/build.mjs составляет готовое приложение из исходников платформы и продукта в generated/.',
        'The node platform/build.mjs step composes a runnable application from platform and product sources in generated/.',
      ),
      L(
        'Продукт фиксирует совместимую ревизию платформы через submodule.',
        'Each product pins a compatible platform revision through its submodule.',
      ),
    ],
    chips: [L('Общее ядро', 'Shared core'), L('Vue 3', 'Vue 3'), L('Сборка продуктов', 'Product composition')],
    stack: 'Node.js 24 · Fastify 5 · Vue 3 · Vite 7 · SQLite',
    quickstart: {
      title: L('Сборка продукта', 'Build a product'),
      intro: L(
        'Платформа не запускается отдельно: её использует продукт, например BimContour BI. После инициализации submodule platform выполните из корня продукта:',
        'The platform is not a standalone application: a product such as BimContour BI consumes it. With the platform submodule initialised, run this from the product root:',
      ),
      code: 'node platform/build.mjs',
      note: L(
        'Скрипт соберёт приложение в generated/. Дальнейшие команды — в README продукта.',
        'The script assembles the application in generated/. Follow the product README for the remaining commands.',
      ),
    },
    repo: 'https://github.com/BimContour/bimcontour-bi-platform',
    repoLabel: 'BimContour/bimcontour-bi-platform',
    related: ['bimcontour-bi', 'bim-viewer'],
  },
  {
    slug: 'bimcontour-revit-plugins',
    legacyAlias: 'bimcontour-site',
    catalogue: true,
    cardLabel: L('Каталог плагинов', 'Plugin catalogue'),
    group: 'revit',
    icon: 'grid',
    name: L('BimContour Revit Plugins', 'BimContour Revit Plugins'),
    tagline: L(
      'Производственные плагины для Autodesk Revit 2022–2027 в одном установщике.',
      'Production plugins for Autodesk Revit 2022–2027 in one installer.',
    ),
    summary: L(
      `Открытый набор из ${REVIT_PLUGIN_COUNT} плагинов для классификации, спецификаций, параметров, модели, проверки и витражей.`,
      `An open suite of ${REVIT_PLUGIN_COUNT} plugins for classification, schedules, parameters, modeling, validation, and curtain walls.`,
    ),
    overview: [
      L(
        'BimContour Revit Plugins — репозиторий производственных модулей и установщика для Autodesk Revit 2022–2027. Плагины работают на стеке Nice3point.Revit и собраны вокруг общей платформы: шаблон подключается как submodule template и даёт host, ленту, окна, hot reload и MCP.',
        'BimContour Revit Plugins is the repository of production modules and the installer for Autodesk Revit 2022–2027. The plugins use the Nice3point.Revit stack and share one platform: the template is included as the template submodule and provides the host, ribbon, windows, hot reload, and MCP.',
      ),
      L(
        `В набор входят ${REVIT_PLUGIN_COUNT} плагинов — от назначения кодов классификатора с помощью ИИ и спецификаций до расчёта ТЭП, поиска дублей, пожарных отсечек, работы с витражами и умных марок. В каталоге у каждого плагина есть описание и полная инструкция. Исходный код открыт под MIT; в плагинах нет проверок лицензий, ключей активации или обращений к лицензионному сервису.`,
        `The suite includes ${REVIT_PLUGIN_COUNT} plugins, from AI-assisted classifier codes and schedules to technical indicators, duplicate detection, fire cutoffs, curtain-wall tools, and smart tags. Every catalogue entry has a description and a complete user guide. The source is MIT-licensed, and the plugins contain no licence checks, activation keys, or licensing-service calls.`,
      ),
    ],
    highlights: [
      L(
        'Семантическая модель: назначение кодов классификатора с помощью ИИ, спецификации по кодам и категориям, валидация заполнения параметров.',
        'Semantic model: AI-assisted classifier codes, code and category schedules, and parameter-filling validation.',
      ),
      L(
        'Параметры: назначение по фильтрам, заполнение параметра этажа, менеджер параметров, тип помещения, секции и элементы без геометрии.',
        'Parameters: filter-based assignments, level parameters, parameter transfer, room types, sections, and elements without geometry.',
      ),
      L(
        'Модель и проверка: поиск дублей, ТЭП, сравнение моделей, поиск по Id в связях, площади, объёмы и сечения элементов.',
        'Model and validation: duplicate detection, technical indicators, model comparison, linked-element lookup, and element areas, volumes, and sections.',
      ),
      L(
        'Витражи и моделирование: округление длины витража, импост в панель, замена нижнего ряда панелей стенами, переворот ограждений, элементы по граням, умные контуры и умные марки.',
        'Curtain walls and modeling: length rounding, mullion-to-panel merge, bottom-row panels to walls, railing flip, elements by faces, smart contours, and smart marks.',
      ),
      L(
        'Сопровождение модели: библиотека шаблонов и создание пожарных отсечек. Один установщик BimContour.Revit.Setup для всех поддерживаемых версий Revit; в GitHub Releases опубликован релиз v1.0.3.',
        'Model care: a template library and fire-cutoff generation. One BimContour.Revit.Setup installer for every supported Revit version; v1.0.3 is published in GitHub Releases.',
      ),
    ],
    chips: [L(`${REVIT_PLUGIN_COUNT} плагинов`, `${REVIT_PLUGIN_COUNT} plugins`), L('Revit 2022–2027', 'Revit 2022–2027'), L('Один установщик', 'One installer')],
    stack: 'C# · .NET · Nice3point.Revit · WPF-UI · .NET SDK 10',
    quickstart: {
      title: L('Установка', 'Install'),
      intro: L(
        'Плагины ставятся одним установщиком из GitHub Releases.',
        'The plugins are installed with one installer from GitHub Releases.',
      ),
      steps: [
        L(
          'Скачайте последний установщик BimContour.Revit.Setup со страницы GitHub Releases.',
          'Download the latest BimContour.Revit.Setup installer from GitHub Releases.',
        ),
        L(
          'Запустите установщик: аддон ставится в %APPDATA%\\Autodesk\\Revit\\Addins\\<год> для каждой поддерживаемой версии. Плагины появятся на вкладке BimContour.',
          'Run the installer: it deploys to %APPDATA%\\Autodesk\\Revit\\Addins\\<year> for every supported version. Plugins appear on the BimContour ribbon tab.',
        ),
      ],
    },
    official: [
      {
        label: L('Релизы и установщик', 'Releases and installer'),
        url: 'https://github.com/BimContour/bimcontour-revit-plugins/releases/latest',
      },
    ],
    repo: 'https://github.com/BimContour/bimcontour-revit-plugins',
    repoLabel: 'BimContour/bimcontour-revit-plugins',
    related: ['bimcontour-revit-template', 'mcp'],
  },
  {
    slug: 'bimcontour-revit-template',
    group: 'revit',
    icon: 'layout',
    name: L('BimContour Revit Template', 'BimContour Revit Template'),
    tagline: L(
      'Стартовая платформа для собственных плагинов Autodesk Revit 2022–2027.',
      'A starter platform for custom Autodesk Revit 2022–2027 plugins.',
    ),
    summary: L(
      'Host, ribbon, окна, Debug hot reload, Sample-модуль и встроенный MCP-мост — общая основа производственных плагинов.',
      'Host, ribbon, windows, Debug hot reload, a sample module, and the built-in MCP bridge — the shared foundation of the production plugins.',
    ),
    overview: [
      L(
        'BimContour Revit Template — стартовый репозиторий для разработки аддонов Revit 2022–2027. Host загружает модули, реализующие IBimContourPlugin, и предоставляет общую инфраструктуру: ленту, окна, настройки ленты, UI-комплект и горячую перезагрузку Debug-модулей.',
        'BimContour Revit Template is a starter repository for Revit 2022–2027 add-in development. Its host loads modules implementing IBimContourPlugin and provides shared infrastructure: the ribbon, windows, ribbon settings, a UI toolkit, and hot reload for Debug modules.',
      ),
      L(
        'В состав входят Sample-модуль для быстрого старта и MCP-мост со stdio-сервером. Производственный репозиторий плагинов фиксирует шаблон как submodule template, поэтому приложение и модули собираются вместе с одной версией контрактов.',
        'A Sample module for a quick start and the MCP bridge with its stdio server are included. The production plugins repository pins the template as the template submodule, so the host and modules build together against one contract revision.',
      ),
    ],
    highlights: [
      L(
        'Host и контракты IBimContourPlugin: единственный .addin-манифест и подключаемые модули.',
        'Host and IBimContourPlugin contracts: a single .addin manifest with pluggable modules.',
      ),
      L(
        'Общий UI-комплект: Fluent-тема, модель окон PluginWindow, заголовок с инструкцией, таблицы и сохранение геометрии.',
        'Shared UI toolkit: a Fluent theme, the PluginWindow base, the header with instructions, tables, and geometry persistence.',
      ),
      L(
        'Ribbon settings: скрытие кнопок, форматы, пользовательские группы и порядок панелей без перезапуска Revit.',
        'Ribbon settings: hide buttons, change formats, create groups, and reorder panels without restarting Revit.',
      ),
      L(
        'Debug hot reload: повторное развёртывание модуля и перезагрузка с ленты; изменения стабильного host требуют перезапуска Revit.',
        'Debug hot reload: redeploy a module and reopen it from the ribbon; changes to the stable host require a Revit restart.',
      ),
      L(
        'Сборка версий Revit через Makefile и параметр REVIT, Core-тесты без запуска Revit и встроенный MCP.',
        'Multi-version builds through the Makefile and REVIT parameter, Core tests without Revit, and built-in MCP.',
      ),
    ],
    chips: [L('Host', 'Host'), L('Hot reload', 'Hot reload'), L('UI и Ribbon', 'UI and ribbon')],
    stack: 'C# · .NET SDK 10 · Revit 2022–2027 · GNU Make · Windows',
    quickstart: {
      title: L('Сборка и запуск', 'Build and run'),
      intro: L(
        'Нужны Windows, .NET SDK 10 и GNU Make. Пример для Revit 2024:',
        'Requires Windows, .NET SDK 10, and GNU Make. Example for Revit 2024:',
      ),
      code: 'make build REVIT=24\nmake test\nmake deploy REVIT=24',
      note: L(
        'build компилирует без установки, deploy публикует версионированную Debug-сборку в Addins. После запуска Revit модуль перезагружается с ленты после каждого деплоя; изменения стабильного host или runtime hot reload требуют перезапуска Revit.',
        'build compiles without installing; deploy publishes a versioned Debug build into Addins. Start Revit once to load the host, then reopen the module from the ribbon after each deployment; changes to the stable host or hot-reload runtime require a Revit restart.',
      ),
    },
    repo: 'https://github.com/BimContour/bimcontour-revit-template',
    repoLabel: 'BimContour/bimcontour-revit-template',
    related: ['bimcontour-revit-plugins', 'mcp'],
  },
  {
    slug: 'mcp',
    group: 'revit',
    icon: 'sparkles',
    name: L('BimContour MCP', 'BimContour MCP'),
    tagline: L(
      'MCP-мост между ИИ-клиентом и активной моделью Autodesk Revit.',
      'An MCP bridge between an AI client and the active Autodesk Revit model.',
    ),
    summary: L(
      'Локальный TCP-мост внутри Revit и stdio-сервер для Claude Desktop, Claude Code, Cline и других MCP-клиентов: чтение модели, команды и навыки плагинов.',
      'A local TCP bridge inside Revit plus a stdio server for Claude Desktop, Claude Code, Cline, and other MCP clients: model reading, commands, and plugin skills.',
    ),
    overview: [
      L(
        'BimContour MCP превращает Revit в инструмент ИИ-агента. Внутри Revit работает плагин BimContour.Revit.Mcp с локальным TCP-мостом на 127.0.0.1, а отдельный stdio-сервер BimContour.Revit.Mcp.Server подключает его к MCP-клиенту. Мост сам публикует данные сессии, поэтому клиенту не нужно вручную угадывать порт.',
        'BimContour MCP turns Revit into a tool for an AI agent. The BimContour.Revit.Mcp plugin runs a local TCP bridge on 127.0.0.1 inside Revit, while the separate BimContour.Revit.Mcp.Server stdio executable connects it to an MCP client. The bridge publishes session discovery data, so the client does not need a hard-coded port.',
      ),
      L(
        'Агент может читать активный вид, выделение, открытые документы, семейства, материалы, помещения и статистику модели, создавать и изменять элементы, вызывать навыки плагинов и 101 инструмент командного ядра revit_*. Доступ регулируется профилями и разрешениями, а изменяющие команды ядра поддерживают dry-run, подтверждение и проверку после записи.',
        'The agent can read the active view, selection, open documents, family types, materials, rooms, and model statistics; create and modify elements; call plugin skills; and use the 101 revit_* tools of the command core. Access is governed by profiles and per-tool permissions, and mutating core commands support dry runs, approval tokens, and post-write verification.',
      ),
    ],
    highlights: [
      L(
        'Локальный TCP-мост только на loopback и stdio-сервер для Claude Desktop, Claude Code, Cline или любого MCP-клиента.',
        'A loopback-only TCP bridge and a stdio server for Claude Desktop, Claude Code, Cline, or any MCP client.',
      ),
      L(
        'Чтение и изменение модели, работа с видами, листами, спецификациями, семействами, помещениями и экспортом.',
        'Read and modify the model; work with views, sheets, schedules, families, rooms, and exports.',
      ),
      L(
        'Навыки плагинов BimContour: отсечки, ТЭП, элементы по граням, параметры и заполнение этажа — с отдельными разрешениями.',
        'BimContour plugin skills such as cutoffs, technical indicators, walls by face, parameters, and level fill — each separately permissioned.',
      ),
      L(
        'Командное ядро: 101 инструмент revit_* для модели, документации и редактирования; dry-run, approvalToken и verify для записи.',
        'A command core of 101 revit_* tools for the model, documentation, and editing, with dryRun, approvalToken, and verification for writes.',
      ),
      L(
        'Профили доступа: Аудит, Координация, Документация, Редактирование, Режим силы и настраиваемый набор.',
        'Access profiles: Audit, Coordination, Documentation, Editing, Power mode, and a custom set.',
      ),
    ],
    chips: [L('Model Context Protocol', 'Model Context Protocol'), L('ИИ-агенты', 'AI agents'), L('127.0.0.1', '127.0.0.1')],
    stack: 'C# · .NET · Model Context Protocol · stdio · local TCP',
    quickstart: {
      title: L('Подключение MCP-клиента', 'Connect an MCP client'),
      intro: L(
        'Установщик BimContour кладёт stdio-сервер в %APPDATA%\\Autodesk\\Revit\\Addins\\BimContour.Revit.Mcp.Server\\BimContour.Revit.Mcp.Server.exe. Пример для Claude Desktop:',
        'The BimContour installer places the stdio server at %APPDATA%\\Autodesk\\Revit\\Addins\\BimContour.Revit.Mcp.Server\\BimContour.Revit.Mcp.Server.exe. Example for Claude Desktop:',
      ),
      code: [
        '{',
        '  "mcpServers": {',
        '    "bimcontour-revit": {',
        '      "command": "C:\\\\Users\\\\<user>\\\\AppData\\\\Roaming\\\\Autodesk\\\\Revit\\\\Addins\\\\BimContour.Revit.Mcp.Server\\\\BimContour.Revit.Mcp.Server.exe"',
        '    }',
        '  }',
        '}',
      ].join('\n'),
      note: L(
        'Безопасность: вкладка «Команды» задаёт, что разрешено агенту. Документированный профиль по умолчанию «Режим силы» разрешает изменять модель и выполнять C#-код через send_code. Для первого подключения выберите «Аудит» или отключите изменяющие команды.',
        'Safety: the Commands tab controls what the agent may do. The documented default, Power mode, allows model changes and C# execution through send_code. For a first connection, choose Audit or disable mutating commands.',
      ),
    },
    official: [
      {
        label: L('Документация MCP в репозитории (RU)', 'MCP documentation in the repository (RU)'),
        url: 'https://github.com/BimContour/bimcontour-revit-template/tree/main/src/BimContour.Revit.Mcp/docs-for-user',
      },
    ],
    repo: 'https://github.com/BimContour/bimcontour-revit-template',
    repoLabel: 'BimContour/bimcontour-revit-template',
    location: L(
      'Исходники: src/BimContour.Revit.Mcp, .Mcp.Core и .Mcp.Server',
      'Sources: src/BimContour.Revit.Mcp, .Mcp.Core, and .Mcp.Server',
    ),
    related: ['bimcontour-revit-template', 'bimcontour-revit-plugins'],
  },
  {
    slug: 'bim-viewer',
    group: 'viewer',
    icon: 'cube',
    name: L('BimContour Viewer 3D', 'BimContour Viewer 3D'),
    tagline: L(
      'Открытый 3D-просмотр геометрии BIM-модели в браузере.',
      'Open 3D viewing of BIM model geometry in the browser.',
    ),
    summary: L(
      'Vue 3 и Three.js компонент читает версии и геометрию из BimContour Storage, выделяет элементы и синхронизируется с таблицами BI.',
      'A Vue 3 and Three.js component that reads versions and geometry from BimContour Storage, selects elements, and synchronises with BI tables.',
    ),
    overview: [
      L(
        'BimContour Viewer — открытый просмотрщик BIM-геометрии для данных BimContour Storage. Он работает как самостоятельное демо и одновременно поставляется как Vue-компонент, который встраивается в BimContour BI для источника BimContour.',
        'BimContour Viewer is an open BIM geometry viewer for BimContour Storage data. It runs as a standalone demo and ships as a Vue component embedded in BimContour BI for the BimContour data source.',
      ),
      L(
        'Загрузчик читает геометрию постранично и поддерживает треугольные меши (positions / indices) и ограничивающие боксы (bounds) в метрах. Сцена использует оси Revit с Z вверх, орбитальное вращение, панорамирование, масштабирование и выбор элементов.',
        'The loader pages through geometry and supports triangle meshes (positions / indices) and bounding boxes (bounds) in metres. The scene follows Revit axes with Z up and provides orbit, pan, zoom, and element picking.',
      ),
    ],
    highlights: [
      L(
        'Треугольные меши и bounding boxes в метрах; цвета по категориям и инстансинг однотипных боксов.',
        'Triangle meshes and bounding boxes in metres; colours by category and instancing for matching boxes.',
      ),
      L(
        'Орбита, панорамирование, зум и выбор кликом; Ctrl или Shift добавляют или снимают элементы.',
        'Orbit, pan, zoom, and click selection; Ctrl or Shift adds or removes elements.',
      ),
      L(
        'Подсветка выбранного и синхронизация с таблицами BI по ElNum и modelVersionId в обе стороны.',
        'Selection highlighting and two-way synchronisation with BI tables by ElNum and modelVersionId.',
      ),
      L(
        'Несколько версий модели в одной сцене, полная пагинация геометрии и индикатор загрузки.',
        'Multiple model versions in one scene, complete geometry pagination, and load progress.',
      ),
      L(
        'Публичный API компонента: props items и selection, события select и ready, методы fit() и focusSelection().',
        'A component API with items and selection props, select and ready events, and fit() and focusSelection() methods.',
      ),
    ],
    chips: [L('Vue 3', 'Vue 3'), L('Three.js', 'Three.js'), L('Выбор элементов', 'Element picking')],
    stack: 'Vue 3 · Three.js 0.182 · Vite 7 · Node.js 22+',
    quickstart: {
      title: L('Демо локально', 'Run the demo'),
      intro: L(
        'Запустите BimContour Storage на порту 8788, затем установите зависимости Viewer.',
        'Start BimContour Storage on port 8788, then install the viewer dependencies.',
      ),
      code: 'npm install\nnpm run dev',
      note: L(
        'Демо откроется на http://127.0.0.1:8789. Укажите адрес Storage в верхней панели и выберите опубликованную модель и версию.',
        'Open http://127.0.0.1:8789, enter the Storage address in the top bar, and choose a published model and version.',
      ),
    },
    repo: 'https://github.com/BimContour/bimcontour-viewer',
    repoLabel: 'BimContour/bimcontour-viewer',
    related: ['bimcontour-storage', 'bimcontour-bi'],
  },
];

export const ui = {
  ru: {
    htmlLang: 'ru',
    localeLabel: 'Русский',
    switchLabel: 'EN',
    switchTitle: 'Switch to English',
    switchAria: 'Переключить на английский язык',
    skip: 'Перейти к содержанию',
    brandSub: 'портал проектов',
    nav: { projects: 'Проекты', architecture: 'Как всё связано', start: 'С чего начать' },
    navAria: 'Основная навигация',
    github: 'GitHub',
    githubOrgAria: 'BimContour на GitHub',
    metaHomeTitle: 'BimContour — проекты открытой BIM-экосистемы',
    metaHomeDesc:
      'Обзор проектов BimContour: плагины для Autodesk Revit, BimContour BI, Exporter, Storage, Viewer 3D, Revit Template и MCP. Исходный код и веб-обзоры каждого проекта.',
    hero: {
      eyebrow: 'BimContour · обзор проектов организации',
      titleLine1: 'От модели Revit',
      titleLine2: 'до отчёта и 3D',
      lead:
        'BimContour собирает открытые инструменты в сквозной BIM-контур: плагины для Revit, выгрузку и хранение данных, локальную аналитику, 3D-просмотр и MCP-доступ для ИИ-агентов. Здесь — все проекты организации, их связи, исходный код и веб-обзоры.',
      primary: 'Смотреть проекты',
      secondary: 'Как всё связано',
      stats: [
        { value: '8', label: 'проектов организации' },
        { value: String(REVIT_PLUGIN_COUNT), label: 'плагинов в каталоге' },
        { value: '101', label: 'инструмент ядра MCP' },
        { value: 'MIT', label: 'открытый код каждого проекта' },
      ],
      orbitBrand: 'BimContour',
      orbitCaption: '8 проектов · один контур',
      orbitTop: { name: 'Revit Plugins', meta: `${REVIT_PLUGIN_COUNT} плагинов` },
      orbitRight: { name: 'BimContour BI', meta: 'отчёты и позиции' },
      orbitBottom: { name: 'Viewer 3D', meta: 'геометрия модели' },
      orbitLeft: { name: 'Revit MCP', meta: 'ИИ-агент в Revit' },
    },
    projects: {
      kicker: 'Каталог проектов',
      title: 'Восемь проектов одной открытой экосистемы',
      lead:
        'Каждый проект решает свою задачу и открыт для изучения. У каждого есть подробный веб-обзор на этом портале и ссылка на исходный код в GitHub.',
    },
    overview: 'Веб-обзор',
    source: 'Исходный код',
    projectFallback: 'Проект BimContour',
    architecture: {
      kicker: 'Карта экосистемы',
      title: 'Как проекты работают вместе',
      lead:
        'Два независимых контура сходятся в одной точке — модели Revit. Один превращает её данные в отчёты и 3D, второй помогает разрабатывать собственные инструменты.',
      dataLabel: 'Контур данных',
      dataTitle: 'От модели Revit до отчёта и 3D',
      dataNote:
        'Exporter читает активный вид и публикует данные в Storage. BI берёт оттуда версии и параметры, а Viewer — геометрию; внутри BI просмотрщик встроен и связан с таблицами. Tangl Cloud может быть альтернативным источником данных для BI.',
      flowRevit: { title: 'Revit', meta: 'Исходная модель' },
      flowExporter: { title: 'Exporter', meta: 'Данные и геометрия' },
      flowStorage: { title: 'Storage', meta: 'Версии · SQLite · REST' },
      flowBi: { title: 'BI', meta: 'Отчёты и позиции' },
      flowViewer: { title: 'Viewer 3D', meta: 'Геометрия модели' },
      extraLabel: 'Дополнительно',
      extraText: 'Tangl Cloud → BI: альтернативный источник. Viewer встроен в BI и работает отдельно.',
      cards: [
        {
          label: 'Revit-платформа',
          title: 'Одна основа для плагинов и MCP',
          text:
            'Revit Template поставляет host, ленту, окна, hot reload и MCP. BimContour Revit Plugins подключает шаблон как submodule и добавляет производственные модули с установщиком.',
          links: [
            { slug: 'bimcontour-revit-template', label: 'Revit Template' },
            { slug: 'mcp', label: 'MCP' },
            { slug: 'bimcontour-revit-plugins', label: 'Revit Plugins' },
          ],
        },
        {
          label: 'BI-платформа',
          title: 'Общее ядро для BIM-аналитики',
          text:
            'BI Platform даёт общую серверную логику, Vue-компоненты и сборку продуктов. BimContour BI добавляет адаптеры источников, свой UI-профиль и сценарии работы с отчётами.',
          links: [
            { slug: 'bi-platform', label: 'BI Platform' },
            { slug: 'bimcontour-bi', label: 'BimContour BI' },
          ],
        },
      ],
    },
    start: {
      kicker: 'Практические входы',
      title: 'С чего начать',
      lead: 'Три сценария — в зависимости от задачи.',
      cards: [
        {
          icon: 'download',
          title: 'Нужны готовые плагины для Revit',
          text:
            `${REVIT_PLUGIN_COUNT} плагинов для классификации, параметров, модели, витражей и проверки. У каждого — описание и полная инструкция; установщик один.`,
          actions: [
            { label: 'Каталог плагинов', href: '/projects/bimcontour-revit-plugins/#catalogue', style: 'primary' },
            { label: 'Быстрый старт', href: '/projects/bimcontour-revit-plugins/#quickstart', style: 'link' },
          ],
        },
        {
          icon: 'chart',
          title: 'Нужна локальная BIM-аналитика',
          text:
            'Разверните связку Exporter → Storage → BI: выгрузка из Revit, версионируемое хранилище, отчёты и 3D на своей машине.',
          actions: [
            { label: 'Обзор BimContour BI', href: '/projects/bimcontour-bi/', style: 'primary' },
            { label: 'Быстрый старт', href: '/projects/bimcontour-bi/#quickstart', style: 'link' },
          ],
        },
        {
          icon: 'layout',
          title: 'Хотите собрать свой инструмент',
          text:
            'Возьмите Revit Template за основу модулей или BI Platform для нового продукта аналитики. MCP подключает ИИ-клиент к активной модели.',
          actions: [
            { label: 'Обзор Revit Template', href: '/projects/bimcontour-revit-template/', style: 'primary' },
            { label: 'Обзор MCP', href: '/projects/mcp/', style: 'link' },
          ],
        },
      ],
    },
    footer: {
      about: 'Открытые инструменты для Autodesk Revit, локальной BIM-аналитики и 3D-просмотра моделей.',
      projects: 'Проекты',
      organization: 'Организация',
      orgProfile: 'Профиль на GitHub',
      releases: 'Релизы плагинов',
      portalSource: 'Исходный код портала',
      rights: '© 2026 BimContour',
      licence: 'Исходный код проектов распространяется под лицензией MIT.',
      backTop: 'Наверх ↑',
    },
    detail: {
      home: 'Главная',
      projects: 'Проекты',
      kicker: 'Веб-обзор проекта',
      githubPrimary: 'Исходный код на GitHub',
      back: 'Все проекты',
      aboutKicker: 'Обзор',
      aboutTitle: 'Что это и зачем',
      featuresKicker: 'Возможности',
      featuresTitle: 'Что умеет проект',
      quickKicker: 'Как попробовать',
      relationsKicker: 'Связи',
      relationsTitle: 'Место в экосистеме',
      relationsLead: 'Проекты, с которыми этот инструмент образует общий контур.',
      factsTitle: 'Карточка проекта',
      factStatus: 'Статус',
      factCategory: 'Направление',
      factStack: 'Стек',
      factRepo: 'Репозиторий',
      factSite: 'Официальные материалы',
      statusValue: 'Открытый код · MIT',
      mcpRepoNote: 'MCP входит в состав Revit Template',
      mcpLocation: 'Расположение',
      viewProject: 'Открыть обзор',
    },
    catalogue: {
      navLabel: 'Каталог плагинов',
      kicker: 'Каталог плагинов',
      title: 'Плагины BimContour для Revit',
      lead: '{count} плагинов для классификации, параметров, модели и проверки. Выберите инструмент по задаче: у каждого есть описание и полная инструкция на отдельной странице.',
      searchLabel: 'Поиск по каталогу плагинов',
      searchPlaceholder: 'Название или задача',
      filtersLabel: 'Фильтр по группам плагинов',
      all: 'Все',
      showing: 'Показано {shown} из {total} плагинов',
      empty: 'Ничего не найдено. Измените запрос или выберите другую группу.',
      open: 'Описание и инструкция',
      pluginKicker: 'Плагин',
      readGuide: 'Читать инструкцию',
      aboutKicker: 'Описание',
      aboutTitle: 'Что делает плагин',
      painTitle: 'Какую боль решает',
      whyTitle: 'Зачем он нужен',
      instructionKicker: 'Руководство пользователя',
      instructionTitle: 'Инструкция',
      tabsLabel: 'Разделы страницы плагина',
      tabDescription: 'Описание',
      tabGuide: 'Руководство пользователя',
      tabFeedback: 'Оставить обратную связь',
      tabVideos: 'Видеоматериалы',
      feedback: {
        kicker: 'Обратная связь',
        title: 'Расскажите о проблеме или идее',
        lead: 'Ошибки, вопросы и предложения по плагину принимаются в официальном репозитории BimContour Revit Plugins. Выберите подходящую форму — название плагина уже будет указано в заголовке.',
        bugTitle: 'Сообщить об ошибке',
        bugText: 'Опишите, что пошло не так, шаги воспроизведения и версию Revit.',
        questionTitle: 'Задать вопрос',
        questionText: 'Спросите о работе плагина, настройке или сценарии использования.',
        ideaTitle: 'Предложить улучшение',
        ideaText: 'Опишите задачу и то, как плагин мог бы помочь её решить.',
        note: 'Формы ведёт официальный репозиторий: заполняйте их на английском. Перед отправкой удалите из описаний, логов и скриншотов данные проекта, заказчика, секреты и персональные данные.',
      },
      videos: {
        kicker: 'Видеоматериалы',
        title: 'Видео о плагине',
        lead: 'Официальные видеоинструкции и демонстрации работы плагина публикуются здесь.',
        emptyTitle: 'Видео пока не опубликованы',
        emptyText: 'Для этого плагина ещё нет официальных видеоматериалов. Полная текстовая инструкция уже доступна на вкладке «Руководство пользователя».',
        suggestAction: 'Предложить видео',
      },
      screenshots: {
        kicker: 'Интерфейс плагина',
        title: 'Скриншоты интерфейса',
        openFull: 'Открыть в полном размере',
        note: 'Скриншоты сняты в Revit 2024 на демонстрационной модели. Вид окна зависит от версии плагина и настроек документа.',
        emptyTitle: 'Скриншоты пока не опубликованы',
        emptyText: 'Для этого плагина официальные снимки интерфейса ещё готовятся. Полная текстовая инструкция с пошаговыми действиями доступна ниже.',
      },
      instructionLead: 'Полная инструкция по плагину. Разделов: {count}. Это официальная справка, которая также открывается в окне плагина.',
      contents: 'Содержание',
      installationKicker: 'Установка',
      installAction: 'Скачать установщик',
      factsTitle: 'Карточка плагина',
      factGroup: 'Группа на ленте',
      factModule: 'Модуль',
      factGuides: 'Инструкция',
      factGuidesValue: 'Разделов: {count}',
      factSource: 'Исходный код',
      factSourceLink: 'Модуль в GitHub',
      otherKicker: 'Другие плагины',
      otherTitle: 'Плагины этой же группы',
      backToCatalogue: 'Все плагины',
      languageNote: '',
    },
    notFound: {
      title: 'Страница не найдена',
      text: 'Такого адреса нет на портале BimContour. Возможно, проект переименован или ссылка устарела.',
      action: 'Вернуться к обзору проектов',
    },
  },
  en: {
    htmlLang: 'en',
    localeLabel: 'English',
    switchLabel: 'RU',
    switchTitle: 'Переключить на русский язык',
    switchAria: 'Switch to Russian',
    skip: 'Skip to content',
    brandSub: 'project portal',
    nav: { projects: 'Projects', architecture: 'How it fits together', start: 'Get started' },
    navAria: 'Main navigation',
    github: 'GitHub',
    githubOrgAria: 'BimContour on GitHub',
    metaHomeTitle: 'BimContour — projects of an open BIM ecosystem',
    metaHomeDesc:
      'An overview of BimContour projects: Autodesk Revit plugins, BimContour BI, Exporter, Storage, Viewer 3D, Revit Template, and MCP. Source code and web reviews for each project.',
    hero: {
      eyebrow: 'BimContour · organization project overview',
      titleLine1: 'From a Revit model',
      titleLine2: 'to reports and 3D',
      lead:
        'BimContour builds an open, end-to-end BIM workflow: Revit plugins, model export and storage, local analytics, 3D review, and MCP access for AI agents. Explore every project in the organization, how they connect, where to find the source, and each project’s web review.',
      primary: 'Explore projects',
      secondary: 'How it fits together',
      stats: [
        { value: '8', label: 'organization projects' },
        { value: String(REVIT_PLUGIN_COUNT), label: 'plugins in the catalogue' },
        { value: '101', label: 'tools in the MCP command core' },
        { value: 'MIT', label: 'open-source licence across projects' },
      ],
      orbitBrand: 'BimContour',
      orbitCaption: '8 projects · one contour',
      orbitTop: { name: 'Revit Plugins', meta: `${REVIT_PLUGIN_COUNT} plugins` },
      orbitRight: { name: 'BimContour BI', meta: 'reports and items' },
      orbitBottom: { name: 'Viewer 3D', meta: 'model geometry' },
      orbitLeft: { name: 'Revit MCP', meta: 'AI agent in Revit' },
    },
    projects: {
      kicker: 'Project catalogue',
      title: 'Eight projects, one open ecosystem',
      lead:
        'Every project solves a distinct problem and is open to explore. Each has a detailed web review on this portal and a link to its source code on GitHub.',
    },
    overview: 'Web review',
    source: 'Source code',
    projectFallback: 'BimContour project',
    architecture: {
      kicker: 'Ecosystem map',
      title: 'How the projects work together',
      lead:
        'Two independent contours meet at the Revit model. One turns its data into reports and 3D; the other helps you build your own tools.',
      dataLabel: 'Data contour',
      dataTitle: 'From a Revit model to reports and 3D',
      dataNote:
        'Exporter reads the active view and publishes data to Storage. BI takes versions and parameters from there, while Viewer takes geometry; inside BI the viewer is embedded and linked to tables. Tangl Cloud can serve as an alternative data source for BI.',
      flowRevit: { title: 'Revit', meta: 'Source model' },
      flowExporter: { title: 'Exporter', meta: 'Data and geometry' },
      flowStorage: { title: 'Storage', meta: 'Versions · SQLite · REST' },
      flowBi: { title: 'BI', meta: 'Reports and items' },
      flowViewer: { title: 'Viewer 3D', meta: 'Model geometry' },
      extraLabel: 'Also',
      extraText: 'Tangl Cloud → BI is an alternative data source. Viewer is embedded in BI and also runs standalone.',
      cards: [
        {
          label: 'Revit platform',
          title: 'One foundation for plugins and MCP',
          text:
            'Revit Template provides the host, ribbon, windows, hot reload, and MCP. BimContour Revit Plugins consumes it as the template submodule and adds production modules and the installer.',
          links: [
            { slug: 'bimcontour-revit-template', label: 'Revit Template' },
            { slug: 'mcp', label: 'MCP' },
            { slug: 'bimcontour-revit-plugins', label: 'Revit Plugins' },
          ],
        },
        {
          label: 'BI platform',
          title: 'A shared core for BIM analytics',
          text:
            'BI Platform supplies the shared server logic, Vue components, and product composition. BimContour BI adds data-source adapters, its own UI profile, and reporting workflows.',
          links: [
            { slug: 'bi-platform', label: 'BI Platform' },
            { slug: 'bimcontour-bi', label: 'BimContour BI' },
          ],
        },
      ],
    },
    start: {
      kicker: 'Practical entry points',
      title: 'Get started',
      lead: 'Three paths, depending on what you need.',
      cards: [
        {
          icon: 'download',
          title: 'I need ready-made Revit plugins',
          text:
            `${REVIT_PLUGIN_COUNT} plugins for classification, parameters, modeling, curtain walls, and validation. Each has a description and a complete user guide; one installer.`,
          actions: [
            { label: 'Plugin catalogue', href: '/projects/bimcontour-revit-plugins/#catalogue', style: 'primary' },
            { label: 'Quick start', href: '/projects/bimcontour-revit-plugins/#quickstart', style: 'link' },
          ],
        },
        {
          icon: 'chart',
          title: 'I need local BIM analytics',
          text:
            'Set up Exporter → Storage → BI: export from Revit, versioned local storage, reports, and 3D on your own machine.',
          actions: [
            { label: 'BimContour BI overview', href: '/projects/bimcontour-bi/', style: 'primary' },
            { label: 'Quick start', href: '/projects/bimcontour-bi/#quickstart', style: 'link' },
          ],
        },
        {
          icon: 'layout',
          title: 'I want to build my own tool',
          text:
            'Start modules from Revit Template or build a new analytics product on BI Platform. MCP connects an AI client to the active model.',
          actions: [
            { label: 'Revit Template overview', href: '/projects/bimcontour-revit-template/', style: 'primary' },
            { label: 'MCP overview', href: '/projects/mcp/', style: 'link' },
          ],
        },
      ],
    },
    footer: {
      about: 'Open tools for Autodesk Revit, local BIM analytics, and 3D model review.',
      projects: 'Projects',
      organization: 'Organization',
      orgProfile: 'GitHub profile',
      releases: 'Plugin releases',
      portalSource: 'Portal source code',
      rights: '© 2026 BimContour',
      licence: 'The projects’ source code is released under the MIT licence.',
      backTop: 'Back to top ↑',
    },
    detail: {
      home: 'Home',
      projects: 'Projects',
      kicker: 'Project web review',
      githubPrimary: 'Source code on GitHub',
      back: 'All projects',
      aboutKicker: 'Overview',
      aboutTitle: 'What it is and why it matters',
      featuresKicker: 'Capabilities',
      featuresTitle: 'What the project does',
      quickKicker: 'Try it',
      relationsKicker: 'Connections',
      relationsTitle: 'Where it fits',
      relationsLead: 'Projects that share a workflow with this tool.',
      factsTitle: 'Project facts',
      factStatus: 'Status',
      factCategory: 'Track',
      factStack: 'Stack',
      factRepo: 'Repository',
      factSite: 'Official links',
      statusValue: 'Open source · MIT',
      mcpRepoNote: 'MCP is part of Revit Template',
      mcpLocation: 'Location',
      viewProject: 'Open review',
    },
    catalogue: {
      navLabel: 'Plugin catalogue',
      kicker: 'Plugin catalogue',
      title: 'BimContour plugins for Revit',
      lead: '{count} plugins for classification, parameters, modeling, and validation. Choose a tool by task: every plugin has a description and a complete user guide on its own page.',
      searchLabel: 'Search the plugin catalogue',
      searchPlaceholder: 'Name or task',
      filtersLabel: 'Filter by plugin group',
      all: 'All',
      showing: 'Showing {shown} of {total} plugins',
      empty: 'Nothing found. Change the query or choose another group.',
      open: 'Description and user guide',
      pluginKicker: 'Plugin',
      readGuide: 'Read the guide',
      aboutKicker: 'Description',
      aboutTitle: 'What the plugin does',
      painTitle: 'The problem it solves',
      whyTitle: 'Why you need it',
      instructionKicker: 'User guide',
      instructionTitle: 'Инструкция',
      tabsLabel: 'Plugin page sections',
      tabDescription: 'Description',
      tabGuide: 'User guide',
      tabFeedback: 'Leave feedback',
      tabVideos: 'Videos',
      feedback: {
        kicker: 'Feedback',
        title: 'Report a problem or share an idea',
        lead: 'Bugs, questions, and suggestions for this plugin are collected in the official BimContour Revit Plugins repository. Choose a form — the plugin name will already be in the title.',
        bugTitle: 'Report a bug',
        bugText: 'Describe what went wrong, how to reproduce it, and which Revit version you use.',
        questionTitle: 'Ask a question',
        questionText: 'Ask about how the plugin works, its settings, or a workflow.',
        ideaTitle: 'Suggest an improvement',
        ideaText: 'Describe the task and how the plugin could help solve it.',
        note: 'The forms are hosted in the official repository and are completed in English. Before submitting, remove project and customer data, secrets, paths, element IDs, and personal information from descriptions, logs, and screenshots.',
      },
      videos: {
        kicker: 'Video tutorials',
        title: 'Videos about the plugin',
        lead: 'Official video guides and demonstrations of the plugin are published here.',
        emptyTitle: 'No videos published yet',
        emptyText: 'There are no official videos for this plugin yet. The complete text guide is already available on the User guide tab.',
        suggestAction: 'Suggest a video',
      },
      screenshots: {
        kicker: 'Plugin interface',
        title: 'Interface screenshots',
        openFull: 'Open full size',
        note: 'Captured in Revit 2024 with a demonstration model. Window contents depend on the plugin version and document settings.',
        emptyTitle: 'Screenshots not published yet',
        emptyText: 'Official interface captures for this plugin are still being prepared. The complete step-by-step text guide is available below.',
      },
      instructionLead: 'The complete guide for this plugin. Chapters: {count}. This is the official help bundled with the plugin.',
      contents: 'Contents',
      installationKicker: 'Installation',
      installAction: 'Download the installer',
      factsTitle: 'Plugin facts',
      factGroup: 'Ribbon group',
      factModule: 'Module',
      factGuides: 'User guide',
      factGuidesValue: 'Chapters: {count}',
      factSource: 'Source code',
      factSourceLink: 'Module on GitHub',
      otherKicker: 'More plugins',
      otherTitle: 'Plugins in the same group',
      backToCatalogue: 'All plugins',
      languageNote: 'The source user guide is currently available in Russian. Interface labels are quoted in the original language.',
    },
    notFound: {
      title: 'Page not found',
      text: 'This address does not exist on the BimContour portal. A project may have been renamed or the link may be out of date.',
      action: 'Back to the project overview',
    },
  },
};

export const projectBySlug = new Map(projects.map((project) => [project.slug, project]));
export const groupById = new Map(groups.map((group) => [group.id, group]));
