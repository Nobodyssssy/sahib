'use strict';
/* Tasbih on the Linux desktop: counter workspace per the "Tasbih" reference. Presets and targets on the left,
   the active counter in the middle, today / week / streaks on the right. Counting still goes through
   tasbihPlus / tasbihMinus / tasbihReset (js/views/tasbih.js), so the floating window and the stored state
   behave exactly as before. A small log (store meta "tasbih-log") records what was counted per day for the
   summary and the weekly chart. Active only when js/linux-shell.js marked the page as the Linux desktop. */
(() => {
  if (!document.documentElement.classList.contains('linux-desktop') || typeof openTasbihView !== 'function') return;
  const AR = () => window.SAHIB_I18N?.language === 'ar';
  const t = (en, arabic) => AR() ? arabic : en;
  const NAMES = ['SubhanAllahi wa bihamdihi', 'Subhan Allah al-Azim', 'La ilaha illa Allah', 'Astaghfirullah', 'La hawla wa la quwwata illa billah', 'SubhanAllah', 'Alhamdulillah', 'Allahu Akbar'];
  const pad = n => String(n).padStart(2, '0');
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const RESET_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 16c1.671 0 3-1.331 3-3s-1.329-3-3-3s-3 1.331-3 3s1.329 3 3 3"/><path fill="currentColor" d="M20.817 11.186a8.9 8.9 0 0 0-1.355-3.219a9 9 0 0 0-2.43-2.43a9 9 0 0 0-3.219-1.355a9 9 0 0 0-1.838-.18V2L8 5l3.975 3V6.002c.484-.002.968.044 1.435.14a7 7 0 0 1 2.502 1.053a7 7 0 0 1 1.892 1.892A6.97 6.97 0 0 1 19 13a7 7 0 0 1-.55 2.725a7 7 0 0 1-.644 1.188a7 7 0 0 1-.858 1.039a7.03 7.03 0 0 1-3.536 1.907a7.1 7.1 0 0 1-2.822 0a7 7 0 0 1-2.503-1.054a7 7 0 0 1-1.89-1.89A7 7 0 0 1 5 13H3a9 9 0 0 0 1.539 5.034a9.1 9.1 0 0 0 2.428 2.428A8.95 8.95 0 0 0 12 22a9 9 0 0 0 1.814-.183a9 9 0 0 0 3.218-1.355a9 9 0 0 0 1.331-1.099a9 9 0 0 0 1.1-1.332A8.95 8.95 0 0 0 21 13a9 9 0 0 0-.183-1.814"/></svg>';
  /* Show / hide switches for the history panels; both off by default. */
  const PREF = 'sahib-tasbih-view';
  const prefs = Object.assign({ summary: false, streaks: false, week: false }, (() => { try { return JSON.parse(localStorage.getItem(PREF)) || {}; } catch (e) { return {}; } })());
  window.lxtPref = key => { prefs[key] = !prefs[key]; try { localStorage.setItem(PREF, JSON.stringify(prefs)); } catch (e) {} render(); };
  let resetArmed = 0;
  window.lxtReset = () => {
    const b = document.getElementById('lxt-reset');
    if (Date.now() - resetArmed > 2500) {
      resetArmed = Date.now();
      if (b) { b.classList.add('armed'); b.querySelector('span').textContent = t('Click again to reset', 'اضغط مرة أخرى للإعادة'); setTimeout(() => { if (b.isConnected) { b.classList.remove('armed'); b.querySelector('span').textContent = t('Reset', 'إعادة'); } }, 2500); }
      return;
    }
    resetArmed = 0; tasbihReset();
  };
  let log = { days: {} }, loaded = false, openedAt = Date.now(), timer = 0;

  async function loadLog(){
    if (loaded) return;
    try { const saved = await store.getMeta('tasbih-log'); if (saved && saved.days) log = saved; } catch (e) {}
    loaded = true;
  }
  const saveLog = () => { try { store.setMeta('tasbih-log', log); } catch (e) {} };
  const label = () => (typeof _getDhikrText === 'function' ? _getDhikrText() : '') || '—';
  function record(delta){
    if (!delta) return;
    const k = dayKey(), day = log.days[k] || (log.days[k] = { total: 0, by: {} }), name = label();
    const e = day.by[name] || (day.by[name] = { n: 0, last: '' });
    day.total = Math.max(0, day.total + delta); e.n = Math.max(0, e.n + delta);
    const now = new Date(); e.last = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    saveLog();
  }
  const today = () => log.days[dayKey()] || { total: 0, by: {} };

  /* Wrap the counting handlers so every change is logged and the page redraws. */
  for (const [name, sign] of [['tasbihPlus', 0], ['tasbihMinus', 0]]) {
    const original = window[name];
    window[name] = async function () {
      await loadLog();
      const before = tasbihState ? tasbihState.count : 0;
      const result = await original.apply(this, arguments);
      record(tasbihState.count - before);
      refresh();
      return result;
    };
  }
  const origReset = window.tasbihReset;
  window.tasbihReset = async function () { const r = await origReset.apply(this, arguments); refresh(); return r; };
  const origCounter = window._updateCounter;
  window._updateCounter = function () { origCounter.apply(this, arguments); refresh(); };

  async function pick(action, value){
    await _loadTasbihState();
    if (action === 'preset' && TASBIH_PRESETS[value]) Object.assign(tasbihState, { presetIndex: value, selectedDhikrId: null, customTarget: null, target: TASBIH_PRESETS[value].repeat || 100, count: 0 });
    else if (action === 'target' && value > 0) Object.assign(tasbihState, { customTarget: null, target: value, count: 0 });
    else return;
    await _saveTasbihState(); _hideCompletion(); render();
  }
  window.lxtPreset = i => pick('preset', i);
  window.lxtTarget = n => pick('target', n);
  window.lxtCustom = () => { const v = parseInt(document.getElementById('lxt-custom')?.value, 10); if (v > 0 && v <= 100000) pick('target', v); };
  window.lxtFloat = () => { try { window.__TAURI__.core.invoke('desktop_open_float', { kind: 'tasbih' }).catch(e => toast(String(e), 'alert')); } catch (e) { toast(t('Floating window is only in the desktop app', 'النافذة العائمة في تطبيق سطح المكتب فقط'), 'alert'); } };
  window.lxtColor = key => { tasbihState.color = key; _saveTasbihState(); render(); };
  window.lxtStep = delta => { const n = TASBIH_PRESETS.length, from = tasbihState.selectedDhikrId === null ? tasbihState.presetIndex : (delta > 0 ? -1 : 0); pick('preset', ((from + delta) % n + n) % n); };

  function stats(){
    const days = Object.keys(log.days).sort();
    let all = 0; const byName = {};
    for (const d of days) { all += log.days[d].total || 0; for (const [n, e] of Object.entries(log.days[d].by)) byName[n] = (byName[n] || 0) + e.n; }
    const most = Object.entries(byName).sort((a, b) => b[1] - a[1])[0];
    let streak = 0; const cursor = new Date();
    if (!(log.days[dayKey(cursor)]?.total > 0)) cursor.setDate(cursor.getDate() - 1);
    while (log.days[dayKey(cursor)]?.total > 0) { streak++; cursor.setDate(cursor.getDate() - 1); }
    const week = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); week.push({ d, n: log.days[dayKey(d)]?.total || 0 }); }
    return { all, most, streak, week };
  }

  const ring = (count, target) => {
    const C = 2 * Math.PI * 90, p = Math.min(1, count / Math.max(1, target));
    return `<svg viewBox="0 0 200 200" class="lxt-ring" aria-hidden="true"><circle cx="100" cy="100" r="90" class="lxt-ring-bg"/><circle cx="100" cy="100" r="90" class="lxt-ring-fg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - p)).toFixed(1)}" transform="rotate(-90 100 100)"/></svg>`;
  };

  function leftHTML(){
    const day = today(), custom = tasbihState.target && ![33, 99, 100].includes(tasbihState.target);
    const rows = TASBIH_PRESETS.map((p, i) => {
      const on = tasbihState.selectedDhikrId === null && tasbihState.presetIndex === i;
      const n = (day.by[p.label]?.n) || 0, doneToday = n >= (p.repeat || 100);
      return `<button type="button" class="lxt-pre ${on ? 'on' : ''}" aria-current="${on}" onclick="lxtPreset(${i})">
        <span class="lxt-pre-ar" lang="ar" dir="rtl">${p.label}</span><span class="lxt-pre-en">${NAMES[i] || ''}</span>
        <span class="lxt-pre-meta">${t('Target', 'الهدف')} ${p.repeat} · ${t('today', 'اليوم')} ${n}</span>
        ${on ? `<em class="lxt-tag">${t('Active', 'نشط')}</em>` : doneToday ? `<em class="lxt-tag ok">${t('Completed', 'مكتمل')}</em>` : ''}</button>`;
    }).join('');
    const colors = tasbihColors().map(c => `<button type="button" class="lxt-sw ${tasbihState.color === c.key ? 'on' : ''}" title="${esc(c.label)}" aria-label="${esc(c.label)}" aria-pressed="${tasbihState.color === c.key}" style="${c.css ? 'background:' + c.css : ''}" onclick="lxtColor('${c.key}')">${c.css ? '' : 'A'}</button>`).join('');
    return `<aside class="lx-panel lxt-left" aria-label="${t('Presets and targets', 'الأذكار والأهداف')}">
      <div class="lx-list-head"><h2>${t('Presets', 'الأذكار')}</h2></div>
      <div class="lxt-pres">${rows}</div>
      <div class="lx-list-head"><h2>${t('Quick targets', 'أهداف سريعة')}</h2></div>
      <div class="lxt-targets">${[33, 99, 100].map(n => `<button type="button" class="lx-chip ${_getTargetCount() === n ? 'on' : ''}" aria-pressed="${_getTargetCount() === n}" onclick="lxtTarget(${n})">${n}</button>`).join('')}
        <span class="lxt-custom"><input type="number" id="lxt-custom" class="fi" min="1" max="100000" placeholder="${custom ? _getTargetCount() : t('Custom', 'مخصص')}" onkeydown="if(event.key==='Enter'){lxtCustom()}"><button type="button" class="lx-btn" onclick="lxtCustom()">${t('Set', 'تعيين')}</button></span></div>
      <div class="lx-list-head"><h2>${t('Colour', 'اللون')}</h2></div><div class="lxt-colors">${colors}</div>
    </aside>`;
  }

  function centerHTML(){
    const target = _getTargetCount(), count = tasbihState.count, pct = Math.round(Math.min(1, count / target) * 100), done = count >= target;
    const idx = tasbihState.selectedDhikrId === null ? tasbihState.presetIndex : null;
    const secs = Math.floor((Date.now() - openedAt) / 1000);
    return `<section class="lx-panel lxt-center" aria-label="${t('Counter', 'العدّاد')}">
      <div class="lx-list-head"><h2>${t('Active counter', 'العدّاد الحالي')}</h2><span class="lx-muted">${idx !== null ? NAMES[idx] : ''}</span></div>
      <div class="lxt-dhikr" lang="ar" dir="rtl">${esc(label())}</div>
      <div class="lxt-ring-wrap ${done ? 'done' : ''}" onpointerdown="if(event.button===0)tasbihPlus()" role="button" tabindex="0" aria-label="${t('Count one', 'عدّ واحدة')}">
        ${ring(count, target)}
        <div class="lxt-ring-in"><b id="lxt-n">${count}</b><span>/ ${target}</span><i>${pct}%</i></div>
      </div>
      <div class="lxt-controls one">
        <button type="button" class="lxt-btn" onclick="tasbihMinus()">${t('Subtract', 'إنقاص')} −1<kbd>↓ / ⌫</kbd></button>
        <button type="button" class="lxt-btn main" onclick="tasbihPlus()">${t('Count', 'عدّ')} +1<kbd>Space / ↑</kbd></button>
      </div>
      <div class="lxt-controls two"><button type="button" class="lxt-btn" onclick="lxtStep(-1)">${t('Previous dhikr', 'الذكر السابق')}<kbd>←</kbd></button><button type="button" class="lxt-btn" onclick="lxtStep(1)">${t('Next dhikr', 'الذكر التالي')}<kbd>→</kbd></button><button type="button" class="lxt-btn" onclick="lxtFloat()">${t('Floating window', 'نافذة عائمة')}</button></div>
      <div class="lxt-foot"><span>${t('Session', 'الجلسة')} <b id="lxt-time">${pad(Math.floor(secs / 60))}:${pad(secs % 60)}</b></span><span>${t('Total today', 'مجموع اليوم')} <b>${today().total}</b></span><span class="lxt-grow"></span><button type="button" class="lxs-reset" id="lxt-reset" onclick="lxtReset()" title="${t('Reset this counter (R twice)', 'إعادة العدّاد (R مرتين)')}">${RESET_ICON}<span>${t('Reset', 'إعادة')}</span></button></div>
    </section>`;
  }

  function rightHTML(){
    if (!prefs.summary && !prefs.streaks && !prefs.week) return '';
    const day = today(), s = stats(), max = Math.max(1, ...s.week.map(w => w.n));
    const rows = Object.entries(day.by).filter(([, e]) => e.n > 0).sort((a, b) => (b[1].last || '').localeCompare(a[1].last || ''))
      .map(([name, e]) => `<div class="lxt-sum-row"><span lang="ar" dir="rtl">${esc(name)}</span><b>${e.n}</b><em>${e.last}</em></div>`).join('') || `<p class="lx-muted">${t('Nothing counted yet today.', 'لم تعدّ شيئًا اليوم بعد.')}</p>`;
    const days = AR() ? ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const bars = s.week.map((w, i) => `<div class="lxt-bar ${i === 6 ? 'today' : ''}" title="${dayKey(w.d)}: ${w.n}"><i style="height:${Math.round(w.n / max * 100)}%"></i><span>${days[w.d.getDay()]}</span><b>${w.n || ''}</b></div>`).join('');
    const avg = Math.round(s.week.reduce((a, w) => a + w.n, 0) / 7);
    return `<aside class="lx-panel lxt-right" aria-label="${t('History', 'السجل')}">
      ${prefs.summary ? `<div class="lx-list-head"><h2>${t("Today's summary", 'ملخص اليوم')}</h2></div>
      <div class="lxt-sum"><div class="lxt-sum-total"><b>${day.total}</b> <span class="lx-muted">${t('counts today', 'عدّة اليوم')}</span></div>${rows}</div>` : ''}
      ${prefs.week ? `<div class="lx-list-head"><h2>${t('Last 7 days', 'آخر ٧ أيام')}</h2><span class="lx-muted">${t('avg', 'المعدل')} ${avg}</span></div>
      <div class="lxt-chart">${bars}</div>` : ''}
      ${prefs.streaks ? `<div class="lx-list-head"><h2>${t('Streaks and totals', 'السلاسل والمجاميع')}</h2></div>
      <dl class="lx-insp-dl lxt-dl"><dt>${t('Daily streak', 'أيام متتالية')}</dt><dd>${s.streak} ${t(s.streak === 1 ? 'day' : 'days', 'يوم')}</dd><dt>${t('All-time counts', 'المجموع الكلي')}</dt><dd>${s.all}</dd><dt>${t('Most counted', 'الأكثر عدًّا')}</dt><dd lang="ar">${s.most ? esc(s.most[0]) + ' · ' + s.most[1] : '—'}</dd></dl>
      <p class="lx-muted lxt-note">${t('Counted on this computer since this version; older counts were not recorded.', 'يُحتسب على هذا الجهاز منذ هذا الإصدار؛ لم تُسجَّل العدّات السابقة.')}</p>` : ''}
    </aside>`;
  }

  function render(){
    const host = document.getElementById('tasbih-body');
    if (!host || !tasbihState) return;
    host.innerHTML = `<div class="lxt-head"><h1>${t('Tasbih', 'التسبيح')}</h1><span class="lx-muted">${t('Dhikr counter and history', 'عدّاد الذكر وسجله')}</span><span class="lxt-head-sw"><button type="button" class="lxa-sw ${prefs.summary ? 'on' : ''}" role="switch" aria-checked="${prefs.summary}" onclick="lxtPref('summary')">${t("Today's summary", 'ملخص اليوم')} <i>${prefs.summary ? t('On', 'تشغيل') : t('Off', 'إيقاف')}</i></button><button type="button" class="lxa-sw ${prefs.week ? 'on' : ''}" role="switch" aria-checked="${prefs.week}" onclick="lxtPref('week')">${t('Last 7 days', 'آخر ٧ أيام')} <i>${prefs.week ? t('On', 'تشغيل') : t('Off', 'إيقاف')}</i></button><button type="button" class="lxa-sw ${prefs.streaks ? 'on' : ''}" role="switch" aria-checked="${prefs.streaks}" onclick="lxtPref('streaks')">${t('Streaks and totals', 'السلاسل والمجاميع')} <i>${prefs.streaks ? t('On', 'تشغيل') : t('Off', 'إيقاف')}</i></button></span></div><div class="lxt${!prefs.summary && !prefs.streaks && !prefs.week ? ' no-side' : ''}">${leftHTML()}${centerHTML()}${rightHTML()}</div>`;
    const choices = tasbihColors(), c = choices.find(x => x.key === tasbihState.color) || choices[0];
    const root = host.querySelector('.lxt');
    if (c.css) root.style.setProperty('--lxt-accent', c.css);
  }
  function refresh(){
    const view = document.getElementById('view-tasbih');
    if (!view || !view.classList.contains('active') || !document.querySelector('.lxt')) return;
    const left = document.querySelector('.lxt-pres')?.scrollTop || 0;
    render();
    const p = document.querySelector('.lxt-pres'); if (p) p.scrollTop = left;
  }

  window.openTasbihView = async function () {
    await _loadTasbihState(); await loadLog();
    if (typeof showView === 'function') showView('view-tasbih');
    openedAt = Date.now();
    render();
    clearInterval(timer);
    timer = setInterval(() => {
      const view = document.getElementById('view-tasbih');
      if (!view || !view.classList.contains('active')) { clearInterval(timer); return; }
      const el = document.getElementById('lxt-time'); if (el) { const s = Math.floor((Date.now() - openedAt) / 1000); el.textContent = pad(Math.floor(s / 60)) + ':' + pad(s % 60); }
    }, 1000);
  };

  /* Arrow keys and R, only while this page is in front and nothing else has focus. */
  document.addEventListener('keydown', e => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    const view = document.getElementById('view-tasbih');
    if (!view || !view.classList.contains('active') || !document.querySelector('.lxt')) return;
    if (document.querySelector('.ov.open, .session-overlay.open, .flash-overlay.open')) return;
    if (e.target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (k === 'ArrowUp') { e.preventDefault(); tasbihPlus(); }
    else if (k === 'ArrowDown') { e.preventDefault(); tasbihMinus(); }
    else if (k === 'ArrowRight') { e.preventDefault(); lxtStep(1); }
    else if (k === 'ArrowLeft') { e.preventDefault(); lxtStep(-1); }
    else if (k === 'r') { e.preventDefault(); lxtReset(); }
  });
})();
