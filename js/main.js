// Start, screens and the UI the games draw into.
(function () {
  var STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z"/></svg>';

  var CUP_SVG = '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="cup-handle" d="M27 22 H11 Q10 48 33 52 M73 22 H89 Q90 48 67 52"/>' +
    '<path class="cup-body" d="M44 60 H56 V78 H44 Z"/><rect class="cup-body" x="28" y="76" width="44" height="14" rx="5"/>' +
    '<path class="cup-body" d="M25 10 H75 V34 Q75 64 50 66 Q25 64 25 34 Z"/>' +
    '<path class="cup-star" d="M50 19l5.2 11.4 12.4 1.2-9.4 8.2 2.8 12.2L50 45.6 39 52l2.8-12.2-9.4-8.2 12.4-1.2z"/></svg>';

  function $(id) { return document.getElementById(id); }

  // Background and the dinosaur in every place marked data-dino.
  Scene.mountBackground($('bg'));
  var holders = document.querySelectorAll('[data-dino]');
  for (var h = 0; h < holders.length; h++) holders[h].insertAdjacentHTML('afterbegin', Scene.dinoSVG());

  document.querySelector('#award-cup .cup').innerHTML = CUP_SVG;

  var talkTimer = null;
  function gameDino() { return document.querySelector('#btn-listen .dino'); }

  function react(cls, ms) {
    var d = gameDino();
    d.classList.remove('happy', 'hmm');
    void d.getBoundingClientRect(); // restart animation
    d.classList.add(cls);
    setTimeout(function () { d.classList.remove(cls); }, ms);
  }

  function show(id) {
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) screens[i].classList.toggle('active', screens[i].id === id);
    document.body.setAttribute('data-screen', id);
  }

  // Trophies in the top left corner: golden = level reached, pale = still to win.
  function trophies() {
    var t = NajdiPismenko.trophies(), html = '';
    for (var i = 0; i < t.total; i++) html += '<span class="cup' + (i < t.have ? '' : ' empty') + '">' + CUP_SVG + '</span>';
    $('trophies').innerHTML = html;
    $('trophies').setAttribute('aria-label', 'Získané poháry: ' + t.have + ' z ' + t.total);
  }

  function stars(container, total, on) {
    var html = '';
    for (var i = 0; i < total; i++) html += '<span class="star' + (i < on ? ' on' : '') + '">' + STAR_SVG + '</span>';
    container.innerHTML = html;
  }

  var ui = {
    renderStars: function (total, on) { stars($('stars'), total, on); },

    renderChoices: function (letters, onPick) {
      var box = $('choices');
      box.innerHTML = '';
      letters.forEach(function (l) {
        var b = document.createElement('button');
        b.className = 'letter' + (l.length > 1 ? ' two' : '');
        b.textContent = l;
        b.setAttribute('aria-label', 'Písmeno ' + l);
        b.addEventListener('click', function () { onPick(l, b); });
        box.appendChild(b);
      });
    },

    // Pictures instead of letters: items = [{ letter, picture, word }]
    renderPictures: function (items, onPick) {
      var box = $('choices');
      box.innerHTML = '';
      items.forEach(function (it) {
        var b = document.createElement('button');
        b.className = 'letter picture';
        b.innerHTML = Pictures.svg(it.picture);
        b.setAttribute('aria-label', it.word);
        b.addEventListener('click', function () { onPick(it.letter, b); });
        box.appendChild(b);
      });
    },

    // The letter the child looks for, next to the dinosaur (empty = hidden).
    showLetter: function (l) {
      $('ask').textContent = l;
      $('ask').className = 'ask' + (l.length > 1 ? ' two' : '');
      void $('ask').offsetWidth;
      if (l) $('ask').classList.add('in');
    },

    markCorrect: function (btn) {
      var all = $('choices').querySelectorAll('.letter');
      for (var i = 0; i < all.length; i++) if (all[i] !== btn) all[i].classList.add('dim');
      btn.classList.add('correct');
      react('happy', 1300);
      sparkles($('btn-listen'), 5);
    },

    markWrong: function (btn) {
      btn.classList.add('wrong');
      setTimeout(function () { btn.classList.add('used'); }, 450);
      react('hmm', 1300);
    },

    // Picture game: the wrong card stays visible until its word has been said.
    shakeWrong: function (btn) { btn.classList.add('wrong'); react('hmm', 950); },
    removeWrong: function (btn) { btn.classList.add('used'); },

    // The dinosaur "says" the sound: mouth shape of the letter + talking animation.
    talk: function (letter) {
      var d = gameDino();
      clearTimeout(talkTimer);
      d.setAttribute('data-mouth', letter);
      d.classList.add('talking');
      talkTimer = setTimeout(ui.quiet, 3000); // safety: never keep talking forever
    },

    // A whole word: the mouth goes through the shapes of its letters.
    talkWord: function (text) {
      var d = gameDino(), i = 0;
      var shapes = text.normalize('NFD').replace(/[^a-z]/gi, '').toUpperCase().replace(/Y/g, 'I').replace(/CH/g, 'H').split('');
      ui.quiet();
      d.classList.add('talking');
      (function step() {
        d.setAttribute('data-mouth', shapes[Math.min(i++, shapes.length - 1)]);
        if (i < shapes.length) talkTimer = setTimeout(step, 100);
      })();
    },

    quiet: function () {
      var d = gameDino();
      clearTimeout(talkTimer);
      d.classList.remove('talking');
      d.setAttribute('data-mouth', 'rest');
    },

    showDone: function (total, fresh) {
      var box = $('done-stars');
      stars(box, total, total);
      var s = box.querySelectorAll('.star');
      for (var i = 0; i < s.length; i++) s[i].style.animationDelay = (i * 0.12) + 's';
      $('new-letters').innerHTML = '';
      $('screen-done').classList.toggle('has-new', !!(fresh && fresh.length));
      show('screen-done');
      document.querySelector('.dino-holder.done .dino').classList.add('happy');
      confetti(true);
      if (fresh && fresh.length) award(function () { introduce(fresh); });
    }
  };

  // A new letter group was unlocked: after the fanfare the dinosaur presents each new letter.
  var doneTimers = [];
  function clearDone() { doneTimers.forEach(clearTimeout); doneTimers = []; $('award').className = 'award'; }
  function after(ms, fn) { doneTimers.push(setTimeout(fn, ms)); }

  // New level: a big trophy lands among fireworks (in time with Sound.trophy), then flies
  // to its place in the corner.
  function award(onEnd) {
    var box = $('award'), cup = $('award-cup');
    var dino = box.querySelector('.dino');
    cup.style.transform = '';
    dino.classList.remove('happy');
    box.className = 'award on';
    after(1200, function () {
      box.classList.add('landed');
      dino.classList.add('happy');
    });
    [[1250, 22, 24], [1700, 78, 20], [2300, 16, 62], [2800, 84, 58], [3600, 30, 16], [3700, 70, 14], [3900, 12, 40], [4000, 88, 38]].forEach(function (f, i) {
      after(f[0], function () { firework(box, f[1], f[2], COLORS[i % COLORS.length]); });
    });
    after(5600, function () {
      var slots = $('trophies').querySelectorAll('.cup');
      var slot = slots[NajdiPismenko.trophies().have - 1].getBoundingClientRect(), c = cup.getBoundingClientRect();
      cup.style.transform = 'translate(' + (slot.left + slot.width / 2 - c.left - c.width / 2) + 'px,' +
        (slot.top + slot.height / 2 - c.top - c.height / 2) + 'px) scale(' + (slot.width / c.width) + ')';
      box.classList.add('leaving');
    });
    after(6400, function () {
      box.className = 'award';
      trophies();
      $('trophies').querySelectorAll('.cup')[NajdiPismenko.trophies().have - 1].classList.add('fresh');
      Sound.trophyHome();
      onEnd();
    });
  }

  // Burst of coloured dots at x, y (percent of the screen).
  function firework(box, x, y, color) {
    var f = document.createElement('div');
    f.className = 'firework';
    f.style.left = x + '%';
    f.style.top = y + '%';
    var html = '';
    for (var i = 0; i < 14; i++) html += '<i style="background:' + color + ';--a:' + Math.round(i * 360 / 14) + 'deg"></i>';
    f.innerHTML = html;
    box.appendChild(f);
    setTimeout(function () { f.remove(); }, 1300);
  }

  function introduce(fresh) {
    var box = $('new-letters');
    box.innerHTML = fresh.map(function (l, i) {
      return '<span class="new-letter' + (l.length > 1 ? ' two' : '') + '" style="animation-delay:' + (0.3 + i * 0.12) + 's">' + l + '</span>';
    }).join('');
    var cards = box.querySelectorAll('.new-letter');
    var d = document.querySelector('.dino-holder.done .dino');
    fresh.forEach(function (l, i) {
      doneTimers.push(setTimeout(function () {
        for (var k = 0; k < cards.length; k++) cards[k].classList.toggle('say', k === i);
        d.classList.remove('happy');
        d.setAttribute('data-mouth', l);
        Sound.playLetter(l, {
          start: function () { d.classList.add('talking'); },
          end: function () { d.classList.remove('talking'); }
        });
      }, 1500 + i * 1300));
    });
    doneTimers.push(setTimeout(function () {
      for (var k = 0; k < cards.length; k++) cards[k].classList.remove('say');
      d.setAttribute('data-mouth', 'rest');
      d.classList.add('happy');
    }, 1500 + fresh.length * 1300));
  }

  // Little stars bursting out of the dinosaur.
  function sparkles(holder, n) {
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span');
      var ang = (-160 + (140 / (n - 1)) * i) * Math.PI / 180;
      s.className = 'sparkle';
      s.innerHTML = STAR_SVG;
      s.style.left = '45%';
      s.style.top = '30%';
      s.style.setProperty('--dx', Math.round(Math.cos(ang) * 260) + '%');
      s.style.setProperty('--dy', Math.round(Math.sin(ang) * 300) + '%');
      s.style.animationDelay = (i * 0.04) + 's';
      holder.appendChild(s);
      setTimeout(function (el) { return function () { el.remove(); }; }(s), 1200);
    }
  }

  // Falling confetti for the victory screen.
  var COLORS = ['#FF7A45', '#F5B301', '#2E9E5B', '#3B7DD8', '#E85D9E', '#8E5BD8'];
  function confetti(on) {
    var old = document.querySelector('.confetti');
    if (old) old.remove();
    if (!on) return;
    var box = document.createElement('div');
    box.className = 'confetti';
    var html = '';
    for (var i = 0; i < 60; i++) {
      html += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;background:' + COLORS[i % COLORS.length] +
        ';animation-duration:' + (2.6 + Math.random() * 2).toFixed(2) + 's;animation-delay:' + (Math.random() * 2.5).toFixed(2) +
        's;width:' + (8 + Math.random() * 8).toFixed(0) + 'px"></i>';
    }
    box.innerHTML = html;
    document.body.appendChild(box);
  }

  var game = NajdiPismenko; // the game being played, "again" repeats it

  function play(which) {
    game = which;
    clearDone();
    confetti(false);
    Sound.unlock();
    trophies();
    show('screen-game');
    ui.showLetter('');
    ui.quiet();
    game.start(ui);
  }

  function home() {
    clearDone();
    confetti(false);
    game.stop();
    trophies();
    show('screen-start');
  }

  $('pic-game').innerHTML = Pictures.svg('jablko');
  $('btn-play').addEventListener('click', function () { play(NajdiPismenko); });
  $('btn-play-pictures').addEventListener('click', function () { play(CoZacina); });
  $('btn-again').addEventListener('click', function () { play(game); });
  $('btn-home').addEventListener('click', home);
  $('btn-done-home').addEventListener('click', home);
  $('btn-listen').addEventListener('click', function () { game.replay(); });

  trophies();

  // Parent shortcut: ?reset=1 asks and then clears the progress on this device.
  if (/[?&]reset=1(&|$)/.test(location.search)) {
    // Clean address, so that a reload does not ask again.
    try { history.replaceState(null, '', location.pathname); } catch (e) { /* ignore */ }
    var box = $('reset');
    box.hidden = false;
    $('reset-yes').addEventListener('click', function () {
      Progress.reset();
      trophies();
      $('reset-text').textContent = 'Hotovo. Hra začíná od první skupiny písmen.';
      $('reset-yes').hidden = true;
      $('reset-no').textContent = 'Zavřít';
    });
    $('reset-no').addEventListener('click', function () { box.hidden = true; });
  }

  // Some browsers load speech voices lazily.
  if (window.speechSynthesis) window.speechSynthesis.getVoices();
})();
