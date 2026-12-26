// Sounds: letter recordings (audio/<letter>.mp3) and short feedback tones.
// Until the recordings exist, a letter falls back to Czech speech synthesis
// (placeholder only: Czech voices are not on every device and sound unnatural).
var Sound = (function () {
  var ctx = null;
  var current = null;

  // Text the speech synthesis reads when the MP3 is missing.
  var FALLBACK = { A: 'á', O: 'ó', E: 'é', M: 'mmm', L: 'lll', S: 'sss' };

  function audioCtx() {
    if (!ctx) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (C) ctx = new C();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // All effects go through one compressor so overlapping sounds never clip.
  var master = null;
  function out(c) {
    if (!master) {
      master = c.createDynamicsCompressor();
      master.threshold.value = -14; master.knee.value = 10; master.ratio.value = 6;
      master.attack.value = 0.003; master.release.value = 0.2;
      master.connect(c.destination);
    }
    return master;
  }

  function tone(freq, start, dur, type, gain) {
    var c = audioCtx();
    if (!c) return;
    var o = c.createOscillator();
    var g = c.createGain();
    var t = c.currentTime + start;
    o.type = type || 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain || 0.2, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(out(c));
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  // Bell: a few inharmonic partials with a long ringing decay.
  function bell(freq, start, vol) {
    var c = audioCtx();
    if (!c) return;
    var t = c.currentTime + start;
    [[1, 1], [2.0, 0.45], [3.01, 0.22], [4.17, 0.12], [5.43, 0.06]].forEach(function (p) {
      var o = c.createOscillator(), g = c.createGain();
      o.type = 'sine';
      o.frequency.value = freq * p[0];
      var dur = 1.3 / p[0] + 0.2;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol * p[1], t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(out(c));
      o.start(t); o.stop(t + dur + 0.05);
    });
  }

  // Short glittering run of very high notes.
  function sparkle(start) {
    [2637, 3136, 3951, 4699].forEach(function (f, i) { tone(f, start + i * 0.05, 0.25, 'sine', 0.05); });
  }

  // Trumpet-like note: sawtooth through a low-pass filter with soft attack and vibrato.
  function brass(freq, start, dur, vol) {
    var c = audioCtx();
    if (!c) return;
    var t = c.currentTime + start;
    var o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
    var lfo = c.createOscillator(), lg = c.createGain();
    o.type = 'sawtooth';
    o.frequency.value = freq;
    lfo.frequency.value = 5.5; lg.gain.value = freq * 0.006;
    lfo.connect(lg); lg.connect(o.frequency);
    f.type = 'lowpass'; f.Q.value = 1;
    f.frequency.setValueAtTime(freq * 1.5, t);
    f.frequency.linearRampToValueAtTime(freq * 5, t + 0.06);
    f.frequency.linearRampToValueAtTime(freq * 3, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.04);
    g.gain.setValueAtTime(vol * 0.85, t + Math.max(0.05, dur - 0.06));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.12);
    o.connect(f); f.connect(g); g.connect(out(c));
    o.start(t); lfo.start(t);
    o.stop(t + dur + 0.2); lfo.stop(t + dur + 0.2);
  }

  function noiseBuffer(c) {
    var len = Math.floor(c.sampleRate * 0.2), b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }

  // Snare drum roll from short noise bursts, getting louder.
  function roll(start, dur) {
    var c = audioCtx();
    if (!c) return;
    var buf = noiseBuffer(c);
    for (var x = 0; x < dur; x += 0.045) {
      var t = c.currentTime + start + x;
      var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = buf; f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.8;
      var v = 0.05 + 0.15 * (x / dur);
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      s.connect(f); f.connect(g); g.connect(out(c));
      s.start(t); s.stop(t + 0.08);
    }
  }

  // Low drum hit.
  function boom(start) {
    var c = audioCtx();
    if (!c) return;
    var t = c.currentTime + start, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.4);
    g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    o.connect(g); g.connect(out(c));
    o.start(t); o.stop(t + 0.7);
  }

  function speak(text, rate, onStart, onEnd) {
    var s = window.speechSynthesis;
    if (!s || typeof SpeechSynthesisUtterance === 'undefined') { onEnd(); return; }
    s.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.onstart = onStart;
    u.onend = onEnd;
    u.onerror = onEnd;
    u.lang = 'cs-CZ';
    var voices = s.getVoices() || [];
    for (var i = 0; i < voices.length; i++) {
      if (/^cs/i.test(voices[i].lang)) { u.voice = voices[i]; break; }
    }
    u.rate = rate;
    s.speak(u);
  }

  var currentEnd = null;
  var sentence = 0; // a new sound or stop() cancels the rest of a running sentence

  function halt() {
    if (current) { try { current.pause(); } catch (e) {} current = null; }
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (currentEnd) { var f = currentEnd; currentEnd = null; f(); }
  }
  function stop() { sentence++; halt(); }

  // hooks.start / hooks.end: called when the sound really starts and when it stops
  // (used to move the dinosaur's mouth).
  function playFile(file, text, rate, hooks) {
    halt();
    var a = new Audio('audio/' + file + '.mp3');
    var fellBack = false, started = false, ended = false;
    current = a;
    function onStart() { if (!started) { started = true; if (hooks.start) hooks.start(); } }
    function onEnd() {
      if (ended) return;
      ended = true;
      clearTimeout(guard);
      if (currentEnd === onEnd) currentEnd = null;
      if (hooks.end) hooks.end();
    }
    // Never wait forever for a sound that neither ends nor fails.
    var guard = setTimeout(function () { if (current === a) halt(); }, 5000);
    currentEnd = onEnd;
    function fallback() {
      if (fellBack || current !== a) return;
      fellBack = true;
      speak(text, rate, onStart, onEnd);
      // No voice on this device: do not hold the game up.
      setTimeout(function () { if (!started && current === a) halt(); }, 1200);
    }
    a.addEventListener('playing', onStart);
    a.addEventListener('ended', onEnd);
    a.addEventListener('error', fallback, { once: true });
    var p = a.play();
    if (p && p.catch) {
      p.catch(function (e) {
        if (e && e.name === 'NotAllowedError') onEnd(); else fallback();
      });
    }
  }

  function playLetter(letter, hooks) {
    stop();
    playFile(letter.toLowerCase(), FALLBACK[letter] || letter.toLowerCase(), 0.7, hooks || {});
  }

  // Sentence put together from recordings: parts = [{ file, text }, …].
  // hooks.word(part) when a part starts, hooks.pause() when it stops, hooks.end() after the last one.
  function say(parts, hooks) {
    stop();
    var me = sentence;
    (function step(i) {
      if (me !== sentence) return;
      if (i >= parts.length) { hooks.end(); return; }
      playFile('slova/' + parts[i].file, parts[i].text, 0.9, {
        start: function () { hooks.word(parts[i]); },
        end: function () { hooks.pause(); step(i + 1); }
      });
    })(0);
  }

  // Load recordings ahead (once each, into the browser cache), so that there is no gap inside
  // a sentence. Not with Audio objects: phones allow only a few dozen of them.
  var loaded = {};
  function preload(parts) {
    if (!window.fetch) return;
    parts.forEach(function (p) {
      if (loaded[p.file]) return;
      loaded[p.file] = true;
      fetch('audio/slova/' + p.file + '.mp3').then(function (r) { return r.blob(); }).catch(function () { loaded[p.file] = false; });
    });
  }

  return {
    // Call from the first tap: browsers allow sound only after a user gesture.
    unlock: function () { audioCtx(); },
    playLetter: playLetter,
    say: say,
    preload: preload,
    stop: stop,
    // Bright two-note "cink" of a small bell.
    success: function () {
      bell(1319, 0, 0.28);    // E6
      bell(1976, 0.11, 0.24);  // B6
      sparkle(0.22);
    },
    tryAgain: function () {
      tone(392, 0, 0.18, 'triangle', 0.12);
      tone(349, 0.16, 0.28, 'triangle', 0.12);
    },
    // Victory fanfare: drum roll, trumpet call, final chord and bells.
    celebrate: function () {
      var c = audioCtx();
      if (!c) return;
      roll(0, 0.55);
      var call = [[392, 0.55, 0.14], [523, 0.7, 0.14], [659, 0.85, 0.14], [784, 1.0, 0.3], [659, 1.32, 0.14], [784, 1.47, 0.7]];
      call.forEach(function (n) { brass(n[0], n[1], n[2], 0.16); });
      [523, 659, 784, 1047].forEach(function (f) { brass(f, 2.2, 1.4, 0.1); });
      boom(2.2);
      bell(2093, 2.25, 0.25); bell(2637, 2.4, 0.22); bell(3136, 2.55, 0.2);
    },
    // Longer fanfare for a new level: the trophy lands at 1.2 s, the big final chord comes at 3.6 s.
    trophy: function () {
      var c = audioCtx();
      if (!c) return;
      roll(0, 1.15);
      boom(1.2);
      [523, 659, 784].forEach(function (f) { brass(f, 1.2, 0.5, 0.11); });
      bell(2093, 1.22, 0.25);
      var call = [[784, 1.85, 0.13], [784, 2.0, 0.13], [784, 2.15, 0.13], [880, 2.3, 0.28], [784, 2.62, 0.13], [880, 2.78, 0.28], [988, 3.1, 0.42]];
      call.forEach(function (n) { brass(n[0], n[1], n[2], 0.15); });
      roll(3.1, 0.45);
      boom(3.6); boom(3.85);
      [523, 659, 784, 1047, 1319].forEach(function (f) { brass(f, 3.6, 1.7, 0.09); });
      [2093, 2637, 3136, 4186].forEach(function (f, i) { bell(f, 3.65 + i * 0.14, 0.2); });
      sparkle(4.3);
    },
    // The trophy arrives in its place in the corner.
    trophyHome: function () { bell(1568, 0, 0.26); bell(2093, 0.1, 0.24); sparkle(0.2); }
  };
})();
