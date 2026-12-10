(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.L2ShowState=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
function cheer(counts,id){return Object.assign({},counts,{[id]:(Number(counts[id])||0)+1});}
function priority(counts,ids){return ids.slice().sort((a,b)=>(Number(counts[b])||0)-(Number(counts[a])||0));}
function startDecision(id){return {id,status:'waiting',remaining:12000};}
function advanceDecision(clock,elapsed){if(clock.status!=='waiting')return clock;const remaining=Math.max(0,clock.remaining-Math.max(0,elapsed));return Object.assign({},clock,{remaining,status:remaining?'waiting':'selected'});}
function majorChoices(choices){return choices.filter(c=>c.major===true);}
function remoteCounts(data){if(!data||!Array.isArray(data.counts))throw Error('Invalid counts');return Object.fromEntries(data.counts.map(r=>[String(r.resident),Number(r.count)||0]));}
return {cheer,priority,startDecision,advanceDecision,majorChoices,remoteCounts};
});
