(function(root){
'use strict';
// Internal monetary values are treated as approximate USD-equivalent units for display only.
// Fixed illustrative units per USD, not live rates or purchasing-power conversion.
var rates=root.L2_CONFIG?root.L2_CONFIG.moneyRates:require('./config.js').moneyRates;
function fmtMoney(value,currency){var code=rates[currency]?currency:'USD';return new Intl.NumberFormat('en-US',{style:'currency',currency:code,maximumFractionDigits:0}).format((Number(value)||0)*rates[code]);}
function wheelResult(s){return s.country;}
function certificate(s){return String(s.country.id).toUpperCase()+'-'+s.birthYear+'-'+String((s.seed>>>0)%1000000).padStart(6,'0');}
function speed(mode,life,minutes){var desired=(mode==='live'?48:1)*life/(minutes*60),steps=[1,2,4,8,12,16];return steps.reduce(function(a,b){return Math.abs(Math.log(b/desired))<Math.abs(Math.log(a/desired))?b:a;});}
var api={rates:rates,fmtMoney:fmtMoney,wheelResult:wheelResult,certificate:certificate,speed:speed};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.L2Birth=api;
})(typeof window!=='undefined'?window:globalThis);
