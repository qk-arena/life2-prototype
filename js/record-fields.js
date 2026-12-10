(function(root){
  'use strict';
  function recordFields(s){
    s=s||{};
    var years=new Map();
    (Array.isArray(s.yearSnapshots)?s.yearSnapshots:[]).forEach(function(x){
      if(x && Number.isFinite(x.age) && Number.isFinite(x.h)) years.set(Math.round(x.age),Math.round(x.h));
    });
    var happyYears=Array.from(years.entries()).sort(function(a,b){return a[0]-b[0];});
    var axes={};
    ((s.grain&&Array.isArray(s.grain.axes))?s.grain.axes:[]).forEach(function(a){
      if(a && a.key && Number.isFinite(a.va) && Number.isFinite(a.vb)) axes[a.key]={va:a.va,vb:a.vb};
    });
    var highest=null,lowest=null;
    happyYears.forEach(function(x){if(!highest||x[1]>highest[1])highest=x;if(!lowest||x[1]<lowest[1])lowest=x;});
    var companions=(Array.isArray(s.companions)?s.companions:[]).map(function(c){
      return {name:c.name||'',countryId:c.country&&c.country.id||'',country:c.country&&c.country.name||'',deathAge:c.deathAge==null?null:c.deathAge,deathCause:c.deathCause||'',alive:!c.dead,summary:c.dead?(c.stats&&c.stats.lifeSummary||''):(root&&root.L2_LANG==='zh'?'仍在世':'Still alive')};
    });
    return {happyYears:happyYears,grainAxes:axes,companionsEnd:companions,albumFrames:Array.isArray(s.albumFrames)?s.albumFrames.slice():[],statsPeak:{highestAge:highest?highest[0]:null,lowestAge:lowest?lowest[0]:null}};
  }
  if(typeof module!=='undefined'&&module.exports)module.exports=recordFields;
  if(root)root.L2RecordFields=recordFields;
})(typeof window!=='undefined'?window:null);
