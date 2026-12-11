(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.L2Deep=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
var templates={
 memoir:['{name}的故事，从{place}开始。{event}','在{place}，{name}迎来了这一生。{event}','回望{place}，{name}的人生有了第一个坐标。{event}','{name}曾在{place}生活。{event}','这一生属于{place}的{name}。{event}','从{place}出发，{name}走过了自己的岁月。{event}','{name}的人生篇章，写在{place}。{event}','记忆从{place}的{name}说起。{event}'],
 monthly:['这个月，{names}留下了{count}段人生。','这一月，我们记住了{names}，共{count}段人生。','{count}段人生走过这个月：{names}。','月历翻过，留下{names}等{count}段人生。','这一月的记录里，有{names}，共{count}段。','在这个月，{names}的{count}段人生被收藏。','{names}写下了这个月的{count}段人生。','本月的岁月属于{names}：共{count}段人生。'],
 biography:['{name}是主角的{relation}。{event}','同行的人里有{relation}{name}。{event}','{name}与主角的关系是{relation}。{event}','这段人生中，{name}是{relation}。{event}','记住{relation}{name}。{event}','{name}作为{relation}，出现在这段人生里。{event}','在主角身边，{name}是{relation}。{event}','关于{relation}{name}，记录留下了：{event}'],
 dialogue:['{name}说：{fact}','{name}回忆道：{fact}','{name}轻声说：{fact}','{name}答道：{fact}','{name}想起：{fact}','{name}分享道：{fact}','{name}讲起：{fact}','{name}说起了这些：{fact}'],
 dinner:['{name}先说：{fact}','{name}接着说：{fact}','{name}想起：{fact}','{name}分享了一件事：{fact}','{name}讲起：{fact}','{name}说：{fact}','{name}回忆道：{fact}','{name}说起了：{fact}']};
var english={
 memoir:['{name}’s story began in {place}. {event}','In {place}, {name} began a life. {event}','Looking back to {place}, we find {name}’s first chapter. {event}','{name} lived in {place}. {event}','This is the story of {name} of {place}. {event}','From {place}, {name} traveled through the years. {event}','The record places {name} in {place}. {event}','We begin with {name} in {place}. {event}'],
 monthly:['This month, {names} left {count} lives in the record.','We remember {names} among {count} lives this month.','{count} lives passed through this month: {names}.','The calendar holds {count} lives, including {names}.','This month’s record contains {names}: {count} lives in all.','We saved {count} lives this month, including {names}.','{names} belong to this month’s {count} lives.','For this month: {names}, and {count} lives in total.'],
 biography:['{name} is a {relation}. {event}','A companion on this journey was {name}, a {relation}. {event}','{name} was connected as a {relation}. {event}','In this life, {name} was a {relation}. {event}','Remember {name}, a {relation}. {event}','The record includes {name}, a {relation}. {event}','At the protagonist’s side was {name}, a {relation}. {event}','Of {name}, a {relation}, the record says: {event}'],
 dialogue:['{name} says: {fact}','{name} remembers: {fact}','{name} says softly: {fact}','{name} replies: {fact}','{name} recalls: {fact}','{name} shares: {fact}','{name} tells us: {fact}','{name} speaks of this: {fact}'],
 dinner:['{name} begins: {fact}','{name} continues: {fact}','{name} remembers: {fact}','{name} shares a memory: {fact}','{name} recounts: {fact}','{name} says: {fact}','{name} recalls: {fact}','{name} brings this up: {fact}']};
function isEnglish(){return typeof globalThis!=='undefined' && globalThis.L2_LANG && globalThis.L2_LANG!=='zh';}
function fill(kind,seed,values){var a=(isEnglish()?english:templates)[kind],s=a[(Number(seed)>>>0)%a.length];return s.replace(/\{(\w+)\}/g,function(_,k){return values[k]||'';});}
function event(r,name){var log=Array.isArray(r.log)?r.log:[];var x=name&&log.find(function(e){return String(e.text||'').includes(name);});x=x||(!name&&log.find(function(e){return e.text;}));return x?x.text:(isEnglish()?'The record has no further details.':'记录中没有更多细节。');}
function memoir(r){
 var log=Array.isArray(r.log)?r.log:[], moments=log.concat(Array.isArray(r.keyMoments)?r.keyMoments:[]), groups=[[],[],[],[]];
 moments.forEach(function(x){if(!x||!x.text)return;if((x.kind==='event'||x.kind==='choice')&&/结婚|婚礼|共同生活|孩子|出生了一个|marri|wedding|child/i.test(x.text))groups[0].push(x);if(x.kind==='echo')groups[1].push(x);});
 (r.arcs||[]).forEach(function(x){if(x.firedText)groups[1].push({age:x.firedAge,text:x.firedText});});
 (r.familyDeaths||[]).forEach(function(x){if(x.text)groups[2].push(x);});
 groups[3]=moments.filter(function(x){return x&&x.kind==='choice'&&x.text;}).reverse();
 var selected=[], seen={};
 groups.forEach(function(group){if(selected.length>=3)return;var options=group.filter(function(x){return !seen[x.text];});var x=options.find(function(x){return x.age!=null&&!selected.some(function(y){return y.age!=null&&Math.floor(y.age/20)===Math.floor(x.age/20);});})||options[0];if(x){selected.push(x);seen[x.text]=true;}});
 var opening=selected.length?selected[0].text:(log.length?((log.find(function(x){return x&&x.age===0&&x.text;})||log.find(function(x){return x&&x.text;})||{}).text||''):event(r));
 var parts=[fill('memoir',r.seed,{name:r.name,place:r.countryName||(r.country||{}).name||r.countryId||(isEnglish()?'an unknown place':'未知之地'),event:opening})];
 selected.slice(1).forEach(function(x){parts.push(x.text);});
 if(r.occupation&&r.occupation.label)parts.push(isEnglish()?'They worked as '+r.occupation.label+'.':'一生中做过'+r.occupation.label+'。');
 if(r.deathAge!=null)parts.push(isEnglish()?r.name+' died at age '+r.deathAge+(r.deathCause?' from '+r.deathCause:'')+'.':r.name+'在'+r.deathAge+'岁离开'+(r.deathCause?'，死因是'+r.deathCause:'')+'。');
 return parts.join(' ');
}
function month(rows,date){return rows.filter(function(r){var d=new Date(Number(r.ts));return d.getFullYear()===date.getFullYear()&&d.getMonth()===date.getMonth();});}
function monthly(rows,date){var a=month(rows,date);return a.length?fill('monthly',date.getMonth(),{names:a.map(function(r){return r.name;}).join('、'),count:String(a.length)})+' '+a.map(function(r){return event(r);}).join(' '):(isEnglish()?'There are no lives recorded this month.':'本月还没有人生记录。');}
function biography(r,n){
 var relation=typeof n.rel==='string'&&n.rel?n.rel:(isEnglish()?'family member':'家人');
 var opening=fill('biography',(r.seed||0)+(n.name||'').length,{name:n.name,relation:relation,event:''}).trim().replace(/(?:，记录留下了：|, the record says:)$/,isEnglish()?'.':'。');
 var parts=[opening], ages=[], matches=[];
 (Array.isArray(r.log)?r.log:[]).forEach(function(x){if(matches.length>=2||!n.name||!x||!x.text||!String(x.text).includes(n.name)||ages.indexOf(x.age)!==-1)return;ages.push(x.age);matches.push(x.text);});
 matches.forEach(function(text){parts.push((isEnglish()?'The record says: ':'记录里写道：')+text);});
 if(!matches.length)parts.push(isEnglish()?'You shared some memories together.':'你们之间留下了一些共同的记忆。');
 if(n.dead)parts.push(isEnglish()?n.name+(n.deathAge!=null?' died at age '+n.deathAge:' has died')+'.':n.name+(n.deathAge!=null?'已在'+n.deathAge+'岁离世。':'已离世。'));
 if(typeof n.rel==='number')parts.push(isEnglish()?(n.rel>=70?'You were close.':n.rel>=40?'Your relationship was ordinary.':'You were somewhat distant.'):(n.rel>=70?'彼此亲近。':n.rel>=40?'相处平常。':'关系有些疏远。'));
 return parts.join(' ');
}
function answer(r,kind){var en=isEnglish(),name=r.name||'',place=r.countryName||(r.country||{}).name||r.countryId,log=r.log||[],moments=r.keyMoments||[],arcs=r.arcs||[],jobs=globalThis.L2_JOBS||[],job=jobs.find(function(j){return r.occupation&&j.id===r.occupation.id;}),occupation=job?(en?job.en:job.zh):((r.occupation||{}).label||(r.occupation||{}).id),all=moments.concat(log),work=all.find(function(x){return x.text&&/成为|当上|做|工作|职业|job|work|became/i.test(x.text)&&jobs.some(function(j){return (j.zh&&x.text.includes(j.zh))||(j.en&&x.text.toLowerCase().includes(j.en.toLowerCase()));});}),memory=all.find(function(x){return x.kind==='echo'&&x.text;})||arcs.find(function(x){return x.firedText;})||all.find(function(x){return x.text&&/婚|孩子|生育|marri|wedding|child|birth/i.test(x.text);})||all.find(function(x){return x.kind==='choice'&&x.text;})||all.find(function(x){return x.text;});var fallback=(arcs.find(function(x){return x.firedText||x.choiceText;})||{});var fact=kind==='home'?(place?((en?'Born in ':'出生在')+place+(r.urban==null?'':en?(r.urban?', in a city':', in the countryside'):(r.urban?'的城市':'的乡村'))+(r.birthYear!=null?(en?' in '+r.birthYear:r.birthYear+'年'):'') ):null):kind==='work'?(occupation?(en?name+' worked as '+occupation:name+'做过'+occupation)+(r.employedYears?(en?' for about '+r.employedYears+' years':'，干了约 '+r.employedYears+' 年'):''):work&&work.text||fallback.firedText||fallback.choiceText):(memory?((memory.age!=null||memory.firedAge!=null)?(en?'At age '+(memory.age??memory.firedAge)+', ':(memory.age??memory.firedAge)+' 岁那年，'):'')+(memory.text||memory.firedText):fallback.choiceText);if(!fact)fact=place||occupation||(all.find(function(x){return x.text;})||{}).text||fallback.firedText||fallback.choiceText||(en?'This is not in the record.':'记录中没有这一项。');return fill('dialogue',(r.seed||0)+['home','work','memory'].indexOf(kind),{name:name,fact:fact});}
function dinner(rows){return rows.map(function(r,i){return fill('dinner',(r.seed||0)+i,{name:r.name,fact:event(r)});}).join('\n');}
return {templates:templates,englishTemplates:english,memoir:memoir,month:month,monthly:monthly,biography:biography,answer:answer,dinner:dinner};});
