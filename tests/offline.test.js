const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
test('manifest stays within a hosted sub-path', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
  for (const value of [manifest.start_url, manifest.scope, ...manifest.icons.map(i => i.src)]) {
    const base = 'https://example.test/tools/prompter/';
    assert.ok(new URL(value, base).href.startsWith(base));
  }
});
test('service worker precaches all local runtime assets under its own scope', async () => {
  const handlers = {}; let assets;
  const scope = 'https://example.test/tools/prompter/';
  const cache = { addAll: async values => { assets = values; } };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'sw.js'), 'utf8'), {
    self: { registration: { scope }, addEventListener: (name, fn) => { handlers[name] = fn; }, skipWaiting() {}, clients: { claim() {} } },
    caches: { open: async () => cache }
  });
  let pending; handlers.install({ waitUntil: p => { pending = p; } }); await pending;
  for (const asset of assets) {
    assert.ok(new URL(asset, scope).href.startsWith(scope));
    assert.ok(fs.existsSync(path.join(root, asset)));
  }
  assert.ok(assets.includes('./teleprompter-utils.js')); assert.ok(assets.includes('./demo.html'));
  let intercepted = false;
  handlers.fetch({ request: { method: 'GET', url: 'https://example.test/another-app/' }, respondWith() { intercepted = true; } });
  assert.equal(intercepted, false);
});
test('offline cache miss resolves to an error response without rejecting', async () => {
  const handlers = {}; let response; const pending = [];
  vm.runInNewContext(fs.readFileSync(path.join(root, 'sw.js'), 'utf8'), {
    self: { registration: { scope: 'https://example.test/tools/' }, addEventListener: (name, fn) => { handlers[name] = fn; } },
    caches: { open: async () => ({ match: async () => undefined }) },
    fetch: async () => { throw Error('offline'); }, Response
  });
  handlers.fetch({ request: { method: 'GET', url: 'https://example.test/tools/missing' }, respondWith: p => { response = p; }, waitUntil: p => pending.push(p) });
  assert.equal((await response).type, 'error'); await Promise.all(pending);
});
test('every inline JavaScript block parses', () => {
  for (const name of ['index.html', 'demo.html']) {
    const html = fs.readFileSync(path.join(root, name), 'utf8');
    for (const match of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (!/application\/ld\+json/.test(match[1])) new vm.Script(match[2], { filename: name });
    }
  }
});

test('a successful fetch survives a failed cache write', async () => {
  const handlers = {}; let response; const pending = [];
  vm.runInNewContext(fs.readFileSync(path.join(root, 'sw.js'), 'utf8'), {
    self: { registration: { scope: 'https://example.test/tools/' }, addEventListener: (name, fn) => { handlers[name] = fn; } },
    caches: { open: async () => ({ match: async () => undefined, put: async () => { throw Error('Quota exceeded'); } }) },
    fetch: async () => new Response('script'), Response
  });
  handlers.fetch({ request: { method: 'GET', url: 'https://example.test/tools/index.html' }, respondWith: p => { response = p; }, waitUntil: p => pending.push(p) });
  assert.equal(await (await response).text(), 'script'); await Promise.all(pending);
});
