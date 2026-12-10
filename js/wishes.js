(function(root){'use strict';
// A rule requires an explicit expression of an unfinished wish; a mere mention
// of the sea, a book or home is not evidence that the wish was left undone.
var rules=[
 {id:'home',pattern:/没(?:能)?回(?:过|到)?(?:故乡|家乡)|未(?:能)?回(?:到)?(?:故乡|家乡)|never (?:returned|went back) (?:to )?(?:my |the )?(?:home|hometown)/i},
 {id:'sea',pattern:/没(?:有)?(?:见|看)过海|未(?:能)?(?:见|看)海|never (?:saw|seen|visited) the sea/i},
 {id:'book',pattern:/没(?:有)?读完|未读完|never finished (?:reading )?(?:the |a )?book/i},
 {id:'person',pattern:/没(?:有)?等到|未等到|never (?:got to meet|waited for|saw) (?:them|him|her)/i}
];
function detect(record){var out=[],seen=new Set();function add(x){if(seen.has(x.id)||out.length>=3)return;seen.add(x.id);out.push(x);} (record.log||[]).forEach(function(entry){var text=typeof entry==='string'?entry:String(entry.text||'');rules.forEach(function(rule){if(rule.pattern.test(text))add({id:rule.id,source:'rule',text:text,age:entry.age});});});(record.looseEnds||[]).forEach(function(x,i){var text=String(x.choiceText||x.plantedText||'').trim();if(text)add({id:'loose:'+i,source:'looseEnd',text:text,age:x.plantedAge,type:x.type});});return out;}
function caption(w, lang){
 var zh={home:'那一天，我还想着回到故乡。',sea:'那一天，我还盼着亲眼看见海。',book:'那一天，我还想把那本书读完。',person:'那一天，我还在等那个人。'};
 var en={home:'That day, I still hoped to return home.',sea:'That day, I still longed to see the sea.',book:'That day, I still wanted to finish that book.',person:'That day, I was still waiting for someone.'};
 var texts=lang==='zh'?zh:en;
 return texts[w.id] || (lang==='zh'?'那一天，我还记得自己的心愿：“':'That day, I still remembered my wish: “')+w.text+'”';
}
// Positive completion signals are deliberately separate from unfinished-wish detection.
var fulfillment={
 home:{eventIds:[],keywords:/回到(?:了)?(?:故乡|家乡)|returned (?:to )?(?:my |the )?(?:home|hometown)/i,zh:'回到故乡',en:'returning home'},
 sea:{eventIds:['era_future_3'],keywords:/(?:看见|见到|看到)(?:了)?(?:大)?海|(?:saw|seeing|visited) the sea/i,zh:'看见海',en:'seeing the sea'},
 book:{eventIds:[],keywords:/读完(?:了)?(?:那本|这本|一本)?书|finished reading (?:the |a )?book/i,zh:'读完那本书',en:'finishing the book'},
 person:{eventIds:['love_x27'],keywords:/(?:终于|再次)(?:等到|见到|见到了)那个人|finally (?:met|saw) (?:them|him|her)/i,zh:'见到那个人',en:'meeting that person'}
};
rules.forEach(function(rule){rule.fulfillWhen=fulfillment[rule.id];});
function matches(w,event,state){var rule=fulfillment[w.wishKind];if(rule){var text=event.text||'';return rule.eventIds.indexOf(event.id)>=0||(!/(?:没|未|不曾|never|did not|didn't)/i.test(text)&&rule.keywords.test(text))||!!(rule.state&&rule.state(state,event));}return w.wishKind==='looseEnd' && !!event.choice && !!w.choiceText && event.text===w.choiceText;}
function echo(w,lang){var rule=fulfillment[w.wishKind];return lang==='zh'?'替上一代完成了'+(rule?rule.zh:'心愿：“'+w.choiceText+'”')+'。':'Fulfilled the previous generation’s wish: '+(rule?rule.en:'“'+w.choiceText+'”')+'.';}
var api={rules:rules,detect:detect,caption:caption,fulfillment:fulfillment,matches:matches,echo:echo};if(typeof module!=='undefined'&&module.exports)module.exports=api;if(root)root.L2Wishes=api;
})(typeof window!=='undefined'?window:null);
