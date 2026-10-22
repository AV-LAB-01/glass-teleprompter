/**
 * Glass Teleprompter — pure utility helpers (V3).
 *
 * Extracted/refactored from the V3 inline engine so the core math is unit-testable
 * with `node --test`. No DOM, no timers (except reading performance.now() at call
 * time). Browser exposes window.TeleprompterUtils (UMD); Node uses module.exports.
 * 600x600 HUD — not medical / not advice.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.TeleprompterUtils = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // 3-2-1-GO countdown label. elapsedMs = ms since countdown start.
  // Thresholds mirror the V3 inline setTimeout chain (700 / 1400 / 2100 ms).
  function countdownLabel(elapsedMs, goLabel) {
    var go = (typeof goLabel === 'string') ? goLabel : 'GO';
    var ms = Number(elapsedMs) || 0;
    if (ms < 700) return '3';
    if (ms < 1400) return '2';
    if (ms < 2100) return '1';
    return go;
  }

  // Tokenize script text into non-space word tokens (mirrors V3 inline regex).
  function tokenizeWords(text) {
    var raw = String(text == null ? '' : text);
    var tokens = raw.match(/\S+|\s+/g) || [];
    var out = [];
    for (var i = 0; i < tokens.length; i++) {
      if (tokens[i].trim().length > 0) out.push(tokens[i]);
    }
    return out;
  }

  // Scroll progress 0..1. Mirrors V3 inline:
  //   Math.min(1, scrollPos / Math.max(1, scrollHeight - 300))
  // Parameterised so the 300px margin is explicit.
  function scrollProgress(scrollPos, contentHeight, viewportHeight, margin) {
    var sp = Number(scrollPos) || 0;
    var ch = Number(contentHeight) || 0;
    var vh = Number(viewportHeight) || 0;
    var m = Number(margin) || 0;
    var denom = Math.max(1, ch - vh - m);
    var p = sp / denom;
    if (p < 0) p = 0;
    if (p > 1) p = 1;
    return p;
  }

  // Word index being highlighted for a given scroll progress + word count.
  function wordIndexForProgress(progress, wordCount) {
    var n = Number(wordCount) || 0;
    if (n <= 1) return 0;
    var p = Number(progress) || 0;
    if (p < 0) p = 0;
    if (p > 1) p = 1;
    var idx = Math.floor(p * (n - 1));
    if (idx < 0) idx = 0;
    if (idx > n - 1) idx = n - 1;
    return idx;
  }

  function clampSpeed(value, min, max) {
    var lo = Number(min) || 1;
    var hi = Number(max) || 12;
    var v = parseInt(Number(value) || 0, 10);
    if (v < lo) v = lo;
    if (v > hi) v = hi;
    return v;
  }

  function mirrorScale(mirror) {
    return mirror ? 'scaleX(-1)' : 'scaleX(1)';
  }

  // pxPerSec = speed * 18 (matches V3 inline tuning).
  function scrollSpeed(speed) {
    return (Number(speed) || 0) * 18;
  }

  return {
    countdownLabel: countdownLabel,
    tokenizeWords: tokenizeWords,
    scrollProgress: scrollProgress,
    wordIndexForProgress: wordIndexForProgress,
    clampSpeed: clampSpeed,
    mirrorScale: mirrorScale,
    scrollSpeed: scrollSpeed
  };
});
