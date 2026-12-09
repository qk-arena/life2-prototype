(function (root) {
  'use strict';
  var MILESTONES = [5, 15, 30, 50, 70, 80];
  function clamp(n, a, b) { return Math.max(a, Math.min(b, Number(n) || 0)); }
  function happinessColor(h) {
    var colors = [[122,68,89], [201,154,91], [99,199,143]];
    var t = clamp(h, 0, 100) / 50, i = t >= 1 ? 1 : 0, f = t - i;
    return 'rgb(' + colors[i].map(function (v, j) { return Math.round(v + (colors[i + 1][j] - v) * f); }).join(',') + ')';
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function curve(points, first) {
    if (!points.length) return '';
    var out = (first || 'M') + points[0][0].toFixed(2) + ' ' + points[0][1].toFixed(2);
    for (var i = 0; i < points.length - 1; i++) {
      var p0 = points[Math.max(0, i - 1)], p1 = points[i], p2 = points[i + 1], p3 = points[Math.min(points.length - 1, i + 2)];
      out += ' C' + (p1[0] + (p2[0]-p0[0])/6).toFixed(2) + ' ' + (p1[1] + (p2[1]-p0[1])/6).toFixed(2) + ' ' + (p2[0] - (p3[0]-p1[0])/6).toFixed(2) + ' ' + (p2[1] - (p3[1]-p1[1])/6).toFixed(2) + ' ' + p2[0].toFixed(2) + ' ' + p2[1].toFixed(2);
    }
    return out;
  }
  function render(state, opts) {
    state = state || {}; opts = opts || {};
    var maxAge = Math.max(1, Number(opts.maxAge != null ? opts.maxAge : (state.deathAge != null ? state.deathAge : state.age)) || 1);
    var snapshots = (state.yearSnapshots || state.snapshots || []).slice().sort(function(a,b){return a.age-b.age;});
    function sample(age, key, fallback) {
      if (!snapshots.length) return fallback;
      var before = snapshots[0], after = snapshots[snapshots.length-1];
      for (var i=0;i<snapshots.length;i++) { if (snapshots[i].age <= age) before=snapshots[i]; if (snapshots[i].age >= age) { after=snapshots[i]; break; } }
      var a=Number(before[key]), b=Number(after[key]); if (!isFinite(a)) a=fallback; if (!isFinite(b)) b=a;
      var d=after.age-before.age; return d ? a+(b-a)*clamp((age-before.age)/d,0,1) : a;
    }
    var seed = Number(state.seed) || 0, phi1 = (seed % 997) / 997 * Math.PI * 2, phi2 = ((seed >>> 8) % 991) / 991 * Math.PI * 2;
    function x(a){return 60+clamp(a,0,maxAge)/maxAge*1080;}
    function center(a){return 215+26*Math.sin(a*.11+phi1)+14*Math.sin(a*.043+phi2);}
    function width(a){var sum=0; for(var k=-2;k<=2;k++) sum+=clamp(sample(clamp(a+k,0,maxAge),'incomePct',50),0,100); return 7+sum/5*.5;}
    function point(a, side){return [x(a),center(a)+side*width(a)];}
    var ages=[]; for(var a=0;a<maxAge;a++) ages.push(a); ages.push(maxAge);
    var upper=ages.map(function(a){return point(a,-1);}), lower=ages.map(function(a){return point(a,1);});
    var parts=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 460" role="img" aria-label="人生河流"><defs><linearGradient id="river-gradient" x1="0%" y1="0%" x2="100%" y2="0%">'];
    for (a=0;a<maxAge;a+=5) parts.push('<stop offset="'+(a/maxAge*100).toFixed(2)+'%" stop-color="'+happinessColor(sample(a,'h',50))+'"/>');
    parts.push('<stop offset="100%" stop-color="'+happinessColor(sample(maxAge,'h',50))+'"/></linearGradient></defs>');
    for(a=0;a<=maxAge;a+=20) parts.push('<line x1="'+x(a)+'" x2="'+x(a)+'" y1="70" y2="380" stroke="rgba(255,255,255,.05)"/>');
    var grainName = typeof state.grain === 'string' ? state.grain : (state.grain && state.grain.name) || '';
    parts.push('<text x="60" y="42" letter-spacing="4" font-size="13" fill="#C9A959" font-family="serif">THE RIVER OF YEARS</text><line x1="60" x2="118" y1="54" y2="54" stroke="#C9A959" stroke-width="1"/>');
    if (grainName) {
      var sealChars = Array.from(String(grainName));
      parts.push('<g><rect x="1100" y="18" width="40" height="40" fill="rgba(158,52,35,.18)" stroke="#C9502F" stroke-width="1.5"/><text x="1120" y="40" font-size="13.5" fill="#F0C4B2" text-anchor="middle" font-family="serif">'+esc(sealChars[0])+'</text><text x="1120" y="55" font-size="13.5" fill="#F0C4B2" text-anchor="middle" font-family="serif">'+esc(sealChars[1])+'</text></g>');
    }
    parts.push('<path class="river-fill" d="'+curve(upper)+' '+curve(lower.slice().reverse(),'L')+' Z" fill="url(#river-gradient)"/>');
    parts.push('<path d="'+curve(upper)+'" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="1.2"/>');
    [-.35,.35].forEach(function(side){parts.push('<path class="flow" d="'+curve(ages.map(function(age){return point(age,side);}))+'" fill="none" stroke="rgba(255,255,255,.13)" stroke-dasharray="3 14"/>');});
    function arc(item, fired) {
      var start=clamp(item.plantedAge,0,maxAge), end=clamp(fired ? item.firedAge : start+12,0,maxAge), p=point(start,-1), q=fired ? point(end,0) : point(end,-1), lift=40+clamp(item.strength || 0,0,10)*14;
      p[1]-=6; if(!fired) q[1]-=12;
      var title=[item.plantedText,item.choiceText,item.firedText].filter(Boolean).join(' → ') || item.type || '未展开的线头';
      parts.push('<g class="'+(fired?'arc':'seed-arc')+'" data-planted-age="'+start+'" data-fired-age="'+(fired?end:'')+'" data-type="'+esc(item.type)+'"><title>'+esc(title)+'</title><path d="M'+p[0]+' '+p[1]+' C'+p[0]+' '+(p[1]-lift)+' '+q[0]+' '+(q[1]-lift)+' '+q[0]+' '+q[1]+'" fill="none" stroke="#E0A83E" stroke-width="1.6" opacity="'+(fired?'.85':'.35')+'"'+(fired?'':' stroke-dasharray="2 5"')+'/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="#E0A83E" opacity="'+(fired?'.85':'.35')+'"/><circle cx="'+q[0]+'" cy="'+q[1]+'" r="3" fill="none" stroke="#E0A83E" opacity="'+(fired?'.85':'.35')+'"/></g>');
    }
    (state.echoArcs || []).forEach(function(item){arc(item,true);});
    (state.seeds || []).filter(function(item){return !item.fired && !item.triggered;}).forEach(function(item){arc(item,false);});
    MILESTONES.filter(function(age){return age<=maxAge && age<=(state.deathAge == null ? maxAge : state.deathAge);}).forEach(function(age){var p=point(age,1), y=p[1]+13; parts.push('<g class="ms-node" data-age="'+age+'"><circle cx="'+p[0]+'" cy="'+y+'" r="7" fill="#7FE3E0" opacity=".18"/><circle cx="'+p[0]+'" cy="'+y+'" r="3" fill="#7FE3E0"/><text x="'+p[0]+'" y="'+(y+18)+'" text-anchor="middle" fill="#B9C4CE" font-size="11">'+age+'</text></g>');});
    var birth=Number(state.birthYear)||0; parts.push('<text x="60" y="420" fill="#C9CED4" font-family="ui-monospace" font-size="11">'+birth+'</text><text x="1140" y="420" text-anchor="end" fill="#C9CED4" font-family="ui-monospace" font-size="11">'+(birth+maxAge)+'</text>');
    var caption = [];
    if (state.name) caption.push(state.name);
    if (state.birthYear != null && state.birthYear !== '') caption.push(state.deathAge != null && state.deathAge !== '' ? state.birthYear+' — '+(Number(state.birthYear)+Number(state.deathAge)) : state.birthYear);
    if (state.country && state.country.name) caption.push(state.country.name);
    if (grainName) caption.push(grainName);
    parts.push('<text x="600" y="442" text-anchor="middle" font-size="11.5" letter-spacing="2" fill="#97A3AD">'+esc(caption.join(' · '))+'</text></svg>');
    return parts.join('');
  }
  var api={render:render,happinessColor:happinessColor}; if (typeof module !== 'undefined' && module.exports) module.exports=api; if(root) root.L2River=api;
})(typeof window !== 'undefined' ? window : null);
