// Linux approximate location (js/prayer.js requestIpLocation). Run: node --test tests/unit/ip-location.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = fs.readFileSync(path.join(root, 'js', 'prayer.js'), 'utf8');
const a = src.indexOf('async function requestIpLocation');
const b = src.indexOf('async function requestGPSLocation');
assert.ok(a >= 0 && b > a);
function load() {
  const saved = [];
  const ctx = vm.createContext({ store: { setMeta: async (k, v) => saved.push([k, v]) }, Date, Number, Error });
  vm.runInContext(src.slice(a, b), ctx);
  return { ctx, saved };
}
const reply = (body, ok = true, status = 200) => async () => ({ ok, status, json: async () => body });

test('uses the first service and saves an honest label', async () => {
  const { ctx, saved } = load();
  const loc = await ctx.requestIpLocation(reply({ success: true, latitude: 46.2, longitude: 7.35, city: 'Sitten', country: 'Switzerland' }));
  assert.equal(loc.lat, 46.2);
  assert.equal(loc.lng, 7.35);
  assert.equal(loc.manual, false);
  assert.match(loc.label, /^Sitten, Switzerland \(approximate, from IP\)$/);
  assert.equal(saved[0][0], 'location');
});

test('falls back to the second service when the first fails or says no', async () => {
  const { ctx } = load();
  const urls = [];
  const loc = await ctx.requestIpLocation(async u => {
    urls.push(u);
    if (urls.length === 1) return { ok: true, status: 200, json: async () => ({ success: false }) };
    return { ok: true, status: 200, json: async () => ({ latitude: 1, longitude: 2, city: 'X', country_name: 'Y' }) };
  });
  assert.equal(urls.length, 2);
  assert.equal(loc.lat, 1);
  assert.match(loc.label, /X, Y/);
});

test('both services failing gives a clear error and saves nothing', async () => {
  const { ctx, saved } = load();
  await assert.rejects(ctx.requestIpLocation(reply({}, false, 503)), /Could not look up your approximate location.*Search for your city/);
  assert.equal(saved.length, 0);
});

test('non-numeric coordinates are rejected', async () => {
  const { ctx } = load();
  await assert.rejects(ctx.requestIpLocation(reply({ success: true, latitude: 'x', longitude: null })), /Could not look up/);
});
