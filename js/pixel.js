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
    var season=(hash(String(opts.seed))>>>0)%4, seasons=[
      {sky:['#a4c9c8','#c2dcd3','#e3e7d4'],ground:'#a4bd91',nightGround:'#405549',leaf:'#80a878',top:'#a5c892',mark:'#c3d0a3'},
      {sky:['#83b8c4','#a4ced0','#d2ded0'],ground:'#91ad7d',nightGround:'#394d40',leaf:'#668b6d',top:'#7ca17b',mark:'#b4c49a'},
      {sky:['#9aafbd','#c6c8bc','#e5d5b4'],ground:'#c0a66e',nightGround:'#59513c',leaf:'#b5844e',top:'#d2a35f',mark:'#d6bd83'},
      {sky:['#9aaebc','#c2ced0','#e1e4df'],ground:'#d6ded4',nightGround:'#777f78',leaf:'#8c9280',top:'#d6dfd7',mark:'#eef1e9'}
    ], seasonal=seasons[season];
    var sky=night?['#1d293f','#34445a','#665b70']:dusk?['#796e91','#c98f91','#ecc59a']:seasonal.sky;
    for(var b=0;b<3;b++)rect(0,b*28,320,28,sky[b]);
    if(night){for(var st=0;st<65;st++)rect(rand()*320,rand()*66,1+(rand()>.9?1:0),1,'#e8dcb8');rect(269,12,13,13,'#f0dfa9');}
    else {for(var cl=0;cl<5;cl++){var cx=rand()*320,cy=8+rand()*36;rect(cx,cy,23,4,'#e5e4d6');rect(cx+5,cy-3,12,3,'#e5e4d6');}}
    rect(0,84,320,96,night?seasonal.nightGround:seasonal.ground);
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
    rect(0,133,320,47,night?seasonal.nightGround:seasonal.ground);
    function tree(x,y){rect(x-2,y-21,4,21,'#765a46');if(season===3){rect(x-9,y-25,18,2,'#765a46');rect(x-7,y-30,2,6,'#765a46');rect(x+5,y-30,2,6,'#765a46');return;}if(region==='mideast'||region==='southAsia'||region==='southEastAsia'){rect(x-12,y-24,24,4,seasonal.leaf);rect(x-7,y-29,14,5,seasonal.top);}else{rect(x-10,y-29,20,13,seasonal.leaf);rect(x-6,y-34,12,7,seasonal.top);}}
    if(!urban){tree(20,137);tree(297,137);}else{rect(0,151,320,2,'#d1c9ab');}
    // Small seeded marks give ground and walls a woven pixel texture.
    for(var d=0;d<850;d++){var dx=Math.floor(rand()*320),dy=84+Math.floor(rand()*96);rect(dx,dy,1,1,dy<133?(night?'#727569':'#d0bea0'):seasonal.mark);}
    var skins={eastAsia:['#e1b58d','#c99270','#efc9a0'],southAsia:['#b77d57','#8d5c42','#d09b70'],southEastAsia:['#c9936b','#a66f50','#ddae80'],mideast:['#c69770','#a97350','#e0b58b'],africa:['#87563d','#68412f','#aa7250'],europe:['#e2b89c','#c99579','#f0c9a9'],americas:['#c48d6a','#935e46','#e1b697'],oceania:['#b77b58','#87553d','#d5a382']};
    var palettes={past:['#9a6654','#71847c','#a68d63'],now:['#b16f58','#638b91','#a98779'],future:['#628c9b','#927ca2','#77a99b']};
    function person(px,py,a,index){var height=a<7?22:a<13?28:a<18?34:a>=70?37:40, skin=skins[region][index%3], hair=a>=70?'#eeeae0':a>=50?'#aaa8a0':'#413a38', col=palettes[era][(index+Object.keys(skins).indexOf(region))%3], head=height<28?7:9;
      rect(px-4,py-height,8,head,hair);rect(px-4,py-height+3,8,head-2,skin);rect(px-4,py-height+2,8,2,hair);rect(px+2,py-height+5,1,1,'#483e3a');
      if(a>=70){rect(px-2,py-height+7,2,1,'#aa8575');rect(px+1,py-height+8,2,1,'#aa8575');}
      rect(px-5,py-height+head,10,height-head-8,col);rect(px-7,py-height+head+2,2,11,skin);rect(px+5,py-height+head+2,2,11,skin);rect(px-4,py-8,3,8,'#514b49');rect(px+1,py-8,3,8,'#514b49');
      if(a>=70){rect(px+9,py-17,2,17,'#765d49');rect(px+7,py-18,4,2,'#765d49');}
    }
    function table(x,y){rect(x,y,52,4,'#8e694f');rect(x+4,y+4,3,13,'#715440');rect(x+45,y+4,3,13,'#715440');}
    // Occupation details sit on the foreground, away from the central stage.
    var occupation=opts.occupation||'none';
    if(occupation==='fisher'){rect(8,153,70,16,'#648f9c');rect(20,151,38,5,'#76543f');rect(24,156,30,4,'#8b634b');rect(39,138,2,13,'#d5c4a2');rect(41,140,11,8,'#ddd4b9');for(var net=0;net<12;net++)rect(58+net%4*4,151+Math.floor(net/4)*4,1,1,'#e2d7b6');}
    else if(occupation==='farmer'){for(var row=0;row<4;row++){rect(8,148+row*6,70,2,'#795c42');for(var crop=0;crop<7;crop++)rect(12+crop*9,145+row*6,2,4,seasonal.leaf);}}
    else if(occupation==='craftsman'){table(16,150);rect(24,142,3,8,'#c4c3b3');rect(21,141,9,3,'#c4c3b3');rect(47,145,13,2,'#b4b3a7');rect(56,142,3,8,'#76543f');}
    else if(occupation==='merchant'){rect(16,147,52,4,'#8e694f');rect(20,151,4,16,'#715440');rect(60,151,4,16,'#715440');rect(18,127,3,20,'#715440');rect(63,127,3,20,'#715440');for(var aw=0;aw<6;aw++)rect(16+aw*9,125,9,6,aw%2?'#e4d7b9':'#b96e5d');}
    else if(occupation==='teacher'||occupation==='scholar'){rect(15,128,44,22,'#785b48');rect(18,131,38,16,'#435f54');rect(23,135,16,2,'#dfdfc6');rect(20,155,27,4,'#9b6d59');rect(23,151,25,4,'#d3bf92');rect(19,159,30,4,'#738a91');}
    else if(occupation==='engineer'||occupation==='clerk'){table(14,150);rect(23,132,25,16,'#526b70');rect(26,135,19,10,occupation==='engineer'?'#8bc3c5':'#d3caa7');rect(33,148,5,2,'#526b70');if(occupation==='engineer'){rect(29,138,12,1,'#466b78');rect(34,136,1,7,'#466b78');}else{rect(28,137,14,1,'#887f70');rect(28,140,10,1,'#887f70');rect(50,145,11,4,'#eee2c6');}}
    else if(occupation==='official'){rect(31,143,25,21,'#8d6a50');rect(27,140,33,4,'#b39872');for(var col=0;col<2;col++){rect(12+col*58,126,5,38,'#d5c7a7');rect(9+col*58,123,11,3,'#e4d8bd');rect(9+col*58,164,11,3,'#e4d8bd');}}
    else if(occupation==='artist'){rect(24,132,3,34,'#805e43');rect(55,132,3,34,'#805e43');rect(21,128,40,3,'#805e43');rect(28,130,26,23,'#eee2c5');rect(32,135,9,8,'#d39a78');rect(42,140,7,9,'#7b9a8c');rect(23,154,36,3,'#805e43');}
    else if(occupation==='homemaker'){rect(12,128,3,39,'#805e43');rect(72,128,3,39,'#805e43');rect(15,131,57,1,'#dfd6bf');rect(22,132,12,13,'#dfc1aa');rect(40,132,10,16,'#aac7c0');rect(56,132,11,11,'#e6ddc5');}
    if(stage==='birth'){rect(150,143,49,9,'#aa795b');rect(154,152,4,10,'#765344');rect(191,152,4,10,'#765344');rect(160,139,25,5,'#eee0be');rect(178,136,6,6,skins[region][0]);}
    if(stage==='childhood'){rect(134,158,25,3,'#719ea5');rect(142,152,10,6,'#eee4c8');rect(147,147,1,6,'#eee4c8');}
    if(stage==='school'||stage==='teen'){table(145,145);rect(158,138,14,7,'#d9caa4');rect(184,147,11,13,'#a26650');rect(186,145,7,3,'#735744');}
    if(stage==='youth'){rect(135,151,45,4,'#8b6a50');rect(139,155,3,10,'#715440');rect(174,155,3,10,'#715440');}
    if(stage==='love'){rect(135,110,4,53,'#d7c5a9');rect(190,110,4,53,'#d7c5a9');rect(139,105,51,5,'#d7c5a9');for(var f=0;f<9;f++)rect(139+f*6,104+f%2*3,4,4,'#d89592');}
    if(stage==='family'){table(145,148);rect(162,144,15,4,'#e9d7b7');rect(178,141,6,6,skins[region][0]);}
    if(stage==='career'){table(142,147);rect(155,128,24,16,'#526b70');rect(158,131,18,10,'#a4d3d0');rect(165,144,4,3,'#526b70');}
    if(stage==='midlife'||stage==='elder'){table(144,151);rect(163,145,9,6,'#e5d7bd');rect(172,147,3,3,'#e5d7bd');}
    if(stage==='memorial'){
      var tier=Number(opts.incomePct)>=67?2:Number(opts.incomePct)>=34?1:0, stoneW=22+tier*6, stoneH=29+tier*6, sx=161-Math.floor(stoneW/2), sy=163-stoneH, shape=(hash(String(opts.seed)+':stone')>>>0)%3;
      rect(sx,sy+6,stoneW,stoneH-6,'#c6c0ad');
      if(shape===0)rect(sx,sy,stoneW,6,'#c6c0ad');
      else if(shape===1){rect(sx+3,sy+2,stoneW-6,4,'#c6c0ad');rect(sx+6,sy,stoneW-12,2,'#c6c0ad');}
      else for(var peak=0;peak<6;peak++)rect(sx+Math.floor(stoneW/2)-1-peak*2,sy+peak,2+peak*4,1,'#c6c0ad');
      rect(157,sy+13,8,2,'#8e8b80');
      var candleCount=1+Math.min(4,Math.max(0,Math.floor(Number(opts.candles)||0)));for(var ca=0;ca<candleCount;ca++){rect(188+ca*7,153,4,10,'#eee0c1');rect(189+ca*7,149,2,4,'#f5c975');}
      var flowers=(season===0?9:season===3?2:season===2?4:6)+Math.floor(rand()*4);for(var fl=0;fl<flowers;fl++){var fx=105+fl*4,fy=155-fl%2*3;rect(fx,fy,1,9,seasonal.leaf);rect(fx-2,fy-2,4,3,season===3?'#e3e6db':'#d9a4a0');}
      person(245,166,age,0);
    } else person(stage==='birth'?122:stage==='love'?150:stage==='family'?125:stage==='elder'?210:215,165,age,0);
    var count=Math.max(0,Math.min(8,Math.floor(Number(opts.familyCount)||0)));for(var j=0;j<count;j++)person(35+j*19,166,Math.min(16,4+j*3),j+1);
  }
  var api={stageFor:stageFor,draw:draw,STAGES:STAGES,VARIANTS:VARIANTS};if(typeof module!=='undefined'&&module.exports)module.exports=api;if(root)root.L2Pixel=api;
})(typeof window!=='undefined'?window:null);
