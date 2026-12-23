// Matching rules, shared by the page and the server. No AI in here.
globalThis.MuftCore=(()=>{
const STUDY=[['Arts and languages','arts'],['Commerce and business','commerce'],['Science','science'],['Engineering','engineering'],['Computers and IT','computers'],['Design and media','design'],['Medicine and health','health'],['Law','law'],['Something else','other']];
const NEED=[['Money for fees','money'],['Notes and assignments','notes'],['Learning a new skill','skill'],['Finding a job','job'],['Making designs or videos','make'],['Cheaper music and travel','save'],['Building an app or website','build']];
// words people type, and the coding-tool tags they point to
const KEY=[['domain','launch'],['host','cloud'],['deploy','cloud launch'],['server','cloud'],['vercel','web launch'],['login','auth'],['voice','voice'],['eval','eval'],['test','testing'],['agent','agents ai'],[' ai','ai'],['llm','ai'],['portfolio','hire'],['job','hire'],['intern','hire interview'],['interview','interview'],['design','design'],['hindi','indic'],['data','data'],['app','launch'],['web','web'],['site','web launch'],['react','web'],['python','python'],['java ','java'],['android','mobile'],['ios','mobile'],['monitor','monitoring'],['error','monitoring'],['arduino','iot'],['robot','iot'],['learn','learn'],['beginner','beginner learn'],['open source','opensource'],['secur','security']];
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-');
function load(c){
 const EV=c.everyday.map(o=>({...o,mo:o.months,what:o.detail,tags:[],kind:'offer'}));
 const PK=c.pack.map(o=>({...o,mo:o.months,what:o.detail,needs:['build'],good:[],cost:'Free',need:'The free GitHub Student Pack',url:c.packUrl,pack:true,kind:'offer',checked:c.packChecked,steps:['Get the GitHub Student Pack first. It is free, but GitHub has to confirm you are a student.','Open the pack page and find '+o.name+'.','Press its link, sign in with GitHub and follow what that site asks.']}));
 const REP=c.repos.map(o=>({id:'r-'+slug(o.repo),name:o.repo.split('/')[1],owner:o.repo.split('/')[0],what:o.what,cat:o.cat,tags:o.tags,url:'https://github.com/'+o.repo,kind:'repo'}));
 const OFF=[...EV,...PK];return{EV,PK,REP,OFF,ALL:new Map([...OFF,...REP].map(x=>[x.id,x]))}}
const dur=m=>m===0?'While you study':m<0?'No time limit':m<1?'1 week':m===1?'1 month':m<12?m+' months':m===12?'1 year':m/12+' years';
const len=x=>x.pack&&x.mo<0?'Length not stated':dur(x.mo);
const isOpen=(x,today)=>!x.by||x.by>=today;
const coder=p=>(p.needs||[]).includes('build')||p.study==='Computers and IT';
const pool=(D,p,today)=>(coder(p)?D.OFF:D.EV).filter(x=>isOpen(x,today));
function rank(a,p,have=[]){const w={},x=' '+(p.building||'').toLowerCase()+' ',sk=STUDY.find(s=>s[0]===p.study)?.[1]||'-',nd=p.needs||[];for(const[k,t]of KEY)if(x.includes(k))t.split(' ').forEach(g=>w[g]=(w[g]||0)+1);
 return a.filter(o=>!have.includes(o.id)).map(o=>[(o.tags.includes('teen')?-99:0)+o.tags.reduce((s,t)=>s+(w[t]||0),0)+(o.tags.includes('core')?1:0)+(o.needs||[]).reduce((s,n)=>s+(nd.includes(n)?4:0),0)+(nd.includes((o.needs||[])[0])?1.2:0)+((o.good||[]).includes(sk)?4.5:(o.good||[]).length?-1.5:0)+(o.cost==='Free'?.6:0)+(o.by?1:0)-(o.pack?.8:0),o]).sort((p,q)=>q[0]-p[0]).map(p=>p[1])}
// n offers that cover every need, never two that do the same job
function choose(r,needs,n=5,perCat=2,start=[]){const nd=needs?.length?needs:['notes','skill','save'],out=[...start],fits=o=>!out.includes(o)&&out.filter(z=>z.cat===o.cat).length<perCat&&!(o.one&&out.some(z=>z.one===o.one)),add=o=>{if(o&&out.length<n&&fits(o))out.push(o)};
 for(let k=0;k<n;k++)for(const d of nd)add(r.find(o=>(o.needs||[]).includes(d)&&fits(o)));r.forEach(add);return out}
return{STUDY,NEED,load,dur,len,isOpen,coder,pool,rank,choose}})();
