'use strict';
/* Reader mode on the Linux desktop ("ReaderMode-library" reference): a top bar with "Back to Library", the book
   title and page, a progress bar with Previous / Page n / total / Next in the middle, and labelled tools on the
   right (Search, Bookmark, Bookmarks, Contents, Theme, Fullscreen, Reader settings); the settings panel is docked
   on the right as a side panel, and the page area makes room for it. The reader itself (PDF pages, scroll / flip,
   zoom, contents, thumbnails, search, bookmarks, themes) is js/views/reader.js and is untouched: this file moves
   its buttons, labels them and adds the progress and page controls. No "audio reader" (see docs/LINUX-ROADMAP.md).
   Active only when js/linux-shell.js marked the page as the Linux desktop. */
(() => {
  if (!document.documentElement.classList.contains('linux-desktop') || typeof ensureReaderOverlay !== 'function') return;
  const AR = () => window.SAHIB_I18N?.language === 'ar';
  const t = (en, arabic) => AR() ? arabic : en;
  const ic = (n, s = 18) => typeof icon === 'function' ? icon(n, s) : '';

  const LABELS = {
    'reader-search-btn': ['Search', 'بحث'], 'reader-page-bookmark-btn': ['Bookmark', 'علامة'], 'reader-bookmarks-list-btn': ['Bookmarks', 'العلامات'],
    'reader-sidebar-btn': ['Contents', 'الفهرس'], 'reader-darkmode-btn': ['Theme', 'المظهر'], 'reader-fullscreen-btn': ['Fullscreen', 'ملء الشاشة'],
  };
  const ORDER = ['reader-search-btn', 'reader-page-bookmark-btn', 'reader-bookmarks-list-btn', 'reader-sidebar-btn', 'reader-darkmode-btn', 'reader-fullscreen-btn'];

  function labels() {
    const ov = document.getElementById('reader-overlay'); if (!ov) return;
    for (const [id, [en, ar]] of Object.entries(LABELS)) { const b = ov.querySelector('#' + id); if (b) b.dataset.lbl = t(en, ar); }
    const s = ov.querySelector('.reader-topbar-actions [onclick*="toggleReaderSettings"]'); if (s) { s.dataset.lbl = t('Settings', 'الإعدادات'); s.id = 'lxrd-settings-btn'; }
    const back = ov.querySelector('.lxrd-back span'); if (back) back.textContent = t('Back to Library', 'العودة إلى المكتبة');
    const prev = ov.querySelector('#lxrd-prev'); if (prev) prev.textContent = '← ' + t('Previous', 'السابق');
    const next = ov.querySelector('#lxrd-next'); if (next) next.textContent = t('Next', 'التالي') + ' →';
    const pl = ov.querySelector('#lxrd-pagelbl'); if (pl) pl.textContent = t('Page', 'صفحة');
    const head = ov.querySelector('.lxrd-panel-head b'); if (head) head.textContent = t('Reader settings', 'إعدادات القارئ');
    ov.querySelectorAll('.reader-setting-btn[data-mode]').forEach(b => { b.textContent = b.dataset.mode === 'scroll' ? t('Continuous scroll', 'تمرير متواصل') : t('Single page (flip)', 'صفحة واحدة'); });
    const th = ov.querySelector('.lxrd-theme-label'); if (th) th.textContent = t('Theme', 'المظهر');
    ov.querySelectorAll('.lxrd-theme button').forEach(b => { b.textContent = ({ light: t('Light', 'فاتح'), dark: t('Dark', 'داكن'), sepia: t('Sepia', 'سيبيا') })[b.dataset.th]; });
  }

  function decorate() {
    const ov = document.getElementById('reader-overlay'); if (!ov || ov.dataset.lxrd) return;
    const top = ov.querySelector('#reader-topbar'), acts = top.querySelector('.reader-topbar-actions'), title = top.querySelector('#reader-title'), close = top.querySelector(':scope > .reader-icon-btn');
    if (!top || !acts || !title) return;
    ov.dataset.lxrd = '1';
    const back = document.createElement('button'); back.type = 'button'; back.className = 'lxrd-back'; back.innerHTML = `${ic('arrow-left', 18)}<span></span>`; back.onclick = () => closeReader();
    const tb = document.createElement('div'); tb.className = 'lxrd-titleblock'; title.removeAttribute('class'); title.id = 'reader-title'; const sub = document.createElement('small'); sub.id = 'lxrd-sub'; tb.append(title, sub);
    const mid = document.createElement('div'); mid.className = 'lxrd-mid';
    mid.innerHTML = `<div class="lxrd-prog"><div class="lxrd-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i id="lxrd-fill"></i></div><span id="lxrd-pct"></span></div>
      <div class="lxrd-nav"><button type="button" id="lxrd-prev" onclick="readerPrevPage()"></button><label><span id="lxrd-pagelbl"></span><input type="number" id="lxrd-page" min="1" aria-label="Page"><span class="lxrd-of">/ <b id="lxrd-total"></b></span></label><button type="button" id="lxrd-next" onclick="readerNextPage()"></button></div>`;
    ORDER.forEach(id => { const b = acts.querySelector('#' + id); if (b) acts.appendChild(b); });
    const settings = acts.querySelector('[onclick*="toggleReaderSettings"]'); if (settings) acts.appendChild(settings);
    acts.querySelectorAll('.reader-icon-btn').forEach(b => { if (!b.id || !ORDER.includes(b.id) && b !== settings) b.hidden = true; });
    top.replaceChildren(back, tb, mid, acts);
    if (close) { close.hidden = true; top.appendChild(close); }
    const input = mid.querySelector('#lxrd-page');
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { readerJumpToPage(input.value); input.blur(); } e.stopPropagation(); });
    input.addEventListener('change', () => readerJumpToPage(input.value));
    /* Settings: docked header, theme buttons */
    const panel = ov.querySelector('#reader-settings-panel');
    if (panel) {
      panel.insertAdjacentHTML('afterbegin', `<div class="lxrd-panel-head"><b></b><button type="button" onclick="toggleReaderSettings()" aria-label="Close">✕</button></div>
        <div class="reader-setting-group"><span class="reader-setting-label lxrd-theme-label"></span><div class="reader-setting-buttons lxrd-theme">${['light', 'dark', 'sepia'].map(k => `<button type="button" class="reader-setting-btn" data-th="${k}">${k}</button>`).join('')}</div></div>`);
      panel.querySelectorAll('.lxrd-theme button').forEach(b => b.addEventListener('click', () => { _readerTheme = b.dataset.th; updateReaderDarkModeBtn(); refresh(); }));
      new MutationObserver(() => ov.classList.toggle('lxrd-panel-open', panel.classList.contains('open'))).observe(panel, { attributes: true, attributeFilter: ['class'] });
    }
    labels(); refresh();
  }

  function refresh() {
    const ov = document.getElementById('reader-overlay'); if (!ov || !ov.dataset.lxrd) return;
    const total = Math.max(1, _readerTotalPages || 1), cur = Math.min(total, Math.max(1, _readerCurrentPage || 1)), p = Math.round(cur / total * 100);
    const set = (id, fn) => { const e = ov.querySelector(id); if (e) fn(e); };
    set('#lxrd-fill', e => { e.style.width = p + '%'; e.parentElement.setAttribute('aria-valuenow', p); });
    set('#lxrd-pct', e => { e.textContent = `${p}% ${t('read', 'مقروء')}`; });
    set('#lxrd-total', e => { e.textContent = total; });
    set('#lxrd-page', e => { e.max = total; if (document.activeElement !== e) e.value = cur; });
    const book = typeof getBookById === 'function' ? getBookById(_readerBookId) : null;
    if (book) {
      set('#reader-title', e => { e.textContent = AR() ? (book.titleAr || book.titleEn) : (book.titleEn || book.titleAr); });
      set('#lxrd-sub', e => { const a = AR() ? (book.author || '') : (book.authorEn || book.author || ''); e.textContent = [a, `${t('Page', 'صفحة')} ${cur} ${t('of', 'من')} ${total}`].filter(Boolean).join(' · '); });
    }
    set('#lxrd-prev', e => { e.disabled = cur <= 1; }); set('#lxrd-next', e => { e.disabled = cur >= total; });
    const n = (typeof getBookBookmarks === 'function' ? getBookBookmarks(_readerBookId) : []).length;
    set('#reader-bookmarks-list-btn', e => { e.dataset.badge = n ? String(n) : ''; });
    ov.querySelectorAll('.lxrd-theme button').forEach(b => { const on = b.dataset.th === _readerTheme; b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on)); });
  }

  const origEnsure = window.ensureReaderOverlay;
  window.ensureReaderOverlay = function () { const r = origEnsure.apply(this, arguments); decorate(); return r; };
  for (const name of ['renderReaderUI', 'updateReaderProgressUI', 'updateReaderBookmarkBtn']) {
    const orig = window[name]; if (typeof orig !== 'function') continue;
    window[name] = function () { const r = orig.apply(this, arguments); refresh(); return r; };
  }
  window.addEventListener('sahib:languagechange', () => { labels(); refresh(); });
  decorate();
})();
