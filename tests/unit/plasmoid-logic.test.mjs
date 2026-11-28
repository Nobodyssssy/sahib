// Plasma plasmoid logic (packaging/plasma/.../logic.js). Run: node --test tests/unit/plasmoid-logic.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const file = path.join(root, 'packaging', 'plasma', 'org.sahib.nextprayer', 'contents', 'ui', 'logic.js');
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(file, 'utf8').replace('.pragma library', ''), ctx);
const { countdown, parse, isStale, view, progressText, elapsed, dayRows, compact } = ctx;

const T = 1_800_000_000_000;
const snap = (extra = {}) => ({ version: 1, updatedAt: T - 5000, leadMinutes: 10, phase: 'quiet', next: { name: 'Asr', nameAr: 'العصر', at: T, clock: '15:30' }, entered: null, adhkar: { morning: { done: 3, total: 7 }, evening: { done: 0, total: 5 } }, ...extra });

test('countdown matches the app: never 00:00 before T, m:ss under 10 min, seconds under 1 min', () => {
  assert.equal(countdown(59_000), '59s');
  assert.equal(countdown(1), '1s');
  assert.equal(countdown(1_000), '1s');
  assert.equal(countdown(0, 'Asr'), 'Now \u00b7 Asr');
  assert.equal(countdown(-1000), 'Now');
  assert.equal(countdown(599_000), '9:59');
  assert.equal(countdown(60_000), '1:00');
  assert.equal(countdown(600_000), '00:10:00');
  assert.equal(countdown(3_725_000), '01:02:05');
});

test('parse accepts version 1 only and survives garbage', () => {
  assert.equal(parse('{"version":1,"updatedAt":1}').updatedAt, 1);
  assert.equal(parse('{"version":2}'), null);
  assert.equal(parse(''), null);
  assert.equal(parse('{not json'), null);
});

test('stale after 150 s, fresh before', () => {
  assert.equal(isStale(snap({ updatedAt: T - 149_000 }), T), false);
  assert.equal(isStale(snap({ updatedAt: T - 151_000 }), T), true);
  assert.equal(isStale(null, T), true);
});

test('view: quiet -> approaching -> Now -> entered window', () => {
  const s = snap();
  assert.deepEqual([view(s, T - 30 * 60000, false).state, view(s, T - 30 * 60000, false).phase], ['next', 'quiet']);
  const a = view(s, T - 10 * 60000, false);
  assert.deepEqual([a.phase, a.text], ['approaching', '00:10:00']);
  assert.equal(view(s, T - 1000, false).text, '1s');
  const now = view(s, T, false);
  assert.deepEqual([now.state, now.title, now.text, now.phase], ['entered', 'Asr', 'Now', 'entered']);
  const after = view(snap({ updatedAt: T + 100_000, entered: { name: 'Asr', nameAr: 'العصر', at: T, clock: '15:30' }, next: { name: 'Maghrib', nameAr: 'المغرب', at: T + 3 * 3600000, clock: '18:30' } }), T + 2 * 60000, false);
  assert.deepEqual([after.state, after.title, after.text], ['entered', 'Asr', '+2:00']);
  const later = view(snap({ updatedAt: T + 640_000, entered: null, next: { name: 'Maghrib', nameAr: 'المغرب', at: T + 3 * 3600000, clock: '18:30' } }), T + 11 * 60000, false);
  assert.equal(later.title, 'Maghrib');
});

test('view: offline, waiting, no schedule, Arabic names', () => {
  assert.equal(view(snap({ updatedAt: T - 400_000 }), T, false).state, 'offline');
  assert.equal(view(null, T, false).text, 'Waiting for Sahib');
  assert.equal(view(snap({ next: null }), T, false).state, 'none');
  assert.equal(view(snap(), T - 3600000, true).title, '\u0627\u0644\u0639\u0635\u0631');
});

test('progress text', () => {
  assert.equal(progressText({ done: 3, total: 7 }), '3 / 7');
  assert.equal(progressText(undefined), '-');
});

test('elapsed text after a prayer began', () => {
  assert.equal(elapsed(0), '+0:00');
  assert.equal(elapsed(61_000), '+1:01');
  assert.equal(elapsed(599_000), '+9:59');
  assert.equal(elapsed(3_725_000), '+01:02:05');
});

test('first minute after T says Now, then elapsed, then back to the next countdown', () => {
  const s = snap({ updatedAt: T + 30_000, entered: { name: 'Asr', nameAr: 'a', at: T, clock: '15:30' }, next: { name: 'Maghrib', nameAr: 'm', at: T + 3 * 3600000, clock: '18:30' } });
  assert.equal(view(s, T + 30_000, false).text, 'Now');
  const s2 = { ...s, updatedAt: T + 300_000 };
  assert.equal(view(s2, T + 300_000, false).text, '+5:00');
});

test('day rows mark next, current and past; Sunrise is never the current prayer', () => {
  const at = m => T + m * 60000;
  const s = snap({ today: { label: 'Fri', hijri: '', prayers: [
    { name: 'Fajr', nameAr: 'f', at: at(-600), clock: '05:00' },
    { name: 'Sunrise', nameAr: 's', at: at(-500), clock: '06:30' },
    { name: 'Dhuhr', nameAr: 'd', at: at(-100), clock: '12:00' },
    { name: 'Asr', nameAr: 'a', at: at(30), clock: '15:30' }] } });
  const rows = dayRows(s, T, false);
  assert.deepEqual(rows.map(r => r.status), ['past', 'past', 'current', 'next']);
  assert.equal(dayRows(s, T, true)[3].name, 'a');
  assert.equal(dayRows(null, T, false).length, 0);
  assert.equal(dayRows(snap(), T, false).length, 0);
});

test('hiding seconds: whole minutes rounded up, HH:MM from an hour, never 0 min before T', () => {
  assert.equal(countdown(3_725_000, '', false), '01:03');
  assert.equal(countdown(3_600_000, '', false), '01:00');
  assert.equal(countdown(300_000, '', false), '5 min');
  assert.equal(countdown(61_000, '', false), '2 min');
  assert.equal(countdown(1_000, '', false), '1 min');
  assert.equal(countdown(0, '', false), 'Now');
  assert.equal(elapsed(125_000, false), '+2 min');
  assert.equal(elapsed(10_000, false), '+1 min');
});

test('view honours showSeconds from the snapshot', () => {
  const s = snap({ showSeconds: false });
  assert.equal(view(s, T - 5 * 60000, false).text, '5 min');
  assert.equal(view(snap({ showSeconds: true }), T - 5 * 60000, false).text, '5:00');
});

test('compact panel text styles', () => {
  const v = view(snap(), T - 3600000 * 2, false);
  assert.deepEqual({ ...compact(v, 'countdown') }, { name: 'Asr', text: '02:00:00' });
  assert.deepEqual({ ...compact(v, 'time') }, { name: 'Asr', text: '15:30' });
  assert.deepEqual({ ...compact(v, 'both') }, { name: 'Asr', text: '15:30 \u00b7 02:00:00' });
  assert.deepEqual({ ...compact(v, 'countdownOnly') }, { name: '', text: '02:00:00' });
  const now = view(snap(), T, false);
  assert.deepEqual({ ...compact(now, 'time') }, { name: 'Asr', text: 'Now' });
  const off = view(null, T, false);
  assert.equal(compact(off, 'time').name, 'Sahib');
});
