'use strict';
/* Adkar on the Linux desktop: master-detail workspace (categories on the left, the selected category's adhkar
   as a reading list on the right) per the "Adkar" reference. Replaces the category grid page and the
   separate list page; the full-screen session (js/views/session.js) is still the counting mode.
   Active only when js/linux-shell.js marked the page as the Linux desktop. */
(() => {
  if (!document.documentElement.classList.contains('linux-desktop') || typeof renderCatsGrid !== 'function') return;
  const AR = () => typeof _adkAr === 'function' && _adkAr();
  const t = (en, arabic) => AR() ? arabic : en;
  const PREF = 'sahib-adkar-view';
  const prefs = Object.assign({ translit: true, source: true, time: false }, (() => { try { return JSON.parse(localStorage.getItem(PREF)) || {}; } catch (e) { return {}; } })());
  let sel = null, query = '';

  const stats = c => (typeof _adkStats === 'function' ? _adkStats(c) : { items: [], total: 0, done: 0 });
  const ordered = () => cats.slice().sort((a, b) => _catOrderIndex(a.key) - _catOrderIndex(b.key));
  const norm = s => (typeof normalizeEn === 'function' ? normalizeEn(s) : String(s).toLowerCase());
  function defaultSel(){
    const info = typeof _adkFeaturedInfo === 'function' ? _adkFeaturedInfo() : null;
    const f = info && cats.find(c => c.key === info.meta.key && stats(c).total > 0);
    return (f || ordered().find(c => stats(c).total > 0) || cats[0] || {}).key;
  }
  const statusOf = r => r.total === 0 ? t('Empty', 'فارغ') : r.done >= r.total ? t('Completed', 'مكتمل') : r.done > 0 ? t(`${r.total - r.done} left`, `بقي ${r.total - r.done}`) : t('Not started', 'لم يبدأ');

  function railHTML(){
    const rows = ordered().map(c => Object.assign({ c, group: _adkGroupOf(c.key) }, stats(c)));
    const q = norm(query.trim());
    const shown = q ? rows.filter(r => norm(r.c.en + ' ' + r.c.ar).includes(q) || (r.c.ar || '').includes(query.trim())) : rows;
    const groups = ADK_GROUPS.map(g => ({ id: g[0], ar: g[1], en: g[2] }));
    if (rows.some(r => r.group === 'mine')) groups.push({ id: ADK_MINE[0], ar: ADK_MINE[1], en: ADK_MINE[2] });
    const body = groups.map(g => {
      const mine = shown.filter(r => r.group === g.id);
      if (!mine.length) return '';
      return `<div class="lxa-group">${esc(AR() ? g.ar : g.en)}</div>` + mine.map(r => `<button type="button" class="lxa-cat ${r.c.key === sel ? 'on' : ''} ${r.done >= r.total && r.total ? 'done' : ''}" style="--cc:${r.c.color}" aria-current="${r.c.key === sel}" onclick="lxaSelect('${r.c.key}')">
        <i class="lxa-dot"></i><span class="lxa-cat-names"><b lang="ar" data-no-i18n>${esc(r.c.ar)}</b><span lang="en" dir="ltr">${esc(r.c.en)}</span></span>
        <span class="lxa-cat-st"><bdi class="lxa-n">${r.done}/${r.total}</bdi><span>${statusOf(r)}</span></span></button>`).join('');
    }).join('') || `<div class="lx-empty">${t('No categories match.', 'لا توجد أقسام.')}</div>`;
    return `<aside class="lx-panel lxa-rail" aria-label="${t('Categories', 'الأقسام')}">
      <div class="lx-list-head"><h2>${t('Categories', 'الأقسام')}</h2><span class="lx-muted">${cats.length}</span></div>
      <div class="lx-ws-search"><input type="search" id="lxa-filter" class="fi" placeholder="${t('Filter collections…', 'صفِّ المجموعات…')}" value="${esc(query)}" oninput="lxaFilter(this.value)"></div>
      <div class="lxa-list">${body}</div>
      <div class="lxa-rail-foot"><button type="button" class="lx-link" onclick="openForm()">+ ${t('Add dhikr', 'إضافة ذكر')}</button><button type="button" class="lx-link" onclick="openCatMgr()">${t('Manage', 'إدارة')}</button></div>
    </aside>`;
  }

  function itemHTML(d, c){
    const cur = counters[ctrKey(d, c.key)] || 0, done = cur >= d.repeat, fav = favs.includes(d.id);
    const pct = Math.min(100, Math.round(cur / d.repeat * 100));
    return `<article class="lxa-item ${done ? 'done' : ''}" style="--cc:${c.color}">
      <div class="lxa-item-main" onclick="openDetail(${d.id})">
        ${d.situation ? `<div class="lxa-sit">${d.situation}</div>` : ''}
        <div class="lxa-ar" lang="ar" dir="rtl">${d.arabic}</div>
        ${prefs.translit && d.transliteration ? `<div class="lxa-tr" dir="ltr">${esc(d.transliteration)}</div>` : ''}
        ${prefs.source && (d.hadith || d.virtue) ? `<div class="lxa-src" dir="ltr">${d.hadith ? `<span>${d.hadith}</span>` : ''}${d.virtue ? `<span>${d.virtue}</span>` : ''}</div>` : ''}
      </div>
      <div class="lxa-item-side" onclick="event.stopPropagation()">
        <span class="lxa-rep ${done ? 'done' : ''}" title="${t('Repetitions today', 'التكرار اليوم')}"><bdi>${cur} / ${d.repeat}</bdi></span>
        <div class="lx-meter"><i style="width:${pct}%"></i></div>
        <span class="lxa-item-btns">
          <button type="button" class="adkar-btn fav ${fav ? 'on' : ''}" onclick="toggleFav(${d.id});lxaRender()" title="${t('Favourite', 'المفضلة')}" aria-label="${t('Favourite', 'المفضلة')}">${icon(fav ? 'favorite-filled' : 'favorite-empty', 14)}</button>
          <button type="button" class="adkar-btn edit" onclick="openForm(${d.id})" title="${t('Edit', 'تعديل')}" aria-label="${t('Edit', 'تعديل')}">${icon('pencil', 14)}</button>
        </span>
      </div>
    </article>`;
  }

  function detailHTML(){
    const c = cats.find(x => x.key === sel);
    if (!c) return `<section class="lx-panel lxa-main"><div class="lx-empty">${t('Pick a category.', 'اختر قسمًا.')}</div></section>`;
    const r = stats(c), items = r.items.slice().sort((a, b) => (a.repeat || 1) - (b.repeat || 1) || (a.id || 0) - (b.id || 0));
    const complete = r.total && r.done >= r.total;
    const sw = (key, label) => `<button type="button" class="lxa-sw ${prefs[key] ? 'on' : ''}" role="switch" aria-checked="${!!prefs[key]}" onclick="lxaPref('${key}')">${label} <i>${prefs[key] ? t('On', 'تشغيل') : t('Off', 'إيقاف')}</i></button>`;
    const today = ordered().map(x => Object.assign({ x }, stats(x))).filter(y => y.done > 0).slice(0, 4);
    return `<section class="lx-panel lxa-main" aria-label="${esc(c.en)}">
      <div class="lxa-head">
        <div><h2 class="lxa-title"><span lang="ar" data-no-i18n>${esc(c.ar)}</span> <span class="lxa-title-en" dir="ltr">• ${esc(c.en)}</span></h2>
          <div class="lx-muted">${r.total} ${t('adhkar', 'ذكرًا')} · ${r.done}/${r.total} ${t('complete today', 'مكتمل اليوم')}</div></div>
        <button type="button" class="lx-btn lx-pri" onclick="startSessionFromCategory('${c.key}', event)" ${r.total ? '' : 'disabled'}>${icon('play', 13)} ${complete ? t('Read again', 'اقرأ مرة أخرى') : t('Start session', 'ابدأ الجلسة')}</button>
      </div>
      <div class="lxa-opts">${sw('translit', t('Transliteration', 'النطق'))}${sw('source', t('Source and virtue', 'المصدر والفضل'))}<span class="lx-fill"></span><span class="lx-muted lxa-hint">${t('Click an entry for details', 'انقر على الذكر للتفاصيل')}</span></div>
      <div class="lxa-items">${items.length ? items.map(d => itemHTML(d, c)).join('') : `<div class="lx-empty">${t('No adhkar here yet.', 'لا توجد أذكار بعد.')} <button type="button" class="lx-link" onclick="openForm()">${t('Add one', 'أضف ذكرًا')}</button></div>`}</div>
      <div class="lxa-foot"><span class="lx-muted">${t("Today's progress", 'تقدّم اليوم')}</span>${today.length ? today.map(y => `<span>${esc(AR() ? y.x.ar : y.x.en)} <b>${y.done}/${y.total}</b></span>`).join('') : `<span class="lx-muted">${t('Nothing started yet', 'لم تبدأ شيئًا بعد')}</span>`}</div>
    </section>`;
  }

  function render(){
    const host = document.getElementById('cats-grid');
    if (!host) return;
    if (!sel || !cats.some(c => c.key === sel)) sel = defaultSel();
    const prev = host.querySelector('.lxa-items'), top = prev ? prev.scrollTop : 0;
    const listTop = host.querySelector('.lxa-list')?.scrollTop || 0;
    host.innerHTML = `<div class="lxa">${railHTML()}${detailHTML()}</div>`;
    const it = host.querySelector('.lxa-items'); if (it) it.scrollTop = top;
    const li = host.querySelector('.lxa-list'); if (li) li.scrollTop = listTop;
  }

  window.renderCatsGrid = render;
  window.lxaRender = render;
  window.lxaSelect = key => { sel = key; currentCat = key; const el = document.getElementById('adkar-view-title'); if (el) el.textContent = getCat(key).ar; render(); const it = document.querySelector('.lxa-items'); if (it) it.scrollTop = 0; };
  window.lxaPref = key => { prefs[key] = !prefs[key]; try { localStorage.setItem(PREF, JSON.stringify(prefs)); } catch (e) {} render(); };
  let timer;
  window.lxaFilter = v => { clearTimeout(timer); query = v; timer = setTimeout(() => { render(); const i = document.getElementById('lxa-filter'); if (i) { i.focus(); i.setSelectionRange(v.length, v.length); } }, 120); };
  /* Any "open this category" request (home, search, tray) selects it in the workspace instead of a separate list page. */
  window.openCat = key => { sel = key; currentCat = key; const el = document.getElementById('adkar-view-title'); if (el && getCat(key)) el.textContent = getCat(key).ar; showView('view-cats'); render(); };
  /* Keep the list in step when a counter changes elsewhere (session close, reset). */
  window.addEventListener('sahib:languagechange', render);
  /* ── Session: reading card + control bar (Previous | Count | Next | Reset) + stats ── */
  const RESET_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 16c1.671 0 3-1.331 3-3s-1.329-3-3-3s-3 1.331-3 3s1.329 3 3 3"/><path fill="currentColor" d="M20.817 11.186a8.9 8.9 0 0 0-1.355-3.219a9 9 0 0 0-2.43-2.43a9 9 0 0 0-3.219-1.355a9 9 0 0 0-1.838-.18V2L8 5l3.975 3V6.002c.484-.002.968.044 1.435.14a7 7 0 0 1 2.502 1.053a7 7 0 0 1 1.892 1.892A6.97 6.97 0 0 1 19 13a7 7 0 0 1-.55 2.725a7 7 0 0 1-.644 1.188a7 7 0 0 1-.858 1.039a7.03 7.03 0 0 1-3.536 1.907a7.1 7.1 0 0 1-2.822 0a7 7 0 0 1-2.503-1.054a7 7 0 0 1-1.89-1.89A7 7 0 0 1 5 13H3a9 9 0 0 0 1.539 5.034a9.1 9.1 0 0 0 2.428 2.428A8.95 8.95 0 0 0 12 22a9 9 0 0 0 1.814-.183a9 9 0 0 0 3.218-1.355a9 9 0 0 0 1.331-1.099a9 9 0 0 0 1.1-1.332A8.95 8.95 0 0 0 21 13a9 9 0 0 0-.183-1.814"/></svg>';
  let sessStartedAt = Date.now(), sessTimer = 0, resetArmed = 0;
  const fmtTime = ms => { const s = Math.floor(ms / 1000); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const catStats = () => { const c = getCat(currentCat); return c ? stats(c) : { done: 0, total: 0 }; };
  function refreshStats(){
    const today = document.getElementById('lxs-today'); if (today) { const r = catStats(); today.textContent = `${r.done} / ${r.total}`; }
  }
  const origStart = window.startSession;
  window.startSession = async function () {
    const r = await origStart.apply(this, arguments);
    sessStartedAt = Date.now();
    clearInterval(sessTimer);
    sessTimer = setInterval(() => {
      const open = document.getElementById('session-overlay')?.classList.contains('open');
      if (!open) { clearInterval(sessTimer); return; }
      const el = document.getElementById('lxs-time'); if (el) el.textContent = fmtTime(Date.now() - sessStartedAt);
    }, 1000);
    return r;
  };
  const origTap = window.sessionTap;
  window.sessionTap = async function () { const r = await origTap.apply(this, arguments); refreshStats(); return r; };
  /* Reset sits far from the counting buttons and asks for a second click, so it cannot be hit by mistake. */
  window.lxsReset = () => {
    const d = sessItems[sessIdx], b = document.getElementById('lxs-reset'); if (!d) return;
    if (Date.now() - resetArmed > 2500) {
      resetArmed = Date.now();
      if (b) { b.classList.add('armed'); b.querySelector('span').textContent = t('Click again to reset', 'اضغط مرة أخرى للإعادة'); setTimeout(() => { if (b.isConnected) { b.classList.remove('armed'); b.querySelector('span').textContent = t('Reset this dhikr', 'إعادة هذا الذكر'); } }, 2500); }
      return;
    }
    resetArmed = 0; counters[ctrKey(d)] = 0; persistCounters(); renderSessionStep(); refreshStats();
  };
  window.lxsPref = key => { prefs[key] = !prefs[key]; try { localStorage.setItem(PREF, JSON.stringify(prefs)); } catch (e) {} renderSessionStep(); };
  /* Always fit the dhikr: first hide the extras (stats, actions, source...), then shrink the text. */
  function fitSession(){
    const root = document.querySelector('.lxs'), scroll = root?.querySelector('.lxs-scroll'), ar = document.getElementById('sess-arabic');
    if (!root || !scroll || !ar || root.offsetParent === null) return;
    const fits = () => scroll.scrollHeight <= scroll.clientHeight + 1;
    for (let level = 0; level <= 3; level++) {
      root.dataset.compact = level;
      const floor = level < 3 ? 26 : 14;
      for (let size = 40; size >= floor; size -= 2) {
        ar.style.setProperty('font-size', size + 'px', 'important');
        if (fits()) return;
      }
    }
  }
  let fitTimer = 0;
  window.addEventListener('resize', () => { clearTimeout(fitTimer); fitTimer = setTimeout(fitSession, 60); });
  if (document.fonts?.ready) document.fonts.ready.then(() => requestAnimationFrame(fitSession));
  window.lxsJump = i => { if (i < 0 || i >= sessItems.length) return; sessIdx = i; renderSessionStep(); };
  window.lxsVirtue = () => { const v = document.getElementById('lxs-virtue'), b = document.getElementById('lxs-virtue-btn'); if (!v) return; v.hidden = !v.hidden; b.setAttribute('aria-expanded', String(!v.hidden)); };
  window.lxsCopy = async () => {
    const d = sessItems[sessIdx]; if (!d) return;
    const plain = h => String(h || '').replace(/<[^>]+>/g, '').trim();
    const text = [plain(d.arabic), d.transliteration, plain(d.hadith)].filter(Boolean).join('\n\n');
    try { await navigator.clipboard.writeText(text); toast(t('Copied', 'تم النسخ')); } catch (e) { toast(t('Could not copy', 'تعذّر النسخ'), 'alert'); }
  };
  window.renderSessionStep = function () {
    if (sessIdx >= sessItems.length) { renderSessionDone(); return; }
    const d = sessItems[sessIdx], k = ctrKey(d);
    if (!counters[k]) counters[k] = 0;
    sessTapCount = counters[k];
    const rep = d.repeat || 1, left = Math.max(0, rep - sessTapCount), done = sessTapCount >= rep;
    const pct = Math.min(100, Math.round(sessTapCount / rep * 100));
    const overall = Math.round(sessIdx / sessItems.length * 100);
    const last = sessIdx >= sessItems.length - 1;
    $('sess-prog-text').textContent = `${sessIdx + 1} / ${sessItems.length}`;
    const has = !!d.transliteration;
    const rel = d.reliability ? `<span class="badge badge-${d.reliability}">${icon(REL_ICON[d.reliability], 12)} ${REL_LABEL[d.reliability]}</span>` : '';
    const list = sessItems.map((x, i) => {
      const c = counters[ctrKey(x)] || 0, ok = c >= (x.repeat || 1), cur = i === sessIdx;
      const label = String(x.arabic || '').replace(/<[^>]+>/g, '').trim();
      return `<button type="button" class="lxs-li ${cur ? 'cur' : ''} ${ok ? 'ok' : ''}" ${cur ? 'aria-current="step"' : ''} onclick="lxsJump(${i})"><i>${ok ? '✓' : i + 1}</i><span lang="ar" dir="rtl">${esc(label.length > 46 ? label.slice(0, 46) + '…' : label)}</span><em>${c}/${x.repeat || 1}</em></button>`;
    }).join('');
    $('sess-body').innerHTML = `<div class="lxs"><div class="lxs-main">
      <section class="lxs-read" aria-label="${t('Dhikr', 'الذكر')}">
        <div class="lxs-pos"><b>${t(`Adhkar ${sessIdx + 1} of ${sessItems.length}`, `الذكر ${sessIdx + 1} من ${sessItems.length}`)}</b>
          <div class="lxs-bar" role="progressbar" aria-valuenow="${overall}" aria-valuemin="0" aria-valuemax="100"><i style="width:${overall}%"></i></div><span>${overall}%</span></div>
        <div class="lxs-opts"><button type="button" class="lxa-sw ${prefs.translit ? 'on' : ''}" role="switch" aria-checked="${!!prefs.translit}" onclick="lxsPref('translit')">${t('Transliteration', 'النطق')} <i>${prefs.translit ? t('On', 'تشغيل') : t('Off', 'إيقاف')}</i></button><button type="button" class="lxa-sw ${prefs.source ? 'on' : ''}" role="switch" aria-checked="${!!prefs.source}" onclick="lxsPref('source')">${t('Source', 'المصدر')} <i>${prefs.source ? t('On', 'تشغيل') : t('Off', 'إيقاف')}</i></button><button type="button" class="lxa-sw ${prefs.time ? 'on' : ''}" role="switch" aria-checked="${!!prefs.time}" onclick="lxsPref('time')">${t('Session time', 'مدة الجلسة')} <i>${prefs.time ? t('On', 'تشغيل') : t('Off', 'إيقاف')}</i></button></div>
        <div class="lxs-scroll">
          ${d.situation ? `<div class="session-situation">${d.situation}</div>` : ''}
          <div class="session-arabic" id="sess-arabic" lang="ar" dir="rtl">${d.arabic}</div>
          ${has && prefs.translit ? `<div class="session-arabic translit-swap" id="sess-translit" dir="ltr">${esc(d.transliteration)}</div>` : ''}
          <div class="session-badges"><span class="badge badge-repeat">× ${rep}</span>${rel}</div>
          ${prefs.source && (d.hadith || d.virtue) ? `<div class="lxs-src" dir="ltr">${d.hadith ? `<div><b>${t('Source', 'المصدر')}</b> ${d.hadith}</div>` : ''}${d.virtue ? `<div class="lxs-virtue" id="lxs-virtue" hidden><b>${t('Virtue', 'الفضل')}</b> ${d.virtue}</div>` : ''}</div>` : ''}
        </div>
        <div class="lxs-actions">
          <button type="button" class="lx-btn" onclick="lxsCopy()">${t('Copy', 'نسخ')}</button>
          ${d.virtue && prefs.source ? `<button type="button" class="lx-btn" id="lxs-virtue-btn" aria-expanded="false" onclick="lxsVirtue()">${t('View virtue', 'عرض الفضل')}</button>` : ''}
          <button type="button" class="lx-btn" onclick="openDetail(${d.id})">${t('Details', 'التفاصيل')}</button>
        </div>
      </section>
      <section class="lxs-controls" aria-label="${t('Counter', 'العدّاد')}">
        <button type="button" class="lxs-nav" id="sess-back-btn2" onclick="sessionPrev()" ${sessIdx === 0 ? 'disabled' : ''}>${t('Previous', 'السابق')} <kbd>←</kbd></button>
        <button type="button" class="lxs-count ${done ? 'done' : ''}" id="sess-tap" onclick="sessionTap(${d.id},${rep})">
          <span class="lxs-count-n">${t('Count', 'العدّ')}: <span id="sess-tap-num">${sessTapCount}</span> / ${rep}</span>
          <span class="lxs-count-sub"><span id="sess-count-disp">${done ? t('Done', 'تم') : t(`${left} left`, `بقي ${left}`)}</span> · <kbd>Space</kbd></span>
          <span class="session-prog-bar lxs-rep-bar"><span class="session-prog-fill ${done ? 'done-fill' : ''}" id="sess-pfill" style="width:${pct}%"></span></span>
        </button>
        <button type="button" class="lxs-nav ${done ? 'ready' : ''}" id="sess-next-btn" onclick="sessionNext()">${last ? t('Finish', 'إنهاء') : t('Next', 'التالي')} <kbd>→</kbd></button>
      </section>
      <section class="lxs-stats">
        ${prefs.time ? `<span><i>${t('Session time', 'مدة الجلسة')}</i><b id="lxs-time">${fmtTime(Date.now() - sessStartedAt)}</b></span>` : ''}
        <span><i>${t("Today's progress", 'تقدّم اليوم')}</i><b id="lxs-today">${catStats().done} / ${catStats().total}</b></span>
        <span class="lxs-stats-grow"></span><span><i>${t('Keys', 'المفاتيح')}</i><b><kbd>↑</kbd> +1 <kbd>↓</kbd> −1 <kbd>←</kbd> <kbd>→</kbd></b></span>
        <button type="button" class="lxs-reset" id="lxs-reset" onclick="lxsReset()" title="${t('Reset this dhikr', 'إعادة هذا الذكر')}">${RESET_ICON}<span>${t('Reset this dhikr', 'إعادة هذا الذكر')}</span></button>
      </section></div>
      <aside class="lxs-list" aria-label="${t('Supplications in this session', 'أذكار الجلسة')}"><h3>${t('This session', 'هذه الجلسة')}</h3><div class="lxs-li-wrap">${list}</div></aside>
    </div>`;
    document.querySelector('.lxs-li.cur')?.scrollIntoView({ block: 'nearest' });
    requestAnimationFrame(fitSession);
    $('sess-footer').style.display = 'none';
    const next = $('sess-next-btn'); if (next) next.classList.toggle('done', done);
  };
})();
