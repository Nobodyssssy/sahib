'use strict';

/* Quran view — offline Uthmani (Hafs 'an 'Asim) reader with Tajweed colours
   from the bundled dataset (js/quran-data.js) and streamed/downloadable
   audio for four reciters. See docs/QURAN-SOURCES.md for provenance. */

const QURAN_CACHE = 'sahib-quran-audio-v1';
const _qPad3 = n => String(n).padStart(3, '0');

/* All nine recite the Hafs 'an 'Asim riwaya, matching the text: seven
   murattal (measured pace) and two hadr (fast recitation — Amr Al-Basati
   reads al-Baqarah in 44 min vs 93–125 min murattal; Yasser Salama in 76).
   Local files (audio-library/{id}/ or assets/audio/{id}/, see
   tools/download-quran-audio.mjs) are preferred when present.
   mode 'ayah': per-ayah files — sync highlight, repeat-ayah, jump playback.
   mode 'surah': one file per surah — seek/repeat-surah; ayah tap moves the
   reading position.
   Sources (each HTTP-verified): murattal per-ayah/surah via Quran
   Foundation audio hosts; Shuraim per-ayah via IslamicNetwork's
   ar.saoodshuraym edition (global ayah numbers); hadr via Way2Quran's
   media host (style=hadr listing, durations probed with ffprobe).
   No other hosts are used. */
const QURAN_RECITERS = [
  {
    id: 'alafasy', mode: 'ayah',
    en: 'Mishary Rashid Alafasy', ar: 'مشاري راشد العفاسي',
    ayah: (s, a) => `https://mirrors.quranicaudio.com/everyayah/Alafasy_128kbps/${_qPad3(s)}${_qPad3(a)}.mp3`,
    surah: s => `https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/${s}.mp3`,
  },
  {
    id: 'husary', mode: 'ayah',
    en: 'Mahmoud Khalil Al-Husary', ar: 'محمود خليل الحصري',
    ayah: (s, a) => `https://mirrors.quranicaudio.com/everyayah/Husary_64kbps/${_qPad3(s)}${_qPad3(a)}.mp3`,
    surah: s => `https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/${s}.mp3`,
  },
  {
    id: 'sudais', mode: 'surah',
    en: 'Abdul Rahman Al-Sudais', ar: 'عبد الرحمن السديس',
    surah: s => `https://download.quranicaudio.com/qdc/abdurrahmaan_as_sudais/murattal/${s}.mp3`,
  },
  {
    id: 'shuraim', mode: 'ayah',
    en: 'Saud Al-Shuraim', ar: 'سعود الشريم',
    ayah: (s, a) => `https://cdn.islamic.network/quran/audio/64/ar.saoodshuraym/${_qGlobalAyah(s, a)}.mp3`,
    surah: s => `https://download.quranicaudio.com/qdc/saud_ash-shuraym/murattal/${_qPad3(s)}.mp3`,
  },
  {
    id: 'maher', mode: 'ayah',
    en: 'Maher Al-Muaiqly', ar: 'ماهر المعيقلي',
    ayah: (s, a) => `https://cdn.islamic.network/quran/audio/128/ar.mahermuaiqly/${_qGlobalAyah(s, a)}.mp3`,
  },
  {
    id: 'basit', mode: 'ayah',
    en: 'Abdul Basit Abdus Samad', ar: 'عبد الباسط عبد الصمد',
    ayah: (s, a) => `https://cdn.islamic.network/quran/audio/64/ar.abdulbasitmurattal/${_qGlobalAyah(s, a)}.mp3`,
  },
  {
    id: 'rifai', mode: 'ayah',
    en: 'Hani Ar-Rifai', ar: 'هاني الرفاعي',
    ayah: (s, a) => `https://cdn.islamic.network/quran/audio/64/ar.hanirifai/${_qGlobalAyah(s, a)}.mp3`,
  },
  {
    id: 'basati', mode: 'surah', style: 'hadr',
    en: 'Amr Al-Basati', ar: 'عمرو البساطي',
    surah: s => `https://media.way2quran.com/amr-al-basati/hafs-an-asim/${_qPad3(s)}.mp3`,
  },
  {
    id: 'salama', mode: 'surah', style: 'hadr',
    en: 'Yasser Salama', ar: 'ياسر سلامة',
    surah: s => `https://media.way2quran.com/yasser-salama/hafs-an-asim/${_qPad3(s)}.mp3`,
  },
];

/* IslamicNetwork files are named by global ayah number (1..6236). */
let _qAyahOffsets = null;
function _qGlobalAyah(surah, ayah) {
  if (!_qAyahOffsets) {
    _qAyahOffsets = [0];
    for (const s of window.SAHIB_QURAN_SURAH) _qAyahOffsets.push(_qAyahOffsets[_qAyahOffsets.length - 1] + s.verses.length);
  }
  return _qAyahOffsets[surah - 1] + ayah;
}

/* Guide entries: [en name, ar name, en description, ar description,
   [exampleSurah, exampleAyah]]. Example clips are bundled in
   assets/quran/tajweed/{class}.mp3 (tools/build-tajweed-examples.mjs). */
