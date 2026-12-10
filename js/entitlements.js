(function(root){'use strict';
// Central switch for the future payment integration. No payment provider is connected.
var PASS_ENABLED=false;
var api={PASS_ENABLED:PASS_ENABLED,has:function(){return !PASS_ENABLED;}};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(root)root.L2Entitlements=api;
})(typeof window!=='undefined'?window:null);
