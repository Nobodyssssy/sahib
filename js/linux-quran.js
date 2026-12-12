'use strict';
/* Quran tab on the Linux desktop. Landing: a grid of all 114 surahs with Surahs / Juz / Bookmarks tabs and search.
   Opening a surah shows the reader (quran.com style): a slim toolbar, a header card (Listen, Info, Tajweed
   rules, Bookmark), large centred text that scales with the window, and a fixed audio bar at the bottom
   (progress, reciter, play, previous/next, repeat, speed, volume, download). The Tajweed colour guide opens in
   a dialog from the "Tajweed rules" button.
   Nothing is re-implemented: js/views/quran.js still builds every control and wires every handler by id; this
   file only re-parents those nodes and adds the tabs, juz list, bookmarks, header buttons and dialog.
   Active only when js/linux-shell.js marked the page as the Linux desktop. */
(() => {
  if (!document.documentElement.classList.contains('linux-desktop') || typeof _renderQuran !== 'function') return;
  /* Standard Hafs juz starts (surah, ayah). */
  const JUZ = [[1, 1], [2, 142], [2, 253], [3, 93], [4, 24], [4, 148], [5, 82], [6, 111], [7, 88], [8, 41], [9, 93], [11, 6], [12, 53], [15, 1], [17, 1], [18, 75], [21, 1], [23, 1], [25, 21], [27, 56], [29, 46], [33, 31], [36, 28], [39, 32], [41, 47], [46, 1], [51, 31], [58, 1], [67, 1], [78, 1]];
  const BM = 'sahib-quran-bookmarks';
  let tab = 'surah', query = '';
  const bookmarks = () => { try { return JSON.parse(localStorage.getItem(BM)) || []; } catch { return []; } };
  const saveBookmarks = l => { try { localStorage.setItem(BM, JSON.stringify(l)); } catch {} };
  const hasBm = (s, a) => bookmarks().some(b => b.s === s && b.a === a);
  const ic = (n, s = 16) => typeof icon === 'function' ? icon(n, s) : '';
  const sName = n => window.SAHIB_QURAN_SURAH[n - 1];

  /* ── Landing: surah cards with Surahs | Juz | Bookmarks tabs ── */
  function landingBody() {
    const grid = document.getElementById('quran-cards'), search = document.querySelector('.quran-index .quran-index-search');
    if (!grid) return;
    if (search) search.hidden = tab !== 'surah';
    grid.classList.toggle('lxq-juz', tab === 'juz');
    if (tab === 'surah') _renderQuranCards(query);
    else if (tab === 'juz') {
      grid.innerHTML = JUZ.map(([sn, a], i) => `<button type="button" class="quran-card" onclick="openQuranView(${sn},${a})"><span class="quran-card-num" aria-hidden="true">${i + 1}</span><span class="quran-card-ar" lang="ar" dir="rtl">${['', 'الجزء'][1]} ${i + 1}</span><span class="quran-card-en">${qT('Juz', 'الجزء')} ${i + 1}</span><span class="quran-card-meta">${esc(qIsAr() ? sName(sn).ar : sName(sn).en)} ${sn}:${a}</span></button>`).join('');
    } else {
      const list = bookmarks();
      grid.innerHTML = list.length ? list.map((b, i) => `<div class="quran-card lxq-bmcard"><button type="button" onclick="openQuranView(${b.s},${b.a})"><span class="quran-card-ar" lang="ar" dir="rtl">${esc(sName(b.s).ar)}</span><span class="quran-card-en">${esc(sName(b.s).en)}</span><span class="quran-card-meta">${qT('Ayah', 'آية')} ${b.s}:${b.a}</span></button><button type="button" class="lxq-x" aria-label="${qT('Remove bookmark', 'إزالة العلامة')}" onclick="lxqRemoveBookmark(${i})">×</button></div>`).join('')
        : `<p class="quran-empty">${qT('No bookmarks yet. Use the Bookmark button in the reader.', 'لا علامات بعد. استخدم زر العلامة في القارئ.')}</p>`;
    }
    document.querySelectorAll('.lxq-tabs button').forEach(b => { const on = b.dataset.tab === tab; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
  }
  window.lxqTab = t => { tab = t; landingBody(); };
  window.lxqRemoveBookmark = i => { const l = bookmarks(); l.splice(i, 1); saveBookmarks(l); syncBookmark(); if (tab === 'bookmarks') landingBody(); };
  window.lxqToggleBookmark = () => {
    const l = bookmarks(), sn = quranState.surah, a = quranState.ayah, i = l.findIndex(b => b.s === sn && b.a === a);
    if (i >= 0) l.splice(i, 1); else l.unshift({ s: sn, a });
    saveBookmarks(l.slice(0, 200)); syncBookmark();
  };
  function syncBookmark() {
    const b = document.getElementById('lxq-bookmark'); if (!b || !quranState) return;
    const on = hasBm(quranState.surah, quranState.ayah);
    b.setAttribute('aria-pressed', String(on));
    b.title = on ? qT('Remove the bookmark on this ayah', 'إزالة العلامة عن هذه الآية') : qT('Bookmark this ayah', 'ضع علامة على هذه الآية');
  }

  const origIndex = window._renderQuranIndex;
  window._renderQuranIndex = function () {
    origIndex.apply(this, arguments);
    const head = document.querySelector('.quran-index .quran-index-head'); if (!head || document.querySelector('.lxq-tabs')) return;
    const bar = document.createElement('div');
    bar.className = 'lxq-tabs'; bar.setAttribute('role', 'group');
    bar.innerHTML = `<button type="button" data-tab="surah" onclick="lxqTab('surah')">${qT('Surahs', 'السور')}</button><button type="button" data-tab="juz" onclick="lxqTab('juz')">${qT('Juz', 'الأجزاء')}</button><button type="button" data-tab="bookmarks" onclick="lxqTab('bookmarks')">${qT('Bookmarks', 'العلامات')}</button>`;
    head.after(bar);
    const input = document.getElementById('quran-index-search');
    input?.addEventListener('input', () => { query = input.value; });
    landingBody();
  };

  /* ── Reader ── */
  let ro = null;
  function restructure() {
    const host = document.getElementById('quran-body');
    const wrap = host?.querySelector('.quran-container'); if (!wrap || wrap.classList.contains('lxq')) return;
    const take = sel => wrap.querySelector(sel);
    const controls = take(':scope > .quran-controls'), head = take(':scope > .quran-head'), bism = take(':scope > .quran-bismillah'),
      text = take(':scope > .quran-text'), player = take(':scope > .quran-player'), legend = take(':scope > .quran-legend'),
      foot = take(':scope > .quran-foot-nav'), hint = take(':scope > p.quran-head-meta');
    if (!controls || !text || !player) return;
    const sr = qSurah();

    const root = document.createElement('div');
    root.className = 'quran-container lxq';
    root.style.setProperty('--q-font-size', quranState.fontSize + 'px');
    root.innerHTML = `<div class="lxq-top"></div><div class="lxq-scroll"><div class="lxq-page"></div></div><div class="lxq-bar"></div>
      <div class="lxq-modal" hidden><div class="lxq-dialog" role="dialog" aria-modal="true" aria-label="${qT('Tajweed rules', 'أحكام التجويد')}"><header><h2>${qT('Tajweed rules', 'أحكام التجويد')}</h2><button type="button" class="lxq-close" aria-label="${qT('Close', 'إغلاق')}">×</button></header><div class="lxq-dlg-body"></div></div></div>`;
    root.querySelector('.lxq-top').appendChild(controls);
    const page = root.querySelector('.lxq-page');

    /* Header card with Listen / Info / Tajweed rules / Bookmark. */
    const actions = document.createElement('div');
    actions.className = 'lxq-actions';
    actions.innerHTML = `
      <button type="button" class="lxq-act primary" id="lxq-listen">${ic('play', 16)}<span>${qT('Listen', 'استماع')}</span></button>
      <button type="button" class="lxq-act" id="lxq-info" aria-expanded="false">${ic('info', 16)}<span>${qT('Info', 'معلومات')}</span></button>
      <button type="button" class="lxq-act" id="lxq-rules">${ic('layers', 16)}<span>${qT('Tajweed rules', 'أحكام التجويد')}</span></button>
      <button type="button" class="lxq-act" id="lxq-bookmark">${ic('bookmark-outline', 16)}<span>${qT('Bookmark', 'علامة')}</span></button>`;
    head.classList.add('lxq-card');
    head.appendChild(actions);
    const info = document.createElement('div');
    info.className = 'lxq-infobox'; info.hidden = true;
    info.innerHTML = `<dl><div><dt>${qT('Name', 'الاسم')}</dt><dd>${esc(sr.en)} — ${esc(sr.ar)}</dd></div>${sr.meaning ? `<div><dt>${qT('Meaning', 'المعنى')}</dt><dd>${esc(sr.meaning)}</dd></div>` : ''}<div><dt>${qT('Revelation', 'النزول')}</dt><dd>${qT(sr.rev === 'meccan' ? 'Meccan' : 'Medinan', sr.rev === 'meccan' ? 'مكية' : 'مدنية')}</dd></div><div><dt>${qT('Ayahs', 'الآيات')}</dt><dd>${sr.verses.length}</dd></div><div><dt>${qT('Text', 'النص')}</dt><dd>${qT("Hafs 'an 'Asim, Tajweed colours", 'رواية حفص عن عاصم، بألوان التجويد')}</dd></div></dl>`;
    page.append(head, info);
    if (bism) page.appendChild(bism);
    page.appendChild(text);
    if (foot) page.appendChild(foot);
    if (hint) page.appendChild(hint);

    root.querySelector('.lxq-bar').appendChild(player);
    if (legend) { legend.open = true; root.querySelector('.lxq-dlg-body').appendChild(legend); }
    host.replaceChildren(root);

    const modal = root.querySelector('.lxq-modal');
    const closeModal = () => { modal.hidden = true; document.getElementById('lxq-rules')?.focus(); };
    root.querySelector('#lxq-rules').addEventListener('click', () => { modal.hidden = false; modal.querySelector('.lxq-close').focus(); });
    modal.querySelector('.lxq-close').addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    modal.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); closeModal(); } });
    root.querySelector('#lxq-listen').addEventListener('click', () => document.getElementById('quran-play')?.click());
    root.querySelector('#lxq-info').addEventListener('click', e => { info.hidden = !info.hidden; e.currentTarget.setAttribute('aria-expanded', String(!info.hidden)); });
    root.querySelector('#lxq-bookmark').addEventListener('click', () => lxqToggleBookmark());
    const allBtn = root.querySelector('#quran-all-surahs'); if (allBtn) allBtn.querySelector('span').textContent = qT('All surahs', 'كل السور');

    /* Text size follows the window: --q-scale grows the Arabic with the width of the reading column. */
    ro?.disconnect();
    const sc = root.querySelector('.lxq-scroll');
    ro = new ResizeObserver(() => { const w = sc.clientWidth; root.style.setProperty('--q-scale', Math.min(1.7, Math.max(0.78, w / 860)).toFixed(3)); });
    ro.observe(sc);
    syncBookmark();
    document.querySelector('.quran-ayah.active')?.scrollIntoView({ block: 'center', behavior: 'auto' });
  }

  const origRender = window._renderQuran;
  window._renderQuran = function () { origRender.apply(this, arguments); restructure(); };
  const origSetAyah = window._setAyah;
  window._setAyah = function () { const r = origSetAyah.apply(this, arguments); syncBookmark(); return r; };
})();
