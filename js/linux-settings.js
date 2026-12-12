'use strict';
/* Settings on the Linux desktop ("Settings" reference): a full page next to the sidebar instead of a pop-up.
   Left: category cards with icon and a one-line description. Right: the category's sections as cards, with a
   search box that filters the sections of the open category. js/settings.js still draws every section and wires
   every control; this file only decorates the tabs, adds the search, and closes the page when another
   section is chosen in the sidebar. Active only when js/linux-shell.js marked the page as the Linux desktop. */
(() => {
  if (!document.documentElement.classList.contains('linux-desktop') || typeof openSettings !== 'function') return;
  /* The settings overlay sits at the end of the page, after the scripts: wait for it. */
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
  function init() {
  const ov = document.getElementById('ov-settings'); if (!ov) return;
  const AR = () => window.SAHIB_I18N?.language === 'ar';
  const t = (en, arabic) => AR() ? arabic : en;
  const ic = (n, s = 18) => typeof icon === 'function' ? icon(n, s) : '';
  const META = {
    appearance: ['sliders', () => t('Theme, accent colour, font and sidebar', 'السمة واللون والخط والشريط الجانبي')],
    prayer: ['compass', () => t('Location, calculation method, adjustments, CSV', 'الموقع وطريقة الحساب والتعديلات')],
    alerts: ['bell', () => t('Adhan, reminders and notifications', 'الأذان والتذكيرات والإشعارات')],
    data: ['download', () => t('Backup, restore and storage', 'النسخ الاحتياطي والتخزين')],
    diagnostics: ['list', () => t('Sources, caches and what the app is doing', 'المصادر والذاكرة المؤقتة وحالة التطبيق')],
    about: ['info', () => t('Privacy, sources and licences', 'الخصوصية والمصادر والتراخيص')],
    desktop: ['settings', () => t('Tray, autostart, panel widget, desktop alerts', 'علبة النظام والبدء التلقائي والأداة')],
  };
  const ICON_FALLBACK = 'settings';

  function decorateTabs() {
    document.querySelectorAll('#settings-tabs .settings-tab').forEach(b => {
      const key = b.dataset.settingsTab, meta = META[key] || [ICON_FALLBACK, () => ''];
      let label = b.querySelector('.lxs-tab-t');
      if (!label) {
        const text = b.textContent.trim();
        b.innerHTML = `<span class="lxs-tab-ico">${ic(meta[0])}</span><span class="lxs-tab-t"><b></b><em></em></span>`;
        b.querySelector('b').textContent = text;
      }
      b.querySelector('b').dataset.base = b.querySelector('b').dataset.base || b.querySelector('b').textContent;
      b.querySelector('em').textContent = meta[1]();
    });
  }

  /* Search box in the header; filters the open category's sections. */
  function injectSearch() {
    const head = ov.querySelector('.settings-head'); if (!head || head.querySelector('.lxs-search')) return;
    const label = document.createElement('label');
    label.className = 'lxs-search';
    label.innerHTML = `${ic('search', 15)}<input type="search" id="lxs-search-input" autocomplete="off" aria-label="${t('Search settings in this category', 'ابحث في إعدادات هذا القسم')}" placeholder="${t('Search in this category…', 'ابحث في هذا القسم…')}">`;
    head.insertBefore(label, head.querySelector('.btn-close'));
    label.querySelector('input').addEventListener('input', applyFilter);
  }
  function applyFilter() {
    const q = (document.getElementById('lxs-search-input')?.value || '').trim().toLowerCase();
    const body = document.getElementById('settings-body'); if (!body) return;
    body.querySelector('.lxs-nomatch')?.remove();
    const sections = [...body.querySelectorAll('.settings-section')];
    let shown = 0;
    sections.forEach(s => { const hit = !q || s.textContent.toLowerCase().includes(q); s.hidden = !hit; if (hit) shown++; });
    if (q && sections.length && !shown) {
      const p = document.createElement('p'); p.className = 'lxs-nomatch lx-muted'; p.textContent = t('Nothing in this category matches. Try another category.', 'لا شيء في هذا القسم يطابق بحثك. جرّب قسمًا آخر.');
      body.appendChild(p);
    }
  }

  /* Re-apply after each body render (tab switch, language change, refresh). */
  new MutationObserver(() => { requestAnimationFrame(applyFilter); }).observe(document.getElementById('settings-body'), { childList: true });
  new MutationObserver(decorateTabs).observe(document.getElementById('settings-tabs'), { childList: true });
  const origSet = window.setSettingsTab;
  window.setSettingsTab = function () { const i = document.getElementById('lxs-search-input'); if (i) i.value = ''; return origSet.apply(this, arguments); };
  const origOpen = window.openSettings;
  window.openSettings = function () { const r = origOpen.apply(this, arguments); decorateTabs(); injectSearch(); document.documentElement.classList.add('lx-settings-open'); return r; };
  const origClose = window.closeSettings;
  window.closeSettings = function () { const r = origClose.apply(this, arguments); document.documentElement.classList.remove('lx-settings-open'); const i = document.getElementById('lxs-search-input'); if (i) i.value = ''; return r; };
  window.addEventListener('sahib:languagechange', () => { decorateTabs(); const i = document.getElementById('lxs-search-input'); if (i) { i.placeholder = t('Search in this category…', 'ابحث في هذا القسم…'); } });

  /* The sidebar stays usable beside the page: choosing another section closes Settings first. */
  document.addEventListener('click', e => {
    const item = e.target.closest?.('.app-sidebar .side-nav-item'); if (!item || !ov.classList.contains('open')) return;
    if (item.dataset.nav === 'settings') return;
    closeSettings();
  }, true);
  /* Menu width: icons only, or icon and name. */
  const MENU = 'sahib-settings-menu';
  const compact = () => { try { return localStorage.getItem(MENU) === 'icons'; } catch { return false; } };
  function applyMenu() {
    const on = compact();
    ov.classList.toggle('lxs-compact', on);
    const b = document.getElementById('lxs-menu-toggle');
    if (b) {
      b.setAttribute('aria-pressed', String(on));
      b.title = b.ariaLabel = on ? t('Show category names', 'إظهار أسماء الأقسام') : t('Show icons only', 'إظهار الأيقونات فقط');
      b.innerHTML = ic(on ? 'chevron-right' : 'chevron-left', 16) + (on ? '' : `<span>${t('Collapse', 'طيّ')}</span>`);
    }
    document.querySelectorAll('#settings-tabs .settings-tab').forEach(x => { const base = x.querySelector('b')?.dataset.base || x.textContent.trim(); x.title = on ? base : ''; });
  }
  function injectMenuToggle() {
    const tabs = document.getElementById('settings-tabs'); if (!tabs || document.getElementById('lxs-menu-toggle')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'lxs-menu-toggle'; b.className = 'lxs-menu-toggle';
    b.addEventListener('click', () => { try { localStorage.setItem(MENU, compact() ? 'full' : 'icons'); } catch {} applyMenu(); });
    tabs.after(b);
    ov.querySelector('.settings-modal').append(b);
  }
  injectMenuToggle(); applyMenu();
  new MutationObserver(applyMenu).observe(document.getElementById('settings-tabs'), { childList: true });
  window.addEventListener('sahib:languagechange', applyMenu);
  decorateTabs(); injectSearch(); applyMenu();
  }
})();
