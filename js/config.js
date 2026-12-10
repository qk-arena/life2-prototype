(function(root){
  'use strict';
  // 默认纪念馆后端（Cloudflare Worker）；可通过 localStorage 的 life2.apiBase 或 ?api= 覆盖。
  var base='https://life2-api.xiaofan99887766.workers.dev';
  try { var stored=root.localStorage.getItem('life2.apiBase'); if(stored && stored.trim()) base=stored; } catch(e) {}
  try { var query=new URLSearchParams(root.location.search); if(query.has('api')) base=query.get('api'); } catch(e) {}
  // Single source for the public brand lockup and exported artifacts.
  var brand={main:'EIGHT BILLION LIVES',sub:{zh:'八十亿人生','zh-Hant':'八十億人生',en:'Eight Billion Lives',ko:'80억의 삶',ja:'80億の人生',vi:'Tám tỷ cuộc đời',fr:'Huit milliards de vies',th:'แปดพันล้านชีวิต',es:'Ocho mil millones de vidas',de:'Acht Milliarden Leben',pt:'Oito bilhões de vidas',ru:'Восемь миллиардов жизней',tr:'Sekiz milyar hayat',id:'Delapan miliar kehidupan',it:'Otto miliardi di vite',ar:'ثمانية مليارات حياة',fa:'هشت میلیارد زندگی',uk:'Вісім мільярдів життів',pl:'Osiem miliardów istnień',hi:'आठ अरब जीवन',cs:'Osm miliard životů'}};
  // Static approximate display rates: units of currency per USD-equivalent internal unit; not live exchange rates.
  root.L2_CONFIG={apiBase:base.replace(/\/$/,''),brand:brand,moneyRates:{CNY:7.2,USD:1,EUR:0.92,JPY:150,KRW:1350,GBP:0.79,INR:83,BRL:5}};
  // Display prices only; no checkout is connected. Local prices are indicative.
  root.L2_CONFIG.shop={prices:{USD:{pass:'US$4.99',bundle:'US$9.99',pack:'US$2'},CNY:{pass:'CN¥35',bundle:'CN¥70',pack:'CN¥13'},EUR:{pass:'€4.99',bundle:'€9.99',pack:'€2'},JPY:{pass:'¥780',bundle:'¥1,560',pack:'¥320'},BRL:{pass:'R$24.90',bundle:'R$49.90',pack:'R$6.90'}},tiers:['$2','$3.50','$5','$6.50','$8','$9'],complete:'$9'};
  if(typeof module!=='undefined'&&module.exports)module.exports=root.L2_CONFIG;
})(typeof window!=='undefined'?window:globalThis);
