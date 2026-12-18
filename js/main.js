// Start, screens and the UI the games draw into.
(function () {
  var STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z"/></svg>';

  function $(id) { return document.getElementById(id); }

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
    },

    markWrong: function (btn) {
      btn.classList.add('wrong');
      setTimeout(function () { btn.classList.add('used'); }, 450);
    },

    pulseListen: function () {
      var b = $('btn-listen');
      b.classList.remove('playing');
      void b.offsetWidth; // restart animation
      b.classList.add('playing');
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
