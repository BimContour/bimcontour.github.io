// Progressive enhancement for the Revit plugin catalogue: search and ribbon-group filters.
(() => {
  const list = document.getElementById('plugin-catalogue');
  if (!list) return;

  const cards = [...list.querySelectorAll('[data-plugin]')];
  const filters = [...document.querySelectorAll('[data-catalogue-filter]')];
  const search = document.getElementById('plugin-search');
  const count = document.getElementById('catalogue-count');
  const empty = document.getElementById('catalogue-empty');
  const showingTemplate = count?.dataset.showingTemplate ?? '{shown} / {total}';
  const total = count?.dataset.total ?? String(cards.length);
  let group = 'all';

  const normalize = (value) =>
    value
      .toLocaleLowerCase()
      .replace(/ё/g, 'е')
      .replace(/\s+/g, ' ')
      .trim();

  const applyFilters = () => {
    const terms = normalize(search?.value ?? '')
      .split(' ')
      .filter(Boolean);
    let shown = 0;

    for (const card of cards) {
      const matchesGroup = group === 'all' || card.dataset.group === group;
      const haystack = normalize(card.dataset.search ?? '');
      const matchesTerms = terms.every((term) => haystack.includes(term));
      const visible = matchesGroup && matchesTerms;
      card.hidden = !visible;
      if (visible) shown += 1;
    }

    if (count) {
      count.textContent = showingTemplate.replace('{shown}', String(shown)).replace('{total}', total);
    }
    if (empty) empty.hidden = shown !== 0;
  };

  for (const button of filters) {
    button.addEventListener('click', () => {
      group = button.dataset.catalogueFilter ?? 'all';
      for (const item of filters) item.setAttribute('aria-pressed', String(item === button));
      applyFilters();
    });
  }

  search?.addEventListener('input', applyFilters);
  // Initialize the localized counter and empty state for the complete catalogue.
  applyFilters();
})();
