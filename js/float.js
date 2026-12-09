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
    el('count').firstChild.textContent = s.finished ? '✓' : s.count;
    el('count').style.setProperty('--p', s.finished ? 100 : Math.min(100, s.count / Math.max(1, s.target) * 100));
    el('count').classList.toggle('done', s.finished || s.count >= s.target);
    el('count').ariaLabel = s.finished ? t('Finish the session', 'إنهاء الجلسة') : t('Count one', 'عدّ واحدة');
    el('progress').textContent = s.finished ? t('Session complete', 'اكتملت الجلسة')
      : (s.position ? s.position + ' · ' : '') + s.count + ' / ' + s.target;
    el('prev').hidden = el('next').hidden = kind === 'tasbih';
    el('choose').hidden = el('colors').hidden = el('reset').hidden = kind !== 'tasbih';
    el('reset').textContent = t('Reset', 'إعادة');
    if (kind === 'tasbih') renderTasbih(s);
    el('prev').textContent = t('Previous', 'السابق');
    el('next').textContent = t('Next', 'التالي');
    el('pin').title = el('pin').ariaLabel = t('Keep on top (P)', 'إبقاء في الأعلى (P)');
    el('min').title = el('min').ariaLabel = t('Minimise', 'تصغير');
    el('close').title = el('close').ariaLabel = t('Close (Esc)', 'إغلاق (Esc)');
    const keys = kind === 'tasbih'
      ? [['Space', t('+1', '+1')], ['⌫', '−1'], ['↑↓', t('dhikr', 'الذكر')], ['R', t('reset', 'إعادة')], ['P', t('on top', 'في الأعلى')]]
      : [['Space', t('count', 'عدّ')], ['⌫', '−1'], ['↑↓', t('move', 'تنقّل')], ['P', t('on top', 'في الأعلى')], ['Esc', t('close', 'إغلاق')]];
    const signature = JSON.stringify(keys);
    if (el('keys').dataset.k !== signature) {
      el('keys').dataset.k = signature;
      el('keys').replaceChildren(...keys.map(([k, label]) => { const span = document.createElement('span'), kbd = document.createElement('kbd'); kbd.textContent = k; span.append(kbd, ' ' + label); return span; }));
    }
  }

  /* Space / Enter / the big button: count, or move on once this dhikr is complete. */
  const plus = () => {
    if (state && state.finished) { send('done'); current.close(); return; }
    send(kind === 'adhkar' && state && state.count >= state.target ? 'next' : 'plus');
  };
  /* Count on press: a click whose pointer moves a little between press and release still counts. */
  el('count').addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    event.preventDefault();
    el('count').classList.add('hit'); setTimeout(() => el('count').classList.remove('hit'), 90);
    plus();
  });
  /* Tasbih: step through the preset list (wraps). */
  const stepDhikr = delta => {
    if (!state || !state.presets?.length) return;
    const n = state.presets.length, from = Number.isInteger(state.preset) ? state.preset : (delta > 0 ? -1 : 0);
    send('dhikr', ((from + delta) % n + n) % n);
  };
  let resetArmed = 0;
  const resetKey = () => {
    /* R twice within two seconds, so a stray key does not wipe a count. */
    if (Date.now() - resetArmed < 2000) { resetArmed = 0; send('reset'); el('progress').textContent = ''; return; }
    resetArmed = Date.now();
    el('progress').textContent = state?.language === 'ar' ? 'اضغط R مرة أخرى للإعادة' : 'Press R again to reset';
  };
  const togglePin = async () => {
    const pinned = el('pin').getAttribute('aria-pressed') !== 'true';
    await tauri.core.invoke('desktop_float_pin', { pinned });
    el('pin').setAttribute('aria-pressed', String(pinned));
  };
  el('min').onclick = () => current.minimize();
  el('close').onclick = () => current.close();
  el('minus').onclick = () => send('minus');
  el('prev').onclick = () => send('prev');
  el('next').onclick = () => send('next');
  el('reset').onclick = () => send('reset');
  el('dhikr-pick').onchange = () => send('dhikr', Number(el('dhikr-pick').value));
  el('target-pick').onchange = () => send('target', Number(el('target-pick').value));
  el('pin').onclick = togglePin;
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape') { event.preventDefault(); current.close(); return; }
    if (event.target.closest?.('footer, header, select, #colors')) return;
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (key === ' ' || key === 'Enter' || key === 'ArrowRight') {
      event.preventDefault();
      if (!event.repeat) plus();
    } else if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault();
      if (kind === 'adhkar') send(key === 'ArrowDown' ? 'next' : 'prev');
      else stepDhikr(key === 'ArrowDown' ? 1 : -1);
    } else if (key === 'r' && kind === 'tasbih') { event.preventDefault(); resetKey();
    } else if (key === 'p') { event.preventDefault(); togglePin();
    } else if (key === 'Backspace' || key === 'ArrowLeft') {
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
    const cat = new URLSearchParams(location.search).get('cat');
    const hello = () => ready ? send('hello') : send('open', cat);
    hello(); setInterval(hello, 2000);
  });
})();
