const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const TU = require('../teleprompter-utils');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const code = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m => m[1]).find(s => s.includes('const TU ='));
function app(demo = true, saved = {}, blockedStorage = false) {
  const nodes = new Map();
  const timers = new Map();
  let id = 0;
  function node() {
    const classes = new Set();
    return { style: {}, dataset: {}, value: '', checked: false, children: [], scrollTop: 0, clientHeight: 600, scrollHeight: 1200,
      classList: { contains: c => classes.has(c), add: c => classes.add(c), remove: c => classes.delete(c), toggle: (c, on) => on ? classes.add(c) : classes.delete(c) },
      appendChild(n) { this.children.push(n); }, addEventListener() {}, querySelector() { return null; },
      set innerHTML(v) { this.children = []; this._html = v; }, get innerHTML() { return this._html || ''; } };
  }
  const get = key => { if (!nodes.has(key)) nodes.set(key, node()); return nodes.get(key); };
  get('speed').value = '5'; get('size').value = '32'; get('highlight-toggle').checked = true;
  const storage = new Map(Object.entries(saved));
  const context = vm.createContext({
    window: { TeleprompterUtils: TU, addEventListener() {} },
    document: { addEventListener() {}, body: { dataset: { demo: String(demo) } }, getElementById: get, querySelectorAll: selector => selector === '.screen' ? ['auth-screen', 'app-screen', 'settings-screen', 'paywall-screen'].map(get) : [], createElement: node, createTextNode: text => ({ textContent: text }) },
    navigator: {}, localStorage: { getItem: k => { if (blockedStorage) throw Error('Storage blocked'); return storage.get(k) || null; }, setItem: (k, v) => { if (blockedStorage) throw Error('Storage blocked'); storage.set(k, String(v)); } },
    performance: { now: () => 0 }, alert() {}, fetch: async () => ({ json: async () => ({}) }),
    setInterval: fn => { timers.set(++id, fn); return id; }, setTimeout: fn => { timers.set(++id, fn); return id; },
    clearInterval: n => timers.delete(n), clearTimeout: n => timers.delete(n),
    requestAnimationFrame: fn => { timers.set(++id, fn); return id; }, cancelAnimationFrame: n => timers.delete(n)
  });
  vm.runInContext(code, context);
  return { get, timers, storage, context, eval: s => vm.runInContext(s, context) };
}
test('app boots without camera, microphone or external SDKs', async () => {
  const a = app(); await a.eval('init()');
  assert.equal(a.get('word-count').innerHTML.startsWith('0 '), true);
});
test('script rendering preserves whitespace and treats markup as text', () => {
  const a = app(); const text = 'hello  <script>\n\nworld';
  a.get('script-input').value = text; a.eval('startTeleprompter()');
  assert.equal(a.get('content').children.map(n => n.textContent).join(''), text);
  assert.match(a.get('content').children[0].className, /highlight/);
});
test('stop cancels countdown and prevents a later hidden scroll loop', () => {
  const a = app(); a.get('script-input').value = 'hello world';
  a.eval('startTeleprompter()'); assert.equal(a.timers.size, 1);
  a.eval('stopTeleprompter()'); assert.equal(a.timers.size, 0);
  assert.equal(a.get('teleprompter').style.display, 'none');
});
test('countdown ignores pause and repeated start', () => {
  const a = app(); a.get('script-input').value = 'hello';
  a.eval('startTeleprompter(); togglePause(); startTeleprompter()');
  assert.equal(a.timers.size, 1); assert.equal(a.eval('isPaused'), false);
});
test('demo works after free limit without recording usage or camera requests', async () => {
  const a = app(); a.eval('sessionCount = 10'); a.get('script-input').value = 'hello';
  a.eval('startTeleprompter()'); await a.eval('toggleCamera()');
  assert.equal(a.get('teleprompter').style.display, 'block');
  assert.equal(a.eval('sessionCount'), 10); assert.equal(a.eval('videoStream'), null);
});
test('regular app enforces the free session limit', () => {
  const a = app(false); a.eval('sessionCount = 3'); a.get('script-input').value = 'hello';
  a.eval('startTeleprompter()'); assert.equal(a.timers.size, 0);
});
test('restart resets scroll and captures the current controls', () => {
  const a = app(); a.get('script-input').value = 'hello'; a.get('size').value = '48';
  a.get('tp-container').scrollTop = 500; a.eval('startTeleprompter()');
  assert.equal(a.get('tp-container').scrollTop, 0); assert.equal(a.get('content').style.fontSize, '48px');
});
test('clipboard unavailable does not throw', () => { const a = app(); a.eval('importFromClipboard()'); });
test('placeholder checkout cannot grant a paid subscription', async () => {
  const a = app(); await a.eval('subscribe()'); assert.equal(a.eval('isPro'), false);
});
test('phone viewport and HUD are responsive', () => {
  assert.match(html, /width=device-width,initial-scale=1/);
  assert.match(html, /width:min\(100%,600px\)/);
  assert.match(html, /#tp-hud\{flex-wrap:wrap/);
});

test('monthly session counter resets old usage and sanitises corrupt usage', () => {
  const a = app(false, { gtp_sessions: '3', gtp_session_month: '2000-01' });
  assert.equal(a.eval('sessionCount'), 0);
  const b = app(false, { gtp_sessions: 'invalid', gtp_session_month: new Date().toISOString().slice(0, 7) });
  assert.equal(b.eval('sessionCount'), 0);
});
test('pause and resume leave one scroll loop and stop cancels it', () => {
  const a = app(); a.get('script-input').value = 'hello world';
  a.eval('startTeleprompter(); clearInterval(countdownInterval); countingDown = false; startScrollLoop()');
  assert.equal(a.timers.size, 1);
  a.eval('togglePause()'); assert.equal(a.timers.size, 0);
  a.eval('togglePause()'); assert.equal(a.timers.size, 1);
  a.eval('stopTeleprompter()'); assert.equal(a.timers.size, 0);
});
test('short scripts remain visible instead of stopping on the first frame', () => {
  const a = app(); a.get('script-input').value = 'hello world'; a.get('tp-container').scrollHeight = 600;
  a.eval('startTeleprompter(); clearInterval(countdownInterval); countingDown = false; startScrollLoop()');
  const [id, frame] = [...a.timers][0]; a.timers.delete(id); frame(16);
  assert.equal(a.eval('endTimer'), null); assert.equal(a.timers.size, 1);
});

test('blocked storage does not prevent demo startup or controls', async () => {
  const a = app(true, {}, true);
  await a.eval('init()');
  a.get('script-input').value = 'hello world';
  a.eval('startTeleprompter(); stopTeleprompter(); changeLocale("en"); acceptCookies()');
  assert.equal(a.get('teleprompter').style.display, 'none');
});
test('pause preserves virtual progress when short content cannot scroll', () => {
  const a = app(); a.get('script-input').value = 'hello world';
  a.eval('startTeleprompter(); clearInterval(countdownInterval); countingDown = false; scrollPos = 150');
  a.get('tp-container').scrollTop = 0;
  a.eval('togglePause(); togglePause()');
  assert.equal(a.eval('scrollPos'), 150);
  a.eval('stopTeleprompter()');
});

test('demo simulated controls adjust speed, mirror and complete a session', async () => {
  const a = app(); await a.eval('init()');
  a.get('script-input').value = 'hello world';
  a.eval('startTeleprompter(); adjustSpeed(1); toggleMirror()');
  assert.equal(a.get('speed').value, 6);
  assert.equal(a.eval('mirrorEnabled'), true);
  a.eval('clearInterval(countdownInterval); countingDown = false; startScrollLoop()');
  const [id, frame] = [...a.timers][0]; a.timers.delete(id); frame(10000);
  assert.notEqual(a.eval('endTimer'), null);
  const [endId, end] = [...a.timers][0]; a.timers.delete(endId); end();
  assert.equal(a.get('teleprompter').style.display, 'none');
  assert.equal(a.timers.size, 0);
});

test('settings and logout hide setup after a completed session', async () => {
  const a = app(); await a.eval('init()');
  a.get('script-input').value = 'hello';
  a.eval('startTeleprompter(); stopTeleprompter(); showSettings()');
  assert.equal(a.get('app-screen').style.display || '', '');
  assert.equal(a.get('app-screen').classList.contains('active'), false);
  assert.equal(a.get('settings-screen').classList.contains('active'), true);
  await a.eval('logout()');
  assert.equal(a.get('auth-screen').classList.contains('active'), true);
});
test('HUD mirror choice persists through setup updates and restart', () => {
  const a = app(); a.get('script-input').value = 'hello';
  a.eval('startTeleprompter(); toggleMirror(); stopTeleprompter(); updateStats(); startTeleprompter()');
  assert.equal(a.get('mirror-toggle').checked, true);
  assert.equal(a.eval('mirrorEnabled'), true);
});
test('repeated camera toggles cannot leak streams across sessions', async () => {
  const a = app(false); var resolve; var calls = 0; var stopped = 0;
  a.context.navigator.mediaDevices = { getUserMedia() { calls++; return new Promise(r => { resolve = r; }); } };
  a.get('script-input').value = 'hello'; a.eval('startTeleprompter()');
  const first = a.eval('toggleCamera()');
  const second = a.eval('toggleCamera()');
  assert.equal(calls, 1);
  await second;
  a.eval('stopTeleprompter(); startTeleprompter()');
  resolve({ getTracks: () => [{ stop() { stopped++; } }] }); await first;
  assert.equal(stopped, 1);
  assert.equal(a.eval('cameraActive'), false);
  assert.equal(a.eval('videoStream'), null);
});