const QURAN_TAJWEED_INFO = {
  ham_wasl: ['Hamzat al-wasl', 'همزة الوصل', 'Pronounced only when starting a word; it drops in connected speech.', 'تُنطق عند الابتداء بكلمة وتسقط في الوصل بين الكلمات.', [52, 1]],
  laam_shamsiyah: ['Shamsiyah lam', 'لام شمسية', 'The lam merges into the following shamsiyah (sun) letter.', 'تُدغَم اللام في الحرف الشمسي الذي بعدها.', [52, 1]],
  madda_normal: ['Natural madd', 'مد طبيعي', 'Lengthen the sound by two counts.', 'يُمدّ الصوت بمقدار حركتين.', [20, 30]],
  madda_permissible: ['Permissible madd', 'مد جائز', 'At a stop, may be read as 2, 4 or 6 counts.', 'عند الوقف يجوز فيه القصر والتوسط والإطالة.', [1, 2]],
  madda_obligatory: ['Obligatory madd', 'مد واجب', 'Lengthen 4–5 counts when a following hamzah is in the same word.', 'يُمدّ أربعًا أو خمس حركات عند اتصال الهمزة بعده.', [78, 26]],
  madda_necessary: ['Necessary madd', 'مد لازم', 'Lengthen 6 counts, as in the disjointed opening letters.', 'يُمدّ ست حركات، كالمد في الحروف المقطعة.', [36, 1]],
  ghunnah: ['Ghunnah', 'غنة', 'A nasal sound from the nose when nūn or mīm carries a shaddah.', 'صوت يخرج من الخيشوم عند النون والميم المشددتين.', [74, 21]],
  ikhafa: ["Ikhfā'", 'إخفاء', "Conceal the nūn/tanwīn with ghunnah before ikhfā' letters.", 'إخفاء النون أو التنوين مع الغنة عند حروف الإخفاء.', [74, 2]],
  ikhafa_shafawi: ["Shafawī ikhfā'", 'إخفاء شفوي', 'Conceal a sūkūn mīm with ghunnah before bā\'.', 'إخفاء الميم الساكنة مع الغنة عند الباء.', [79, 14]],
  iqlab: ['Iqlab', 'إقلاب', 'Nūn or tanwīn turns into a mīm before bā\'.', 'تُقلَب النون أو التنوين ميمًا خالصة عند الباء.', [80, 16]],
  idgham_ghunnah: ['Idghām with ghunnah', 'إدغام بغنة', 'Merge the nūn/tanwīn into n, m, w or y, keeping the nasal sound.', 'دمج النون أو التنوين في نون أو ميم أو واو أو ياء مع بقاء الغنة.', [78, 26]],
  idgham_wo_ghunnah: ['Idghām without ghunnah', 'إدغام بلا غنة', 'Merge the nūn/tanwīn completely into lām or rā\'.', 'دمج النون أو التنوين كاملًا في اللام أو الراء.', [56, 3]],
  idgham_shafawi: ['Shafawī idghām', 'إدغام شفوي', 'A sūkūn mīm merges into the following wāw or fā\'.', 'دمج الميم الساكنة في الواو أو الفاء بعدها.', [26, 60]],
  idgham_mutajanisayn: ['Mutajān isayn', 'متجانسين', 'Two letters sharing one articulation point merge, e.g. dāl + tā\'.', 'دمج حرفين من مخرج واحد، كالدال في التاء.', [74, 14]],
  idgham_mutaqaribayn: ['Mutaqāribayn', 'متقاربين', 'Two letters from nearby articulation points merge, e.g. lām + nūn.', 'دمج حرفين متقاربين في المخرج، كاللام في النون.', [77, 20]],
  qalaqah: ['Qalqalah', 'قلقلة', 'An echoing bounce on ق ط ب ج د when they carry sūkūn.', 'تردد صوت قطب جد عند سكونها.', [112, 1]],
  slnt: ['Silent letter', 'حرف صامت', 'Written in the Uthmani script but not pronounced.', 'يُكتب في الرسم العثماني ولا يُنطق.', [20, 28]],
};

let quranState = null;
let quranAudio = null;
let quranGuideAudio = null;
let quranObjectUrl = null;
let quranDataPromise = null;
let quranPhase = 'index'; /* 'index' (surah cards) | 'reading' */

function qIsAr() { return document.documentElement.lang === 'ar'; }
function qT(en, ar) { return qIsAr() ? ar : en; }
function qSurah() { return window.SAHIB_QURAN_SURAH?.[quranState.surah - 1] || null; }
function qReciter() { return QURAN_RECITERS.find(r => r.id === quranState.reciter) || QURAN_RECITERS[0]; }
function qReducedMotion() { return matchMedia('(prefers-reduced-motion: reduce)').matches; }

async function _loadQuranState() {
  if (quranState) return quranState;
  let stored = null;
  try { stored = await store.getMeta('quran'); } catch (e) {}
  quranState = Object.assign({
    surah: 1, ayah: 1, reciter: 'alafasy',
    fontSize: 30, tajweed: true, repeatAyah: false, repeatSurah: false,
    volume: 80, rate: 1,
  }, stored || {});
  if (!QURAN_RECITERS.some(r => r.id === quranState.reciter)) quranState.reciter = 'alafasy';
  quranState.surah = Math.min(114, Math.max(1, quranState.surah | 0 || 1));
  quranState.fontSize = Math.min(44, Math.max(22, quranState.fontSize || 30));
  quranState.volume = Math.min(100, Math.max(0, Number.isFinite(quranState.volume) ? quranState.volume : 80));
  if (![0.75, 1, 1.25, 1.5, 1.75, 2].includes(quranState.rate)) quranState.rate = 1;
  return quranState;
}
async function _saveQuranState() {
  if (!quranState) return;
  try { await store.setMeta('quran', { ...quranState }); } catch (e) {}
}

function _loadQuranData() {
  if (window.SAHIB_QURAN_SURAH) return Promise.resolve();
  if (!quranDataPromise) {
    quranDataPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'js/quran-data.js';
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('quran-data load failed'));
      document.head.appendChild(s);
    });
  }
  return quranDataPromise;
}

/* Decode [[class|segment]] encoding into DOM nodes (textContent only). */
/* A colour span must never begin in the middle of a letter cluster: WebKit shapes each inline box on its own, so
   a mark (fatha, shadda, madda...) that opens a new span loses its base letter and is drawn displaced or as a
   dotted circle (the "Allah" bug). Leading marks are therefore moved to the end of the previous segment. */
const _Q_MARK = /^[\u064b-\u065f\u0670\u06d6-\u06ed\u08d3-\u08ff]+/;
function _renderEncoded(el, encoded, tajweedOn) {
  const re = /\[\[([a-z_]+)\|([^\]]*)\]\]/g;
  const segs = [];
  let last = 0, m;
  while ((m = re.exec(encoded)) !== null) {
    if (m.index > last) segs.push({ cls: '', text: encoded.slice(last, m.index) });
    segs.push({ cls: m[1], text: m[2] });
    last = m.index + m[0].length;
  }
  if (last < encoded.length) segs.push({ cls: '', text: encoded.slice(last) });
  for (let i = 1; i < segs.length; i++) {
    if (segs[i].cls === 'end') continue;
    const lead = _Q_MARK.exec(segs[i].text);
    if (lead && segs[i - 1].cls !== 'end') { segs[i - 1].text += lead[0]; segs[i].text = segs[i].text.slice(lead[0].length); }
  }
  for (const g of segs) {
    if (!g.text) continue;
    if (!g.cls || (g.cls !== 'end' && !tajweedOn)) { el.appendChild(document.createTextNode(g.text)); continue; }
    const span = document.createElement('span');
    if (g.cls === 'end') span.className = 'quran-end';
    else if (tajweedOn) span.className = 'tj tj-' + g.cls;
    span.textContent = g.text;
    el.appendChild(span);
  }
}

