// Downloads one short Alafasy per-ayah clip per Tajweed class for the
// in-app Tajweed guide, trims silence, and stores them under
// assets/quran/tajweed/{class}.mp3 so the guide works fully offline.
// Example verses are curated (short verses where the rule is prominent);
// segments were verified against js/quran-data.js — each listed verse
// really contains the class. Build-time only; runtime never fetches.
//
// Run: node tools/build-tajweed-examples.mjs
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(root, 'assets/quran/tajweed');
const pad3 = n => String(n).padStart(3, '0');

/* class -> [surah, ayah] containing a clear instance of the rule */
const EXAMPLES = {
  ham_wasl: [52, 1],
  laam_shamsiyah: [52, 1],
  madda_normal: [20, 30],
  madda_permissible: [1, 2],
  madda_obligatory: [78, 26],
  madda_necessary: [36, 1],
  ghunnah: [74, 21],
  ikhafa: [74, 2],
  ikhafa_shafawi: [79, 14],
  iqlab: [80, 16],
  idgham_ghunnah: [78, 26],
  idgham_wo_ghunnah: [56, 3],
  idgham_shafawi: [26, 60],
  idgham_mutajanisayn: [74, 14],
  idgham_mutaqaribayn: [77, 20],
  qalaqah: [112, 1],
  slnt: [20, 28],
};

/* Verify each example verse really contains the class in the dataset. */
const win = {};
new Function('window', fs.readFileSync(path.join(root, 'js/quran-data.js'), 'utf8'))(win);
const SURAH = win.SAHIB_QURAN_SURAH;
for (const [cls, [s, a]] of Object.entries(EXAMPLES)) {
  const verse = SURAH[s - 1].verses[a - 1];
  if (!verse.includes(`[[${cls}|`)) throw new Error(`${cls}: verse ${s}:${a} does not contain the class`);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
const report = {};
for (const [cls, [s, a]] of Object.entries(EXAMPLES)) {
  const url = `https://mirrors.quranicaudio.com/everyayah/Alafasy_128kbps/${pad3(s)}${pad3(a)}.mp3`;
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`${cls}: HTTP ${res.status} for ${url}`);
  const raw = path.join(OUT_DIR, `.tmp-${cls}.mp3`);
  fs.writeFileSync(raw, Buffer.from(await res.arrayBuffer()));
  const out = path.join(OUT_DIR, `${cls}.mp3`);
  /* Trim leading/trailing silence, re-encode small mono 64k for bundling. */
  const ff = spawnSync('ffmpeg', ['-y', '-i', raw,
    '-af', 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse',
    '-ac', '1', '-b:a', '64k', out], { encoding: 'utf8' });
  fs.rmSync(raw, { force: true });
  if (ff.status !== 0) throw new Error(`${cls}: ffmpeg failed: ${(ff.stderr || '').slice(-300)}`);
  report[cls] = { verse: `${s}:${a}`, bytes: fs.statSync(out).size };
}
console.log(JSON.stringify(report, null, 2));
