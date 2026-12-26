// Editorial copy for the Description tab: the practical pain, the value for
// the BIM team, and (in the generated plugin records) the official functional
// description from the plugin source. Product names and facts follow the
// official plugin descriptions and docs-for-user guides.

const N = (painRu, painEn, whyRu, whyEn) => ({
  pain: { ru: painRu, en: painEn },
  why: { ru: whyRu, en: whyEn },
});

export const revitPluginNarratives = {
  'assigner-class': N(
    'В моделях от смежников параметр «Код по классификатору» часто пуст: вручную сопоставлять сотни типов с позициями классификатора долго, а одна ошибка тиражируется на все экземпляры типа.',
    'Models received from other teams often have an empty Classifier Code parameter. Matching hundreds of element types to classifier entries by hand is slow, and one mistake is repeated on every instance of that type.',
    'Плагин собирает типы элементов, подбирает коды с помощью ИИ по описаниям классификатора и контексту проекта и показывает результат до записи. Это ускоряет наполнение семантической модели; нужны интернет и токен OpenAI-совместимого API.',
    'Class Assigner collects element types and uses AI to suggest classifier codes from the classifier descriptions and project context, showing the result before writing. It speeds up semantic model population; an internet connection and an OpenAI-compatible API token are required.',
  ),
  'code-schedules': N(
    'Собирать спецификации по каждому коду классификатора и категории из таблицы заполнения вручную — часы работы: нельзя пропустить ни одну строку, нужно выбрать поля и фильтры и сохранить единообразие.',
    'Building schedules for every classifier code and category from the BIM filling table by hand takes hours: no row may be missed, the right fields and filters must be selected, and every schedule has to stay consistent.',
    'Плагин читает таблицу .xlsx и создаёт спецификации кодов и категорий с нужными полями и фильтрами, показывая статус по каждой позиции. Состав спецификаций остаётся привязан к проектной таблице, а не к ручному списку.',
    'Code Schedules reads the .xlsx filling table and creates code and category schedules with the required fields and filters, reporting a status for every item. The schedule set stays tied to the project table instead of a manual checklist.',
  ),
  'parameter-validator': N(
    'Перед выдачей нужно проверить тысячи элементов на коды классификатора, обязательные параметры и допустимые значения. Искать пропуски глазами в спецификациях или выгрузке ненадёжно.',
    'Before issuing a model, thousands of elements must be checked for classifier codes, required parameters, and allowed values. Spotting every missing or invalid entry by eye in schedules or exported spreadsheets is unreliable.',
    'Валидатор сверяет модель с проектной таблицей и собирает наглядный отчёт с диаграммами и списком элементов, не меняя модель. Он показывает пробелы до экспертизы и помогает распределить исправления по исполнителям.',
    'Parameter Validator checks the model against the project filling table and builds a clear report with charts and an element list, without changing the model. It exposes gaps before review and helps assign fixes to the responsible teams.',
  ),
  'filter-assigner': N(
    'Проставлять одинаковые значения параметров десяткам и сотням элементов вручную долго, а при изменении состава модели эту работу приходится повторять.',
    'Entering the same parameter values on dozens or hundreds of elements by hand is slow, and the work has to be repeated whenever the model set changes.',
    'Плагин назначает значения по явным правилам: область, категории, условия по параметрам и список назначений. Набор правил хранится в документе и пресетах, поэтому массовое заполнение можно воспроизвести.',
    'Filter Assigner applies values through explicit rules: scope, categories, conditions on parameter values, and a list of assignments. Rules are stored in the document and presets, so bulk filling can be reproduced consistently.',
  ),
  'level-parameter': N(
    'Заполнять один и тот же параметр этажа у элементов разных категорий обычно приходится по уровням отдельно. Так легко пропустить элементы или записать им чужой уровень.',
    'Filling the same level or floor value on elements of different categories usually means working through each level separately. It is easy to skip elements or assign them to the wrong level.',
    'Плагин записывает заданное значение в выбранный параметр для всех элементов отмеченного уровня по наглядной таблице «уровень → значение». Один запуск охватывает несколько уровней и категорий, а сопоставление легко проверить и изменить.',
    'Fill Level Parameter writes the configured value to the chosen parameter for every element of each selected level, using a clear level-to-value table. One run covers multiple levels and categories, and the mapping is easy to review and edit.',
  ),
  'parameter-manager': N(
    'Переносить значения из одного параметра в другой или раздавать их вложенным элементам приходится поэлементно. На больших выборках это долго и приводит к пропускам.',
    'Copying values from one parameter to another, or pushing values down to nested elements, is normally done element by element. On large selections this is slow and easy to get wrong.',
    'Менеджер параметров выполняет перенос по настраиваемому правилу: параметр → параметр или основной элемент → вложенные. Пресеты сохраняют настройку для повторного использования, а чтение исходного значения с типа ускоряет работу на больших выборках.',
    'Parameter Manager transfers values by a configurable rule: parameter to parameter or host element to nested elements. Presets save the setup for reuse, and reading the source value from the type speeds up large selections.',
  ),
  'room-purpose': N(
    'У дверей и люков параметр «Тип помещения» часто не заполнен или заполнен по-разному. Вручную определять помещение по каждой двери долго, особенно когда помещения находятся в связанных моделях.',
    'The Room Purpose parameter on doors and hatches is often empty or filled inconsistently. Working out the room for each door by hand is slow, especially when rooms live in linked models.',
    'Плагин определяет тип помещения по упорядоченным правилам: имя элемента, стена-основа, смежные помещения и метки, включая помещения из связей. Правила настраиваются под стандарт бюро и применяются пакетно с таблицей результатов.',
    'Room type derives the room purpose from ordered rules based on the element name, host wall, adjacent rooms, and marks, including linked rooms. The rules can follow the studio standard and are applied in bulk with a results table.',
  ),
  'section-parameter': N(
    'Разносить инженерные элементы и оборудование по секциям вручную по планам долго, а пересечение элементом границы секции не всегда очевидно.',
    'Assigning MEP elements and equipment to sections from drawings is slow, and whether an element crosses a section boundary is not always obvious.',
    'Плагин загружает или строит объёмные формы секций, находит элементы внутри каждой формы и записывает имя секции в выбранный параметр. Виды проверки с фильтрами помогают убедиться в результате.',
    'Sections loads or builds volumetric section forms, detects the elements inside each form, and writes the section name to the chosen parameter. Check views with filters help verify the result.',
  ),
  'stub-code': N(
    'Элементы, которые нельзя показать в 3D — аннотации, узлы, детали, элементы без габаритов — выпадают из классификации и мешают проверке заполнения кодов.',
    'Elements that cannot be shown in 3D — annotations, detail items, elements without extents — fall out of classification and break completeness checks for classifier codes.',
    'Плагин находит такие элементы и записывает в параметр типа код-заглушку 999, который означает «не классифицировано». Отчёт показывает, что обработано, и классификация перестаёт спотыкаться на невидимой геометрии.',
    'Elements without geometry finds those elements and writes stub code 999 to their type parameter, meaning “not classified”. A report shows what was processed, so classification and validation are no longer blocked by invisible geometry.',
  ),
  'curtain-wall-rounding': N(
    'После импорта или ручной подрезки длины витражей часто получаются значения вроде 528,94 мм. Приводить каждый витраж к кратному 5 мм вручную долго, а параметр «Длина» у стены доступен только для чтения.',
    'After import or manual editing, curtain wall lengths are often values such as 528.94 mm. Fixing every wall to a multiple of 5 mm by hand is slow, and Revit’s wall Length parameter is read-only.',
    'Плагин рассчитывает и показывает длину до и после, затем сдвигает конец линии расположения до выбранного кратного 5 мм, сохраняя тип, высоту и панели. Весь прогон отменяется одним Ctrl+Z, а витражи, которые не удалось округлить, возвращаются к исходной длине и попадают в отчёт.',
    'Curtain Wall Rounding calculates and shows the length before and after, then moves the location line endpoint to the chosen multiple of 5 mm while preserving type, height, and panels. The whole run is undone with one Ctrl+Z; walls that cannot be rounded are restored and reported as errors.',
  ),
  cutoff: N(
    'Поднимать помещения до фактического низа перекрытия и вручную строить пожарные отсечки по фасадам и связанным моделям долго. После изменения модели такие построения легко забыть обновить.',
    'Raising rooms to the actual slab underside and drawing fire cutoffs along facades and linked models by hand is laborious. When the model changes, those drawings are easily left stale.',
    'Плагин проверяет и поднимает высоты помещений, показывает объёмы помещений 3D-формами и строит внутренние и внешние отсечки по выбранным этажам. Результаты собраны в рабочих наборах, а ход работы и причины пропусков видны в отчёте.',
    'Fire Cutoffs checks and raises room heights, visualises room volumes as 3D shapes, and builds internal and external cutoffs for the selected levels. Results are organised in worksets, with progress and skip reasons available in the report.',
  ),
  'duplicate-finder': N(
    'Дубли элементов незаметны на глаз, но удваивают объёмы и количества в спецификациях. Ручная проверка габаритов и вложенных элементов не масштабируется, а массовое удаление рискованно.',
    'Duplicate elements are hard to spot visually but double quantities and volumes in schedules. Manual checking of extents and nested elements does not scale, and bulk deletion is risky.',
    'Плагин находит совпадения габаритов с настраиваемым допуском и вложенные элементы с кодом родителя, группирует их и показывает в модели. Модель не меняется до команды удаления, а основной элемент полностью выбранной группы остаётся.',
    'Duplicate Finder finds matching extents within a configurable tolerance and nested elements sharing the parent code, then groups them and shows them in the model. The model changes only when Delete is pressed, and the primary element of each fully selected group stays.',
  ),
  'element-area': N(
    'Для облицовки нужна площадь лицевой плоскости панели, а не полная площадь поверхности. Выбирать грани и считать вручную для десятков панелей долго, а заносить результат в параметр — двойная работа.',
    'Cladding needs the area of a panel’s front face, not its total surface area. Picking faces and calculating them by hand is slow, and entering the results into a parameter means doing the work twice.',
    'Плагин собирает панели облицовки как DirectShape, вычисляет площадь их наибольшей плоской грани и показывает таблицу с фильтрами. Команда записи заносит площадь в параметр экземпляра одной транзакцией и при необходимости создаёт проектный параметр.',
    'Element Area measures the largest flat face of each cladding panel and presents the results in a filterable table. Write area stores the values in an instance parameter in one transaction and creates the project parameter when it is missing.',
  ),
  'element-length': N(
    'Чтобы получить массу металлических элементов, нужно найти сортамент по каждому типоразмеру, посчитать массу погонного метра и вручную занести результат в параметр типа.',
    'To get the mass of steel elements, you normally have to find the right profile in a steel table, calculate mass per running metre, and enter it into the type parameter for every size by hand.',
    'Плагин группирует элементы по фактической геометрии сечения, рассчитывает массу погонного метра с учётом плотности и записывает её в параметр типа без дублей по типоразмерам. Группы можно проверить в таблице и показать в 3D.',
    'Element Sections groups elements by their actual section geometry, calculates mass per running metre from density, and writes it to the type parameter without duplicate size entries. Groups can be reviewed in the table and shown in 3D.',
  ),
  'element-volume': N(
    'У лестниц и пандусов Revit не даёт готового объёма. Считать его вручную по материалам долго, а ведомость материалов с отделочными слоями даёт неверную цифру.',
    'Revit provides no ready-made volume for stairs and ramps. Calculating it manually from materials is slow, and a material takeoff that includes finishes gives the wrong figure.',
    'Плагин считает объём выбранных категорий по объёмам материалов без отделочных слоёв, а для пандусов — по геометрии, и записывает его в параметр «Объём». Если параметра нет, он создаётся как проектный и привязывается к категориям.',
    'Element Volume calculates volume from material volumes without finishing layers, using geometry for ramps, and writes it to the Volume parameter. If the parameter is missing, the plugin creates and binds a project parameter for the selected categories.',
  ),
  'linked-element-finder': N(
    'Искать элементы по Id приходится вручную по нескольким связанным моделям: открывать каждую связь, перебирать виды и сверять найденное со списком из спецификации или замечания.',
    'Finding elements by ID across several linked models means opening each link, searching views, and comparing results with a list from a schedule or a review comment by hand.',
    'Плагин принимает списки или диапазоны Id, ищет по выбранным связям и текущему документу и показывает найденное в 3D с секционным боксом. Он также может вернуть Id элемента, указанного в связи, — это ускоряет сверку замечаний и координацию.',
    'Link Finder accepts lists or ranges of IDs, searches the selected links and the current document, and frames the result in 3D with a section box. It can also pick an element in a link and return its ID, speeding up coordination and issue checks.',
  ),
  'model-comparer': N(
    'Сравнивать две версии модели вручную по спецификациям и выгрузкам долго. Пропавшие и новые элементы, а также изменения кодов классификатора легко не заметить.',
    'Comparing two versions of a model manually through schedules and exports is slow. Missing elements, new elements, and changed classifier codes are easy to overlook.',
    'Плагин сопоставляет две открытые версии, показывает добавленные и удалённые элементы и расхождения кодов классификатора, а также дашборд по категориям. Найденное можно выделить в старой или новой модели; в модель ничего не записывается.',
    'Model Comparison matches two open versions, reports added and removed elements and classifier-code differences, and summarises them on a dashboard by category. Matches can be selected in either model, and nothing is written to either model.',
  ),
  'model-initializator': N(
    'Каждый новый проект приходится вручную наполнять общими параметрами, видами, спецификациями и шаблонами. Копирование из старого файла тянет лишнее и приводит к разным стандартам в проектах.',
    'Every new project has to be filled with shared parameters, views, schedules, and templates by hand. Copying from an old file brings unwanted content and gives each project a different standard.',
    'Библиотека шаблонов добавляет в документ общие параметры, виды и спецификации из эталонного набора, помогает сохранять эталонные виды и спецификации и загружать в модель содержимое файлов-шаблонов. Так проект, полученный от смежника, быстрее приводится к стандарту бюро.',
    'Template Library adds shared parameters, views, and schedules from a reference library, helps save reference views and schedules, and loads the contents of template files into the model. Projects received from other teams can be brought to the studio standard faster.',
  ),
  'mullion-merge': N(
    'В витражах с остеклением внизу и заполнением вверху внутренний горизонтальный импост делит проём на две панели. Убирать его вручную приходится по сегментам, рискуя задеть соседние импосты и наружные габариты.',
    'Curtain walls with glazing below and infill above often have an extra interior horizontal mullion splitting the opening. Removing it by hand means editing grid segments and panel geometry while protecting the wall’s overall dimensions.',
    'Плагин находит подходящий импост в витражах выбранного типа, удаляет разделяющую линию сетки и расширяет существующую нижнюю панель на весь проём. Наружные габариты проверяются, а изменение откатывается при ошибке.',
    'Mullion to panel finds the right horizontal mullion in curtain walls of the selected type, removes the separating grid line, and expands the existing lower panel across the full opening. The outer dimensions are checked and changes roll back on error.',
  ),
  'panel-to-wall': N(
    'Нижний ряд витража часто должен быть обычной стеной — например, утеплённым цоколем. Заменять панели стенами вручную означает перестраивать витраж и рисковать верхним остеклением и его положением.',
    'The bottom row of a curtain wall often needs to be an ordinary wall, such as an insulated plinth. Replacing those panels manually means rebuilding the curtain wall while protecting the upper glazing and its position.',
    'Плагин убирает выбранный нижний ряд, уменьшает витраж снизу и создаёт на его месте стены того же габарита, сохраняя верхние ряды и окна. Работа идёт пакетно, а ошибочный витраж откатывается отдельно и не мешает остальным.',
    'Curtain panel to wall removes the selected bottom row, shrinks the curtain wall from below, and creates walls of the same dimensions in its place while keeping upper rows and windows. It works in a batch and rolls back only the curtain walls that fail.',
  ),
  'railing-flip': N(
    'После моделирования ограждения его верхний поручень или профиль-отлив иногда смотрит не в ту сторону. Перерисовывать линию эскиза траектории вручную долго, а геометрию трассы при этом легко сдвинуть.',
    'After modelling a railing, its top handrail or capping profile sometimes faces the wrong way. Redrawing the trajectory sketch line by hand is slow and can move the whole railing.',
    'Плагин заменяет линию эскиза траектории обратной, поэтому верхний поручень разворачивается в другую сторону, а геометрия трассы остаётся на месте. Выделенные ограждения обрабатываются за одну транзакцию, и Ctrl+Z отменяет весь прогон.',
    'Railing Flip reverses the trajectory sketch line, turning the top handrail or profile to the other side while the route geometry stays in place. Selected railings are processed in one transaction that Ctrl+Z undoes completely.',
  ),
  'smart-contour': N(
    'Обрезка вида, нарисованная вручную, оставляет лишние поля или срезает элементы. Обводить общий контур перекрытий по нескольким плитам с проёмами и внутренними рёбрами — долгая чертёжная работа.',
    'A manually dragged crop region either leaves wasted space or cuts off elements. Tracing the combined floor outline across several slabs, openings, and inner edges is slow drawing work.',
    'Плагин строит плотный прямоугольный контур обрезки вокруг видимых элементов и помещений и общий контур перекрытий из нескольких плит с внутренними рёбрами и проёмами. Алгоритм объединяет близкие грани и коллинеарные стороны, поэтому результат воспроизводим.',
    'Smart Contours builds a tight rectangular crop around visible elements and rooms and a union outline of floor slabs with inner edges and openings. It merges close faces and collinear sides for a repeatable result.',
  ),
  'smart-marks': N(
    'Расставлять марки помещений вручную долго: нужно проверять пересечения со стенами, мебелью и другими марками, искать свободное место и уводить марку с выноской, когда внутри тесно.',
    'Placing room tags by hand is slow: every tag must avoid walls, furniture, and other tags, find a free spot, and move outside with a leader when the room is crowded.',
    'Плагин превращает контур помещения и видимые элементы в препятствия, подбирает свободные точки по зазору до стены и близости к центру, а при нехватке места переносит марку в соседнее помещение или за границу вида с выноской. Таблица показывает зазоры и остаточные пересечения.',
    'Smart Marks treats room boundaries and visible elements as obstacles, evaluates candidate points by wall clearance and distance to the room centre, and moves a tag to a neighbouring room or outside the view with a leader when space is short. The table reports clearances and remaining collisions.',
  ),
  tep: N(
    'Собирать технико-экономические показатели вручную из спецификаций, планов и связанных корпусов долго, а проверяющему трудно объяснить, откуда взялась каждая цифра и почему расчёты расходятся.',
    'Collecting technical and economic indicators by hand from schedules, plans, and linked buildings is slow. Reviewers also need to understand where every figure came from and why calculations differ.',
    'Плагин рассчитывает 27 показателей по модели и загруженным связям, сверяет данные с геометрией модели и формирует проверочный след каждой позиции — этажи, документы и формулы. Расчёт не записывается в модель, поэтому его безопасно повторять и показывать проверяющему.',
    'TEP calculates 27 indicators from the model and loaded links, cross-checks data against model geometry, and records a verification trail for every item — levels, documents, and formulas. It writes nothing to the model, so the calculation is safe to repeat and explain.',
  ),
  'wall-by-face': N(
    'Строить стены по граням, желоба и краевые выступы по кромкам или повторять контур стен со смещением вручную долго, особенно когда элементов много и среди граней есть наклонные.',
    'Building walls by faces, gutters and slab edges along element edges, or repeating a wall contour at an offset by hand is slow, especially with many elements and sloped faces.',
    'Плагин отбирает элементы фильтром и создаёт выбранную категорию по граням или кромкам: стены, желоба, краевые выступы, выступающие профили и смещённые контуры стен. Операции пакетные, с настройками, пресетами и таблицей результатов.',
    'Elements by Faces filters elements and creates the chosen category from their faces or edges: walls, gutters, slab edges, wall sweeps, and offset wall contours. Operations are batch-based, with settings, presets, and result tables.',
  ),
};
