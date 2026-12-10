(function () {
  'use strict';
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(function () {});
  try { document.documentElement.dataset.theme = localStorage.getItem('life2.theme') || 'light'; document.documentElement.dataset.font = localStorage.getItem('life2.font') || 'normal'; } catch (_) {}
  var langs = ['en', 'ko', 'ja', 'zh-Hant', 'zh', 'vi', 'fr', 'th', 'es', 'de', 'pt', 'ru', 'tr', 'id', 'it', 'ar', 'fa', 'uk', 'pl', 'hi', 'cs'];
  var lang = 'zh';
  try { var saved = window.localStorage.getItem('life2.lang'); if (langs.indexOf(saved) >= 0) lang = saved; } catch (e) {}
  window.L2_LANG = lang;

  function load(src, optional) {
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { resolve(true); };
      s.onerror = function () { resolve(optional ? false : false); };
      document.head.appendChild(s);
    });
  }
  var suffix = lang.toLowerCase();
  var eventsName = 'L2_EVENTS_' + lang.toUpperCase().replace(/-/g, '_');
  function applyDir() {
    var meta = window.L2_LANG_META || {};
    var entry = meta[lang] || (lang === 'zh' && meta['zh-Hans']);
    document.documentElement.dir = (entry && entry.dir) || 'ltr';
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
  }
  function applyCountriesOverlay() {
    if (window.L2_COUNTRY_NAMES && window.L2ApplyI18n && window.L2_COUNTRIES) {
      window.L2ApplyI18n.applyCountries(window.L2_COUNTRIES, window.L2_COUNTRY_NAMES.names || {});
    }
  }
  function applyEventsOverlay() {
    if (window[eventsName] && window.L2ApplyI18n && window.L2_EVENTS) {
      window.L2ApplyI18n.applyEvents(window.L2_EVENTS, window[eventsName]);
    }
  }

  var chain = Promise.resolve();
  function step(src, optional, after) {
    chain = chain.then(function () { return load(src, optional); }).then(function (ok) { if (after) return after(ok); });
  }

  step('js/config.js');
  step('js/entitlements.js');
  step('js/decor.js');
  step('js/keepsake.js');
  step('js/deep.js');
  step('js/recap.js');
  step('js/show-state.js');
  step('js/show.js');
  step('js/birth-utils.js');
  step('js/decision-peek.js');
  step('js/amt.js');
  step('js/content-filter.js');
  step('js/i18n.js');
  step('js/lang/lang-meta.js', false, applyDir);
  step('js/lang/apply-i18n.js');
  step('js/lang/ui-' + suffix + '.js', true, function (ok) {
    if (!ok && lang !== 'zh') return load('js/lang/ui-zh.js', true);
  });
  step('js/data-countries.js');
  if (lang !== 'zh') step('js/lang/countries-' + suffix + '.js', true, applyCountriesOverlay);
  step('js/data-events.js');
  step('js/data-hum.js');
  if (lang !== 'zh') step('js/lang/events-' + suffix + '.js', true, applyEventsOverlay);
  if (lang !== 'zh') step('js/lang/engine-' + suffix + '.js', true);
  step('js/engine.js');
  step('js/pixel.js');
  step('js/river.js');
  step('js/api.js');
  step('js/data-jobs.js');
  step('js/memorial.js');
  step('js/share.js');
  step('js/story.js');
  step('js/live.js');
  step('js/record-fields.js');
  step('js/film.js');
  step('js/wishes.js');
  step('js/room.js');
  step('js/music.js');
  step('js/themes.js');
  step('js/lobby.js');
  step('js/gift.js');
  step('js/past.js');
  step('js/village.js');
  step('js/platform.js');
  step('js/education-core.js');
  step('js/education-pages.js');
  step('js/life2-sdk.js');
  step('js/ecosystem-pages.js');
  step('js/app.js');
  step('js/batch1d.js');
  chain.then(function () {
    if (window.L2I18n) window.L2I18n.applyStatic();
    applyDir();
  });
})();
