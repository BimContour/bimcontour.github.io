// Portal-only materials for the Revit plugin pages. Product names, descriptions
// and guides come from the official plugin repository; this file holds public
// materials that are not part of the plugin source tree.
//
// Official videos can be added per plugin slug as a list of records:
//   {
//     title: { ru: 'Название', en: 'Title' },
//     description: { ru: 'Короткое описание', en: 'Short description' },
//     url: 'https://...', // HTTPS only
//   }
// A plugin without entries shows a clear empty state on its «Видеоматериалы» tab.

export const revitPluginVideos = {
  // 'code-schedules': [
  //   {
  //     title: { ru: '…', en: '…' },
  //     description: { ru: '…', en: '…' },
  //     url: 'https://…',
  //   },
  // ],
};

// Official interface screenshots reused from the BimContour commercial-site
// assets (bimcontour/src/assets/shots, commit a19ce7c). They show real plugin
// windows from an earlier UI revision; dimensions match the committed PNGs.
// A local profile path in the Code Schedules capture was replaced with a
// neutral path before publishing. Plugins without a suitable official capture
// show an explicit empty state instead of an invented or generic image.
export const revitPluginScreenshots = {
  'assigner-class': [
    {
      src: '/assets/plugin-shots/assigner-class/window.png',
      width: 1511,
      height: 788,
      caption: {
        ru: 'Окно «Назначатель класса»: библиотека справочников и импорт кодов из документа, CSV/JSON, таблицы или Uniformat.',
        en: 'Class Assigner window: the reference library and code import from a document, CSV/JSON, a table, or Uniformat.',
      },
    },
  ],
  'code-schedules': [
    {
      src: '/assets/plugin-shots/code-schedules/window.png',
      width: 1800,
      height: 818,
      caption: {
        ru: 'Окно «Спецификации по кодам»: загруженная таблица заполнения BIM-модели, будущие спецификации, их категории и поля.',
        en: 'Code Schedules window: the loaded BIM filling table with future schedules, their categories, and fields.',
      },
    },
  ],
  'duplicate-finder': [
    {
      src: '/assets/plugin-shots/duplicate-finder/window.png',
      width: 1800,
      height: 620,
      caption: {
        ru: 'Окно «Поиск дублей», вкладка «Проверка»: категории, допуск, правило сравнения и параметры кода.',
        en: 'Duplicate Finder, Check tab: categories, tolerance, comparison rule, and code parameters.',
      },
    },
  ],
  'element-length': [
    {
      src: '/assets/plugin-shots/element-length/window.png',
      width: 1175,
      height: 600,
      caption: {
        ru: 'Окно «Сечения элементов», вкладка «Группы»: команды группировки по геометрии сечения, объединения групп и записи массы.',
        en: 'Element Sections, Groups tab: commands for grouping by section geometry, merging groups, and writing mass.',
      },
    },
  ],
  'level-parameter': [
    {
      src: '/assets/plugin-shots/level-parameter/window.png',
      width: 1340,
      height: 1052,
      caption: {
        ru: 'Окно «Заполнение параметра этажа»: выбор целевого параметра, отмечаемых уровней и значений для них.',
        en: 'Fill Level Parameter window: selecting the target parameter, levels to include, and their values.',
      },
    },
  ],
  'linked-element-finder': [
    {
      src: '/assets/plugin-shots/linked-element-finder/window.png',
      width: 1800,
      height: 600,
      caption: {
        ru: 'Окно «Поиск в связях», вкладка «Поиск»: выбор связанных моделей и поле для Id элементов.',
        en: 'Link Finder, Search tab: selecting linked models and entering element IDs.',
      },
    },
  ],
  'model-comparer': [
    {
      src: '/assets/plugin-shots/model-comparer/window.png',
      width: 1800,
      height: 620,
      caption: {
        ru: 'Окно «Сравнение моделей»: выбор старой и новой моделей, параметра кода и состава сравнения.',
        en: 'Model Comparison window: choosing the old and new models, the code parameter, and comparison scope.',
      },
    },
  ],
  'model-initializator': [
    {
      src: '/assets/plugin-shots/model-initializator/window.png',
      width: 1800,
      height: 600,
      caption: {
        ru: 'Окно «Библиотека шаблонов», вкладка «Параметры»: пустая библиотека перед добавлением общих параметров и других шаблонов.',
        en: 'Template Library, Parameters tab: an empty library before adding shared parameters and other templates.',
      },
    },
  ],
  'parameter-manager': [
    {
      src: '/assets/plugin-shots/parameter-manager/window.png',
      width: 1070,
      height: 705,
      caption: {
        ru: 'Окно «Менеджер параметров»: режим переноса, исходный и целевой параметры, выбор элементов и пресеты.',
        en: 'Parameter Manager window: transfer mode, source and target parameters, element selection, and presets.',
      },
    },
  ],
  'parameter-validator': [
    {
      src: '/assets/plugin-shots/parameter-validator/window.png',
      width: 1480,
      height: 747,
      caption: {
        ru: 'Окно «Валидатор параметров» до запуска анализа: вкладка «Отчёт», кнопка «Анализировать», области статусов и категорий.',
        en: 'Parameter Validator before analysis: Report tab, Analyze button, status and category areas.',
      },
    },
  ],
  'room-purpose': [
    {
      src: '/assets/plugin-shots/room-purpose/window.png',
      width: 1000,
      height: 600,
      caption: {
        ru: 'Окно «Тип помещения»: выбор параметра назначения, отбор дверей и настройка правил.',
        en: 'Room type window: selecting the assignment parameter, filtering doors and hatches, and configuring rules.',
      },
    },
  ],
  'section-parameter': [
    {
      src: '/assets/plugin-shots/section-parameter/window.png',
      width: 900,
      height: 600,
      caption: {
        ru: 'Окно «Секции», вкладка «Настройка»: параметр секции, выбор семейства форм и команды загрузки или построения форм.',
        en: 'Sections, Setup tab: section parameter, form family, and commands to load or build forms.',
      },
    },
  ],
  'stub-code': [
    {
      src: '/assets/plugin-shots/stub-code/window.png',
      width: 1200,
      height: 700,
      caption: {
        ru: 'Окно настройки кода-заглушки 999: выбор параметра типа, перезапись заполненного кода, проверка и запись.',
        en: 'Stub code 999 window: selecting the type parameter, overwriting an existing code, checking, and writing.',
      },
    },
  ],
  tep: [
    {
      src: '/assets/plugin-shots/tep/window.png',
      width: 1280,
      height: 760,
      caption: {
        ru: 'Окно «ТЭП», вкладка «Позиции»: каталог из 27 показателей, единицы измерения, методы расчёта и их описание.',
        en: 'TEP window, Positions tab: the catalogue of 27 indicators, units, calculation methods, and their descriptions.',
      },
    },
  ],
  'wall-by-face': [
    {
      src: '/assets/plugin-shots/wall-by-face/window.png',
      width: 1800,
      height: 620,
      caption: {
        ru: 'Окно построения элементов по граням: отбор категорий и правил по параметрам для будущих стен.',
        en: 'Elements by Faces window: selecting categories and parameter rules for the walls to be built.',
      },
    },
  ],
};
