(function(root){'use strict';
var labels={wall:['素纸','木格','砖墙','竹纹','云纹','拱券','星点','花枝','拼砖','织纹','书页','波浪','窗格','金弧'],floor:['木板','方砖','石板','竹席','地毯','人字木','六角砖','沙地'],view:['白昼','日落','夜晚','雨','雪','晨雾','星空'],clothes:['长衫','和服','纱丽','长袍','连衣裙','工装','披肩','坎肩','外套','围裙','制服','斗篷'],furniture:['茶具','铜壶','壁炉具','书架','矮桌','摇椅','屏风','花瓶','钟','灯','木箱','植物','相框','地球仪','收音机','织篮','陶罐','书堆','烛台','望远镜']};
var names={wall:['Paper','Timber','Brick','Bamboo','Cloud','Arch','Stars','Branches','Mosaic','Weave','Pages','Waves','Lattice','Golden arc'],floor:['Planks','Tiles','Stone','Mat','Rug','Herringbone','Hexagons','Sand'],view:['Day','Sunset','Night','Rain','Snow','Morning mist','Starry sky'],clothes:['Tunic','Kimono','Sari','Robe','Dress','Workwear','Shawl','Vest','Coat','Apron','Uniform','Cloak'],furniture:['Tea set','Copper pot','Fireplace tools','Bookshelf','Low table','Rocking chair','Screen','Vase','Clock','Lamp','Chest','Plant','Frame','Globe','Radio','Basket','Pottery','Books','Candlestick','Telescope']};
// Additional cultural objects have their own shape parameters and silhouettes.
var cultural=[['拱窗灯','Arched lantern'],['挂毯','Tapestry'],['非洲木雕','African carving'],['编织毯','Woven blanket'],['南亚铜器','South Asian brass vessel'],['纱幔','Drapery'],['拉美陶器','Latin American pottery'],['吊床','Hammock'],['北欧木器','Nordic wooden bowl'],['大洋洲贝饰','Oceanian shell ornament'],['茶屏','Tea screen']];
cultural.forEach(function(v){labels.furniture.push(v[0]);names.furniture.push(v[1]);});
var base=[];Object.keys(labels).forEach(function(kind){labels[kind].forEach(function(zh,i){base.push({id:kind+i,kind:kind,zh:zh,en:names[kind][i],shape:i,drawId:kind+'-'+i});});});
var themes=[['闪耀之村','Shining village'],['四季与天气','Seasons and weather'],['房屋造型','House styling'],['特色房间','Special rooms'],['衣橱','Wardrobe'],['年末与新年','Year end'],['回响','Echoes']];
var packs=themes.map(function(n,i){return {id:'pack'+i,zh:n[0],en:n[1],price:2,owned:true,items:Array.from({length:i===4?12:8},function(_,j){return {id:'p'+i+'-'+j,kind:i===4?'clothes':'furniture',zh:n[0]+' '+(j+1),en:n[1]+' '+(j+1),shape:i*12+j,drawId:'pack-'+i+'-'+j};})};}); // 收费启用时在此改为由权益层读取 owned；测试期全部拥有。
// Seasonal windows are selectable as views, rather than placed as furniture.
[['春花','Spring blossoms'],['夏绿','Summer greenery'],['秋叶','Autumn leaves'],['冬树','Winter trees']].forEach(function(n,i){var v=packs[1].items[i];v.kind='view';v.zh=n[0];v.en=n[1];v.shape=7+i;});
// Every pack entry has a named subject; IDs remain stable for saved rooms.
var packNames=[
[['村灯','Village lantern'],['金顶','Golden roof'],['灯柱','Lamppost'],['拱门','Village arch'],['路标','Signpost'],['喷泉','Fountain'],['钟楼','Bell tower'],['花坛','Flower bed']],
[['春花','Spring blossoms'],['夏绿','Summer greenery'],['秋叶','Autumn leaves'],['冬树','Winter trees'],['雨伞架','Umbrella stand'],['雪人','Snowman'],['风向标','Weather vane'],['雨水桶','Rain barrel']],
[['尖顶屋','Gabled house'],['圆顶屋','Domed house'],['阶梯屋','Stepped house'],['屋顶天窗','Dormer'],['烟囱','Chimney'],['门廊','Porch'],['百叶窗','Shutters'],['屋顶花园','Roof garden']],
[['书房','Study'],['茶室','Tea room'],['书桌','Writing desk'],['茶柜','Tea cabinet'],['阅读椅','Reading chair'],['茶炉','Tea stove'],['书架梯','Library ladder'],['茶席','Tea mat']],
[['和服式','Kimono'],['长袍','Long robe'],['纱丽式','Sari'],['西装','Suit'],['韩服式','Hanbok'],['旗袍式','Qipao'],['游牧袍','Nomad robe'],['和服外褂','Haori'],['披肩裙','Shawl dress'],['围裙服','Apron dress'],['绣花坎肩','Embroidered vest'],['斗篷服','Cloak']],
[['灯串','String lights'],['门饰','Door wreath'],['桌饰','Table centerpiece'],['树饰','Tree ornament'],['节日树','Festive tree'],['礼物堆','Gift stack'],['节日烛台','Holiday candles'],['纸星','Paper star']],
[['金弧纹壁纸','Golden arc wallpaper'],['种子盆栽','Seed pot'],['信件墙','Letter wall'],['家系树框','Family tree frame'],['怀表架','Pocket watch stand'],['幼苗架','Seedling shelf'],['回忆盒','Memory box'],['回响灯','Echo lantern']]];
packs.forEach(function(p,i){p.items.forEach(function(it,j){it.zh=packNames[i][j][0];it.en=packNames[i][j][1];});});
packs[3].items[0].kind='room';packs[3].items[1].kind='room';
packs[6].items[0].kind='wall';packs[6].items[0].shape=13;
var rewards=['丝带礼盒','丝带花环','感谢灯笼','邀请信','相聚树','同行灯'].map(function(n,i){return {id:'reward'+i,kind:'furniture',zh:n,en:['Ribbon gift','Ribbon wreath','Thank-you lantern','Invitation letter','Gathering tree','Companion light'][i],shape:100+i,drawId:'reward-'+i,reward:i<3?'gift':'inv',threshold:i%3+1};});
function unlocked(item,records){if(!item.reward)return true;return (records||[]).filter(function(x){return x.kind===item.reward&&(item.reward==='gift'||x.done);}).length>=item.threshold;}
function defaults(){return {wall:'wall0',floor:'floor0',view:'view0',clothes:'clothes0',music:0,room:null,person:'solo',slots:Array(8).fill(null)};}
function load(s){try{return Object.assign(defaults(),JSON.parse(s.getItem('life2.decor')||'{}'));}catch(e){return defaults();}}
function save(state,s){s.setItem('life2.decor',JSON.stringify(state));}
var allItems=base.concat.apply(base.slice(0),packs.map(function(p){return p.items;})).concat(rewards);
function item(id){return allItems.find(function(x){return x.id===id;});}
// A single scene renderer is used by the editor, room and the village home.
function render(ctx,state,options){
 options=options||{};state=Object.assign(defaults(),state||{});var W=640,H=360;
 ctx.save();ctx.translate(options.x||0,options.y||0);ctx.scale((options.width||W)/W,(options.height||H)/H);
 function r(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h);}
 var wall=item(state.wall)||base[0],floor=item(state.floor)||item('floor0'),view=item(state.view)||item('view0'),wi=wall.shape,fi=floor.shape,vi=view.shape;
 r(0,0,640,235,'#e8d9c1');for(var y=8;y<230;y+=24)for(var x=8;x<640;x+=32){var a=(wi%7)+1;r(x+(y%48?12:0),y,2+a*2,2+(wi%3)*2,'#b9a28d');if(wi>=7)r(x+10,y+9,3,3+(wi-7),'#b9a28d');}
 if(state.wall==='p6-0'){r(0,0,640,235,'#53463e');for(var ay=10;ay<230;ay+=42)for(var ax=10;ax<640;ax+=48){r(ax+4,ay+9,4,16,'#d3b475');r(ax+8,ay+5,4,4,'#d3b475');r(ax+12,ay+1,16,4,'#d3b475');r(ax+28,ay+5,4,4,'#d3b475');r(ax+32,ay+9,4,16,'#d3b475');}}
 r(0,235,640,125,'#aa9073');for(var y=240;y<360;y+=12+fi*2){r(0,y,640,2,'#796650');for(var x=(y%2)*18;x<640;x+=36+fi*5)r(x,y,2,8+fi,'#796650');}
 r(236,25,168,126,'#604d40');r(242,31,156,114,['#a3d2e2','#eaa87e','#334c72','#879eaa','#d9e5e7','#c1d2ca','#202d59'][vi%7]);
 if(vi>=7&&vi<=10){r(242,31,156,114,['#c9e6df','#a9d7e3','#e8c39a','#c5d9e3'][vi-7]);r(242,119,156,26,['#9dbc83','#70a66f','#c79b65','#eff2e9'][vi-7]);for(var n=0;n<4;n++){var tx=252+n*38;r(tx+9,75,5,47,'#705744');r(tx,69,23,17,['#e9b9c2','#6c9f70','#c6754f','#e8eee9'][vi-7]);}}else if(vi===0||vi===1){r(330,45,20,20,'#f3db99');r(242,113,156,32,'#829c79');}else if(vi===2){r(260,48,15,15,'#f4e7bb');r(242,125,156,20,'#53677a');}else if(vi===5){for(var n=0;n<5;n++)r(245,65+n*15,145-n*12,4,'#e0e8df');}else {for(var n=0;n<24;n++)r(246+(n*37)%145,35+(n*23)%100,vi===3?2:4,vi===3?10:4,'#f2f3ec');}
 r(317,31,5,114,'#604d40');r(242,85,156,5,'#604d40');
 // Theme rooms fill the scene and still leave the character and slots usable.
 if(state.room==='p3-0'){r(20,24,150,200,'#694d3c');for(var q=0;q<5;q++){r(28,32+q*37,134,5,'#c2a074');for(var z=0;z<9;z++)r(30+z*14,38+q*37,9,25,['#a35f50','#c7aa76','#667d69'][z%3]);}r(445,150,140,12,'#72513b');r(457,162,10,65,'#72513b');r(565,162,10,65,'#72513b');r(490,132,50,17,'#e2c995');}
 if(state.room==='p3-1'){r(20,30,155,193,'#bda77f');for(var q=0;q<4;q++){r(27+q*37,35,3,180,'#6c5847');r(27,65+q*37,140,3,'#6c5847');}r(420,197,175,12,'#75553e');r(440,209,12,20,'#75553e');r(565,209,12,20,'#75553e');r(470,181,30,16,'#a6a17a');r(510,186,14,11,'#e6d9be');r(530,186,14,11,'#e6d9be');r(410,232,200,9,'#c6a67d');}

 (state.slots||[]).slice(0,8).forEach(function(id,i){var it=item(id);if(!it)return;var x=20+(i%4)*150,y=250+Math.floor(i/4)*42;ctx.save();ctx.translate(x,y);ctx.scale(1.6,1.6);drawObject(ctx,it,0,0);ctx.restore();});
 drawPerson(ctx,state.clothes,options.personX==null?320:options.personX,280);if(state.person==='family'){drawPerson(ctx,state.clothes,280,285);drawPerson(ctx,state.clothes,360,285);}ctx.restore();
}
function drawPerson(ctx,id,x,y){var it=item(id),n=it?it.shape:0;
 if(/^p4-/.test(id||'')){drawWardrobe(ctx,Number(id.slice(3)),x,y);return;}function r(a,b,w,h,c){ctx.fillStyle=c;ctx.fillRect(x+a,y+b,w,h);}var c=['#aa655a','#638982','#777397','#b99862'][n%4];r(-6,-18,12,12,'#e9c4a3');r(-8,-7,16,17,c);r(-7,10,5,10,'#554b48');r(2,10,5,10,'#554b48');switch(n%12){case 0:r(-10,2,20,15,c);break;case 1:r(-15,-5,30,8,c);r(-10,8,20,12,c);break;case 2:r(-12,0,23,19,c);r(-5,-5,4,22,'#e9d1a5');break;case 3:r(-12,-5,24,25,c);break;case 4:r(-13,5,26,15,c);break;case 5:r(-9,-5,18,8,c);r(-2,0,4,10,'#d6bd90');break;case 6:r(-15,-7,30,7,c);break;case 7:r(-6,-6,12,12,'#e0c79e');break;case 8:r(-10,-7,20,20,c);r(-1,-6,2,18,'#e3d4b5');break;case 9:r(-6,0,12,16,'#e8d9bd');break;case 10:r(-8,-5,16,4,'#e6d9be');r(-3,0,6,3,'#e6d9be');break;case 11:r(-15,-7,30,23,c);break;}}
// Individual garment silhouettes and construction details, drawn on the character.
function drawWardrobe(ctx,n,x,y){
 function r(a,b,w,h,c){ctx.fillStyle=c;ctx.fillRect(x+a,y+b,w,h);}
 var cloth=['#a45f59','#6b7e87','#a77872','#4e5967','#ba8890','#a74d50','#8b7658','#687c78','#896f8e','#7e8b71','#796a88','#67576e'][n],trim='#e4c9a1';
 r(-6,-18,12,12,'#e9c4a3');r(-6,12,4,8,'#554b48');r(2,12,4,8,'#554b48');
 switch(n){
 case 0:r(-8,-7,16,23,cloth);r(-15,-5,7,12,cloth);r(8,-5,7,12,cloth);r(-9,4,18,4,trim);r(-5,-6,3,10,trim);break;
 case 1:r(-10,-7,20,26,cloth);r(-13,-4,3,17,cloth);r(10,-4,3,17,cloth);r(-1,-6,2,23,trim);break;
 case 2:r(-8,-7,16,13,cloth);r(-11,5,22,14,cloth);r(-9,-5,4,6,trim);r(-6,0,4,6,trim);r(-3,5,4,6,trim);r(0,10,4,7,trim);break;
 case 3:r(-9,-7,18,18,cloth);r(-11,-5,4,14,cloth);r(7,-5,4,14,cloth);r(-7,10,5,9,cloth);r(2,10,5,9,cloth);r(-3,-7,6,9,trim);r(-1,-4,2,8,'#9b5951');break;
 case 4:r(-9,-7,18,10,cloth);r(-13,2,26,16,cloth);r(-7,-6,14,3,trim);r(-2,-2,4,9,trim);r(-16,-4,7,7,cloth);r(9,-4,7,7,cloth);break;
 case 5:r(-8,-7,16,14,cloth);r(-10,7,20,12,cloth);r(5,10,5,9,'#e9c4a3');r(1,-6,5,3,trim);r(4,-3,3,9,trim);break;
 case 6:r(-10,-7,20,25,cloth);r(-14,-3,5,15,cloth);r(9,-3,5,15,cloth);r(-10,3,20,3,trim);r(3,-6,3,21,trim);r(-12,15,5,4,cloth);break;
 case 7:r(-8,-7,16,23,trim);r(-14,-7,8,20,cloth);r(6,-7,8,20,cloth);r(-10,12,7,7,cloth);r(3,12,7,7,cloth);r(-3,2,6,3,cloth);break;
 case 8:r(-8,-7,16,13,cloth);r(-12,6,24,13,cloth);r(-15,-6,30,5,trim);r(-14,-1,5,9,trim);r(9,-1,5,9,trim);break;
 case 9:r(-9,-7,18,24,cloth);r(-6,0,12,17,trim);r(-4,-6,3,7,trim);r(1,-6,3,7,trim);r(-4,9,8,3,cloth);break;
 case 10:r(-10,-6,20,22,trim);r(-8,-7,6,16,cloth);r(2,-7,6,16,cloth);r(-6,-2,3,3,trim);r(3,-2,3,3,trim);r(-8,11,6,8,cloth);r(2,11,6,8,cloth);break;
 case 11:r(-8,-7,16,20,cloth);r(-13,-4,26,18,cloth);r(-16,3,32,15,cloth);r(-4,-7,8,3,trim);r(-1,-4,2,7,trim);break;
 }
}
// Pixel components are local coordinates, width, height and palette index.
var packSprites={
0:[
[[10,-23,12,4,0],[7,-19,18,20,0],[10,-16,12,13,1],[13,1,6,8,0],[7,9,18,3,0]],
[[0,-7,32,5,0],[4,-12,24,5,1],[8,-17,16,5,1],[12,-22,8,5,1],[3,-2,26,14,0]],
[[14,-22,4,32,0],[8,-22,16,9,1],[11,-27,10,5,0],[7,10,18,3,0]],
[[0,-8,5,21,0],[27,-8,5,21,0],[4,-16,24,8,0],[9,-21,14,5,1],[5,-8,22,4,1]],
[[14,-20,4,32,0],[2,-17,25,7,0],[6,-15,15,2,1],[8,-7,22,6,1]],
[[0,6,32,5,0],[4,1,24,5,1],[13,-17,5,18,0],[8,-12,15,3,1],[5,-8,4,5,1],[23,-8,4,5,1]],
[[5,-14,22,26,0],[9,-22,14,8,1],[13,-27,6,5,0],[9,-9,14,10,1],[14,2,4,10,1]],
[[0,4,32,8,0],[3,1,26,4,1],[5,-8,3,9,2],[14,-13,3,14,2],[23,-9,3,10,2],[2,-11,9,5,1],[11,-16,9,5,1],[20,-12,9,5,1]]],
1:[null,null,null,null,[[4,-17,24,4,0],[6,-13,20,13,1],[12,0,3,10,0],[9,10,12,3,0],[17,-9,3,16,0]],[[10,-22,12,10,1],[6,-12,20,20,1],[11,-19,3,3,0],[18,-19,3,3,0],[13,-6,4,4,0],[13,1,4,4,0],[7,-25,18,3,0]],[[14,-23,3,34,0],[2,-17,26,3,0],[3,-20,7,9,1],[21,-22,7,12,1],[10,-27,12,3,0]],[[4,-10,24,21,0],[7,-15,18,5,1],[7,-6,18,3,1],[7,3,18,3,1],[11,-20,3,5,2],[19,-23,3,8,2]]],
2:[
[[1,-5,30,17,0],[0,-8,32,4,1],[5,-13,22,5,1],[10,-18,12,5,1],[13,2,6,10,1]],
[[2,-4,28,16,0],[3,-10,26,6,1],[7,-16,18,6,1],[12,-20,8,4,1],[6,0,6,6,1],[20,0,6,6,1]],
[[0,0,32,12,0],[4,-6,24,6,0],[9,-12,19,6,1],[15,-18,13,6,1],[21,-23,7,5,1],[4,4,6,8,1]],
[[2,3,28,8,0],[7,-4,18,7,1],[10,-11,12,7,0],[12,-8,8,8,1],[5,11,22,2,0]],
[[7,-20,17,31,0],[5,-23,21,4,1],[11,-15,9,3,1],[9,-8,13,3,1],[11,-1,9,3,1]],
[[2,-13,28,5,1],[5,-8,4,20,0],[23,-8,4,20,0],[10,8,12,4,0],[12,-6,8,14,1]],
[[1,-18,9,29,0],[22,-18,9,29,0],[3,-14,5,3,1],[3,-6,5,3,1],[3,2,5,3,1],[24,-14,5,3,1],[24,-6,5,3,1],[24,2,5,3,1]],
[[0,7,32,5,0],[4,1,24,6,1],[8,-6,3,7,2],[15,-13,3,14,2],[23,-8,3,9,2],[5,-9,9,4,2],[12,-16,10,4,2],[20,-11,9,4,2]]],
3:[null,null,[[0,0,32,5,0],[4,5,4,10,0],[24,5,4,10,0],[8,-4,14,4,1],[22,-8,5,8,1]],[[2,-19,28,32,0],[5,-16,22,10,1],[5,-3,22,12,1],[12,0,3,3,0],[18,0,3,3,0]],[[3,-18,5,28,0],[5,-18,18,5,1],[5,-3,23,5,1],[23,2,5,10,0],[0,10,29,3,0]],[[4,-11,24,22,0],[7,-8,18,12,1],[10,-20,12,9,0],[13,-24,6,4,1],[1,11,30,3,0]],[[2,-23,4,36,0],[25,-23,4,36,0],[6,-18,19,3,1],[6,-10,19,3,1],[6,-2,19,3,1],[6,6,19,3,1]],[[0,1,32,12,1],[3,3,26,8,0],[5,5,22,4,1],[11,-4,11,5,2],[14,-8,5,4,1]]],
5:[[[0,-18,32,3,0],[2,-15,4,5,1],[9,-12,4,5,2],[16,-15,4,5,1],[24,-12,4,5,2]],[[8,-21,16,4,2],[4,-17,5,20,2],[23,-17,5,20,2],[8,3,16,4,2],[12,-11,8,8,1],[14,7,4,6,1]],[[0,4,32,5,0],[3,9,4,6,0],[25,9,4,6,0],[13,-12,6,16,1],[9,-17,14,5,2],[4,-2,24,4,2]],[[13,-23,6,4,0],[8,-19,16,4,1],[5,-15,22,17,1],[8,2,16,4,1],[13,6,6,4,0],[10,-12,4,4,2],[19,-5,4,4,2]],[[13,-24,6,5,2],[8,-19,16,6,2],[4,-13,24,7,2],[0,-6,32,10,2],[12,4,8,8,0],[6,-11,3,3,1],[22,-4,3,3,1]],[[1,-4,13,16,1],[17,-11,14,23,0],[5,-8,5,20,2],[22,-15,4,27,1],[17,-4,14,4,2]],[[0,9,32,4,0],[4,-8,6,17,1],[13,-17,6,26,1],[22,-5,6,14,1],[6,-13,2,5,2],[15,-22,2,5,2],[24,-10,2,5,2]],[[13,-24,6,10,1],[4,-19,24,6,1],[8,-13,16,5,1],[5,-8,8,10,1],[19,-8,8,10,1],[13,-15,6,11,2]]],
6:[null,[[5,0,22,12,0],[8,-5,16,5,1],[14,-17,4,12,2],[7,-15,8,4,2],[17,-20,9,4,2]],[[0,-20,32,33,0],[3,-17,12,9,1],[17,-14,12,9,1],[4,-3,12,9,1],[18,1,11,8,1],[4,-16,10,2,0],[18,-13,10,2,0]],[[1,-22,30,35,0],[4,-19,24,29,1],[14,-4,4,12,0],[8,-11,16,8,2],[5,-15,9,6,2],[18,-17,9,7,2]],[[4,9,24,4,0],[14,-19,4,28,0],[7,-18,18,18,1],[10,-15,12,12,0],[13,-12,6,6,1],[16,-20,5,3,0]],[[1,-21,4,34,0],[27,-21,4,34,0],[4,-10,24,3,0],[4,4,24,3,0],[7,-16,6,6,2],[18,-18,6,8,2],[7,-3,6,7,2],[18,-5,6,9,2]],[[1,-7,30,19,0],[4,-12,24,5,1],[5,-3,22,11,1],[13,0,6,4,0]],[[8,-22,16,4,0],[5,-18,22,26,0],[9,-14,14,18,1],[13,-10,6,10,2],[11,8,10,5,0],[14,-27,4,5,1]]]
};
function drawPackObject(ctx,it,x,y){var match=/^p(\d)-(\d+)$/.exec(it.id);if(!match)return false;var sprites=packSprites[+match[1]],parts=sprites&&sprites[+match[2]];if(!parts)return false;var colors=['#80583f','#e4c588','#77946c'];parts.forEach(function(a){ctx.fillStyle=colors[a[4]];ctx.fillRect(x+a[0],y+a[1],a[2],a[3]);});return true;}
function drawObject(ctx,it,x,y){if(drawPackObject(ctx,it,x,y))return;var n=it.shape;function r(a,b,w,h,c){ctx.fillStyle=c;ctx.fillRect(x+a,y+b,w,h);}var c='#80583f',gold='#d3b475';switch(n){case 0:r(0,4,25,6,c);r(3,-4,8,8,gold);r(16,-5,7,9,gold);r(19,-9,3,4,gold);break;case 1:r(3,-10,15,20,gold);r(7,-17,7,8,gold);r(18,-7,9,3,gold);r(24,-10,3,6,gold);r(1,10,20,3,c);break;case 2:r(0,8,28,4,c);r(5,-16,3,24,c);r(14,-14,3,22,c);r(23,-18,3,26,c);r(2,-18,9,3,gold);break;case 3:r(0,-20,25,33,c);for(var k=0;k<3;k++){r(3,-15+k*10,19,3,gold);}break;case 4:r(0,0,30,5,c);r(4,5,3,12,c);r(23,5,3,12,c);break;case 5:r(3,-15,5,22,c);r(5,-5,18,4,c);r(20,-5,4,15,c);r(0,12,29,3,c);break;case 6:for(var k=0;k<3;k++){r(k*10,-20,9,32,c);r(k*10+2,-17,5,23,gold);}break;case 7:r(5,-12,14,22,gold);r(8,-18,8,8,gold);r(3,9,18,3,c);break;case 8:r(4,-20,18,32,c);r(7,-17,12,12,gold);r(12,-14,2,6,c);break;case 9:r(13,-20,3,31,c);r(4,-20,21,7,gold);r(6,10,17,3,c);break;case 20: r(5,-13,20,25,c);r(8,-18,14,5,c);r(11,-22,8,4,c);r(8,-10,14,17,'#f4d88e');r(14,-15,2,23,c);break;
case 21: r(0,-20,30,3,c);r(3,-17,24,30,'#a45d50');for(var k=0;k<4;k++)r(5+k*5,-14,3,20,'#e5ca8f');r(3,13,24,2,c);break;
case 22: r(10,-22,10,9,c);r(7,-13,16,17,c);r(3,-9,5,16,c);r(22,-9,5,16,c);r(5,5,20,7,c);r(13,-19,4,3,gold);break;
case 23: r(0,-2,32,16,'#b58e70');for(var k=0;k<6;k++){r(k*5,0,2,12,'#e6cda7');r(0,k*2,32,1,c);}break;
case 24: r(6,-12,18,22,gold);r(9,-18,12,7,gold);r(3,9,24,3,c);r(2,-9,5,10,gold);r(24,-9,5,10,gold);break;
case 25: r(0,-20,32,3,c);r(2,-17,10,31,'#dac1a9');r(20,-17,10,31,'#dac1a9');r(5,-4,7,3,gold);r(20,-4,7,3,gold);break;
case 26: r(8,-17,14,4,c);r(5,-13,20,19,'#b96f50');r(8,6,14,5,c);r(6,-5,18,3,gold);r(10,0,10,3,gold);break;
case 27: r(0,-17,3,29,c);r(29,-17,3,29,c);for(var k=0;k<5;k++)r(3+k*3,-8+k*3,26-k*6,3,'#d4ae85');break;
case 28: r(2,0,28,5,c);r(5,5,22,5,c);r(9,10,14,3,c);r(4,-2,24,3,'#d7b483');break;
case 29: r(14,-20,3,8,c);for(var k=0;k<5;k++){r(4+k*5,-12+(k%2)*3,4,7,'#e8dcc1');r(5+k*5,-5+(k%2)*3,2,4,gold);}break;
case 30: for(var k=0;k<3;k++){r(k*10,-20,9,32,'#5d5748');r(k*10+2,-17,5,25,'#d8caa2');r(k*10+2,-7,5,2,'#7d8b69');}break;
default: r(2,-8,20,18,c);r(5,-13,14,5,gold);for(var k=0;k<(n%5)+1;k++)r(4+k*4,-5,2,10,gold);break;}}
var api={base:base,packs:packs,rewards:rewards,unlocked:unlocked,defaults:defaults,load:load,save:save,render:render,drawObject:drawObject,drawPerson:drawPerson};if(typeof module!=='undefined'&&module.exports)module.exports=api;if(root)root.L2Decor=api;
if(root){
api.mount=function(container){
 var s=load(root.localStorage), history=[], all=base.concat.apply(base.slice(0),packs.map(function(p){return p.items;})).concat(rewards), zh=root.L2_LANG==='zh';
 function tr(a,b){return zh?a:b;} function records(){try{return JSON.parse(root.localStorage.getItem('life2.gifts.sent')||'[]');}catch(e){return [];}}
 var box=document.createElement('details');box.className='decor-editor';box.innerHTML='<summary>'+tr('布置','Decorate')+'</summary><canvas width="640" height="360" style="width:100%;image-rendering:pixelated"></canvas><p><label>'+tr('类别','Category')+' <select class="kind"><option value="room">'+tr('主题房','Theme room')+'</option><option value="wall">'+tr('壁纸','Wallpaper')+'</option><option value="floor">'+tr('地板','Floor')+'</option><option value="view">'+tr('窗景','View')+'</option><option value="furniture">'+tr('家具','Furniture')+'</option><option value="clothes">'+tr('服装','Clothing')+'</option></select></label> <label>'+tr('摆放位','Slot')+' <select class="slot">'+Array.from({length:8},function(_,i){return '<option value="'+i+'">'+(i+1)+'</option>';}).join('')+'</select></label> <label>'+tr('人物','People')+' <select class="person"><option value="solo">'+tr('独处','Alone')+'</option><option value="family">'+tr('与家人','With family')+'</option></select></label> <label>'+tr('音乐','Music')+' <select class="music">'+root.L2Music.tracks.map(function(x,i){return '<option value="'+i+'">'+(zh?x.zh:x.en)+'</option>';}).join('')+'</select></label></p><p><button class="undo">'+tr('撤销','Undo')+'</button> <button class="all">'+tr('查看全部','View all')+'</button> <button class="save">'+tr('储存','Save')+'</button> <span class="status" aria-live="polite"></span></p><div class="items" style="max-height:240px;overflow-y:auto"></div>';container.prepend(box);
 var canvas=box.querySelector('canvas'),ctx=canvas.getContext('2d'),kind=box.querySelector('.kind'),slot=box.querySelector('.slot'),person=box.querySelector('.person'),music=box.querySelector('.music'),showAll=false;
 function draw(){api.render(ctx,s);if(typeof api.onchange==='function')api.onchange(s);}
 function listing(){var entries=all.filter(function(x){return showAll||x.kind===kind.value;}),labels={room:tr('主题房','Theme room'),wall:tr('壁纸','Wallpaper'),floor:tr('地板','Floor'),view:tr('窗景','View'),furniture:tr('家具','Furniture'),clothes:tr('服装','Clothing')};function buttons(items){return items.map(function(x){var ok=unlocked(x,records()),suffix=x.reward==='gift'?tr('未解锁：来自赠送（完成 '+x.threshold+' 次赠送后解锁）','Locked: from gifts (unlock after '+x.threshold+' gift'+(x.threshold===1?'':'s')+')'):tr('未解锁：来自邀请（完成 '+x.threshold+' 次邀请后解锁）','Locked: from invitations (unlock after '+x.threshold+' invitation'+(x.threshold===1?'':'s')+')');return '<button type="button" data-id="'+x.id+'" '+(!ok?'disabled':'')+'>'+(zh?x.zh:x.en)+(ok?'':' · '+suffix)+'</button>';}).join(' ');}function group(k){var items=entries.filter(function(x){return x.kind===k;});if(!items.length)return '';if(k!=='furniture')return (showAll?'<h4>'+labels[k]+'</h4>':'')+buttons(items);return [tr('基础家具','Base'),tr('主题包','Packs'),tr('奖励','Rewards')].map(function(title,i){var subset=items.filter(function(x){return (/^reward/.test(x.id)?2:/^p\d-/.test(x.id)?1:0)===i;});return subset.length?'<h4>'+(showAll?labels[k]+' · ':'')+title+'</h4>'+buttons(subset):'';}).join('');}box.querySelector('.items').innerHTML=showAll?Object.keys(labels).map(group).join(''):group(kind.value);box.querySelectorAll('[data-id]').forEach(function(btn){btn.onclick=function(){var x=all.find(function(a){return a.id===btn.dataset.id;});history.push(JSON.stringify(s));if(x.kind==='furniture')s.slots[Number(slot.value)]=x.id;else s[x.kind]=x.id;box.querySelector('.status').textContent='';draw();};});}
 kind.onchange=function(){showAll=false;listing();};box.querySelector('.all').onclick=function(){showAll=true;listing();};person.value=s.person;person.onchange=function(){history.push(JSON.stringify(s));s.person=this.value;draw();};music.value=s.music;music.onchange=function(){history.push(JSON.stringify(s));s.music=Number(this.value);var control=document.querySelector('[data-music-track]');if(control){control.value=this.value;control.dispatchEvent(new Event('change'));}};box.querySelector('.undo').onclick=function(){if(history.length){s=JSON.parse(history.pop());person.value=s.person;music.value=s.music;save(s,root.localStorage);draw();box.querySelector('.status').textContent=tr('已撤销','Undone');}};box.querySelector('.save').onclick=function(){save(s,root.localStorage);if(typeof api.onchange==='function')api.onchange(s);box.querySelector('.status').textContent=tr('已储存','Saved');};draw();listing();
};}
})(typeof window!=='undefined'?window:null);
