(function(root){
  'use strict';
  function create(storage) {
    var key='life2.lives.v4', memory=[], storageWorks=!!storage;
    function read(){if(storageWorks){try {var v=storage.getItem(key); return v ? JSON.parse(v) : []; } catch(e){storageWorks=false;}} return memory.slice();}
    function write(rows){memory=rows.slice(); if(storageWorks){try {storage.setItem(key,JSON.stringify(rows));} catch(e){storageWorks=false;}}}
    function all(){return read().map(function(r){if(!r.source) r.source=r.preset?'preset':'local'; return r;});}
    function notify(){if(root && root.dispatchEvent) root.dispatchEvent(new Event('memorial-update'));}
    function remote(){return root && root.L2Api;}
    function syncRemote(){var api=remote(); if(!api) return Promise.resolve(false); return api.available().then(function(ok){if(!ok) return false; return api.list({limit:60}).then(function(data){var rows=read(); (data.lives||[]).forEach(function(item){var index=rows.findIndex(function(r){return r.id===item.id || r.remoteId===item.id;}); var incoming=Object.assign({},item,{remoteId:item.id,source:'remote',arcs:Array.isArray(item.arcs)?item.arcs:[],messages:Array.isArray(item.messages)?item.messages:[]}); if(index<0) rows.push(incoming); else {var old=rows[index]; rows[index]=Object.assign({},old,incoming,{id:old.id,source:old.source||'local',pending:false,candles:Math.max(Number(old.candles)||0,Number(incoming.candles)||0),messages:(old.messages||[]).length>incoming.messages.length?old.messages:incoming.messages});}}); write(rows); return true;});}).catch(function(){return false;});}
    function save(record){var rows=read(), copy=Object.assign({},record); copy.source=copy.source||(copy.preset?'preset':'local'); copy.ts=copy.ts == null ? Date.now() : copy.ts; copy.id=copy.id || String(copy.seed == null ? 'life' : copy.seed)+'-'+copy.ts; copy.candles=Number(copy.candles)||0; copy.messages=Array.isArray(copy.messages)?copy.messages.slice():[]; copy.keyMoments=(copy.keyMoments||[]).slice().sort(function(a,b){return Number(b.kind==='family-death')-Number(a.kind==='family-death') || Number(b.kind==='echo'||b.kind==='choice')-Number(a.kind==='echo'||a.kind==='choice');}).slice(0,8); copy.arcs=copy.arcs||[]; copy.looseEnds=copy.looseEnds||[]; copy.epitaph=copy.epitaph||makeEpitaph(copy); var index=rows.findIndex(function(r){return r.seed===copy.seed && r.ts===copy.ts;}); if(index>=0){var old=rows[index];copy.messages=(old.messages||[]).length>copy.messages.length?old.messages:copy.messages;copy.candles=Math.max(Number(old.candles)||0,copy.candles);if(!copy.farewell)copy.farewell=old.farewell;['displayTitle','displayMoment','displayCaption','memorialHidden'].forEach(function(k){if(copy[k]===undefined)copy[k]=old[k];});rows[index]=copy;} else rows.push(copy); var locals=rows.filter(function(r){return r.source!=='remote';}), retained=new Set(locals.slice(-60).map(function(r){return r.id;}));write(rows.filter(function(r){return r.source==='remote'||retained.has(r.id);})); if(!copy.preset && !copy.remoteId && remote()){copy.pending=true; change(copy.id,function(r){r.pending=true;}); var localId=copy.id; remote().available().then(function(ok){if(!ok) return; return remote().submit(copy).then(function(result){change(localId,function(r){r.remoteId=result.id; r.ownerToken=result.token; r.pending=false;}); notify();});}).catch(function(){});} return copy;}
    function removeLocal(ids){var set=new Set(ids);write(read().filter(function(r){return !(set.has(r.id)&&r.source!=='remote');}));notify();}
    function get(id){return read().find(function(r){return r.id===id;}) || null;}
    function change(id, fn){var rows=read(), r=rows.find(function(x){return x.id===id;}); if(!r) return null; var result=fn(r); write(rows); return result;}
    var candleKey='life2.candled.v1',candled=[];try{candled=JSON.parse(storage&&storage.getItem(candleKey)||'[]');if(!Array.isArray(candled))candled=[];}catch(e){candled=[];}
    function hasCandled(id){return candled.indexOf(id)>=0;}
    function addCandle(id,delivery){var record=get(id);if(hasCandled(id))return record?(Number(record.candles)||0):null;var n=change(id,function(r){return r.candles=(Number(r.candles)||0)+1;});if(record){candled.push(id);try{if(storage)storage.setItem(candleKey,JSON.stringify(candled));}catch(e){}} if(record && record.remoteId && remote()) remote().candle(record.remoteId).then(function(result){change(id,function(r){r.candles=Math.max(Number(r.candles)||0,Number(result.candles)||0);});notify();if(delivery)delivery(true);}).catch(function(){if(delivery)delivery(false);}); else if(delivery)delivery(false); return n;}
    function addMessage(id,text,delivery){var record=get(id), message=change(id,function(r){r.messages=r.messages||[]; var m={text:String(text == null?'':text).slice(0,120),ts:Date.now()}; r.messages.push(m); return m;}); if(record && record.remoteId && remote() && message) remote().message(record.remoteId,message.text).then(function(result){change(id,function(r){r.messages=result.messages;});notify();if(delivery)delivery(true);}).catch(function(){if(delivery)delivery(false);}); else if(delivery)delivery(false); return message;}
    function random(rng){var rows=read(); if(!rows.length) return null; var n=typeof rng==='function'?rng():Math.random(); return rows[Math.max(0,Math.min(rows.length-1,Math.floor(n*rows.length)))];}
    function hash(value){var h=2166136261, text=String(value); for(var i=0;i<text.length;i++){h^=text.charCodeAt(i); h=Math.imul(h,16777619);} return h>>>0;}
    function deriveOccupation(r){
      var counters=r.counters||{}, f=r.focusYears||counters.focusYears||{}, d=r.domainChoices||counters.domainChoices||{};
      var years=Number(r.employedYears != null?r.employedYears:counters.employedYears)||0, age=Number(r.deathAge != null?r.deathAge:r.age)||0;
      var labels={fisher:'渔夫',farmer:'农人',craftsman:'手艺匠人',merchant:'商贩',teacher:'教师',scholar:'学者',clerk:'职员',engineer:'工程师',official:'公职人员',artist:'艺人',homemaker:'持家者',none:'无业'};
      var jobs=typeof module!=='undefined'&&module.exports?require('./data-jobs'):root.L2_JOBS;
      if(jobs && years>0 && age>=18){
        // Education is inferred from years actually spent in the study focus, not age alone.
        var study=Number(f.study)||0, education=study>=8?2:study>=3?1:0, pct=Number(r.incomePct)||0, hobbies=r.hobbies||{};
        var available=jobs.filter(function(j){var c=j.conditions, h=c.hobby;return age>=c.minAge && education>=c.education && pct>=j.incomePct[0] && pct<=j.incomePct[1] && (!h || (hobbies[h.id]&&hobbies[h.id].level>=h.level));});
        if(available.length){var preferred=available.filter(function(j){var h=j.conditions.hobby;return h&&hobbies[h.id].level>=h.level;});var base=available.filter(function(j){return !j.conditions.hobby;});var region=(r.country&&r.country.region)||r.countryId||'';var choices=preferred.length?preferred:base;var focusIndustry={art:'artist',reading:'scholar',study:'teacher',exercise:'official',housework:'homemaker',care:'homemaker',work:'merchant'};var top=Object.keys(f).sort(function(a,b){return f[b]-f[a];})[0];var aligned=choices.filter(function(j){return j.industry===focusIndustry[top]||(top==='study'&&j.industry==='engineer')||(!r.urban&&j.industry==='farmer');});if(aligned.length)choices=aligned;var job=choices[hash(String(r.seed)+'|'+region+'|'+(r.urban?'urban':'rural'))%choices.length];return {id:job.id,label:!root||!root.L2_LANG||root.L2_LANG==='zh'?job.zh:job.en,industry:job.industry,action:job.action,years:years,concrete:true};}
      }
      var id, candidates=[], total=Object.keys(f).reduce(function(n,k){return n+(Number(f[k])||0);},0)||1;
      function n(k){return Number(f[k])||0;}
      if(years===0 && age>=18) id='none';
      else if(years<5) id='homemaker';
      else {
        var country=String(r.countryId||(r.country&&r.country.id)||'').toLowerCase();
        if(!r.urban && /^(id|indonesia|ph|philippines|jp|japan|vn|vietnam|gb|uk|nl|netherlands)$/.test(country) && n('work')/total<0.3) candidates.push('fisher');
        if(!r.urban && (n('housework')+n('care'))/total>=0.2) candidates.push('farmer');
        if(n('art')>0 && n('art')>=Math.max(n('work'),n('study'),n('reading'),n('care'),n('housework'))) candidates.push('artist');
        if(n('study')+n('reading')>0 && n('study')+n('reading')>=Math.max(n('work'),n('art'),n('care')+n('housework')) && Number(r.sm)>=60) candidates.push('scholar','teacher');
        if(r.urban && Number(d.career)>=3 && Number(r.incomePct)>=75) candidates.push('engineer','official');
        candidates=candidates.concat(r.urban?['clerk','merchant','craftsman']:['farmer','craftsman','merchant']);
        id=candidates[hash(String(r.seed)+'|'+(r.name||''))%candidates.length];
      }
      return {id:id,label:labels[id],years:years};
    }
    function makeEpitaph(r){
      var h=hash(String(r.seed)+'|'+(r.name||'')), age=Number(r.deathAge)||0, exp=Number(r.lifeExp)||0, diff=Math.abs(age-exp);
      var grain=r.grain&&r.grain.name||'', occ=r.occupation||{}, years=Number(r.employedYears != null?r.employedYears:occ.years)||0;
      var arcs=(r.arcs||[]).filter(function(a){return a.choiceText||a.firedText;}).slice().sort(function(a,b){return (Number(b.firedAge)||0)-(Number(a.firedAge)||0);});
      var family=r.married?(r.spouseName?'与'+String(r.spouseName).slice(0,30)+'携手':'与伴侣携手')+(Number(r.childrenCount)>0?'，养育了'+Number(r.childrenCount)+'个孩子':'走过一生'):(h%2?'独身走过这一生':'一生独身，走出自己的路');
      var opening, compared=false;
      if(exp && age>=exp+5){opening=['比'+(r.countryName||'当地')+'人均寿命多走了 '+diff+' 年','在'+(r.countryName||'当地')+'，比人均寿命多走了 '+diff+' 年'][h%2]; compared=true;}
      else if(age<40 || (exp && age<=exp-15)){opening='只活了 '+age+' 年'+(exp?'，比当地平均少了 '+diff+' 年':''); compared=!!exp;}
      else if(years>=25 && occ.label) opening=[String(occ.label)+'的工作陪伴了'+years+'年','做了'+years+'年的'+String(occ.label)][h%2];
      else if((r.married && Number(r.childrenCount)>=2)||grain.charAt(0)==='伴') opening=family;
      else if(arcs.length) opening='曾选择“'+String(arcs[0].choiceText||arcs[0].firedText).slice(0,60)+'”，后来“'+String(arcs[0].firedText||arcs[0].choiceText).slice(0,60)+'”';
      else opening=(grain.indexOf('风')>=0 || (!grain && Number(r.q)>=4))?'脚步向远方伸展':'在熟悉的土地上扎下根';
      var middle=[]; if(opening!==family) middle.push(family);
      if(arcs.length && opening.indexOf('曾选择“')!==0) middle.push('“'+String(arcs[0].choiceText||arcs[0].firedText).slice(0,35)+'”的回响是“'+String(arcs[0].firedText||arcs[0].choiceText).slice(0,35)+'”');
      if(r.incomePct!=null && Number(r.incomePct)>=75) middle.push('曾站在同龄人前四分之一'); else if(r.incomePct!=null && Number(r.incomePct)<=20) middle.push('一生清贫');
      if(grain) middle.push('留下“'+String(grain).slice(0,30)+'”的纹理');
      var ending='因'+String(r.deathCause||'未知原因').slice(0,40)+'离世，享年'+age+'岁';
      if(!compared && exp) ending+='，'+(age===exp?'与当地平均寿命相同':(age>exp?'比当地平均多':'比当地平均少')+diff+'年');
      var result=opening+'。'+(middle.length?middle.join('；')+'。':'')+ending+'。';
      if(result.length>280){var budget=280-ending.length-2; result=(opening+'。'+middle.join('；')).slice(0,Math.max(0,budget))+'。'+ending+'。';}
      return result;
    }
    function seedPresets(){if(read().length) return all(); var lives=[
      {name:'林遥',countryId:'cn',countryName:'中国',birthYear:1954,deathAge:82,lifeExp:78,era:'past',occupation:{id:'craftsman',label:'木匠',years:44},spouseName:'阿宁',childrenNames:['小满','小舟'],incomePct:46,urban:false,q:3,grain:'伴根静明予',moments:[{age:20,kind:'choice',text:'跟随村里的木匠学做门窗。'},{age:42,kind:'event',text:'雨后修好了家门口的木桥。'},{age:67,kind:'echo',text:'徒弟带着工具回来，一起加固了木桥。'}],arc:{plantedAge:20,firedAge:67,type:'未竟之事',choiceText:'跟随木匠学做门窗',firedText:'徒弟回来一起加固木桥'}},
      {name:'Amara',countryId:'ke',countryName:'肯尼亚',birthYear:1978,deathAge:75,lifeExp:67,era:'now',occupation:{id:'artist',label:'画师',years:30},spouseName:'Kofi',childrenNames:['Asha','Imani','Baraka'],incomePct:58,urban:false,q:3,grain:'伴风澜今予',moments:[{age:23,kind:'choice',text:'第一次独自赶到集市卖画。'},{age:38,kind:'event',text:'用卖画的收入购置了孩子们的书桌。'},{age:61,kind:'echo',text:'曾经买画的邻居帮她开办村里的读书屋。'}],arc:{plantedAge:23,firedAge:61,type:'人情债',choiceText:'带着画去集市售卖',firedText:'邻居帮她开办读书屋'}},
      {name:'Elena',countryId:'it',countryName:'意大利',birthYear:1962,deathAge:88,lifeExp:83,era:'past',occupation:{id:'craftsman',label:'面包师',years:47},spouseName:'Marco',childrenNames:['Luca','Giulia'],incomePct:63,urban:true,q:3,grain:'业根静明予',moments:[{age:18,kind:'choice',text:'留在面包房向母亲学习揉面。'},{age:35,kind:'event',text:'接手街角面包房的清晨烘焙。'},{age:70,kind:'echo',text:'退休后每天给街角送一篮面包。'}],arc:{plantedAge:18,firedAge:70,type:'人情债',choiceText:'向母亲学习揉面',firedText:'退休后给街角送面包'}},
      {name:'Sora',countryId:'jp',countryName:'日本',birthYear:2052,deathAge:91,lifeExp:84,era:'future',occupation:{id:'engineer',label:'工程师',years:38},spouseName:'Haru',childrenNames:['Ren'],incomePct:81,urban:true,q:4,grain:'业风澜明取',moments:[{age:26,kind:'choice',text:'加入远程实验室的海岸修复项目。'},{age:44,kind:'event',text:'主持完成一段海岸防护设施的设计。'},{age:73,kind:'echo',text:'带着家人看了重建后的海岸。'}],arc:{plantedAge:26,firedAge:73,type:'未竟之事',choiceText:'加入海岸修复项目',firedText:'带家人看重建后的海岸'}},
      {name:'Nadia',countryId:'ca',countryName:'加拿大',birthYear:1990,deathAge:79,lifeExp:82,era:'now',occupation:{id:'teacher',label:'教师',years:33},spouseName:'',childrenNames:[],incomePct:55,urban:true,q:3,grain:'伴风静今予',moments:[{age:24,kind:'choice',text:'接受北方小城学校的教师职位。'},{age:36,kind:'event',text:'搬家那天，朋友们一起唱了歌。'},{age:62,kind:'echo',text:'一名旧学生送来冬衣，她又为陌生人织了围巾。'}],arc:{plantedAge:24,firedAge:62,type:'人情债',choiceText:'到北方小城教书',firedText:'旧学生送来冬衣'}},
      {name:'Ravi',countryId:'in',countryName:'印度',birthYear:2058,deathAge:86,lifeExp:68,era:'future',occupation:{id:'farmer',label:'农人',years:49},spouseName:'Anika',childrenNames:['Aarav','Diya','Mira','Dev'],incomePct:34,urban:false,q:2,grain:'业根澜明予',moments:[{age:25,kind:'choice',text:'参与社区的雨水收集计划。'},{age:43,kind:'event',text:'带着家人在旱季修复田边的水渠。'},{age:68,kind:'echo',text:'邻居们帮忙维护当年建起的蓄水池。'}],arc:{plantedAge:25,firedAge:68,type:'未竟之事',choiceText:'参与雨水收集计划',firedText:'邻居们维护蓄水池'}}
    ]; lives.forEach(function(v,i){save({id:'preset-'+i,ts:1000+i,name:v.name,gender:'',countryId:v.countryId,countryName:v.countryName,birthYear:v.birthYear,deathAge:v.deathAge,deathCause:'寿终',era:v.era,generation:1,grain:{name:v.grain,desc:'一生的选择留下了独有的纹理。'},seed:7100+i,stage:'memorial',occupation:v.occupation,employedYears:v.occupation.years,married:!!v.spouseName,spouseName:v.spouseName,childrenCount:v.childrenNames.length,childrenNames:v.childrenNames,incomePct:v.incomePct,netWorth:0,lifeExp:v.lifeExp,urban:v.urban,q:v.q,keyMoments:v.moments,arcs:[v.arc],looseEnds:[],candles:i+1,messages:[],preset:true});}); return all();}
    return {all:all,update:function(id,fields){change(id,function(r){if(!Object.prototype.hasOwnProperty.call(fields,'keepSynced'))r.keepSynced=false;Object.assign(r,fields);});notify();},merge:function(records){var rows=read(), ids=new Set(rows.map(function(r){return r.id;}));records.forEach(function(r){if(r && typeof r.id==='string' && !ids.has(r.id)){rows.push(r);ids.add(r.id);}});write(rows);notify();},removeLocal:removeLocal,syncRemote:syncRemote,save:save,get:get,addCandle:addCandle,hasCandled:hasCandled,addMessage:addMessage,random:random,clear:function(){write([]);},seedPresets:seedPresets,makeEpitaph:makeEpitaph,deriveOccupation:deriveOccupation};
  }
  var storage=null; try {if(root && root.localStorage) storage=root.localStorage;} catch(e){} var api=create(storage); api.create=create; if(typeof module!=='undefined' && module.exports) module.exports=api; if(root) root.L2Memorial=api;
})(typeof window !== 'undefined'?window:null);
