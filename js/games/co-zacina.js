// Game "Co začíná na…": the dinosaur says a sound and shows its letter, the child taps the picture
// that starts with it. Right: "ANO! auto". Wrong: "NENE, vlak to není", then the sound again.
// Uses the letters already unlocked in "Najdi písmenko"; its own results do not unlock anything.
var CoZacina = (function () {
  // letter: [picture and recording name, word]
  var WORDS = {
    A: ['auto', 'auto'], O: ['okno', 'okno'], E: ['elf', 'elf'], M: ['mic', 'míč'], L: ['lod', 'loď'], S: ['slunce', 'slunce'],
    I: ['iglu', 'iglú'], U: ['ucho', 'ucho'], P: ['pes', 'pes'], T: ['tygr', 'tygr'], J: ['jablko', 'jablko'], V: ['vlak', 'vlak'],
    N: ['nuzky', 'nůžky'], D: ['dum', 'dům'], K: ['kocka', 'kočka'], R: ['ryba', 'ryba'], Z: ['zebra', 'zebra'], H: ['had', 'had'],
    B: ['banan', 'banán'], C: ['citron', 'citron'], F: ['fen', 'fén'], G: ['gorila', 'gorila'], CH: ['chobotnice', 'chobotnice'], X: ['xylofon', 'xylofon']
  };
  var YES = { file: 'ano', text: 'ano' }, NO = { file: 'nene', text: 'nene' }, NOT_IT = { file: 'to-neni', text: 'to není' };
  var ROUND = 5, CHOICES = 3;

  var state = null;
  var timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }

  function word(l) { return { file: WORDS[l][0], text: WORDS[l][1] }; }
  function letters() { return NajdiPismenko.letters().filter(function (l) { return WORDS[l]; }); }
  function weight(l) { return Progress.weight(l, 'pictures'); }
  // "Chobotnice" is written with a C at the start, so C and CH never meet in one task.
  function clash(a, b) { return (a === 'C' && b === 'CH') || (a === 'CH' && b === 'C'); }

  function start(ui) {
    stop();
    state = { ui: ui, i: 0, targets: Round.pickTargets(letters(), ROUND, weight), stars: 0, firstTry: true, locked: false, target: null };
    ui.renderStars(ROUND, 0);
    Sound.preload([YES, NO, NOT_IT]);
    next();
  }

  function next() {
    if (!state) return;
    if (state.i >= ROUND) { finish(); return; }
    var target = state.target = state.targets[state.i];
    state.firstTry = true;
    state.locked = false;
    var others = Round.shuffle(letters().filter(function (l) { return l !== target && !clash(l, target); })).slice(0, CHOICES - 1);
    var shown = Round.shuffle([target].concat(others));
    Sound.preload(shown.map(word));
    state.ui.showLetter(target);
    state.ui.renderPictures(shown.map(function (l) { return { letter: l, picture: WORDS[l][0], word: WORDS[l][1] }; }), pick);
    later(replay, 450);
  }

  function sentence(parts, onEnd) {
    var ui = state.ui, mine = state;
    Sound.say(parts, {
      word: function (p) { ui.talkWord(p.text); },
      pause: function () { ui.quiet(); },
      end: function () { if (state === mine) onEnd(); }
    });
  }

  function pick(letter, btn) {
    if (!state || state.locked) return;
    state.locked = true;
    timers.forEach(clearTimeout); timers = [];
    Sound.stop();
    if (letter === state.target) {
      Progress.record(letter, state.firstTry, 'pictures');
      Sound.success();
      state.ui.markCorrect(btn);
      state.stars++;
      state.ui.renderStars(ROUND, state.stars);
      state.i++;
      later(function () { sentence([YES, word(letter)], function () { later(next, 700); }); }, 500);
    } else {
      state.firstTry = false;
      state.ui.shakeWrong(btn);
      sentence([NO, word(letter), NOT_IT], function () {
        state.ui.removeWrong(btn);
        state.locked = false;
        later(replay, 350);
      });
    }
  }

  function replay() {
    if (!state || !state.target || state.locked) return;
    var ui = state.ui, letter = state.target;
    Sound.playLetter(letter, {
      start: function () { ui.talk(letter); },
      end: function () { ui.quiet(); }
    });
  }

  function finish() {
    Progress.finishRound();
    Sound.celebrate();
    state.ui.showDone(ROUND, null);
    state = null;
  }

  function stop() {
    timers.forEach(clearTimeout); timers = [];
    state = null;
    Sound.stop();
  }

  return { start: start, replay: replay, stop: stop };
})();
