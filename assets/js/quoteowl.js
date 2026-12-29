/* QuoteOwl Help Center: theme switch and the landing page search button.
   No tracking, no network requests. */
(function () {
  'use strict';

  var root = document.documentElement;
  var script = document.getElementById('qo-script');
  var darkHref = script ? script.getAttribute('data-dark-css') : null;
  var KEY = 'qo-kb-theme';

  function isDark() {
    return root.getAttribute('data-qo-theme') === 'dark';
  }

  function applyTheme(dark) {
    var link = document.getElementById('qo-dark-css');
    if (dark && !link && darkHref) {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.media = 'screen';
      link.id = 'qo-dark-css';
      link.href = darkHref;
      document.head.appendChild(link);
    } else if (!dark && link) {
      link.parentNode.removeChild(link);
    }
    root.setAttribute('data-qo-theme', dark ? 'dark' : 'light');
  }

  function syncToggle(button) {
    var dark = isDark();
    var text = button.querySelector('.qo-theme-toggle-text');
    button.setAttribute('aria-pressed', dark ? 'true' : 'false');
    if (text) { text.textContent = 'Dark mode'; }
    button.setAttribute('title', dark ? 'Dark mode is on' : 'Dark mode is off');
  }

  // One polite status region for short confirmations ("Link copied",
  // "5 results"). Read out by screen readers without moving focus.
  var statusEl = null;
  function announce(message) {
    if (!statusEl) { return; }
    statusEl.textContent = '';
    window.setTimeout(function () { statusEl.textContent = message; }, 50);
  }
  window.qoAnnounce = announce;

  // Article pictures open larger. The dialog element brings Escape, the focus
  // trap and the return of the focus to the picture. Without script, or in a
  // browser without dialogs, the link opens the picture itself.
  function pictures() {
    var shots = document.querySelectorAll('.qo-shot img');
    if (!shots.length) { return; }
    var dialog = null;
    var big, note, zoom;

    function setActual(actual) {
      dialog.classList.toggle('qo-lightbox-actual', actual);
      zoom.textContent = actual ? 'Fit to screen' : 'Full size';
      zoom.setAttribute('aria-pressed', actual ? 'true' : 'false');
    }

    function button(text, className, onClick) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = className;
      b.textContent = text;
      b.addEventListener('click', onClick);
      return b;
    }

    function build() {
      dialog = document.createElement('dialog');
      dialog.className = 'qo-lightbox';
      dialog.setAttribute('aria-labelledby', 'qo-lightbox-caption');
      var bar = document.createElement('div');
      bar.className = 'qo-lightbox-bar';
      note = document.createElement('p');
      note.id = 'qo-lightbox-caption';
      zoom = button('Full size', 'qo-lightbox-button', function () {
        setActual(!dialog.classList.contains('qo-lightbox-actual'));
      });
      var close = button('Close', 'qo-lightbox-button', function () { dialog.close(); });
      close.autofocus = true;
      bar.appendChild(note);
      bar.appendChild(zoom);
      bar.appendChild(close);
      var stage = document.createElement('div');
      stage.className = 'qo-lightbox-stage';
      stage.tabIndex = 0;
      stage.setAttribute('role', 'group');
      stage.setAttribute('aria-label', 'Picture');
      big = document.createElement('img');
      stage.appendChild(big);
      dialog.appendChild(bar);
      dialog.appendChild(stage);
      // A press beside the picture closes it; a press on it does not.
      dialog.addEventListener('click', function (event) {
        if (event.target === dialog || event.target === stage) { dialog.close(); }
      });
      dialog.addEventListener('close', function () {
        root.classList.remove('qo-lightbox-open');
        big.removeAttribute('src');
      });
      document.body.appendChild(dialog);
    }

    Array.prototype.forEach.call(shots, function (img) {
      var caption = img.parentNode.querySelector('em');
      var text = caption ? caption.textContent : img.alt;
      var link = document.createElement('a');
      link.href = img.src;
      link.className = 'qo-shot-link';
      link.setAttribute('aria-label', 'Open a larger picture: ' + text);
      img.parentNode.insertBefore(link, img);
      link.appendChild(img);
      if (typeof window.HTMLDialogElement !== 'function') { return; }
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', function (event) {
        // A new tab or window stays possible.
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) { return; }
        event.preventDefault();
        if (!dialog) { build(); }
        note.textContent = text;
        big.alt = img.alt;
        // Pictures wider than 1600 are taken at twice the size, to be sharp.
        // The size comes from the article: a picture still loading has none.
        var full = Number(img.getAttribute('width')) || img.naturalWidth;
        var width = full > 1600 ? full / 2 : full;
        big.style.setProperty('--qo-actual', width + 'px');
        big.src = img.src;
        root.classList.add('qo-lightbox-open');
        dialog.showModal();
        // On a phone, fitting the screen would show it no larger than before.
        setActual(window.innerWidth < 640 && width > window.innerWidth);
      });
    });
  }

  function ready() {
    pictures();

    statusEl = document.createElement('div');
    statusEl.id = 'qo-status';
    statusEl.className = 'qo-sr-only';
    statusEl.setAttribute('role', 'status');
    statusEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(statusEl);

    // The menu button on small screens: say whether the menu is open.
    var menuButton = document.getElementById('menu-button');
    if (menuButton) {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.addEventListener('click', function () {
        window.setTimeout(function () {
          menuButton.setAttribute('aria-expanded', menuButton.classList.contains('nav-open') ? 'true' : 'false');
          menuButton.removeAttribute('aria-pressed');
        }, 0);
      });
    }

    // The theme's copy button on code examples changes only its icon.
    document.addEventListener('click', function (e) {
      var button = e.target && e.target.closest ? e.target.closest('.highlighter-rouge > button, figure.highlight > button') : null;
      if (button) { announce('Code copied'); }
    });

    var toggle = document.getElementById('qo-theme-toggle');
    if (toggle) {
      syncToggle(toggle);
      toggle.addEventListener('click', function () {
        var dark = !isDark();
        applyTheme(dark);
        try { window.localStorage.setItem(KEY, dark ? 'dark' : 'light'); } catch (e) {}
        syncToggle(toggle);
      });
    }

    var openers = document.querySelectorAll('[data-qo-open-search]');
    var header = document.getElementById('main-header');
    var input = document.getElementById('search-input');
    Array.prototype.forEach.call(openers, function (opener) {
      opener.addEventListener('click', function () {
        if (!input) { return; }
        if (header) { header.classList.add('nav-open'); }
        window.scrollTo(0, 0);
        input.focus();
      });
    });

    // A table too wide for the screen scrolls sideways; make that reachable
    // from the keyboard and announce it.
    // Code examples too wide for the screen are treated the same way.
    function markWideTables() {
      var wrappers = document.querySelectorAll('.table-wrapper, .main-content div.highlight');
      var counts = { code: 0, table: 0 };
      Array.prototype.forEach.call(wrappers, function (wrapper) {
        var code = wrapper.classList.contains('highlight');
        var n = ++counts[code ? 'code' : 'table'];
        if (wrapper.scrollWidth > wrapper.clientWidth + 1) {
          wrapper.setAttribute('tabindex', '0');
          wrapper.setAttribute('role', 'region');
          // Each label is different, so the regions can be told apart.
          wrapper.setAttribute('aria-label', code ? 'Code example ' + n + '. Scroll sideways to see all of it.' : 'Table ' + n + '. Scroll sideways to see all columns.');
        } else if (wrapper.getAttribute('role') === 'region') {
          wrapper.removeAttribute('tabindex');
          wrapper.removeAttribute('role');
          wrapper.removeAttribute('aria-label');
        }
      });
    }
    // Comparison tables whose top-left cell is empty: that cell is not a
    // header, and the first cell of each row names the row. Mark them so,
    // which screen readers announce with each value.
    each(document.querySelectorAll('.main-content table'), function (table) {
      var head = table.querySelector('thead tr');
      if (!head) { return; }
      each(head.querySelectorAll('th'), function (th) { th.setAttribute('scope', 'col'); });
      var corner = head.firstElementChild;
      if (!corner || corner.tagName !== 'TH' || corner.textContent.trim() !== '') { return; }
      var td = document.createElement('td');
      td.className = corner.className;
      head.replaceChild(td, corner);
      each(table.querySelectorAll('tbody tr'), function (row) {
        var first = row.firstElementChild;
        if (!first || first.tagName !== 'TD') { return; }
        var th = document.createElement('th');
        th.setAttribute('scope', 'row');
        th.className = first.className;
        if (first.getAttribute('style')) { th.setAttribute('style', first.getAttribute('style')); }
        while (first.firstChild) { th.appendChild(first.firstChild); }
        row.replaceChild(th, first);
      });
    });

    markWideTables();
    window.addEventListener('resize', markWideTables);

    var nav = document.getElementById('site-nav');
    if (nav && nav.classList.contains('qo-nav')) {
      initMenu(nav);
      initSearchLabels(nav);
    }

    var keys = document.querySelector('.qo-hero-search-keys kbd');
    if (keys && /Mac|iPhone|iPad/.test(window.navigator.platform || '')) {
      keys.textContent = '⌘';
    }
  }

  // ------------------------------------------------------------ Side menu
  // Sections and groups fold. The page is built with the current section and
  // group already open (and, without JavaScript, every group open); this adds
  // the buttons and remembers what the reader opened or closed for the rest
  // of the browser session (sessionStorage only, no cookies).

  var MENU_KEY = 'qo-kb-menu';
  var CHEVRON = '<svg class="qo-icon qo-nav-chevron" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 6l6 6-6 6"/></svg>';

  function each(list, fn) {
    Array.prototype.forEach.call(list, fn);
  }

  function readMenu() {
    try { return JSON.parse(window.sessionStorage.getItem(MENU_KEY)) || {}; } catch (e) { return {}; }
  }

  function saveMenu(id, open) {
    var state = readMenu();
    state[id] = open ? 1 : 0;
    try { window.sessionStorage.setItem(MENU_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function foldable(item, button, state) {
    if (!item.classList.contains('is-current') && Object.prototype.hasOwnProperty.call(state, item.id)) {
      item.classList.toggle('is-open', !!state[item.id]);
    }
    button.setAttribute('aria-expanded', item.classList.contains('is-open') ? 'true' : 'false');
    button.addEventListener('click', function (e) {
      e.preventDefault();
      var open = item.classList.toggle('is-open');
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      saveMenu(item.id, open);
    });
  }

  function initMenu(nav) {
    var state = readMenu();

    each(nav.querySelectorAll('.qo-nav-group'), function (group) {
      var head = group.querySelector('.qo-nav-group-head');
      var list = group.querySelector('.qo-nav-items');
      if (!head || !list || head.tagName === 'BUTTON') { return; }
      var button = document.createElement('button');
      button.type = 'button';
      button.className = head.className + ' qo-nav-toggle';
      button.id = head.id;
      while (head.firstChild) { button.appendChild(head.firstChild); }
      button.insertAdjacentHTML('beforeend', CHEVRON);
      button.setAttribute('aria-controls', list.id);
      head.parentNode.replaceChild(button, head);
      foldable(group, button, state);
    });

    each(nav.querySelectorAll('.qo-nav-section'), function (section) {
      var button = section.querySelector('.qo-nav-section-toggle');
      if (button) { foldable(section, button, state); }
    });
  }

  // ------------------------------------------------------------ Search
  // Each search result is labelled with the section and group it belongs to,
  // read from the side menu, so a reader can tell two similar titles apart.

  function initSearchLabels(nav) {
    var results = document.getElementById('search-results');
    if (!results || !window.MutationObserver) { return; }
    var where = {};

    each(nav.querySelectorAll('.qo-nav-section'), function (section) {
      var title = section.querySelector('.qo-nav-section-title');
      var icon = section.querySelector('.qo-nav-section-icon');
      var sectionLink = section.querySelector('.qo-nav-section-link');
      var info = { section: title ? title.textContent : '', group: '', icon: icon ? icon.innerHTML : '' };
      if (sectionLink) { where[sectionLink.getAttribute('href') || window.location.pathname] = info; }
      each(section.querySelectorAll('.qo-nav-group'), function (group) {
        var groupTitle = group.querySelector('.qo-nav-group-title');
        each(group.querySelectorAll('a.qo-nav-link'), function (link) {
          // The theme removes the address from the link to the page being read.
          where[link.getAttribute('href') || window.location.pathname] = {
            section: info.section,
            group: groupTitle ? groupTitle.textContent : '',
            icon: info.icon
          };
        });
      });
    });

    function label() {
      each(results.querySelectorAll('.search-result'), function (result) {
        var title = result.querySelector('.search-result-title');
        if (!title || title.querySelector('.qo-search-where')) { return; }
        var info = where[(result.getAttribute('href') || '').split('#')[0]];
        if (!info) { return; }
        var tag = document.createElement('span');
        tag.className = 'qo-search-where';
        tag.innerHTML = info.icon;
        var text = document.createElement('span');
        text.textContent = info.group ? info.section + ' › ' + info.group : info.section;
        tag.appendChild(text);
        title.insertBefore(tag, title.firstChild);
      });
    }

    // Say how many results there are, a moment after typing stops.
    var input = document.getElementById('search-input');
    var countTimer = null;
    var lastCount = '';
    function count() {
      window.clearTimeout(countTimer);
      countTimer = window.setTimeout(function () {
        if (!input || !input.value.trim() || document.activeElement !== input) { lastCount = ''; return; }
        var n = results.querySelectorAll('.search-result').length;
        var message = n === 0 ? 'No results' : (n === 1 ? '1 result' : n + ' results');
        if (message !== lastCount) { lastCount = message; announce(message); }
      }, 700);
    }

    new window.MutationObserver(function () { label(); count(); }).observe(results, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready);
  } else {
    ready();
  }
}());
