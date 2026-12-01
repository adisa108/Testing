import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalog, quote } from './pricing.js';
const root = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.env.PORT || 4173);
const types = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.json':'application/json' };
function json(res, status, body) { res.writeHead(status, {'content-type':'application/json'}); res.end(JSON.stringify(body)); }
createServer(async (req, res) => {
  try {
    const path = new URL(req.url, 'http://localhost').pathname;
    if (path === '/api/health') return json(res, 200, {status:'ok'});
    if (path === '/api/products') return json(res, 200, catalog);
    if (path === '/api/quote') {
      if (req.method !== 'POST') return json(res, 405, {error:'Use POST'});
      let body = '';
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 10_000) return json(res, 413, {error:'Request too large'});
      }
      try { const data = JSON.parse(body); return json(res, 200, quote(data.items, data.coupon)); }
      catch (error) { return json(res, 400, {error:error.message}); }
    }
    const file = resolve(root, '.' + decodeURIComponent(path === '/' ? '/index.html' : path));
    if (!file.startsWith(root.endsWith(sep) ? root : root + sep)) return json(res, 403, {error:'Forbidden'});
    try { const data = await readFile(file); res.writeHead(200, {'content-type':types[extname(file)] || 'application/octet-stream'}); res.end(data); }
    catch { json(res, 404, {error:'Not found'}); }
  } catch { json(res, 400, {error:'Bad request'}); }
}).listen(port, '127.0.0.1', () => console.log(`Practice shop: http://127.0.0.1:${port}`));
