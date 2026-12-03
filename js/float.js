'use strict';
/* Floating tasbih / adhkar window (Linux desktop). A view only: the main window owns every count
   (js/float-host.js), so two windows can never overwrite each other. */
(() => {
  const tauri = window.__TAURI__, current = tauri.window.getCurrentWindow();
  const kind = current.label === 'float-tasbih' ? 'tasbih' : 'adhkar';
  const el = id => document.getElementById(id);
  const send = action => tauri.event.emit('sahib:float-action', { kind, action });
  let state = null, ready = false;

  function render(s){
    state = s;
    const ar = s.language === 'ar', t = (en, arabic) => ar ? arabic : en;
    for (const [key, value] of Object.entries(s.theme || {})) if (value) document.documentElement.style.setProperty(key, value);
    document.title = 'Sahib · ' + (kind === 'tasbih' ? 'Tasbih' : 'Adhkar');
    el('dhikr').textContent = s.finished ? 'جزاك الله خيراً' : s.text;
    el('count').textContent = s.finished ? '✓' : s.count;
    el('count').classList.toggle('done', s.finished || s.count >= s.target);
    el('progress').textContent = s.finished ? t('Session complete', 'اكتملت الجلسة')
      : (s.position ? s.position + ' · ' : '') + s.count + ' / ' + s.target;
    el('prev').hidden = el('next').hidden = kind === 'tasbih';
    el('prev').textContent = t('Previous', 'السابق');
    el('next').textContent = t('Next', 'التالي');
    el('pin').textContent = t('Keep on top', 'إبقاء في الأعلى');
  }

  /* Space / Enter / the big button: count, or move on once this dhikr is complete. */
  const plus = () => send(kind === 'adhkar' && state && state.count >= state.target ? 'next' : 'plus');
  el('count').onclick = plus;
  el('minus').onclick = () => send('minus');
  el('prev').onclick = () => send('prev');
  el('next').onclick = () => send('next');
  el('pin').onclick = async () => {
    const pinned = el('pin').getAttribute('aria-pressed') !== 'true';
    await tauri.core.invoke('desktop_float_pin', { pinned });
    el('pin').setAttribute('aria-pressed', String(pinned));
  };
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape') { event.preventDefault(); current.close(); return; }
    if ((event.key === ' ' || event.key === 'Enter') && !event.target.closest('footer, header')) {
      event.preventDefault();
      if (!event.repeat) plus();
    } else if (event.key === 'Backspace') {
      event.preventDefault(); send('minus');
    }
  });

  const sizeKey = 'sahib-float-size-' + kind;
  try {
    const size = JSON.parse(localStorage.getItem(sizeKey));
    if (size) current.setSize(new tauri.dpi.LogicalSize(size[0], size[1]));
  } catch {}
  window.addEventListener('resize', () => { try { localStorage.setItem(sizeKey, JSON.stringify([innerWidth, innerHeight])); } catch {} });

  tauri.event.listen('sahib:float-state', ({ payload }) => {
    if (payload.kind !== kind) return;
    ready = true; render(payload);
  }).then(() => {
    /* The heartbeat tells the main window this float is open; the first one may start a session. */
    const hello = () => send(ready ? 'hello' : 'open');
    hello(); setInterval(hello, 2000);
  });
})();
