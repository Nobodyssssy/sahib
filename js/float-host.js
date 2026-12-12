'use strict';
/* Main-window side of the floating tasbih / adhkar windows (Linux desktop only, injected by
   tools/prepare-desktop.mjs). Float windows send actions here; counting goes through the same
   handlers as the app, so the daily reset and storage rules apply unchanged. */
(() => {
  if (!window.__TAURI__ || !isLinuxDesktopUA()) return;
  const tauri = window.__TAURI__;
  const seen = {}, last = {};
  let queue = Promise.resolve();

  const sessionOpen = () => !!document.getElementById('session-overlay')?.classList.contains('open');

  function theme(){
    const styles = getComputedStyle(document.documentElement), out = {};
    for (const [mine, app] of Object.entries({ '--surface': '--color-surface-raised', '--surface-2': '--color-surface', '--text': '--color-text-primary', '--text-muted': '--color-text-secondary', '--border': '--color-border', '--accent': '--color-accent', '--font-ui': '--font-ui', '--font-display': '--font-display' }))
      out[mine] = styles.getPropertyValue(app).trim();
    return out;
  }

  async function snapshot(kind){
    const dark = document.documentElement.dataset.mode === 'dark';
    const base = { kind, dark, language: window.SAHIB_I18N?.language || 'en', theme: theme(), finished: false, position: '' };
    if (kind === 'tasbih') {
      await _loadTasbihState();
      const styles = getComputedStyle(document.documentElement);
      const colors = tasbihColors().map(c => ({ key: c.key, label: c.label, css: styles.getPropertyValue(c.css ? c.css.slice(4, -1) : '--color-accent').trim() }));
      return { ...base, text: _getDhikrText(), count: tasbihState.count, target: _getTargetCount(),
        presets: TASBIH_PRESETS.map(p => p.label), preset: tasbihState.selectedDhikrId === null ? tasbihState.presetIndex : null,
        colors, color: tasbihState.color };
    }
    await store.checkDailyReset();
    if (!sessionOpen()) return { ...base, text: base.language === 'ar' ? 'اضغط للبدء' : 'Press the circle to start', count: 0, target: 1 };
    if (sessIdx >= sessItems.length) return { ...base, text: '', count: 0, target: 1, finished: true };
    const d = sessItems[sessIdx];
    return { ...base, text: d.arabic, translit: d.transliteration || '', source: String(d.hadith || '').replace(/<[^>]+>/g, '').trim(), count: counters[ctrKey(d)] || 0, target: d.repeat || 1, position: `${sessIdx + 1} / ${sessItems.length}`,
      index: sessIdx, total: sessItems.length, title: (typeof getCat === 'function' && getCat(currentCat)?.ar) || '' };
  }

  async function publish(kind, force){
    const state = await snapshot(kind), signature = JSON.stringify(state);
    if (!force && last[kind] === signature) return;
    last[kind] = signature;
    await tauri.event.emit('sahib:float-state', state);
  }

  /* Set by the widgets' Morning / Evening buttons (`sahib:float-category`); otherwise the time of day picks. */
  let wantedCat = null;
  async function startSessionFor(cat){
    if (sessionOpen() && currentCat === cat) return;
    if (sessionOpen()) closeSession();
    openCat(cat);
    await startSession();
  }
  async function startSessionForNow(){
    const hour = new Date().getHours();
    const cat = wantedCat || (hour >= 3 && hour < 14 ? 'sabah' : 'masaa');
    wantedCat = null;
    await startSessionFor(cat);
  }

  /* Same effect as the chips in the app's tasbih settings: a new dhikr or target restarts the count. */
  async function setTasbih(action, value){
    if (action === 'dhikr' && TASBIH_PRESETS[value]) Object.assign(tasbihState, { presetIndex: value, selectedDhikrId: null, customTarget: null, target: TASBIH_PRESETS[value].repeat || 100, count: 0 });
    else if (action === 'target' && value > 0 && value !== _getTargetCount()) Object.assign(tasbihState, { customTarget: null, target: value, count: 0 });
    else if (action === 'color' && tasbihColors().some(c => c.key === value)) tasbihState.color = value;
    else return;
    await _saveTasbihState();
    _applyColor(); _refreshDhikrDisplay(); _updateCounter(); _updateVisuals(); _hideCompletion();
  }

  async function act(kind, action, value){
    await store.whenReady();
    if (kind === 'tasbih') {
      await _loadTasbihState();
      if (action === 'plus') await tasbihPlus();
      if (action === 'minus') await tasbihMinus();
      if (action === 'reset') await tasbihReset();
      await setTasbih(action, value);
    } else if (action === 'open' && (value === 'sabah' || value === 'masaa')) {
      await startSessionFor(value);
    } else if (!sessionOpen()) {
      if (action === 'open' || action === 'plus') await startSessionForNow();
    } else if (action === 'done') {
      closeSession();
    } else if (sessIdx < sessItems.length) {
      const d = sessItems[sessIdx];
      if (action === 'plus') await sessionTap(d.id, d.repeat);
      if (action === 'minus') await sessionUndo();
      if (action === 'reset') { counters[ctrKey(d)] = 0; persistCounters(); renderSessionStep(); }
      if (action === 'next') sessionNext();
      if (action === 'prev') sessionPrev();
    }
    await publish(kind, action === 'open' || action === 'hello');
  }

  tauri.event.listen('sahib:float-action', ({ payload }) => {
    const { kind, action, value } = payload || {};
    if (kind !== 'tasbih' && kind !== 'adhkar') return;
    seen[kind] = Date.now();
    queue = queue.then(() => act(kind, action, value)).catch(err => console.warn('[float]', err));
  });
  tauri.event.listen('sahib:float-category', ({ payload }) => {
    if (payload !== 'sabah' && payload !== 'masaa') return;
    wantedCat = payload;
    seen.adhkar = Date.now();
    /* Float already open: switch now. A new float starts the session itself with its first 'open'. */
    queue = queue.then(async () => { await store.whenReady(); if (sessionOpen()) { wantedCat = null; await startSessionFor(payload); } await publish('adhkar', true); })
      .catch(err => console.warn('[float]', err));
  });
  /* Changes made in the main window reach an open float too. */
  setInterval(() => {
    for (const kind of Object.keys(seen)) if (Date.now() - seen[kind] < 6000) publish(kind, false).catch(() => {});
  }, 500);

  /* "Pop Up" icon from the CFPB design system, public domain: https://www.svgrepo.com/svg/438770/pop-up */
  const POP_ICON = '<svg width="16" height="16" viewBox="-2 0 19 19" fill="currentColor" aria-hidden="true"><path d="M14.267 3.793v7.996a.477.477 0 0 1-.475.475h-2.356v2.472a.476.476 0 0 1-.475.475H1.208a.476.476 0 0 1-.475-.475V6.74a.476.476 0 0 1 .475-.475h2.356V3.793a.476.476 0 0 1 .475-.475h9.753a.476.476 0 0 1 .475.475zm-3.94 8.471H4.04a.477.477 0 0 1-.475-.475V8.626H1.84v5.476h8.487zm2.832-6.585H4.672v5.476h8.487z"/></svg>';

  /* "Pop out" buttons on the tasbih view and the session header. */
  function popOut(kind, parent){
    if (!parent) return;
    const text = window.SAHIB_I18N?.language === 'ar' ? 'نافذة عائمة' : 'Float';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'float-pop-btn';
    button.title = button.ariaLabel = text;
    button.innerHTML = POP_ICON + '<span></span>';
    button.lastChild.textContent = text;
    button.style.cssText = 'display:inline-flex;align-items:center;gap:6px;margin:4px 6px;padding:6px 12px;border:1px solid var(--color-accent);border-radius:8px;background:var(--color-surface-raised);color:var(--color-text-primary);font:13px var(--font-ui);cursor:pointer';
    button.onclick = () => tauri.core.invoke('desktop_open_float', { kind }).catch(err => toast(String(err), 'alert'));
    parent.appendChild(button);
  }
  /* The tasbih view's own title bar is hidden on desktop, so the button gets its own row above the counter. */
  const body = document.getElementById('tasbih-body');
  if (body) {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;justify-content:center';
    body.before(row);
    popOut('tasbih', row);
  }
  popOut('adhkar', document.querySelector('#session-overlay .session-header-center'));
})();