/* ── Audio ── */
function _applyAudioPrefs() {
  if (!quranAudio || !quranState) return;
  quranAudio.volume = quranState.volume / 100;
  quranAudio.playbackRate = quranState.rate;
}
function _audio() {
  if (!quranAudio) {
    quranAudio = new Audio();
    quranAudio.preload = 'metadata';
    _applyAudioPrefs();
    quranAudio.addEventListener('ended', _onAudioEnded);
    quranAudio.addEventListener('timeupdate', _onTimeUpdate);
    quranAudio.addEventListener('loadedmetadata', _onTimeUpdate);
    quranAudio.addEventListener('play', _syncPlayButtons);
    quranAudio.addEventListener('pause', _syncPlayButtons);
    quranAudio.addEventListener('error', _onAudioError);
  }
  return quranAudio;
}
function _surahUrls() {
  const r = qReciter(), s = qSurah();
  if (!s) return [];
  return r.mode === 'ayah' ? s.verses.map((_, i) => r.ayah(quranState.surah, i + 1)) : [r.surah(quranState.surah)];
}
/* Self-hosted audio: if files exist under audio-library/{id}/ (dev/self-host
   tree, tools/download-quran-audio.mjs) or assets/audio/{id}/ (bundled at
   build time), they win over Cache Storage and streaming. The probe result
   is cached per reciter+surah; missing files fall through silently. */
const _qLocalProbe = new Map();
function _localFileName(reciter, surah, ayah) {
  return reciter.mode === 'ayah' ? `${_qPad3(surah)}${_qPad3(ayah)}.mp3` : `${_qPad3(surah)}.mp3`;
}
/* Existence probe without CORS dependence: a throwaway <audio> element
   loads metadata cross-origin fine (media playback needs no CORS), unlike
   fetch HEAD which a self-hosted bucket may block. Local same-origin
   bases still use fetch (instant). */
function _probeMedia(url) {
  return new Promise(resolve => {
    const a = new Audio();
    a.preload = 'metadata';
    const timer = setTimeout(() => { a.src = ''; resolve(false); }, 5000);
    a.onloadedmetadata = () => { clearTimeout(timer); a.src = ''; resolve(true); };
    a.onerror = () => { clearTimeout(timer); resolve(false); };
    a.src = url;
  });
}
async function _probeLocal(reciter, surah) {
  const key = `${reciter.id}:${surah}`;
  if (_qLocalProbe.has(key)) return _qLocalProbe.get(key);
  const probeFile = reciter.mode === 'ayah' ? `${_qPad3(surah)}001.mp3` : `${_qPad3(surah)}.mp3`;
  let found = null;
  for (const base of ['audio-library', 'assets/audio']) {
    try {
      const res = await fetch(`${base}/${reciter.id}/${probeFile}`, { method: 'HEAD' });
      if (res.ok) { found = base; break; }
    } catch (e) {}
  }
  if (!found && window.SAHIB_AUDIO_BASE) {
    const remote = String(window.SAHIB_AUDIO_BASE).replace(/\/$/, '');
    if (await _probeMedia(`${remote}/${reciter.id}/${probeFile}`)) found = remote;
  }
  _qLocalProbe.set(key, found);
  return found;
}
/* Playback sources in preference order: self-hosted local files, then the
   downloaded-audio cache, then the self-hosted remote base (R2), then the
   upstream stream. If one fails to load (host blocked in this WebView,
   CORS, 404…), playback advances to the next instead of erroring. */
