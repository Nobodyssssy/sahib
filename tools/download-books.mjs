// Downloads every downloadable catalog book from the current books proxy
// into books-library/ (gitignored), preserving catalog relative paths, so
// the set can be uploaded to self-hosted storage (Cloudflare R2) and the
// app repointed via BOOKS_BASE_PATH (js/books.js, js/offline-books.js).
// Source of truth today: the private Nobodyssssy/sahib-assets GitHub repo,
// served publicly only through the sahib-proxy Cloudflare Worker — hence
// downloading via the proxy (direct raw URLs 404 unauthenticated).
//
// Run: node tools/download-books.mjs     (resumable; skips existing files)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(root, 'books-library');
const BASE = 'https://sahib-proxy.sahib-app.workers.dev/books/';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36';

const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog/books.json'), 'utf8'));
const policy = JSON.parse(fs.readFileSync(path.join(root, 'catalog/download-policy.json'), 'utf8'));
const allowed = new Set(policy.legacyDownloadIds || []);
const excluded = new Set(catalog.books.filter(b => !allowed.has(b.id)).map(b => b.id));
const books = catalog.books.filter(b => b.file && allowed.has(b.id));
console.log(`downloading ${books.length} books (excluding ${excluded.size} import-only)…`);

let done = 0, skipped = 0, failed = 0, bytes = 0;
const queue = books.slice();
async function worker() {
  while (queue.length) {
    const b = queue.shift();
    const dest = path.join(OUT, b.file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    if (fs.existsSync(dest) && fs.statSync(dest).size > 1024) { skipped++; done++; continue; }
    const url = BASE + b.file.split('/').map(encodeURIComponent).join('/');
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (!buf.length) throw new Error('empty response');
      fs.writeFileSync(dest, buf);
      bytes += buf.length;
    } catch (e) {
      failed++;
      console.error(`FAIL ${b.id}: ${e.message}`);
    }
    done++;
    if (done % 10 === 0) console.error(`${done}/${books.length} (${(bytes / 1e6).toFixed(0)} MB new)`);
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
console.log(JSON.stringify({ books: books.length, skipped, failed, newMB: +(bytes / 1e6).toFixed(1) }));
