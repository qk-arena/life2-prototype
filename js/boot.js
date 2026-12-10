(function () {
  'use strict';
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
  step('js/i18n.js');
  step('js/lang/lang-meta.js', false, applyDir);
  step('js/lang/apply-i18n.js');
  step('js/lang/ui-' + suffix + '.js', true, function (ok) {
    if (!ok && lang !== 'zh') return load('js/lang/ui-zh.js', true);
  });
  step('js/data-countries.js');
  if (lang !== 'zh') step('js/lang/countries-' + suffix + '.js', true, applyCountriesOverlay);
  step('js/data-events.js');
  if (lang !== 'zh') step('js/lang/events-' + suffix + '.js', true, applyEventsOverlay);
  if (lang !== 'zh') step('js/lang/engine-' + suffix + '.js', true);
  step('js/engine.js');
  step('js/pixel.js');
  step('js/river.js');
  step('js/api.js');
  step('js/memorial.js');
  step('js/share.js');
  step('js/app.js');
  chain.then(function () {
    if (window.L2I18n) window.L2I18n.applyStatic();
    applyDir();
  });
})();
