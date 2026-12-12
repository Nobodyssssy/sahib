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
const { countdown, parse, isStale, view, progressText, elapsed, dayRows, compact, nextTickMs } = ctx;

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

// ── v2 panel widget ──
const { formatLeft, formatSince, secondsPolicy, model, compactSide, lineText, lastEntered } = ctx;
const cfg = (extra = {}) => ({ format: 'digital', seconds: 'always', labelStyle: 'after', leadMinutes: 0, blinkMinutes: 3, elapsedMinutes: 10, ...extra });
const MIN = 60_000;

test('seconds policy follows Sahib unless set', () => {
  assert.equal(secondsPolicy('follow', { showSeconds: true }), 'always');
  assert.equal(secondsPolicy('follow', { showSeconds: false }), 'last10');
  assert.equal(secondsPolicy('never', { showSeconds: true }), 'never');
});

test('digital never reads 00:00 before the prayer, with or without seconds', () => {
  assert.equal(formatLeft(59_000, 'digital', 'never'), '00:01');
  assert.equal(formatLeft(1, 'digital', 'never'), '00:01');
  assert.equal(formatLeft(61_000, 'digital', 'never'), '00:02');
  assert.equal(formatLeft(3_725_000, 'digital', 'never'), '01:03');
  assert.equal(formatLeft(59_000, 'digital', 'last10'), '59s');
  assert.equal(formatLeft(599_000, 'digital', 'last10'), '9:59');
  assert.equal(formatLeft(3_725_000, 'digital', 'last10'), '01:03'); // minutes round up without seconds
  assert.equal(formatLeft(3_725_000, 'digital', 'always'), '01:02:05');
  assert.equal(formatLeft(0, 'digital', 'always'), 'Now');
});

test('words and minutes formats', () => {
  assert.equal(formatLeft(3_725_000, 'words', 'never'), '1 h 3 min');
  assert.equal(formatLeft(3_600_000, 'words', 'never'), '1 h');
  assert.equal(formatLeft(30_000, 'words', 'never'), '1 min');
  assert.equal(formatLeft(125_000, 'words', 'always'), '2 min 05 s');
  assert.equal(formatLeft(45_000, 'words', 'always'), '45 s');
  assert.equal(formatLeft(4_980_000, 'minutes', 'never'), '83 min');
  assert.equal(formatLeft(45_000, 'minutes', 'last10'), '45 s');
  assert.equal(formatLeft(3_725_000, 'words', 'never', true), '1 س 3 د');
});

test('since: digital with seconds, minutes otherwise', () => {
  assert.equal(formatSince(125_000, 'digital', 'always'), '+2:05');
  assert.equal(formatSince(125_000, 'digital', 'never'), '+00:02');
  assert.equal(formatSince(125_000, 'words', 'always'), '+2 min');
  assert.equal(formatSince(10_000, 'minutes', 'always'), '+1 min');
});

test('model: approaching uses Sahib lead unless overridden, blink in the last minutes', () => {
  const s = snap();
  assert.equal(model(s, T - 30 * MIN, cfg()).phase, 'quiet');
  assert.equal(model(s, T - 9 * MIN, cfg()).phase, 'approaching');
  assert.equal(model(s, T - 9 * MIN, cfg()).blink, false);
  assert.equal(model(s, T - 2 * MIN, cfg()).blink, true);
  assert.equal(model(s, T - 2 * MIN, cfg({ blinkMinutes: 0 })).blink, false);
  assert.equal(model(s, T - 25 * MIN, cfg({ leadMinutes: 30 })).phase, 'approaching');
  const m = model(s, T - 9 * MIN, cfg());
  assert.equal(m.label, 'After');
  assert.equal(m.name, 'Asr');
  assert.equal(m.clock, '15:30');
  assert.equal(model(s, T - 9 * MIN, cfg({ labelStyle: 'none' })).label, '');
});

test('model: entered shows Now, then elapsed for the configured minutes', () => {
  const m = (now, c = cfg()) => model(snap({ updatedAt: now - 1000, next: { name: 'Maghrib', at: T + 180 * MIN, clock: '18:30' }, today: { prayers: [{ name: 'Asr', at: T, clock: '15:30' }] } }), now, c);
  assert.equal(m(T + 30_000).value, 'Now');
  const later = m(T + 5 * MIN);
  assert.equal(later.state, 'entered');
  assert.equal(later.label, 'Since');
  assert.equal(later.value, '+5:00');
  assert.equal(m(T + 15 * MIN).state, 'next');
  assert.equal(m(T + 15 * MIN, cfg({ elapsedMinutes: 20 })).state, 'entered');
  assert.equal(m(T + 5 * MIN, cfg({ elapsedMinutes: 0 })).state, 'next');
  assert.equal(lastEntered({ today: { prayers: [{ name: 'Sunrise', at: T, clock: '' }] } }, T + MIN, 10), null);
});

