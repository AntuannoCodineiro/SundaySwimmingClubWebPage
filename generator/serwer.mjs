// Podgląd strony jak na GitHub Pages (adresy bez .html, strona 404): node generator/serwer.mjs [katalog] [port]
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), '..'));
const port = +(process.argv[3] || process.env.PORT || 8765);
const typy = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

async function plik(sciezka) {
  try { return (await stat(sciezka)).isFile() ? sciezka : null; } catch { return null; }
}

http.createServer(async (q, r) => {
  const url = decodeURIComponent(q.url.split('?')[0]);
  const bezpieczna = normalize(url).replace(/^(\.\.[/\\])+/, '');
  let f = await plik(join(root, bezpieczna));
  if (!f && url.endsWith('/')) f = await plik(join(root, bezpieczna, 'index.html'));
  if (!f && !extname(url)) f = await plik(join(root, bezpieczna + '.html'));
  let status = 200;
  if (!f) { f = await plik(join(root, '404.html')); status = 404; }
  if (!f) { r.writeHead(404); r.end('404'); return; }
  r.writeHead(status, { 'Content-Type': typy[extname(f)] || 'application/octet-stream' });
  r.end(await readFile(f));
}).listen(port, () => console.log(`http://localhost:${port}`));
