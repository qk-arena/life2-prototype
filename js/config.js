(function(root){
  'use strict';
  // 默认纪念馆后端（Cloudflare Worker）；可通过 localStorage 的 life2.apiBase 或 ?api= 覆盖。
  var base='https://life2-api.xiaofan99887766.workers.dev';
  try { var stored=root.localStorage.getItem('life2.apiBase'); if(stored && stored.trim()) base=stored; } catch(e) {}
  try { var query=new URLSearchParams(root.location.search); if(query.has('api')) base=query.get('api'); } catch(e) {}
  // Single source for the public brand lockup and exported artifacts.
  var brand={main:'EIGHT BILLION LIVES',sub:{zh:'八十亿人生','zh-Hant':'八十億人生',en:'Eight Billion Lives',ko:'80억의 삶',ja:'80億の人生',vi:'Tám tỷ cuộc đời',fr:'Huit milliards de vies',th:'แปดพันล้านชีวิต',es:'Ocho mil millones de vidas',de:'Acht Milliarden Leben',pt:'Oito bilhões de vidas',ru:'Восемь миллиардов жизней',tr:'Sekiz milyar hayat',id:'Delapan miliar kehidupan',it:'Otto miliardi di vite',ar:'ثمانية مليارات حياة',fa:'هشت میلیارد زندگی',uk:'Вісім мільярдів життів',pl:'Osiem miliardów istnień',hi:'आठ अरब जीवन',cs:'Osm miliard životů'}};
  root.L2_CONFIG={apiBase:base.replace(/\/$/,''),brand:brand};
})(window);
