(function(root,factory){if(typeof module!=='undefined'&&module.exports)module.exports=factory(require('./engine'),require('./data-countries'),require('./memorial'));else root.L2EducationCore=factory(root.L2Engine,root.L2_COUNTRIES,root.L2Memorial);})(typeof window!=='undefined'?window:globalThis,function(E,countries,M){
'use strict';
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function countryHTML(c,all,lang){const total=all.reduce((a,x)=>a+x.birthWeight,0);return '<h1>'+esc(c.name)+'</h1><p>'+ (lang==='zh'?'出生概率':'Birth probability')+': '+(100*c.birthWeight/total).toFixed(3)+'%</p><dl>'+Object.entries(c).map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(typeof v==='object'?JSON.stringify(v):v)+'</dd>').join('')+'</dl><button data-country-start="'+esc(c.id)+'">'+(lang==='zh'?'在此出生':'Start here')+'</button><h2>'+(lang==='zh'?'馆内人生':'Memorial lives')+'</h2><div data-country-lives></div>';}
function one(seed,opts){let s=E.newGame(seed,{ghost:true,countryId:opts.countryId,era:opts.era||'now'});if(opts.year)s.birthYear=opts.year;let marriage=null;while(!s.dead){const was=s.married;E.stepYear(s,(e,state)=>Math.floor(state.rng()*e.choices.length));if(!was&&s.married)marriage=s.age;}const occupation=M&&M.deriveOccupation?M.deriveOccupation(s).label:(s.counters.employedYears?'employed':'not employed');return {seed,age:s.deathAge,country:s.country.name,countryId:s.country.id,occupation,marriage};}
function simulate(n,opts){opts=opts||{};let rows=[];for(let i=0;i<n;i++)rows.push(one(((opts.seed||1)+i)>>>0,opts));return rows;}
function grains(lang){
 const zh=lang==='zh', axes=E.strings.grain.axes;
 const features=zh?[["亲密关系相伴互助","事业工作经营成就"],["故乡扎根守望家园","远方探索开拓视野"],["平静安稳沉淀力量","波折起伏面对变化"],["珍惜眼前欢喜享受此刻","为未来准备积累知识"],["付出照顾连结他人","争取资源满足自身所需"]]:[["companionship","career"],["rootedness","exploration"],["stability","change"],["present joy","future preparation"],["giving connection","securing needs"]];
 return Array.from({length:32},(_,i)=>{const bits=axes.map((_,j)=>(i>>j)&1), f=bits.map((b,j)=>features[j][b]);const name=axes.map((a,j)=>bits[j]?a.b:a.a).join(E.strings.grain.joiner);const text=zh?`${f[0]}，${f[1]}，在${f[2]}中前行。${f[3]}，并且${f[4]}。`:`${f[0]}, ${f[1]}, and ${f[2]} shape the journey. ${f[3]} meets ${f[4]}.`;return {name,text};});
}
return {countryHTML,one,simulate,esc,grains};});
