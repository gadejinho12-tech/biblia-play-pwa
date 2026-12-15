// Servidor estático mínimo (node http) com a raiz do repositório como raiz do site,
// igual à produção: /index.html é a página de vendas e o app fica em /filmes/.
// Assim o service worker e os caminhos absolutos se comportam como no site publicado.
const http = require('http'), fs = require('fs'), path = require('path');

const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
};

function iniciar(raiz) {
  const pedidos404 = new Set();
  const srv = http.createServer((req, res) => {
    let u;
    try { u = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch (e) { res.writeHead(400); return res.end(); }
    let arq = path.join(raiz, u);
    if (!arq.startsWith(raiz)) { res.writeHead(403); return res.end(); }
    fs.stat(arq, (err, st) => {
      if (!err && st.isDirectory()) { arq = path.join(arq, 'index.html'); try { st = fs.statSync(arq); } catch (e) { err = e; } }
      if (err || !st || !st.isFile()) { pedidos404.add(u); res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('404'); }
      res.writeHead(200, { 'content-type': TIPOS[path.extname(arq).toLowerCase()] || 'application/octet-stream', 'content-length': st.size, 'cache-control': 'no-cache' });
      fs.createReadStream(arq).pipe(res);
    });
  });
  return new Promise(ok => srv.listen(0, '127.0.0.1', () => {
    const base = 'http://127.0.0.1:' + srv.address().port;
    ok({ base, pedidos404, fechar: () => new Promise(r => srv.close(r)) });
  }));
}
module.exports = { iniciar };
