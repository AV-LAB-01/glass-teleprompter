// Glass Teleprompter — pure-logic tests (node --test).
// Run from the app dir: node --test tests/teleprompter-utils.test.js
const assert = require('assert');
const test = require('node:test');
const TU = require('../teleprompter-utils.js');

test('module exports expected surface', () => {
  assert.ok(TU);
  ['countdownLabel', 'tokenizeWords', 'scrollProgress', 'wordIndexForProgress',
   'clampSpeed', 'mirrorScale', 'scrollSpeed'].forEach(function (k) {
    assert.strictEqual(typeof TU[k], 'function', 'missing ' + k);
  });
});

test('countdownLabel respects 700/1400/2100ms thresholds', () => {
  assert.strictEqual(TU.countdownLabel(0), '3');
  assert.strictEqual(TU.countdownLabel(699), '3');
  assert.strictEqual(TU.countdownLabel(700), '2');
  assert.strictEqual(TU.countdownLabel(1399), '2');
  assert.strictEqual(TU.countdownLabel(1400), '1');
  assert.strictEqual(TU.countdownLabel(2099), '1');
  assert.strictEqual(TU.countdownLabel(2100), 'GO');
  assert.strictEqual(TU.countdownLabel(5000), 'GO');
});

test('countdownLabel accepts a localized GO label', () => {
  assert.strictEqual(TU.countdownLabel(0, 'START'), '3');
  assert.strictEqual(TU.countdownLabel(2100, 'START'), 'START');
  assert.strictEqual(TU.countdownLabel(2500, 'GO'), 'GO');
});

test('tokenizeWords splits on whitespace keeping punctuation', () => {
  assert.deepStrictEqual(TU.tokenizeWords('hello world  foo'), ['hello', 'world', 'foo']);
  assert.deepStrictEqual(TU.tokenizeWords('a, b. c'), ['a,', 'b.', 'c']);
  assert.deepStrictEqual(TU.tokenizeWords(''), []);
  assert.deepStrictEqual(TU.tokenizeWords('   '), []);
  assert.deepStrictEqual(TU.tokenizeWords(null), []);
  assert.deepStrictEqual(TU.tokenizeWords(undefined), []);
});

test('scrollProgress matches V3 inline formula and clamps', () => {
  // inline: scrollPos / max(1, scrollHeight - 300); margin=300, vh=0
  assert.strictEqual(TU.scrollProgress(0, 600, 0, 300), 0);     // 0 / 300
  assert.strictEqual(TU.scrollProgress(300, 600, 0, 300), 1);   // 300 / 300
  assert.strictEqual(TU.scrollProgress(999, 600, 0, 300), 1);   // clamp high
  assert.strictEqual(TU.scrollProgress(-5, 600, 0, 300), 0);   // clamp low
  // denom floor of 1 (content barely taller than margin)
  assert.strictEqual(TU.scrollProgress(5, 301, 0, 300), 1);    // 5 / max(1, 1) = 1
  assert.strictEqual(TU.scrollProgress(0, 301, 0, 300), 0);
});

test('scrollProgress honours viewport + margin params', () => {
  // denom = contentHeight - viewportHeight - margin = 600-300-200 = 100
  assert.strictEqual(TU.scrollProgress(50, 600, 300, 200), 0.5);
});

test('wordIndexForProgress floors and clamps', () => {
  assert.strictEqual(TU.wordIndexForProgress(0, 10), 0);
  assert.strictEqual(TU.wordIndexForProgress(1, 10), 9);
  assert.strictEqual(TU.wordIndexForProgress(0.5, 10), 4);   // floor(0.5 * 9) = 4
  assert.strictEqual(TU.wordIndexForProgress(0.25, 4), 0);   // floor(0.25 * 3) = 0
  assert.strictEqual(TU.wordIndexForProgress(0.9, 4), 2);    // floor(0.9 * 3) = 2
  assert.strictEqual(TU.wordIndexForProgress(2, 5), 4);      // clamp high
  assert.strictEqual(TU.wordIndexForProgress(-1, 5), 0);     // clamp low
  assert.strictEqual(TU.wordIndexForProgress(0.5, 1), 0);     // single word
});

test('clampSpeed keeps value within [min, max] (default 1..12)', () => {
  assert.strictEqual(TU.clampSpeed(5), 5);
  assert.strictEqual(TU.clampSpeed(0), 1);
  assert.strictEqual(TU.clampSpeed(99), 12);
  assert.strictEqual(TU.clampSpeed(-3), 1);
  assert.strictEqual(TU.clampSpeed(7, 1, 10), 7);
  assert.strictEqual(TU.clampSpeed(20, 1, 10), 10);
});

test('mirrorScale returns correct CSS transform', () => {
  assert.strictEqual(TU.mirrorScale(true), 'scaleX(-1)');
  assert.strictEqual(TU.mirrorScale(false), 'scaleX(1)');
});

test('scrollSpeed is pxPerSec = speed * 18', () => {
  assert.strictEqual(TU.scrollSpeed(5), 90);
  assert.strictEqual(TU.scrollSpeed(1), 18);
  assert.strictEqual(TU.scrollSpeed(0), 0);
});