test('model: offline and Arabic', () => {
  assert.equal(model(null, T, cfg()).state, 'offline');
  const ar = model(snap({ language: 'ar' }), T - 9 * MIN, cfg());
  assert.equal(ar.name, 'العصر');
  assert.equal(ar.label, 'بعد');
});

test('compact side: alternates when quiet, countdown near the prayer', () => {
  const quiet = model(snap(), T - 60 * MIN, cfg()), near = model(snap(), T - 5 * MIN, cfg());
  assert.equal(compactSide(quiet, 'time', T, 5), 'time');
  assert.equal(compactSide(near, 'time', T, 5), 'countdown');
  assert.equal(compactSide(quiet, 'alternate', 0, 5), 'countdown');
  assert.equal(compactSide(quiet, 'alternate', 5000, 5), 'time');
  assert.deepEqual({ ...lineText(quiet, 'both') }, { name: 'Asr', text: '15:30 · after 01:00:00' });
  assert.deepEqual({ ...lineText(quiet, 'countdownOnly') }, { name: '', text: '01:00:00' });
});

test('single line puts the label word between the name and the timer', () => {
  const next = { state: 'next', name: 'Isha', clock: '18:28', label: 'In', value: '01:27' };
  assert.equal(ctx.lineText(next, 'countdown').text, 'in 01:27');
  assert.equal(ctx.lineText(next, 'both').text, '18:28 · in 01:27');
  assert.equal(ctx.lineText(next, 'countdownOnly').text, '01:27');
  assert.equal(ctx.lineText({ ...next, state: 'entered', label: 'Since', value: '+00:10' }, 'countdown').text, 'since 00:10');
  assert.equal(ctx.lineText({ ...next, label: '' }, 'countdown').text, '01:27');
});

// The widget wakes only at nextTickMs. Simulate that timer over 25 minutes around a prayer and check that
// nothing on screen changes between two wake-ups (a change may show at most ~16 ms late).
test('nextTickMs: the adaptive timer never misses a visible change and stays quiet otherwise', () => {
  const day = { prayers: [
    { name: 'Dhuhr', at: T - 3 * 3_600_000, clock: '12:30' },
    { name: 'Asr', at: T, clock: '15:30' },
    { name: 'Maghrib', at: T + 2 * 3_600_000, clock: '17:30' } ] };
  const s0 = snap({ today: day, showSeconds: false });
  const render = (s, x, cfg, period) => {
    const m = model(s, x, cfg);
    return JSON.stringify([m, period ? compactSide(m, 'alternate', x, period) : '',
      dayRows(s, x, false).map((r) => r.status)]);
  };
  const cases = [
    { seconds: 'never', format: 'digital' }, { seconds: 'always', format: 'digital' },
    { seconds: 'last10', format: 'digital' }, { seconds: 'follow', format: 'words' },
    { seconds: 'always', format: 'words' }, { seconds: 'never', format: 'minutes', period: 5 } ];
  for (const c of cases) {
    const cf = { format: c.format, seconds: c.seconds, labelStyle: 'after', leadMinutes: 10, blinkMinutes: 3, elapsedMinutes: 10 };
    let a = T - 15 * 60_000 - 437, wakes = 0;
    while (a < T + 11 * 60_000) {
      // keep the snapshot fresh, as the app's heartbeat does; it switches to the next prayer after Asr
      const s = { ...s0, updatedAt: a - 1000, next: a >= T ? day.prayers[2] : day.prayers[1] };
      const d = nextTickMs(s, a, cf, c.period || 0);
      assert.ok(d >= 50 && d <= 60_015, `delay ${d}`);
      const want = render(s, a, cf, c.period);
      for (let x = a; x < a + d - 16; x += 250)
        assert.equal(render(s, x, cf, c.period), want, `${JSON.stringify(c)} changed at +${x - a} ms after a wake at ${a - T}`);
      a += d; wakes++;
    }
    if (c.seconds === 'never') assert.ok(wakes < 26 * (c.period ? 13 : 1) + 5, `${wakes} wake-ups for minute display`);
  }
});

test('nextTickMs: minute display wakes once a minute; stale snapshot waits a minute', () => {
  const s = snap({ showSeconds: false, updatedAt: T - 3_600_000 + 1000 });
  const cf = { format: 'digital', seconds: 'never', labelStyle: 'after', leadMinutes: 10, blinkMinutes: 3, elapsedMinutes: 10 };
  assert.equal(nextTickMs(s, T - 3_600_000 + 30_000, cf, 0), 30_015);
  assert.equal(nextTickMs(snap({ updatedAt: T - 200_000 }), T, cf, 0), 60_000);
  assert.equal(nextTickMs(null, T, cf, 0), 60_000);
});
