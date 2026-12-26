// Accessible tabs for individual Revit plugin pages. Without JavaScript the
// tab bar is hidden by CSS and all panels remain in the normal document flow.
(() => {
  for (const root of document.querySelectorAll('[data-plugin-tabs]')) {
    const tabs = [...root.querySelectorAll('[role="tab"][data-plugin-tab]')];
    const names = tabs.map((tab) => tab.dataset.pluginTab);
    const panels = names.map((name) => document.getElementById(name));
    if (tabs.length === 0 || panels.some((panel) => !panel)) return;
    const defaultName = names[0];
    const tabbar = root.querySelector('.plugin-tabbar');

    // Keep anchor targets below the actual sticky header and tab bar at every
    // viewport width. scroll-margin adds to the document's scroll-padding-top.
    const syncAnchorOffset = () => {
      if (!tabbar) return;
      const stickyTop = Number.parseFloat(getComputedStyle(tabbar).top) || 0;
      const scrollPadding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const offset = Math.ceil(stickyTop + tabbar.getBoundingClientRect().height + 21 - scrollPadding);
      root.style.setProperty('--plugin-anchor-offset', `${Math.max(0, offset)}px`);
    };
    syncAnchorOffset();
    window.addEventListener('resize', syncAnchorOffset);

    const safeDecode = (value) => {
      try {
        return decodeURIComponent(value);
      } catch {
        return value;
      }
    };

    const revealTab = (tab) => {
      const list = tab.parentElement;
      const listRect = list.getBoundingClientRect();
      const tabRect = tab.getBoundingClientRect();
      // On narrow screens the right padding sits under the fade-out mask.
      const visibleRight = listRect.right - (Number.parseFloat(getComputedStyle(list).paddingRight) || 0);
      if (tabRect.left < listRect.left) list.scrollLeft -= listRect.left - tabRect.left;
      else if (tabRect.right > visibleRight) list.scrollLeft += tabRect.right - visibleRight;
    };

    const resolveLocation = () => {
      if (!location.hash) return null;
      const target = document.getElementById(safeDecode(location.hash.slice(1)));
      if (!target) return null;
      const panel = panels.find((item) => item === target || item.contains(target));
      return panel ? { name: panel.id, target } : null;
    };

    const activate = (name, { focus = false, updateUrl = false, scroll = false, target = null } = {}) => {
      const index = names.indexOf(name);
      if (index < 0) return;
      tabs.forEach((tab, tabIndex) => {
        const selected = tabIndex === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[tabIndex].hidden = !selected;
        panels[tabIndex].classList.toggle('is-active', selected);
      });
      if (updateUrl) {
        const next = name === defaultName ? `${location.pathname}${location.search}` : `#${name}`;
        history.replaceState(history.state, '', next);
      }
      if (focus) tabs[index].focus({ preventScroll: true });
      if (focus || updateUrl || scroll) revealTab(tabs[index]);
      if (scroll) {
        const destination = target ?? panels[index];
        requestAnimationFrame(() => {
          destination.scrollIntoView({ block: 'start', behavior: 'instant' });
          // Fragment navigation may have horizontally scrolled the tab bar;
          // bring the selected tab back into view after the vertical jump.
          revealTab(tabs[index]);
          requestAnimationFrame(() => revealTab(tabs[index]));
        });
      }
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        activate(names[index], { updateUrl: true, scroll: true });
      });
      tab.addEventListener('keydown', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        let next = index;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        activate(names[next], { focus: true, updateUrl: true, scroll: true });
      });
    });

    window.addEventListener('hashchange', () => {
      const destination = resolveLocation();
      if (destination) activate(destination.name, { scroll: true, target: destination.target });
    });

    const initial = resolveLocation();
    if (initial) activate(initial.name, { scroll: Boolean(location.hash), target: initial.target });
    else activate(defaultName);
  }
})();
