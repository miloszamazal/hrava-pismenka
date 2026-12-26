// Progress storage. Data stays only in this browser on this device (localStorage).
// Every access is wrapped in try/catch: storage can be disabled or full.
var Progress = (function () {
  var KEY = 'hrava-pismenka-v1';

  function empty() { return { letters: {}, pictures: {}, rounds: 0, unlocked: 1 }; }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return empty();
      var d = JSON.parse(raw);
      if (!d || typeof d !== 'object') return empty();
      return { letters: d.letters || {}, pictures: d.pictures || {}, rounds: d.rounds || 0, unlocked: d.unlocked || 1 };
    } catch (e) {
      return empty();
    }
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* ignore */ }
  }

  var data = load();

  // Another open tab changed the progress (e.g. a reset): take it over instead of overwriting it later.
  window.addEventListener('storage', function (e) { if (e.key === KEY || e.key === null) data = load(); });

  // game: 'letters' (Najdi písmenko, default; unlocks the groups) or 'pictures' (Co začíná na…)
  function stats(letter, game) {
    var all = data[game || 'letters'];
    if (!all[letter]) all[letter] = { ok: 0, miss: 0 };
    return all[letter];
  }

  return {
    // firstTry = the child found the letter without a mistake
    record: function (letter, firstTry, game) {
      var s = stats(letter, game);
      if (firstTry) s.ok++; else s.miss++;
      save();
    },
    finishRound: function () { data.rounds++; save(); },
    // Higher weight = letter is asked more often (more mistakes, less practice)
    weight: function (letter, game) {
      var s = data[game || 'letters'][letter] || { ok: 0, miss: 0 };
      return Math.max(1, 2 + s.miss * 2 - s.ok * 0.5);
    },
    // How many times the letter was found on the first try.
    firstTries: function (letter) { return (data.letters[letter] || { ok: 0 }).ok; },
    unlocked: function () { return data.unlocked || 1; },
    setUnlocked: function (n) { data.unlocked = n; save(); },
    // Back to the very beginning: no counts, only the first group.
    reset: function () { data = empty(); save(); },
    get: function () { return data; }
  };
})();
