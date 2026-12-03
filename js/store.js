'use strict';
/* ═══════════════════════════════════════════════════════════
Store — high-level persistence layer
Backed by IndexedDB (via js/db.js)
═══════════════════════════════════════════════════════════ */
const store = (() => {
  let _cache = { cats: [], adkar: [], favs: [], counters: {}, meta: {} };
  let _ready = false;
  let _readyResolvers = [];
  let _resetPending = null;
  let _counterWrites = Promise.resolve();
  let _counterDay = null;
  let _persistedCounters = {};

  /* Local calendar day, YYYY-MM-DD. DST-safe: derived from local date parts, never from 24h arithmetic. */
  function dayKey(d = new Date()){
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }

  function _markReady(){
    _ready = true;
    _readyResolvers.forEach(fn => fn());
    _readyResolvers = [];
  }
  function whenReady(){
    if(_ready) return Promise.resolve();
    return new Promise(resolve => _readyResolvers.push(resolve));
  }

  async function migrateFromLocalStorage(){
    const alreadyMigrated = await db.meta.get('migrated');
    if(alreadyMigrated) return;
    console.log('[store] First run — migrating from localStorage…');
    const lsCats = readLS('cats'), lsData = readLS('adkar'), lsFavs = readLS('favs'), lsCounters = readLS('counters');
    if(lsCats && Array.isArray(lsCats)) await db.cats.putMany(lsCats);
    if(lsData && Array.isArray(lsData)) await db.adkar.putMany(lsData);
    if(lsFavs && Array.isArray(lsFavs)) await db.favs.putMany(lsFavs);
    if(lsCounters && typeof lsCounters === 'object'){
      for (const [k, v] of Object.entries(lsCounters)) {
        const id = Number(String(k).replace(/^c_/, ''));
        if(!Number.isNaN(id)) await db.counters.set(id, v);
      }
    }
    await db.meta.set('migrated', true);
  }
  function readLS(key){ try{ return JSON.parse(localStorage.getItem(key)); }catch{ return null; } }

  async function loadAll(){
    await migrateFromLocalStorage();
    const [cats, adkar, favs, countersArr, metaAll] = await Promise.all([
       db.cats.getAll(), db.adkar.getAll(), db.favs.getAll(), db.counters.getAll(),
       Promise.all([ db.meta.get('lastReset').then(v=>['lastReset',v]), db.meta.get('prefs').then(v=>['prefs',v]) ]).then(Object.fromEntries),
     ]);
    _cache.cats = cats; _cache.adkar = adkar; _cache.favs = favs; _cache.meta = metaAll;
    await loadCounters(countersArr, _cache.meta.lastReset);
    _markReady();
    return _cache;
  }

  /* Counters are stored as {id, count, day}. Only rows stamped with today's day count; older rows read as 0. */
  async function loadCounters(rows, legacyLastReset){
    const today = dayKey();
    const legacyToday = legacyLastReset === today || legacyLastReset === new Date().toDateString();
    _counterDay = today;
    _cache.counters = {};
    _persistedCounters = {};
    for (const row of rows || []) {
      let day = row.day;
      if (!day && legacyToday) { day = today; await db.counters.set(row.id, row.count, today); }
      if (day !== today) continue;
      _cache.counters[`c_${row.id}`] = row.count;
      _persistedCounters[`c_${row.id}`] = row.count;
    }
  }

  /* Drops yesterday's counts in place (so every alias of the map sees it). Returns true if the day changed. */
  function rolloverCounters(){
    const today = dayKey();
    if (_counterDay === today) return false;
    _counterDay = today;
    for (const k of Object.keys(_cache.counters)) delete _cache.counters[k];
    _persistedCounters = {};
    return true;
  }

  /* Adhkar in both the morning and evening sets are recited twice a day, so the evening
     pass has its own slot (-id). Morning and every other place keep the plain id. */
  function counterId(item, cat){
    const c = item.categories || [];
    return cat === 'masaa' && c.includes('sabah') && c.includes('masaa') ? -item.id : item.id;
  }

  /* Next local midnight in ms. Built from local date parts, so a 23h/25h DST day is still one day. */
  function nextResetAt(from = new Date()){
    return new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1, 0, 0, 0, 0).getTime();
  }

  function getCats(){ return _cache.cats; }
  function getAdkar(){ return _cache.adkar; }
  function getFavs(){ return _cache.favs; }
  function getCounters(){ return _cache.counters; }
  function getLastReset(){ return _cache.meta.lastReset || ''; }
  function getPrefs(){ return _cache.meta.prefs || {}; }

  async function saveCats(list){ _cache.cats = list; await db.cats.clear(); await db.cats.putMany(list); }
  async function putCat(cat){ await db.cats.put(cat); const i = _cache.cats.findIndex(c => c.key === cat.key); if(i >= 0) _cache.cats[i] = cat; else _cache.cats.push(cat); }
  async function deleteCat(key){ await db.cats.delete(key); _cache.cats = _cache.cats.filter(c => c.key !== key); }

  async function saveAdkar(list){ _cache.adkar = list; await db.adkar.clear(); await db.adkar.putMany(list); }
  async function putAdkar(item){ await db.adkar.put(item); const i = _cache.adkar.findIndex(a => a.id === item.id); if(i >= 0) _cache.adkar[i] = item; else _cache.adkar.push(item); }
  async function deleteAdkar(id){ await db.adkar.delete(id); _cache.adkar = _cache.adkar.filter(a => a.id !== id); }
  async function deleteAdkarByCat(catKey){ await db.adkar.deleteByCat(catKey); _cache.adkar = _cache.adkar.filter(a => a.cat !== catKey); }

  async function saveFavs(ids){ _cache.favs = [...ids]; await db.favs.clear(); await db.favs.putMany(ids); }
  async function addFav(id){ if(_cache.favs.includes(id)) return; _cache.favs.push(id); await db.favs.add(id); }
  async function removeFav(id){ _cache.favs = _cache.favs.filter(x => x !== id); await db.favs.remove(id); }

  function _queueCounterWrite(fn){
    _counterWrites = _counterWrites.catch(()=>{}).then(fn);
    return _counterWrites;
  }
  const _idOf = k => Number(String(k).replace(/^c_/, ''));

  /* Flushes only counters that changed, one id at a time. Never dumps a whole (possibly stale) map. */
  async function saveCounters(obj){
    const rolled = rolloverCounters();
    if (!rolled && obj && obj !== _cache.counters) {
      for (const k of Object.keys(_cache.counters)) delete _cache.counters[k];
      Object.assign(_cache.counters, obj);
    }
    const day = _counterDay;
    const live = _cache.counters;
    const writes = [], removes = [];
    for (const [k, v] of Object.entries(live)) {
      if (_persistedCounters[k] !== v && !Number.isNaN(_idOf(k))) writes.push([k, v]);
    }
    for (const k of Object.keys(_persistedCounters)) if (!(k in live)) removes.push(k);
    for (const [k, v] of writes) _persistedCounters[k] = v;
    for (const k of removes) delete _persistedCounters[k];
    await _queueCounterWrite(async()=>{
      for (const [k, v] of writes) await db.counters.set(_idOf(k), v, day);
      for (const k of removes) await db.counters.remove(_idOf(k));
    });
  }
  async function setCounter(id, count){
    rolloverCounters();
    const k = `c_${id}`, day = _counterDay;
    _cache.counters[k] = count; _persistedCounters[k] = count;
    await _queueCounterWrite(()=>db.counters.set(id, count, day));
  }
  async function clearCounters(){
    _counterDay = dayKey();
    for (const k of Object.keys(_cache.counters)) delete _cache.counters[k];
    _persistedCounters = {};
    await _queueCounterWrite(()=>db.counters.clear());
  }

  async function setMeta(key, value){ _cache.meta[key] = value; await db.meta.set(key, value); }
  async function getMeta(key){ if(key in _cache.meta) return _cache.meta[key]; return db.meta.get(key); }

  /* Rolls counters to the new local day. Safe to call while hidden; reads/writes are date-keyed, so it cannot resurrect old counts. */
  async function checkDailyReset(){
    if(_resetPending) return _resetPending;
    const changed = rolloverCounters();
    const today = _counterDay;
    if(changed) window.dispatchEvent(new Event('sahib:counters-reset'));
    if(!changed && _cache.meta.lastReset === today) return false;
    _resetPending = (async()=>{
      await setMeta('lastReset', today);
      return changed;
    })();
    try{ return await _resetPending; }finally{ _resetPending = null; }
  }

  function purgeLocalStorageAfterMigration(){
    try{ ['cats', 'adkar', 'favs', 'counters', 'lastReset'].forEach(k => { if(localStorage.getItem(k) !== null) localStorage.removeItem(k); }); }catch(e){}
  }

  return {
    loadAll, whenReady, isReady: () => _ready, purgeLocalStorageAfterMigration,
    getCats, getAdkar, getFavs, getCounters, getLastReset, getPrefs, getMeta,
    saveCats, putCat, deleteCat, saveAdkar, putAdkar, deleteAdkar, deleteAdkarByCat,
    saveFavs, addFav, removeFav, saveCounters, setCounter, clearCounters,
    setMeta, checkDailyReset, dayKey, nextResetAt, counterId, _cache: () => _cache,
  };
})();
