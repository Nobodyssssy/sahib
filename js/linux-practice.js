'use strict';
/* Practice tab on the Linux desktop ("Practice" reference): the Today page becomes three columns on one screen.
   Left: today's rhythm (the app's own rows and actions) with filters. Middle: periodic and habit schedule
   (what is coming up, and with "Trackers" on, the interval practices such as Fitrah care). Right: progress
   analytics (7-day completion, monthly consistency, this week, reminders, a reflection). Trackers and Analytics
   are both off by default and switched from the page actions.
   The page is still drawn by js/views/practice.js; a MutationObserver re-parents its Today nodes after each draw, so
   every row action, the reminders, the settings, the form and the other tabs (Upcoming, Calendar, All practices)
   stay exactly as they were. Active only when js/linux-shell.js marked the page as the Linux desktop. */
(() => {
  if (!document.documentElement.classList.contains('linux-desktop')) return;
  const host = document.getElementById('practice-body'); if (!host) return;
  const AR = () => window.SAHIB_I18N?.language === 'ar';
  const t = (en, arabic) => AR() ? arabic : en;
  const PREF = 'sahib-practice-view';
  const prefs = Object.assign({ analytics: false, trackers: false }, (() => { try { return JSON.parse(localStorage.getItem(PREF)) || {}; } catch { return {}; } })());
  let filter = 'all', busy = false;
  const P = () => window.SahibPractice;
  const dkey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const pad = n => String(n).padStart(2, '0');
  const loc = () => AR() ? 'ar' : 'en-GB';

  /* Share of that day's scheduled practices that were done (skipped ones do not count); null when nothing was scheduled. */
  function pct(date) {
    const items = P().getDayAgenda(dkey(date)).filter(i => i.entry?.status !== 'skipped');
    if (!items.length) return null;
    return items.filter(i => i.entry?.status === 'done').length / items.length;
  }
  const title = p => esc(AR() ? (p.titleAr || p.title) : p.title);
  const sub = p => esc(AR() ? (p.titleAr ? p.title : '') : (p.titleAr || ''));

  function trackerRow(tk) {
    const p = tk.practice, id = esc(p.id), n = Math.abs(tk.daysLeft ?? 0);
    const status = tk.state === 'setup' ? t('Set a starting date', 'حدّد تاريخ البداية')
      : tk.state === 'overdue' ? t(`${n} day${n === 1 ? '' : 's'} beyond your limit`, `تجاوزت حدّك بـ ${n} يومًا`)
      : tk.state === 'due' ? t('Due today', 'موعده اليوم')
      : t(`Due in ${n} day${n === 1 ? '' : 's'}`, `بعد ${n} يومًا`);
    const last = tk.last ? ` · ${t('last', 'آخر مرة')} ${tk.last}` : '';
    const btn = tk.state === 'setup' ? `<button type="button" class="lx-btn" onclick="openPracticeDetail('${id}')">${t('Set date', 'حدّد')}</button>`
      : `<button type="button" class="lx-btn${tk.state === 'overdue' || tk.state === 'due' ? ' lx-pri' : ''}" onclick="practiceDone('${id}')">${tk.state === 'due' || tk.state === 'overdue' ? t('Complete', 'أتممت') : t('Mark done', 'تم')}</button>`;
    return `<div class="lxpr-row ${tk.state}"><div class="lxpr-row-t"><b>${title(p)}</b><span>${status}${esc(last)}</span></div><div class="lxpr-row-a"><button type="button" class="lx-link" onclick="openPracticeDetail('${id}')">${t('Details', 'التفاصيل')}</button>${btn}</div></div>`;
  }

  function middleHTML(snap) {
    const trackers = snap.trackers.filter(x => x.practice.enabled);
    const next = snap.next;
    const when = it => { const d = it.date, diff = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())) / 86400000);
      return diff === 1 ? t('Tomorrow', 'غدًا') : d.toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'short' }); };
    return `<section class="lx-panel lxpr-mid" aria-label="${t('Periodic and habit schedule', 'الجدول الدوري والعادات')}">
      <div class="lx-list-head"><h2>${prefs.trackers ? t('Periodic and habit schedule', 'الجدول الدوري والعادات') : t('Coming up', 'قريبًا')}</h2></div>
      ${prefs.trackers ? `<h3 class="lxpr-h3">${t('Cadences (every N days)', 'ممارسات دورية (كل عدة أيام)')}</h3>
      <div class="lxpr-rows">${trackers.length ? trackers.map(trackerRow).join('') : `<p class="lx-muted lxpr-pad">${t('No cadence practices are on. Turn some on in All practices (Fitrah care).', 'لا ممارسات دورية مفعّلة. فعّل منها من كل الممارسات (الفطرة).')}</p>`}</div>` : ''}
      <h3 class="lxpr-h3">${t('Weekly and monthly milestones', 'مواعيد أسبوعية وشهرية')}</h3>
      <div class="lxpr-rows">${next.length ? next.map(it => `<div class="lxpr-row"><div class="lxpr-row-t"><b>${title(it.practice)}</b><span>${esc(when(it))}</span></div><div class="lxpr-row-a"><button type="button" class="lx-btn" onclick="openPracticeDetail('${esc(it.practice.id)}')">${t('Details', 'التفاصيل')}</button></div></div>`).join('') : `<p class="lx-muted lxpr-pad">${t('No dated practices ahead.', 'لا ممارسات مؤرّخة قادمة.')}</p>`}</div>
      <div class="lxpr-foot"><button type="button" class="lx-link" onclick="showPracticeUpcoming()">${t('All upcoming dates', 'كل المواعيد القادمة')} →</button><button type="button" class="lx-link" onclick="showPracticeTab('calendar')">${t('Open the planner', 'فتح المخطط')} →</button></div>
    </section>`;
  }

  function analyticsHTML(reminders) {
    const today = new Date(), days = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(today); d.setDate(today.getDate() - i); days.push({ d, p: pct(d) }); }
    let sum = 0, cnt = 0;
    for (let i = 0; i < 30; i++) { const d = new Date(today); d.setDate(today.getDate() - i); const v = pct(d); if (v != null) { sum += v; cnt++; } }
    const month = cnt ? Math.round(sum / cnt * 100) : null, C = 2 * Math.PI * 34;
    const ini = AR() ? ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'] : ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const bars = days.map(x => `<div class="lxpr-bar${x.d.toDateString() === today.toDateString() ? ' today' : ''}" title="${esc(x.d.toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'short' }))}: ${x.p == null ? '—' : Math.round(x.p * 100) + '%'}"><i style="height:${x.p == null ? 4 : Math.max(6, Math.round(x.p * 100))}%"></i><span>${ini[x.d.getDay()]}</span></div>`).join('');
    const mon = new Date(today); mon.setDate(today.getDate() - ((today.getDay() + 6) % 7));
    const wk = Array.from({ length: 7 }, (_, i) => { const d = new Date(mon); d.setDate(mon.getDate() + i); const v = d <= today ? pct(d) : null, isToday = d.toDateString() === today.toDateString();
      return `<button type="button" class="lxpr-day${isToday ? ' today' : ''}" onclick="practiceSelectDate('${dkey(d)}')" aria-label="${esc(d.toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' }))}"><span>${esc(d.toLocaleDateString(loc(), { weekday: 'short' }))}</span><b>${d.getDate()}</b><em>${v == null ? '' : Math.round(v * 100) + '%'}</em></button>`; }).join('');
    let quote = ''; try { if (typeof renderHomeQuotePreviewHTML === 'function') quote = renderHomeQuotePreviewHTML(); } catch {}
    return `<aside class="lxpr-side" aria-label="${t('Progress analytics', 'تحليل التقدّم')}">
      <section class="lx-panel"><div class="lx-list-head"><h2>${t('Completion overview', 'نظرة على الإنجاز')}</h2></div>
        <div class="lxpr-over"><div><div class="lx-muted lxpr-cap">${t('Last 7 days', 'آخر ٧ أيام')}</div><div class="lxpr-bars">${bars}</div></div>
          <div class="lxpr-ring"><div class="lx-muted lxpr-cap">${t('30-day consistency', 'الاستمرار خلال ٣٠ يومًا')}</div><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" class="bg"/><circle cx="40" cy="40" r="34" class="fg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - (month || 0) / 100)).toFixed(1)}" transform="rotate(-90 40 40)"/></svg><b>${month == null ? '—' : month + '%'}</b></div></div>
        <p class="lx-muted lxpr-pad">${t('Share of each day\'s scheduled practices you completed. Set-aside practices do not count against you.', 'نسبة ما أتممته من ممارسات كل يوم. المؤجّلة لا تُحتسب عليك.')}</p></section>
      <section class="lx-panel"><div class="lx-list-head"><h2>${t('This week', 'هذا الأسبوع')}</h2></div><div class="lxpr-week">${wk}</div></section>
      <section class="lx-panel lxpr-rem"><div class="lx-list-head"><h2>${t('Reminders and alerts', 'التذكيرات والتنبيهات')}</h2></div><div class="lxpr-rem-body">${reminders ? reminders.innerHTML : ''}</div></section>
      ${quote ? `<section class="lx-panel"><div class="lx-list-head"><h2>${t('Reflection', 'تأمل')}</h2></div><div class="lx-reading lxpr-pad">${quote}</div></section>` : ''}
    </aside>`;
  }

  function applyFilter() {
    const rows = host.querySelectorAll('.pr-rhythm .pr-row');
    rows.forEach(r => {
      const p = P().getPractice(r.dataset.practiceId), open = r.classList.contains('is-open'), done = r.classList.contains('is-done');
      const habit = !!p && (p.schedule?.type === 'interval' || p.category === 'fitrah' || p.category === 'personal');
      const sunnah = !!p && (p.status === 'sunnah' || p.status === 'recommended');
      r.hidden = filter === 'all' ? false : filter === 'due' ? !open : filter === 'done' ? !done : filter === 'habits' ? !habit : !sunnah;
    });
    host.querySelectorAll('.pr-rhythm .pr-slot').forEach(s => { s.hidden = filter !== 'all' && ![...s.querySelectorAll('.pr-row')].some(r => !r.hidden); });
    host.querySelectorAll('.pr-rhythm .pr-marker').forEach(m => { m.hidden = filter !== 'all'; });
    host.querySelectorAll('.lxpr-chips button').forEach(b => { const on = b.dataset.f === filter; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
  }
  window.lxprFilter = f => { filter = f; applyFilter(); };
  window.lxprPref = k => { prefs[k] = !prefs[k]; try { localStorage.setItem(PREF, JSON.stringify(prefs)); } catch {} P().render(); };

  function transform() {
    const layout = host.querySelector('.pr-layout'); if (!layout || busy || host.querySelector('.lxpr') || !P()?.isReady()) return;
    busy = true;
    try {
      const rhythm = layout.querySelector('.pr-rhythm'), margin = layout.querySelector('.pr-margin'); if (!rhythm) return;
      const sections = margin ? [...margin.querySelectorAll(':scope > section')] : [];
      const reminders = sections.filter(s => !s.classList.contains('pr-tracker')).slice(-1)[0] || null;
      const snap = P().getTodaySnapshot();
      const root = document.createElement('div');
      root.className = 'lxpr' + (prefs.analytics ? '' : ' no-side');
      root.dir = AR() ? 'rtl' : 'ltr';
      const chip = (f, label) => `<button type="button" data-f="${f}" aria-pressed="${filter === f}" class="lx-chip${filter === f ? ' on' : ''}" onclick="lxprFilter('${f}')">${label}</button>`;
      const chips = document.createElement('div');
      chips.className = 'lxpr-chips';
      chips.innerHTML = chip('all', t('All', 'الكل')) + chip('due', t('Due', 'المستحقة')) + chip('done', t('Done', 'المنجزة')) + chip('habits', t('Habits', 'العادات')) + chip('sunnah', t('Sunnah', 'السنن'));
      const prog = rhythm.querySelector('.pr-progress');
      (prog || rhythm.querySelector('.pr-rhythm-head')).after(chips);
      root.appendChild(rhythm);
      root.insertAdjacentHTML('beforeend', middleHTML(snap));
      if (prefs.analytics) root.insertAdjacentHTML('beforeend', analyticsHTML(reminders));
      else if (reminders) { const w = document.createElement('section'); w.className = 'lx-panel lxpr-rem'; w.appendChild(reminders); root.appendChild(w); }
      layout.replaceWith(root);
      /* Analytics switch next to the page actions. */
      const actions = host.querySelector('.pr-actions');
      const sw = (k, en, ar) => `<button type="button" class="lxa-sw lxpr-sw ${prefs[k] ? 'on' : ''}" role="switch" aria-checked="${prefs[k]}" onclick="lxprPref('${k}')">${t(en, ar)} <i>${prefs[k] ? t('On', 'تشغيل') : t('Off', 'إيقاف')}</i></button>`;
      if (actions && !actions.querySelector('.lxpr-sw')) actions.insertAdjacentHTML('afterbegin', sw('trackers', 'Trackers', 'المتتبّعات') + sw('analytics', 'Analytics', 'التحليل'));
      applyFilter();
    } catch (err) { console.warn('[linux-practice]', err); }
    finally { busy = false; }
  }
  new MutationObserver(() => transform()).observe(host, { childList: true, subtree: false });
  transform();
})();
