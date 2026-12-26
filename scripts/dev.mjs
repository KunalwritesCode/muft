// Local preview: npm run dev, then open http://localhost:3000
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const pub=new URL('../public/',import.meta.url).pathname,T={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',webp:'image/webp',woff2:'font/woff2'};
const csp=JSON.parse(fs.readFileSync(new URL('../vercel.json',import.meta.url))).headers[1].headers;
http.createServer(async(q,s)=>{const u=new URL(q.url,'http://localhost:'+(process.env.PORT||3000));
 if(u.pathname.startsWith('/api/')){const f=new URL(`..${u.pathname}.js`,import.meta.url);if(!/^\/api\/\w+$/.test(u.pathname)||!fs.existsSync(f)){s.writeHead(404);return s.end()}const m=await import(f);let b='';for await(const c of q)b+=c;if(!m[q.method]){s.writeHead(405);return s.end()}const r=await m[q.method](new Request(u,{method:q.method,headers:q.headers,...(b?{body:b}:{})}));s.writeHead(r.status,Object.fromEntries(r.headers));return s.end(await r.text())}
 const f=path.join(pub,path.normalize(decodeURIComponent(u.pathname))==='/'?'index.html':path.normalize(decodeURIComponent(u.pathname)));if(!f.startsWith(pub)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end('Not found')}
 s.writeHead(200,{'content-type':T[f.split('.').pop()]||'application/octet-stream',...Object.fromEntries(csp.map(h=>[h.key,h.value]))});fs.createReadStream(f).pipe(s)}).listen(process.env.PORT||3000,()=>console.log('http://localhost:'+(process.env.PORT||3000)));
