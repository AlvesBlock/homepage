import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'
const root=resolve('out')
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.webp':'image/webp','.xml':'application/xml','.txt':'text/plain'}
createServer(async(req,res)=>{
  try {
    let file=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname))
    if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403);return res.end()}
    if((await stat(file)).isDirectory())file=resolve(file,'index.html')
    const bytes=await readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]??'application/octet-stream'});res.end(bytes)
  }catch{res.writeHead(404);res.end('Not found')}
}).listen(4173,'127.0.0.1')
