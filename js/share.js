(function(root){
  'use strict';
  function grain(r){return typeof r.grain==='string'?r.grain:(r.grain&&r.grain.name)||'';}
  function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function years(r){return String(r.birthYear==null?'':r.birthYear)+' — '+(r.birthYear!=null&&r.deathAge!=null?Number(r.birthYear)+Number(r.deathAge):'');}
  function makeCard(r){
    var canvas=document.createElement('canvas'); canvas.width=1080; canvas.height=1350;
    var c=canvas.getContext('2d'); c.fillStyle='#F5F0E6'; c.fillRect(0,0,1080,1350);
    c.strokeStyle='#C9A959';c.lineWidth=2;c.strokeRect(28,28,1024,1294);c.strokeStyle='#DDD2BC';c.lineWidth=1;c.strokeRect(36,36,1008,1278);
    c.fillStyle='#5C5344'; c.font='24px sans-serif'; c.fillText(root.L2_CONFIG.brand.main+' · '+(root.L2_CONFIG.brand.sub[root.L2_LANG]||root.L2_CONFIG.brand.sub.en),55,57);
    var scene=document.createElement('canvas'); scene.width=320; scene.height=180;
    var country=(root.L2_COUNTRIES||[]).find(function(x){return x.id===r.countryId;})||{};
    root.L2Pixel.draw(scene,{seed:r.seed,stage:'memorial',country:country,urban:r.urban,era:r.era,age:r.deathAge,q:r.q==null?3:r.q,familyCount:(Number(r.childrenCount)||0)+(r.married?1:0),occupation:(r.occupation||{}).id,childrenCount:r.childrenCount,incomePct:r.incomePct,candles:r.candles});
    c.imageSmoothingEnabled=false; c.drawImage(scene,0,70,1080,608);
    c.fillStyle='#211A13'; c.font='bold 64px serif'; c.fillText(String(r.name||''),55,755,970);
    c.font='28px serif'; c.fillText(years(r)+' · '+(r.countryName||''),55,800,970);
    c.font='24px sans-serif'; var badge=grain(r); var bw=Math.min(900,c.measureText(badge).width+36); c.fillStyle='#EFE7D8'; c.fillRect(55,820,bw,38); c.fillStyle='#5C5344'; c.fillText(badge,73,847,bw-36);
    c.font='27px serif'; var line='', lines=[]; Array.from(String(r.epitaph||'')).forEach(function(ch){if(ch==='\n'||c.measureText(line+ch).width>970){lines.push(line);line=ch==='\n'?'':ch;}else line+=ch;}); if(line)lines.push(line); lines.slice(0,6).forEach(function(x,i){c.fillText(x,55,900+i*36);});
    var stats=[['享年',r.deathAge==null?'—':r.deathAge],['回响次数',(r.arcs||[]).length],['子女数',r.childrenCount==null?0:r.childrenCount]];
    stats.forEach(function(x,i){var px=55+i*335;c.font='24px sans-serif';c.fillStyle='#776b5b';c.fillText(x[0],px,1145);c.font='bold 40px serif';c.fillStyle='#211A13';c.fillText(String(x[1]),px,1192);});
    if(badge){c.fillStyle='#9E3423';c.beginPath();c.roundRect(925,1215,64,64,8);c.fill();c.fillStyle='#F5F0E6';c.font='bold 34px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(Array.from(badge)[0],957,1247);c.textAlign='start';c.textBaseline='alphabetic';}
    c.strokeStyle='#A87F2D';c.beginPath();c.moveTo(55,1230);c.lineTo(1025,1230);c.stroke();c.font='24px serif';c.fillStyle='#5C5344';c.fillText('你不能选择出生，但每一个选择都会在岁月里留下回响。',55,1275,970);c.font='bold 25px sans-serif';c.fillText(root.L2_CONFIG.brand.main,55,1303);return canvas;
  }
  function download(blob,name){var url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(url);},1000);}
  function filename(r){return String(r.name||'life').replace(/[\\/:*?"<>|\x00-\x1f]/g,'_');}
  function downloadCard(r){makeCard(r).toBlob(function(blob){if(blob)download(blob,'life2-card-'+filename(r)+'.png');},'image/png');}
  function copyLink(r){try{return Promise.resolve(root.navigator.clipboard.writeText(root.location.origin+root.location.pathname+(r.remoteId?'?life='+encodeURIComponent(r.remoteId):''))).then(function(){return true;},function(){return false;});}catch(e){return Promise.resolve(false);}}
  function downloadBook(r,fullLog){
    function list(items,format){return '<ul>'+items.map(function(x){return '<li>'+format(x)+'</li>';}).join('')+'</ul>';}
    function moments(x){return esc(x.age)+' 岁 · '+esc(x.text);}
    var overview=[['享年',r.deathAge],['职业',r.occupation&&r.occupation.label],['配偶',r.spouseName],['子女',r.childrenCount],['收入分位',r.incomePct==null?'':r.incomePct+'%'],['死因',r.deathCause]];
    var html='<!doctype html><html lang="zh"><meta charset="utf-8"><title>'+esc(r.name)+' · 人生记录书</title><style>body{max-width:800px;margin:3em auto;padding:0 2em;background:#f6f1e7;color:#302a23;font:18px/1.8 Georgia,serif}header{padding:3em 0;border-bottom:1px solid #b7aa96}h1{font-size:3em}section{margin:3em 0}table{border-collapse:collapse;width:100%}td{border-bottom:1px solid #d8cebf;padding:.5em}li{margin:.7em 0}@media print{body{background:white;margin:0}section{break-inside:avoid}}</style><header><small>'+esc(root.L2_CONFIG.brand.main)+' · '+esc(root.L2_CONFIG.brand.sub[root.L2_LANG]||root.L2_CONFIG.brand.sub.en)+'</small><h1>'+esc(r.name)+'</h1><p>'+esc(years(r))+' · '+esc(r.countryName)+'</p><p>'+esc(grain(r))+'</p><blockquote>'+esc(r.epitaph)+'</blockquote></header>';
    html+='<section><h2>生平概览</h2><table>'+overview.map(function(x){return '<tr><td>'+esc(x[0])+'</td><td>'+esc(x[1] == null||x[1]===''?'—':x[1])+'</td></tr>';}).join('')+'</table></section>';
    html+='<section><h2>回响弧线</h2>'+list(r.arcs||[],function(a){return esc(a.plantedAge)+' → '+esc(a.firedAge)+' · '+esc(a.type)+'：'+esc(a.choiceText)+' → '+esc(a.firedText);})+'</section>';
    if(r.looseEnds&&r.looseEnds.length)html+='<section><h2>未竟清单</h2>'+list(r.looseEnds,function(x){return esc(x.plantedAge)+' 岁 · '+esc(x.type)+'：'+esc(x.choiceText||x.plantedText);})+'</section>';
    html+='<section><h2>关键时刻</h2>'+list(r.keyMoments||[],moments)+'</section><section><h2>逐年日志</h2>'+(fullLog?list(fullLog,moments):'<p>节选自纪念馆藏</p>'+list(r.keyMoments||[],moments))+'</section>';
    if(r.companionsSummary&&r.companionsSummary.length)html+='<section><h2>同秒者</h2>'+list(r.companionsSummary,function(x){return esc(x.name)+' · '+esc(x.country)+' · '+(x.alive?'仍在世':esc(x.deathAge)+' 岁 · '+esc(x.deathCause));})+'</section>';
    if(r.familyLine&&r.familyLine.length)html+='<section><h2>家系</h2>'+list(r.familyLine,function(x,i){return '第 '+(i+1)+' 代 · '+esc(x.name)+' · '+esc(x.country)+' · '+esc(x.deathAge)+' 岁 · '+esc(grain(x));})+'</section>';
    html+='</html>';download(new Blob([html],{type:'text/html;charset=utf-8'}),'life2-book-'+filename(r)+'.html');
  }
  var api={makeCard:makeCard,downloadCard:downloadCard,copyLink:copyLink,downloadBook:downloadBook};if(typeof module!=='undefined'&&module.exports)module.exports=api;if(root)root.L2Share=api;
})(typeof window!=='undefined'?window:null);
