// 公开统计口径的近似值，供样片使用，并非实时数据。
(function(root){
const rows=[
['cn','中国','mid',900,78,6,.55,.88,.82,'¥'],['in','印度','mid',2300,68,25,.32,.72,.65,'₹'],['ng','尼日利亚','low',750,54,54,.18,.55,.42,'₦'],['pk','巴基斯坦','mid',600,67,50,.22,.55,.53,'₨'],['id','印度尼西亚','mid',440,71,19,.4,.8,.7,'Rp'],['us','美国','high',360,77,5,.95,.95,.9,'$'],['et','埃塞俄比亚','low',390,66,37,.1,.51,.43,'Br'],['bd','孟加拉国','mid',300,73,24,.22,.7,.6,'৳'],['br','巴西','mid',260,75,12,.48,.83,.75,'R$'],['cd','刚果（金）','low',310,60,63,.07,.48,.35,'FC'],['mx','墨西哥','mid',180,75,12,.5,.82,.72,'$'],['ph','菲律宾','mid',150,71,22,.32,.78,.63,'₱'],['eg','埃及','mid',240,70,17,.3,.75,.66,'E£'],['vn','越南','mid',140,74,16,.38,.85,.74,'₫'],['jp','日本','high',72,84,2,.9,.98,.97,'¥'],['tr','土耳其','mid',100,77,9,.58,.87,.83,'₺'],['de','德国','high',70,81,3,.91,.97,.96,'€'],['gb','英国','high',60,81,4,.89,.96,.94,'£'],['fr','法国','high',68,82,3,.88,.96,.96,'€'],['kr','韩国','high',23,83,3,.88,.97,.95,'₩']];
const data=rows.map(([id,name,incomeGroup,birthWeight,lifeExp,infantMort,gdpRank,eduAccess,healthAccess,currency])=>({id,name,incomeGroup,birthWeight,lifeExp,infantMort,gdpRank,eduAccess,healthAccess,currency}));
if(typeof module!=='undefined'&&module.exports) module.exports=data; else root.L2_COUNTRIES=data;
})(typeof window!=='undefined'?window:globalThis);
