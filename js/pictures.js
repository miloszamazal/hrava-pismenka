// Pictures for the game "Co začíná na…": own SVG in the style of the dinosaur
// (flat colours, thick outline in a dark tone of the same colour, viewBox 200 × 200).
var Pictures = (function () {
  function eye(x, y, r, out) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + out + '" stroke-width="' + r * 0.27 + '"/>' +
      '<circle cx="' + (x + r * 0.15) + '" cy="' + (y + r * 0.08) + '" r="' + r * 0.56 + '" fill="#1E2A4A"/>' +
      '<circle cx="' + (x + r * 0.4) + '" cy="' + (y - r * 0.24) + '" r="' + r * 0.2 + '" fill="#fff"/>';
  }
  function cheek(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="9" ry="6" fill="#FF8D97" opacity=".75"/>'; }
  function g(out, body) { return '<g stroke="' + out + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">' + body + '</g>'; }

  function ball() {
    var px = 80, py = 66, cx = 100, cy = 102, R = 74, s = '', n = 6;
    var col = ['#F25C4A', '#FFFFFF', '#FFC91F', '#FFFFFF', '#3B8FE0', '#FFFFFF'];
    function end(i) { var a = (i * 360 / n - 20) * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; }
    function ctrl(e) { var mx = (px + e[0]) / 2, my = (py + e[1]) / 2, dx = e[0] - px, dy = e[1] - py; return (mx + dy * 0.2) + ' ' + (my - dx * 0.2); }
    for (var i = 0; i < n; i++) {
      var a = end(i), b = end(i + 1);
      s += '<path fill="' + col[i] + '" d="M' + px + ' ' + py + ' Q' + ctrl(a) + ' ' + a[0] + ' ' + a[1] + ' A' + R + ' ' + R + ' 0 0 1 ' + b[0] + ' ' + b[1] + ' Q' + ctrl(b) + ' ' + px + ' ' + py + ' Z"/>';
    }
    return g('#2C4A7C', s + '<circle cx="' + px + '" cy="' + py + '" r="10" fill="#fff"/>') +
      '<path d="M42 92 Q46 62 66 48" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".55"/>';
  }

  function sun() {
    var r = '';
    for (var i = 0; i < 12; i++) r += '<path d="M-11 -58 L0 -' + (i % 2 ? 80 : 94) + ' L11 -58 Z" transform="rotate(' + i * 30 + ')"/>';
    return '<g transform="translate(100 100)"><g fill="#FFB300" stroke="#D98400" stroke-width="4" stroke-linejoin="round">' + r + '</g>' +
      '<circle r="56" fill="#FFD43B" stroke="#D98400" stroke-width="6"/><circle r="43" fill="#FFE57A"/>' +
      eye(-18, -10, 11, '#A86400') + eye(18, -10, 11, '#A86400') + cheek(-32, 9) + cheek(32, 9) +
      '<path d="M-18 13 Q0 34 18 13 Z" fill="#7A1F2B" stroke="#A86400" stroke-width="4" stroke-linejoin="round"/></g>';
  }

  // Tube drawn twice: a wide outline pass, then the fill (so joints have no inner lines).
  function tube(d, w, out, fill) {
    return '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '" stroke="' + out + '" stroke-width="' + (w + 12) + '"/>' +
      '<path d="' + d + '" stroke="' + fill + '" stroke-width="' + w + '"/></g>';
  }
  // The same drawing plus its mirror image (axis x = 100).
  function both(body) { return body + '<g transform="matrix(-1 0 0 1 200 0)">' + body + '</g>'; }
  function whiskers(out) { return both('<path d="M58 124 L20 116 M58 134 L20 138" stroke="' + out + '" stroke-width="4" stroke-linecap="round"/>'); }

  function scissors() {
    function half(sign) {
      return '<g transform="rotate(' + sign * 24 + ' 100 104)">' +
        g('#55617A', '<path fill="#D3DCE8" d="M' + (100 - sign * 9) + ' 118 L' + (100 - sign * 7) + ' 14 Q' + (100 + sign * 12) + ' 40 ' + (100 + sign * 11) + ' 118 Z"/>') +
        '<ellipse cx="100" cy="162" rx="16" ry="21" fill="none" stroke="#8E2A1E" stroke-width="22"/><path d="M100 118 V140" stroke="#8E2A1E" stroke-width="24" stroke-linecap="round"/>' +
        '<ellipse cx="100" cy="162" rx="16" ry="21" fill="none" stroke="#F25C4A" stroke-width="11"/><path d="M100 118 V140" stroke="#F25C4A" stroke-width="12" stroke-linecap="round"/></g>';
    }
    return half(1) + half(-1) + '<circle cx="100" cy="106" r="7" fill="#FFC91F" stroke="#55617A" stroke-width="4"/>';
  }

  function xylophone() {
    var col = ['#F25C4A', '#FF9F43', '#FFC91F', '#6CC36B', '#5BB2EE', '#3B6FD0', '#9B6BD6'], bars = '', pins = '';
    for (var i = 0; i < 7; i++) {
      var x = 12 + i * 25.5, h = 150 - i * 14, y = 92 - h / 2;
      bars += '<rect x="' + x + '" y="' + y + '" width="22" height="' + h + '" rx="7" fill="' + col[i] + '" stroke-width="5"/>';
      pins += '<circle cx="' + (x + 11) + '" cy="' + (y + 15) + '" r="3.5"/><circle cx="' + (x + 11) + '" cy="' + (y + h - 15) + '" r="3.5"/>';
    }
    return g('#7A4A1E', '<path fill="#D9954F" d="M6 38 L194 62 V78 L6 58 Z M6 126 L194 106 V122 L6 146 Z"/>') +
      g('#1E2A4A', bars) + '<g fill="#fff">' + pins + '</g>' +
      tube('M168 188 L104 112', 5, '#7A4A1E', '#E8AD6C') + g('#8E2A1E', '<circle cx="100" cy="107" r="13" fill="#F25C4A"/>');
  }

  var ART = {
    auto: g('#8E2A1E',
      '<path fill="#F25C4A" d="M16 128 Q16 104 44 99 L62 66 Q67 56 80 56 H124 Q136 56 143 65 L166 98 Q186 102 186 122 V138 Q186 148 175 148 H27 Q16 148 16 138 Z"/>' +
      '<path fill="#BFE6FA" d="M66 98 L80 72 H98 V98 Z M110 98 V72 H124 Q129 72 132 76 L147 98 Z"/>' +
      '<path fill="none" stroke-width="4" d="M104 104 V140 M114 114 H124"/>' +
      '<ellipse cx="176" cy="118" rx="7" ry="9" fill="#FFE57A" stroke-width="4"/>') +
      '<path d="M30 118 Q34 110 46 108" stroke="#FF9C8F" stroke-width="6" stroke-linecap="round" fill="none"/>' +
      g('#1E2A4A', '<circle cx="56" cy="148" r="21" fill="#46506E"/><circle cx="146" cy="148" r="21" fill="#46506E"/>' +
      '<circle cx="56" cy="148" r="8" fill="#E8EDF5" stroke-width="4"/><circle cx="146" cy="148" r="8" fill="#E8EDF5" stroke-width="4"/>'),

    okno: g('#7A4A1E',
      '<rect x="32" y="20" width="136" height="146" rx="10" fill="#D9954F"/>' +
      '<rect x="48" y="36" width="104" height="114" rx="4" fill="#A9DBF7"/>') +
      '<path d="M52 146 V128 Q76 112 100 126 T148 122 V146 Z" fill="#8FCB6B"/>' +
      '<g fill="#fff"><circle cx="116" cy="70" r="9"/><circle cx="129" cy="64" r="12"/><circle cx="140" cy="71" r="8"/><rect x="114" y="68" width="27" height="11" rx="5"/></g>' +
      '<circle cx="70" cy="60" r="11" fill="#FFD43B"/>' +
      g('#7A4A1E', '<path fill="#D9954F" d="M94 36 H106 V88 H152 V100 H106 V150 H94 V100 H48 V88 H94 Z"/>' +
      '<rect x="20" y="160" width="160" height="20" rx="8" fill="#E8AD6C"/><circle cx="113" cy="116" r="4" fill="#FFC91F" stroke-width="3"/>'),

    elf: g('#8A4B22',
      '<path fill="#FFD0A3" d="M62 100 L10 76 Q18 122 64 132 Z M138 100 L190 76 Q182 122 136 132 Z"/>') +
      '<path fill="#F2A57E" d="M54 107 L27 93 Q34 114 56 121 Z M146 107 L173 93 Q166 114 144 121 Z"/>' +
      g('#1F6B3A', '<path fill="#4DB867" d="M52 192 Q54 160 82 154 H118 Q146 160 148 192 Z"/>') +
      g('#8A4B22', '<ellipse cx="100" cy="118" rx="46" ry="43" fill="#FFD0A3"/>') +
      '<path d="M56 112 Q56 92 70 88 H130 Q144 92 144 112 Q132 106 126 94 Q104 108 78 98 Q70 110 56 112 Z" fill="#F2A33A"/>' +
      g('#1F6B3A', '<path fill="#4DB867" d="M50 88 Q62 24 138 14 Q124 34 150 88 Q100 72 50 88 Z"/>' +
      '<path fill="#D4EE9A" d="M46 98 Q42 84 54 80 Q100 62 146 80 Q158 84 154 98 Q100 78 46 98 Z"/>') +
      '<circle cx="141" cy="16" r="10" fill="#FFC91F" stroke="#C98A00" stroke-width="5"/>' +
      eye(82, 118, 11, '#8A4B22') + eye(118, 118, 11, '#8A4B22') + cheek(68, 136) + cheek(132, 136) +
      '<path d="M96 130 Q100 134 104 130" stroke="#8A4B22" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '<path d="M86 141 Q100 156 114 141 Z" fill="#7A1F2B" stroke="#8A4B22" stroke-width="3.5" stroke-linejoin="round"/>',

    mic: ball(),

    lod: g('#7A4A1E', '<path fill="#D9954F" d="M96 14 H104 V136 H96 Z"/>') +
      g('#8E2A1E', '<path fill="#F25C4A" d="M104 14 L136 24 L104 36 Z"/>') +
      g('#5A6C8C', '<path fill="#fff" d="M112 44 Q168 76 170 122 H112 Z"/><path fill="#FFE57A" d="M88 34 Q46 78 34 122 H88 Z"/>') +
      g('#7A4A1E', '<path fill="#C27A3A" d="M18 130 H182 Q176 176 144 176 H58 Q28 176 18 130 Z"/>') +
      '<path d="M32 146 H168" stroke="#F0BC82" stroke-width="7" stroke-linecap="round"/>' +
      g('#1F5F9E', '<path fill="#5BB2EE" d="M8 172 Q24 156 40 170 T72 170 T104 170 T136 170 T168 170 Q182 160 192 172 V188 Q192 194 186 194 H14 Q8 194 8 188 Z"/>'),

    slunce: sun(),

    iglu: g('#3F739C',
      '<path fill="#E3F2FC" d="M14 160 Q14 46 100 46 Q186 46 186 160 Z"/>' +
      '<path fill="none" stroke="#8FBEDD" stroke-width="5" d="M42 88 Q100 72 158 88 M24 124 H62 M138 124 H176 M100 52 V76 M72 82 V104 M128 82 V104 M44 128 V156 M156 128 V156"/>' +
      '<path fill="#C5E3F6" d="M60 164 V126 Q60 90 100 90 Q140 90 140 126 V164 Z"/>' +
      '<path fill="#2F4F86" d="M76 164 V128 Q76 106 100 106 Q124 106 124 128 V164 Z"/>' +
      '<path fill="#fff" d="M8 172 Q8 158 24 160 H176 Q192 158 192 172 Q192 182 180 182 H20 Q8 182 8 172 Z"/>'),

    ucho: g('#8A4B22',
      '<path fill="#FFD0A3" d="M58 116 Q34 76 56 42 Q78 10 116 16 Q160 26 160 78 Q158 108 138 126 Q126 138 122 158 Q114 188 86 184 Q60 178 64 146 Q64 128 58 116 Z"/>' +
      '<path fill="#F2A57E" stroke="none" d="M80 92 Q70 58 98 46 Q130 40 134 76 Q132 98 114 110 Q100 120 100 138 Q98 156 86 150 Q82 142 88 126 Q96 110 88 104 Z"/>' +
      '<path fill="none" d="M72 84 Q66 50 98 40 Q136 36 138 76 Q136 100 118 112 M88 104 Q100 112 94 124 Q84 140 90 150 M88 104 Q96 82 116 78"/>'),

    pes: both(g('#5E3A1C', '<path fill="#8C5A33" d="M64 42 Q16 34 14 98 Q16 138 40 134 Q62 124 66 80 Z"/>')) +
      g('#8E2A1E', '<path fill="#F25C4A" d="M64 156 Q100 176 136 156 V172 Q100 194 64 172 Z"/>') +
      g('#5E3A1C', '<path fill="#E0A768" d="M46 92 Q46 28 100 28 Q154 28 154 92 Q154 164 100 166 Q46 164 46 92 Z"/>') +
      '<path d="M112 40 Q146 44 146 88 Q136 106 118 98 Q104 84 106 60 Q106 42 112 40 Z" fill="#8C5A33"/>' +
      '<path d="M100 98 Q128 98 134 126 Q134 156 100 158 Q66 156 66 126 Q72 98 100 98 Z" fill="#FFF1DC"/>' +
      eye(78, 82, 12, '#5E3A1C') + eye(122, 82, 12, '#5E3A1C') +
      '<path d="M90 134 H110 V146 Q110 158 100 158 Q90 158 90 146 Z" fill="#FF6F7D" stroke="#5E3A1C" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M100 118 V130 M78 126 Q88 138 100 130 Q112 138 122 126" stroke="#5E3A1C" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<ellipse cx="100" cy="112" rx="13" ry="9" fill="#2B2430"/><ellipse cx="96" cy="109" rx="4" ry="2.4" fill="#fff" opacity=".7"/>' +
      '<circle cx="100" cy="184" r="8" fill="#FFC91F" stroke="#C98A00" stroke-width="4"/>',

    tygr: both(g('#8A3F12', '<circle cx="46" cy="50" r="22" fill="#FF9F43"/>') + '<circle cx="46" cy="52" r="10" fill="#FFD9C2"/>') +
      g('#8A3F12', '<ellipse cx="100" cy="108" rx="76" ry="70" fill="#FF9F43"/>') +
      '<g fill="#3A2320"><path d="M92 40 H108 L100 78 Z M70 44 L82 41 L84 66 Z M130 44 L118 41 L116 66 Z"/>' +
      both('<path d="M27 92 L54 100 L25 107 Z M27 120 L50 122 L32 137 Z M38 146 L58 140 L50 159 Z"/>') + '</g>' +
      '<path d="M100 104 Q136 104 138 134 Q136 168 100 170 Q64 168 62 134 Q64 104 100 104 Z" fill="#FFF6E8"/>' +
      whiskers('#8A3F12') + eye(74, 92, 12, '#8A3F12') + eye(126, 92, 12, '#8A3F12') +
      '<path d="M88 114 H112 Q110 126 100 128 Q90 126 88 114 Z" fill="#FF7F92" stroke="#8A3F12" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M100 128 V138 M78 138 Q88 152 100 140 Q112 152 122 138" stroke="#8A3F12" stroke-width="5" stroke-linecap="round" fill="none"/>',

    jablko: g('#8E2A1E', '<path fill="#F25C4A" d="M100 66 Q70 42 42 62 Q12 90 32 140 Q52 186 82 184 Q94 183 100 178 Q106 183 118 184 Q148 186 168 140 Q188 90 158 62 Q130 42 100 66 Z"/>') +
      '<path d="M40 112 Q36 86 56 74" stroke="#FFB3A8" stroke-width="11" stroke-linecap="round" fill="none"/>' +
      tube('M100 68 Q98 40 106 22', 5, '#5E3A1C', '#8C5A33') +
      g('#24522D', '<path fill="#6CC36B" d="M108 48 Q118 16 164 20 Q156 56 108 48 Z"/><path fill="none" stroke-width="4" d="M112 46 Q130 40 146 30"/>'),

    vlak: '<g fill="#fff" stroke="#8FA3BF" stroke-width="5"><circle cx="150" cy="26" r="13"/><circle cx="174" cy="20" r="10"/></g>' +
      g('#17457D', '<rect x="22" y="50" width="62" height="86" rx="6" fill="#3B8FE0"/><rect x="36" y="64" width="34" height="30" rx="5" fill="#FFF3B8"/>') +
      g('#8E2A1E', '<path fill="#F25C4A" d="M84 84 H152 Q172 84 172 110 V136 H84 Z"/><rect x="12" y="38" width="82" height="16" rx="8" fill="#F25C4A"/>') +
      g('#1E2A4A', '<path fill="#46506E" d="M130 84 V60 H122 V46 H162 V60 H154 V84 Z"/><path fill="#46506E" d="M172 134 H182 L194 162 H168 Z"/><rect x="16" y="130" width="160" height="14" rx="6" fill="#46506E"/>') +
      g('#C98A00', '<path fill="#FFC91F" d="M96 84 Q96 68 108 68 Q120 68 120 84 Z"/><circle cx="170" cy="100" r="8" fill="#FFE57A"/>') +
      g('#1E2A4A', '<path fill="none" d="M6 184 H194"/><circle cx="50" cy="158" r="22" fill="#FFC91F"/><circle cx="102" cy="162" r="18" fill="#FFC91F"/><circle cx="144" cy="162" r="18" fill="#FFC91F"/>' +
      '<circle cx="50" cy="158" r="6" fill="#1E2A4A" stroke="none"/><circle cx="102" cy="162" r="5" fill="#1E2A4A" stroke="none"/><circle cx="144" cy="162" r="5" fill="#1E2A4A" stroke="none"/>'),

    nuzky: scissors(),

    dum: g('#8A5A20', '<path fill="#D98A5B" d="M136 34 H158 V80 H136 Z"/><rect x="36" y="86" width="128" height="96" rx="4" fill="#FFE3A8"/>') +
      g('#8E2A1E', '<path fill="#F25C4A" d="M100 18 L188 92 Q190 100 182 100 H18 Q10 100 12 92 Z"/>') +
      g('#7A4A1E', '<path fill="#C27A3A" d="M84 182 V136 Q84 120 100 120 Q116 120 116 136 V182 Z"/>') + '<circle cx="107" cy="154" r="4" fill="#FFC91F"/>' +
      g('#7A4A1E', '<rect x="48" y="116" width="26" height="28" rx="3" fill="#A9DBF7" stroke-width="5"/><rect x="126" y="116" width="26" height="28" rx="3" fill="#A9DBF7" stroke-width="5"/><path fill="none" stroke-width="4" d="M61 116 V144 M48 130 H74 M139 116 V144 M126 130 H152"/>' +
      '<circle cx="100" cy="70" r="13" fill="#A9DBF7" stroke="#8E2A1E" stroke-width="5"/>'),

    kocka: both(g('#4A5470', '<path fill="#A7B4CC" d="M34 100 L36 22 Q38 16 44 20 L92 56 Z"/>') + '<path d="M46 74 L47 40 L70 58 Z" fill="#FFB0B8"/>') +
      g('#4A5470', '<ellipse cx="100" cy="112" rx="72" ry="64" fill="#A7B4CC"/>') +
      '<path d="M88 50 H112 L100 78 Z M68 55 L78 51 L82 70 Z M132 55 L122 51 L118 70 Z" fill="#7C89A6"/>' +
      '<path d="M100 112 Q130 112 132 138 Q130 168 100 170 Q70 168 68 138 Q70 112 100 112 Z" fill="#fff"/>' +
      whiskers('#4A5470') + eye(72, 100, 14, '#4A5470') + eye(128, 100, 14, '#4A5470') +
      '<path d="M91 120 H109 Q107 130 100 131 Q93 130 91 120 Z" fill="#FF7F92" stroke="#4A5470" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M100 131 V140 M80 140 Q90 153 100 142 Q110 153 120 140" stroke="#4A5470" stroke-width="5" stroke-linecap="round" fill="none"/>',

    ryba: g('#17657A', '<path fill="#FFC91F" d="M56 102 L14 58 Q28 102 14 148 Z M84 66 Q100 26 142 40 L136 66 Z M96 144 Q104 172 130 166 L126 144 Z"/>' +
      '<path fill="#45BCCF" d="M44 102 Q78 48 128 54 Q174 62 190 104 Q172 146 126 152 Q78 156 44 102 Z"/>') +
      '<path d="M70 120 Q104 152 150 136 Q172 126 182 108 Q150 122 120 120 Q92 120 70 120 Z" fill="#B5ECEF"/>' +
      '<path d="M124 66 Q106 100 124 138 M100 84 Q90 92 98 102 M80 90 Q72 98 80 106 M100 108 Q92 114 98 122" stroke="#17657A" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      eye(152, 90, 12, '#17657A') + '<path d="M186 110 Q174 118 166 112" stroke="#17657A" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<g fill="#DFF5FF" stroke="#5BB2EE" stroke-width="4"><circle cx="180" cy="50" r="8"/><circle cx="168" cy="28" r="5"/></g>',

    zebra: both(g('#23283A', '<path fill="#fff" d="M64 56 Q34 44 36 16 Q66 14 80 42 Z"/>')) +
      g('#23283A', '<path fill="#46506E" d="M78 48 Q74 10 100 8 Q126 10 122 48 Z"/>' +
      '<path fill="#fff" d="M54 76 Q54 34 100 34 Q146 34 146 76 Q146 104 134 134 H66 Q54 104 54 76 Z"/>') +
      '<g fill="#23283A"><path d="M90 36 H110 L100 74 Z"/>' + both('<path d="M66 45 L82 38 L88 62 Z M56 96 L82 106 L60 114 Z M62 120 L86 124 L66 134 Z"/>') + '</g>' +
      g('#23283A', '<path fill="#8D95AA" d="M58 150 Q58 126 100 126 Q142 126 142 150 Q142 190 100 190 Q58 190 58 150 Z"/>') +
      eye(74, 82, 12, '#23283A') + eye(126, 82, 12, '#23283A') +
      '<g fill="#23283A"><ellipse cx="82" cy="148" rx="7" ry="5"/><ellipse cx="118" cy="148" rx="7" ry="5"/></g>' +
      '<path d="M80 166 Q100 180 120 166" stroke="#23283A" stroke-width="5" stroke-linecap="round" fill="none"/>',

    had: '<path d="M172 60 H188 M188 60 L197 52 M188 60 L197 68" stroke="#E0364A" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      tube('M22 150 Q30 172 60 172 H142 Q172 172 172 146 Q172 120 142 120 H70 Q40 120 40 92 Q40 62 72 62 H124', 24, '#5C7A17', '#BEDD52') +
      '<path d="M52 172 H146 Q172 170 172 146 Q172 120 142 120 H70 Q40 120 40 92 Q40 64 66 62" stroke="#F2A33A" stroke-width="10" stroke-dasharray="1 24" stroke-linecap="round" fill="none"/>' +
      g('#5C7A17', '<path fill="#BEDD52" d="M100 58 Q104 28 142 30 Q178 36 178 58 Q176 82 140 84 Q104 84 100 58 Z"/>') +
      '<path d="M112 72 V52" stroke="#BEDD52" stroke-width="16"/>' +
      eye(142, 50, 12, '#5C7A17') + '<path d="M176 64 Q160 74 146 68" stroke="#5C7A17" stroke-width="5" stroke-linecap="round" fill="none"/>' + cheek(134, 70),

    banan: g('#9A6A00', '<path fill="#FFD43B" d="M40 38 Q28 118 92 158 Q140 186 184 154 Q190 144 180 140 Q106 134 76 34 Z"/>') +
      '<path d="M58 44 Q66 118 118 146 Q144 158 170 150" stroke="#E0A800" stroke-width="6" stroke-linecap="round" fill="none"/>' +
      '<path d="M50 60 Q48 104 76 132" stroke="#FFF0A0" stroke-width="8" stroke-linecap="round" fill="none"/>' +
      g('#5E3A1C', '<path fill="#8C5A33" d="M40 42 L36 16 H60 L77 38 Q58 46 40 42 Z"/><path fill="#8C5A33" d="M176 140 Q192 138 188 150 Q184 158 176 158 Q170 150 176 140 Z"/>'),

    citron: g('#24522D', '<path fill="#6CC36B" d="M98 48 Q108 10 158 14 Q150 54 98 48 Z"/>') +
      g('#A87B00', '<path fill="#FFE04A" d="M10 100 Q26 96 34 80 Q56 42 100 42 Q144 44 160 80 Q168 96 182 100 Q188 108 180 114 Q168 120 160 132 Q138 164 98 164 Q56 162 36 126 Q28 114 14 110 Q6 106 10 100 Z"/>') +
      '<path d="M50 96 Q58 68 84 60" stroke="#FFF6B8" stroke-width="10" stroke-linecap="round" fill="none"/>' +
      g('#A87B00', '<circle cx="138" cy="140" r="46" fill="#FFD21F"/>') + '<circle cx="138" cy="140" r="36" fill="#FFFBE0"/>' +
      '<g transform="translate(138 140)" fill="#FFE04A">' + [0, 60, 120, 180, 240, 300].map(function (a) { return '<path d="M0 -9 L-10 -25 Q0 -33 10 -25 Z" stroke="#FFE04A" stroke-width="3" stroke-linejoin="round" transform="rotate(' + a + ')"/>'; }).join('') + '</g>',

    fen: '<g transform="translate(12 0)">' + g('#8A2458', '<path fill="#C13C7C" d="M106 104 L98 174 Q98 188 112 188 H128 Q140 188 142 176 L148 100 Z"/>' +
      '<path fill="#F27BB0" d="M58 46 L116 32 Q170 30 170 74 Q170 118 116 114 L58 102 Z"/><rect x="38" y="38" width="22" height="72" rx="7" fill="#46506E"/>' +
      '<circle cx="128" cy="74" r="20" fill="#FFD3E6"/><path fill="none" stroke-width="5" d="M118 68 H138 M118 80 H138"/><rect x="113" y="130" width="14" height="22" rx="6" fill="#FFC91F" stroke-width="4"/>') +
      '<path d="M24 54 Q17 46 10 54 T-4 54 M24 74 Q17 66 10 74 T-4 74 M24 94 Q17 86 10 94 T-4 94" stroke="#5BB2EE" stroke-width="6" stroke-linecap="round" fill="none"/></g>',

    chobotnice: both(tube('M62 116 Q60 146 34 144 Q14 140 20 118', 17, '#5B2E8C', '#A877DE') + tube('M74 124 Q72 172 44 176 Q26 176 26 164', 17, '#5B2E8C', '#A877DE') + tube('M90 126 Q92 170 78 184', 17, '#5B2E8C', '#A877DE')) +
      g('#5B2E8C', '<path fill="#A877DE" d="M46 82 Q46 16 100 16 Q154 16 154 82 Q154 116 142 134 Q100 146 58 134 Q46 116 46 82 Z"/>') +
      '<g fill="#C9A6F0"><circle cx="72" cy="46" r="8"/><circle cx="90" cy="34" r="5"/><circle cx="126" cy="42" r="6"/></g>' +
      eye(80, 84, 14, '#5B2E8C') + eye(120, 84, 14, '#5B2E8C') + cheek(62, 106) + cheek(138, 106) +
      '<path d="M84 108 Q100 126 116 108 Z" fill="#7A1F2B" stroke="#5B2E8C" stroke-width="4" stroke-linejoin="round"/>',

    xylofon: xylophone(),

    gorila: g('#23283A',
      '<path fill="#5B6379" d="M10 194 Q4 128 58 116 H142 Q196 128 190 194 Z"/>' +
      '<path fill="#8D95AA" d="M58 194 Q60 152 100 150 Q140 152 142 194 Z"/>' +
      '<circle cx="42" cy="78" r="14" fill="#A9B0C2"/><circle cx="158" cy="78" r="14" fill="#A9B0C2"/>' +
      '<path fill="#5B6379" d="M44 84 Q40 40 72 24 Q100 0 128 24 Q160 40 156 84 Q160 144 100 146 Q40 144 44 84 Z"/>') +
      '<path fill="#B9BFCE" d="M100 66 Q92 52 74 54 Q54 58 58 82 Q60 92 64 96 Q54 132 100 136 Q146 132 136 96 Q140 92 142 82 Q146 58 126 54 Q108 52 100 66 Z"/>' +
      eye(80, 76, 12, '#23283A') + eye(120, 76, 12, '#23283A') +
      '<path d="M62 60 Q80 50 96 62 M138 60 Q120 50 104 62" stroke="#23283A" stroke-width="7" stroke-linecap="round" fill="none"/>' +
      '<g fill="#23283A"><ellipse cx="91" cy="101" rx="6" ry="4.5"/><ellipse cx="109" cy="101" rx="6" ry="4.5"/></g>' +
      '<path d="M78 114 Q100 132 122 114" stroke="#23283A" stroke-width="5" stroke-linecap="round" fill="none"/>'
  };

  function svg(name) { return '<svg class="pic" viewBox="0 0 200 200" aria-hidden="true">' + ART[name] + '</svg>'; }
  return { svg: svg, has: function (name) { return !!ART[name]; } };
})();
