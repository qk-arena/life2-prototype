(function(root){
  'use strict';
  var base='';
  try { base=root.localStorage.getItem('life2.apiBase') || ''; } catch(e) {}
  try { var query=new URLSearchParams(root.location.search); if(query.has('api')) base=query.get('api'); } catch(e) {}
  root.L2_CONFIG={apiBase:base.replace(/\/$/,'')};
})(window);
