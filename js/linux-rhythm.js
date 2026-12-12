'use strict';
/* "The rhythm of your day" for the Linux Prayer page, after the Prayer mock-up: one continuous illustrated
   strip from Maghrib to Maghrib (sunset, dusk, the three thirds of the night with stars and moon, dawn, sunrise,
   forenoon, midday sun, Asr, sunset), labels with times under it, the Tahajjud window outlined, restricted
   voluntary-prayer windows hatched, a "now" marker, and chips for the thirds.
   The strip is Maghrib of the previous evening to Maghrib of the selected day, so today's Fajr..Isha and the
   current time sit inside it (after today's Maghrib it switches to today -> tomorrow). Everything comes from the
   real prayer times of those days; widths are compressed (power 0.6) so a short summer night stays readable
   without hiding how much longer a winter night is. Replaces _renderDailyCycleHTML only on the Linux desktop. */
(() => {
  if (!document.documentElement.classList.contains('linux-desktop') || typeof _computeDailyCycle !== 'function') return;
  const AR = () => window.SAHIB_I18N?.language === 'ar';
  const t = (en, arabic) => AR() ? arabic : en;
  const hm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const dur = m => `${Math.floor(m / 60)}h ${String(Math.round(m % 60)).padStart(2, '0')}m`;
  const HM = s => { const m = String(s || '').match(/(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
  const prevCache = new Map();
  /* How restricted (makruh) times are shown: a lane under the strip, a veil on the painting, or both. */
  const MODES = ['lane', 'veil', 'both'];
  const modeKey = 'sahib-rhythm-restricted';
  const getMode = () => { try { const v = localStorage.getItem(modeKey); return MODES.includes(v) ? v : 'both'; } catch { return 'both'; } };
  let last = null;      /* what the ticker needs: frame start/end and bounds */

  const dayBefore = day => {
    const d = _prayerData?.selectedDate; if (!d) return null;
    const p = new Date(d); p.setDate(p.getDate() - 1);
    const key = typeof _dateKeyOf === 'function' ? _dateKeyOf(p) : String(+p);
    if (prevCache.has(key)) return prevCache.get(key);
    const inMonth = (p.getFullYear() === _prayerData.monthYear && p.getMonth() + 1 === _prayerData.monthMonth) ? _findDayInMonth(_prayerData.monthData, p) : null;
    if (inMonth) { prevCache.set(key, inMonth); return inMonth; }
    if (!prevCache.has(key + ':pending')) {
      prevCache.set(key + ':pending', true);
      getPrayerDay(p).then(r => { if (r) prevCache.set(key, r); renderPrayerView(); }).catch(() => {});
    }
    return null;
  };

  window._renderDailyCycleHTML = function (cycle0, day, nextDay) {
    if (!cycle0) return '';
    const now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes(), isToday = _isTodaySelected();
    const evening = isToday && nowMin >= HM(day.timings.Maghrib);
    let a = day, b = nextDay, nowRel = isToday ? nowMin : null;
    if (!evening) {
      const prev = dayBefore(day);
      if (prev) { a = prev; b = day; nowRel = isToday ? nowMin + 1440 : null; }
      else if (isToday) nowRel = null;
    }
    const c = _computeDailyCycle(a, b); if (!c) return '';
    const at = k => c.boundaries.find(x => x.key === k)?.time;
    const mg = at('maghrib'), t1 = at('t1_3'), t2 = at('t2_3'), mid = at('midnight'), faj = at('fajr'), sr = at('sunrise'), dh = at('dhuhr'), asr = at('asr'), mgN = at('maghribN');
    /* Scenes, left to right: sunset | first third (twilight, crescent) | second third (deep starry night) | last third
       (warm glow, Tahajjud) | dawn to sunrise | forenoon | midday | afternoon | sunset. */
    const bnd = [mg, mg + 40, t1, t2, faj, sr + 15, dh - 5, Math.min(dh + 55, asr), Math.max(mgN - 40, asr + 20), mgN];
    const w = bnd.slice(1).map((v, i) => Math.max(11, Math.pow(Math.max(1, v - bnd[i]), 0.6))), W = w.reduce((x, y) => x + y, 0);
    const X = [0]; w.forEach(v => X.push(X[X.length - 1] + v / W));
    const pos = m => {
      if (m <= bnd[0]) return 0; if (m >= bnd[9]) return 100;
      let i = 0; while (i < 8 && m > bnd[i + 1]) i++;
      return (X[i] + (X[i + 1] - X[i]) * (m - bnd[i]) / (bnd[i + 1] - bnd[i])) * 100;
    };
    const seg = c.segments, span = i => `left:${X[i] * 100}%;width:${(X[i + 1] - X[i]) * 100}%`;
    const nowPos = nowRel != null && nowRel >= mg && nowRel <= mgN ? pos(nowRel) : null;
    const ar = AR();
    const nm = i => ({ 0: t('First third', 'الثلث الأول'), 1: t('Second third', 'الثلث الثاني'), 2: t('Last third', 'الثلث الأخير') })[i];
    last = { mg, mgN, bnd, X, W, hasNow: nowPos != null };

    const labels = [
      { p: 0, edge: 'start', n: t('Sunset / Maghrib', 'المغرب'), s: hm(mg) },
      { p: (X[1] + X[2]) * 50, n: nm(0), s: `${hm(mg)}–${hm(t1)}` },
      { p: (X[2] + X[3]) * 50, n: nm(1), s: `${hm(t1)}–${hm(t2)}` },
      { p: (X[3] + X[4]) * 50, n: nm(2), s: `${hm(t2)}–${hm(faj)}`, s2: t('Tahajjud window', 'وقت التهجد'), em: true },
      { p: pos(faj), n: t('Fajr', 'الفجر'), s: hm(faj) },
      { p: pos(sr), n: t('Sunrise', 'الشروق'), s: hm(sr) },
      { p: (X[5] + X[6]) * 50, n: t('Forenoon', 'الضحى'), s: t('(Ishraq / Duha)', '(الإشراق / الضحى)') },
      { p: pos(dh), n: t('Dhuhr', 'الظهر'), s: hm(dh) },
      { p: pos(asr), n: t('Asr', 'العصر'), s: hm(asr) },
      { p: 100, edge: 'end', n: t('Sunset / Maghrib', 'المغرب'), s: hm(mgN) },
    ].map(l => `<span class="lxr-lb ${l.edge || ''}${l.em ? ' em' : ''}" style="left:${l.p.toFixed(2)}%"><b>${l.n}</b><em>${l.s}</em>${l.s2 ? `<em>${l.s2}</em>` : ''}</span>`).join('');
    const inThird = i => nowRel != null && nowRel >= [mg, t1, t2][i] && nowRel < [t1, t2, faj][i];
    const chips = [
      `<button type="button" class="lxr-chip${inThird(0) ? ' on' : ''}" onclick="lxrTap(0)">${t('First ⅓', 'الثلث الأول')}: ${hm(mg)}–${hm(t1)}</button>`,
      `<button type="button" class="lxr-chip${inThird(1) ? ' on' : ''}" onclick="lxrTap(1)">${t('Second ⅓', 'الثلث الثاني')}: ${hm(t1)}–${hm(t2)}</button>`,
      `<button type="button" class="lxr-chip${inThird(2) ? ' on' : ''}" onclick="lxrTap(2)">${t('Last ⅓', 'الثلث الأخير')}: ${hm(t2)}–${hm(faj)}${inThird(2) ? ' • ' + t('Active night prayer', 'وقت قيام الليل الآن') : ''}</button>`,
      `<button type="button" class="lxr-chip" onclick="lxrTap(4)">${t('Ishraq / Duha voluntary', 'الإشراق / الضحى')}: ${hm(sr + 15)}–${hm(dh - 5)}</button>`,
      `<span class="lxr-chip hatch"><i></i>${t('Restricted voluntary-prayer windows (Makruh)', 'أوقات النهي عن النوافل')}</span>`,
    ].join('');
    const pct = v => (v * 100).toFixed(2);
    const ranges = [[X[1], X[2]], [X[2], X[3]], [X[3], X[4]], [X[4], X[5]], [X[5], X[6]], [X[6], pos(asr) / 100], [pos(asr) / 100, 1]];
    const zones = seg.map((s, i) => `<button type="button" class="lxr-zone" style="left:${pct(ranges[i][0])}%;width:${pct(ranges[i][1] - ranges[i][0])}%" onclick="lxrTap(${i})" aria-label="${esc(ar ? s.labelAr : s.label)} ${hm(s.start)}–${hm(s.end)}"></button>`).join('');
    /* Restricted voluntary-prayer windows (same buffers as the rest of the app): Fajr to sunrise+15, just before Dhuhr, Asr to Maghrib. */
    const restricted = [[faj, sr + 15, 3, t('Fajr to Ishraq', 'من الفجر إلى الإشراق')], [dh - 5, dh, 5, t('Around solar noon', 'حول الاستواء')], [asr, mgN, 6, t('Asr to Maghrib', 'من العصر إلى المغرب')]]
      .map(([a, b, idx, name]) => ({ l: pos(a), w: pos(b) - pos(a), idx, name, range: `${hm(a)}–${hm(b)}` }));
    const lane = `<div class="lxr-rail" aria-label="${t('Voluntary prayer: allowed and restricted times', 'النوافل: الأوقات المسموحة والمنهي عنها')}">${restricted.map(r => `<button type="button" class="lxr-rs" style="left:${r.l.toFixed(2)}%;width:${Math.max(r.w, 0.6).toFixed(2)}%" title="${esc(r.name)} · ${r.range}" onclick="lxrTap(${r.idx})" aria-label="${esc(r.name)} ${r.range}"></button>`).join('')}</div>`;
    const mode = getMode();
    const picker = `<div class="lxr-mode" role="group" aria-label="${t('How to show restricted times', 'طريقة عرض أوقات النهي')}"><span class="lx-muted">${t('Restricted times', 'أوقات النهي')}</span>${MODES.map(m => `<button type="button" class="${m === mode ? 'on' : ''}" aria-pressed="${m === mode}" onclick="lxrMode('${m}')">${({ lane: t('Lane', 'شريط'), veil: t('Veil', 'ظل'), both: t('Both', 'الاثنان') })[m]}</button>`).join('')}</div>`;
    const SCENES = ['sunset', 'twilight', 'twilight', 'night', 'dawn', 'forenoon', 'midday', 'afternoon', 'sunset'];
    const scenes = SCENES.map((n, i) => `<span class="lxr-scene" style="${span(i)};background-image:url(assets/rhythm/${n}.jpg);background-position:${i === 1 ? '0%' : i === 2 ? '100%' : '50%'} 55%"></span>`).join('');

    return `<section class="lx-panel lxr" dir="ltr" data-restricted="${mode}" aria-label="${t('The rhythm of your day', 'إيقاع يومك')}">
      <div class="lx-list-head"><h2>${t('The rhythm of your day', 'إيقاع يومك')} <span class="lx-muted">(${t('Maghrib to Maghrib, continuous timeline', 'من المغرب إلى المغرب')})</span></h2>${picker}</div>
      <div class="lxr-scroll"><div class="lxr-chart" id="lxr-chart">
        <div class="lxr-nowpill" id="lxr-nowpill" ${nowPos == null ? 'hidden' : ''} style="left:${(nowPos ?? 0).toFixed(2)}%"><span>${hm(nowRel ?? 0)}</span></div>
        <div class="lxr-strip">
          ${scenes}
          ${restricted.map(r => `<span class="lxr-veil${r.w > 4 ? ' wide' : ''}" style="left:${r.l.toFixed(2)}%;width:${r.w.toFixed(2)}%"></span>`).join('')}
          ${[1, 2, 3, 4, 5, 6, 7, 8].map(i => `<i class="lxr-div" style="left:${(X[i] * 100).toFixed(2)}%"></i>`).join('')}
          <span class="lxr-tahajjud" style="${span(3)}"><em>${t('Tahajjud window', 'وقت التهجد')}</em></span>
          ${zones}
          <i class="lxr-nowline" id="lxr-nowline" ${nowPos == null ? 'hidden' : ''} style="left:${(nowPos ?? 0).toFixed(2)}%"></i>
        </div>
        ${lane}
        <div class="lxr-labels" id="lxr-labels">${labels}</div>
      </div></div>
      <div class="lxr-chips">${chips}</div>
      <div class="cycle-panel lxr-detail" id="cycle-panel" aria-live="polite"><p class="day-cycle-hint">${t('Tap a part of the day to see its details.', 'اضغط على جزء من اليوم لعرض تفاصيله.')}</p></div>
    </section>`;
  };

  window.lxrMode = m => {
    if (!MODES.includes(m)) return;
    try { localStorage.setItem(modeKey, m); } catch {}
    const root = document.querySelector('.lxr'); if (!root) return;
    root.dataset.restricted = m;
    root.querySelectorAll('.lxr-mode button').forEach(b => { const on = b.getAttribute('onclick').includes(`'${m}'`); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
  };
  window.lxrTap = i => {
    const c = window._lxrCycle; const panel = document.getElementById('cycle-panel'); if (!panel || !c) return;
    const s = c.segments[i]; if (!s) return;
    panel.innerHTML = `<div class="lxr-detail-in"><div><b>${esc(AR() ? s.labelAr : s.label)}</b> <span class="lx-muted" dir="ltr">${hm(s.start)} – ${hm(s.end)} · ${dur(s.end - s.start)}</span></div><p>${esc(AR() ? s.noteAr : s.noteEn)}</p>${s.sourceUrl ? `<a href="${s.sourceUrl}" target="_blank" rel="noopener">${esc(s.sourceLabel || '')} →</a>` : ''}</div>`;
  };
  /* Keep the cycle for taps and stagger labels that would overlap (summer, narrow windows). */
  const origCompute = window._computeDailyCycle;
  function after() {
    const lb = document.getElementById('lxr-labels'); if (!lb) return;
    const items = [...lb.children]; let rowEnd = [-1e9, -1e9, -1e9];
    items.forEach(el => { el.style.top = '0px'; el.style.marginLeft = '0px'; });
    for (const el of items) {
      const box = lb.getBoundingClientRect();
      let r = el.getBoundingClientRect(), x0 = r.left - box.left, x1 = r.right - box.left;
      /* Overlap with the previous label on row 1: nudge right a little first, then drop to a second row. */
      if (x0 < rowEnd[0] + 8 && !el.classList.contains('end')) {
        const shift = rowEnd[0] + 8 - x0;
        if (shift <= 80) { el.style.marginLeft = shift + 'px'; x0 += shift; x1 += shift; }
      }
      let row = 0; while (row < 2 && x0 < rowEnd[row] + 6) row++;
      el.style.top = row * 54 + 'px'; rowEnd[row] = x1;
    }
    lb.style.height = (items.some(e => e.style.top !== '0px') ? 112 : 58) + 'px';
  }
  const prevRender = window.renderPrayerView;
  window.renderPrayerView = function () {
    const r = prevRender.apply(this, arguments);
    requestAnimationFrame(after);
    return r;
  };
  const origRHTML = window._renderDailyCycleHTML;
  window._renderDailyCycleHTML = function (c0, day, nextDay) {
    const html = origRHTML.apply(this, arguments);
    /* remember the frame used (for taps) */
    try {
      const now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes(), isToday = _isTodaySelected();
      const evening = isToday && nowMin >= HM(day.timings.Maghrib);
      const prev = evening ? null : dayBefore(day);
      window._lxrCycle = evening || !prev ? _computeDailyCycle(day, nextDay) : _computeDailyCycle(prev, day);
    } catch { window._lxrCycle = c0; }
    return html;
  };
  window.addEventListener('resize', () => requestAnimationFrame(after));
  /* The "now" marker moves with the clock. */
  setInterval(() => {
    const pill = document.getElementById('lxr-nowpill'), line = document.getElementById('lxr-nowline');
    if (!pill || !line || !last || !last.hasNow) return;
    const now = new Date(), m = now.getHours() * 60 + now.getMinutes() + (last.mg < 1440 && last.mgN > 1440 && (now.getHours() * 60 + now.getMinutes()) < last.mg ? 1440 : 0);
    if (m < last.mg || m > last.mgN) { renderPrayerView(); return; }
    let i = 0; while (i < 8 && m > last.bnd[i + 1]) i++;
    const p = (last.X[i] + (last.X[i + 1] - last.X[i]) * (m - last.bnd[i]) / (last.bnd[i + 1] - last.bnd[i])) * 100;
    pill.style.left = line.style.left = p.toFixed(2) + '%'; pill.firstElementChild.textContent = hm(m);
  }, 30000);
})();
