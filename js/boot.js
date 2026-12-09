(function () {
  'use strict';
  var langs = ['zh', 'en', 'ko', 'ja'];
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
  function applyCountriesOverlay() {
    if (window.L2_COUNTRY_NAMES && window.L2ApplyI18n && window.L2_COUNTRIES) {
      window.L2ApplyI18n.applyCountries(window.L2_COUNTRIES, window.L2_COUNTRY_NAMES.names || {});
    }
  }
  function applyEventsOverlay() {
    if (lang === 'en' && window.L2_EVENTS_EN && window.L2ApplyI18n && window.L2_EVENTS) {
      window.L2ApplyI18n.applyEvents(window.L2_EVENTS, window.L2_EVENTS_EN);
    }
  }

  var chain = Promise.resolve();
  function step(src, optional, after) {
    chain = chain.then(function () { return load(src, optional); }).then(function (ok) { if (after) after(ok); });
  }

  step('js/config.js');
  step('js/i18n.js');
  step('js/lang/apply-i18n.js');
  step('js/lang/ui-' + lang + '.js', true, function (ok) {
    if (!ok && lang !== 'zh') return load('js/lang/ui-zh.js', true);
  });
  step('js/data-countries.js');
  if (lang !== 'zh') step('js/lang/countries-' + lang + '.js', true, applyCountriesOverlay);
  step('js/data-events.js');
  if (lang === 'en') step('js/lang/events-en.js', true, applyEventsOverlay);
  if (lang === 'en') step('js/lang/engine-en.js', true);
  step('js/engine.js');
  step('js/pixel.js');
  step('js/river.js');
  step('js/api.js');
  step('js/memorial.js');
  step('js/share.js');
  step('js/app.js');
  chain.then(function () {
    if (window.L2I18n) window.L2I18n.applyStatic();
  });
})();
