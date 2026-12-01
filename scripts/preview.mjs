import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve('site');
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'};
createServer(async (req, res) => {
  try {
    const path = new URL(req.url, 'http://localhost').pathname;
    if (!path.startsWith('/Testing/')) {res.writeHead(404); res.end('Use /Testing/'); return;}
    const relative = decodeURIComponent(path.slice('/Testing/'.length)) || 'index.html';
    const file = resolve(root, relative);
    if (!file.startsWith(root + sep)) throw new Error('Forbidden');
    const body = await readFile(file); res.writeHead(200, {'content-type':types[extname(file)] || 'application/octet-stream'}); res.end(body);
  } catch {res.writeHead(404); res.end('Not found');}
}).listen(4174, '127.0.0.1', () => console.log('Static preview: http://127.0.0.1:4174/Testing/'));