let quranPlayCandidates = [];
let quranPlayIndex = 0;
let quranCandidateErrorHandled = -1;
async function _candidateSources(reciter) {
  const s = quranState.surah, a = quranState.ayah;
  const remote = reciter.mode === 'ayah' ? reciter.ayah(s, a) : reciter.surah(s);
  const list = [];
  try {
    const localBase = await _probeLocal(reciter, s);
    if (localBase) list.push(`${localBase}/${reciter.id}/${_localFileName(reciter, s, a)}`);
  } catch (e) {}
  try {
    if ('caches' in window) {
      const cache = await caches.open(QURAN_CACHE);
      const hit = await cache.match(remote);
      if (hit) {
        if (quranObjectUrl) URL.revokeObjectURL(quranObjectUrl);
        quranObjectUrl = URL.createObjectURL(await hit.blob());
        list.push(quranObjectUrl);
      }
    }
  } catch (e) {}
  if (window.SAHIB_AUDIO_BASE) {
    list.push(`${String(window.SAHIB_AUDIO_BASE).replace(/\/$/, '')}/${reciter.id}/${_localFileName(reciter, s, a)}`);
  }
  list.push(remote);
  return [...new Set(list)];
}
function _tryCandidate() {
  const audio = _audio();
  const src = quranPlayCandidates[quranPlayIndex];
  if (!src) { _onAudioError(); return; }
  quranCandidateErrorHandled = -1;
  _hideAudioError();
  audio.src = src;
  audio.play().catch(e => {
    if (e && e.name === 'NotAllowedError') { _syncPlayButtons(); return; }
    _onAudioError();
  });
}
/* Tajweed guide example playback (bundled local clips). */
function _guideAudio() {
  if (!quranGuideAudio) {
    quranGuideAudio = new Audio();
    quranGuideAudio.addEventListener('ended', _syncGuideButtons);
    quranGuideAudio.addEventListener('pause', _syncGuideButtons);
    quranGuideAudio.addEventListener('play', _syncGuideButtons);
  }
  return quranGuideAudio;
}
function _syncGuideButtons() {
  document.querySelectorAll('.quran-guide-play').forEach(btn => {
    const active = quranGuideAudio && !quranGuideAudio.paused && btn.dataset.cls === quranGuideAudio.dataset.cls;
    btn.innerHTML = icon(active ? 'pause' : 'play', 16);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.setAttribute('aria-label', active
      ? qT('Stop example', 'إيقاف المثال')
      : `${qT('Play example', 'تشغيل المثال')}: ${qT(QURAN_TAJWEED_INFO[btn.dataset.cls][0], QURAN_TAJWEED_INFO[btn.dataset.cls][1])}`);
  });
}
function _toggleGuideClip(cls) {
  const audio = _guideAudio();
  if (quranAudio && !quranAudio.paused) quranAudio.pause();
  if (audio.dataset.cls === cls && !audio.paused) { audio.pause(); return; }
  audio.dataset.cls = cls;
  audio.src = `assets/quran/tajweed/${cls}.mp3`;
  audio.play().catch(() => _syncGuideButtons());
  _syncGuideButtons();
}
function _hideAudioError() {
  const el = document.getElementById('quran-error');
  if (el) el.hidden = true;
}
function _onAudioError() {
  /* Advance through playback candidates; only surface the error bar when
     every source has failed. Guarded against double-handling (the media
     'error' event and the play() rejection can both fire). */
  if (quranCandidateErrorHandled === quranPlayIndex) { _syncPlayButtons(); return; }
  quranCandidateErrorHandled = quranPlayIndex;
  if (quranPlayIndex + 1 < quranPlayCandidates.length) {
    quranPlayIndex++;
    _tryCandidate();
    return;
  }
  const el = document.getElementById('quran-error');
  if (el) {
    el.hidden = false;
    /* Say what failed (media error code and the sources tried) so a failure can be diagnosed from a screenshot. */
    let detail = el.querySelector('.quran-error-detail');
    if (!detail) { detail = document.createElement('small'); detail.className = 'quran-error-detail'; el.appendChild(detail); }
    const code = quranAudio && quranAudio.error ? quranAudio.error.code : 0;
    const names = { 1: 'aborted', 2: 'network', 3: 'decode', 4: 'source not supported' };
    const hosts = quranPlayCandidates.map(u => { try { return new URL(u, location.href).host || 'local'; } catch (e) { return 'local'; } });
    detail.textContent = `${code ? (names[code] || 'code ' + code) + ' · ' : ''}${hosts.join(' → ')}`;
  }
  _syncPlayButtons();
}
async function _playCurrent() {
  if (quranGuideAudio && !quranGuideAudio.paused) quranGuideAudio.pause();
  _applyAudioPrefs();
  quranPlayCandidates = await _candidateSources(qReciter());
  quranPlayIndex = 0;
  _tryCandidate();
}
function _onAudioEnded() {
  const s = qSurah();
  if (!s) return;
  if (qReciter().mode === 'ayah') {
    if (quranState.repeatAyah) { _playCurrent(); return; }
    if (quranState.ayah < s.verses.length) { _setAyah(quranState.ayah + 1, { scroll: true }); _playCurrent(); return; }
    if (quranState.repeatSurah) { _setAyah(1, { scroll: true }); _playCurrent(); return; }
    _syncPlayButtons();
    return;
  }
  if (quranState.repeatSurah) { quranAudio.currentTime = 0; quranAudio.play().catch(() => {}); return; }
  _syncPlayButtons();
}
function _fmtTime(sec) {
  if (!isFinite(sec)) return '0:00';
  sec = Math.round(sec);
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}
function _onTimeUpdate() {
  const seek = document.getElementById('quran-seek');
  const cur = document.getElementById('quran-time-cur');
  const dur = document.getElementById('quran-time-dur');
  if (!seek || !quranAudio) return;
  if (quranAudio.duration) seek.max = String(quranAudio.duration);
  if (document.activeElement !== seek) seek.value = String(quranAudio.currentTime || 0);
  if (cur) cur.textContent = _fmtTime(quranAudio.currentTime);
  if (dur) dur.textContent = _fmtTime(quranAudio.duration);
}
function _syncPlayButtons() {
  const btn = document.querySelector('.quran-play-btn');
  if (!btn || !quranAudio) return;
  const playing = !quranAudio.paused && !quranAudio.ended;
  btn.innerHTML = icon(playing ? 'pause' : 'play', 24);
  btn.setAttribute('aria-label', qT(playing ? 'Pause' : 'Play', playing ? 'إيقاف مؤقت' : 'تشغيل'));
  btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
}
function _togglePlay() {
  const audio = _audio();
  if (!audio.paused && !audio.ended) { audio.pause(); return; }
  if (audio.src && _isCurrentSrc()) { audio.play().catch(() => _onAudioError()); return; }
  _playCurrent();
}
function _isCurrentSrc() {
  const r = qReciter();
  const url = r.mode === 'ayah' ? r.ayah(quranState.surah, quranState.ayah) : r.surah(quranState.surah);
  const local = _localFileName(r, quranState.surah, quranState.ayah);
  return quranAudio.src === url || quranAudio.src.endsWith('/' + local)
    || quranPlayCandidates.includes(quranAudio.src)
    || (quranObjectUrl && quranAudio.src === quranObjectUrl);
}

