// Game "Najdi písmenko": a sound plays, the child taps the matching letter.
// No penalty for a mistake: the wrong card fades out and the sound plays again.
var NajdiPismenko = (function () {
  // Letter groups in primer order. The next group unlocks when every letter of the newest
  // unlocked group was found on the first try often enough (MASTERY, one number per group).
  var GROUPS = [
    ['A', 'O', 'E', 'M', 'L', 'S'],
    ['I', 'U', 'P', 'T', 'J', 'V'],
    ['N', 'D', 'K', 'R', 'Z', 'H'],
    ['B', 'C', 'F', 'G', 'CH', 'X']
  ];
  var MASTERY = [3, 5, 5, 5];
  var ROUND = 5;     // tasks per round
  var CHOICES = 3;   // letter cards per task

  function unlocked() { return Math.min(Math.max(Progress.unlocked(), 1), GROUPS.length); }
  function newest() { return GROUPS[unlocked() - 1]; }
  function mastered(l) { return Progress.firstTries(l) >= MASTERY[unlocked() - 1]; }
  function letters() {
    var out = [];
    for (var g = 0; g < unlocked(); g++) out = out.concat(GROUPS[g]);
    return out;
  }
  // Letters of the newest group come more often until they are mastered.
  function weight(l) {
    var w = Progress.weight(l);
    if (unlocked() > 1 && newest().indexOf(l) >= 0 && !mastered(l)) w *= 2.5;
    return w;
  }

  // Returns the newly unlocked letters, or null.
  function checkUnlock() {
    var n = unlocked();
    if (n >= GROUPS.length) return null;
    if (!newest().every(mastered)) return null;
    Progress.setUnlocked(n + 1);
    return GROUPS[n];
  }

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
    var out = [], all = letters();
    for (var n = 0; n < ROUND; n++) {
      var pool = all.filter(function (l) { return l !== out[out.length - 1]; });
      var total = 0;
      var w = pool.map(function (l) { var x = weight(l); total += x; return x; });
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
    var others = shuffle(letters().filter(function (l) { return l !== state.target; })).slice(0, CHOICES - 1);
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
    var fresh = checkUnlock();
    if (fresh) Sound.trophy(); else Sound.celebrate();
    state.ui.showDone(ROUND, fresh);
    state = null;
  }

  function stop() {
    clearTimers();
    Sound.stop();
    state = null;
  }

  // Parent shortcut: ?skupina=2 in the address unlocks letter groups up to 2 (1 = back to the first group).
  function applyUrlGroup() {
    var m = /[?&]skupina=(\d+)/.exec(location.search);
    if (m) Progress.setUnlocked(Math.min(Math.max(parseInt(m[1], 10), 1), GROUPS.length));
  }
  applyUrlGroup();

  // One trophy for every level (letter group) unlocked after the first one.
  function trophies() { return { have: unlocked() - 1, total: GROUPS.length - 1 }; }

  return { start: start, replay: replay, stop: stop, trophies: trophies };
})();
