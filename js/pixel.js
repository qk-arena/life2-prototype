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
  function sceneInfo(opts){
    opts=opts||{}; var country=opts.country||{}, id=String(country.id||'').toLowerCase(), region=country.region||regionFor(id), occ=opts.occupation||'', seed=String(opts.seed==null?'':opts.seed), type;
    var inList=function(list){return (' '+list+' ').indexOf(' '+id+' ')>=0;};
    if(inList('ru ca se no fi')) type='snowtown';
    else if(inList('kz mn')) type='steppe';
    else if(!opts.urban && inList('jp gb ph id nz au')) type=occ==='fisher'?'harbor':((hash(seed+':coast')>>>0)%2?'island':'harbor');
    else if(!opts.urban && (region==='africa'||region==='mideast') && (country.incomeGroup==='low'||Number(country.gdpRank)<0.35)) type=inList('eg sd dz ma tn ly sa ye ir iq')?'oasis':'steppe';
    else if(occ==='fisher') type='harbor';
    else if(occ==='farmer') type='farmland';
    else if(opts.era==='future') type='future';
    else if(inList('in np th kh') && (hash(seed+':temple')>>>0)%5===0) type='temple';
    else if(occ==='teacher'||occ==='scholar') type='school';
    else if(occ==='merchant') type='market';
    else if(occ==='craftsman'&&!opts.urban) type='workshop';
    else if(opts.urban) type='city';
    else type=['farmland','workshop','market','school','temple'][(hash(seed+':scene')>>>0)%5];
    return {type:type,daypart:['dawn','day','dusk','night'][(hash(seed+'|'+(opts.deathAge!=null?opts.deathAge:opts.age||0)+'|'+(opts.name||''))>>>0)%4],season:['spring','summer','autumn','winter'][(hash(seed)>>>0)%4],region:region};
  }
  function draw(canvas,opts){
    opts=opts||{};var SS=2;canvas.width=320*SS;canvas.height=180*SS;var ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;if(canvas.style)canvas.style.imageRendering='pixelated';
    var stage=STAGES.indexOf(opts.stage)>=0?opts.stage:'youth', age=Math.max(0,Number(opts.age)||0), country=opts.country||{}, info=sceneInfo(opts), region=info.region, urban=!!opts.urban, era=['past','now','future'].indexOf(opts.era)>=0?opts.era:'now', q=Math.max(1,Math.min(5,Number(opts.q)||3)), rand=rng((Number(opts.seed)||0)^hash(stage)^hash(country.id)^hash(era)^(urban?19:0)^q);
    function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x*SS),Math.round(y*SS),Math.max(1,Math.round(w*SS)),Math.max(1,Math.round(h*SS)));}
    var night=info.daypart==='night', season=['spring','summer','autumn','winter'].indexOf(info.season);
    var seasons=[
      {ground:'#a4bd91',nightGround:'#405549',leaf:'#d884a4',top:'#f3b4c6',mark:'#d7e2ae'},
      {ground:'#83a66c',nightGround:'#394d40',leaf:'#34784a',top:'#58a35a',mark:'#b4c49a'},
      {ground:'#c0a66e',nightGround:'#59513c',leaf:'#b74335',top:'#e5a23e',mark:'#d6bd83'},
      {ground:'#d6ded4',nightGround:'#777f78',leaf:'#8c9280',top:'#f3f5ed',mark:'#eef1e9'}
    ], seasonal=seasons[season];
    var skies={dawn:['#c79bb2','#eec0ae','#f8dc9f'],day:['#8fbccb','#add8db','#ddebd8'],dusk:['#77648f','#c07f92','#f2b57e'],night:['#1d293f','#34445a','#665b70']}, sky=skies[info.daypart];
    for(var b=0;b<3;b++)rect(0,b*28,320,28,sky[b]);
    if(night){for(var st=0;st<65;st++){var starX=rand()*320,starY=rand()*66;rect(starX,starY,st%4===0?1:0.5,st%4===0?1:0.5,st%4===0?'#f4e9c8':'#e8dcb8');}for(var sp=0;sp<3;sp++){var spx=rand()*320,spy=rand()*60;rect(spx-1,spy,3,0.5,'#f4e9c8');rect(spx,spy-1,0.5,3,'#f4e9c8');}rect(269,12,13,13,'#f0dfa9');}
    else for(var cl=0;cl<5;cl++){var cx=rand()*320,cy=8+rand()*36;rect(cx,cy,23,4,'#eee5d4');rect(cx+5,cy-3,12,3,'#eee5d4');rect(cx+2,cy+3,19,1,'#dcd3c3');}
    function mix(a,b,t){var out='#';for(var i=1;i<7;i+=2)out+=Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0');return out;}
    function farLayer(){
      var color=mix(sky[2],'#211a13',0.18), x=0, w, h;
      switch(info.type){
        case 'city': case 'future':
          while(x<320){w=12+Math.floor(rand()*18);h=10+Math.floor(rand()*7);rect(x,84-h,w,h,color);x+=w+2;}break;
        case 'oasis':
          while(x<320){w=35+Math.floor(rand()*30);h=10+Math.floor(rand()*7);rect(x,84-h,w,h,color);rect(x+6,84-h-2,w-12,2,color);x+=w;}break;
        case 'harbor': case 'island': case 'snowtown':
          while(x<320){w=26+Math.floor(rand()*30);h=10+Math.floor(rand()*7);rect(x,84-h,w,h,color);rect(x+5,84-h-2,w-10,2,color);x+=w;}break;
        case 'steppe':
          while(x<320){w=12+Math.floor(rand()*15);h=10+Math.floor(rand()*7);rect(x,84-h,w,h,color);x+=w+7+rand()*8;}break;
        case 'farmland': case 'temple': case 'school': case 'workshop': case 'market':
          while(x<320){w=7+Math.floor(rand()*10);h=10+Math.floor(rand()*7);rect(x,84-h,w,h,color);x+=w-1;}break;
      }
    }
    farLayer();
    rect(0,84,320,96,night?seasonal.nightGround:seasonal.ground);
    function house(x,y,w,h,roof){rect(x,y,w,h,'#cdbb9e');rect(x-4,y-4,w+8,4,roof||'#82665c');rect(x+5,y+8,8,9,night?'#e4c47c':'#6f9291');rect(x+w-13,y+8,8,9,night?'#e4c47c':'#6f9291');rect(x+w/2-4,y+h-16,8,16,'#755748');rect(x+w/2-2,y+8,4,5,night?'#f2cd85':'#6f9291');if(season===3||info.type==='snowtown')rect(x-3,y-5,w+6,3,'#f2f3eb');}
    function tree(x,y){rect(x-2,y-27,4,27,'#765a46');if(season===3){rect(x-11,y-25,22,2,'#765a46');rect(x-7,y-32,2,8,'#765a46');rect(x+6,y-32,2,8,'#765a46');rect(x-8,y-33,16,2,'#f4f4ed');}else{rect(x-12,y-31,24,13,seasonal.leaf);rect(x-8,y-37,16,8,seasonal.top);}}
    function water(y){rect(0,y,320,180-y,'#6598a4');for(var i=0;i<14;i++)rect(i*25,y+8+(i%3)*8,14,2,'#a6c9c7');if(season===1)for(var j=0;j<7;j++){rect(8+j*45,y+16+(j%2)*9,10,3,'#4d9161');rect(12+j*45,y+14+(j%2)*9,3,2,'#e8aeb9');}}
    function lighthouse(x,y){rect(x,y,16,52,'#e9ddc6');rect(x-2,y+13,20,6,'#b76558');rect(x-2,y+32,20,6,'#b76558');rect(x-3,y-5,22,5,'#74554c');rect(x+4,y-10,8,5,'#f0d37e');}
    function stall(x,y){rect(x,y,3,34,'#755744');rect(x+40,y,3,34,'#755744');for(var i=0;i<5;i++)rect(x-2+i*9,y,9,6,i%2?'#e6d6ad':'#bd7562');rect(x-2,y+22,47,4,'#8c654b');rect(x+5,y+15,10,7,'#ba905f');rect(x+23,y+15,11,7,'#82985d');}
    switch(info.type){
      case 'harbor': water(112); house(8,80,45,31); lighthouse(282,55);rect(75,125,58,6,'#76513c');rect(82,131,44,5,'#9a6a48');rect(103,98,3,27,'#76513c');rect(106,102,18,17,'#e8dcc1');break;
      case 'island': water(105);rect(185,111,135,30,'#c8bb89');rect(210,103,110,12,'#a5ae7d');lighthouse(258,53);rect(35,141,30,7,'#5b7475');rect(95,121,20,8,'#5b7475');tree(205,110);break;
      case 'farmland': house(235,84,64,37);for(var f=0;f<6;f++)rect(0,123+f*9,230,3,'#98724e');rect(220,120,9,60,'#77a6ac');tree(210,119);break;
      case 'workshop': house(20,74,105,55);rect(99,52,12,23,'#765b50');rect(100,42,6,5,'#d1d2c5');rect(105,34,9,5,'#d1d2c5');rect(32,92,42,25,'#6c594e');rect(38,97,30,15,'#b5d1c4');stall(245,91);tree(220,124);break;
      case 'school': house(62,73,142,54,'#9c6659');rect(122,61,20,12,'#9c6659');rect(130,64,5,5,'#ead7a6');rect(231,68,2,58,'#66594e');rect(233,70,22,12,'#c77767');rect(0,134,320,4,'#d4be90');break;
      case 'market': stall(12,83);stall(82,94);stall(202,85);stall(267,96);rect(113,69,91,10,'#96765a');rect(123,72,70,3,'#e4d3a6');break;
      case 'temple': for(var m=0;m<7;m++)rect(m*48,84-m%2*13,55,22+m%2*13,'#859b8a');rect(75,80,9,49,'#995b4d');rect(207,80,9,49,'#995b4d');rect(65,76,160,7,'#76534c');rect(76,69,138,7,'#76534c');for(var step=0;step<4;step++)rect(108-step*8,127+step*5,66+step*16,4,'#c1bca9');tree(35,126);tree(278,126);break;
      case 'steppe': rect(48,97,88,31,'#d4c6a7');rect(55,89,74,8,'#d4c6a7');rect(67,83,50,6,'#d4c6a7');rect(85,107,15,21,'#815f51');for(var sheep=0;sheep<5;sheep++){rect(210+sheep*17,112+sheep%2*6,12,7,'#e4ddc8');rect(220+sheep*17,114+sheep%2*6,4,4,'#6c6258');}break;
      case 'oasis': rect(0,104,130,23,'#d5b77b');rect(190,94,130,35,'#c9a76d');rect(72,126,173,30,'#70a9ad');for(var palm=0;palm<3;palm++){var px=43+palm*100;rect(px,78,4,53,'#8a6547');rect(px-15,78,34,5,'#56805a');rect(px-9,72,22,7,'#65935d');}break;
      case 'snowtown': rect(0,84,320,96,'#dce5df');house(22,85,61,39,'#8e7a71');house(108,74,72,50,'#8e7a71');house(243,87,58,38,'#8e7a71');rect(155,60,9,14,'#786359');rect(157,50,8,5,'#e5e9e3');rect(163,42,10,5,'#e5e9e3');rect(0,142,320,23,'#a8c8d0');break;
      case 'city': for(var city=0;city<8;city++){var bx=city*42,bh=40+(city%3)*16;rect(bx,125-bh,36,bh,'#87999b');for(var wy=132-bh;wy<120;wy+=10)for(var wx=bx+5;wx<bx+33;wx+=9)rect(wx,wy,4,5,night?'#e5c67e':'#c0d6cf');rect(bx+7,127-bh,3,3,night?'#f2cd85':'#c0d6cf');}rect(0,132,320,29,'#7d7f78');for(var road=0;road<8;road++)rect(road*44,147,23,2,'#ded5b5');break;
      case 'future': for(var tower=0;tower<5;tower++){var tx=20+tower*66,th=50+(tower%3)*18;rect(tx,125-th,30,th,'#718f9e');rect(tx+5,119-th,20,6,'#a4d3d1');rect(tx+14,108-th,2,11,'#d2e9dc');for(var tw=0;tw<4;tw++)rect(tx+5,132-th+tw*11,20,2,'#b6e4dc');rect(tx+22,126-th,3,3,night?'#cfe4dd':'#b6e4dc');}rect(0,107,320,3,'#8ee7db');rect(0,113,320,2,'#c0f2dd');break;
    }
    if(['farmland','workshop','school','temple'].indexOf(info.type)<0 && info.type!=='island') {tree(12,130);tree(307,130);}
    if(info.type!=='harbor'&&info.type!=='island'){
      var snowy=season===3||info.type==='snowtown', grassBase=night?seasonal.nightGround:seasonal.ground;
      for(var g=0;g<(snowy?12:40);g++){var gx=rand()*320,gy=137+rand()*40;rect(gx,gy,1,2+Math.floor(rand()*2),snowy?'#eef1e9':mix(g%2?seasonal.leaf:grassBase,g%2?'#211a13':'#f5f0e6',0.18));}
      if(!snowy&&(season===0||season===1))for(var flower=0;flower<14;flower++)rect(rand()*320,137+rand()*40,1,1,seasonal.top);
    }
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
      var candleCount=1+Math.min(4,Math.max(0,Math.floor(Number(opts.candles)||0)));for(var ca=0;ca<candleCount;ca++){rect(185+ca*7,146,10,10,'rgba(245,201,117,.10)');rect(187+ca*7,148,6,6,'rgba(245,201,117,.16)');rect(188+ca*7,153,4,10,'#eee0c1');rect(189+ca*7,149,2,4,'#f5c975');}
      var flowers=(season===0?9:season===3?2:season===2?4:6)+Math.floor(rand()*4);for(var fl=0;fl<flowers;fl++){var fx=105+fl*4,fy=155-fl%2*3;rect(fx,fy,1,9,seasonal.leaf);rect(fx-2,fy-2,4,3,season===3?'#e3e6db':'#d9a4a0');}
      person(245,166,age,0);
    } else person(stage==='birth'?122:stage==='love'?150:stage==='family'?125:stage==='elder'?210:215,165,age,0);
    var count=Math.max(0,Math.min(8,Math.floor(Number(opts.familyCount)||0)));for(var j=0;j<count;j++)person(35+j*19,166,Math.min(16,4+j*3),j+1);
    for(var v=0;v<6;v++)rect(0,166+v*14/6,320,14/6,'rgba(24,18,12,'+(0.02+v*0.01).toFixed(2)+')');
    rect(0,0,320,1,'rgba(255,252,240,.25)');
  }
  var api={stageFor:stageFor,sceneInfo:sceneInfo,draw:draw,STAGES:STAGES,VARIANTS:VARIANTS};if(typeof module!=='undefined'&&module.exports)module.exports=api;if(root)root.L2Pixel=api;
})(typeof window!=='undefined'?window:null);
