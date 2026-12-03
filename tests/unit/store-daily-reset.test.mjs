// Regression tests for date-keyed Adhkar counters (js/store.js). Run: node --test tests/unit/store-daily-reset.test.mjs
process.env.TZ = 'Europe/Zurich';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const source = fs.readFileSync(path.join(root, 'js', 'store.js'), 'utf8');

/* rows: persisted IndexedDB counters keyed by numeric id -> {id, count, day} */
function makeStore(clock, persisted = { meta: {}, rows: {} }) {
  const events = [];
  const db = {
    meta: { get: async k => persisted.meta[k], set: async (k, v) => { persisted.meta[k] = v; } },
    counters: {
      clear: async () => { persisted.rows = {}; },
      set: async (id, count, day) => { persisted.rows[id] = { id, count, day }; },
      remove: async id => { delete persisted.rows[id]; },
      getAll: async () => Object.values(persisted.rows),
    },
    cats: { getAll: async () => [] }, adkar: { getAll: async () => [] }, favs: { getAll: async () => [] },
  };
  class FakeDate extends Date {
    constructor(...args) { super(...(args.length ? args : [clock.now])); }
    static now() { return clock.now; }
  }
  const context = vm.createContext({
    db, console, Date: FakeDate, Promise, setTimeout,
    window: { dispatchEvent: e => { events.push(e.type); return true; } },
    Event: class { constructor(type) { this.type = type; } },
    localStorage: { getItem: () => null, removeItem: () => {} },
  });
  const store = vm.runInContext(`${source}; store`, context);
  return { store, persisted, events };
}

const at = (y, m, d, h = 12, min = 0) => new Date(y, m - 1, d, h, min, 0).getTime();
const read = (store, id) => store.getCounters()[`c_${id}`] || 0;

test('same local day keeps counters across a restart', async () => {
  const clock = { now: at(2026, 11, 10, 9) };
  const state = { meta: {}, rows: { 1: { id: 1, count: 33, day: '2026-11-10' } } };
  const { store, events } = makeStore(clock, state);
  await store.loadAll();
  assert.equal(read(store, 1), 33);
  assert.equal(await store.checkDailyReset(), false);
  assert.equal(events.length, 0);
});

test('rows from a previous day read as 0 after load', async () => {
  const clock = { now: at(2026, 11, 11, 0, 1) };
  const state = { meta: {}, rows: { 1: { id: 1, count: 33, day: '2026-11-10' } } };
  const { store } = makeStore(clock, state);
  await store.loadAll();
  assert.equal(read(store, 1), 0);
});

test('hidden-window midnight crossing: reset needs no visibility check and writes stamp the new day', async () => {
  const clock = { now: at(2026, 11, 10, 23, 59) };
  const state = { meta: {}, rows: {} };
  const { store, events } = makeStore(clock, state);
  await store.loadAll();
  await store.setCounter(1, 4);
  assert.equal(read(store, 1), 4);
  clock.now = at(2026, 11, 11, 3, 0); // window stayed hidden overnight; only the timer fires
  assert.equal(await store.checkDailyReset(), true);
  assert.equal(read(store, 1), 0);
  assert.deepEqual(events, ['sahib:counters-reset']);
  assert.equal(state.meta.lastReset, '2026-11-11');
  assert.equal(await store.checkDailyReset(), false);
  await store.setCounter(1, 1);
  assert.deepEqual(state.rows[1], { id: 1, count: 1, day: '2026-11-11' });
});

test('stale-window write cannot resurrect yesterday: unload dump after midnight is a no-op', async () => {
  const clock = { now: at(2026, 11, 10, 22) };
  const state = { meta: {}, rows: {} };
  const { store } = makeStore(clock, state);
  await store.loadAll();
  const counters = store.getCounters(); // the app keeps this alias
  counters.c_1 = 9; counters.c_2 = 3;
  await store.saveCounters(counters);
  clock.now = at(2026, 11, 11, 7);
  await store.saveCounters(counters); // prepare-unload with no reset check in between
  assert.equal(read(store, 1), 0);
  assert.equal(state.rows[1].day, '2026-11-10', 'old row keeps its old day stamp');
  const fresh = makeStore(clock, state);
  await fresh.store.loadAll();
  assert.equal(read(fresh.store, 1), 0);
  assert.equal(read(fresh.store, 2), 0);
});

test('a stale object passed after rollover is ignored, not adopted', async () => {
  const clock = { now: at(2026, 11, 10, 22) };
  const state = { meta: {}, rows: {} };
  const { store } = makeStore(clock, state);
  await store.loadAll();
  clock.now = at(2026, 11, 11, 1);
  await store.saveCounters({ c_1: 50 });
  assert.equal(read(store, 1), 0);
  assert.equal(state.rows[1], undefined);
});

test('saveCounters writes only changed ids and propagates deletions', async () => {
  const clock = { now: at(2026, 11, 10, 9) };
  const state = { meta: {}, rows: {} };
  const { store } = makeStore(clock, state);
  await store.loadAll();
  const c = store.getCounters();
  c.c_1 = 2; c.c_2 = 5;
  await store.saveCounters(c);
  state.rows[2].count = 99; // another window changed id 2; we did not touch it
  c.c_1 = 3;
  await store.saveCounters(c);
  assert.equal(state.rows[1].count, 3);
  assert.equal(state.rows[2].count, 99);
  delete c.c_2;
  await store.saveCounters(c);
  assert.equal(state.rows[2], undefined);
});

