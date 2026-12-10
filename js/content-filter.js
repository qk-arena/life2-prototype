(function(root,factory){if(typeof module!=='undefined'&&module.exports)module.exports=factory();else root.L2ContentFilter=factory();})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
function enabled(){try{return localStorage.getItem('life2.contentFilter')==='1';}catch(e){return false;}}
function humId(id,on){return on&&id==='hum_01'?'hum_03':id;}
const causeMappings=[
 {zh:'自杀',en:'Suicide',soft:{zh:'在长期的低谷后离世',en:'died after a long period of struggle'}},
 {zh:'交通事故',en:'Traffic accident',soft:{zh:'因交通意外离世',en:'died following a traffic accident'}},
 {zh:'工伤',en:'Workplace injury',soft:{zh:'因工作中的意外离世',en:'died following a workplace injury'}}
];
function softenCause(value,lang,on){if(!on)return value;const row=causeMappings.find(r=>r.zh===value||r.en.toLowerCase()===String(value).toLowerCase());return row?row.soft[lang==='en'?'en':'zh']:value;}
function eventPool(events,on){const replacements=new Map(events.filter(e=>e.lightOf).map(e=>[e.lightOf,e]));return events.filter(e=>!e.lightOf).map(e=>on&&(e.tags||[]).includes('heavy')?replacements.get(e.id):e).filter(Boolean);}
return {enabled:enabled,humId:humId,cause:softenCause,softenCause:softenCause,causeMappings:causeMappings,eventPool:eventPool};
});
