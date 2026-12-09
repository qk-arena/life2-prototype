(function(root){
  'use strict';
  var STAGES=['birth','childhood','school','youth','family','career','elder','memorial'];
  function stageFor(s){s=s||{}; var age=Number(s.age)||0; if(age<1)return 'birth'; if(age<7)return 'childhood'; if(age<18)return 'school'; if(age>=65)return 'elder'; if(age<30 && !s.married && !(s.children && s.children.length))return 'youth'; if(s.married || (s.children && s.children.length))return 'family'; if(s.employed)return 'career'; return 'youth';}
  function hash(s){var h=2166136261; s=String(s||''); for(var i=0;i<s.length;i++){h^=s.charCodeAt(i); h=Math.imul(h,16777619);} return h;}
  function rng(seed){return function(){var t=seed+=0x6D2B79F5; t=Math.imul(t^t>>>15,t|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296;};}
  function draw(canvas,opts){
    opts=opts||{}; var ctx=canvas.getContext('2d'); canvas.width=160; canvas.height=90; ctx.imageSmoothingEnabled=false; if(canvas.style) canvas.style.imageRendering='pixelated';
    var stage=STAGES.indexOf(opts.stage)>=0?opts.stage:'youth', age=Number(opts.age)||0, country=opts.country||{}, rand=rng((Number(opts.seed)||0)^hash(stage)^hash(country.id)), urban=!!opts.urban, era=opts.era||'now', income=String(country.incomeGroup||'').toLowerCase(), rich=/high|高/.test(income), poor=/low|低/.test(income);
    function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
    function tree(x,y){rect(x-2,y,4,17,'#735641'); rect(x-9,y-10,18,11,'#65866b'); rect(x-6,y-15,12,6,'#799879');}
    function person(x,y,a,col){var h=a<7?12:a<18?17:22; rect(x-3,y-h,6,6,a>=65?'#d8d5c5':'#483d39'); rect(x-3,y-h+3,6,5,'#d7a77e'); rect(x-4,y-h+8,8,h-12,col); rect(x-3,y-4,2,4,'#453f3b'); rect(x+1,y-4,2,4,'#453f3b');}
    var night=stage==='memorial', sunset=stage==='elder'; rect(0,0,160,90,night?'#202b39':sunset?'#dcab80':'#b8d2c8'); rect(0,64,160,26,night?'#344640':'#8ca985');
    if(!urban){for(var m=0;m<160;m+=20){var mh=9+Math.floor(rand()*12); rect(m,64-mh,25,mh,night?'#42554e':'#91ad98');} for(var f=0;f<4;f++)rect(0,72+f*5,160,1,'#9ab58b');}
    else {var bx=0; while(bx<160){var bw=poor?16:rich?10:13, bh=(era==='past'?12:era==='future'?34:22)+Math.floor(rand()*(era==='future'?25:17)); rect(bx,64-bh,bw-2,bh,night?'#394653':rich?'#718b88':'#8f9b8b'); for(var wy=67-bh;wy<60;wy+=7)for(var wx=bx+2;wx<bx+bw-3;wx+=5)rect(wx,wy,2,3,night?'#c8a96f':'#d7cba4'); if(era==='past')rect(bx+3,59-bh,3,6,'#6f7770'); bx+=bw; } if(era==='future'){rect(0,48,160,2,'#92dbce');rect(0,51,160,1,'#c8eee0');}}
    if(stage==='birth'||stage==='family'||stage==='school'||stage==='memorial'){
      rect(9,10,142,65,night?'#303644':'#e1c9a5'); rect(18,17,37,27,night?'#536879':'#a9d0cc'); rect(35,17,3,27,'#eee0bd'); rect(18,29,37,2,'#eee0bd'); rect(0,75,160,15,night?'#483f3e':'#a78365');
    }
    if(stage==='birth'){rect(79,58,42,8,'#aa795b');rect(83,66,4,9,'#765344');rect(113,66,4,9,'#765344');rect(89,53,20,6,'#eee0be');rect(95,50,5,5,'#d7a77e');rect(23,21,7,7,'#f2d79b');}
    if(stage==='childhood'){tree(32,49);rect(65,72,22,3,'#80aeb1');rect(72,68,9,3,'#eee4c8');rect(75,65,1,4,'#eee4c8');}
    if(stage==='school'){rect(64,19,61,29,'#506e5e');rect(69,24,29,2,'#d7e0bf');rect(69,30,42,2,'#d7e0bf');rect(134,14,2,39,'#805d48');rect(136,14,12,7,'#bf765e');}
    if(stage==='youth'){rect(0,75,160,15,'#8c8b7c');rect(12,59,35,4,'#d8c7a1');rect(15,63,3,12,'#6c6c64');rect(41,63,3,12,'#6c6c64');}
    if(stage==='family'){rect(63,62,58,5,'#906848');rect(67,67,3,12,'#76533e');rect(114,67,3,12,'#76533e');rect(83,58,13,4,'#e7dbbe');}
    if(stage==='career'){rect(63,61,59,5,'#8c6d55');rect(75,44,25,16,'#465f63');rect(78,47,19,10,'#a9cfca');rect(87,60,3,3,'#465f63');}
    if(stage==='elder'){tree(30,46);rect(72,63,49,4,'#785a47');rect(75,67,3,10,'#785a47');rect(115,67,3,10,'#785a47');rect(125,15,12,12,'#f1c78a');}
    if(stage==='memorial'){rect(72,51,18,23,'#d6c4a2');rect(78,43,6,8,'#e4ac4c');rect(80,40,2,5,'#f5db90');for(var i=0;i<5;i++){rect(41+i*3,68-i%2*3,2,8,'#759578');rect(40+i*3,66-i%2*3,4,3,'#d8aaa2');}}
    else {person(stage==='birth'?57:stage==='family'?55:stage==='elder'?100:112,78,age,'#b16f58'); var count=Math.max(0,Math.min(4,Math.floor(Number(opts.familyCount)||0))); for(var j=0;j<count;j++)person(20+j*11,80,j===0?Math.max(18,age-2):8+j*3,['#718d91','#b99a6d','#a77872','#819476'][j]);}
  }
  var api={stageFor:stageFor,draw:draw,STAGES:STAGES}; if(typeof module!=='undefined'&&module.exports)module.exports=api; if(root)root.L2Pixel=api;
})(typeof window!=='undefined'?window:null);
