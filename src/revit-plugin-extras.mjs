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

// Genuine interface screenshots of all 25 current plugins, captured from the
// installed BimContour build in Revit 2024.3 against a temporary copy of
// Autodesk's Snowdon Towers sample. Each PNG contains only the modeless plugin
// window. A local profile path and report filename in the Code Schedules
// capture were replaced with a neutral table filename before publishing.
// Dimensions match the committed PNGs. The gallery falls back to an explicit
// empty state if a future plugin has no authentic capture yet.
export const revitPluginScreenshots = {
  'assigner-class': [
    {
      src: '/assets/plugin-shots/assigner-class/window.png',
      width: 1800,
      height: 848,
      caption: {
        ru: 'Окно «Назначатель класса»: библиотека справочников и импорт кодов из документа, CSV/JSON, таблицы или Uniformat.',
        en: 'Class Assigner window: the reference library and code import from a document, CSV/JSON, a table, or Uniformat.',
      },
    },
  ],
  'code-schedules': [
    {
      src: '/assets/plugin-shots/code-schedules/window.png',
      width: 1607,
      height: 783,
      caption: {
        ru: 'Окно Code Schedules: выбор таблицы заполнения BIM-модели и вкладки для спецификаций кодов, категорий и видов проверки.',
        en: 'Code Schedules window: selecting the BIM filling table and tabs for code schedules, category schedules, and check views.',
      },
    },
  ],
  'duplicate-finder': [
    {
      src: '/assets/plugin-shots/duplicate-finder/window.png',
      width: 1800,
      height: 774,
      caption: {
        ru: 'Окно «Поиск дублей», вкладка «Проверка»: категории, допуск, правило сравнения и параметры кода.',
        en: 'Duplicate Finder, Check tab: categories, tolerance, comparison rule, and code parameters.',
      },
    },
  ],
  'element-length': [
    {
      src: '/assets/plugin-shots/element-length/window.png',
      width: 1100,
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
      width: 900,
      height: 600,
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
      height: 773,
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
      width: 1800,
      height: 600,
      caption: {
        ru: 'Окно «Менеджер параметров»: режим переноса, исходный и целевой параметры, выбор элементов и пресеты.',
        en: 'Parameter Manager window: transfer mode, source and target parameters, element selection, and presets.',
      },
    },
  ],
  'parameter-validator': [
    {
      src: '/assets/plugin-shots/parameter-validator/window.png',
      width: 1100,
      height: 600,
      caption: {
        ru: 'Окно «Валидатор параметров» до запуска анализа: вкладка отчёта, кнопка запуска и области статусов и категорий.',
        en: 'Parameter Validator before analysis: report tab, run button, and the status and category areas.',
      },
    },
  ],
  'room-purpose': [
    {
      src: '/assets/plugin-shots/room-purpose/window.png',
      width: 1000,
      height: 675,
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
  'curtain-wall-rounding': [
    {
      src: '/assets/plugin-shots/curtain-wall-rounding/window.png',
      width: 1240,
      height: 720,
      caption: {
        ru: 'Окно «Округление длины витража», вкладка «Округление»: шаг 5 мм, правило округления, неподвижная часть витража и область обработки.',
        en: 'Curtain Wall Rounding, Rounding tab: 5 mm step, rounding rule, fixed side of the curtain wall, and processing scope.',
      },
    },
  ],
  cutoff: [
    {
      src: '/assets/plugin-shots/cutoff/window.png',
      width: 1800,
      height: 751,
      caption: {
        ru: 'Окно «Создание отсечек», вкладка «Главное»: шаги проверки высот помещений, построения 3D-объёмов и выбора этажей для отсечек.',
        en: 'Fire Cutoffs, Main tab: steps for checking room heights, building 3D room volumes, and choosing levels for cutoffs.',
      },
    },
  ],
  'element-area': [
    {
      src: '/assets/plugin-shots/element-area/window.png',
      width: 1229,
      height: 670,
      caption: {
        ru: 'Окно «Площадь элементов»: выбор параметра площади, область расчёта и таблица площадей облицовки по элементам.',
        en: 'Element Area window: target area parameter, calculation scope, and the table of cladding areas by element.',
      },
    },
  ],
  'element-volume': [
    {
      src: '/assets/plugin-shots/element-volume/window.png',
      width: 1170,
      height: 835,
      caption: {
        ru: 'Окно «Объём элементов», вкладка «Настройки»: категории, параметр объёма и материалы, исключаемые из расчёта.',
        en: 'Element Volume, Settings tab: categories, volume parameter, and materials excluded from the calculation.',
      },
    },
  ],
  'filter-assigner': [
    {
      src: '/assets/plugin-shots/filter-assigner/window.png',
      width: 1144,
      height: 755,
      caption: {
        ru: 'Окно «Назначение по фильтрам»: четыре шага — область, категории, фильтр по значениям и назначение параметров.',
        en: 'Filter Assigner window: four steps — scope, categories, value filter, and parameter assignments.',
      },
    },
  ],
  'mullion-merge': [
    {
      src: '/assets/plugin-shots/mullion-merge/window.png',
      width: 1000,
      height: 640,
      caption: {
        ru: 'Окно «Импост в панель», вкладка «Запуск»: тип витража, вариант обработки и команда применения.',
        en: 'Mullion to panel, Run tab: curtain wall type, processing variant, and Apply command.',
      },
    },
  ],
  'panel-to-wall': [
    {
      src: '/assets/plugin-shots/panel-to-wall/window.png',
      width: 1100,
      height: 600,
      caption: {
        ru: 'Окно «Панель витража → стена», вкладка «Витражи»: выбор нижних панелей или витражей командой взятия выделения и таблица результатов.',
        en: 'Curtain panel to wall, Curtain walls tab: selecting bottom panels or curtain walls with Take selection and reviewing them in the table.',
      },
    },
  ],
  'railing-flip': [
    {
      src: '/assets/plugin-shots/railing-flip/window.png',
      width: 1040,
      height: 600,
      caption: {
        ru: 'Окно «Переворот ограждений»: выбор ограждений на виде, таблица параметров и команда разворота траектории на 180°.',
        en: 'Railing Flip window: selecting railings in the view, the properties table, and the command to turn the trajectory by 180°.',
      },
    },
  ],
  'smart-contour': [
    {
      src: '/assets/plugin-shots/smart-contour/window.png',
      width: 1280,
      height: 760,
      caption: {
        ru: 'Окно «Умные контуры», вкладка «Построение»: обрезка вида по содержимому, отступы и допуски, общий контур перекрытий.',
        en: 'Smart Contours, Building tab: cropping the view to its content, offsets and tolerances, and the union floor contour.',
      },
    },
  ],
  'smart-marks': [
    {
      src: '/assets/plugin-shots/smart-marks/window.png',
      width: 1280,
      height: 760,
      caption: {
        ru: 'Окно «Умные марки», вкладка «Расстановка»: режим размещения, зазоры до стены и между марками. На демонстрационном документе типы марок помещений не загружены.',
        en: 'Smart Marks, Placement tab: placement mode, wall clearance, and spacing between tags. The demonstration document has no room tag types loaded.',
      },
    },
  ],
};
