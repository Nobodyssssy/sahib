'use strict';
/* Library on the Linux desktop ("Library" reference): categories (left), the book catalog with search, sort and a
   cards / list switch (centre), and an inspector for the selected book (right). It replaces only the page that
   renderDesktopLibrary() draws; every action still calls the app's own functions (readBook, onDownloadBook,
   importCatalogPdf, resetBookProgress, onLocalFileChosen, openBookDetail, OFFLINE_UI...). No "audio reader" (read-aloud) is
   shown (see docs/LINUX-ROADMAP.md). Active only when js/linux-shell.js marked the page as the Linux desktop. */
(() => {
  if (!document.documentElement.classList.contains('linux-desktop') || typeof renderDesktopLibrary !== 'function') return;
  const AR = () => window.SAHIB_I18N?.language === 'ar';
  const t = (en, arabic) => AR() ? arabic : en;
  const ic = (n, s = 14) => typeof icon === 'function' ? icon(n, s) : '';
  let sel = null, catQuery = '', dlOnly = false, cached = new Set(), root = null;

  const title = b => AR() ? (b.titleAr || b.titleEn) : (b.titleEn || b.titleAr);
  const author = b => AR() ? (b.author || '') : (b.authorEn || b.author || '');
  const catOf = b => b.isLocal ? { id: 'local', en: 'Personal imports', ar: 'الملفات الشخصية', color: '#7aa2f7' } : (getCategoryById(b.category) || { en: '', ar: '', color: '#888' });
  const pct = id => { const p = getBookProgress(id); return p && p.totalPages ? Math.round(p.page / p.totalPages * 100) : null; };

  function list() {
    let books = _booksQuery.trim() ? searchBooks(_booksQuery) : allBooks();
    if (_booksCategory === '__beginner') books = getBeginnerBooks();
    else if (_booksCategory) books = books.filter(b => _booksCategory === 'local' ? b.isLocal : b.category === _booksCategory);
    if (dlOnly) books = books.filter(b => b.isLocal || cached.has(b.id));
    return books.slice().sort((a, b) => {
      if (_booksCategory === '__beginner' && _librarySort === 'title') return (a.readingOrder || 0) - (b.readingOrder || 0);
      if (_librarySort === 'recent') return (getBookProgress(b.id)?.lastRead || 0) - (getBookProgress(a.id)?.lastRead || 0);
      if (_librarySort === 'author') return author(a).localeCompare(author(b), AR() ? 'ar' : 'en');
      return title(a).localeCompare(title(b), AR() ? 'ar' : 'en');
    });
  }

  /* ── Left: categories ── */
  function catsHTML() {
    const all = allBooks();
    const rows = [['', t('All books', 'كل الكتب'), all.length], ['__beginner', t('Beginner path', 'مسار المبتدئ'), getBeginnerBooks().length], ['local', t('Personal imports', 'الملفات الشخصية'), all.filter(b => b.isLocal).length],
      ...BOOK_CATEGORIES.map(c => [c.id, AR() ? c.ar : c.en, all.filter(b => b.category === c.id).length])];
    const q = catQuery.trim().toLowerCase();
    return rows.filter(r => !q || r[1].toLowerCase().includes(q)).map(([id, name, n]) => `<button type="button" class="lxl-cat ${(_booksCategory || '') === id ? 'on' : ''}" aria-pressed="${(_booksCategory || '') === id}" onclick="lxlCat('${id}')"><span>${esc(name)}</span><em>${n}</em></button>`).join('') || `<p class="lx-muted lxl-pad">${t('No category matches.', 'لا فئة مطابقة.')}</p>`;
  }

  /* ── Centre: cards or list ── */
  function cardHTML(b) {
    const c = catOf(b), p = pct(b.id), isCached = b.isLocal || cached.has(b.id);
    const status = p == null ? (isCached ? t('Offline', 'محفوظ') : t('Not started', 'لم يبدأ')) : p >= 100 ? '✓ ' + t('Finished', 'منتهٍ') : `${t('Progress', 'التقدم')} ${p}%`;
    return `<div class="book-card lxl-card${sel === b.id ? ' sel' : ''}" data-id="${esc(b.id)}" tabindex="0" role="button" onclick="lxlSelect('${esc(b.id)}')" ondblclick="readBook('${esc(b.id)}')" onkeydown="if(event.key==='Enter'){event.preventDefault();readBook('${esc(b.id)}')}else if(event.key===' '){event.preventDefault();lxlSelect('${esc(b.id)}')}">
      <div class="book-cover" id="cover-${esc(b.id)}"><div class="book-cover-placeholder">${ic('book-open', 28)}</div></div>
      <div class="lxl-card-body"><b class="lxl-title">${esc(title(b))}</b><span class="lxl-author">${esc(author(b))}</span>
        <span class="lxl-meta"><i style="background:${c.color}"></i>${esc(AR() ? c.ar : c.en)}</span>
        <div class="lxl-card-btns"><button type="button" class="lx-btn" id="lxl-act-${esc(b.id)}" onclick="event.stopPropagation();lxlAct('${esc(b.id)}')">${t('Read', 'اقرأ')}</button><span class="lxl-status${p != null ? ' has' : ''}">${status}</span></div>
        ${p != null ? `<div class="lx-meter"><i style="width:${Math.min(100, p)}%"></i></div>` : ''}</div></div>`;
  }
  function rowsHTML(books) {
    return `<table class="library-table lxl-table"><thead><tr><th>${t('Title', 'العنوان')}</th><th>${t('Author', 'المؤلف')}</th><th>${t('Category', 'الفئة')}</th><th>${t('Progress', 'التقدم')}</th></tr></thead><tbody>${books.map(b => { const p = getBookProgress(b.id), c = catOf(b);
      return `<tr class="${sel === b.id ? 'sel' : ''}" data-id="${esc(b.id)}" onclick="lxlSelect('${esc(b.id)}')" ondblclick="readBook('${esc(b.id)}')"><td><b>${esc(title(b))}</b></td><td>${esc(author(b))}</td><td>${esc(AR() ? c.ar : c.en)}</td><td>${p ? `${p.page} / ${p.totalPages || '—'}` : '—'}</td></tr>`; }).join('')}</tbody></table>`;
  }
  function results() {
    const books = list(), box = root.querySelector('#lxl-results'); if (!box) return;
    if (!books.some(b => b.id === sel)) sel = books[0]?.id || null;
    const name = _booksCategory === '' || _booksCategory == null ? t('All books', 'كل الكتب') : _booksCategory === '__beginner' ? t('Beginner path', 'مسار المبتدئ') : _booksCategory === 'local' ? t('Personal imports', 'الملفات الشخصية') : (() => { const c = getCategoryById(_booksCategory); return AR() ? c.ar : c.en; })();
    root.querySelector('#lxl-count').textContent = `${name} (${books.length} ${t('books', 'كتاب')})`;
    box.innerHTML = !books.length ? `<p class="lx-muted lxl-pad">${t('No books match.', 'لا كتب مطابقة.')}</p>` : _libraryView === 'folders' ? rowsHTML(books) : `<div class="books-grid lxl-grid">${books.map(cardHTML).join('')}</div>`;
    if (_libraryView !== 'folders') { generateCoversForGrid(); books.forEach(b => cardAction(b.id)); }
    inspector();
  }
  async function cardAction(id) {
    const btn = document.getElementById('lxl-act-' + id); if (!btn) return;
    const a = await getBookAvailability(id).catch(() => ({ readable: false, canDownload: false }));
    if (!btn.isConnected) return;
    btn.innerHTML = a.readable ? `${ic('book-open', 13)} ${t('Read', 'اقرأ')}` : a.canDownload ? `${ic('download', 13)} ${t('Download', 'تحميل')}` : `${ic('upload', 13)} ${t('Import PDF', 'استيراد')}`;
    btn.dataset.kind = a.readable ? 'read' : a.canDownload ? 'download' : 'import';
  }
  window.lxlAct = async id => {
    const kind = document.getElementById('lxl-act-' + id)?.dataset.kind;
    if (kind === 'download') { await onDownloadBookCard(id); cached = new Set(await listCachedBookIds().catch(() => [])); cardAction(id); inspector(); }
    else if (kind === 'import') importCatalogPdf(id);
    else readBook(id);
  };

  /* ── Right: inspector ── */
  function inspector() {
    const box = root?.querySelector('#lxl-insp'); if (!box) return;
    const b = sel && getBookById(sel);
    if (!b) { box.innerHTML = `<div class="lx-list-head"><h2>${t('Book', 'الكتاب')}</h2></div><p class="lx-muted lxl-pad">${t('Select a book to see its details.', 'اختر كتابًا لعرض تفاصيله.')}</p>`; return; }
    _booksDetailId = b.id;
    const p = getBookProgress(b.id), c = catOf(b), done = p && p.totalPages && p.page >= p.totalPages, n = pct(b.id);
    const desc = AR() ? (b.descriptionAr || '') : (b.descriptionEn || b.descriptionAr || '');
    const when = p?.lastRead ? new Date(p.lastRead).toLocaleDateString(AR() ? 'ar' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
    box.innerHTML = `<div class="lx-list-head"><h2>${t('Book inspector', 'تفاصيل الكتاب')}</h2></div>
      <div class="lxl-insp-cover"><div class="book-detail-cover" id="detail-cover-${esc(b.id)}"><div class="book-cover-placeholder">${ic('book-open', 30)}</div></div></div>
      <div class="lxl-insp-title"><b>${esc(title(b))}</b><span>${esc(author(b))}</span><em><i style="background:${c.color}"></i>${esc(AR() ? c.ar : c.en)}</em></div>
      <h3 class="lxl-h3">${t('Details', 'التفاصيل')}</h3>
      <dl class="lx-insp-dl">
        <dt>${t('Reading progress', 'التقدم')}</dt><dd>${n == null ? t('Not started', 'لم يبدأ') : done ? t('Finished', 'منتهٍ') : n + '%'}</dd>
        ${p ? `<dt>${t('Page', 'الصفحة')}</dt><dd>${p.page}${p.totalPages ? ' / ' + p.totalPages : ''}</dd>` : ''}
        ${when ? `<dt>${t('Last read', 'آخر قراءة')}</dt><dd>${esc(when)}</dd>` : ''}
        <dt>${t('Source', 'المصدر')}</dt><dd>${b.isLocal ? t('Personal PDF', 'ملف شخصي') : b.source === 'included' ? t('Included', 'مضمّن') : cached.has(b.id) ? t('Offline copy', 'نسخة محفوظة') : b.downloadAllowed ? t('Catalog', 'الفهرس') : t('Metadata only', 'بيانات فقط')}</dd>
        ${b.isLocal && b.size ? `<dt>${t('Size', 'الحجم')}</dt><dd>${(b.size / 1048576).toFixed(1)} MB</dd>` : ''}
      </dl>
      ${n != null ? `<div class="lx-meter lxl-insp-meter"><i style="width:${Math.min(100, n)}%"></i></div>` : ''}
      ${desc ? `<h3 class="lxl-h3">${t('About', 'نبذة')}</h3><p class="lxl-desc ${AR() ? 'ar' : ''}">${esc(desc)}</p>` : ''}
      <div class="lxl-insp-actions">
        ${b.isLocal ? `<button type="button" class="lx-btn lx-pri" onclick="readBook('${esc(b.id)}')">${ic('book-open', 14)} ${p && p.page > 1 ? t('Resume reading', 'متابعة القراءة') : t('Start reading', 'ابدأ القراءة')}</button>
          <button type="button" class="lx-btn" onclick="openEditLocalBook('${esc(b.id)}')">${ic('edit', 14)} ${t('Edit details', 'تحرير')}</button>
          <button type="button" class="lx-btn" onclick="closeLocalBookDetail('${esc(b.id)}')">${ic('trash-2', 14)} ${t('Delete book', 'حذف الكتاب')}</button>`
        : `<div id="book-detail-actions-${esc(b.id)}" class="lxl-catalog-actions"></div>`}
        ${p && p.page > 1 ? `<button type="button" class="lx-btn" onclick="resetBookProgress('${esc(b.id)}').then(()=>lxlRefresh())">${ic('rotate-ccw', 14)} ${t('Reset progress', 'إعادة التقدم')}</button>` : ''}
        ${b.isLocal ? '' : `<button type="button" class="lx-btn" onclick="openBookDetail('${esc(b.id)}')">${t('Full details', 'التفاصيل الكاملة')}</button>`}
        ${b.officialUrl ? `<a class="lx-link" href="${esc(b.officialUrl)}" target="_blank" rel="noopener noreferrer">${t('Official source', 'المصدر الرسمي')}</a>` : ''}
      </div>`;
    const cover = document.getElementById('detail-cover-' + b.id);
    if (cover) (b.isLocal ? attachLocalBookCover : attachBookCover)(b.id, cover);
    if (!b.isLocal) updateDownloadButton(b.id);
  }

  window.lxlSelect = id => {
    sel = id;
    root.querySelectorAll('.lxl-card.sel, .lxl-table tr.sel').forEach(e => e.classList.remove('sel'));
    root.querySelectorAll(`[data-id="${CSS.escape(id)}"]`).forEach(e => e.classList.add('sel'));
    inspector();
  };
  window.lxlCat = id => { _booksCategory = id || null; if (id === '') _booksCategory = null; root.querySelector('#lxl-cats').innerHTML = catsHTML(); results(); };
  window.lxlRefresh = () => { results(); };
  window.lxlSort = v => { _librarySort = v; root.querySelectorAll('.lxl-sort button').forEach(b => { const on = b.dataset.s === v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }); results(); };
  window.lxlDl = () => { dlOnly = !dlOnly; const b = root.querySelector('#lxl-dl'); b.classList.toggle('on', dlOnly); b.setAttribute('aria-pressed', String(dlOnly)); results(); };
  window.lxlView = v => { setLibraryView(v); };
  let st = 0;
  window.lxlSearch = v => { clearTimeout(st); st = setTimeout(() => { _booksQuery = v; results(); }, 150); };
  window.lxlCatFilter = v => { catQuery = v; root.querySelector('#lxl-cats').innerHTML = catsHTML(); };

  window.renderDesktopLibrary = async function (host) {
    if (!_libraryView) { const saved = await store.getMeta('libraryDesktopView'); _libraryView = saved || 'grid'; }
    _booksLang = AR() ? 'ar' : 'en';
    try { cached = new Set(await listCachedBookIds()); } catch { cached = new Set(); }
    let storage = '';
    try { const e = await navigator.storage.estimate(); storage = (e.usage / 1073741824).toFixed(2) + ' GB'; } catch {}
    host.innerHTML = `<div class="lxl" dir="${AR() ? 'rtl' : 'ltr'}" ${'data-view="' + _libraryView + '"'}>
      <header class="lxl-head"><h1>${t('Library', 'المكتبة')}</h1><span class="lx-muted">${t('Books and classical Islamic texts', 'كتب ونصوص إسلامية')}</span></header>
      <div class="lxl-grid3">
        <aside class="lx-panel lxl-left" aria-label="${t('Categories', 'الفئات')}">
          <div class="lx-list-head"><h2>${t('Categories', 'الفئات')}</h2></div>
          <div class="lx-ws-search"><input type="search" class="fi" placeholder="${t('Filter categories…', 'صفِّ الفئات…')}" aria-label="${t('Filter categories', 'تصفية الفئات')}" oninput="lxlCatFilter(this.value)"></div>
          <div class="lxl-cats" id="lxl-cats"></div>
          <div class="lxl-left-foot">
            <label class="lx-btn">${ic('plus', 14)} ${t('Import local PDF', 'استيراد PDF')}<input type="file" accept="application/pdf,.pdf" hidden onchange="onLocalFileChosen(event)"></label>
            <button type="button" class="lx-btn" onclick="window.OFFLINE_UI.open()">${ic('download', 14)} ${t('Downloads and storage', 'التنزيلات والتخزين')}</button>
            ${storage ? `<span class="lx-muted lxl-storage">${t('Storage', 'التخزين')}: ${storage}</span>` : ''}
          </div>
        </aside>
        <section class="lx-panel lxl-center" aria-label="${t('Book catalog', 'فهرس الكتب')}">
          <div class="lx-list-head"><h2 id="lxl-count"></h2>
            <div class="lxl-viewsw" role="group" aria-label="${t('View', 'العرض')}"><button type="button" aria-pressed="${_libraryView !== 'folders'}" onclick="lxlView('grid')" title="${t('Cards', 'البطاقات')}">${ic('grid', 15)}</button><button type="button" aria-pressed="${_libraryView === 'folders'}" onclick="lxlView('folders')" title="${t('List', 'قائمة')}">${ic('list', 15)}</button></div></div>
          <div class="lxl-bar">
            <div class="lxl-sort" role="group" aria-label="${t('Sort', 'الترتيب')}">${[['recent', t('Recent', 'الأحدث')], ['title', t('Title A–Z', 'العنوان')], ['author', t('Author', 'المؤلف')]].map(([k, l]) => `<button type="button" data-s="${k}" class="lx-chip ${_librarySort === k ? 'on' : ''}" aria-pressed="${_librarySort === k}" onclick="lxlSort('${k}')">${l}</button>`).join('')}<button type="button" id="lxl-dl" class="lx-chip ${dlOnly ? 'on' : ''}" aria-pressed="${dlOnly}" onclick="lxlDl()">${t('Downloaded only', 'المحفوظ فقط')}</button></div>
            <input type="search" id="books-search" class="fi lxl-search" value="${esc(_booksQuery)}" placeholder="${t('Search titles and authors…', 'ابحث في العناوين والمؤلفين…')}" oninput="lxlSearch(this.value)">
          </div>
          <div class="lxl-results" id="lxl-results"></div>
        </section>
        <aside class="lx-panel lxl-right" id="lxl-insp" aria-label="${t('Book inspector', 'تفاصيل الكتاب')}"></aside>
      </div></div>`;
    root = host.querySelector('.lxl');
    root.querySelector('#lxl-cats').innerHTML = catsHTML();
    results();
  };
})();
