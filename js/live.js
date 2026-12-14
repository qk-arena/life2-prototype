(function(root){'use strict';
function create(canvas){
 const ctx=canvas.getContext('2d'),bg=document.createElement('canvas'),b=bg.getContext('2d');bg.width=320;bg.height=180;
 let snap={},key='',effect='',effectAt=0,effectText='';
 let stroll=null,mainWalk=false,walkF=null,lastAnchor=null,lastPerf=0;
 const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
 const disk=(c,x,y,r,col)=>{for(let dy=-r;dy<=r;dy++){let dx=Math.floor(Math.sqrt(r*r-dy*dy));rect(c,x-dx,y+dy,dx*2+1,1,col);}};
 function culture(){return root.L2Culture.CULTURES[root.L2Culture.cultureFor(snap.country)];}
 function shade(hex,amount){const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,v+amount)).toString(16).padStart(2,'0');return '#'+f((n>>16)+amount)+f((n>>8&255)+amount)+f((n&255)+amount);}
 function building(x,y,w,h,night,kind){
  const c=culture(),arch=c.arch,era=snap.era||'now',seed=(Number(snap.seed)||0)+x,urban=((snap.incomePct||0)>45),shadeBy=night?-55:0;
  let wall=shade(era==='future'?'#a9c8ca':seed%2?c.wall:c.wallAlt,shadeBy),roof=shade(c.roof,shadeBy),trim=shade(c.trim,shadeBy);
  const flat=['dome','adobe','flatcolor','colonial'].includes(arch),stilt=arch==='stilt'&&!urban&&kind==='home',rise=arch==='thatch'?24:arch==='stilt'?22:arch==='gable'||arch==='slavic'?19:12;
  if(stilt){for(let xx=x+5;xx<x+w;xx+=w-12)rect(b,xx,y+h-10,3,14,shade('#765439',shadeBy));y-=5;h-=5;}
  rect(b,x,y,w,h,wall);
  if(flat){rect(b,x-2,y-4,w+4,5,roof);for(let xx=x;xx<x+w;xx+=9)rect(b,xx,y-7,5,3,wall);if(arch==='dome'||(arch==='adobe'&&seed%2===0)){let radius=Math.min(12,Math.floor(w/4));for(let dy=0;dy<radius;dy++){let dx=Math.floor(Math.sqrt(radius*radius-dy*dy));rect(b,x+w/2-dx,y-5-dy,dx*2,1,roof);}}}
  else{for(let i=0;i<rise;i++){let inset=Math.floor(i*(w/2+4)/rise);rect(b,x-4+inset,y-1-i,w+8-inset*2,1,roof);}if(arch==='tile'){rect(b,x-7,y-3,7,2,roof);rect(b,x+w,y-3,7,2,roof);rect(b,x+w/2-5,y-rise,10,2,trim);}}
  if(era==='past'&&(arch==='slavic'||arch==='stilt'||arch==='gable'))for(let yy=y+4;yy<y+h;yy+=5)rect(b,x+2,yy,w-4,1,shade(c.wallAlt,shadeBy-15));
  if(era==='future'){rect(b,x+3,y+3,w-6,3,'#8cf3ef');for(let yy=y+12;yy<y+h-12;yy+=12)rect(b,x+2,yy,w-4,1,'#8cf3ef');}
  if(arch==='gable'&&seed%2)for(let xx=x+8;xx<x+w;xx+=16)rect(b,xx,y+2,2,h-4,trim);
  if(['porch','veranda'].includes(arch)){rect(b,x-7,y+h-17,w+14,3,roof);rect(b,x-5,y+h-14,2,14,trim);rect(b,x+w+3,y+h-14,2,14,trim);}
  if(arch==='dome')for(let xx=x+3;xx<x+w-3;xx+=5)rect(b,xx,y+3,2,2,trim);
  for(let yy=y+10;yy<y+h-13;yy+=14)for(let xx=x+7;xx<x+w-7;xx+=14){let small=arch==='adobe'||arch==='flatcolor',ww=small?4:7;rect(b,xx-1,yy-1,ww+2,9,trim);rect(b,xx,yy,ww,7,night?'#f2ca78':'#6ea3af');if(arch==='tile'){rect(b,xx+3,yy,1,7,trim);rect(b,xx,yy+3,ww,1,trim);}if(arch==='terracotta'){rect(b,xx-2,yy,1,7,roof);rect(b,xx+ww+1,yy,1,7,roof);}}
  let dx=x+w-14,dy=y+h-19;rect(b,dx,dy,9,19,shade('#775343',shadeBy));if(['dome','flatcolor','colonial'].includes(arch)){rect(b,dx+1,dy-2,7,2,shade('#775343',shadeBy));rect(b,dx+3,dy-3,3,1,shade('#775343',shadeBy));}
  if(stilt)for(let yy=y+h-8;yy<y+h+4;yy+=3)rect(b,x+10,yy,9,1,trim);
  if(kind==='factory'){rect(b,x+w-16,y-38,10,35,shade('#a66650',shadeBy));rect(b,x+w-18,y-40,14,4,roof);}
 }
 function tree(x,y,night,index){const c=culture(),type=c.tree[index%c.tree.length],dark=night?'#315b54':'#3f8655',light=night?'#477663':'#76b85f',wood=night?'#584f48':'#825d3d';
  if(type==='palm'){for(let i=0;i<22;i++)rect(b,x+Math.floor(i*i/180)-2,y-i,3,1,wood);for(let i=-2;i<=2;i++)for(let j=0;j<12;j++)rect(b,x+2+i*j/3,y-22+Math.abs(i)*j/5,2,1,light);}
  else if(type==='acacia'){rect(b,x-2,y-23,4,25,wood);rect(b,x-15,y-27,30,5,dark);rect(b,x-11,y-31,22,5,light);}
  else if(type==='pine'||type==='cypress'){rect(b,x-2,y-22,4,24,wood);for(let i=0;i<27;i++){let width=type==='pine'?Math.floor(i/2)+1:Math.max(1,6-Math.abs(i-14)/3);rect(b,x-width,y-32+i,width*2,1,i%6<3?dark:light);}}
  else if(type==='banana'){rect(b,x-2,y-23,4,25,wood);for(let i=-2;i<=2;i++)for(let j=0;j<12;j++)rect(b,x+i*j/3,y-24+j/3,3,2,light);}
  else if(type==='bamboo'){for(let i=-2;i<=2;i++){rect(b,x+i*3,y-30+i%2*4,2,32,light);for(let yy=y-26;yy<y;yy+=7)rect(b,x+i*3,yy,2,1,dark);}}
  else if(type==='cactus'){rect(b,x-3,y-22,6,24,dark);rect(b,x-8,y-16,5,4,dark);rect(b,x-8,y-21,3,8,dark);rect(b,x+3,y-13,5,4,dark);rect(b,x+6,y-19,3,8,dark);}
  else{rect(b,x-2,y-19,5,23,wood);disk(b,x-8,y-23,8,dark);disk(b,x+7,y-24,9,dark);disk(b,x,y-31,10,dark);disk(b,x-8,y-26,5,light);disk(b,x+5,y-29,6,light);}}
 function landmark(night){const c=culture(),col=shade(c.wallAlt,night?-65:-20),type=c.landmark;for(let i=0;i<3;i++){let x=115+i*40,y=108;if(type==='dunes'||type==='savanna'||type==='sea'||type==='hills'){for(let j=0;j<35;j++)rect(b,x+j,y-Math.floor(Math.sin(j/35*Math.PI)*(type==='savanna'?3:9)),1,9,col);continue;}rect(b,x,y-21,8,21,col);if(type==='minaret'){rect(b,x-2,y-14,12,2,col);disk(b,x+4,y-23,4,col);}else if(type==='onion'){disk(b,x+4,y-25,7,col);rect(b,x+3,y-34,2,5,col);}else if(type==='pagoda'||type==='gopuram'){for(let j=0;j<4;j++)rect(b,x-7+j*2,y-9-j*6,22-j*4,3,col);}else if(type==='church'){rect(b,x+3,y-29,2,8,col);rect(b,x-2,y-23,12,3,col);}else{rect(b,x-6,y-12,20,12,col);rect(b,x+11,y-30,8,30,col);}}}
 function background(){const a=snap.activity||'idle',p=Number(snap.yearProgress)||0,night=p>=.78||p<.04,phase=night?'night':p<.14?'dawn':p>=.64?'dusk':'day',tier=Math.max(0,Math.min(3,Math.floor(((snap.incomePct||0)+(snap.netWorth>100000?30:0))/30))),season=(snap.age||0)%4,k=[a,tier,season,snap.seed,snap.country?.id,phase,snap.era,snap.sceneOverride,p<.04,snap.age===0].join('|');if(k===key)return;key=k;
 const skies={day:['#65b8dc','#80c9df','#a6d8df','#d6e5d2'],dawn:['#8cadd2','#b8c5d5','#efd0ae','#f5d8a5'],dusk:['#6d94bd','#bd9fac','#e9ad86','#f3cb91'],night:['#273c66','#344e78','#486589','#71859a']}[phase];for(let i=0;i<4;i++){rect(b,0,i*23,320,23,skies[i]);if(i)for(let x=0;x<320;x+=2)for(let y=i*23-2;y<i*23+2;y++)if((x/2+y)%2===0)rect(b,x,y,1,1,skies[i-1]);}
 disk(b,270,27,12,night?'rgba(220,228,239,.12)':'rgba(255,237,164,.20)');disk(b,270,27,7,night?'#f0e7cb':'#ffe39b');
 for(let i=0;i<12;i++){let x=i*30;rect(b,x,92-i%3*5,35,20,night?'#4d6373':'#a5c2aa');rect(b,x+7,87-i%3*5,22,8,night?'#4d6373':'#a5c2aa');}
 landmark(night);rect(b,0,110,320,70,shade(culture().ground,night?-50:10));rect(b,0,145,320,35,shade(culture().ground,night?-40:(season-1)*4));rect(b,0,145,320,2,night?'#56685d':'#dfbf8f');
 let seed=(Number(snap.seed)||7)>>>0;for(let i=0;i<350;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let x=seed%320;seed=(Math.imul(seed,1664525)+1013904223)>>>0;let y=112+seed%68;rect(b,x,y,1+(i%3===0),1,y<145?(night?'#698a66':'#579c54'):(night?'#91837a':'#a88d6d'));}for(let y=151;y<180;y+=9){rect(b,0,y,320,1,night?'#625f60':'#ad9376');for(let x=(y%2)*8;x<320;x+=22)rect(b,x,y,1,7,night?'#625f60':'#ad9376');}
 building(10,98,57,32,night,'home');for(let i=0;i<3;i++)tree(88+i*85,130,night,i);
 const box=(x,y,w,h,c)=>rect(b,x,y,w,h,c),wood=night?'#61515a':'#825737',dark=night?'#344858':'#405950';
 // Workstations are cached with the background; moving hands and tools are drawn above them.
 if(a==='farmer'){box(155,128,165,26,'#9b7049');for(let y=133;y<154;y+=8){box(155,y,165,2,'#704b35');for(let x=160;x<320;x+=16){box(x,y-6,2,6,'#43783e');box(x-3,y-7,8,3,'#8dc65c');}}}
 else if(a==='fisher'){box(220,123,100,40,'#58aab7');box(190,145,55,6,wood);box(197,151,42,4,'#684a3e');}
 else if(a==='merchant'){box(235,74,77,5,'#a94c3c');for(let i=0;i<9;i++)box(235+i*8,79,8,8,i%2?'#f6dfb5':'#d36248');box(238,87,3,52,wood);box(307,87,3,52,wood);box(232,125,82,9,wood);for(let i=0;i<7;i++){disk(b,239+i*11,120-i%2*6,6,['#e48d49','#81b55b','#e4bf55'][i%3]);}}
 else if(a==='teacher'){box(238,67,76,62,'#345d53');box(241,70,70,56,'#31574d');box(248,78,24,2,'#f3ead2');box(248,84,16,2,'#f3ead2');box(276,80,20,2,'#f3ead2');box(286,82,2,19,'#f3ead2');box(276,101,20,2,'#f3ead2');}
 else if(a==='engineer'){box(241,93,65,52,'#607b80');box(245,97,57,37,'#334f5a');disk(b,270,113,12,'#e9d7a9');disk(b,270,113,9,'#6d9ea0');box(269,104,2,10,'#313c42');box(284,128,14,4,'#d78c4e');}
 else if(a==='craftsman'){box(239,129,70,9,wood);box(246,138,5,17,wood);box(298,138,5,17,wood);box(257,119,36,8,'#4c5157');box(265,113,20,6,'#65717a');}
 else if(a==='artist'){box(261,83,4,67,wood);box(296,83,4,67,wood);box(254,78,53,48,'#f4e8ce');box(260,84,20,16,'#5da0b1');box(281,91,19,23,'#d07859');box(261,103,20,16,'#d9b653');}
 else if(['scholar','clerk','official','study'].includes(a)){box(233,125,81,9,wood);box(239,134,5,21,wood);box(304,134,5,21,wood);if(a==='clerk'){box(263,88,39,29,'#3c525c');box(267,92,31,21,'#91c8cf');box(280,117,4,8,'#3c525c');}else{box(257,117,43,7,'#f5e9cb');box(278,117,2,7,'#a48f70');}}
 else if(a==='retire'){box(238,127,45,5,wood);for(let i=0;i<4;i++)for(let j=0;j<4;j++)box(241+i*9,113+j*3,9,3,(i+j)%2?'#745c49':'#ead5a7');}
 else if(['sleep','sick'].includes(a)){box(155,139,115,9,wood);box(160,131,105,8,'#eee3d0');box(162,125,25,7,'#fff5df');}
 else if(a==='homemaker'){box(259,130,45,6,wood);}
 if(p<.04){for(let x=18;x<95;x+=10){box(x,83,9,1,'#e1c15d');disk(b,x+4,87,3,root.L2Pixel.sceneInfo(snap).region==='eastAsia'?'#cc3b32':root.L2Pixel.sceneInfo(snap).region==='mideast'?'#e3b443':['#e45448','#6ab4c8','#eacb5b'][x%3]);}for(let x=210;x<290;x+=10){box(x,75,9,1,'#e1c15d');disk(b,x+4,79,3,'#e6a64c');}}
 if(snap.sceneOverride==='wedding'){box(0,110,320,70,'#80ad70');box(105,146,110,34,'#b84346');box(116,75,5,70,'#ead4c2');box(199,75,5,70,'#ead4c2');for(let x=116;x<204;x+=5){let yy=75-Math.sin((x-116)/88*Math.PI)*25;disk(b,x,yy,4,['#f3d9ce','#e6a7a6','#fff0dd'][x%3]);}}
 if(snap.age===0){box(0,0,320,180,snap.era==='past'?'#b69a78':snap.era==='future'?'#c5e3e5':'#e8e4d7');if(snap.era==='past'){for(let x=0;x<320;x+=55)box(x,0,8,112,'#77523a');box(240,42,8,37,'#8b603c');disk(b,244,39,9,'#f2ca6d');}else if(snap.era==='future'){box(75,15,170,130,'#a0cbd0');box(88,25,144,115,'#d8f5f2');box(92,31,136,3,'#79eae9');}else{box(230,45,50,58,'#aec7c8');box(236,51,38,22,'#466e72');box(240,61,30,2,'#78e6a0');}box(40,119,120,12,snap.era==='past'?'#785036':'#b2b9b5');box(45,108,110,11,'#f4ede0');box(175,115,75,9,snap.era==='future'?'#7cdbdb':'#c5b1a1');box(180,100,65,16,'#f5eee0');}
 if(a==='sleep'&&snap.age!==0){box(48,119,55,8,'#d8c6a4');box(51,115,14,5,'#f7eed8');box(25,102,9,9,'#ffcf72');box(29,102,1,9,'#74513a');box(25,106,9,1,'#74513a');}if(snap.age!==0){box(303,113,2,52,dark);box(299,111,10,3,dark);box(301,114,6,6,night?'#ffe08b':'#ece0b3');}
 }
 function person(x,y,age,gender,pose,now,night,edge,scale=1){
  const c=culture(),female=gender==='female'||gender==='女',hash=Math.abs((Number(snap.seed)||0)*31+y*7+age*13+(female?1:0)),skin=shade(c.skin[hash%3],night?-30:0),hair=age>=65?'#c4bcb0':c.hair[hash%c.hair.length],shirt=shade(c.clothes[hash%3],night?-25:0),pants='#475c68',f=Math.floor(now/250)%2;
  const bob=pose==='stand'?Math.round(Math.sin(now/430)*1):0;if(pose==='stand')y+=bob;
  const R=(xx,yy,w,h,col)=>rect(ctx,x+xx*scale,y+yy*scale,w*scale,h*scale,col);
  if(pose==='lie'){R(-28,-18,48,13,shirt);R(-43,-21,18,18,skin);R(-43,-21,18,3,hair);R(-38,-13,2,2,'#302a28');R(-31,-8,4,1,'#763f3b');R(10,-15,22,10,pants);const breath=Math.round(Math.sin(now/520)*1);if(snap.activity==='sick')R(-42,-20+breath,16,4,'#a4dce3');else R(-12,-17+breath,42,14,'#9eb9bd');return;}
  const h=age<3?20:age<13?32:age<18?44:age<65?58:54,head=age<3?8:age<13?11:age<18?15:19,bw=Math.round(head*.85),top=-h,bodyY=top+head,bodyH=Math.round((h-head)*.52),legY=bodyY+bodyH,legH=-legY-2,hw=Math.floor(head/2),tired=pose==='sit'||snap.activity==='sick';
  R(-hw,top,head,head,skin);R(-hw,top,head,3,hair);R(-hw,top+3,2,head-5,hair);if(female)R(hw-2,top+3,3,head+4,hair);
  R(-5,top+7,3,1,'#302a28');R(2,top+7,3,1,'#302a28');R(-5,top+9,2,2,'#302a28');R(3,top+9,2,2,'#302a28');R(-2,top+(tired?15:14),5,1,'#763f3b');if(tired){R(-5,top+6,2,1,'#302a28');R(4,top+6,2,1,'#302a28');}
  R(-bw/2,bodyY,bw,bodyH,shirt);R(-bw/2,bodyY+bodyH-3,bw,2,c.trim);
  const region=root.L2Culture.cultureFor(snap.country);if(age>=18&&female&&['mideast','northAfrica'].includes(region)&&hash%2===0){R(-hw-1,top-1,head+2,4,shirt);R(-hw-1,top+3,3,head+9,shirt);R(hw-2,top+3,3,head+9,shirt);}if(female&&region==='southAsia')for(let i=0;i<bodyH;i++)R(-bw/2+i%bw,bodyY+i,2,1,c.trim);if(region==='subAfrica')for(let i=4;i<bodyH;i+=5)R(-bw/2,bodyY+i,bw,1,c.trim);
  if(pose==='sit'){R(-7,legY,19,6,pants);R(7,legY,6,legH,pants);R(7,-3,9,3,'#4e3e3a');}else{const stride=pose==='stand'&&(mainWalk||['commute','commute-school','play','home','social','date','childcare'].includes(snap.activity))?((mainWalk&&walkF!==null?walkF:f)?2:-2):0;R(-7+stride,legY,6,legH,pants);R(2-stride,legY,6,legH,pants);R(-8+stride,-3,7,3,'#4e3e3a');R(2-stride,-3,7,3,'#4e3e3a');}if(age>=65){R(12,-28,2,28,'#765439');R(10,-29,5,2,'#765439');}
  R(-bw/2-4,bodyY+3,4,15,shirt);R(-bw/2-4,bodyY+16,4,4,skin);R(bw/2,bodyY+3,5,15,shirt);R(bw/2,bodyY+16,4,4,skin);
 }
 function action(a,x,y,now){const f=Math.floor(now/250)%2,wood='#795136',ink='#343d43',skin='#e3ac80',white='#f5e9ce',sw=Math.round(Math.sin(now/530)*3);
  const R=(xx,yy,w,h,c)=>rect(ctx,x+xx,y+yy,w,h,c), line=(x1,y1,x2,y2,w,c)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x+x1,y+y1);ctx.lineTo(x+x2,y+y2);ctx.stroke();};
  if(a==='farmer'){line(5,-30,f?30:13,f?-4:-69,3,wood);line(f?30:13,f?-4:-69,f?43:27,f?-5:-69,5,ink);line(5,-30,18,f?-19:-45,5,skin);}
  else if(a==='fisher'){line(6,-31,24,-42,5,skin);ctx.strokeStyle=wood;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+20,y-40);ctx.quadraticCurveTo(x+51,y-82,x+74,y-57);ctx.stroke();ctx.strokeStyle=white;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+74,y-57);ctx.quadraticCurveTo(x+86,y-25,x+78,y-13);ctx.stroke();R(71,-12,16,1,white);R(74,-10,10,1,white);}
  else if(a==='merchant'){line(-8,-30,-18,-60,5,skin);R(-26,-76,17,17,'#e78249');R(-21,-79,5,4,'#568c42');line(8,-31,22,-45,5,skin);R(-2,-43,5,4,'#793e39');}
  else if(a==='craftsman'){line(7,-31,23,f?-26:-57,5,skin);line(23,f?-26:-57,36,f?-20:-72,4,wood);R(31,f?-22:-76,17,7,ink);if(f){R(42,-26,3,3,'#ffd760');R(49,-30,3,3,'#ffd760');}}
  else if(a==='teacher'){line(7,-32,26,-40,5,skin);line(25,-40,69,-62+sw,2,wood);line(-8,-28,-15,-20,4,skin);}
  else if(a==='scholar'||a==='study'){line(7,-28,35,-20+sw,5,skin);line(34,-24+sw,40,-15+sw,2,ink);R(31,-21,35,8,white);R(48,-21,1,8,wood);}
  else if(a==='clerk'){line(6,-28,36,-23+f*3,5,skin);line(3,-23,31,-19-f*3,5,skin);R(31,-20,32,3,ink);}
  else if(a==='engineer'){line(7,-30,34,-32,5,skin);line(28,-39,42,-25+sw,4,'#d9d6c9');R(39,-28+sw,9,5,'#d9d6c9');}
  else if(a==='official'){line(6,-30,22,-40,5,skin);R(17,-56+sw,23,23,white);R(20,-52+sw,16,2,'#87999b');R(20,-47+sw,13,2,'#87999b');R(55,-21,8,6,'#9d4841');}
  else if(a==='artist'){line(7,-30,29,-43+f*8,5,skin);line(27,-43+f*8,51,-58+f*8,2,wood);}
  else if(a==='homemaker'){R(-7,-31,15,24,'#ede1c8');line(7,-29,25,-24+sw,5,skin);R(23,-28,28,20,'#515d63');R(25,-31,24,4,'#b7c3be');}
  else if(a==='childcare'){line(-7,-32,-15,-47+sw,5,skin);line(7,-32,17,-47-sw,5,skin);person(x,y-42,2,'female','stand',now,false,false);}
  else if(a==='date'){R(15,-52+sw,3,3,'#cb454b');R(19,-52+sw,3,3,'#cb454b');R(16,-49+sw,5,3,'#cb454b');R(18,-46+sw,1,1,'#cb454b');}
  else if(a==='social'){R(13,-36+sw,7,9,'#eee4c9');}
  else if(a==='retire'){line(7,-30,35,-21+sw,5,skin);R(37,-24+sw,4,4,'#eee5d0');}
 }
 function strollAbs(s,anchor){const OUT=2100,HOLD=400,BACK=2100;const ez=u=>{u=Math.min(1,Math.max(0,u));return .65*u+.35*(1-Math.cos(Math.PI*u))/2;};const t=s.elapsed;if(t<OUT)return{absX:s.fromAbs+(s.toAbs-s.fromAbs)*ez(t/OUT),walking:true};if(t<OUT+HOLD)return{absX:s.toAbs,walking:false};return{absX:s.toAbs+(anchor-s.toAbs)*ez((t-OUT-HOLD)/BACK),walking:true};}
 function strollStart(){if(!snap||!snap.age||snap.age===0)return false;const a=snap.activity||'idle';if(a==='gone')return false;if(snap.sceneOverride==='wedding')return false;if(lastAnchor===null)return false;const curAbs=stroll?strollAbs(stroll,lastAnchor).absX:lastAnchor;let target=curAbs+(Math.random()<.5?-1:1)*(40+Math.random()*45);target=Math.max(28,Math.min(296,target));if(Math.abs(target-curAbs)<30)target=Math.max(28,Math.min(296,curAbs+(target>=curAbs?40:-40)));stroll={elapsed:0,fromAbs:curAbs,toAbs:target};return true;}
 function render(now){if(typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches)now=0;const perfNow=performance.now();if(stroll){if(snap.age===0||(snap.activity||'idle')==='gone'||snap.sceneOverride==='wedding')stroll=null;else{if(lastPerf){const d=perfNow-lastPerf;stroll.elapsed+=d>1500?250:Math.max(0,d);}if(stroll.elapsed>=4600)stroll=null;}}lastPerf=perfNow;background();ctx.setTransform(canvas.width/320,0,0,canvas.height/180,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(bg,0,0);const a=snap.activity||'idle',p=Number(snap.yearProgress)||0,night=p>=.78||p<.04,edge=!night&&(p<.14||p>=.64),tick=Math.floor(now/350);if(snap.age!==0)for(let i=0;i<3;i++){let x=Math.floor((now/150+i*115)%380)-35,y=16+i*9,col=night?'#71859e':'#f7f3df';disk(ctx,x,y,5,col);disk(ctx,x+7,y-3,7,col);disk(ctx,x+15,y,5,col);rect(ctx,x-4,y,24,4,col);}if(snap.age!==0&&['engineer','homemaker','childcare','sleep','sick'].includes(a)){let tier=Math.max(0,Math.min(3,Math.floor(((snap.incomePct||0)+(snap.netWorth>100000?30:0))/30))),sx=a==='engineer'?285:25,sy=a==='engineer'?39:130-[34,40,48,54][tier]-13;for(let i=0;i<3;i++){let d=(tick*2+i*11)%31;disk(ctx,sx+Math.floor(d/5),sy-d,2+i%2,night?'rgba(190,200,210,.45)':'rgba(244,239,220,.7)');}}if(snap.age!==0&&a==='fisher')for(let i=0;i<9;i++)rect(ctx,193+i*14,120+(i%3)*7+(tick%2),6,1,'#c8e8df');if(snap.age!==0&&night){disk(ctx,25,100,4,'rgba(255,210,110,.12)');disk(ctx,304,117,8,'rgba(255,218,123,.15)');disk(ctx,304,117,4,'rgba(255,218,123,.2)');}
 if(snap.age===0){person(210,112,0,snap.gender,'lie',now,false,false);person(102,112,30,'female','lie',now,false,false);person(165,135,35,'male','stand',now,false,false,.85);person(265,135,65,'female','stand',now,false,false,.85);}else if(snap.sceneOverride==='wedding'){person(145,145,snap.age,snap.gender,'stand',now,false,false);person(175,145,snap.spouseAge||30,'female','stand',now,false,false,.85);[48,78,242,272].forEach((x,i)=>person(x,150,55,i%2?'female':'male','stand',now,false,false,.85));}else if(a!=='gone'){
  let x=a==='commute'||a==='commute-school'?(p<.14?75+(p-.04)/.10*150:225-(p-.62)/.12*150):a==='date'?190:205, y=150, pose=['sleep','sick'].includes(a)?'lie':['unemployed','retire','social','scholar','clerk','official','study'].includes(a)?'sit':'stand';
  if(['play','home','social','date','childcare','unemployed'].includes(a))x+=Math.round(Math.sin(now/2400)*14);
  lastAnchor=x;let st={active:false,walking:false,t:0};if(stroll){const r=strollAbs(stroll,x);st={active:true,walking:r.walking,t:stroll.elapsed};x=Math.max(28,Math.min(296,Math.round(r.absX)));pose='stand';}walkF=st.walking?Math.floor(st.t/140)%2:null;if((a==='farmer'||a==='craftsman')&&!st.active){ctx.save();ctx.translate(x,y);ctx.rotate(a==='farmer'?(Math.floor(now/250)%2?.48:-.18):(Math.floor(now/250)%2?.15:-.12));person(0,0,snap.age||0,snap.gender,pose,now,night,edge);ctx.restore();}else{mainWalk=st.walking;person(x,y,snap.age||0,snap.gender,pose,now,night,edge);mainWalk=false;}if(!st.active)action(a,x,y,now);
  if(a==='retire')person(298,150,70,'male','sit',now,night,edge,.85);
  if(a==='date')person(245,150,snap.spouseAge||30,'female','stand',now,night,edge,.85);
  if(a==='social')(snap.companions||[]).slice(0,2).forEach((c,i)=>person(250+i*35,150,c.age,c.gender,'sit',now,night,edge,.85));
  if(['home','play'].includes(a)){let family=[];if(snap.showFather)family.push([snap.fatherAge||35,'male']);if(snap.showMother)family.push([snap.motherAge||33,'female']);if(snap.married)family.push([snap.spouseAge||35,'female']);family.slice(0,2).forEach((v,i)=>person(90+i*32,158,v[0],v[1],'stand',now,night,edge,.85));(snap.childrenAges||[]).slice().sort((a,b)=>a-b).slice(0,3).forEach((age,i)=>person(235+i*27,165,age,'male','stand',now,night,edge));}
 }
 if(['home','retire','sleep','sick'].includes(a)){const icons={apartment:'🏢',house:'🏠',car:'🔑',bicycle:'🚲',piano:'🎹',guitar:'🎸',camera:'📷',study:'📚',gym:'🏋',books:'📖',easel:'🎨',garden:'🪴',computer:'💻',furniture:'🛋'};ctx.font='10px sans-serif';(snap.shopItems||[]).forEach((id,i)=>{if(icons[id])ctx.fillText(icons[id],8+(i%10)*14,20+Math.floor(i/10)*12);});}
 if(effect==='stats'&&now-effectAt<1800){ctx.fillStyle='#fff2bd';ctx.font='7px sans-serif';ctx.fillText(effectText,145,100-(now-effectAt)/90);}if(effect==='echo'&&now-effectAt<1800){ctx.strokeStyle='#e9c45d';ctx.beginPath();ctx.arc(160,118,35,Math.PI,0);ctx.stroke();rect(ctx,159,140,2,-Math.min(12,(now-effectAt)/100),'#c3dd71');}if(effect&&now-effectAt<1200)for(let i=0;i<7;i++)rect(ctx,140+i*6,140-(now-effectAt)/50+Math.sin(i)*6,2,2,'#f4be75');}
 return{setSnapshot(s){snap=s;},render,stroll:strollStart,fx(name,data){effect=name;effectText=String(data||'').split(' · ').filter(x=>{const m=x.match(/[+-]\d+/);return m&&Math.abs(Number(m[0]))>=2;}).slice(0,2).join(' · ');effectAt=performance.now();},snapshotKey(){return key;}};
}root.L2Live={create};})(window);
