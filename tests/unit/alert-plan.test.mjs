// Linux discrete alerts (js/prayer.js planDiscreteAlerts). Run: node --test tests/unit/alert-plan.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = fs.readFileSync(path.join(root, 'js', 'prayer.js'), 'utf8');
const from = src.indexOf('function isLinuxDesktopUA');
assert.ok(from >= 0);
const ctx = vm.createContext({});
vm.runInContext(src.slice(from), ctx);
const { planDiscreteAlerts, isLinuxDesktopUA } = ctx;

const MIN = 60000, T = Date.UTC(2026, 10, 27, 12, 0, 0);
const prefs = (alerts = {}) => ({ alerts: { leadMinutes: 10, atTime: true, notify: true, volume: 0.5, approachTone: false, elapsedMinutes: 0, ...alerts } });
const plan = (p, extra = {}) => planDiscreteAlerts({ prefs: p, dayDate: '27-11-2026', name: 'Dhuhr', label: 'Dhuhr', clock: '12:00', at: T, now: T - 3600000, ar: false, enteredSound: 'azhar', ...extra });
const byKind = list => Object.fromEntries(list.map(a => [a.id.split(':').pop(), a]));

test('default: approaching is one silent notification, entered carries the adhan, no elapsed', () => {
  const k = byKind(plan(prefs()));
  assert.deepEqual(Object.keys(k).sort(), ['lead', 'time']);
  assert.equal(k.lead.at, T - 10 * MIN);
  assert.equal(k.lead.sound, 'off');
  assert.equal(k.lead.notify, true);
  assert.equal(k.time.at, T);
  assert.equal(k.time.sound, 'azhar');
});

test('approach tone is optional and only changes the approaching sound', () => {
  const k = byKind(plan(prefs({ approachTone: true })));
  assert.equal(k.lead.sound, 'chime');
  assert.equal(k.time.sound, 'azhar');
});

test('elapsed reminder is opt-in, silent, at T+N', () => {
  for (const n of [5, 10, 15, 20, 30]) {
    const k = byKind(plan(prefs({ elapsedMinutes: n })));
    assert.equal(k.elapsed.at, T + n * MIN);
    assert.equal(k.elapsed.sound, 'off');
    assert.match(k.elapsed.body, new RegExp(`began ${n} minutes ago`));
  }
});

test('lead time follows leadMinutes (1-120) and past events are dropped', () => {
  assert.equal(byKind(plan(prefs({ leadMinutes: 120 }), { now: T - 3 * 3600000 })).lead.at, T - 120 * MIN);
  const late = byKind(plan(prefs({ elapsedMinutes: 5 }), { now: T - 5 * MIN }));
  assert.equal(late.lead, undefined);
  assert.ok(late.time && late.elapsed);
  assert.equal(plan(prefs({ elapsedMinutes: 5 }), { now: T + 6 * MIN }).length, 0);
});

test('notifications off: silent approaching/elapsed are not scheduled, entered still plays', () => {
  const k = byKind(plan(prefs({ notify: false, elapsedMinutes: 5 })));
  assert.deepEqual(Object.keys(k), ['time']);
  assert.equal(k.time.notify, false);
});

test('atTime off removes only the entered alert; Arabic text is used when ar', () => {
  const k = byKind(plan(prefs({ atTime: false }), { ar: true }));
  assert.equal(k.time, undefined);
  assert.match(k.lead.body, /بعد 10 دقيقة/);
  assert.match(k.lead.title, /^صاحب/);
});

test('alert ids are unique per prayer/day/kind', () => {
  const ids = plan(prefs({ elapsedMinutes: 10 })).map(a => a.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every(i => i.startsWith('prayer:27-11-2026:Dhuhr:')));
});

test('Linux user agent detection leaves Windows and Android alone', () => {
  assert.equal(isLinuxDesktopUA('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/605.1.15 (KHTML, like Gecko)'), true);
  assert.equal(isLinuxDesktopUA('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Edg/120'), false);
  assert.equal(isLinuxDesktopUA('Mozilla/5.0 (Linux; Android 14) Chrome/120'), false);
});
