'use strict';
/* 99 Names on the Linux desktop: a map of all 99 names by learning stage, the names in sets of five
   (Tirmidhi's order), and a multiple-choice quiz (meaning → name, name → meaning, listen → name) graded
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

  /* ── Map and sets, above the name cards ── */
  function overviewHTML(){
    const counts = [0, 0, 0, 0];
    for (const n of ASMA_NAMES) counts[stage(n.id)]++;
    const label = [t('New', 'جديد'), t('Learning', 'قيد التعلّم'), t('Reviewing', 'مراجعة'), t('Learned', 'محفوظ')];
    const setRows = sets().map((names, i) => {
      const st = names.map(n => stage(n.id));
      const learned = st.filter(s => s >= 2).length, started = st.some(s => s > 0);
      const status = learned === names.length ? '<span class="lx-ok">✓</span>' : started ? `${learned}/${names.length}` : t('new', 'جديدة');
      return `<button type="button" class="lx-set" onclick="lxAsmaQuiz({set:${i}})" title="${t('Practise this set', 'تدرّب على هذه المجموعة')}">
        <span class="lx-set-n">${i + 1}</span><span class="lx-set-names" dir="rtl" lang="ar">${names.map(n => n.ar).join(' · ')}</span><span class="lx-set-st">${status}</span></button>`;
    }).join('');
    const c = asmaSrsCounts();
    return `<section class="lx-asma" aria-label="${t('Learning progress', 'تقدّم الحفظ')}">
      <div class="lx-panel lx-asma-map">
        <div class="lx-list-head"><h2>${t('Your 99 names', 'أسماؤك التسعة والتسعون')}</h2><span class="lx-muted">${t(`${c.due} to revise today · ${c.fresh} new`, `${c.due} للمراجعة اليوم · ${c.fresh} جديدة`)}</span></div>
        <div class="lx-map">${ASMA_NAMES.map(n => `<button type="button" class="lx-cell s${stage(n.id)}" title="${n.id}. ${esc(n.transliteration)} · ${esc(n.meaningEn)}" onclick="openAsmaDetail(${n.id})"></button>`).join('')}</div>
        <div class="lx-legend">${label.map((l, i) => `<span><i class="lx-cell s${i}"></i>${l} ${counts[i]}</span>`).join('')}</div>
        <div class="lx-actions lx-asma-actions">
          <button class="lx-btn lx-pri" onclick="lxAsmaQuiz({})">${t('Quiz: today\'s names', 'اختبار: أسماء اليوم')}</button>
          <button class="lx-btn" onclick="lxAsmaQuiz({mode:'listen'})">${t('Listen and pick', 'استمع واختر')}</button>
          <button class="lx-btn" onclick="startFlashcards()">${t('Flashcards', 'البطاقات')}</button>
        </div>
      </div>
      <div class="lx-panel lx-asma-sets">
        <div class="lx-list-head"><h2>${t('Sets of five', 'مجموعات من خمسة')}</h2><span class="lx-muted">${t('Learn one set, then the next', 'احفظ مجموعة ثم التي تليها')}</span></div>
        <div class="lx-sets">${setRows}</div>
      </div>
    </section>`;
  }

  const originalGrid = window.renderAsmaGrid;
  window.renderAsmaGrid = function () {
    const result = originalGrid.apply(this, arguments);
    const host = document.getElementById('asma-body');
    const anchor = host?.querySelector('.asma-search-wrap');
    if (anchor) {
      host.querySelector('.asma-progress-card')?.remove();
      anchor.insertAdjacentHTML('beforebegin', overviewHTML());
    }
    return result;
  };

  /* ── Multiple-choice quiz in the flashcard overlay ── */
  let quiz = null;
  function deckFor(opts){
    if (Number.isInteger(opts.set)) return shuffle([...sets()[opts.set]]);
    let deck = typeof buildFlashcardDeck === 'function' ? buildFlashcardDeck('due') : [];
    if (!deck.length) deck = ASMA_NAMES.filter(n => stage(n.id) === 0).slice(0, SET);
    if (!deck.length) deck = shuffle([...ASMA_NAMES]).slice(0, 10);
    return deck;
  }
  window.lxAsmaQuiz = async function (opts = {}) {
    ensureFlashOverlay();
    await loadMemorized();
    const deck = deckFor(opts);
    quiz = { deck, i: 0, mode: opts.mode || 'meaning', answered: null, retry: new Set(), correct: 0, missed: 0 };
    $('flash-overlay').classList.add('open');
    lockBody();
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
    const prompt = q.mode === 'name'
      ? `<div class="lx-q-ar" dir="rtl" lang="ar">${n.ar}</div>${AR() ? '' : `<div class="lx-muted">${esc(n.transliteration)}</div>`}`
      : q.mode === 'listen'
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
    if (q.mode === 'listen' && !q.answered && !q.played) { q.played = true; window.lxAsmaPlay(n.id); }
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

  function renderDone(){
    const q = quiz, c = asmaSrsCounts();
    $('flash-body').innerHTML = `<div class="lx-quiz lx-q-done">
      <div class="lx-q-en">${t('Session complete', 'اكتملت الجلسة')}</div>
      <div class="lx-muted">${t(`${q.correct} right first time · ${q.missed} to practise again · ${c.due} still due today`, `${q.correct} صحيحة من أول مرة · ${q.missed} للتدرّب · ${c.due} ما زالت للمراجعة اليوم`)}</div>
      <div class="lx-actions"><button class="lx-btn lx-pri" onclick="lxAsmaQuiz({})">${t('Another round', 'جولة أخرى')}</button><button class="lx-btn" onclick="lxAsmaStop()">${t('Back to the names', 'رجوع إلى الأسماء')}</button></div>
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
