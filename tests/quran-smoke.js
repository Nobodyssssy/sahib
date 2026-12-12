(async()=>{
 const results=[]; const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const check=(name,ok)=>results.push({name,pass:!!ok});
 /* Audio playback/download checks need network access to the audio hosts. */
 await openQuranView(1);
 check('Quran view active',document.querySelector('#view-quran.active'));
 check('114 surah options',document.querySelectorAll('#quran-surah-select option').length===114);
 check('Al-Fatihah ayahs',document.querySelectorAll('.quran-ayah').length===7);
 check('Tajweed spans rendered',document.querySelectorAll('.quran-text .tj-madda_normal').length>0);
 check('Ayah end markers',document.querySelector('.quran-text:not(.quran-guide-example)').querySelectorAll('.quran-end').length===7);
 check('Nine reciters incl. Shuraim + hadr',QURAN_RECITERS.length===9&&QURAN_RECITERS.some(r=>r.id==='shuraim')&&QURAN_RECITERS.some(r=>r.id==='maher')&&QURAN_RECITERS.filter(r=>r.style==='hadr').length===2);
 check('Hadr reciter URLs',QURAN_RECITERS.find(r=>r.id==='basati').surah(2).includes('media.way2quran.com/amr-al-basati/'));
 check('Reciter select options',document.querySelectorAll('#quran-reciter-select option').length===9);
 await openQuranView(2,255);
 check('Al-Baqarah ayah count',document.querySelectorAll('.quran-ayah').length===286);
 check('Position 2:255 active',document.querySelector('.quran-ayah.active')?.dataset.ayah==='255');
 check('Bismillah header present',!!document.querySelector('.quran-bismillah'));
 await openQuranView(9);
 check('No bismillah in surah 9',!document.querySelector('.quran-bismillah'));
 check('At-Tawbah ayahs',document.querySelectorAll('.quran-ayah').length===129);
 /* Tajweed toggle */
 document.querySelector('#quran-tajweed-toggle').click();await wait(120);
 check('Tajweed off removes classes',document.querySelectorAll('.quran-text:not(.quran-guide-example) .tj').length===0);
 document.querySelector('#quran-tajweed-toggle').click();await wait(120);
 check('Tajweed back on',document.querySelector('.quran-text:not(.quran-guide-example)').querySelectorAll('.tj').length>0);
 /* Font size persists */
 const fs0=quranState.fontSize;document.querySelector('#quran-font-in').click();
 check('Font size grows',quranState.fontSize===Math.min(44,fs0+2));
 /* Sudais: per-surah mode disables repeat-ayah */
 const sel=document.querySelector('#quran-reciter-select');sel.value='sudais';sel.dispatchEvent(new Event('change'));await wait(150);
 check('Sudais repeat-ayah disabled',document.querySelector('#quran-repeat-ayah').disabled===true);
 sel.value='alafasy';sel.dispatchEvent(new Event('change'));await wait(150);
 check('Alafasy repeat-ayah enabled',document.querySelector('#quran-repeat-ayah').disabled===false);
 /* Persistence */
 const saved=await store.getMeta('quran');
 check('State persisted',saved&&saved.surah===9&&typeof saved.fontSize==='number');
 /* Surah index landing */
 await openQuranView();
 check('Index shows 114 cards',document.querySelectorAll('.quran-card').length===114);
 document.querySelector('#quran-index-search').value='the cave';document.querySelector('#quran-index-search').dispatchEvent(new Event('input'));
 check('Index search filters',document.querySelectorAll('.quran-card').length===1&&document.querySelector('.quran-card')?.dataset.surah==='18');
 document.querySelector('#quran-index-search').value='';document.querySelector('#quran-index-search').dispatchEvent(new Event('input'));
 document.querySelector('.quran-card[data-surah="112"]').click();await wait(250);
 check('Card opens reading view',document.querySelectorAll('.quran-ayah').length===4);
 /* Shuraim is per-ayah (IslamicNetwork) like Alafasy/Al-Husary */
 check('Shuraim per-ayah mode',QURAN_RECITERS.find(r=>r.id==='shuraim').mode==='ayah');
 const sel2=document.querySelector('#quran-reciter-select');sel2.value='shuraim';sel2.dispatchEvent(new Event('change'));await wait(200);
 check('Shuraim repeat-ayah enabled',document.querySelector('#quran-repeat-ayah')?.disabled===false);
 check('Shuraim ayah URL is IslamicNetwork',QURAN_RECITERS.find(r=>r.id==='shuraim').ayah(112,1).includes('cdn.islamic.network/quran/audio/64/ar.saoodshuraym/6222.mp3'));
 sel2.value='alafasy';sel2.dispatchEvent(new Event('change'));await wait(200);
 check('Volume control exists',!!document.querySelector('#quran-volume'));
 check('Speed control exists',!!document.querySelector('#quran-speed'));
 /* Tajweed guide: bundled example clips */
 const guideBtn=document.querySelector('.quran-guide-play[data-cls="ghunnah"]');
 check('Guide has play buttons',document.querySelectorAll('.quran-guide-play').length===17);
 guideBtn?.click();await wait(1200);
 /* Headless Chrome may reject play() without real user activation
    (NotAllowedError); assert the bundled clip loads instead. */
 check('Guide clip loads',guideBtn&&quranGuideAudio&&quranGuideAudio.dataset.cls==='ghunnah'&&quranGuideAudio.readyState>=2&&!quranGuideAudio.error);
 quranGuideAudio?.pause();await wait(150);
 /* Playback: short surah, per-ayah advance */
 await openQuranView(112);
 document.querySelector('#quran-play').click();
 let srcOk=false;
 for(let i=0;i<12;i++){await wait(400);if(/11200[12]/.test(String(quranAudio.src))){srcOk=true;break}}
 check('Audio targets per-ayah file',srcOk);
 /* Headless Chrome may reject play() without trusted activation, so
    verify the advance wiring deterministically: ended -> next ayah. */
 quranAudio?.pause();_setAyah(1,{scroll:false});_onAudioEnded();await wait(900);
 check('Playback advances ayahs',Number(document.querySelector('.quran-ayah.active')?.dataset.ayah)===2&&/112002/.test(String(quranAudio.src)));
 document.querySelector('#quran-play')?.click();quranAudio.pause();
 /* Offline download of the short surah, then remove */
 await openQuranView(112,1);
 document.querySelector('#quran-download-btn').click();
 let downloaded=false;
 for(let i=0;i<40;i++){await wait(500);if(document.querySelector('#quran-download-btn')?.dataset.state==='done'){downloaded=true;break}}
 check('Surah audio downloads',downloaded);
 const cache=await caches.open('sahib-quran-audio-v1');const keys=await cache.keys();
 check('Cached surah files',keys.length===4);
 document.querySelector('#quran-download-btn').click();await wait(600);
 const keysAfter=await cache.keys();
 check('Download removable',keysAfter.length===0);
 /* No runtime calls to the text API (bundled offline dataset) */
 const apiCalls=performance.getEntriesByType('resource').map(r=>r.name).filter(u=>u.includes('api.quran.com'));
 check('No runtime Quran API calls',apiCalls.length===0);
 check('No horizontal overflow',document.documentElement.scrollWidth<=innerWidth);
 /* Linux workspace (js/linux-quran.js): cards landing with tabs, reader with bottom bar and dialog. Skipped in the shared build. */
 if(document.documentElement.classList.contains('linux-desktop')){
  await openQuranView();await wait(300);
  check('Linux: opens on the 114 surah cards',document.querySelectorAll('.quran-card').length===114&&!!document.querySelector('.quran-index'));
  lxqTab('juz');check('Linux: 30 juz cards',document.querySelectorAll('#quran-cards .quran-card').length===30);
  document.querySelectorAll('#quran-cards .quran-card')[29].click();await wait(300);
  check('Linux: juz 30 opens An-Naba',quranState.surah===78&&quranState.ayah===1);
  check('Linux: reader has audio bar, header buttons, dialog',!!document.querySelector('.lxq-bar #quran-play')&&!!document.getElementById('lxq-listen')&&!!document.querySelector('.lxq-modal .quran-guide-play'));
  document.getElementById('lxq-rules').click();check('Linux: Tajweed rules dialog opens',!document.querySelector('.lxq-modal').hidden);
  document.querySelector('.lxq-close').click();check('Linux: Tajweed rules dialog closes',document.querySelector('.lxq-modal').hidden);
  await openQuranView(18,10);await wait(200);lxqToggleBookmark();
  check('Linux: bookmark saved',JSON.parse(localStorage.getItem('sahib-quran-bookmarks')||'[]').some(b=>b.s===18&&b.a===10));
  lxqToggleBookmark();localStorage.removeItem('sahib-quran-bookmarks');
  await openQuranView();await wait(200);lxqTab('surah');
 }
 return results;
})()
