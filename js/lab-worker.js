'use strict';
self.window=self;
importScripts('data-countries.js','data-events.js','data-hum.js','content-filter.js','engine.js','data-jobs.js','memorial.js','education-core.js');
onmessage=function(e){const o=e.data, rows=[], pool=L2_COUNTRIES.filter(c=>o.region==='africa'?c.region.toLowerCase().includes('africa'):o.region==='europe'?c.region.toLowerCase().includes('europe'):true);for(let i=0;i<o.count;i++){let countryId=o.countryId;if(o.region!=='custom'&&pool.length)countryId=pool[i%pool.length].id;rows.push(L2EducationCore.one((o.seed+i)>>>0,{countryId,year:o.year,era:o.year<1980?'past':o.year>=2050?'future':'now'}));if((i+1)%10===0||i+1===o.count)postMessage({progress:i+1,total:o.count});}postMessage({rows});};
