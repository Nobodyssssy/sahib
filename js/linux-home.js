'use strict';
/* Linux desktop Today page ("Plasma native"): next prayer with a day line, the six times as a list,
   today's practice as rows, and what is coming up. Replaces renderHome() only when js/linux-shell.js
   marked the page as the Linux desktop; Windows and the web app keep their own home. */
(() => {
  if (!document.documentElement.classList.contains('linux-desktop') || typeof renderHome !== 'function') return;
  const ar = () => window.SAHIB_I18N?.language === 'ar';
  const t = (en, arabic) => ar() ? arabic : en;
  const NAMES = { Fajr: 'الفجر', Sunrise: 'الشروق', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء' };
  const ICONS = { Fajr: 'moon', Sunrise: 'sunrise', Dhuhr: 'sun', Asr: 'sun', Maghrib: 'sunset', Isha: 'moon' };
  const ORDER = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const ic = (name, size = 16) => typeof icon === 'function' ? icon(name, size) : '';
  const e = s => typeof esc === 'function' ? esc(s) : String(s ?? '');
  const hm = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  let tick = null, schedule = null;

  async function prayerData(){
    try {
      const { today, location } = await getToday();
      if (!today || !today.timings) return { location };
      const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
      const next = await getPrayerDay(tomorrow).catch(() => null);
      const times = ORDER.map(name => ({ name, date: _pwEventDate(today.date, today.timings[name], today.timezone) })).filter(p => p.date);
      return { location, today, next, times };
    } catch (err) {
      console.warn('[linux-home] prayer', err);
      return {};
    }
  }

  function adhkarProgress(key){
    const items = (typeof data !== 'undefined' ? data : []).filter(item => Array.isArray(item.categories) && item.categories.includes(key));
    const done = items.filter(item => (counters[ctrKey(item, key)] || 0) >= item.repeat).length;
    return { done, total: items.length };
  }

  function upcomingEvents(days = 30){
    const out = [];
    if (typeof getHijriParts !== 'function' || typeof getEventsForHijriDate !== 'function') return out;
    for (let i = 0; i < days && out.length < 2; i++) {
      const d = new Date(); d.setDate(d.getDate() + i);
      const p = getHijriParts(d);
      if (!p || !p.month) continue;
      for (const ev of getEventsForHijriDate(p.month, p.day, d) || []) {
        if (out.some(o => o.ev.id === ev.id)) continue;
        out.push({ ev, date: d, inDays: i });
      }
    }
    return out;
  }

  function practiceRow(iconName, title, sub, pct, actions = ''){
    return `<div class="lx-row">${'<span class="lx-ico">' + ic(iconName, 17) + '</span>'}<div class="lx-row-text"><b>${title}</b><span>${sub}</span>${pct === null ? '' : `<div class="lx-meter"><i style="width:${Math.round(pct)}%"></i></div>`}</div>${actions}</div>`;
  }

  const floatBtn = kind => typeof window.__TAURI__ !== 'undefined'
    ? `<button type="button" class="lx-btn lx-icon-btn" title="${t('Open in a floating window', 'فتح في نافذة عائمة')}" onclick="window.__TAURI__.core.invoke('desktop_open_float',{kind:'${kind}'}).catch(err=>toast(String(err),'alert'))">${ic('external-link', 15)}</button>` : '';

  async function render(){
    const host = $('home-body');
    if (!host) return;
    const now = new Date();
    const uiLocale = ar() ? 'ar' : 'en-GB';
    const dateLine = now.toLocaleDateString(uiLocale, { weekday: 'long', day: 'numeric', month: 'long' });
    const hijri = typeof getHijriParts === 'function' ? getHijriParts(now) : null;
    const hijriLine = hijri ? (ar() ? `${hijri.day} ${hijri.monthNameAr} ${hijri.year} هـ` : new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(now)) : '';
    const p = await prayerData();
    schedule = p.times ? _pwSchedule(p.today, p.next, now) : null;
    const locLabel = p.location ? (p.location.label || t('Saved coordinates', 'إحداثيات محفوظة')) : t('Choose location', 'اختر الموقع');

    const morning = adhkarProgress('sabah'), evening = adhkarProgress('masaa');
    let practice = null;
    try { if (typeof SahibPractice !== 'undefined' && SahibPractice.isReady()) practice = SahibPractice.getHomeSummary(); } catch {}
    const pDone = practice?.completed?.length || 0, pTotal = pDone + (practice?.due?.length || 0);
    let tasbih = null;
    try { if (typeof _loadTasbihState === 'function') { await _loadTasbihState(); tasbih = { count: tasbihState.count, target: _getTargetCount() }; } } catch {}
    let names = null;
    try { if (typeof loadMemorized === 'function' && typeof asmaSrsCounts === 'function') { await loadMemorized(); names = asmaSrsCounts(); } } catch {}
    const events = upcomingEvents();
    let reading = '';
    try { if (typeof renderHomeQuotePreviewHTML === 'function') reading = renderHomeQuotePreviewHTML(); } catch {}

    const nextBlock = schedule && schedule.next ? `
      <div class="lx-next-top">
        <div><div class="lx-eyebrow">${t('Next prayer', 'الصلاة القادمة')}</div>
          <div class="lx-next-name">${e(ar() ? NAMES[schedule.next.name] : schedule.next.name)} <span>${hm(schedule.next.date)}</span></div></div>
        <div class="lx-next-cd"><div class="lx-eyebrow">${t('in', 'بعد')}</div><output id="lx-countdown" dir="ltr">—</output></div>
      </div>
      <div class="lx-dayline" id="lx-dayline" aria-hidden="true"></div>`
      : `<div class="lx-empty"><b>${t('Set your location', 'حدّد موقعك')}</b><span>${t('Prayer times are calculated on this computer from your city or coordinates.', 'تُحسب مواقيت الصلاة على هذا الجهاز من مدينتك أو إحداثياتك.')}</span><div class="lx-actions"><button class="lx-btn lx-pri" onclick="openLocationPicker()">${t('Choose location', 'اختر الموقع')}</button><button class="lx-btn" onclick="openSettings('prayer')">${t('Prayer settings', 'إعدادات الصلاة')}</button></div></div>`;

    const list = p.times ? p.times.map(x => {
      const past = x.date <= now, isNext = schedule?.next && !schedule.next.tomorrow && schedule.next.name === x.name;
      return `<div class="lx-prow${isNext ? ' is-next' : past ? ' is-past' : ''}">${ic(ICONS[x.name], 16)}<span>${e(ar() ? NAMES[x.name] : x.name)}</span><time>${hm(x.date)}</time></div>`;
    }).join('') : `<p class="lx-muted">${t('No times yet.', 'لا مواقيت بعد.')}</p>`;

    const eveningOpen = now.getHours() >= 12;
    host.innerHTML = `
    <main class="lx-home" dir="${ar() ? 'rtl' : 'ltr'}">
      <header class="lx-head">
        <h1>${t('Today', 'اليوم')}</h1><span class="lx-muted">${e(dateLine)} · <bdi>${e(hijriLine)}</bdi></span>
        <span class="lx-grow"></span>
        <button class="lx-btn lx-ghost" onclick="openLocationPicker()">${ic('map-pin', 15)}${e(locLabel)}</button>
      </header>
      <div class="lx-grid lx-grid-next">
        <section class="lx-panel lx-next" aria-label="${t('Next prayer', 'الصلاة القادمة')}">${nextBlock}</section>
        <section class="lx-panel lx-plist" aria-label="${t('Prayer times', 'مواقيت الصلاة')}">${list}
          <button class="lx-link" onclick="openPrayerView()">${t('Timetable and day rhythm', 'الجدول وإيقاع اليوم')} ${ic('chevron-right', 13)}</button></section>
      </div>
      <div class="lx-grid lx-grid-two">
        <section class="lx-panel lx-list">
          <div class="lx-list-head"><h2>${t('Practice today', 'ورد اليوم')}</h2><span class="lx-muted">${morning.done >= morning.total && morning.total ? '✓ ' : ''}${t('Morning', 'الصباح')} · ${evening.done >= evening.total && evening.total ? '✓ ' : ''}${t('Evening', 'المساء')}</span></div>
          ${practiceRow('sunrise', t('Morning adhkar', 'أذكار الصباح'), `${morning.done} / ${morning.total}`, morning.total ? morning.done / morning.total * 100 : 0,
            `<button class="lx-btn${eveningOpen ? '' : ' lx-pri'}" onclick="startSessionFromCategory('sabah',event)">${t('Start', 'ابدأ')}</button>${floatBtn('adhkar:sabah')}`)}
          ${practiceRow('moon', t('Evening adhkar', 'أذكار المساء'), `${evening.done} / ${evening.total}${eveningOpen ? '' : ' · ' + t('from Asr', 'من العصر')}`, evening.total ? evening.done / evening.total * 100 : 0,
            `<button class="lx-btn${eveningOpen ? ' lx-pri' : ''}" onclick="startSessionFromCategory('masaa',event)">${t('Start', 'ابدأ')}</button>${floatBtn('adhkar:masaa')}`)}
          ${practiceRow('practice', t('Daily practice', 'الورد اليومي'), pTotal ? `${pDone} / ${pTotal}` : t('Choose your routines', 'اختر أورادك'), pTotal ? pDone / pTotal * 100 : null,
            `<button class="lx-btn" onclick="openPracticeView('today')">${pTotal ? t('Open', 'فتح') : t('Set up', 'إعداد')}</button>`)}
          ${practiceRow('beads', t('Tasbih', 'التسبيح'), tasbih ? `${tasbih.count} / ${tasbih.target}` : t('A moment of dhikr', 'لحظة ذكر'), tasbih ? Math.min(100, tasbih.count / Math.max(1, tasbih.target) * 100) : null,
            `<button class="lx-btn" onclick="openTasbihView()">${t('Open', 'فتح')}</button>${floatBtn('tasbih')}`)}
        </section>
        <section class="lx-panel lx-list">
          <div class="lx-list-head"><h2>${t('Coming up', 'قريباً')}</h2></div>
          ${events.map(({ ev, date, inDays }) => practiceRow(typeof EVENT_ICONS !== 'undefined' ? (EVENT_ICONS[ev.type] || 'calendar') : 'calendar',
            e(ar() ? ev.nameAr : (ev.nameEn || ev.nameAr)),
            inDays === 0 ? t('Today', 'اليوم') : inDays === 1 ? t('Tomorrow', 'غداً') : e(date.toLocaleDateString(uiLocale, { weekday: 'long', day: 'numeric', month: 'short' })),
            null, `<button class="lx-btn" onclick="openHijriEvent('${e(ev.id)}')">${t('Details', 'التفاصيل')}</button>`)).join('')
            || practiceRow('calendar', t('Hijri calendar', 'التقويم الهجري'), e(hijriLine), null, `<button class="lx-btn" onclick="openHijriView()">${t('Open', 'فتح')}</button>`)}
          ${names ? practiceRow('sparkles', t('99 Names', 'الأسماء الحسنى'),
            names.due ? t(`${names.due} to revise today · ${names.fresh} new`, `${names.due} للمراجعة اليوم · ${names.fresh} جديدة`) : t(`${names.fresh} new names ready`, `${names.fresh} أسماء جديدة`), null,
            `<button class="lx-btn${names.due ? ' lx-pri' : ''}" onclick="openAsmaView().then(()=>typeof startFlashcards==='function'&&startFlashcards())">${names.due ? t('Revise', 'راجع') : t('Learn', 'تعلّم')}</button>`) : ''}
          ${reading ? `<div class="lx-reading">${reading}</div>` : ''}
        </section>
      </div>
    </main>`;
    if (typeof injectHeaderIcons === 'function') setTimeout(() => injectHeaderIcons(), 0);
    paintDayline(p.times, now);
    clearInterval(tick);
    tick = setInterval(update, 1000);
    update();
  }

  /* 05:00–21:00 window keeps the day's prayers spread out; labels alternate above and below. */
  function paintDayline(times, now){
    const host = document.getElementById('lx-dayline');
    if (!host || !times) return;
    const day0 = new Date(now); day0.setHours(0, 0, 0, 0);
    const mins = d => (d - day0) / 60000;
    const lo = Math.min(300, mins(times[0].date) - 30), hi = Math.max(1260, mins(times[times.length - 1].date) + 30);
    const pos = m => Math.max(0, Math.min(100, (m - lo) / (hi - lo) * 100));
    const nowPos = pos(mins(now));
    host.innerHTML = `<span class="lx-dl-line"></span><span class="lx-dl-done" style="width:${nowPos}%"></span>`
      + times.map((x, i) => `<span class="lx-dl-pt${x.date <= now ? ' done' : ''}" style="left:${pos(mins(x.date))}%"></span><span class="lx-dl-lb${i % 2 ? ' up' : ''}" style="left:${pos(mins(x.date))}%">${e(ar() ? NAMES[x.name] : x.name)}</span>`).join('')
      + `<span class="lx-dl-now" style="left:${nowPos}%"></span>`;
  }

  function update(){
    const out = document.getElementById('lx-countdown');
    if (!out || !schedule?.next) { clearInterval(tick); return; }
    const ms = schedule.next.date - Date.now();
    if (ms <= 0) { render(); return; }
    out.textContent = formatCountdownDisplay(ms, {}).text;
  }

  window.renderHome = render;

  /* Prayer tab: the day rhythm (night thirds, forbidden times, Islamic midnight) sits under today's times. */
  if (typeof renderPrayerView === 'function') {
    const original = window.renderPrayerView;
    let rhythmRequest = 0;
    window.renderPrayerView = function () {
      const result = original.apply(this, arguments);
      if (typeof _prayerTab !== 'undefined' && _prayerTab !== 'today') return result;
      const body = document.getElementById('prayer-body');
      if (!body || typeof _computeDailyCycle !== 'function') return result;
      const request = ++rhythmRequest;
      (async () => {
        try {
          const { today } = await getToday();
          const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
          const nextDay = await getPrayerDay(tomorrow);
          if (request !== rhythmRequest || !today || !nextDay || !body.isConnected) return;
          body.querySelector('.lx-rhythm')?.remove();
          const section = document.createElement('section');
          section.className = 'lx-panel lx-rhythm';
          section.innerHTML = `<div class="lx-rhythm-body">${_renderDailyCycleHTML(_computeDailyCycle(today, nextDay), today, nextDay)}</div>`;
          body.append(section);
        } catch (err) { console.warn('[linux-home] rhythm', err); }
      })();
      return result;
    };
  }
})();
