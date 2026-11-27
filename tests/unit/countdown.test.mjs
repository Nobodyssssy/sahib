// Countdown display (js/prayer.js formatCountdownDisplay). Run: node --test tests/unit/countdown.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = fs.readFileSync(path.join(root, 'js', 'prayer.js'), 'utf8');
const start = src.indexOf('function formatCountdownDisplay');
assert.ok(start >= 0, 'formatCountdownDisplay exists');
let depth = 0, end = -1;
for (let i = src.indexOf('{', start); i < src.length; i++) {
  if (src[i] === '{') depth++;
  else if (src[i] === '}' && --depth === 0) { end = i + 1; break; }
}
const fmt = vm.runInNewContext(`${src.slice(start, end)}; formatCountdownDisplay`);

test('T-59s shows seconds, never 00:00', () => {
  const r = fmt(59_000);
  assert.deepEqual([r.mode, r.text], ['sec', '59s']);
});
test('T-1s and sub-second remainders show 1s, not 00:00', () => {
  assert.equal(fmt(1_000).text, '1s');
  assert.equal(fmt(400).text, '1s');
  assert.equal(fmt(1).text, '1s');
});
test('T and T+1s are the explicit Now state', () => {
  assert.deepEqual([fmt(0, { name: 'Asr' }).mode, fmt(0, { name: 'Asr' }).text], ['now', 'Now · Asr']);
  assert.equal(fmt(-1_000, { name: 'Asr' }).text, 'Now · Asr');
  assert.equal(fmt(0).text, 'Now');
});
test('under 10 min is m:ss, from 10 min it is the clock', () => {
  assert.equal(fmt(599_000).text, '9:59');
  assert.equal(fmt(60_000).text, '1:00');
  assert.equal(fmt(61_500).text, '1:02');
  assert.equal(fmt(600_000).text, '00:10:00');
  assert.equal(fmt(600_000, { showSeconds: false }).text, '00:10');
  assert.equal(fmt(3_725_000).text, '01:02:05');
});
test('invalid input is Now, not a crash', () => {
  assert.equal(fmt(NaN).mode, 'now');
});
