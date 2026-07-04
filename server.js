// Servidor simples em Node.js (sem dependências)
// Rodar com: node server.js

const http = require('http');
const fs = require('fs');
const path = require('path');

const tipos = { '.html': 'text/html', '.json': 'application/json' };

http.createServer((req, res) => {
  const arquivo = req.url === '/' ? '/index.html' : req.url;
  const caminho = path.join(__dirname, arquivo);

  fs.readFile(caminho, (erro, conteudo) => {
    if (erro) {
      res.writeHead(404);
      res.end('Arquivo não encontrado');
      return;
    }
    res.writeHead(200, { 'Content-Type': tipos[path.extname(caminho)] || 'text/plain' });
    res.end(conteudo);
  });
}).listen(8080, () => console.log('Servidor rodando em http://localhost:8080'));
