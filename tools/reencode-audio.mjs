// Re-encodes downloaded recitation sets to a lower bitrate (mono) to fit
// the self-hosting storage budget (default cap: 9 GB total for
// audio-library/ + books-library/, see SAHIB_BUDGET_GB in
// tools/download-quran-audio.mjs). In-place via temp file + atomic rename;
// files that would not shrink are kept. Resumable-ish: re-running skips
// files already at/below the target bitrate (probed per file).
//
// Usage: node tools/reencode-audio.mjs <reciterId...> [kbps]   (default 64)
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const kbps = Number(args.find(a => /^\d+$/.test(a)) || 64);
const ids = args.filter(a => !/^\d+$/.test(a));
if (!ids.length) { console.error('usage: node tools/reencode-audio.mjs <reciterId...> [kbps]'); process.exit(1); }

function dirBytes(dir) {
  if (!fs.existsSync(dir)) return 0;
  let total = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) total += dirBytes(p);
    else total += fs.statSync(p).size;
  }
  return total;
}
function probeBitrate(file) {
  return new Promise(resolve => {
    const p = spawn('ffprobe', ['-v', 'error', '-show_entries', 'format=bit_rate', '-of', 'csv=p=0', file]);
    let out = '';
    p.stdout.on('data', d => out += d);
    p.on('close', () => resolve(parseInt(out, 10) || 0));
    p.on('error', () => resolve(0));
  });
}
function encode(src, dest) {
  return new Promise((resolve, reject) => {
    const p = spawn('ffmpeg', ['-y', '-v', 'error', '-i', src, '-ac', '1', '-b:a', `${kbps}k`, dest]);
    p.on('close', code => code === 0 ? resolve() : reject(new Error(`ffmpeg exit ${code}`)));
    p.on('error', reject);
  });
}

for (const id of ids) {
  const dir = path.join(root, 'audio-library', id);
  if (!fs.existsSync(dir)) { console.error(`no such reciter dir: ${dir}`); continue; }
  const before = dirBytes(dir);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.mp3')).sort();
  let done = 0, shrunk = 0, kept = 0, failed = 0;
  const queue = files.slice();
  async function worker() {
    while (queue.length) {
      const file = queue.shift();
      const src = path.join(dir, file);
      try {
        const br = await probeBitrate(src);
        if (br && br <= kbps * 1000 * 1.05) { kept++; }
        else {
          const tmp = src + '.tmp.mp3';
          await encode(src, tmp);
          if (fs.statSync(tmp).size < fs.statSync(src).size) { fs.renameSync(tmp, src); shrunk++; }
          else { fs.rmSync(tmp, { force: true }); kept++; }
        }
      } catch (e) { failed++; console.error(`FAIL ${id}/${file}: ${e.message}`); }
      done++;
      if (done % 500 === 0) console.error(`${id}: ${done}/${files.length}`);
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));
  const after = dirBytes(dir);
  console.log(JSON.stringify({ reciter: id, files: files.length, shrunk, kept, failed, beforeMB: +(before / 1e6).toFixed(1), afterMB: +(after / 1e6).toFixed(1) }));
}
