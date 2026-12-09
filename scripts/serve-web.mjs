import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const defaultRoot=fileURLToPath(new URL('../dist/',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg'};
export function createWebServer(rootDirectory=defaultRoot) {
const root=path.resolve(rootDirectory);
const server=createServer(async(request,response)=>{
  try {
    const url=new URL(request.url,'http://localhost');
    const pathname=decodeURIComponent(url.pathname);
    const relative=pathname.endsWith('/')?pathname+'index.html':pathname;
    const filename=path.resolve(root,'.'+relative);
    if(!filename.startsWith(root+path.sep)&&filename!==root) {response.writeHead(403).end();return;}
    const info=await stat(filename);
    if(!info.isFile()){response.writeHead(404).end();return;}
    const body=await readFile(filename);
    response.writeHead(200,{'Content-Type':types[path.extname(filename)]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}).end(body);
  }catch{response.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'}).end('Not found');}
});
return server;
}

if (process.argv[1] && import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href) {
const portArgument = process.argv.indexOf('--port');
const port = Number(process.env.PORT || (portArgument >= 0 ? process.argv[portArgument + 1] : 3000));
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid preview port');
createWebServer().listen(port,'0.0.0.0',()=>console.log(`Local: http://localhost:${port}`));
}
