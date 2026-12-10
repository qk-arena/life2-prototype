(function(root,factory){if(typeof module!=='undefined'&&module.exports)module.exports=factory();else root.L2DecisionPeek=factory();})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
function clock(initial){var left=initial,opened=false;return {advance:function(dt,paused){if(!opened&&!paused)left-=dt;return left;},open:function(){opened=true;},close:function(){opened=false;},remaining:function(){return left;}};}
return {clock:clock};
});
