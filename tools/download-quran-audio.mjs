// Downloads complete recitation sets into audio-library/{reciterId}/
// for self-hosting Sahib's Quran audio (gitignored — never commit these;
// GitHub rejects files >100MB and discourages >1GB repos).
//
// Layout (mirrors what js/views/quran.js looks up locally first):
//   ayah-mode reciters: {SSS}{AAA}.mp3   (per-ayah files)
//   surah-mode reciters: {NNN}.mp3       (one file per surah)
//
// Copy audio-library/{id}/* into assets/audio/{id}/ before a build to
// bundle a reciter into the installer (assets/audio is also gitignored),
// or serve any static host at the repo root / a release asset pack.
//
// Usage: node tools/download-quran-audio.mjs [reciterId ...]   (default: all)
// Resumable: existing non-empty files are skipped.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_ROOT = path.join(root, 'audio-library');
const pad3 = n => String(n).padStart(3, '0');
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36';

const win = {};
new Function('window', fs.readFileSync(path.join(root, 'js/quran-data.js'), 'utf8'))(win);
const SURAH = win.SAHIB_QURAN_SURAH;
const OFFSETS = [0];
for (const s of SURAH) OFFSETS.push(OFFSETS[OFFSETS.length - 1] + s.verses.length);
const globalNo = (s, a) => OFFSETS[s - 1] + a;
const ayahTasks = (buildUrl, buildAlt) => SURAH.flatMap(s =>
  s.verses.map((_, i) => ({ url: buildUrl(s.n, i + 1), altUrl: buildAlt?.(s.n, i + 1), file: `${pad3(s.n)}${pad3(i + 1)}.mp3` })));
const surahTasks = (buildUrl) => SURAH.map(s => ({ url: buildUrl(s.n), file: `${pad3(s.n)}.mp3` }));

/* Library sources — same hosts the app streams from, at library bitrates. */
const RECITERS = {
  alafasy: () => ayahTasks((s, a) => `https://cdn.islamic.network/quran/audio/64/ar.alafasy/${globalNo(s, a)}.mp3`),
  husary: () => ayahTasks((s, a) => `https://mirrors.quranicaudio.com/everyayah/Husary_64kbps/${pad3(s)}${pad3(a)}.mp3`),
  shuraim: () => ayahTasks((s, a) => `https://cdn.islamic.network/quran/audio/64/ar.saoodshuraym/${globalNo(s, a)}.mp3`),
  maher: () => ayahTasks((s, a) => `https://cdn.islamic.network/quran/audio/64/ar.mahermuaiqly/${globalNo(s, a)}.mp3`,
    // 4 ayahs 403 on the 64k edition (5:78, 9:83, 28:73, 59:23) — worker falls back to 128k.
    (s, a) => `https://cdn.islamic.network/quran/audio/128/ar.mahermuaiqly/${globalNo(s, a)}.mp3`),
  basit: () => ayahTasks((s, a) => `https://cdn.islamic.network/quran/audio/64/ar.abdulbasitmurattal/${globalNo(s, a)}.mp3`),
  rifai: () => ayahTasks((s, a) => `https://cdn.islamic.network/quran/audio/64/ar.hanirifai/${globalNo(s, a)}.mp3`),
  sudais: () => surahTasks(s => `https://download.quranicaudio.com/qdc/abdurrahmaan_as_sudais/murattal/${s}.mp3`),
  basati: () => surahTasks(s => `https://media.way2quran.com/amr-al-basati/hafs-an-asim/${pad3(s)}.mp3`),
  salama: () => surahTasks(s => `https://media.way2quran.com/yasser-salama/hafs-an-asim/${pad3(s)}.mp3`),
};

const wanted = process.argv.slice(2);
const ids = wanted.length ? wanted : Object.keys(RECITERS);
for (const id of ids) if (!RECITERS[id]) { console.error(`unknown reciter: ${id}`); process.exit(1); }

/* Hard storage budget for the self-hosted tree (audio + books).
   Default 9 GB (SAHIB_BUDGET_GB overrides); downloads stop past it. */
const BUDGET_BYTES = Math.floor(parseFloat(process.env.SAHIB_BUDGET_GB || '9') * 1e9);
function treeBytes(p) {
  if (!fs.existsSync(p)) return 0;
  let total = 0;
  for (const e of fs.readdirSync(p, { withFileTypes: true })) {
    const c = path.join(p, e.name);
    total += e.isDirectory() ? treeBytes(c) : fs.statSync(c).size;
  }
  return total;
}
let hostedBytes = treeBytes(path.join(root, 'audio-library')) + treeBytes(path.join(root, 'books-library'));
console.error(`hosting budget: ${(hostedBytes / 1e9).toFixed(2)} GB used of ${BUDGET_BYTES / 1e9} GB cap`);

async function fetchToFile(url, dest) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (!buf.length) throw new Error('empty response');
      fs.writeFileSync(dest, buf);
      return buf.length;
    } catch (e) {
      if (attempt === 3) throw e;
      await new Promise(r => setTimeout(r, 800 * attempt));
    }
  }
}

const CONCURRENCY = 12;
for (const id of ids) {
  const dir = path.join(OUT_ROOT, id);
  fs.mkdirSync(dir, { recursive: true });
  const tasks = RECITERS[id]();
  let done = 0, skipped = 0, failed = 0, bytes = 0;
  const queue = tasks.slice();
  async function worker() {
    while (queue.length) {
      if (hostedBytes > BUDGET_BYTES) { queue.length = 0; break; }
      const t = queue.shift();
      const dest = path.join(dir, t.file);
      if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { skipped++; done++; continue; }
      try {
        const written = await fetchToFile(t.url, dest).catch(async e => {
          if (!t.altUrl) throw e;
          return fetchToFile(t.altUrl, dest);
        });
        bytes += written; hostedBytes += written;
      } catch (e) { failed++; console.error(`FAIL ${id}/${t.file}: ${e.message}`); }
      done++;
      if (done % 500 === 0) console.error(`${id}: ${done}/${tasks.length} (${(bytes / 1e6).toFixed(0)} MB new)`);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  const dirMB = tasks.reduce((sum, t) => { try { return sum + fs.statSync(path.join(dir, t.file)).size; } catch { return sum; } }, 0);
  console.log(JSON.stringify({ reciter: id, files: tasks.length, skipped, failed, newMB: +(bytes / 1e6).toFixed(1), libraryMB: +(dirMB / 1e6).toFixed(1) }));
}
