(function(root){
  'use strict';
  // 部署后只需在此填入 Netlify 站点 URL，或通过 localStorage 的 life2.apiBase 覆盖。
  var base='';
  try { base=root.localStorage.getItem('life2.apiBase') || ''; } catch(e) {}
  try { var query=new URLSearchParams(root.location.search); if(query.has('api')) base=query.get('api'); } catch(e) {}
  root.L2_CONFIG={apiBase:base.replace(/\/$/,'')};
})(window);
