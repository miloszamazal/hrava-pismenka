// Game "Najdi písmenko": a sound plays, the child taps the matching letter.
// No penalty for a mistake: the wrong card fades out and the sound plays again.
var NajdiPismenko = (function () {
  var LETTERS = ['A', 'O', 'E', 'M', 'L', 'S'];
  var ROUND = 5;     // tasks per round
  var CHOICES = 3;   // letter cards per task

  var state = null;
  var timers = [];

  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Weighted pick (letters with more mistakes come more often), never the same letter twice in a row.
  function pickTargets() {
    var out = [];
    for (var n = 0; n < ROUND; n++) {
      var pool = LETTERS.filter(function (l) { return l !== out[out.length - 1]; });
      var total = 0;
      var w = pool.map(function (l) { var x = Progress.weight(l); total += x; return x; });
      var r = Math.random() * total;
      for (var i = 0; i < pool.length; i++) {
        r -= w[i];
        if (r <= 0 || i === pool.length - 1) { out.push(pool[i]); break; }
      }
    }
    return out;
  }

  function start(ui) {
    clearTimers();
    state = { ui: ui, i: 0, targets: pickTargets(), stars: 0, firstTry: true, locked: false, target: null };
    ui.renderStars(ROUND, 0);
    next();
  }

  function next() {
    if (!state) return;
    if (state.i >= ROUND) { finish(); return; }
    state.target = state.targets[state.i];
    state.firstTry = true;
    state.locked = false;
    var others = shuffle(LETTERS.filter(function (l) { return l !== state.target; })).slice(0, CHOICES - 1);
    state.ui.renderChoices(shuffle([state.target].concat(others)), pick);
    later(replay, 450);
  }

  function pick(letter, btn) {
    if (!state || state.locked) return;
    if (letter === state.target) {
      state.locked = true;
      Sound.stop();
      Progress.record(letter, state.firstTry);
      Sound.success();
      state.ui.markCorrect(btn);
      state.stars++;
      state.ui.renderStars(ROUND, state.stars);
      state.i++;
      later(next, 1400);
    } else {
      state.firstTry = false;
      Sound.tryAgain();
      state.ui.markWrong(btn);
      later(replay, 1000);
    }
  }

  function replay() {
    if (!state || !state.target) return;
    var ui = state.ui, letter = state.target;
    Sound.playLetter(letter, {
      start: function () { ui.talk(letter); },
      end: function () { ui.quiet(); }
    });
  }

  function finish() {
    Progress.finishRound();
    Sound.celebrate();
    state.ui.showDone(ROUND);
    state = null;
  }

  function stop() {
    clearTimers();
    Sound.stop();
    state = null;
  }

  return { start: start, replay: replay, stop: stop };
})();
