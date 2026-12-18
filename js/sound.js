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
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  function speak(letter) {
    var s = window.speechSynthesis;
    if (!s || typeof SpeechSynthesisUtterance === 'undefined') return;
    s.cancel();
    var u = new SpeechSynthesisUtterance(FALLBACK[letter] || letter.toLowerCase());
    u.lang = 'cs-CZ';
    var voices = s.getVoices() || [];
    for (var i = 0; i < voices.length; i++) {
      if (/^cs/i.test(voices[i].lang)) { u.voice = voices[i]; break; }
    }
    u.rate = 0.7;
    s.speak(u);
  }

  function stop() {
    if (current) { try { current.pause(); } catch (e) {} current = null; }
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  function playLetter(letter) {
    stop();
    var a = new Audio('audio/' + letter.toLowerCase() + '.mp3');
    var fellBack = false;
    current = a;
    function fallback() {
      if (fellBack || current !== a) return;
      fellBack = true;
      speak(letter);
    }
    a.addEventListener('error', fallback, { once: true });
    var p = a.play();
    if (p && p.catch) {
      p.catch(function (e) { if (!e || e.name !== 'NotAllowedError') fallback(); });
    }
  }

  return {
    // Call from the first tap: browsers allow sound only after a user gesture.
    unlock: function () { audioCtx(); },
    playLetter: playLetter,
    stop: stop,
    success: function () {
      tone(523, 0, 0.18, 'sine', 0.25);
      tone(659, 0.1, 0.18, 'sine', 0.25);
      tone(784, 0.2, 0.35, 'sine', 0.25);
    },
    tryAgain: function () {
      tone(392, 0, 0.18, 'triangle', 0.12);
      tone(349, 0.16, 0.28, 'triangle', 0.12);
    },
    celebrate: function () {
      var notes = [523, 659, 784, 1047, 784, 1047];
      for (var i = 0; i < notes.length; i++) tone(notes[i], i * 0.12, 0.3, 'sine', 0.22);
    }
  };
})();
