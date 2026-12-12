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
  let tick = null, schedule = null, homeFilter = 'all';
  function applyHomeFilter(){
    document.querySelectorAll('#lx-home-rows .lx-row').forEach(r => { r.hidden = homeFilter !== 'all' && r.dataset.g !== homeFilter; });
  }
  window.lxHomeFilter = g => {
    homeFilter = g;
    document.querySelectorAll('.lx-home-chips .lx-chip').forEach(c => { const on = c.getAttribute('onclick').includes(`'${g}'`); c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); });
    applyHomeFilter();
  };
  window.lxHomeTasbih = async () => { await _loadTasbihState(); await tasbihPlus(); render(); };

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

    const mmss = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
    const timing = name => p.today?.timings?.[name] ? String(p.today.timings[name]).slice(0, 5) : '';

    /* Next prayer, strip with sunrise / the prayer after / sunset, and the day line. */
    let nextBlock;
    if (schedule && schedule.next) {
      const order = p.times.map(x => x.name), after = order[(order.indexOf(schedule.next.name) + 1) % order.length];
      const afterT = p.times.find(x => x.name === after);
      nextBlock = `
      <div class="lx-next-top">
        <div><div class="lx-next-name">${e(ar() ? NAMES[schedule.next.name] : schedule.next.name)} <span>${hm(schedule.next.date)}</span></div>
          <div class="lx-muted"><output id="lx-countdown" dir="ltr">—</output> ${t('remaining', 'متبقٍ')}</div></div>
      </div>
      <div class="lx-strip">
        <span>${ic('sunrise', 15)} ${t('Sunrise', 'الشروق')} <b>${timing('Sunrise')}</b></span>
        <span>${ic('clock', 15)} ${t('Then', 'ثم')} ${e(ar() ? NAMES[after] : after)} <b>${afterT ? hm(afterT.date) : ''}</b></span>
        <span>${ic('sunset', 15)} ${t('Maghrib', 'المغرب')} <b>${timing('Maghrib')}</b></span>
      </div>
      <div class="lx-eyebrow">${t('Day timeline', 'خط اليوم')}</div>
      <div class="lx-dayline" id="lx-dayline" aria-hidden="true"></div>`;
    } else {
      nextBlock = `<div class="lx-empty"><b>${t('Set your location', 'حدّد موقعك')}</b><span>${t('Prayer times are calculated on this computer from your city or coordinates.', 'تُحسب مواقيت الصلاة على هذا الجهاز من مدينتك أو إحداثياتك.')}</span><div class="lx-actions"><button class="lx-btn lx-pri" onclick="openLocationPicker()">${t('Choose location', 'اختر الموقع')}</button><button class="lx-btn" onclick="openSettings('prayer')">${t('Prayer settings', 'إعدادات الصلاة')}</button></div></div>`;
    }

    /* Night thirds from the prayer day cycle. */
    let night = '';
    try {
      const cycle = p.today && p.next && typeof _computeDailyCycle === 'function' ? _computeDailyCycle(p.today, p.next) : null;
      if (cycle) {
        const at = key => cycle.boundaries.find(x => x.key === key)?.time;
        const nowM = now.getHours() * 60 + now.getMinutes(), inRange = (a, z) => (nowM >= a && nowM < z) || (nowM + 1440 >= a && nowM + 1440 < z);
        const mg = at('maghrib'), t1 = at('t1_3'), mid = at('midnight'), t2 = at('t2_3'), faj = at('fajr');
        night = `<section class="lx-panel lx-night" aria-label="${t('Night thirds', 'أثلاث الليل')}">
          <div class="lx-list-head"><h2>${t('Night thirds and voluntary times', 'أثلاث الليل وأوقات النوافل')}</h2></div>
          <div class="lx-night-grid">
            <div class="${inRange(mg, t1) ? 'on' : ''}"><span>${t('First third', 'الثلث الأول')}</span><b>${mmss(mg)} – ${mmss(t1)}</b></div>
            <div class="${inRange(mid - 30, mid + 30) ? 'on' : ''}"><span>${t('Midnight', 'منتصف الليل')}</span><b>${mmss(mid)}</b></div>
            <div class="${inRange(t2, faj) ? 'on' : ''}"><span>${t('Last third', 'الثلث الأخير')}</span><b>${mmss(t2)} – ${mmss(faj)}</b><em>${t('Tahajjud window', 'وقت التهجد')}</em></div>
          </div></section>`;
      }
    } catch (err) { console.warn('[linux-home] night', err); }

    /* Practice rows, with a filter. */
    const eveningOpen = now.getHours() >= 12;
    const morningDone = morning.total && morning.done >= morning.total, eveningDone = evening.total && evening.done >= evening.total;
    const tasbihDone = tasbih && tasbih.count >= tasbih.target;
    const due = (practice?.due || []).slice(0, 3);
    const completedCount = (morningDone ? 1 : 0) + (eveningDone ? 1 : 0) + (tasbihDone ? 1 : 0) + pDone;
    const totalCount = 3 + pTotal;
    const row = (g, ...a) => practiceRow(...a).replace('class="lx-row"', `class="lx-row" data-g="${g}"`);
    const rows = [
      row('morning', 'sunrise', t('Morning adhkar', 'أذكار الصباح'), `${morning.done} / ${morning.total}${timing('Fajr') ? ' · ' + timing('Fajr') + ' – ' + timing('Sunrise') : ''}`, morning.total ? morning.done / morning.total * 100 : 0,
        morningDone ? `<span class="lx-ok">✓ ${t('Completed', 'مكتمل')}</span><button class="lx-btn" onclick="startSessionFromCategory('sabah',event)">${t('Again', 'مرة أخرى')}</button>${floatBtn('adhkar:sabah')}`
          : `<button class="lx-btn${eveningOpen ? '' : ' lx-pri'}" onclick="startSessionFromCategory('sabah',event)">${t('Start', 'ابدأ')}</button>${floatBtn('adhkar:sabah')}`),
      row('evening', 'moon', t('Evening adhkar', 'أذكار المساء'), `${evening.done} / ${evening.total}${eveningOpen ? '' : ' · ' + t('from Asr', 'من العصر')}`, evening.total ? evening.done / evening.total * 100 : 0,
        eveningDone ? `<span class="lx-ok">✓ ${t('Completed', 'مكتمل')}</span><button class="lx-btn" onclick="startSessionFromCategory('masaa',event)">${t('Again', 'مرة أخرى')}</button>${floatBtn('adhkar:masaa')}`
          : `<button class="lx-btn${eveningOpen ? ' lx-pri' : ''}" onclick="startSessionFromCategory('masaa',event)">${t('Start', 'ابدأ')}</button>${floatBtn('adhkar:masaa')}`),
      ...due.map(d => row('daily', 'practice', e(d.practice.title), e(d.status === 'overdue' ? t('Overdue', 'متأخر') : t('Due today', 'مستحق اليوم')), null, `<button class="lx-btn" onclick="openPracticeView('today')">${t('Open', 'فتح')}</button>`)),
      !due.length && !pTotal ? row('daily', 'practice', t('Daily practice', 'الورد اليومي'), t('Choose your routines', 'اختر أورادك'), null, `<button class="lx-btn" onclick="openPracticeView('today')">${t('Set up', 'إعداد')}</button>`) : '',
      row('daily', 'beads', t('Daily tasbih', 'التسبيح اليومي'), tasbih ? `${tasbih.count} / ${tasbih.target}` : t('A moment of dhikr', 'لحظة ذكر'), tasbih ? Math.min(100, tasbih.count / Math.max(1, tasbih.target) * 100) : null,
        `<button class="lx-btn" onclick="lxHomeTasbih()">+1</button><button class="lx-btn" onclick="openTasbihView()">${t('Open counter', 'فتح العدّاد')}</button>${floatBtn('tasbih')}`),
    ].join('');
    const chip = (g, label) => `<button type="button" class="lx-chip ${homeFilter === g ? 'on' : ''}" aria-pressed="${homeFilter === g}" onclick="lxHomeFilter('${g}')">${label}</button>`;

    const ringC = 2 * Math.PI * 34, ringP = tasbih ? Math.min(1, tasbih.count / Math.max(1, tasbih.target)) : 0;
    host.innerHTML = `
    <main class="lx-home" dir="${ar() ? 'rtl' : 'ltr'}">
      <header class="lx-head">
        <h1>${t('Home', 'الرئيسية')}</h1><span class="lx-muted">${e(dateLine)} · <bdi>${e(hijriLine)}</bdi></span>
        <span class="lx-grow"></span>
        <button class="lx-btn lx-ghost" onclick="openLocationPicker()">${ic('map-pin', 15)}${e(locLabel)}</button>
      </header>
      <div class="lx-hgrid">
        <div class="lx-col">
          <section class="lx-panel lx-next" aria-label="${t('Next prayer', 'الصلاة القادمة')}">
            <div class="lx-list-head"><h2>${t('Next prayer and focus', 'الصلاة القادمة')}</h2></div>${nextBlock}</section>
          <section class="lx-panel lx-list" aria-label="${t('Practice today', 'ورد اليوم')}">
            <div class="lx-list-head"><h2>${t("Today's practice", 'ورد اليوم')}</h2><span class="lx-muted">${completedCount} ${t('of', 'من')} ${totalCount} ${t('completed', 'مكتمل')}</span></div>
            <div class="lx-chips lx-home-chips" role="group" aria-label="${t('Filter', 'تصفية')}">${chip('all', t('All', 'الكل'))}${chip('morning', t('Morning', 'الصباح'))}${chip('evening', t('Evening', 'المساء'))}${chip('daily', t('Daily', 'يومي'))}<span class="lx-grow"></span><button type="button" class="lx-btn" onclick="openPracticeView('today')">+ ${t('Add practice', 'إضافة ورد')}</button></div>
            <div id="lx-home-rows">${rows}</div>
          </section>
        </div>
        <div class="lx-col">
          ${night}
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
          </section>
          <div class="lx-duo">
            <section class="lx-panel lx-reflect"><div class="lx-list-head"><h2>${t('Daily reflection', 'تأمل اليوم')}</h2></div>${reading ? `<div class="lx-reading">${reading}</div>` : `<p class="lx-muted lx-pad">${t('No reflection today.', 'لا تأمل اليوم.')}</p>`}</section>
            <section class="lx-panel lx-mini"><div class="lx-list-head"><h2>${t('Mini tasbih', 'تسبيح مصغّر')}</h2></div>
              <button type="button" class="lx-mini-ring" onclick="lxHomeTasbih()" aria-label="${t('Count one', 'عدّ واحدة')}"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" class="bg"/><circle cx="40" cy="40" r="34" class="fg" stroke-dasharray="${ringC.toFixed(1)}" stroke-dashoffset="${(ringC * (1 - ringP)).toFixed(1)}" transform="rotate(-90 40 40)"/></svg><b>${tasbih ? tasbih.count : 0}</b></button>
              <div class="lx-muted lx-mini-sub">${tasbih ? '/ ' + tasbih.target : ''} · +1</div></section>
          </div>
        </div>
      </div>
    </main>`;
    applyHomeFilter();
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
      if (!body || typeof _computeDailyCycle !== 'function' || body.querySelector('.lxp')) return result;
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
