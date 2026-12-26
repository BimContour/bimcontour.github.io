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

    let afterActivate = () => {};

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
      root.dataset.activeTab = name;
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
      afterActivate(name);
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

    // On wide screens the guide contents live in the sticky sidebar. Highlight
    // the chapter currently under the sticky tabs and keep that link visible
    // when a long table of contents has its own scroll area.
    const sideToc = root.querySelector('[data-manual-toc]');
    const tocList = sideToc?.querySelector('ol') ?? null;
    const tocLinks = sideToc ? [...sideToc.querySelectorAll('a[href^="#chapter-"]')] : [];
    const tocTargets = tocLinks
      .map((link) => ({ link, target: document.getElementById(safeDecode(link.hash.slice(1))) }))
      .filter(({ target }) => target);
    let activeTocId = null;
    let tocFrame = 0;

    const updateTocActive = () => {
      if (root.dataset.activeTab !== 'instruction' || tocTargets.length === 0) return;
      if (window.matchMedia('(max-width: 940px)').matches) return;
      const tabbarBottom = tabbar ? tabbar.getBoundingClientRect().bottom : 0;
      // Switch a little before the heading reaches the anchor line so the
      // current chapter is already highlighted on the final scroll frame.
      const threshold = Math.max(tabbarBottom, 0) + 72;
      let current = null;
      for (const item of tocTargets) {
        if (item.target.getBoundingClientRect().top <= threshold) current = item.target;
        else break;
      }
      const page = document.documentElement;
      if (window.innerHeight + window.scrollY >= page.scrollHeight - 2) current = tocTargets[tocTargets.length - 1].target;
      const nextId = current?.id ?? null;
      if (nextId === activeTocId) return;
      activeTocId = nextId;
      let activeLink = null;
      for (const item of tocTargets) {
        if (item.target === current) {
          item.link.setAttribute('aria-current', 'location');
          activeLink = item.link;
        } else {
          item.link.removeAttribute('aria-current');
        }
      }
      if (activeLink && tocList && tocList.scrollHeight > tocList.clientHeight) {
        const listRect = tocList.getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        if (linkRect.top < listRect.top + 8) tocList.scrollTop -= listRect.top + 8 - linkRect.top;
        else if (linkRect.bottom > listRect.bottom - 8) tocList.scrollTop += linkRect.bottom - (listRect.bottom - 8);
      }
    };

    const scheduleTocUpdate = () => {
      if (tocFrame) return;
      tocFrame = requestAnimationFrame(() => {
        tocFrame = 0;
        updateTocActive();
      });
    };
    afterActivate = scheduleTocUpdate;
    window.addEventListener('scroll', scheduleTocUpdate, { passive: true });
    window.addEventListener('resize', scheduleTocUpdate);

    const initial = resolveLocation();
    if (initial) activate(initial.name, { scroll: Boolean(location.hash), target: initial.target });
    else activate(defaultName);
  }
})();
