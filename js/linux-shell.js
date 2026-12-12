'use strict';
/* Linux desktop shell: the window has no system title bar, so this draws Sahib's own (drag area, page
   title, search, favourites, theme, Hide to tray, minimise, maximise, close), remembers the page you were
   on, and applies the "Desktop colours" theme from KDE's colour scheme. Loaded only by the desktop build
   (tools/prepare-desktop.mjs); `?linux` in the address forces it for a browser preview. */
(() => {
  const forced = /[?&]linux\b/.test(location.search);
  const linux = /Linux/.test(navigator.userAgent) && !/Android/.test(navigator.userAgent);
  if (!forced && !(window.__TAURI__ && linux)) return;
  const root = document.documentElement, tauri = window.__TAURI__;
  root.classList.add('linux-desktop');
  const win = tauri?.window?.getCurrentWindow?.();
  const ar = () => window.SAHIB_I18N?.language === 'ar', t = (en, arabic) => ar() ? arabic : en;
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICON = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    tray: '<path d="M12 4v10m0 0-4-4m4 4 4-4M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    min: '<path d="M6 12h12"/>',
    max: '<rect x="6" y="6" width="12" height="12" rx="1.5"/>',
    restore: '<rect x="5" y="8" width="11" height="11" rx="1.5"/><path d="M8 8V6.5A1.5 1.5 0 0 1 9.5 5H17.5A1.5 1.5 0 0 1 19 6.5v8a1.5 1.5 0 0 1-1.5 1.5H16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
  };


  /* ── Screen size: scale the page up on big windows ──
     The layouts are built for roughly 900-1700 CSS px. On a 1440p / 4K display the window can be 2560 px wide,
     so the page is zoomed (a real WebKit page zoom, so vh and media queries stay consistent) to keep text and
     controls a comfortable size: width / 1600, in steps of 0.05, never below 1 or above 1.5. The default
     1440 px window stays at 1. Override with localStorage 'sahib-ui-zoom' (a number such as 1.25, or 'auto'). */
  const webview = tauri?.webview?.getCurrentWebview?.();
  let zoomNow = 1, zoomTimer = 0;
  async function autoZoom() {
    if (!webview?.setZoom || !win) return;
    try {
      const pref = localStorage.getItem('sahib-ui-zoom');
      let z;
      if (pref && pref !== 'auto' && Number(pref) > 0) z = Math.min(2, Math.max(0.75, Number(pref)));
      else { const size = await win.outerSize(), scale = await win.scaleFactor(); z = Math.min(1.5, Math.max(1, Math.round((size.width / scale) / 1600 * 20) / 20)); }
      if (Math.abs(z - zoomNow) > 0.001) { zoomNow = z; await webview.setZoom(z); }
    } catch (e) { /* zoom is optional */ }
  }
  window.addEventListener('resize', () => { clearTimeout(zoomTimer); zoomTimer = setTimeout(autoZoom, 250); });
  autoZoom();

  /* ── Title bar ── */
  const bar = document.createElement('header');
  bar.className = 'lx-bar';
  bar.dataset.tauriDragRegion = '';
  bar.innerHTML = `
    <img class="lx-logo" src="icons/app-64.png" alt="" data-tauri-drag-region>
    <span class="lx-title" data-tauri-drag-region><b data-tauri-drag-region>Sahib</b><span class="lx-crumb" id="lx-crumb" data-tauri-drag-region></span></span>
    <span class="lx-fill" data-tauri-drag-region></span>
    <button type="button" class="lx-search" id="lx-search">${svg(ICON.search)}<span id="lx-search-text"></span><kbd>Ctrl K</kbd></button>
    <span class="lx-fill" data-tauri-drag-region></span>
    <span class="lx-tools" id="lx-tools"></span>
    <span class="lx-wc">
      <button type="button" data-wc="tray">${svg(ICON.tray)}</button><span class="lx-sep"></span>
      <button type="button" data-wc="min">${svg(ICON.min)}</button>
      <button type="button" data-wc="max">${svg(ICON.max)}</button>
      <button type="button" data-wc="close" class="lx-close">${svg(ICON.close)}</button>
    </span>`;
  document.body.prepend(bar);

  /* Favourites menu and the light/dark toggle move from the old mobile top bar into this one. */
  const tools = bar.querySelector('#lx-tools');
  const favs = document.querySelector('.topbar .favs-anchor'), toggle = document.getElementById('theme-toggle-btn');
  if (favs) tools.append(favs);
  if (toggle) tools.append(toggle);

  const labels = () => {
    bar.querySelector('#lx-search-text').textContent = t('Search adhkar, names, books', 'ابحث في الأذكار والأسماء والكتب');
    const set = (key, en, arabic) => { const b = bar.querySelector(`[data-wc="${key}"]`); b.title = b.ariaLabel = t(en, arabic); };
    set('tray', 'Hide to tray', 'إخفاء إلى علبة النظام');
    set('min', 'Minimise', 'تصغير');
    set('max', 'Maximise', 'تكبير');
    set('close', 'Close (Sahib stays in the tray)', 'إغلاق (يبقى صاحب في علبة النظام)');
  };
  labels();
  window.addEventListener('sahib:languagechange', labels);

  const search = () => { if (typeof focusGlobalSearch === 'function') { if (typeof goToAdkarCategories === 'function') goToAdkarCategories(); focusGlobalSearch(); } };
  bar.querySelector('#lx-search').onclick = search;
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k') { event.preventDefault(); search(); }
  });

  const act = {
    // Rust unloads the hidden page after a while to save memory (src-tauri/src/linux/unload.rs).
    tray: () => win?.hide().then(() => tauri.core.invoke('desktop_experiment', { action: 'hidden', snapshot: null })),
    min: () => win?.minimize(),
    max: () => win?.toggleMaximize(),
    close: () => win?.close(),
  };
  bar.querySelectorAll('[data-wc]').forEach(b => b.addEventListener('click', () => act[b.dataset.wc]?.().catch?.(err => console.warn('[shell]', err))));
  if (win) {
    const syncMax = async () => {
      const maxed = await win.isMaximized().catch(() => false);
      root.dataset.maximized = String(maxed);
      bar.querySelector('[data-wc="max"]').innerHTML = svg(maxed ? ICON.restore : ICON.max);
    };
    win.onResized(syncMax).catch(() => {});
    syncMax();
  }

  /* The page title follows the app's own (hidden) top bar title. */
  const crumb = bar.querySelector('#lx-crumb'), title = document.getElementById('topbar-title');
  const syncTitle = () => { const text = (title?.textContent || '').trim(); crumb.textContent = text ? text : ''; crumb.hidden = !text; };
  if (title) new MutationObserver(syncTitle).observe(title, { childList: true, characterData: true, subtree: true });
  syncTitle();

  /* ── Last page: remembered on every change, reopened at the next start ── */
  const LAST = 'sahib-linux-last-view';
  const openers = {
    'view-home': () => goHomeView(), 'view-practice': () => openPracticeView('today'), 'view-cats': () => goToAdkarCategories(),
    'view-prayer': () => openPrayerView(), 'view-hijri': () => openHijriView(), 'view-asma': () => openAsmaView(),
    'view-books': () => openBooksView(), 'view-tasbih': () => openTasbihView(),
  };
  if (typeof window.showView === 'function') {
    const show = window.showView;
    window.showView = function (id) {
      const result = show.apply(this, arguments);
      if (openers[id]) try { localStorage.setItem(LAST, id); } catch {}
      return result;
    };
  }
  let restored = false;
  const restore = async () => {
    if (restored) return; restored = true;
    try { await window.store?.whenReady?.(); } catch {}
    let id = null;
    try { id = localStorage.getItem(LAST); } catch {}
    if (!id || id === 'view-home' || !openers[id]) return;
    /* Only from the start page: a widget action or a restored session already chose where to go. */
    if (!document.getElementById('view-home')?.classList.contains('active')) return;
    try { openers[id](); } catch (err) { console.warn('[shell] restore failed', id, err); }
  };
  if (document.readyState === 'complete') setTimeout(restore, 300); else window.addEventListener('load', () => setTimeout(restore, 300));

  /* ── "Desktop colours" theme: KDE's colour scheme (kdeglobals), read by the Rust side ── */
  const VARS = ['--raw-bg', '--raw-bg-alt', '--raw-surface', '--raw-surface-raised', '--raw-surface-sunken', '--raw-text-primary', '--raw-text-secondary', '--raw-text-muted', '--raw-border', '--raw-border-subtle', '--raw-border-strong', '--color-accent', '--color-accent-text', '--color-on-accent', '--lx-side'];
  const hex = c => '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
  const mix = (a, b, w) => a.map((v, i) => Math.round(v * (1 - w) + b[i] * w));
  const lum = c => { const [r, g, b] = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  let palette = null, applying = false;
  async function loadPalette(){
    if (!tauri) return null;
    try { return await tauri.core.invoke('desktop_system_palette'); } catch (err) { console.warn('[shell] palette', err); return null; }
  }
  function clearPalette(){ for (const v of VARS) root.style.removeProperty(v); }
  function applyPalette(){
    if (root.dataset.theme !== 'desktop' || !palette) { clearPalette(); return; }
    const { window: w, view, text, textInactive, accent, accentText } = palette;
    const dark = lum(view) < 0.25;
    applying = true;
    if (window.SAHIB_THEME && window.SAHIB_THEME.state.mode !== (dark ? 'dark' : 'light')) window.SAHIB_THEME.apply({ mode: dark ? 'dark' : 'light' });
    applying = false;
    const set = (k, c) => root.style.setProperty(k, Array.isArray(c) ? hex(c) : c);
    set('--raw-bg', w); set('--raw-bg-alt', w); set('--lx-side', w);
    set('--raw-surface', view); set('--raw-surface-raised', mix(view, text, dark ? 0.04 : 0));
    set('--raw-surface-sunken', mix(w, text, 0.04));
    set('--raw-text-primary', text); set('--raw-text-secondary', textInactive); set('--raw-text-muted', mix(textInactive, view, 0.2));
    set('--raw-border', mix(view, text, 0.12)); set('--raw-border-subtle', mix(view, text, 0.07)); set('--raw-border-strong', mix(view, text, 0.24));
    set('--color-accent', accent); set('--color-accent-text', dark ? mix(accent, text, 0.2) : mix(accent, text, 0.35)); set('--color-on-accent', accentText);
  }
  new MutationObserver(async () => {
    if (applying) return;
    if (root.dataset.theme === 'desktop' && !palette) palette = await loadPalette();
    applyPalette();
  }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  /* A colour scheme change in System Settings shows up the next time the window gets focus. */
  window.addEventListener('focus', async () => { if (root.dataset.theme === 'desktop') { palette = await loadPalette(); applyPalette(); } });
})();