/* ── Download / offline cache ── */
async function _downloadedCount() {
  if (!('caches' in window)) return 0;
  try {
    const cache = await caches.open(QURAN_CACHE);
    let n = 0;
    for (const u of _surahUrls()) if (await cache.match(u)) n++;
    return n;
  } catch (e) { return 0; }
}
async function _refreshDownloadBtn() {
  const btn = document.getElementById('quran-download-btn');
  if (!btn) return;
  const total = _surahUrls().length;
  const have = await _downloadedCount();
  const done = total > 0 && have === total;
  btn.innerHTML = `${icon(done ? 'check' : 'download', 18)}<span>${done ? qT('Downloaded', 'تم التنزيل') : qT('Download surah', 'تنزيل السورة')}</span>`;
  btn.dataset.state = done ? 'done' : 'todo';
  btn.setAttribute('aria-label', done
    ? qT(`Remove offline audio for this surah (${have} files)`, 'إزالة الصوت المحفوظ لهذه السورة')
    : qT('Download this surah for offline listening', 'تنزيل هذه السورة للاستماع دون اتصال'));
}
async function _toggleDownload() {
  const btn = document.getElementById('quran-download-btn');
  const status = document.getElementById('quran-status');
  if (!btn || btn.disabled) return;
  const urls = _surahUrls();
  try {
    const cache = await caches.open(QURAN_CACHE);
    if (btn.dataset.state === 'done') {
      for (const u of urls) await cache.delete(u);
      if (status) status.textContent = qT('Offline audio removed for this surah.', 'تم حذف الصوت المحفوظ لهذه السورة.');
    } else {
      btn.disabled = true;
      let done = 0;
      for (const u of urls) {
        if (!(await cache.match(u))) {
          const res = await fetch(u);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          await cache.put(u, await res.clone().blob().then(b => new Response(b)));
        }
        done++;
        if (status) status.textContent = qT(`Downloading… ${done} of ${urls.length}`, `جارٍ التنزيل… ${done} من ${urls.length}`);
      }
      if (status) status.textContent = qT('Surah available offline.', 'السورة متاحة دون اتصال.');
      btn.disabled = false;
    }
  } catch (e) {
    if (status) status.textContent = qT('Download failed — check your connection and try again.', 'فشل التنزيل — تحقق من الاتصال وحاول مجددًا.');
    btn.disabled = false;
  }
  _refreshDownloadBtn();
}

/* ── Navigation ── */
function _setAyah(n, opts = {}) {
  const s = qSurah();
  if (!s) return;
  quranState.ayah = Math.min(s.verses.length, Math.max(1, n | 0 || 1));
  document.querySelectorAll('.quran-ayah').forEach(el =>
    el.classList.toggle('active', Number(el.dataset.ayah) === quranState.ayah));
  const el = document.querySelector(`.quran-ayah[data-ayah="${quranState.ayah}"]`);
  if (el && opts.scroll !== false) {
    el.scrollIntoView({ block: 'center', behavior: opts.behavior || (qReducedMotion() ? 'auto' : 'smooth') });
  }
  el?.setAttribute('aria-current', 'true');
  document.querySelectorAll('.quran-ayah[aria-current]').forEach(o => { if (o !== el) o.removeAttribute('aria-current'); });
  const status = document.getElementById('quran-status');
  if (status && !opts.keepStatus) {
    status.textContent = `${qT('Ayah', 'آية')} ${quranState.ayah} ${qT('of', 'من')} ${s.verses.length} · ${qT(qReciter().en, qReciter().ar)}`;
  }
  _saveQuranState();
}
function _setSurah(n, opts = {}) {
  quranState.surah = Math.min(114, Math.max(1, n | 0 || 1));
  if (!opts.keepAyah) quranState.ayah = 1;
  quranPhase = 'reading';
  _renderQuran();
  window.scrollTo({ top: 0, behavior: qReducedMotion() ? 'auto' : 'smooth' });
  _saveQuranState();
}

