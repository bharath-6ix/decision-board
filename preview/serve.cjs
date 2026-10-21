const http=require('http'),fs=require('fs'),path=require('path');
const root=process.argv[2];
http.createServer((q,s)=>{const f=path.join(root,q.url==='/'?'index.html':q.url.split('?')[0]);
 if(!fs.existsSync(f)){s.writeHead(404);return s.end();}
 s.writeHead(200,{'Content-Type':f.endsWith('.js')?'text/javascript':'text/html'});s.end(fs.readFileSync(f));}).listen(5199,'127.0.0.1');
