(function(root,factory){if(typeof module!=='undefined'&&module.exports)module.exports=factory();else root.L2ApplyI18n=factory();})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
function applyCountries(countries,names){countries.forEach(c=>{if(Object.prototype.hasOwnProperty.call(names,c.id))c.name=names[c.id];});return countries;}
function applyEvents(events,dict){events.forEach(event=>{const entry=dict[event.id];if(!entry)return;if(typeof entry.t==='string')event.text=entry.t;if(entry.source&&event.source)event.source={...event.source,...entry.source};if(Array.isArray(entry.c)&&Array.isArray(event.choices))event.choices.forEach((choice,i)=>{if(typeof entry.c[i]==='string')choice.text=entry.c[i];});});return events;}
return {applyCountries,applyEvents};});
