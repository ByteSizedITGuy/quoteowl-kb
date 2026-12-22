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

  function ready() {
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
    function markWideTables() {
      var wrappers = document.querySelectorAll('.table-wrapper');
      Array.prototype.forEach.call(wrappers, function (wrapper) {
        if (wrapper.scrollWidth > wrapper.clientWidth + 1) {
          wrapper.setAttribute('tabindex', '0');
          wrapper.setAttribute('role', 'region');
          wrapper.setAttribute('aria-label', 'Table. Scroll sideways to see all columns.');
        } else if (wrapper.getAttribute('role') === 'region') {
          wrapper.removeAttribute('tabindex');
          wrapper.removeAttribute('role');
          wrapper.removeAttribute('aria-label');
        }
      });
    }
    markWideTables();
    window.addEventListener('resize', markWideTables);

    var keys = document.querySelector('.qo-hero-search-keys kbd');
    if (keys && /Mac|iPhone|iPad/.test(window.navigator.platform || '')) {
      keys.textContent = '⌘';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready);
  } else {
    ready();
  }
}());
