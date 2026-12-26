// Start, screens and the UI the games draw into.
(function () {
  var STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z"/></svg>';

  function $(id) { return document.getElementById(id); }

  // Background and the dinosaur in every place marked data-dino.
  Scene.mountBackground($('bg'));
  var holders = document.querySelectorAll('[data-dino]');
  for (var h = 0; h < holders.length; h++) holders[h].insertAdjacentHTML('afterbegin', Scene.dinoSVG());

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
        b.className = 'letter';
        b.textContent = l;
        b.setAttribute('aria-label', 'Písmeno ' + l);
        b.addEventListener('click', function () { onPick(l, b); });
        box.appendChild(b);
      });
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

    // The dinosaur "says" the sound: mouth shape of the letter + talking animation.
    talk: function (letter) {
      var d = gameDino();
      clearTimeout(talkTimer);
      d.setAttribute('data-mouth', letter);
      d.classList.add('talking');
      talkTimer = setTimeout(ui.quiet, 3000); // safety: never keep talking forever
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
      if (fresh && fresh.length) introduce(fresh);
    }
  };

  // A new letter group was unlocked: after the fanfare the dinosaur presents each new letter.
  var doneTimers = [];
  function clearDone() { doneTimers.forEach(clearTimeout); doneTimers = []; }
  function introduce(fresh) {
    var box = $('new-letters');
    box.innerHTML = fresh.map(function (l, i) {
      return '<span class="new-letter" style="animation-delay:' + (0.3 + i * 0.12) + 's">' + l + '</span>';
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
      }, 3800 + i * 1300));
    });
    doneTimers.push(setTimeout(function () {
      for (var k = 0; k < cards.length; k++) cards[k].classList.remove('say');
      d.setAttribute('data-mouth', 'rest');
      d.classList.add('happy');
    }, 3800 + fresh.length * 1300));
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

  function play() {
    clearDone();
    confetti(false);
    Sound.unlock();
    show('screen-game');
    NajdiPismenko.start(ui);
  }

  function home() {
    clearDone();
    confetti(false);
    NajdiPismenko.stop();
    show('screen-start');
  }

  $('btn-play').addEventListener('click', play);
  $('btn-again').addEventListener('click', play);
  $('btn-home').addEventListener('click', home);
  $('btn-done-home').addEventListener('click', home);
  $('btn-listen').addEventListener('click', function () { NajdiPismenko.replay(); });

  // Parent shortcut: ?reset=1 asks and then clears the progress on this device.
  if (/[?&]reset=1(&|$)/.test(location.search)) {
    // Clean address, so that a reload does not ask again.
    try { history.replaceState(null, '', location.pathname); } catch (e) { /* ignore */ }
    var box = $('reset');
    box.hidden = false;
    $('reset-yes').addEventListener('click', function () {
      Progress.reset();
      $('reset-text').textContent = 'Hotovo. Hra začíná od první skupiny písmen.';
      $('reset-yes').hidden = true;
      $('reset-no').textContent = 'Zavřít';
    });
    $('reset-no').addEventListener('click', function () { box.hidden = true; });
  }

  // Some browsers load speech voices lazily.
  if (window.speechSynthesis) window.speechSynthesis.getVoices();
})();
