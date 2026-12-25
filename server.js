const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, 'public');
http.createServer((req,res)=>{
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname !== '/' && pathname !== '/index.html') {res.writeHead(404);return res.end('Not found');}
  fs.readFile(path.join(root,'index.html'), (err,data)=>{
    if(err){res.writeHead(500);return res.end('Erro ao abrir jogo');}
    res.writeHead(200, {'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'});
    res.end(data);
  });
}).listen(process.env.PORT || 3000, '0.0.0.0');
