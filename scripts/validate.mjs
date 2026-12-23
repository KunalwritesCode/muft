// Stops a bad catalogue from going live, and shows which kinds of student are short of offers.
import fs from 'node:fs';import '../public/core.js';
const C=globalThis.MuftCore,c=JSON.parse(fs.readFileSync(process.argv[2]||new URL('../data/catalogue.json',import.meta.url),'utf8')),bad=[],warn=[],today=new Date().toISOString().slice(0,10);
const needs=new Set(C.NEED.map(n=>n[1])),study=new Set(C.STUDY.map(s=>s[1])),ids=new Set,date=/^\d{4}-\d\d-\d\d$/;
const e=(id,m)=>bad.push(`${id}: ${m}`);
for(const o of c.everyday){for(const k of['id','name','plain','detail','cost','cat','need','url','checked'])if(!o[k]||typeof o[k]!=='string')e(o.id,`missing ${k}`);
 if(ids.has(o.id))e(o.id,'id used twice');ids.add(o.id);if(!/^[a-z0-9]+$/.test(o.id))e(o.id,'id must be lowercase letters and digits');
 if(!/^https:\/\//.test(o.url))e(o.id,'url must start with https://');if(typeof o.months!=='number')e(o.id,'months must be a number');
 if(!o.needs?.length||o.needs.some(n=>!needs.has(n)))e(o.id,'unknown need');if((o.good||[]).some(g=>!study.has(g)))e(o.id,'unknown study area');
 if(o.steps?.length!==3)e(o.id,'needs exactly 3 steps');if(o.by&&!date.test(o.by))e(o.id,'bad last date');if(!date.test(o.checked)||o.checked>today)e(o.id,'bad checked date');
 if(o.plain.length>90)e(o.id,'plain line is over 90 characters');if(/<[a-z]/i.test(JSON.stringify(o)))e(o.id,'contains HTML');
 if(o.by&&o.by<today)warn.push(`${o.id}: last date has passed, so the site hides it`);if((Date.now()-Date.parse(o.checked))/864e5>45)warn.push(`${o.id}: not checked for over 45 days`)}
for(const o of c.pack){if(ids.has(o.id))e(o.id,'id used twice');ids.add(o.id);if(!o.plain)e(o.id,'missing plain')}
for(const r of c.repos)if(!/^[\w.-]+\/[\w.-]+$/.test(r.repo))e(r.repo,'bad repo name');
const live=c.everyday.filter(o=>!o.by||o.by>=today);
console.log('Open offers made for each study area:');for(const[n,k]of C.STUDY)if(k!=='other')console.log(`  ${String(live.filter(o=>o.good?.includes(k)).length).padStart(2)}  ${n}`);
console.log('Open offers for each need:');for(const[n,k]of C.NEED)console.log(`  ${String(live.filter(o=>o.needs.includes(k)).length).padStart(2)}  ${n}`);
warn.forEach(w=>console.log('note  '+w));if(bad.length){console.error('\nNOT VALID\n'+bad.join('\n'));process.exit(1)}console.log(`\nValid: ${c.everyday.length} everyday, ${c.pack.length} coding, ${c.repos.length} projects`);
