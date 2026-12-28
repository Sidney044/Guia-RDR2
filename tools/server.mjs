import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
const mime={html:'text/html; charset=utf-8',css:'text/css',js:'application/javascript',svg:'image/svg+xml',woff2:'font/woff2',webp:'image/webp',png:'image/png',pdf:'application/pdf',json:'application/json',webmanifest:'application/manifest+json',txt:'text/plain'}
export function serve(port=0){
 const server=http.createServer((req,res)=>{
 const p=new URL(req.url,'http://localhost').pathname.substring(1)||'index.html'
 if(!/^(index\.html|manifest\.webmanifest|sw\.js|cache\.json|(?:js|assets|css|data|livros)\/[A-Za-z0-9_/-]+\.[a-zA-Z0-9]+)$/.test(p)||!fs.existsSync(p)){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',mime[path.extname(p).slice(1)]||'application/octet-stream')
 res.setHeader('Cache-Control','no-cache')
 fs.createReadStream(p).pipe(res)
 })
 return new Promise(resolve=>server.listen(port,'127.0.0.1',()=>resolve(server)))
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const server=await serve(4173)
 console.log('Guia do Oeste em http://127.0.0.1:'+server.address().port)
}
