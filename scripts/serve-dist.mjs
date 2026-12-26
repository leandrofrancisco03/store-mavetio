import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root=resolve('dist');
const headers=await readFile(resolve(root,'_headers'),'utf8');
const csp=headers.split('\n').find(l=>l.trim().startsWith('Content-Security-Policy:'))?.trim().slice('Content-Security-Policy:'.length).trim();
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.xml':'application/xml','.txt':'text/plain','.md':'text/markdown; charset=utf-8'};
createServer(async(req,res)=>{try{const url=new URL(req.url,'http://127.0.0.1');let path=decodeURIComponent(url.pathname);if(!extname(path)&&!path.endsWith('/')){res.writeHead(301,{Location:`${path}/${url.search}`});res.end();return;}if(path.endsWith('/'))path+='index.html';const target=resolve(root,`.${path}`);if(!target.startsWith(root+sep))throw new Error('Invalid path');let body;let status=200;try{body=await readFile(target);}catch{body=await readFile(resolve(root,'404.html'));status=404;}res.writeHead(status,{'Content-Type':status===404?'text/html; charset=utf-8':types[extname(target)]||'application/octet-stream','X-Content-Type-Options':'nosniff',...(csp?{'Content-Security-Policy':csp}:{})});res.end(body);}catch{res.writeHead(400);res.end('Solicitud inválida');}}).listen(Number(process.env.STORE_TEST_PORT || 4321),'127.0.0.1',()=>console.log('Servidor local listo'));
