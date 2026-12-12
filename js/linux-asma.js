'use strict';
/* 99 Names on the Linux desktop: a map of all 99 names by learning stage, the names in sets of five
   (Nablisi lesson order), and a multiple-choice quiz (meaning → name, name → meaning, listen → name) graded
   through the same spaced-review boxes as the flashcards (js/asma.js, js/asma-srs.js).
   Augments the existing page; active only when js/linux-shell.js marked the page as the Linux desktop. */
(() => {
  if (!document.documentElement.classList.contains('linux-desktop') || typeof renderAsmaGrid !== 'function') return;
  const AR = () => typeof _asmaLang !== 'undefined' ? _asmaLang === 'ar' : window.SAHIB_I18N?.language === 'ar';
  const t = (en, arabic) => AR() ? arabic : en;
  const SET = 5;
  const sets = () => { const out = []; for (let i = 0; i < ASMA_NAMES.length; i += SET) out.push(ASMA_NAMES.slice(i, i + SET)); return out; };
  /* Stage from the Leitner box: 0 new, 1 learning (boxes 1-2), 2 reviewing (3-4), 3 learned (5-6). */
  const stage = id => { const e = getAsmaSrs()[id]; if (!e || !e.box) return 0; return e.box <= 2 ? 1 : e.box <= 4 ? 2 : 3; };
  const meaning = n => AR() ? n.tafsirAr : n.meaningEn;
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ── Study workshop: progress and sets (left), name cards (centre), inspector (right) ── */
  let sel = null, selSet = null;
  const entry = id => getAsmaSrs()[id] || null;
  const status = n => isMemorized(n.id) ? 'memo' : (entry(n.id) && entry(n.id).box ? 'learning' : 'new');
  const isDue = n => { const e = entry(n.id); return !!(e && e.box && e.due <= srsDay()); };
  const statusLabel = k => ({ memo: t('Memorised', 'محفوظ'), learning: t('Learning', 'قيد التعلّم'), new: t('New', 'جديد') })[k];
  const FILTERS = () => [
    ['all', t('All', 'الكل'), n => true],
    ['memorized', t('Memorised', 'محفوظة'), n => status(n) === 'memo'],
    ['learning', t('Learning', 'قيد التعلّم'), n => status(n) === 'learning'],
    ['due', t('Review due', 'مراجعة'), isDue],
    ['new', t('Not started', 'لم تبدأ'), n => status(n) === 'new'],
  ];
  const setOf = id => Math.floor(ASMA_NAMES.findIndex(n => n.id === id) / SET);

  function leftHTML(){
    const total = ASMA_NAMES.length;
    const memo = ASMA_NAMES.filter(n => status(n) === 'memo').length;
    const learning = ASMA_NAMES.filter(n => status(n) === 'learning').length;
    const fresh = total - memo - learning, c = asmaSrsCounts();
    const w = v => (v / total * 100).toFixed(2) + '%';
    const setRows = sets().map((names, i) => {
      const m = names.filter(n => status(n) === 'memo').length, started = names.some(n => status(n) !== 'new');
      const st = m === names.length ? t('Memorised', 'محفوظة') : started ? t('Learning', 'قيد التعلّم') : t('New', 'جديدة');
      const first = names[0].no, last = names[names.length - 1].no;
      return `<div class="lx-set ${selSet === i ? 'on' : ''}" role="button" tabindex="0" onclick="lxAsmaSet(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();lxAsmaSet(${i})}">
        <div class="lx-set-top"><b>${t('Set', 'مجموعة')} ${i + 1} <span class="lx-muted">(${first}–${last})</span></b><span class="lx-set-st ${m === names.length ? 'done' : ''}">${st} · ${m}/${names.length}</span></div>
        <div class="lx-set-names" dir="rtl" lang="ar">${names.map(n => n.ar).join(' · ')}</div>
        <button type="button" class="lx-link lx-set-go" onclick="event.stopPropagation();lxAsmaQuiz({set:${i}})">${t('Practise set', 'تدرّب')}</button>
      </div>`;
    }).join('');
    return `<aside class="lx-panel lx-ws-left" aria-label="${t('Memorisation progress and sets', 'تقدّم الحفظ والمجموعات')}">
      <div class="lx-list-head"><h2>${t('Progress and sets', 'التقدّم والمجموعات')}</h2></div>
      <div class="lx-prog">
        <div class="lx-prog-n"><b>${memo}</b> / ${total} <span class="lx-muted">${t('memorised', 'محفوظة')}</span></div>
        <div class="lx-prog-bar" role="img" aria-label="${memo} ${t('memorised', 'محفوظة')}, ${learning} ${t('learning', 'قيد التعلّم')}, ${fresh} ${t('new', 'جديدة')}"><i class="s3" style="width:${w(memo)}"></i><i class="s1" style="width:${w(learning)}"></i></div>
        <div class="lx-prog-key"><span><i class="s3"></i>${t('Memorised', 'محفوظة')} ${memo}</span><span><i class="s1"></i>${t('Learning', 'قيد التعلّم')} ${learning}</span><span><i class="s0"></i>${t('New', 'جديدة')} ${fresh}</span></div>
        <div class="lx-muted lx-prog-due">${t(`${c.due} to revise today · ${c.fresh} new available`, `${c.due} للمراجعة اليوم · ${c.fresh} جديدة`)}</div>
      </div>
      <div class="lx-ws-actions">
        <button class="lx-btn lx-pri" onclick="lxAsmaQuiz({})">${t('Quiz: today\'s names', 'اختبار: أسماء اليوم')}</button>
        <button class="lx-btn" onclick="lxAsmaQuiz({pool:'memorized'})" ${memo ? '' : 'disabled'} title="${t('Quiz yourself on the names you have memorised', 'اختبر نفسك في الأسماء المحفوظة')}">${t('Revise memorised', 'مراجعة المحفوظة')}</button>
        <button class="lx-btn" onclick="lxAsmaQuiz({mode:'listen'})">${t('Listen and pick', 'استمع واختر')}</button>
        <button class="lx-btn" onclick="startFlashcards()">${t('Flashcards', 'البطاقات')}</button>
      </div>
      <div class="lx-list-head"><h2>${t('Sets of five', 'مجموعات من خمسة')}</h2><span class="lx-muted">${selSet === null ? '' : `<button type="button" class="lx-link" onclick="lxAsmaSet(null)">${t('Show all', 'عرض الكل')}</button>`}</span></div>
      <div class="lx-sets">${setRows}</div>
    </aside>`;
  }

  function cardHTML(n){
    const k = status(n), noAudio = !!n.noAudio, due = isDue(n);
    return `<article class="lx-card ${sel === n.id ? 'sel' : ''} k-${k}" tabindex="0" onclick="lxAsmaSelect(${n.id})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();lxAsmaSelect(${n.id})}">
      <div class="lx-card-top"><span class="lx-badge k-${k}">${n.no} · ${statusLabel(k)}</span>${due ? `<span class="lx-badge due">${t('Due', 'مستحقة')}</span>` : ''}</div>
      <div class="lx-card-ar" dir="rtl" lang="ar">${n.ar}</div>
      <div class="lx-card-tr" dir="ltr">${esc(n.transliteration)}</div>
      <div class="lx-card-mean">${esc(meaning(n))}</div>
      <div class="lx-card-btns">
        ${noAudio ? '' : `<button type="button" class="lx-btn" onclick="event.stopPropagation();lxAsmaPlay(${n.id})">${icon('play', 13)} ${t('Listen', 'استمع')}</button>`}
        <button type="button" class="lx-btn ${k === 'memo' ? 'lx-pri' : ''}" onclick="event.stopPropagation();lxAsmaMark(${n.id})">${k === 'memo' ? t('Memorised ✓', 'محفوظ ✓') : t('Mark memorised', 'علّم محفوظًا')}</button>
      </div>
    </article>`;
  }

  function centerHTML(list){
    const filters = FILTERS();
    const chips = filters.map(([key, label, fn]) => `<button type="button" class="lx-chip ${_asmaFilter === key ? 'on' : ''}" aria-pressed="${_asmaFilter === key}" onclick="lxAsmaFilter('${key}')">${label} <span>${ASMA_NAMES.filter(fn).length}</span></button>`).join('');
    const head = selSet === null ? t('All names', 'كل الأسماء') : t(`Set ${selSet + 1}: names ${selSet * SET + 1}–${Math.min(ASMA_NAMES.length, selSet * SET + SET)}`, `المجموعة ${selSet + 1}: الأسماء ${selSet * SET + 1}–${Math.min(ASMA_NAMES.length, selSet * SET + SET)}`);
    return `<section class="lx-panel lx-ws-center" aria-label="${t('Study cards', 'بطاقات الدراسة')}">
      <div class="lx-list-head"><h2>${head}</h2><span class="lx-muted">${list.length} ${t('names', 'اسم')}</span></div>
      <div class="lx-chips" role="group" aria-label="${t('Filter', 'تصفية')}">${chips}</div>
      <div class="lx-ws-search"><input type="search" id="asma-search" class="fi" placeholder="${t('Search names by Arabic, meaning or number…', 'ابحث بالاسم أو المعنى أو الرقم…')}" value="${esc(_asmaQuery)}" oninput="onAsmaSearch(this.value)"></div>
      <div class="lx-cards-scroll">${list.length ? `<div class="lx-cards">${list.map(cardHTML).join('')}</div>` : `<div class="lx-empty">${t('No names match.', 'لا توجد نتائج.')}</div>`}</div>
    </section>`;
  }

  function inspectorHTML(){
    const n = getAsmaById(sel);
    if (!n) return `<aside class="lx-panel lx-ws-right" id="lx-inspector"><div class="lx-empty">${t('Select a name to see its details.', 'اختر اسمًا لعرض تفاصيله.')}</div></aside>`;
    const k = status(n), e = entry(n.id), verse = (n.quran || [])[0];
    const tafsir = AR() ? n.tafsirAr : n.tafsirEn;
    const nextDays = e && e.box ? Math.max(0, e.due - srsDay()) : null;
    const next = nextDays === null ? t('Not started', 'لم يبدأ') : nextDays === 0 ? t('Due today', 'اليوم') : t(`In ${nextDays} day${nextDays === 1 ? '' : 's'}`, `بعد ${nextDays} يوم`);
    return `<aside class="lx-panel lx-ws-right" id="lx-inspector" aria-label="${t('Selected name', 'الاسم المحدد')}">
      <div class="lx-list-head"><h2>${t('Name', 'الاسم')} ${n.no} · ${esc(n.transliteration)}</h2><span class="lx-badge k-${k}">${statusLabel(k)}</span></div>
      <div class="lx-insp-hero"><div class="lx-insp-ar" dir="rtl" lang="ar">${n.ar}</div><div class="lx-insp-tr">${esc(n.transliteration)} · ${esc(n.meaningEn)}</div></div>
      <div class="lx-insp-body">
        <h3>${t('Meaning', 'المعنى')}</h3><p ${AR() ? 'dir="rtl" lang="ar"' : ''}>${esc(tafsir || '')}</p>
        ${verse ? `<h3>${t('In the Quran', 'من القرآن')}</h3><div class="lx-insp-verse" dir="rtl" lang="ar">${verse.arabic || ''}</div>${AR() ? '' : `<p class="lx-muted">${esc(verse.translation || '')}</p>`}<p class="lx-muted lx-insp-ref">${esc(verse.surah || '')} : ${verse.ayah != null ? verse.ayah : ''}</p>` : ''}
        <h3>${t('Spaced review', 'المراجعة المتباعدة')}</h3>
        <dl class="lx-insp-dl"><dt>${t('State', 'الحالة')}</dt><dd>${statusLabel(k)}</dd><dt>${t('Next review', 'المراجعة القادمة')}</dt><dd>${next}</dd><dt>${t('Seen / missed', 'المراجعات / الأخطاء')}</dt><dd>${e ? `${e.seen || 0} / ${e.miss || 0}` : '0 / 0'}</dd></dl>
      </div>
      <div class="lx-insp-actions">
        ${n.noAudio ? '' : `<button type="button" id="asma-audio-btn" class="lx-btn" data-asma-id="${n.id}" onclick="lxAsmaPlay(${n.id})">${icon('play', 14)} <span>${t('Play', 'استمع')}</span></button>`}
        <button type="button" class="lx-btn ${k === 'memo' ? '' : 'lx-pri'}" onclick="lxAsmaMark(${n.id})">${k === 'memo' ? t('Remove from memorised', 'إزالة من المحفوظ') : t('Mark memorised', 'علّم محفوظًا')}</button>
        <button type="button" class="lx-btn" onclick="lxAsmaQuiz({set:${setOf(n.id)}})">${t('Practise its set', 'تدرّب على مجموعته')}</button>
        <button type="button" class="lx-btn" onclick="openAsmaDetail(${n.id})">${t('Full details', 'التفاصيل الكاملة')}</button>
      </div>
    </aside>`;
  }

  window.renderAsmaGrid = function () {
    const host = document.getElementById('asma-body');
    if (!host) return;
    const old = host.querySelector('.lx-cards-scroll'), top = old ? old.scrollTop : 0;
    if (!FILTERS().some(f => f[0] === _asmaFilter)) _asmaFilter = 'all';
    const filter = FILTERS().find(f => f[0] === _asmaFilter)[2];
    let list = searchAsma(_asmaQuery).filter(filter);
    if (selSet !== null) list = list.filter(n => setOf(n.id) === selSet);
    if (sel === null || !getAsmaById(sel)) sel = (list[0] || ASMA_NAMES[0]).id;
    host.innerHTML = `<div class="asma-header"><div class="asma-title-block"><div class="asma-title">${t('99 Names of Allah', 'أسماء الله الحسنى')}</div><div class="asma-subtitle">${t('Study and memorisation', 'الدراسة والحفظ')}</div></div>
      <div class="asma-lang-toggle"><button class="quote-lang-btn ${_asmaLang === 'ar' ? 'on' : ''}" onclick="setAsmaLang('ar')">عربي</button><button class="quote-lang-btn ${_asmaLang === 'en' ? 'on' : ''}" onclick="setAsmaLang('en')">EN</button></div></div>
      <div class="lx-ws">${leftHTML()}${centerHTML(list)}${inspectorHTML()}</div>`;
    const sc = host.querySelector('.lx-cards-scroll'); if (sc) sc.scrollTop = top;
  };

  window.lxAsmaFilter = key => { _asmaFilter = key; window.renderAsmaGrid(); };
  window.lxAsmaSet = i => { selSet = (i === null || selSet === i) ? null : i; sel = null; window.renderAsmaGrid(); };
  window.lxAsmaSelect = id => {
    sel = id;
    document.querySelectorAll('.lx-card.sel').forEach(c => c.classList.remove('sel'));
    document.querySelector(`.lx-card[onclick*="lxAsmaSelect(${id})"]`)?.classList.add('sel');
    const old = document.getElementById('lx-inspector');
    if (old) old.outerHTML = inspectorHTML();
  };
  window.lxAsmaMark = async id => { await toggleMemorized(id); sel = id; window.renderAsmaGrid(); };

  /* ── Multiple-choice quiz in the flashcard overlay ── */
  let quiz = null;
  function deckFor(opts){
    if (Number.isInteger(opts.set)) return shuffle([...sets()[opts.set]]);
    if (opts.pool === 'memorized') return shuffle(ASMA_NAMES.filter(n => isMemorized(n.id))).slice(0, 15);
    if (opts.mode === 'listen') return shuffle(ASMA_NAMES.filter(n => !n.noAudio)).slice(0, 10);
    let deck = typeof buildFlashcardDeck === 'function' ? buildFlashcardDeck('due') : [];
    if (!deck.length) deck = ASMA_NAMES.filter(n => stage(n.id) === 0).slice(0, SET);
    if (!deck.length) deck = shuffle([...ASMA_NAMES]).slice(0, 10);
    return deck;
  }
  window.lxAsmaQuiz = async function (opts = {}) {
    ensureFlashOverlay();
    await loadMemorized();
    const deck = deckFor(opts);
    if (!deck.length) {
      if (typeof toast === 'function') toast(t('No memorised names yet', 'لا توجد أسماء محفوظة بعد'), 'alert');
      return;
    }
    quiz = { opts0: opts, deck, i: 0, mode: opts.mode || 'meaning', answered: null, retry: new Set(), correct: 0, missed: 0 };
    if (!$('flash-overlay').classList.contains('open')) lockBody();
    $('flash-overlay').classList.add('open');
    renderQuestion();
  };

  function options(n){
    const pool = shuffle(ASMA_NAMES.filter(x => x.id !== n.id)).slice(0, 3);
    return shuffle([n, ...pool]);
  }

  function renderQuestion(){
    const q = quiz, n = q.deck[q.i];
    if (!n) return renderDone();
    if (!q.opts || q.optsFor !== n.id) { q.opts = options(n); q.optsFor = n.id; }
    const modes = [['meaning', t('Meaning → name', 'المعنى ← الاسم')], ['name', t('Name → meaning', 'الاسم ← المعنى')], ['listen', t('Listen', 'استماع')]];
    /* Some names have no recording: ask those by meaning instead. */
    const mode = q.mode === 'listen' && n.noAudio ? 'meaning' : q.mode;
    const prompt = mode === 'name'
      ? `<div class="lx-q-ar" dir="rtl" lang="ar">${n.ar}</div>${AR() ? '' : `<div class="lx-muted">${esc(n.transliteration)}</div>`}`
      : mode === 'listen'
        ? `<button class="lx-btn lx-q-play" onclick="lxAsmaPlay(${n.id})">${icon('play', 16)} ${t('Play the name', 'شغّل الاسم')}</button><div class="lx-muted">${t('Then pick what you heard', 'ثم اختر ما سمعت')}</div>`
        : `<div class="lx-q-en">${esc(meaning(n))}</div>`;
    const answerHTML = o => q.mode === 'name' ? esc(meaning(o)) : `<span dir="rtl" lang="ar">${o.ar}</span>`;
    const after = q.answered ? feedbackHTML(n, q.answered.right) : `<span class="lx-muted">${t('Press 1–4 to answer', 'اضغط 1–4 للإجابة')}${q.mode === 'listen' ? t(', Space to play again', '، ومسافة للإعادة') : ''}</span>`;
    $('flash-body').innerHTML = `<div class="lx-quiz">
      <div class="lx-q-top"><span>${q.i + 1} / ${q.deck.length}</span><span class="lx-modes">${modes.map(([m, l]) => `<button type="button" class="${m === q.mode ? 'on' : ''}" onclick="lxAsmaMode('${m}')">${l}</button>`).join('')}</span></div>
      <div class="lx-q-prompt">${prompt}</div>
      <div class="lx-opts ${q.mode === 'name' ? 'text' : ''}">${q.opts.map((o, k) => {
        const cls = q.answered ? (o.id === n.id ? ' right' : o.id === q.answered.picked ? ' wrong' : '') : '';
        return `<button type="button" class="lx-opt${cls}" onclick="lxAsmaAnswer(${o.id})" ${q.answered ? 'disabled' : ''}><kbd>${k + 1}</kbd>${answerHTML(o)}</button>`;
      }).join('')}</div>
      <div class="lx-q-after">${after}</div>
      <div class="lx-q-foot"><button class="lx-btn lx-ghost" onclick="lxAsmaStop()">${t('End', 'إنهاء')} <kbd>Esc</kbd></button>${q.answered ? `<button class="lx-btn lx-pri" onclick="lxAsmaNext()">${t('Next', 'التالي')} <kbd>Enter</kbd></button>` : ''}</div>
    </div>`;
    if (mode === 'listen' && !q.answered && !q.played) { q.played = true; window.lxAsmaPlay(n.id); }
  }

  function feedbackHTML(n, right){
    const head = right ? `<b class="lx-ok">${t('Correct.', 'صحيح.')}</b>` : `<b class="lx-bad">${t('Not this one: it comes back at the end.', 'ليست هذه: ستعود في آخر الجلسة.')}</b>`;
    return `${head} <span dir="rtl" lang="ar" class="lx-q-name">${n.ar}</span> ${AR() ? '' : `<b>${esc(n.transliteration)}</b> · ${esc(n.meaningEn)}`}
      <div class="lx-q-tafsir" ${AR() ? 'dir="rtl" lang="ar"' : ''}>${esc(AR() ? n.tafsirAr : n.tafsirEn)}</div>
      <button class="lx-link" onclick="openAsmaDetail(${n.id})">${t('More about this name', 'المزيد عن هذا الاسم')}</button>`;
  }

  window.lxAsmaPlay = id => { try { if (typeof toggleAsmaAudio === 'function') toggleAsmaAudio(id); } catch (err) { console.warn('[asma] audio', err); } };
  window.lxAsmaMode = mode => { if (!quiz || quiz.answered) return; quiz.mode = mode; quiz.played = false; renderQuestion(); };
  window.lxAsmaAnswer = async id => {
    const q = quiz; if (!q || q.answered) return;
    const n = q.deck[q.i], right = id === n.id, first = !q.retry.has(n.id);
    q.answered = { picked: id, right };
    if (first) {
      if (right) q.correct++; else q.missed++;
      await gradeAsma(n.id, right);
      if (!right) { q.retry.add(n.id); q.deck.push(n); }
    } else if (right) await retryPassedAsma(n.id);
    renderQuestion();
  };
  window.lxAsmaNext = () => {
    const q = quiz; if (!q || !q.answered) return;
    q.i++; q.answered = null; q.played = false; q.opts = null;
    if (typeof stopAsmaAudio === 'function') stopAsmaAudio();
    renderQuestion();
  };
  window.lxAsmaStop = () => { quiz = null; if (typeof stopAsmaAudio === 'function') stopAsmaAudio(); stopFlashcards(); renderAsmaGrid(); };

  window.quizOpts = () => (quiz && quiz.opts0 && !Number.isInteger(quiz.opts0.set)) ? quiz.opts0 : {};
  function renderDone(){
    const q = quiz, c = asmaSrsCounts();
    $('flash-body').innerHTML = `<div class="lx-quiz lx-q-done">
      <div class="lx-q-en">${t('Session complete', 'اكتملت الجلسة')}</div>
      <div class="lx-muted">${t(`${q.correct} right first time · ${q.missed} to practise again · ${c.due} still due today`, `${q.correct} صحيحة من أول مرة · ${q.missed} للتدرّب · ${c.due} ما زالت للمراجعة اليوم`)}</div>
      <div class="lx-actions"><button class="lx-btn lx-pri" onclick="lxAsmaQuiz(quizOpts())">${t('Another round', 'جولة أخرى')}</button><button class="lx-btn" onclick="lxAsmaStop()">${t('Back to the names', 'رجوع إلى الأسماء')}</button></div>
    </div>`;
  }

  document.addEventListener('keydown', e => {
    if (!quiz || !document.getElementById('flash-overlay')?.classList.contains('open') || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    if (e.target?.closest?.('input, textarea, select')) return;
    const n = quiz.deck[quiz.i];
    if (e.key === 'Escape') { e.preventDefault(); window.lxAsmaStop(); }
    else if (/^[1-4]$/.test(e.key) && n && !quiz.answered) { e.preventDefault(); window.lxAsmaAnswer(quiz.opts[+e.key - 1].id); }
    else if (e.key === 'Enter' && quiz.answered) { e.preventDefault(); window.lxAsmaNext(); }
    else if (e.key === ' ' && n) { e.preventDefault(); window.lxAsmaPlay(n.id); }
  }, true);
})();
