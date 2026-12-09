(function(root){
  'use strict';
  // 默认纪念馆后端（Cloudflare Worker）；可通过 localStorage 的 life2.apiBase 或 ?api= 覆盖。
  var base='https://life2-api.xiaofan99887766.workers.dev';
  try { var stored=root.localStorage.getItem('life2.apiBase'); if(stored && stored.trim()) base=stored; } catch(e) {}
  try { var query=new URLSearchParams(root.location.search); if(query.has('api')) base=query.get('api'); } catch(e) {}
  root.L2_CONFIG={apiBase:base.replace(/\/$/,'')};
})(window);
