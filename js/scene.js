// Artwork: the little dinosaur guide and the prehistoric background (inline SVG, no image files).
var Scene = (function () {
  var OUT = '#24522D'; // outline colour

  // The dinosaur. Mouth shapes per sound: data-mouth="rest|A|O|E|M|L|S" on the <svg>.
  function dinoSVG() {
    return '' +
'<svg class="dino" data-mouth="rest" viewBox="0 0 230 200" aria-hidden="true">' +
'<g class="dino-body">' +
  // back plates
  '<g fill="#FF9F43" stroke="' + OUT + '" stroke-width="4" stroke-linejoin="round">' +
    '<polygon points="56,118 62,96 76,112"/><polygon points="76,106 86,82 100,102"/><polygon points="100,102 112,80 122,104"/>' +
  '</g>' +
  // outline pass, then fill pass (so inner joints have no lines)
  '<g fill="' + OUT + '" stroke="' + OUT + '" stroke-width="10" stroke-linejoin="round">' +
    '<path d="M72 150 Q20 162 6 118 Q36 140 74 126 Z"/><ellipse cx="100" cy="138" rx="48" ry="36"/>' +
    '<rect x="70" y="150" width="24" height="36" rx="11"/><rect x="110" y="150" width="24" height="36" rx="11"/>' +
    '<path d="M116 124 Q124 92 142 86 L164 102 Q152 122 142 142 Z"/>' +
  '</g>' +
  '<g fill="#6CC36B">' +
    '<path d="M72 150 Q20 162 6 118 Q36 140 74 126 Z"/><ellipse cx="100" cy="138" rx="48" ry="36"/>' +
    '<rect x="70" y="150" width="24" height="36" rx="11"/><rect x="110" y="150" width="24" height="36" rx="11"/>' +
    '<path d="M116 124 Q124 92 142 86 L164 102 Q152 122 142 142 Z"/>' +
  '</g>' +
  '<ellipse cx="112" cy="148" rx="26" ry="20" fill="#D4EE9A"/>' +
  '<g fill="#58AC5A"><circle cx="78" cy="122" r="6"/><circle cx="92" cy="112" r="4"/><circle cx="66" cy="136" r="4"/></g>' +
  '<g fill="#D4EE9A"><ellipse cx="82" cy="184" rx="12" ry="4"/><ellipse cx="122" cy="184" rx="12" ry="4"/></g>' +
  '<ellipse class="dino-arm" cx="140" cy="140" rx="10" ry="6" fill="#6CC36B" stroke="' + OUT + '" stroke-width="4" transform="rotate(30 140 140)"/>' +
'</g>' +
'<g class="dino-head">' +
  '<g fill="#FF9F43" stroke="' + OUT + '" stroke-width="4" stroke-linejoin="round">' +
    '<polygon points="122,46 128,24 142,38"/><polygon points="140,36 152,16 162,36"/>' +
  '</g>' +
  '<g fill="' + OUT + '" stroke="' + OUT + '" stroke-width="10"><circle cx="150" cy="72" r="40"/><ellipse cx="182" cy="90" rx="34" ry="24"/></g>' +
  '<g fill="#6CC36B"><circle cx="150" cy="72" r="40"/><ellipse cx="182" cy="90" rx="34" ry="24"/></g>' +
  '<ellipse cx="164" cy="98" rx="8" ry="5" fill="#FF9AA2" opacity=".8"/>' +
  '<circle cx="206" cy="80" r="2.6" fill="' + OUT + '"/>' +
  // frown: brow + down-turned mouth, shown only on a wrong answer
  '<g class="dino-frown" stroke="' + OUT + '" stroke-width="5" stroke-linecap="round" fill="none">' +
    '<path d="M140 46 L170 54"/>' +
    '<path d="M182 106 Q194 98 206 106" stroke-width="3.5"/>' +
  '</g>' +
  // closed smiling eye "^" for joy
  '<path class="dino-happy-eye" d="M144 66 Q156 50 168 66" stroke="' + OUT + '" stroke-width="5" fill="none" stroke-linecap="round"/>' +
  '<g class="dino-eye">' +
    '<circle cx="156" cy="62" r="13" fill="#fff" stroke="' + OUT + '" stroke-width="3.5"/>' +
    '<circle cx="159" cy="63" r="7" fill="#1E2A4A"/><circle cx="162" cy="59" r="2.6" fill="#fff"/>' +
  '</g>' +
  '<g transform="translate(188 98) scale(1.45) translate(-194 -101)"><g class="dino-mouth" stroke="' + OUT + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">' +
    '<path class="m m-rest" d="M180 99 Q192 108 206 98" fill="none"/>' +
    '<g class="m m-A"><ellipse cx="194" cy="103" rx="11" ry="10" fill="#7A1F2B"/><ellipse cx="194" cy="108" rx="6" ry="3.5" fill="#FF6F7D" stroke="none"/></g>' +
    '<ellipse class="m m-O" cx="194" cy="102" rx="6.5" ry="8.5" fill="#7A1F2B"/>' +
    '<ellipse class="m m-E" cx="194" cy="102" rx="12" ry="5" fill="#7A1F2B"/>' +
    '<g class="m m-L"><ellipse cx="194" cy="102" rx="9" ry="7" fill="#7A1F2B"/><ellipse cx="194" cy="97.5" rx="5" ry="2.6" fill="#FF6F7D" stroke="none"/></g>' +
    '<g class="m m-S"><rect x="182" y="97" width="24" height="9" rx="4" fill="#fff"/><path d="M182 101.5 H206" stroke-width="2"/></g>' +
    '<path class="m m-M" d="M182 101 Q194 104 206 101" fill="none" stroke-width="4.5"/>' +
    // group 2: I wide smile with upper teeth, U small pout, P pressed puffy lips,
    // T tongue tip behind teeth, J open with raised tongue, V upper teeth on lower lip
    '<g class="m m-I"><path d="M179 97 Q194 109 209 97 Z" fill="#7A1F2B"/><path d="M183 97.6 H205 V100.6 Q194 102 183 100.6 Z" fill="#fff" stroke-width="1.5"/></g>' +
    '<circle class="m m-U" cx="194" cy="102" r="4.2" fill="#7A1F2B" stroke-width="5"/>' +
    '<g class="m m-P"><ellipse cx="194" cy="101.5" rx="10" ry="5" fill="#E86B7A"/><path d="M185 101.5 H203" stroke-width="2.5"/></g>' +
    '<g class="m m-T"><ellipse cx="194" cy="102" rx="9" ry="6" fill="#7A1F2B"/><rect x="187" y="96.5" width="14" height="3.5" rx="1.5" fill="#fff" stroke-width="1.5"/><ellipse cx="194" cy="101.5" rx="4" ry="2" fill="#FF6F7D" stroke="none"/></g>' +
    '<g class="m m-J"><ellipse cx="194" cy="102" rx="11" ry="6.5" fill="#7A1F2B"/><ellipse cx="194" cy="104" rx="7" ry="3" fill="#FF6F7D" stroke="none"/></g>' +
    '<g class="m m-V"><ellipse cx="194" cy="101" rx="10" ry="4.5" fill="#7A1F2B"/><rect x="186" y="96.5" width="16" height="5" rx="2" fill="#fff" stroke-width="1.5"/><path d="M185 104.5 Q194 108 203 104.5" stroke="#E86B7A" stroke-width="3.5" fill="none"/></g>' +
    // group 3: N wide tongue pressed up, D open with teeth and tongue tip, K open with tongue at the back,
    // R teeth and trembling tongue, Z slightly open teeth, H relaxed open mouth
    '<g class="m m-N"><ellipse cx="194" cy="102" rx="11" ry="5.5" fill="#7A1F2B"/><rect x="186" y="98" width="16" height="4.5" rx="2.2" fill="#FF6F7D" stroke="none"/></g>' +
    '<g class="m m-D"><ellipse cx="194" cy="103" rx="9.5" ry="8" fill="#7A1F2B"/><rect x="187" y="96" width="14" height="4" rx="1.5" fill="#fff" stroke-width="1.5"/><ellipse cx="194" cy="103" rx="5" ry="2.8" fill="#FF6F7D" stroke="none"/></g>' +
    '<g class="m m-K"><ellipse cx="194" cy="102" rx="9.5" ry="8" fill="#7A1F2B"/><ellipse cx="189" cy="102" rx="3.6" ry="5" fill="#FF6F7D" stroke="none"/></g>' +
    '<g class="m m-R"><path d="M182 97 H206 Q205 110 194 110 Q183 110 182 97 Z" fill="#7A1F2B"/><rect x="185" y="97" width="18" height="3" rx="1" fill="#fff" stroke="none"/><path d="M187 105 q2.3 -3.5 4.6 0 t4.6 0 t4.6 0" stroke="#FF6F7D" stroke-width="3" fill="none"/></g>' +
    '<g class="m m-Z"><rect x="182" y="95.5" width="24" height="13" rx="5" fill="#7A1F2B"/><rect x="184.5" y="97" width="19" height="3.6" rx="1" fill="#fff" stroke="none"/><rect x="184.5" y="103.6" width="19" height="3.6" rx="1" fill="#fff" stroke="none"/></g>' +
    '<ellipse class="m m-H" cx="194" cy="102" rx="9" ry="7" fill="#7A1F2B"/>' +
    // big happy grin (correct answer, celebration)
    '<g class="m m-happy"><path d="M180 96 Q194 100 209 95 Q207 114 194 114 Q181 114 180 96 Z" fill="#7A1F2B"/>' +
      '<path d="M186 109 Q194 104 202 109 Q198 113 194 113 Q189 113 186 109 Z" fill="#FF6F7D" stroke="none"/></g>' +
  '</g></g>' +
'</g>' +
'</svg>';
  }

  // Horsetail (přeslička): segmented stem with whorls of thin leaves and a cone on top.
  function horsetail(x, height, scale) {
    var s = '', top = 500 - height, seg = 34 * scale;
    s += '<rect x="' + (x - 5 * scale) + '" y="' + top + '" width="' + (10 * scale) + '" height="' + height + '" rx="' + 4 * scale + '" fill="#6FA85A"/>';
    for (var y = 500 - seg; y > top + seg * 0.6; y -= seg) {
      s += '<rect x="' + (x - 6 * scale) + '" y="' + (y - 2) + '" width="' + (12 * scale) + '" height="4" fill="#3E6E36"/>';
      var len = 26 * scale * (0.5 + (y - top) / height * 0.6);
      for (var k = -3; k <= 3; k++) {
        if (k === 0) continue;
        var dx = (k < 0 ? -1 : 1) * len, dy = len * 0.55 + Math.abs(k) * 3;
        s += '<path d="M' + x + ' ' + y + ' q' + dx * 0.5 + ' ' + (-dy * 0.1) + ' ' + dx + ' ' + dy * (Math.abs(k) / 3) + '" stroke="#4E8A43" stroke-width="' + 2 * scale + '" fill="none" stroke-linecap="round"/>';
      }
    }
    s += '<ellipse cx="' + x + '" cy="' + (top - 6 * scale) + '" rx="' + 7 * scale + '" ry="' + 14 * scale + '" fill="#A0703F" stroke="#6E4A28" stroke-width="2"/>';
    return s;
  }

  // Tree fern: trunk with arching fronds.
  function fern(x, height) {
    var top = 500 - height, s = '';
    s += '<path d="M' + (x - 9) + ' 500 Q' + (x - 4) + ' ' + (top + height / 2) + ' ' + (x - 2) + ' ' + top + ' L' + (x + 6) + ' ' + top + ' Q' + (x + 6) + ' ' + (top + height / 2) + ' ' + (x + 11) + ' 500 Z" fill="#8C6239"/>';
    var fronds = [[-120, 40], [-80, -10], [-30, -40], [30, -40], [80, -10], [120, 40]];
    fronds.forEach(function (f) {
      var ex = x + f[0], ey = top + f[1] + 30, cx = x + f[0] * 0.4, cy = top - 50;
      s += '<path d="M' + (x + 2) + ' ' + top + ' Q' + cx + ' ' + cy + ' ' + ex + ' ' + ey + '" stroke="#4E8A43" stroke-width="7" fill="none" stroke-linecap="round"/>';
      for (var t = 0.2; t < 0.95; t += 0.12) {
        var px = (1 - t) * (1 - t) * (x + 2) + 2 * (1 - t) * t * cx + t * t * ex;
        var py = (1 - t) * (1 - t) * top + 2 * (1 - t) * t * cy + t * t * ey;
        var l = 22 * (1 - t * 0.6);
        s += '<path d="M' + px + ' ' + py + ' l' + (-l * 0.4) + ' ' + l + ' M' + px + ' ' + py + ' l' + (l * 0.4) + ' ' + l + '" stroke="#5E9C4E" stroke-width="4" stroke-linecap="round"/>';
      }
    });
    return s;
  }

  function ptero(x, y, sc, cls) {
    return '<g class="ptero ' + cls + '" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<g class="ptero-fly"><g class="ptero-wings">' +
      '<path d="M0 0 Q-22 -18 -46 -6 Q-26 -6 -8 6 Z"/><path d="M0 0 Q22 -18 46 -6 Q26 -6 8 6 Z"/>' +
      '</g><path d="M-4 -4 L18 -10 L6 2 Z M-2 -4 L-14 -12 L-6 -2 Z"/><ellipse cx="0" cy="2" rx="6" ry="9"/></g></g>';
  }

  // Shining sun with a soft glow and slowly turning rays.
  function sun(x, y) {
    var rays = '';
    for (var i = 0; i < 12; i++) {
      var len = i % 2 ? 46 : 70;
      rays += '<path d="M-9 -' + 100 + ' L0 -' + (100 + len) + ' L9 -' + 100 + ' Z" transform="rotate(' + i * 30 + ')"/>';
    }
    return '<g transform="translate(' + x + ' ' + y + ')">' +
      '<circle r="190" fill="url(#sunglow)"/>' +
      '<g class="sun-rays" fill="#FFD43B">' + rays + '</g>' +
      '<circle r="82" fill="#FFD43B" stroke="#FFB300" stroke-width="8"/>' +
      '<circle r="62" fill="#FFE57A"/>' +
      '</g>';
  }

  // Dark blue cloud made of overlapping circles, drifting slowly.
  function cloud(x, y, sc, cls) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')"><g class="cloud ' + cls + '">' +
      '<ellipse cx="0" cy="20" rx="110" ry="32"/><circle cx="-50" cy="5" r="38"/><circle cx="5" cy="-15" r="52"/><circle cx="60" cy="8" r="36"/>' +
      '</g></g>';
  }

  function sky() {
    return '' +
'<svg class="bg-sky" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
  '<defs>' +
    '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E9BE0"/><stop offset=".5" stop-color="#8FCBF2"/><stop offset=".72" stop-color="#D6EEF9"/></linearGradient>' +
    '<radialGradient id="sunglow"><stop offset="0" stop-color="#FFF6B0" stop-opacity=".95"/><stop offset=".5" stop-color="#FFE45C" stop-opacity=".45"/><stop offset="1" stop-color="#FFE45C" stop-opacity="0"/></radialGradient>' +
  '</defs>' +
  '<rect width="1600" height="1000" fill="url(#sky)"/>' +
  sun(640, 210) +
  '<g fill="#2F4F86">' + cloud(330, 150, 1, 'c1') + cloud(800, 95, 0.75, 'c2') + cloud(1260, 190, 1.1, 'c3') + '</g>' +
  '<path d="M0 700 L180 560 L330 650 L520 520 L700 640 L880 560 L1050 660 L1250 540 L1420 640 L1600 580 V1000 H0Z" fill="#EBCFA6"/>' +
  '<g class="smoke" fill="#D9CFC4">' +
    '<circle cx="965" cy="400" r="26"/><circle cx="985" cy="400" r="20"/><circle cx="955" cy="400" r="18"/>' +
  '</g>' +
  '<path d="M780 740 L935 440 L1000 440 L1170 740 Z" fill="#B57B5B"/>' +
  '<path d="M935 440 Q968 456 1000 440 L1010 462 Q968 476 926 460 Z" fill="#FF7A45"/>' +
  '<path d="M955 466 Q948 520 930 560 Q960 520 975 470 Z" fill="#FF9F43" opacity=".9"/>' +
  '<path d="M0 800 Q300 720 600 790 T1200 780 T1600 770 V1000 H0Z" fill="#CFE3A3"/>' +
  '<path d="M0 880 Q400 840 800 870 T1600 860 V1000 H0Z" fill="#A9D47F"/>' +
  '<g fill="#8A6A86" opacity=".75">' +
    ptero(700, 260, 0.9, 'p1') + ptero(880, 190, 0.6, 'p2') + ptero(1010, 300, 0.45, 'p3') +
  '</g>' +
'</svg>';
  }

  // Left: two tree ferns with small horsetails below them.
  function plantsLeft() {
    return '<svg class="bg-plants left" viewBox="0 0 300 500" preserveAspectRatio="xMinYMax meet" aria-hidden="true">' +
      fern(105, 360) + fern(215, 250) + horsetail(45, 150, 0.7) + horsetail(165, 120, 0.6) + horsetail(260, 95, 0.5) + '</svg>';
  }

  // Right: only horsetails.
  function plantsRight() {
    return '<svg class="bg-plants right" viewBox="0 0 300 500" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">' +
      horsetail(260, 420, 1.1) + horsetail(195, 330, 1) + horsetail(140, 250, 0.85) + horsetail(95, 170, 0.7) + '</svg>';
  }

  function mountBackground(el) { el.innerHTML = sky() + plantsLeft() + plantsRight(); }

  return { dinoSVG: dinoSVG, mountBackground: mountBackground };
})();
