(function(root){
  'use strict';
  function create(storage) {
    var key='life2.lives.v2', memory=[], storageWorks=!!storage;
    function read(){if(storageWorks){try {var v=storage.getItem(key); return v ? JSON.parse(v) : []; } catch(e){storageWorks=false;}} return memory.slice();}
    function write(rows){memory=rows.slice(); if(storageWorks){try {storage.setItem(key,JSON.stringify(rows));} catch(e){storageWorks=false;}}}
    function all(){return read().map(function(r){if(!r.source) r.source='local'; return r;});}
    function notify(){if(root && root.dispatchEvent) root.dispatchEvent(new Event('memorial-update'));}
    function remote(){return root && root.L2Api;}
    function syncRemote(){var api=remote(); if(!api) return Promise.resolve(false); return api.available().then(function(ok){if(!ok) return false; return api.list({limit:60}).then(function(data){var rows=read(); (data.lives||[]).forEach(function(item){var index=rows.findIndex(function(r){return r.id===item.id || r.remoteId===item.id;}); var incoming=Object.assign({},item,{remoteId:item.id,source:'remote',arcs:Array.isArray(item.arcs)?item.arcs:[],messages:Array.isArray(item.messages)?item.messages:[]}); if(index<0) rows.push(incoming); else {var old=rows[index]; rows[index]=Object.assign({},old,incoming,{id:old.id,source:old.source||'local',pending:false});}}); write(rows); return true;});}).catch(function(){return false;});}
    function save(record){var rows=read(), copy=Object.assign({},record); copy.source=copy.source||'local'; copy.ts=copy.ts == null ? Date.now() : copy.ts; copy.id=copy.id || String(copy.seed == null ? 'life' : copy.seed)+'-'+copy.ts; copy.candles=Number(copy.candles)||0; copy.messages=Array.isArray(copy.messages)?copy.messages.slice():[]; copy.keyMoments=(copy.keyMoments||[]).slice().sort(function(a,b){return Number(b.kind==='echo'||b.kind==='choice')-Number(a.kind==='echo'||a.kind==='choice');}).slice(0,8); copy.arcs=copy.arcs||[]; copy.looseEnds=copy.looseEnds||[]; copy.epitaph=copy.epitaph||makeEpitaph(copy); var index=rows.findIndex(function(r){return r.seed===copy.seed && r.ts===copy.ts;}); if(index>=0) rows[index]=copy; else rows.push(copy); write(rows.slice(-60)); if(!copy.preset && !copy.remoteId && remote()){copy.pending=true; change(copy.id,function(r){r.pending=true;}); var localId=copy.id; remote().available().then(function(ok){if(!ok) return; return remote().submit(copy).then(function(result){change(localId,function(r){r.remoteId=result.id; r.pending=false;}); notify();});}).catch(function(){});} return copy;}
    function get(id){return read().find(function(r){return r.id===id;}) || null;}
    function change(id, fn){var rows=read(), r=rows.find(function(x){return x.id===id;}); if(!r) return null; var result=fn(r); write(rows); return result;}
    function addCandle(id){var record=get(id), n=change(id,function(r){return r.candles=(Number(r.candles)||0)+1;}); if(record && record.remoteId && remote()) remote().candle(record.remoteId).then(function(result){change(id,function(r){r.candles=result.candles;});notify();}).catch(function(){}); return n;}
    function addMessage(id,text){var record=get(id), message=change(id,function(r){r.messages=r.messages||[]; var m={text:String(text == null?'':text).slice(0,120),ts:Date.now()}; r.messages.push(m); return m;}); if(record && record.remoteId && remote() && message) remote().message(record.remoteId,message.text).then(function(result){change(id,function(r){r.messages=result.messages;});notify();}).catch(function(){}); return message;}
    function random(rng){var rows=read(); if(!rows.length) return null; var n=typeof rng==='function'?rng():Math.random(); return rows[Math.max(0,Math.min(rows.length-1,Math.floor(n*rows.length)))];}
    function makeEpitaph(r){var grain=r.grain && r.grain.name || '平常'; var work=r.occupation || r.job || '日常'; return '在'+work+'的岁月里，留下了“'+grain+'”的纹理；'+(r.deathCause ? '最后因'+r.deathCause+'告别。' : '故事在这里轻轻落笔。');}
    function seedPresets(){if(read().length) return all(); var lives=[
      ['林遥','china','中国',1954,82,'伴根静明予','past','在雨后修好了家门口的木桥。','把一袋种子交给了邻居。'],
      ['Amara','kenya','肯尼亚',1978,75,'伴风澜今予','now','第一次独自赶到集市卖画。','为村里的孩子留下一间读书屋。'],
      ['Elena','italy','意大利',1962,88,'业根静明予','past','在面包房学会了母亲的手艺。','退休后每天给街角送一篮面包。'],
      ['Sora','japan','日本',2052,91,'业风澜明取','future','在远程实验室见到了新的同事。','带着家人看了重建后的海岸。'],
      ['Nadia','canada','加拿大',1990,79,'伴风静今予','now','搬家那天，朋友们一起唱了歌。','在冬天为陌生人织了一条围巾。'],
      ['Ravi','india','印度',2058,86,'业根澜明予','future','参与了社区的雨水收集计划。','把修好的收音机送回老邻居家。']
    ]; lives.forEach(function(v,i){save({id:'preset-'+i,ts:1000+i,name:v[0],gender:'',countryId:v[1],countryName:v[2],birthYear:v[3],deathAge:v[4],deathCause:'寿终',era:v[6],generation:1,grain:{name:v[5],desc:'一生的选择留下了独有的纹理。'},seed:7100+i,stage:'memorial',keyMoments:[{age:20,text:v[7],kind:'choice'},{age:55,text:v[8],kind:'echo'}],arcs:[],looseEnds:[],candles:i+1,messages:[],preset:true});}); return all();}
    return {all:all,syncRemote:syncRemote,save:save,get:get,addCandle:addCandle,addMessage:addMessage,random:random,clear:function(){write([]);},seedPresets:seedPresets,makeEpitaph:makeEpitaph};
  }
  var storage=null; try {if(root && root.localStorage) storage=root.localStorage;} catch(e){} var api=create(storage); api.create=create; if(typeof module!=='undefined' && module.exports) module.exports=api; if(root) root.L2Memorial=api;
})(typeof window !== 'undefined'?window:null);
