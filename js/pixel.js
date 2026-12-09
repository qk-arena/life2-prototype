(function(root){
  'use strict';
  var STAGES=['birth','childhood','school','teen','youth','love','family','career','midlife','elder','memorial'];
  var VARIANTS=['eastAsia-roof','eastAsia-tower','southAsia-dome','southAsia-tower','southEastAsia-stilt','southEastAsia-tower','mideast-courtyard','mideast-tower','africa-thatch','africa-city','europe-cottage','europe-city','americas-ranch','americas-city','oceania-coast','oceania-city','future-spire','future-village'];
  function stageFor(s){
    s=s||{}; var age=Number(s.age)||0, children=Array.isArray(s.children)?s.children.length:Number(s.children)||0;
    if(s.stage==='memorial')return 'memorial';
    if(age<1)return 'birth'; if(age<7)return 'childhood'; if(age<13)return 'school'; if(age<18)return 'teen';
    if(age>=65)return 'elder'; if(age>=45)return 'midlife';
    if(children>0)return 'family'; if(s.married)return 'love'; if(age>=30&&s.employed)return 'career'; return 'youth';
  }
  function hash(s){var h=2166136261;s=String(s||'');for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h;}
  function rng(seed){return function(){var t=seed+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296;};}
  function regionFor(id){
    id=String(id||'').toLowerCase();
    var groups={eastAsia:'cn jp kr',southAsia:'in pk bd np af',southEastAsia:'id ph vn th mm kh my',mideast:'tr ir iq sa ye',africa:'ng et cd eg ke tz ug mz ao sd',europe:'de gb fr ru pl ua es it nl se kz',americas:'us br mx ar co pe ve ca',oceania:'au nz'};
    for(var k in groups)if((' '+groups[k]+' ').indexOf(' '+id+' ')>=0)return k;
    return 'americas';
  }
  function draw(canvas,opts){
    opts=opts||{};canvas.width=320;canvas.height=180;var ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;if(canvas.style)canvas.style.imageRendering='pixelated';
    var stage=STAGES.indexOf(opts.stage)>=0?opts.stage:'youth', age=Math.max(0,Number(opts.age)||0), country=opts.country||{}, region=regionFor(country.id), urban=!!opts.urban, era=['past','now','future'].indexOf(opts.era)>=0?opts.era:'now', q=Math.max(1,Math.min(5,Number(opts.q)||3)), rand=rng((Number(opts.seed)||0)^hash(stage)^hash(country.id)^hash(era)^(urban?19:0)^q);
    function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
    var night=stage==='memorial', dusk=stage==='elder'||stage==='midlife'||stage==='love';
    var sky=night?['#1d293f','#34445a','#665b70']:dusk?['#796e91','#c98f91','#ecc59a']:['#83b8c4','#a4ced0','#d2ded0'];
    for(var b=0;b<3;b++)rect(0,b*28,320,28,sky[b]);
    if(night){for(var st=0;st<65;st++)rect(rand()*320,rand()*66,1+(rand()>.9?1:0),1,'#e8dcb8');rect(269,12,13,13,'#f0dfa9');}
    else {for(var cl=0;cl<5;cl++){var cx=rand()*320,cy=8+rand()*36;rect(cx,cy,23,4,'#e5e4d6');rect(cx+5,cy-3,12,3,'#e5e4d6');}}
    rect(0,84,320,96,night?'#354841':'#91ad8c');
    for(var m=0;m<320;m+=18){var mh=8+rand()*16;rect(m,84-mh,22,mh,night?'#42535a':'#8fa99b');}
    var wall=night?'#59605e':region==='mideast'||region==='southAsia'?'#c9ae86':region==='africa'?'#b68c6a':'#b4b3a1';
    function building(x,w,h){var y=126-h;rect(x,y,w,h,wall);rect(x+2,y+3,w-4,2,'#d4c5a5');
      if(urban&&(era==='future'||h>53)){rect(x+3,y-4,w-6,4,'#667f80');if(era==='future')rect(x+w/2,y-12,2,8,'#b9ddd1');}
      else if(region==='mideast'||region==='southAsia'){rect(x+2,y-4,w-4,4,'#a9876b');rect(x+w/2-6,y-8,12,4,'#a9876b');rect(x+w/2-3,y-11,6,3,'#a9876b');}
      else {for(var rr=0;rr<5;rr++)rect(x-3+rr*2,y-2-rr*2,w+6-rr*4,2,region==='africa'?'#8c7658':'#806f66');if(region==='eastAsia')rect(x-5,y-2,w+10,2,'#63565a');}
      for(var wy=y+8;wy<124;wy+=10)for(var wx=x+4;wx<x+w-3;wx+=9)rect(wx,wy,4,5,night?'#e0bd79':q>=4?'#b7d9d3':'#786f66');
      if(region==='southEastAsia'&&!urban){rect(x+3,126,3,7,'#786451');rect(x+w-6,126,3,7,'#786451');}
    }
    for(var x=0;x<320;){var w=urban?20+Math.floor(rand()*13):27+Math.floor(rand()*14),h=urban?34+rand()*(era==='future'?55:35)+q*2:22+rand()*14+q;building(x,w,h);x+=w+4+rand()*8;}
    if(era==='future'){rect(0,100,320,2,'#90d9d1');rect(0,103,320,1,'#d2eee0');}
    rect(0,133,320,47,night?'#39463e':urban?'#aaa999':'#9ab487');
    function tree(x,y){rect(x-2,y-21,4,21,'#765a46');if(region==='mideast'||region==='southAsia'||region==='southEastAsia'){rect(x-12,y-24,24,4,'#658a70');rect(x-7,y-29,14,5,'#759b77');}else{rect(x-10,y-29,20,13,'#668b6d');rect(x-6,y-34,12,7,'#7ca17b');}}
    if(!urban){tree(20,137);tree(297,137);}else{rect(0,151,320,2,'#d1c9ab');}
    // Small seeded marks give ground and walls a woven pixel texture.
    for(var d=0;d<850;d++){var dx=Math.floor(rand()*320),dy=84+Math.floor(rand()*96);rect(dx,dy,1,1,dy<133?(night?'#727569':'#d0bea0'):(night?'#526352':'#b4c49a'));}
    var skins={eastAsia:['#e1b58d','#c99270','#efc9a0'],southAsia:['#b77d57','#8d5c42','#d09b70'],southEastAsia:['#c9936b','#a66f50','#ddae80'],mideast:['#c69770','#a97350','#e0b58b'],africa:['#87563d','#68412f','#aa7250'],europe:['#e2b89c','#c99579','#f0c9a9'],americas:['#c48d6a','#935e46','#e1b697'],oceania:['#b77b58','#87553d','#d5a382']};
    var palettes={past:['#9a6654','#71847c','#a68d63'],now:['#b16f58','#638b91','#a98779'],future:['#628c9b','#927ca2','#77a99b']};
    function person(px,py,a,index){var height=a<7?22:a<13?28:a<18?34:a>=70?37:40, skin=skins[region][index%3], hair=a>=70?'#eeeae0':a>=50?'#aaa8a0':'#413a38', col=palettes[era][(index+Object.keys(skins).indexOf(region))%3], head=height<28?7:9;
      rect(px-4,py-height,8,head,hair);rect(px-4,py-height+3,8,head-2,skin);rect(px-4,py-height+2,8,2,hair);rect(px+2,py-height+5,1,1,'#483e3a');
      if(a>=70){rect(px-2,py-height+7,2,1,'#aa8575');rect(px+1,py-height+8,2,1,'#aa8575');}
      rect(px-5,py-height+head,10,height-head-8,col);rect(px-7,py-height+head+2,2,11,skin);rect(px+5,py-height+head+2,2,11,skin);rect(px-4,py-8,3,8,'#514b49');rect(px+1,py-8,3,8,'#514b49');
      if(a>=70){rect(px+9,py-17,2,17,'#765d49');rect(px+7,py-18,4,2,'#765d49');}
    }
    function table(x,y){rect(x,y,52,4,'#8e694f');rect(x+4,y+4,3,13,'#715440');rect(x+45,y+4,3,13,'#715440');}
    if(stage==='birth'){rect(150,143,49,9,'#aa795b');rect(154,152,4,10,'#765344');rect(191,152,4,10,'#765344');rect(160,139,25,5,'#eee0be');rect(178,136,6,6,skins[region][0]);}
    if(stage==='childhood'){rect(134,158,25,3,'#719ea5');rect(142,152,10,6,'#eee4c8');rect(147,147,1,6,'#eee4c8');}
    if(stage==='school'||stage==='teen'){table(145,145);rect(158,138,14,7,'#d9caa4');rect(184,147,11,13,'#a26650');rect(186,145,7,3,'#735744');}
    if(stage==='youth'){rect(135,151,45,4,'#8b6a50');rect(139,155,3,10,'#715440');rect(174,155,3,10,'#715440');}
    if(stage==='love'){rect(135,110,4,53,'#d7c5a9');rect(190,110,4,53,'#d7c5a9');rect(139,105,51,5,'#d7c5a9');for(var f=0;f<9;f++)rect(139+f*6,104+f%2*3,4,4,'#d89592');}
    if(stage==='family'){table(145,148);rect(162,144,15,4,'#e9d7b7');rect(178,141,6,6,skins[region][0]);}
    if(stage==='career'){table(142,147);rect(155,128,24,16,'#526b70');rect(158,131,18,10,'#a4d3d0');rect(165,144,4,3,'#526b70');}
    if(stage==='midlife'||stage==='elder'){table(144,151);rect(163,145,9,6,'#e5d7bd');rect(172,147,3,3,'#e5d7bd');}
    if(stage==='memorial'){rect(148,126,26,37,'#c6c0ad');rect(152,121,18,5,'#c6c0ad');rect(157,135,8,2,'#8e8b80');rect(184,151,5,11,'#eee0c1');rect(185,146,3,5,'#f5c975');for(var fl=0;fl<6;fl++){rect(125+fl*4,155-fl%2*3,1,9,'#799775');rect(123+fl*4,153-fl%2*3,4,3,'#d9a4a0');}}
    else {person(stage==='birth'?122:stage==='love'?150:stage==='family'?125:stage==='elder'?210:215,165,age,0);var count=Math.max(0,Math.min(8,Math.floor(Number(opts.familyCount)||0)));for(var j=0;j<count;j++)person(35+j*19,166,Math.min(16,4+j*3),j+1);}
  }
  var api={stageFor:stageFor,draw:draw,STAGES:STAGES,VARIANTS:VARIANTS};if(typeof module!=='undefined'&&module.exports)module.exports=api;if(root)root.L2Pixel=api;
})(typeof window!=='undefined'?window:null);