test('legacy rows without a day are adopted only if lastReset says today', async () => {
  const clock = { now: at(2026, 11, 10, 9) };
  const keep = makeStore(clock, { meta: { lastReset: new Date(clock.now).toDateString() }, rows: { 1: { id: 1, count: 7 } } });
  await keep.store.loadAll();
  assert.equal(read(keep.store, 1), 7);
  assert.equal(keep.persisted.rows[1].day, '2026-11-10');
  const drop = makeStore(clock, { meta: { lastReset: 'Mon Nov 09 2026' }, rows: { 1: { id: 1, count: 7 } } });
  await drop.store.loadAll();
  assert.equal(read(drop.store, 1), 0);
});

test('concurrent checks reset exactly once', async () => {
  const clock = { now: at(2026, 11, 10, 22) };
  const { store, events } = makeStore(clock);
  await store.loadAll();
  await store.setCounter(1, 9);
  clock.now = at(2026, 11, 11, 7);
  const results = await Promise.all([store.checkDailyReset(), store.checkDailyReset(), store.checkDailyReset()]);
  assert.equal(results.filter(Boolean).length, 3);
  assert.equal(events.length, 1);
});

test('sleep/resume across several days resets once, then keeps new progress', async () => {
  const clock = { now: at(2026, 11, 10, 22) };
  const { store } = makeStore(clock);
  await store.loadAll();
  await store.setCounter(1, 12);
  clock.now = at(2026, 11, 14, 8);
  assert.equal(await store.checkDailyReset(), true);
  await store.setCounter(1, 3);
  assert.equal(await store.checkDailyReset(), false);
  assert.equal(read(store, 1), 3);
});

test('DST fall-back (Europe/Zurich 2026-10-25, a 25h day): resets at local midnight only', async () => {
  const clock = { now: at(2026, 10, 24, 23, 59) };
  const { store } = makeStore(clock);
  await store.loadAll();
  await store.setCounter(1, 5);
  clock.now = at(2026, 10, 25, 0, 1);
  assert.equal(await store.checkDailyReset(), true);
  await store.setCounter(1, 2);
  clock.now = Date.UTC(2026, 9, 25, 0, 30); // 02:30 CEST, first pass
  assert.equal(await store.checkDailyReset(), false);
  clock.now = Date.UTC(2026, 9, 25, 1, 30); // 02:30 CET, second pass
  assert.equal(await store.checkDailyReset(), false);
  assert.equal(read(store, 1), 2);
  clock.now = at(2026, 10, 25, 23, 30); // 24h+ after midnight, still the 25th
  assert.equal(await store.checkDailyReset(), false);
  clock.now = at(2026, 10, 26, 0, 1);
  assert.equal(await store.checkDailyReset(), true);
  assert.equal(read(store, 1), 0);
});

test('DST spring-forward (Europe/Zurich 2026-03-29, a 23h day)', async () => {
  const clock = { now: at(2026, 3, 28, 23, 59) };
  const { store } = makeStore(clock);
  await store.loadAll();
  await store.setCounter(1, 5);
  clock.now = at(2026, 3, 29, 0, 1);
  assert.equal(await store.checkDailyReset(), true);
  await store.setCounter(1, 1);
  clock.now = at(2026, 3, 29, 23, 59);
  assert.equal(await store.checkDailyReset(), false);
  assert.equal(read(store, 1), 1);
  clock.now = at(2026, 3, 30, 0, 1);
  assert.equal(await store.checkDailyReset(), true);
});

test('nextResetAt is the next local midnight, also across DST changes', () => {
  const clock = { now: at(2026, 11, 10, 15) };
  const { store } = makeStore(clock);
  const next = d => store.nextResetAt(new Date(d));
  assert.equal(next(at(2026, 11, 10, 23, 59)), at(2026, 11, 11, 0, 0));
  assert.equal(next(at(2026, 10, 25, 12)), at(2026, 10, 26, 0, 0), 'fall-back day is 25h long');
  assert.equal(next(at(2026, 3, 29, 12)), at(2026, 3, 30, 0, 0), 'spring-forward day is 23h long');
  assert.equal(next(at(2026, 12, 31, 20)), at(2027, 1, 1, 0, 0));
});

test('an adhkar in both morning and evening counts separately, and both reset at midnight', async () => {
  const clock = { now: at(2026, 11, 10, 9) };
  const { store, persisted } = makeStore(clock);
  await store.loadAll();
  const shared = { id: 7, categories: ['sabah', 'masaa'] };
  const evening = store.counterId(shared, 'masaa');
  assert.notEqual(evening, store.counterId(shared, 'sabah'));
  assert.equal(store.counterId(shared, null), 7, 'outside a set it keeps the old key');
  assert.equal(store.counterId({ id: 8, categories: ['masaa'] }, 'masaa'), 8);
  await store.setCounter(store.counterId(shared, 'sabah'), 3);
  assert.equal(read(store, evening), 0, 'morning progress must not fill the evening set');
  await store.setCounter(evening, 2);
  assert.equal(read(store, 7), 3);
  const reloaded = makeStore(clock, persisted);
  await reloaded.store.loadAll();
  assert.equal(read(reloaded.store, evening), 2);
  clock.now = at(2026, 11, 11, 0, 1);
  await reloaded.store.checkDailyReset();
  assert.equal(read(reloaded.store, 7), 0);
  assert.equal(read(reloaded.store, evening), 0);
});
