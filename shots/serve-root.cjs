const http = require('http');
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const s = http.createServer((req, res) => {
  let f = decodeURIComponent(req.url.split('?')[0]);
  if (f === '/') f = '/index.html';
  const fp = path.join(ROOT, f);
  fs.readFile(fp, (e, d) => {
    if (e) { res.statusCode = 404; res.end('nf'); return; }
    const ext = { 'html': 'text/html', 'css': 'text/css', 'js': 'text/javascript', 'svg': 'image/svg+xml', 'png': 'image/png', 'ico': 'image/x-icon', 'json': 'application/json', 'woff2': 'font/woff2' }[f.split('.').pop()] || 'application/octet-stream';
    res.setHeader('Content-Type', ext);
    res.end(d);
  });
});
s.listen(8934, () => console.log('up 8934'));
