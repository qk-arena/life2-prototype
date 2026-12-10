(function(root){
'use strict';
// UN World Population Prospects approximate annual rates, matching the population display's net 2.4/s.
function counts(elapsedMs){var seconds=Math.max(0,elapsedMs)/1000;return {births:Math.floor(seconds*4.2),deaths:Math.floor(seconds*1.8)};}
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function featured(rows){return rows.filter(function(r){return !r.preset&&(r.id||r.remoteId);}).slice().sort(function(a,b){return (Number(b.candles)||0)-(Number(a.candles)||0)||(Number(b.ts)||0)-(Number(a.ts)||0);}).slice(0,5);}
function featuredHTML(rows){return rows.map(function(r){return '<a class="lobby-card" href="#/m/'+encodeURIComponent(r.remoteId||r.id)+'"><strong>'+esc(r.name)+'</strong><span>'+esc(r.countryName)+'</span><span>🕯 '+esc(r.candles||0)+'</span></a>';}).join('');}
var api={counts:counts,featured:featured,featuredHTML:featuredHTML};if(typeof module!=='undefined')module.exports=api;else root.L2Lobby=api;
})(typeof window!=='undefined'?window:globalThis);