/* ── Render ── */
function _renderQuran() {
  const host = document.getElementById('quran-body');
  const s = qSurah();
  if (!host || !s) return;
  const ar = qIsAr();
  const rtlUi = document.documentElement.dir === 'rtl';
  const prevIcon = rtlUi ? 'chevron-right' : 'chevron-left';
  const nextIcon = rtlUi ? 'chevron-left' : 'chevron-right';
  const r = qReciter();

  const surahOptions = window.SAHIB_QURAN_SURAH.map(x =>
    `<option value="${x.n}"${x.n === s.n ? ' selected' : ''}>${x.n} · ${esc(x.en)} — ${esc(x.ar)} (${x.verses.length})</option>`).join('');

  const reciterOptions = QURAN_RECITERS.map(x =>
    `<option value="${x.id}"${x.id === r.id ? ' selected' : ''}>${ar ? esc(x.ar) : esc(x.en)}${x.style === 'hadr' ? ` — ${qT('ḥadr', 'حدر')}` : x.mode === 'surah' ? ` — ${qT('full surah', 'سورة كاملة')}` : ''}</option>`).join('');

  const ayahEls = s.verses.map((v, i) => {
    const el = document.createElement('span');
    el.className = 'quran-ayah' + (i + 1 === quranState.ayah ? ' active' : '');
    el.dataset.ayah = String(i + 1);
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', `${qT('Ayah', 'الآية')} ${i + 1}`);
    el.addEventListener('click', () => _onAyahActivate(i + 1));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); _onAyahActivate(i + 1); } });
    _renderEncoded(el, v, quranState.tajweed);
    el.appendChild(document.createTextNode(' '));
    return el;
  });

  host.innerHTML = '';
  const wrap = document.createElement('div');
  wrap.className = 'quran-container';
  wrap.style.setProperty('--q-font-size', quranState.fontSize + 'px');

  wrap.innerHTML = `
    <div class="quran-controls" role="group" aria-label="${qT('Quran navigation', 'التنقل في المصحف')}">
      <button type="button" class="quran-nav-btn" id="quran-all-surahs">${icon('grid', 18)}<span>${qT('All surahs', 'كل السور')}</span></button>
      <label class="quran-label" for="quran-surah-select">${qT('Surah', 'السورة')}</label>
      <select id="quran-surah-select" class="quran-surah-select" aria-label="${qT('Choose surah', 'اختر السورة')}">${surahOptions}</select>
      <button type="button" class="quran-nav-btn" id="quran-prev-surah" ${s.n <= 1 ? 'disabled' : ''} aria-label="${qT('Previous surah', 'السورة السابقة')}">${icon(prevIcon, 18)}<span>${qT('Prev surah', 'السابقة')}</span></button>
      <button type="button" class="quran-nav-btn" id="quran-next-surah" ${s.n >= 114 ? 'disabled' : ''} aria-label="${qT('Next surah', 'السورة التالية')}"><span>${qT('Next surah', 'التالية')}</span>${icon(nextIcon, 18)}</button>
      <span class="quran-label" id="quran-jump-label">${qT('Ayah', 'آية')}</span>
      <input type="number" class="quran-ayah-jump" id="quran-ayah-jump" min="1" max="${s.verses.length}" value="${quranState.ayah}" aria-labelledby="quran-jump-label">
      <button type="button" class="quran-tool-btn" id="quran-ayah-go">${qT('Go', 'انتقال')}</button>
      <button type="button" class="quran-tool-btn" id="quran-font-out" aria-label="${qT('Decrease text size', 'تصغير الخط')}">${icon('zoom-out', 18)}</button>
      <button type="button" class="quran-tool-btn" id="quran-font-in" aria-label="${qT('Increase text size', 'تكبير الخط')}">${icon('zoom-in', 18)}</button>
      <button type="button" class="quran-tool-btn" id="quran-tajweed-toggle" aria-pressed="${quranState.tajweed}">${qT('Tajweed colours', 'ألوان التجويد')}</button>
    </div>
    <div class="quran-head">
      <div class="quran-head-ar" lang="ar" dir="rtl">${esc(s.ar)}</div>
      <div class="quran-head-en">${esc(s.en)} · № ${s.n}</div>
      <div class="quran-head-meta">${ar && s.meaning ? '' : (s.meaning ? esc(s.meaning) + ' · ' : '')}${qT(s.rev === 'meccan' ? 'Meccan' : 'Medinan', s.rev === 'meccan' ? 'مكية' : 'مدنية')} · ${s.verses.length} ${qT('ayahs', 'آية')} · ${qT("Hafs 'an 'Asim", 'حفص عن عاصم')}</div>
    </div>`;
  if (s.n !== 1 && s.n !== 9 && s.bismillah) {
    const b = document.createElement('div');
    b.className = 'quran-bismillah';
    b.lang = 'ar'; b.dir = 'rtl';
    b.setAttribute('data-no-i18n', '');
    _renderEncoded(b, s.bismillah.replace(/\[\[end\|[^\]]*\]\]/, ''), quranState.tajweed);
    wrap.appendChild(b);
  }

  const text = document.createElement('div');
  text.className = 'quran-text' + (quranState.tajweed ? ' tajweed-on' : '');
  text.lang = 'ar';
  text.dir = 'rtl';
  text.setAttribute('data-no-i18n', '');
  ayahEls.forEach(el => text.appendChild(el));
  wrap.appendChild(text);

  const player = document.createElement('div');
  player.className = 'quran-player';
  player.setAttribute('role', 'group');
  player.setAttribute('aria-label', qT('Audio player', 'مشغل الصوت'));
  player.innerHTML = `
    <div class="quran-player-row">
      <button type="button" class="quran-play-btn" id="quran-play" aria-label="${qT('Play', 'تشغيل')}">${icon('play', 24)}</button>
      <button type="button" class="quran-tool-btn" id="quran-prev-ayah" aria-label="${qT('Previous ayah', 'الآية السابقة')}">${icon(prevIcon, 18)}</button>
      <button type="button" class="quran-tool-btn" id="quran-next-ayah" aria-label="${qT('Next ayah', 'الآية التالية')}">${icon(nextIcon, 18)}</button>
      <select id="quran-reciter-select" class="quran-reciter-select" aria-label="${qT('Reciter', 'القارئ')}">${reciterOptions}</select>
      <button type="button" class="quran-tool-btn" id="quran-repeat-ayah" aria-pressed="${quranState.repeatAyah}" ${r.mode === 'surah' ? 'disabled' : ''} title="${r.mode === 'surah' ? qT('Per-ayah repeat needs a per-ayah audio reciter (Al-Alafasy or Al-Husary)', 'تكرار الآية يتطلب صوتًا لكل آية (العفاسي أو الحصري)') : ''}">${icon('rotate-ccw', 17)}<span>${qT('Repeat ayah', 'تكرار الآية')}</span></button>
      <button type="button" class="quran-tool-btn" id="quran-repeat-surah" aria-pressed="${quranState.repeatSurah}">${icon('rotate-ccw', 17)}<span>${qT('Repeat surah', 'تكرار السورة')}</span></button>
      <button type="button" class="quran-tool-btn" id="quran-download-btn">${icon('download', 18)}<span>${qT('Download surah', 'تنزيل السورة')}</span></button>
      <span class="quran-vol-wrap">${icon('volume', 18)}<input type="range" class="quran-volume" id="quran-volume" min="0" max="100" step="1" value="${quranState.volume}" aria-label="${qT('Volume', 'مستوى الصوت')}"></span>
      <select id="quran-speed" class="quran-speed-select" aria-label="${qT('Playback speed', 'سرعة التشغيل')}">
        ${[0.75, 1, 1.25, 1.5, 1.75, 2].map(v => `<option value="${v}"${v === quranState.rate ? ' selected' : ''}>${v}×</option>`).join('')}
      </select>
    </div>
    <div class="quran-seek-row">
      <span class="quran-time" id="quran-time-cur">0:00</span>
      <input type="range" class="quran-seek" id="quran-seek" min="0" max="0" step="0.1" value="0" aria-label="${qT('Seek', 'تقديم/تأخير')}">
      <span class="quran-time" id="quran-time-dur">0:00</span>
    </div>
    <div class="quran-player-status" id="quran-status" role="status"></div>
    <div class="quran-player-error" id="quran-error" role="alert" hidden>
      <span>${qT('Audio could not be loaded. The text stays available — check your connection.', 'تعذّر تحميل الصوت. النص متاح دائمًا — تحقق من الاتصال.')}</span>
      <button type="button" class="quran-error-retry" id="quran-retry">${qT('Retry', 'إعادة المحاولة')}</button>
    </div>`;
  wrap.appendChild(player);
  host.appendChild(wrap);

  const legend = document.createElement('details');
  legend.className = 'quran-legend';
  legend.innerHTML = `<summary>${qT('Tajweed colour guide — hear each rule', 'دليل التجويد — اسمع كل حكم')}</summary><div class="quran-legend-grid"></div>`;
  const grid = legend.querySelector('.quran-legend-grid');
  const probeHost = document.createElement('span');
  probeHost.className = 'quran-text tajweed-on';
  probeHost.style.display = 'none';
  text.appendChild(probeHost);
  for (const [cls, [en, arb, descEn, descAr, [exS, exA]]] of Object.entries(QURAN_TAJWEED_INFO)) {
    const probe = document.createElement('span');
    probe.className = 'tj tj-' + cls;
    probe.textContent = 'ب';
    probeHost.appendChild(probe);
    const colour = getComputedStyle(probe).color;
    const item = document.createElement('div');
    item.className = 'quran-guide-item';
    const head = document.createElement('div');
    head.className = 'quran-guide-head';
    const chip = document.createElement('span');
    chip.className = 'quran-chip';
    chip.style.background = colour;
    const name = document.createElement('span');
    name.className = 'quran-guide-name';
    name.textContent = ar ? arb : en;
    name.lang = ar ? 'ar' : 'en';
    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'quran-guide-play';
    playBtn.dataset.cls = cls;
    playBtn.innerHTML = icon('play', 16);
    playBtn.setAttribute('aria-pressed', 'false');
    playBtn.setAttribute('aria-label', `${qT('Play example', 'تشغيل المثال')}: ${ar ? arb : en}`);
    playBtn.addEventListener('click', () => _toggleGuideClip(cls));
    head.append(chip, name, playBtn);
    const desc = document.createElement('p');
    desc.className = 'quran-guide-desc';
    desc.textContent = ar ? descAr : descEn;
    const ex = document.createElement('p');
    ex.className = 'quran-guide-example quran-text tajweed-on';
    ex.lang = 'ar';
    ex.dir = 'rtl';
    ex.setAttribute('data-no-i18n', '');
    _renderEncoded(ex, window.SAHIB_QURAN_SURAH[exS - 1].verses[exA - 1], true);
    ex.querySelectorAll('.tj-' + cls).forEach(el => el.classList.add('q-ex-hl'));
    item.append(head, desc, ex);
    grid.appendChild(item);
  }
  probeHost.remove();
  _syncGuideButtons();
  wrap.appendChild(legend);

  const foot = document.createElement('div');
  foot.className = 'quran-foot-nav';
  foot.innerHTML = `
    <button type="button" class="quran-nav-btn" id="quran-prev-surah-2" ${s.n <= 1 ? 'disabled' : ''}>${icon(prevIcon, 18)}<span>${qT('Previous surah', 'السورة السابقة')}</span></button>
    <button type="button" class="quran-nav-btn" id="quran-next-surah-2" ${s.n >= 114 ? 'disabled' : ''}><span>${qT('Next surah', 'السورة التالية')}</span>${icon(nextIcon, 18)}</button>`;
  wrap.appendChild(foot);
  /* (wrap already attached above so legend chip colours resolve) */

  const pHint = document.createElement('p');
  pHint.className = 'quran-head-meta';
  pHint.style.textAlign = 'center';
  pHint.textContent = r.mode === 'surah'
    ? qT('This reciter is streamed as one file per surah: tapping an ayah moves your reading position; Al-Alafasy, Al-Husary and Al-Shuraim offer per-ayah playback with repeat.', 'يُبثّ صوت هذا القارئ كملف واحد لكل سورة: النقر على آية يغيّر موضع القراءة؛ العفاسي والحصري والشريم يوفران تشغيلًا لكل آية مع التكرار.')
    : qT('Tip: tap an ayah to play from there. Arrow keys move between ayahs.', 'تلميح: انقر على آية للتشغيل منها. الأسهم تنقّل بين الآيات.');
  wrap.appendChild(pHint);

  /* Wire */
  const on = (id, ev, fn) => document.getElementById(id)?.addEventListener(ev, fn);
  on('quran-all-surahs', 'click', () => { _renderQuranIndex(); window.scrollTo({ top: 0, behavior: qReducedMotion() ? 'auto' : 'smooth' }); });
  on('quran-surah-select', 'change', e => _setSurah(Number(e.target.value)));
  on('quran-prev-surah', 'click', () => _setSurah(quranState.surah - 1));
  on('quran-next-surah', 'click', () => _setSurah(quranState.surah + 1));
  on('quran-prev-surah-2', 'click', () => _setSurah(quranState.surah - 1));
  on('quran-next-surah-2', 'click', () => _setSurah(quranState.surah + 1));
  const goAyah = () => {
    const v = Number(document.getElementById('quran-ayah-jump')?.value);
    if (v >= 1) _setAyah(v);
  };
  on('quran-ayah-go', 'click', goAyah);
  on('quran-ayah-jump', 'keydown', e => { if (e.key === 'Enter') goAyah(); });
  on('quran-font-in', 'click', () => _setFontSize(quranState.fontSize + 2));
  on('quran-font-out', 'click', () => _setFontSize(quranState.fontSize - 2));
  on('quran-tajweed-toggle', 'click', () => {
    quranState.tajweed = !quranState.tajweed;
    _saveQuranState();
    _renderQuran();
  });
  on('quran-play', 'click', _togglePlay);
  on('quran-retry', 'click', () => { _hideAudioError(); _playCurrent(); });
  on('quran-prev-ayah', 'click', () => _stepAyah(-1));
  on('quran-next-ayah', 'click', () => _stepAyah(1));
  on('quran-reciter-select', 'change', e => {
    quranState.reciter = e.target.value;
    _saveQuranState();
    const wasPlaying = quranAudio && !quranAudio.paused;
    _renderQuran();
    if (wasPlaying) _playCurrent();
  });
  on('quran-repeat-ayah', 'click', e => {
    quranState.repeatAyah = !quranState.repeatAyah;
    e.currentTarget.setAttribute('aria-pressed', String(quranState.repeatAyah));
    _saveQuranState();
  });
  on('quran-repeat-surah', 'click', e => {
    quranState.repeatSurah = !quranState.repeatSurah;
    e.currentTarget.setAttribute('aria-pressed', String(quranState.repeatSurah));
    _saveQuranState();
  });
  on('quran-download-btn', 'click', _toggleDownload);
  on('quran-volume', 'input', e => {
    quranState.volume = Number(e.target.value);
    _applyAudioPrefs();
    _saveQuranState();
  });
  on('quran-speed', 'change', e => {
    quranState.rate = Number(e.target.value);
    _applyAudioPrefs();
    _saveQuranState();
  });
  on('quran-seek', 'input', e => {
    if (quranAudio) quranAudio.currentTime = Number(e.target.value);
  });

  _setAyah(quranState.ayah, { scroll: false });
  _syncPlayButtons();
  _refreshDownloadBtn();
}

