// Helpers shared by the games: shuffling and choosing the letters of one round.
var Round = (function () {
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Weighted pick (letters with more mistakes come more often), never the same letter twice in a row.
  function pickTargets(all, count, weight) {
    var out = [];
    for (var n = 0; n < count; n++) {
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

  return { shuffle: shuffle, pickTargets: pickTargets };
})();
