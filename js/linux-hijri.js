'use strict';
/* Hijri tab on the Linux desktop ("Hijri" reference): a dual-date month calendar (Gregorian day large, Hijri day
   small) with event chips, and on the right the Islamic events of the month, the fasting schedule with a
   countdown to Ramadan, and the next Jumu'ah. Replaces renderHijriCalendar() only; month navigation, the event
   modal and the data (js/hijri-calendar.js, js/hijri-events.js) are the app's own.
   Active only when js/linux-shell.js marked the page as the Linux desktop. */
(() => {
  if (!document.documentElement.classList.contains('linux-desktop') || typeof renderHijriCalendar !== 'function') return;
  const AR = () => window.SAHIB_I18N?.language === 'ar';
  const t = (en, arabic) => AR() ? arabic : en;
  const FASTING = new Set(['white-days', 'monday-thursday', 'ashura', 'arafah', 'first-ten-muharram']);
  const RECURRING = new Set(['jumuah', 'monday-thursday']);
  let view = 'all';   /* all | events | fasting */
  /* Two optional panels, set from the toolbar: fasting tracking (off by default) and the "important dates" card. */
  const PREF = 'sahib-hijri-view', LOG = 'sahib-fasting-log';
  const prefs = Object.assign({ track: false, dates: true }, (() => { try { return JSON.parse(localStorage.getItem(PREF)) || {}; } catch { return {}; } })());
  const readLog = () => { try { return new Set(JSON.parse(localStorage.getItem(LOG)) || []); } catch { return new Set(); } };
  const dkey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  let placeLabel = '';
  try { getLocation().then(l => { if (l && l.label) { placeLabel = l.label; if (document.querySelector('.lxh')) renderHijriCalendar(); } }).catch(() => {}); } catch {}
  const ic = (n, s = 14) => typeof icon === 'function' ? icon(n, s) : '';
  const loc = () => AR() ? 'ar' : 'en-GB';
  const fmt = (d, o) => d.toLocaleDateString(loc(), o);
  const arDigits = n => String(n).replace(/\d/g, x => '٠١٢٣٤٥٦٧٨٩'[x]);
  const name = ev => AR() ? ev.nameAr : (ev.nameEn || ev.nameAr);
  const monthName = m => (AR() ? HIJRI_MONTHS_NAMES_AR : HIJRI_MONTHS_NAMES_EN)[m - 1];

  /* The app's matcher also handles single days and day lists; add "from..to" ranges. */
  function eventsOn(month, day, date) {
    const out = getEventsForHijriDate(month, day, date).slice();
    for (const ev of HIJRI_EVENTS) {
      const d = ev.hijriDate;
      if (d && d.from != null && d.to != null && d.month === month && day >= d.from && day <= d.to && !out.includes(ev)) out.push(ev);
    }
    return out;
  }
  const chipClass = ev => FASTING.has(ev.id) ? 'fast' : ev.type === 'major' ? 'major' : ev.type === 'sacred' ? 'sacred' : ev.type === 'weekly' ? 'weekly' : 'other';
  const visible = ev => view === 'all' ? true : view === 'fasting' ? FASTING.has(ev.id) : !RECURRING.has(ev.id) && !FASTING.has(ev.id);

  function cellsFor(grid) {
    const real = grid.days.filter(d => !d.isEmpty);
    if (!real.length) return [];
    const first = real[0].gregorian, lead = (first.getDay() + 6) % 7;   /* Monday first */
    const cells = [];
    for (let i = lead; i > 0; i--) { const g = new Date(first); g.setDate(g.getDate() - i); cells.push({ spill: true, g }); }
    real.forEach(d => cells.push({ d, g: d.gregorian }));
    const last = real[real.length - 1].gregorian;
    for (let n = 1; cells.length % 7; n++) { const g = new Date(last); g.setDate(g.getDate() + n); cells.push({ spill: true, g }); }
    return cells;
  }

  function cellHTML(c, grid, idx) {
    const h = c.d ? { day: c.d.day, month: grid.month } : getHijriFromGregorian(c.g);
    const today = c.d && c.d.isToday;
    const events = c.d ? (eventsOn(grid.month, c.d.day, c.g)).filter(visible) : [];
    const hij = h ? (AR() ? `${arDigits(h.day)} ${monthName(h.month)}` : `${h.day} ${monthName(h.month).split(' ')[0].replace("'", '’')}`) : '';
    const chips = events.slice(0, 2).map(ev => `<span class="lxh-chip ${chipClass(ev)}" title="${esc(name(ev))}">${ic(EVENT_ICONS[ev.type] || 'calendar', 11)}<span>${esc(name(ev))}</span></span>`).join('') + (events.length > 2 ? `<span class="lxh-more">+${events.length - 2}</span>` : '');
    const fastDay = c.d && events.some(ev => FASTING.has(ev.id));
    const key = dkey(c.g), done = fastDay && prefs.track && readLog().has(key);
    const check = fastDay && prefs.track ? `<button type="button" class="lxh-fast${done ? ' on' : ''}" role="checkbox" aria-checked="${!!done}" title="${t('Mark as fasted', 'تم الصيام')}" onclick="event.stopPropagation();lxhFast('${key}')">${done ? '✓' : ''}</button>` : '';
    const open = c.spill ? '<div class="lxh-cell spill" aria-hidden="true">' : `<div class="lxh-cell${today ? ' today' : ''}${c.g.getDay() === 5 ? ' fri' : ''}" role="button" tabindex="0" onclick="lxhDay(${idx})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();lxhDay(${idx})}" aria-label="${esc(fmt(c.g, { weekday: 'long', day: 'numeric', month: 'long' }))}, ${hij}${events.length ? ': ' + esc(events.map(name).join(', ')) : ''}">`;
    return `${open}<span class="lxh-top"><b>${c.g.getDate()}</b>${today ? `<em>${t('Today', 'اليوم')}</em>` : ''}<span class="lxh-h" ${AR() ? '' : 'dir="rtl" lang="ar"'}>${AR() ? hij : (h ? `${arDigits(h.day)} ${HIJRI_MONTHS_NAMES_AR[h.month - 1]}` : '')}</span></span><span class="lxh-chips">${chips}</span>${check}</div>`;
  }

  /* ── Right column ── */
  function monthEvents(grid) {
    const map = new Map();
    grid.days.filter(d => !d.isEmpty).forEach(d => eventsOn(grid.month, d.day, d.gregorian).forEach(ev => {
      if (RECURRING.has(ev.id)) return;
      const e = map.get(ev.id) || { ev, days: [], dates: [] }; e.days.push(d.day); e.dates.push(d.gregorian); map.set(ev.id, e);
    }));
    return [...map.values()];
  }
  const range = a => a.length === 1 ? String(a[0]) : (a[a.length - 1] - a[0] === a.length - 1 ? `${a[0]}–${a[a.length - 1]}` : a.join(', '));
  const gRange = ds => { const f = d => fmt(d, { day: 'numeric', month: 'short' }); return ds.length === 1 ? f(ds[0]) : `${f(ds[0])} – ${f(ds[ds.length - 1])}`; };

  function eventsPanel(grid) {
    const list = monthEvents(grid), now = new Date(); now.setHours(0, 0, 0, 0);
    const rows = list.map(({ ev, days, dates }) => {
      const active = dates.some(d => d.toDateString() === new Date().toDateString());
      const past = dates[dates.length - 1] < now;
      return `<div class="lxh-erow ${chipClass(ev)}${past ? ' past' : ''}"><div><b>${range(days)} ${esc(monthName(grid.month))} — ${esc(name(ev))}</b><span>${active ? t('Today', 'اليوم') + ' · ' : ''}${esc(gRange(dates))}</span></div><button type="button" class="lx-btn" onclick="openHijriEvent('${ev.id}')">${active ? t('Active', 'جارٍ') : t('Details', 'التفاصيل')}</button></div>`;
    }).join('') || `<p class="lx-muted lxh-pad">${t('No listed events this month.', 'لا أحداث مدرجة هذا الشهر.')}</p>`;
    return `<section class="lx-panel"><div class="lx-list-head"><h2>${t('Islamic events in', 'أحداث')} ${esc(monthName(grid.month))} ${grid.year}</h2></div><div class="lxh-list">${rows}</div></section>`;
  }

  function ramadanCountdown() {
    const today = getTodayHijri(); if (!today) return null;
    const year = today.month > 9 || (today.month === 9 && today.day > 1) ? today.year + 1 : today.year;
    const g = gregorianFromHijri(year, 9, 1); if (!g) return null;
    const a = new Date(); a.setHours(0, 0, 0, 0); g.setHours(0, 0, 0, 0);
    return { days: Math.round((g - a) / 86400000), year, g };
  }

  function trackBadge(dates) {
    if (!prefs.track || !dates.length) return '';
    const log = readLog(), n = dates.filter(d => log.has(dkey(d))).length;
    return `<div class="lxh-track" title="${t('Days you marked as fasted', 'الأيام التي صمتها')}"><span>${t('Tracked', 'المتابَع')} ${n}/${dates.length}</span><i><b style="width:${Math.round(n / dates.length * 100)}%"></b></i></div>`;
  }

  function fastingPanel(grid) {
    const days = grid.days.filter(d => !d.isEmpty);
    const mt = days.filter(d => d.events.some(e => e.id === 'monday-thursday'));
    const wd = monthEvents(grid).find(e => e.ev.id === 'white-days');
    const other = monthEvents(grid).filter(e => FASTING.has(e.ev.id) && e.ev.id !== 'white-days');
    const rc = ramadanCountdown();
    const row = (title, sub, extra = '') => `<div class="lxh-frow"><div><b>${title}</b><span>${sub}</span></div>${extra}</div>`;
    const rows = [
      row(t('Monday and Thursday fasts', 'صيام الاثنين والخميس'), `${mt.length} ${t('days in', 'يومًا في')} ${esc(monthName(grid.month))}`, trackBadge(mt.map(d => d.gregorian))),
      wd ? row(`${t('Ayyam al-Bid', 'الأيام البيض')} (${range(wd.days)} ${esc(monthName(grid.month))})`, `${wd.days.length} ${t('days', 'أيام')} · ${esc(gRange(wd.dates))}`, `${trackBadge(wd.dates)}<button type="button" class="lx-btn" onclick="openHijriEvent('white-days')">${t('Details', 'التفاصيل')}</button>`) : '',
      ...other.map(e => row(`${esc(name(e.ev))} (${range(e.days)} ${esc(monthName(grid.month))})`, esc(gRange(e.dates)), `<button type="button" class="lx-btn" onclick="openHijriEvent('${e.ev.id}')">${t('Details', 'التفاصيل')}</button>`)),
      rc ? row(t('Countdown to Ramadan', 'العدّ التنازلي لرمضان'), `${rc.days} ${t('days until Ramadan', 'يومًا حتى رمضان')} ${rc.year} ${t('AH', 'هـ')} (${t('approx.', 'تقريبًا')} ${esc(fmt(rc.g, { day: 'numeric', month: 'long', year: 'numeric' }))})`) : '',
    ].join('');
    return `<section class="lx-panel"><div class="lx-list-head"><h2>${t('Fasting schedule', 'جدول الصيام')} (${esc(monthName(grid.month))} ${grid.year})</h2></div><div class="lxh-list">${rows}</div></section>`;
  }

  function datesPanel(grid) {
    const d = new Date(); const toFri = (5 - d.getDay() + 7) % 7; const fri = new Date(d); fri.setDate(d.getDate() + toFri);
    const hj = getHijriFromGregorian(fri);
    const row = (title, sub) => `<div class="lxh-frow"><div><b>${title}</b><span>${sub}</span></div></div>`;
    const today0 = new Date(); today0.setHours(0, 0, 0, 0);
    const next = monthEvents(grid).map(e => ({ ev: e.ev, date: e.dates.find(x => x >= today0) })).filter(e => e.date).sort((a, b) => a.date - b.date)[0];
    const place = placeLabel ? ` ${t('near', 'قرب')} ${esc(placeLabel.split(',')[0])}` : '';
    const rows = [
      row(t("Jumu'ah prayer", 'صلاة الجمعة'), `${esc(fmt(fri, { weekday: 'long', day: 'numeric', month: 'long' }))}${hj ? ' · ' + (AR() ? arDigits(hj.day) : hj.day) + ' ' + esc(monthName(hj.month)) : ''}`),
      next ? row(esc(name(next.ev)), `${esc(fmt(next.date, { weekday: 'long', day: 'numeric', month: 'long' }))} · ${Math.round((next.date - today0) / 86400000) === 0 ? t('today', 'اليوم') : t(`in ${Math.round((next.date - today0) / 86400000)} days`, `بعد ${Math.round((next.date - today0) / 86400000)} يومًا`)}`) : '',
    ].join('');
    return `<section class="lx-panel"><div class="lx-list-head"><h2>${t('Important dates', 'تواريخ مهمة')}${place}</h2></div><div class="lxh-list">${rows}</div></section>`;
  }

  /* ── Page ── */
  window.renderHijriCalendar = function () {
    const host = $('hijri-body'); if (!host) return;
    const grid = buildHijriMonthGrid(_hijriYear, _hijriMonth), real = grid.days.filter(d => !d.isEmpty);
    window._hijriGrid = grid;
    const cells = cellsFor(grid), now = new Date(), todayH = getTodayHijri();
    const gSpan = real.length ? (() => { const a = real[0].gregorian, b = real[real.length - 1].gregorian; return a.getMonth() === b.getMonth() ? fmt(a, { month: 'long', year: 'numeric' }) : `${fmt(a, { month: 'short' })} – ${fmt(b, { month: 'short', year: 'numeric' })}`; })() : '';
    const wk = AR() ? ['الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const tab = (k, label) => `<button type="button" class="lxa-sw ${view === k ? 'on' : ''}" aria-pressed="${view === k}" onclick="lxhView('${k}')">${label}</button>`;
    window._lxhCells = cells;
    host.innerHTML = `<div class="lxh" dir="${AR() ? 'rtl' : 'ltr'}">
      <header class="lxh-head">
        <div><h1>${t('Hijri calendar and Islamic events', 'التقويم الهجري والمناسبات')} · ${esc(monthName(grid.month))} ${grid.year} ${t('AH', 'هـ')} · ${esc(gSpan)}</h1>
          <div class="lx-muted lxh-sub">${ic('calendar', 14)} ${t('Today', 'اليوم')}: ${esc(fmt(now, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}${todayH ? ' · ' + (AR() ? arDigits(todayH.day) : todayH.day) + ' ' + esc(monthName(todayH.month)) + ' ' + todayH.year : ''}</div></div>
      </header>
      <div class="lxh-bar">
        <div class="lxh-nav"><button class="prayer-nav-btn" onclick="hijriPrevMonth()" aria-label="${t('Previous month', 'الشهر السابق')}">${ic(navChevron('prev'), 16)}</button><b>${esc(gSpan)} / ${esc(monthName(grid.month))} ${grid.year}</b><button class="prayer-nav-btn" onclick="hijriNextMonth()" aria-label="${t('Next month', 'الشهر التالي')}">${ic(navChevron('next'), 16)}</button><button class="lx-btn" onclick="hijriGoToday()">${t('Today', 'اليوم')}</button></div>
        <div class="lxh-tabs" role="group" aria-label="${t('Show', 'عرض')}">${tab('all', t('All', 'الكل'))}${tab('events', t('Islamic events', 'المناسبات'))}${tab('fasting', t('Fasting days', 'أيام الصيام'))}</div>
        <div class="lxh-tabs"><button type="button" class="lxa-sw ${prefs.track ? 'on' : ''}" role="switch" aria-checked="${prefs.track}" onclick="lxhPref('track')">${t('Fasting tracking', 'متابعة الصيام')} <i>${prefs.track ? t('On', 'تشغيل') : t('Off', 'إيقاف')}</i></button><button type="button" class="lxa-sw ${prefs.dates ? 'on' : ''}" role="switch" aria-checked="${prefs.dates}" onclick="lxhPref('dates')">${t('Important dates', 'تواريخ مهمة')} <i>${prefs.dates ? t('On', 'تشغيل') : t('Off', 'إيقاف')}</i></button></div>
        <button class="lx-btn" onclick="window.print()">${ic('list', 14)} ${t('Print', 'طباعة')}</button>
      </div>
      <div class="lxh-grid2">
        <section class="lx-panel lxh-cal" aria-label="${t('Month calendar', 'تقويم الشهر')}">
          <div class="lxh-wk">${wk.map((w, i) => `<div class="${i === 4 ? 'fri' : ''}">${w}</div>`).join('')}</div>
          <div class="lxh-days">${cells.map((c, i) => cellHTML(c, grid, i)).join('')}</div>
        </section>
        <div class="lxh-side">${eventsPanel(grid)}${fastingPanel(grid)}${prefs.dates ? datesPanel(grid) : ''}</div>
      </div></div>`;
  };
  window.lxhPref = k => { prefs[k] = !prefs[k]; try { localStorage.setItem(PREF, JSON.stringify(prefs)); } catch {} renderHijriCalendar(); };
  window.lxhFast = key => {
    const log = readLog(); if (log.has(key)) log.delete(key); else log.add(key);
    try { localStorage.setItem(LOG, JSON.stringify([...log])); } catch {}
    renderHijriCalendar();
  };
  window.lxhView = v => { view = v; renderHijriCalendar(); };
  window.lxhDay = i => {
    const c = window._lxhCells?.[i]; if (!c || !c.d) return;
    const evs = eventsOn(window._hijriGrid.month, c.d.day, c.g).filter(visible);
    if (evs.length) openHijriEvent(evs[0].id);
  };
  window.addEventListener('sahib:languagechange', () => { if (document.querySelector('.lxh')) renderHijriCalendar(); });
})();
