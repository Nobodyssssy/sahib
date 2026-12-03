'use strict';
/* Floating tasbih / adhkar window (Linux desktop). A view only: the main window owns every count
   (js/float-host.js), so two windows can never overwrite each other. */
(() => {
  const tauri = window.__TAURI__, current = tauri.window.getCurrentWindow();
  const kind = current.label === 'float-tasbih' ? 'tasbih' : 'adhkar';
  const el = id => document.getElementById(id);
  const send = (action, value) => tauri.event.emit('sahib:float-action', { kind, action, value });
  let state = null, ready = false;

  /* Options are rebuilt only when they change, so an open list is not closed by the heartbeat. */
  function fill(select, options, selected){
    const signature = JSON.stringify(options);
    if (select.dataset.options !== signature) {
      select.dataset.options = signature;
      select.replaceChildren(...options.map(([value, label]) => new Option(label, value)));
    }
    select.value = String(selected);
  }

  function renderTasbih(s){
    fill(el('dhikr-pick'), s.presets.map((label, i) => [i, label]), s.preset ?? '');
    fill(el('target-pick'), [...new Set([33, 99, 100, s.target])].sort((a, b) => a - b).map(n => [n, n]), s.target);
    el('colors').replaceChildren(...s.colors.map(c => {
      const b = document.createElement('button');
      b.type = 'button'; b.style.background = c.css; b.title = b.ariaLabel = c.label;
      b.setAttribute('aria-pressed', String(c.key === s.color));
      b.onclick = () => send('color', c.key);
      return b;
    }));
    const chosen = s.colors.find(c => c.key === s.color);
    if (chosen) document.documentElement.style.setProperty('--accent', chosen.css);
  }

  function render(s){
    state = s;
    const ar = s.language === 'ar', t = (en, arabic) => ar ? arabic : en;
    for (const [key, value] of Object.entries(s.theme || {})) if (value) document.documentElement.style.setProperty(key, value);
    document.documentElement.style.colorScheme = s.dark ? 'dark' : 'light';
    document.title = 'Sahib · ' + (kind === 'tasbih' ? 'Tasbih' : 'Adhkar');
    el('dhikr').textContent = s.finished ? 'جزاك الله خيراً' : s.text;
    el('count').textContent = s.finished ? '✓' : s.count;
    el('count').classList.toggle('done', s.finished || s.count >= s.target);
    el('progress').textContent = s.finished ? t('Session complete', 'اكتملت الجلسة')
      : (s.position ? s.position + ' · ' : '') + s.count + ' / ' + s.target;
    el('prev').hidden = el('next').hidden = kind === 'tasbih';
    el('choose').hidden = el('colors').hidden = el('reset').hidden = kind !== 'tasbih';
    el('reset').textContent = t('Reset', 'إعادة');
    if (kind === 'tasbih') renderTasbih(s);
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
  el('reset').onclick = () => send('reset');
  el('dhikr-pick').onchange = () => send('dhikr', Number(el('dhikr-pick').value));
  el('target-pick').onchange = () => send('target', Number(el('target-pick').value));
  el('pin').onclick = async () => {
    const pinned = el('pin').getAttribute('aria-pressed') !== 'true';
    await tauri.core.invoke('desktop_float_pin', { pinned });
    el('pin').setAttribute('aria-pressed', String(pinned));
  };
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape') { event.preventDefault(); current.close(); return; }
    if ((event.key === ' ' || event.key === 'Enter') && !event.target.closest('footer, header, select, #colors')) {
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
