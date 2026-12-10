(function(root){'use strict';
var tracks=[
 {zh:'晨光',en:'Morning Light',mode:0,bpm:52,tone:'sine'}, {zh:'静水',en:'Still Water',mode:1,bpm:48,tone:'triangle'},
 {zh:'远山',en:'Distant Hills',mode:2,bpm:56,tone:'sine'}, {zh:'微风',en:'Soft Breeze',mode:3,bpm:60,tone:'triangle'},
 {zh:'雨后',en:'After Rain',mode:4,bpm:50,tone:'sine'}, {zh:'月下',en:'Moonlight',mode:1,bpm:44,tone:'sine'},
 {zh:'归途',en:'Homeward',mode:2,bpm:54,tone:'triangle'}, {zh:'星河',en:'Star River',mode:3,bpm:46,tone:'sine'}
];
var modes=[[0,2,4,7,9],[0,3,5,7,10],[0,2,5,7,10],[0,3,5,8,10],[0,2,5,7,9]];
function colorToMode(hex){if(!/^#[0-9a-f]{6}$/i.test(hex||''))return 0;var r=parseInt(hex.slice(1,3),16)/255,g=parseInt(hex.slice(3,5),16)/255,b=parseInt(hex.slice(5,7),16)/255,max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,h=0;if(d){h=max===r?((g-b)/d+6)%6:max===g?(b-r)/d+2:(r-g)/d+4;h*=60;}return Math.floor(h/72)%modes.length;}
var api={tracks:tracks,colorToMode:colorToMode,defaults:{enabled:false,volume:0.18}};
if(typeof module!=='undefined'&&module.exports)module.exports=api;if(!root)return;root.L2Music=api;
var enabled=false,volume=0.18,track=0,ctx=null,gain=null,timer=null,view='',seed=1,randomState=1,step=0,roomMode=null,unlocked=false;
try{var savedVolume=root.localStorage.getItem('life2.music.volume');if(savedVolume!==null&&Number.isFinite(Number(savedVolume)))volume=Math.max(0,Math.min(0.5,Number(savedVolume)));track=Math.max(0,Math.min(tracks.length-1,Number(root.localStorage.getItem('life2.music.track'))||0));}catch(e){}
function random(){randomState=(Math.imul(randomState,1664525)+1013904223)>>>0;return randomState/4294967296;}
function stop(){clearTimeout(timer);timer=null;if(gain&&ctx)gain.gain.setTargetAtTime(0,ctx.currentTime,0.08);}
function note(freq,when,duration,type,level){var osc=ctx.createOscillator(),env=ctx.createGain();osc.type=type;osc.frequency.value=freq;env.gain.setValueAtTime(0.0001,when);env.gain.exponentialRampToValueAtTime(level,when+0.3);env.gain.exponentialRampToValueAtTime(0.0001,when+duration);osc.connect(env);env.connect(gain);osc.start(when);osc.stop(when+duration+0.05);}
function tick(){if(!enabled||!ctx||!['game','live','room'].includes(view))return;var p=tracks[track],scale=modes[roomMode==null?p.mode:roomMode],time=ctx.currentTime+0.05,beat=60/p.bpm,degree=Math.floor(random()*scale.length),oct=random()<0.25?12:0;note(220*Math.pow(2,(scale[degree]+oct)/12),time,beat*2.5,p.tone,0.35);if(step++%8===0)note(110,time,beat*9,'sine',0.18);timer=setTimeout(tick,beat*1000);}
function refresh(){stop();if(enabled&&unlocked&&ctx&&['game','live','room'].includes(view)){gain.gain.setTargetAtTime(volume,ctx.currentTime,0.1);tick();}sync();}
function sync(){document.querySelectorAll('[data-music-toggle]').forEach(function(el){el.checked=enabled;});document.querySelectorAll('[data-music-volume]').forEach(function(el){el.value=volume;});document.querySelectorAll('[data-music-track]').forEach(function(el){el.value=track;});}
api.setView=function(v,s){view=v;seed=Number(s)||1;randomState=seed>>>0;step=0;if(v!=='room')roomMode=null;refresh();};
api.setRoom=function(r){roomMode=colorToMode(root.L2Room.color(r));seed=Number(r.seed)||1;randomState=seed>>>0;step=0;refresh();};
api.mount=function(el){var t=root.L2I18n.t;el.innerHTML='<label><input type="checkbox" data-music-toggle> '+t('music.enabled')+'</label> <label>'+t('music.volume')+' <input type="range" min="0" max="0.5" step="0.01" data-music-volume></label> <label>'+t('music.track')+' <select data-music-track>'+tracks.map(function(x,i){return '<option value="'+i+'">'+(root.L2_LANG==='zh'?x.zh:x.en)+'</option>';}).join('')+'</select></label>';el.querySelector('[data-music-toggle]').onchange=function(e){enabled=e.target.checked;if(enabled){try{var C=root.AudioContext||root.webkitAudioContext;if(!C){enabled=false;sync();return;}if(!ctx){ctx=new C();gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination);}unlocked=true;ctx.resume();}catch(err){enabled=false;}}refresh();};el.querySelector('[data-music-volume]').oninput=function(e){volume=Number(e.target.value);try{root.localStorage.setItem('life2.music.volume',volume);}catch(err){}if(gain&&ctx&&enabled)gain.gain.setTargetAtTime(volume,ctx.currentTime,0.1);sync();};el.querySelector('[data-music-track]').onchange=function(e){track=Number(e.target.value);try{root.localStorage.setItem('life2.music.track',track);}catch(err){}randomState=seed>>>0;step=0;refresh();};sync();};
})(typeof window!=='undefined'?window:null);