function _setFontSize(px) {
  quranState.fontSize = Math.min(44, Math.max(22, px));
  document.querySelector('.quran-container')?.style.setProperty('--q-font-size', quranState.fontSize + 'px');
  _saveQuranState();
}
function _stepAyah(dir) {
  const next = quranState.ayah + dir;
  const s = qSurah();
  if (!s || next < 1 || next > s.verses.length) return;
  _setAyah(next);
  if (qReciter().mode === 'ayah' && quranAudio && !quranAudio.paused) _playCurrent();
}
function _onAyahActivate(n) {
  _setAyah(n);
  if (qReciter().mode === 'ayah') _playCurrent();
}

/* ── Surah index (cards) ── */
function _renderQuranCards(filter) {
  const grid = document.getElementById('quran-cards');
  if (!grid) return;
  const ar = qIsAr();
  const q = String(filter || '').trim().toLowerCase();
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g, '').replace(/[أإآ]/g, 'ا');
  const hits = window.SAHIB_QURAN_SURAH.filter(s => !q || norm(`${s.n} ${s.en} ${s.ar} ${s.meaning}`).includes(norm(q)));
  grid.innerHTML = hits.map(s => `
    <button type="button" class="quran-card${s.n === quranState.surah ? ' is-current' : ''}" data-surah="${s.n}" aria-label="${esc(s.en)} — ${esc(s.ar)}">
      <span class="quran-card-num" aria-hidden="true">${s.n}</span>
      <span class="quran-card-ar" lang="ar" dir="rtl">${esc(s.ar)}</span>
      <span class="quran-card-en">${esc(s.en)}</span>
      <span class="quran-card-meta">${esc(s.meaning)} · ${s.verses.length} ${qT('ayahs', 'آية')} · ${s.rev === 'meccan' ? qT('Meccan', 'مكية') : qT('Medinan', 'مدنية')}</span>
      ${s.n === quranState.surah && quranState.ayah > 1 ? `<span class="quran-card-pos">${qT('Ayah', 'آية')} ${quranState.ayah}</span>` : ''}
    </button>`).join('') || `<p class="quran-empty">${qT('No surah matches your search.', 'لا توجد سورة مطابقة لبحثك.')}</p>`;
  grid.querySelectorAll('.quran-card').forEach(card =>
    card.addEventListener('click', () => openQuranView(Number(card.dataset.surah), 1)));
}

