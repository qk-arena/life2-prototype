(function(root){'use strict';
const langs=['zh','en','ko','ja'];
function lang(){let value;try{value=root.localStorage.getItem('life2.lang');}catch(e){}return langs.includes(value)?value:'zh';}
function setLang(value){if(!langs.includes(value))return;try{root.localStorage.setItem('life2.lang',value);}catch(e){}root.location.reload();}
function t(key,vars){const dictionaries=root.L2_LOCALES||{},value=(dictionaries[lang()]||{})[key]??(dictionaries.zh||{})[key]??key;return String(value).replace(/\{([^{}]+)\}/g,(match,name)=>vars&&Object.prototype.hasOwnProperty.call(vars,name)?String(vars[name]):match);}
function applyStatic(){root.document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});root.document.querySelectorAll('[data-i18n-ph]').forEach(el=>{el.placeholder=t(el.dataset.i18nPh);});}
root.L2I18n={langs,lang,setLang,t,applyStatic};
})(window);
