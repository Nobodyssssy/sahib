'use strict';
/* Prayer tab on the Linux desktop ("Prayer" reference): a header with the place, date and tools, the
   continuous Maghrib-to-Maghrib rhythm of the day (js/views/prayer.js), then the daily schedule table and the
   night navigation panel. Replaces only the "today" layout; the monthly tab keeps its own page.
   Active only when js/linux-shell.js marked the page as the Linux desktop. */
(() => {
  if (!document.documentElement.classList.contains('linux-desktop') || typeof _renderTodayHTML !== 'function') return;
  const AR = () => window.SAHIB_I18N?.language === 'ar';
  const t = (en, arabic) => AR() ? arabic : en;
  const NAMES = { Fajr: 'الفجر', Sunrise: 'الشروق', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء' };
  const ROWS = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const mins = v => { const m = String(v || '').match(/(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
  const hm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const dur = m => `${Math.floor(m / 60)}h ${String(Math.round(m % 60)).padStart(2, '0')}m`;
  const ic = (n, s = 15) => typeof icon === 'function' ? icon(n, s) : '';
  let timer = 0, view = null;

  const origToolbar = window._prayerToolbarHTML;
  window._prayerToolbarHTML = function () { return _prayerTab === 'today' ? '' : origToolbar.apply(this, arguments); };

  const detail = (name, prefs) => ({
    Fajr: t('Dawn twilight', 'الفجر الصادق'),
    Sunrise: t('Solar disc appears', 'طلوع الشمس'),
    Dhuhr: t('Solar noon', 'زوال الشمس'),
    Asr: prefs.school === 1 ? t('Shadow length ×2 (Hanafi)', 'ظل المثلين (حنفي)') : t('Shadow length ×1 (standard)', 'ظل المثل (الجمهور)'),
    Maghrib: t('Sunset', 'غروب الشمس'),
    Isha: t('Nightfall', 'مغيب الشفق'),
  })[name];

  /* Live status for each row (today only), refreshed every second. */
  function statusFor(name, times, now) {
    const nowM = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
    const i = ROWS.indexOf(name), start = times[name], end = i < ROWS.length - 1 ? times[ROWS[i + 1]] : 1440 + times.Fajr;
    if (name === 'Sunrise') return nowM >= start && nowM < start + 15 ? { kind: 'restricted', text: t(`Restricted until ${hm(start + 15)}`, `محظور حتى ${hm(start + 15)}`) } : { kind: 'info', text: nowM < start ? t(`In ${dur(start - nowM)}`, `بعد ${dur(start - nowM)}`) : '' };
    if (nowM >= start && nowM < end) return { kind: 'active', text: t('Remaining', 'المتبقي'), remaining: Math.max(0, Math.round((end - nowM) * 60)) };
    if (nowM < start) return { kind: 'future', text: t(`In ${dur(start - nowM)}`, `بعد ${dur(start - nowM)}`) };
    return { kind: 'past', text: t('Passed', 'مضت') };
  }
  const clock = secs => `${String(Math.floor(secs / 3600)).padStart(2, '0')}:${String(Math.floor(secs % 3600 / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;

  function nightPanel(cycle, today, prefs) {
    if (!cycle) return `<aside class="lx-panel lxp-night"><div class="lx-list-head"><h2>${t('Night navigation', 'الملاحة الليلية')}</h2></div><p class="lx-muted lxp-pad">${t('Loading tomorrow\'s times…', 'جارٍ تحميل مواقيت الغد…')}</p></aside>`;
    const last = cycle.segments[2], mid = cycle.markers.midnight.time;
    const sr = mins(today.timings.Sunrise), dh = mins(today.timings.Dhuhr), mg = mins(today.timings.Maghrib), asr = mins(today.timings.Asr);
    const duhaS = sr + 15, duhaE = dh - 5;
    return `<aside class="lx-panel lxp-night" aria-label="${t('Night navigation', 'الملاحة الليلية')}">
      <div class="lx-list-head"><h2>${t('Night navigation and voluntary prayer', 'الليل والنوافل')}</h2></div>
      <button type="button" class="lxp-last" onclick="onCycleSegTap(2)"><b>${t('Last third of the night', 'الثلث الأخير من الليل')}</b><span dir="ltr">${hm(last.start)} — ${hm(last.end)} · ${dur(last.end - last.start)}</span><em>${t('Recommended time for Tahajjud and dua', 'وقت للتهجد والدعاء')}</em></button>
      <dl class="lxp-facts">
        <dt>${t('Islamic midnight', 'منتصف الليل')}</dt><dd dir="ltr">${hm(mid)}</dd>
        <dt>${t('Night / day', 'الليل / النهار')}</dt><dd>${dur(cycle.nightEnd - cycle.nightStart)} / ${dur(cycle.dayEnd - cycle.dayStart)}</dd>
      </dl>
      <h3>${t('Voluntary prayer windows', 'أوقات النوافل')}</h3>
      <ul class="lxp-list">
        <li><b>${t('Ishraq / Duha', 'الإشراق / الضحى')}</b> <span dir="ltr">${hm(duhaS)} – ${hm(duhaE)}</span> <em>${dur(duhaE - duhaS)}</em></li>
        <li><b>${t('Witr and night prayer', 'الوتر وقيام الليل')}</b> <span>${t('after Isha until Fajr', 'بعد العشاء حتى الفجر')}</span></li>
      </ul>
      <div class="lxp-warn">${ic('alert', 14)}<span>${t('Avoid voluntary prayer', 'تجنّب النوافل')}: <span dir="ltr">${hm(mins(today.timings.Fajr))}–${hm(sr + 15)}</span>, <span dir="ltr">${hm(dh - 5)}–${hm(dh)}</span>, <span dir="ltr">${hm(asr)}–${hm(mg)}</span></span></div>
      <p class="lx-muted lxp-note">${t('Approximate buffers, not a full fiqh profile. Exceptions differ by prayer and school.', 'هوامش تقريبية وليست ملفًا فقهيًا كاملًا؛ وتختلف الاستثناءات بحسب الصلاة والمذهب.')}</p>
    </aside>`;
  }

  window._renderTodayHTML = function (today, nextDay, cycleHTML) {
    const loc = _prayerData.location, prefs = _prayerData.prefs || PRAYER_DEFAULT_PREFS, isToday = _isTodaySelected();
    const method = (PRAYER_METHODS.find(m => m.id === prefs.method) || {}).short || '';
    const times = {}; for (const n of ROWS) times[n] = mins(today.timings[n]);
    if (times.Isha != null && times.Isha < times.Maghrib) times.Isha += 1440;   /* summer at high latitudes: Isha after midnight */
    const fmt = v => formatPrayerTime(v, prefs.timeFormat);
    const alertsOn = !!prefs.alerts?.enabled;
    const now = new Date();
    view = { today, times, prefs, isToday };
    const rows = ROWS.map(n => {
      const st = isToday ? statusFor(n, times, now) : { kind: 'info', text: '' };
      const per = prefs.alerts?.perPrayer?.[n], on = alertsOn && per && per.alert !== false;
      const bell = n === 'Sunrise' ? '' : `<button type="button" class="lxp-bell ${on ? 'on' : ''}" aria-pressed="${!!on}" onclick="lxpAlert('${n}')" title="${alertsOn ? '' : t('Alerts are off in Prayer settings', 'التنبيهات متوقفة في إعدادات الصلاة')}">${ic(on ? 'bell' : 'bell-off', 13)} ${on ? t('Notification on', 'التنبيه مفعّل') : t('Notification off', 'التنبيه متوقف')}</button>`;
      return `<tr class="lxp-r ${st.kind === 'active' ? 'active' : ''} ${st.kind === 'past' ? 'past' : ''}" data-n="${n}">
        <td><b>${AR() ? NAMES[n] : n}</b> <span class="lxp-t" dir="ltr">${fmt(today.timings[n])}</span></td>
        <td class="lx-muted">${detail(n, prefs)}</td>
        <td class="lxp-st"><span class="lxp-status ${st.kind}" id="lxp-st-${n}">${st.kind === 'active' ? `${st.text}: ${clock(st.remaining)}` : st.text}</span></td>
        <td class="lxp-act">${st.kind === 'active' ? `<span class="lxp-tag">${t('Active now', 'الآن')}</span>` : ''}${bell}</td></tr>`;
    }).join('');
    const dateLine = `${_formatGregorianDate(today)}${today.hijri ? ' · ' + _formatHijriDate(today.hijri) : ''}`;
    const night = nightPanel(nextDay ? _computeDailyCycle(today, nextDay) : null, today, prefs);
    return `
    <div class="lxp" dir="${AR() ? 'rtl' : 'ltr'}">
      <header class="lxp-head">
        <div class="lxp-title">
          <h1>${t('Prayer times and day rhythm', 'مواقيت الصلاة وإيقاع اليوم')}${loc?.label ? ' · ' + esc(loc.label) : ''}</h1>
          <div class="lx-muted lxp-sub"><button class="prayer-nav-btn" onclick="prayerGoPrevDay()" aria-label="${t('Previous day', 'اليوم السابق')}">${ic(navChevron('prev'), 15)}</button><span>${dateLine}</span><button class="prayer-nav-btn" onclick="prayerGoNextDay()" aria-label="${t('Next day', 'اليوم التالي')}">${ic(navChevron('next'), 15)}</button>${isToday ? `<span>· ${t('Local time', 'الوقت المحلي')} <b id="lxp-clock">${hm(now.getHours() * 60 + now.getMinutes())}</b></span>` : `<button class="lx-btn" onclick="prayerGoToday()">${t('Back to today', 'العودة لليوم')}</button>`}</div>
        </div>
        <div class="lxp-tools">
          <button class="lx-btn" onclick="openLocationPicker()">${ic('map-pin', 14)} ${t('Location', 'الموقع')}</button>
          <button class="lx-btn" onclick="setPrayerTab('month')">${ic('calendar', 14)} ${t('Monthly view', 'العرض الشهري')}</button>
          <button class="lx-btn" onclick="printPrayerTimetable()">${ic('list', 14)} ${t('Print', 'طباعة')}</button>
          <button class="lx-btn" onclick="exportPrayerMonthCsv()">${ic('download', 14)} CSV</button>
          <button class="lx-btn" onclick="openSettings('prayer')">${ic('settings', 14)} ${t('Settings', 'الإعدادات')}</button>
        </div>
        <div class="lx-muted lxp-meta">${loc ? `${Number(loc.lat).toFixed(3)}, ${Number(loc.lng).toFixed(3)} · ` : ''}${t('Method', 'الطريقة')}: ${esc(method)} · ${prefs.school === 1 ? t('Hanafi Asr', 'العصر حنفي') : t('Standard Asr', 'العصر الجمهور')}${typeof hasPrayerAdjustments === 'function' && hasPrayerAdjustments(prefs) ? ' · ' + t('adjusted', 'معدّل') : ''}</div>
      </header>
      ${cycleHTML || `<section class="lx-panel"><p class="lx-muted lxp-pad">${t('Loading the rhythm of the day…', 'جارٍ تحميل إيقاع اليوم…')}</p></section>`}
      <div class="lxp-grid">
        <section class="lx-panel lxp-sched" aria-label="${t('Daily prayer schedule', 'جدول الصلوات')}">
          <div class="lx-list-head"><h2>${t('Daily prayer schedule', 'جدول الصلوات اليومي')}</h2><span class="lx-muted">${esc(_prayerSourceLabel(typeof getPrayerStatus === 'function' ? getPrayerStatus() : null))}</span></div>
          <table class="lxp-table"><thead><tr><th>${t('Prayer', 'الصلاة')}</th><th>${t('Details', 'التفاصيل')}</th><th>${t('Status', 'الحالة')}</th><th></th></tr></thead><tbody>${rows}</tbody></table>
        </section>
        ${night}
      </div>
      <div id="prayer-view-widget" hidden></div>
    </div>`;
  };

  /* The timeline is proportional to the real day. In summer the night is short, so its three thirds and
     the Isha / Fajr labels would be squeezed: give the chart a minimum width that keeps the night readable
     (the chart scrolls sideways), and bring the current time into view. */
  const origRender = window.renderPrayerView;
  window.renderPrayerView = function () {
    const result = origRender.apply(this, arguments);
    try {
      const chart = document.querySelector('.lxp .rhythm-chart');
      const cycle = window._homeCycleData && _computeDailyCycle(window._homeCycleData.today, window._homeCycleData.nextDay);
      if (chart && cycle) {
        const nightFrac = Math.max(0.12, (cycle.nightEnd - cycle.nightStart) / cycle.total);
        chart.style.minWidth = Math.round(Math.max(720, 420 / nightFrac)) + 'px';
        const scroller = chart.closest('.rhythm-scroll');
        const now = chart.querySelector('.rhythm-now, [class*="rhythm-now"]');
        if (scroller && now && view?.isToday) requestAnimationFrame(() => { scroller.scrollLeft = Math.max(0, now.offsetLeft - scroller.clientWidth / 2); });
      }
    } catch (err) { console.warn('[linux-prayer] width', err); }
    return result;
  };

  window.lxpAlert = async name => {
    const per = _prayerData.prefs?.alerts?.perPrayer?.[name];
    if (!_prayerData.prefs?.alerts?.enabled) { openSettings('prayer'); return; }
    const next = await savePrayerPrefs({ alerts: { perPrayer: { [name]: { alert: !(per && per.alert !== false) } } } });
    _prayerData.prefs = next || await getPrayerPrefs();
    renderPrayerView();
  };

  /* Keep the remaining time and the clock live while the page is open. */
  function tick() {
    const page = document.getElementById('view-prayer');
    if (!page || !page.classList.contains('active') || !view || !document.querySelector('.lxp')) return;
    const now = new Date(), c = document.getElementById('lxp-clock'); if (c) c.textContent = hm(now.getHours() * 60 + now.getMinutes());
    if (!view.isToday) return;
    for (const n of ROWS) {
      const el = document.getElementById('lxp-st-' + n); if (!el) continue;
      const st = statusFor(n, view.times, now), txt = st.kind === 'active' ? `${st.text}: ${clock(st.remaining)}` : st.text;
      if (el.textContent !== txt) el.textContent = txt;
      if (!el.classList.contains(st.kind)) { renderPrayerView(); return; }
    }
  }
  clearInterval(timer); timer = setInterval(tick, 1000);
})();
