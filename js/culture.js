(function(root){'use strict';
const make=(skin,hair,clothes,wall,wallAlt,roof,trim,ground,tree,landmark,arch)=>({skin,hair,clothes,wall,wallAlt,roof,trim,ground,tree,landmark,arch});
const CULTURES={
 eastAsia:make(['#f1c5a5','#dba985','#c58c68'],['#24252a','#46332c'],['#597f86','#b85e56','#8b7899'],'#e6ded0','#a47e61','#526d7b','#b55549','#a69a7b',['bamboo','temperate'],'pagoda','tile'),
 southEastAsia:make(['#e0ae86','#c68c62','#a86e4e'],['#282322','#49352b'],['#c7654f','#55958a','#d0a34e'],'#bd9168','#927052','#765544','#e4ba71','#a9926e',['banana','palm'],'hills','stilt'),
 southAsia:make(['#c78c67','#a96949','#814d38'],['#262122','#483127'],['#c74f68','#388f87','#e3a43e'],'#db817b','#67a89b','#ae694f','#eac660','#b69b76',['palm','banana'],'gopuram','flatcolor'),
 mideast:make(['#e0b28c','#bd8765','#95664d'],['#282425','#49352d'],['#557b86','#af6654','#c6a16a'],'#dfc39b','#bf9973','#a5745b','#6b9a98','#d5bd8e',['palm','cactus'],'minaret','dome'),
 northAfrica:make(['#d9ab83','#b77c58','#8c5b42'],['#292324','#49332b'],['#497f87','#bf6b54','#d3aa65'],'#c88e6b','#ad7055','#ad7556','#55918c','#d7bd8d',['palm','cactus'],'dunes','adobe'),
 medEurope:make(['#efc4a3','#d9a17e','#bd8464'],['#3e302a','#72503a','#a06b48'],['#628d91','#c86c5d','#d4aa69'],'#eadcc5','#d4b99b','#b95e48','#638a80','#b6aa8e',['cypress','temperate'],'church','terracotta'),
 westNorthEurope:make(['#f2cdb1','#dfae91','#c58d70'],['#49352f','#8c6348','#c9a76a'],['#587c91','#b56a65','#8b9370'],'#dfd6c4','#aa7868','#596777','#e1cfac','#9da690',['temperate','pine'],'skyline','gable'),
 eastEurope:make(['#efc6aa','#dba88c','#be8970'],['#44312b','#806047','#b89a6c'],['#6b8798','#a95e59','#8b9271'],'#d6c6ac','#aa8268','#695d61','#e3cba0','#a6a48f',['pine','temperate'],'onion','slavic'),
 subAfrica:make(['#9c6548','#754936','#523326'],['#201d1b','#382a25'],['#d08c36','#3b9186','#c65b53'],'#bb8061','#d1a071','#c2a46d','#e4bc63','#b46f50',['acacia','palm'],'savanna','thatch'),
 latinAmerica:make(['#e0ad88','#bc805e','#875940'],['#292326','#55372d'],['#db6b67','#3b9b90','#e1b449'],'#e79c8c','#e5c776','#b96b4f','#5b9f98','#b29c7b',['banana','palm'],'church','colonial'),
 northAmerica:make(['#efc6a8','#c99979','#96684f'],['#392e2b','#815e45','#bca071'],['#658c9b','#ba6c5c','#8a9a6b'],'#e5d7be','#ad7665','#626c70','#e8dfc8','#8caf77',['temperate','pine'],'skyline','porch'),
 oceania:make(['#edc2a2','#bd896c','#855c47'],['#352b28','#76503b','#ae8c5f'],['#5a9a9b','#d17b68','#d1ad6d'],'#e3d7c1','#b8c6b5','#849a96','#f0e2c4','#a6b387',['palm','temperate'],'sea','veranda')
};
const north=new Set('dz eg ly ma sd tn eh'.split(' ')),med=new Set('es it pt gr hr si mt al me mk ba rs ad sm mc va cy'.split(' ')),east=new Set('ru ua by pl cz sk hu ro bg md ge am az kz'.split(' '));
function cultureFor(country){country=country||{};const id=String(country.id||'').toLowerCase(),r=country.region;if(r==='africa')return north.has(id)?'northAfrica':'subAfrica';if(r==='europe')return med.has(id)?'medEurope':east.has(id)?'eastEurope':'westNorthEurope';if(r==='americas')return id==='us'||id==='ca'?'northAmerica':'latinAmerica';return CULTURES[r]?r:'westNorthEurope';}
const api={CULTURES,cultureFor};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.L2Culture=api;
})(typeof window!=='undefined'?window:globalThis);
