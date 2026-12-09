(function(root){
  'use strict';
  var health;
  function request(path, options){return fetch((root.L2_CONFIG.apiBase||'')+path,options).then(function(r){if(!r.ok) throw new Error('API '+r.status); return r.json();});}
  function post(path,data){return request(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});}
  root.L2Api={available:function(){if(!health){var controller=new AbortController(); var timer=setTimeout(function(){controller.abort();},2500); health=request('/api/health',{signal:controller.signal}).then(function(r){return !!r.ok;}).catch(function(){return false;}).finally(function(){clearTimeout(timer);});} return health;},list:function(params){var q=new URLSearchParams(params||{}).toString();return request('/api/lives'+(q?'?'+q:''));},random:function(){return request('/api/lives/random');},submit:function(record){return post('/api/lives',record);},candle:function(id){return post('/api/lives/'+encodeURIComponent(id)+'/candle',{});},message:function(id,text){return post('/api/lives/'+encodeURIComponent(id)+'/messages',{text:text});}};
})(window);
