// Local-only prototype; do not deploy or accept real content.
import {createServer} from 'node:http';
import assert from 'node:assert/strict';
import {store} from './whosent-storage-prototype.mjs';
export function server(s=store(), {limit=30, windowMs=60000, now=Date.now}={}) {
  // Local prototype: global fixed-window budget, no spoofable proxy headers.
  let start=now(), count=0;
  const app=createServer(async(req,res)=>{
    const reply=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data));};
    try {
      if(now()-start>=windowMs){start=now();count=0;}
      if(++count>limit){res.setHeader('Retry-After',String(Math.max(1,Math.ceil((windowMs-(now()-start))/1000))));return reply(429,{error:'Please try again later'});}
      const path=req.url;
      if(req.method==='POST' && path==='/cards'){
        if(req.headers['content-type']!=='application/json') return reply(415,{error:'JSON required'});
        let body='',size=0;
        for await(const chunk of req){size+=chunk.length;if(size>512){reply(413,{error:'Too large'});return;}body+=chunk.toString();}
        let data;try{data=JSON.parse(body);}catch{return reply(400,{error:'Invalid JSON'});}
        if(!data || Object.keys(data).length!==1 || !['robin','holly'].includes(data.sample))return reply(400,{error:'Fictional presets only'});
        try{return reply(201,s.create(data.sample));}catch{return reply(503,{error:'Capacity reached'});}
      }
      const m=/^\/cards\/([a-f0-9]{64})$/.exec(path);
      if(m && req.method==='GET'){const card=s.read(m[1]);return reply(card?200:404,card||{error:'Unavailable'});}
      if(m && req.method==='DELETE'){const ok=s.revoke(m[1],req.headers['x-revoke-key']);return reply(ok?200:404,{ok});}
      return reply(404,{error:'Unavailable'});
    }catch{if(!res.headersSent)reply(400,{error:'Invalid request'});}
  });
  app.requestTimeout=5000;app.headersTimeout=5000;return app;
}
// Integration assertions; run node research/whosent-http-prototype.mjs
let clock=0;const app=server(store(),{limit:7,now:()=>clock});await new Promise(resolve=>app.listen(0,'127.0.0.1',resolve));
try{
 const base='http://127.0.0.1:'+app.address().port;
 const post=data=>fetch(base+'/cards',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)});
 assert.equal((await post({sample:'robin',message:'private'})).status,400);
 const response=await post({sample:'robin'});assert.equal(response.status,201);
 const a=await response.json();const url=base+'/cards/'+a.id;
 const read=await fetch(url);assert.equal(read.headers.get('cache-control'),'no-store');assert.deepEqual(await read.json(),{sample:'robin'});
 assert.equal((await fetch(url,{method:'DELETE',headers:{'x-revoke-key':a.id}})).status,404);
 assert.equal((await fetch(url,{method:'DELETE',headers:{'x-revoke-key':a.revoke}})).status,200);
 assert.equal((await fetch(url)).status,404);
 assert.equal((await post({sample:'x'.repeat(600)})).status,413);
 const limited=await post({sample:'holly'});assert.equal(limited.status,429);assert.equal(limited.headers.get('retry-after'),'60');
 clock=60000;assert.equal((await post({sample:'holly'})).status,201);
 console.log('fictional HTTP integration checks passed');
}finally{app.closeAllConnections();await new Promise(resolve=>app.close(resolve));}
// Deliberately no public report endpoint until abuse-resistant moderation exists.
// No durable storage, distributed rate limiting, TLS or public deployment authorization.
