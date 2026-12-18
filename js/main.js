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
      react('happy', 900);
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

    showDone: function (total) {
      var box = $('done-stars');
      stars(box, total, total);
      var s = box.querySelectorAll('.star');
      for (var i = 0; i < s.length; i++) s[i].style.animationDelay = (i * 0.12) + 's';
      show('screen-done');
    }
  };

  function play() {
    Sound.unlock();
    show('screen-game');
    NajdiPismenko.start(ui);
  }

  function home() {
    NajdiPismenko.stop();
    show('screen-start');
  }

  $('btn-play').addEventListener('click', play);
  $('btn-again').addEventListener('click', play);
  $('btn-home').addEventListener('click', home);
  $('btn-done-home').addEventListener('click', home);
  $('btn-listen').addEventListener('click', function () { NajdiPismenko.replay(); });

  // Some browsers load speech voices lazily.
  if (window.speechSynthesis) window.speechSynthesis.getVoices();
})();