function _renderQuranIndex() {
  const host = document.getElementById('quran-body');
  if (!host) return;
  quranPhase = 'index';
  const s = qSurah();
  const hasProgress = s && (quranState.surah > 1 || quranState.ayah > 1);
  host.innerHTML = `
    <div class="quran-container quran-index">
      <div class="quran-index-head">
        <h2 class="quran-index-title">${qT('The Quran', 'القرآن الكريم')}</h2>
        <p class="quran-head-meta">${qT("114 surahs · Hafs 'an 'Asim · Tajweed colours", '١١٤ سورة · رواية حفص عن عاصم · ألوان التجويد')}</p>
      </div>
      ${hasProgress ? `<button type="button" class="quran-continue" id="quran-continue">${icon('book-open', 18)}<span>${qT('Continue', 'متابعة')} — ${esc(s.en)} · ${qT('Ayah', 'الآية')} ${quranState.ayah}</span></button>` : ''}
      <label class="quran-index-search">${icon('search', 18)}<input type="search" id="quran-index-search" placeholder="${qT('Search surahs by name or number…', 'ابحث باسم السورة أو رقمها…')}" aria-label="${qT('Search surahs', 'بحث في السور')}"></label>
      <div class="quran-cards" id="quran-cards" role="list"></div>
    </div>`;
  document.getElementById('quran-continue')?.addEventListener('click', () => openQuranView(quranState.surah, quranState.ayah));
  const input = document.getElementById('quran-index-search');
  input?.addEventListener('input', () => _renderQuranCards(input.value));
  _renderQuranCards('');
}

/* ── View entry ── */
async function openQuranView(surah, ayah) {
  await _loadQuranState();
  const toReading = typeof surah === 'number';
  if (toReading) quranState.surah = Math.min(114, Math.max(1, surah));
  if (typeof ayah === 'number') quranState.ayah = Math.max(1, ayah);
  if (typeof showView === 'function') showView('view-quran');
  const host = document.getElementById('quran-body');
  if (!host) return;
  if (!window.SAHIB_QURAN_SURAH) {
    host.innerHTML = `<div class="quran-loading" role="status">${qT('Loading the Quran text…', 'جارٍ تحميل نص المصحف…')}</div>`;
    try { await _loadQuranData(); }
    catch (e) {
      host.innerHTML = `<div class="quran-empty">${qT('The bundled Quran text could not be loaded.', 'تعذّر تحميل نص المصحف المدمج.')}</div>`;
      return;
    }
  }
  if (!toReading) { _renderQuranIndex(); return; }
  quranPhase = 'reading';
  _renderQuran();
  if (typeof ayah === 'number') _setAyah(ayah, { behavior: 'auto' });
  _saveQuranState();
}

function closeQuranView() {
  if (quranAudio) quranAudio.pause();
  if (quranGuideAudio) quranGuideAudio.pause();
  if (typeof goHome === 'function') goHome();
}

/* Re-render in the new language (labels + direction), preserving scroll. */
window.addEventListener('sahib:languagechange', () => {
  const view = document.getElementById('view-quran');
  if (!view || !view.classList.contains('active') || !quranState || !window.SAHIB_QURAN_SURAH) return;
  const y = window.scrollY;
  if (quranPhase === 'index') _renderQuranIndex(); else _renderQuran();
  window.scrollTo(0, y);
});

/* Keyboard: arrows move ayahs, Space toggles playback — only while the
   Quran view is active and the user is not typing or on a button. */
document.addEventListener('keydown', e => {
  const view = document.getElementById('view-quran');
  if (!view || !view.classList.contains('active') || !quranState) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target;
  if (t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]')) return;
  const rtl = document.documentElement.dir === 'rtl';
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    const forward = rtl ? e.key === 'ArrowLeft' : e.key === 'ArrowRight';
    _stepAyah(forward ? 1 : -1);
  } else if (e.key === ' ' && (!t || !t.closest || !t.closest('button'))) {
    e.preventDefault();
    _togglePlay();
  }
});

window.openQuranView = openQuranView;
window.closeQuranView = closeQuranView;
window.QURAN_RECITERS = QURAN_RECITERS;
