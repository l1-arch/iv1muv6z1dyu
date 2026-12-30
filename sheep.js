
/* =========================================================
   原创卡通小羊角色库 v6
   九只原创形象：绒绒 / 雪团 / 桃酥 / 金宝 / 云朵 / 年糕 / 灯灯 / 墨卷 / 铃铛
   每支签随机抽「角色 × 姿态 × 手持物 × 表情 × 祝福主题 × 文案」
   ========================================================= */
const SHEEP = (function () {
  function f(n) { return Math.round(n * 10) / 10; }
  function pick(rand, arr) { return arr[(rand() * arr.length) | 0]; }

  var WOOLS = {
    milk:   { body: '#FFFDF8', face: '#FFFEFB', shade: '#E6DCCB', swirl: '#CDC2AC' },
    snow:   { body: '#FFFFFF', face: '#FFFDFB', shade: '#DFDCD6', swirl: '#C6C3BC' },
    pink:   { body: '#FFF1EE', face: '#FFF9F7', shade: '#F0D8D0', swirl: '#DCBFB5' },
    cream:  { body: '#FFF8E9', face: '#FFFDF7', shade: '#EBD9B2', swirl: '#D6BF92' },
    butter: { body: '#FFF4CD', face: '#FFFAE8', shade: '#EDD79A', swirl: '#D8BE78' },
    apricot:{ body: '#FFEBD0', face: '#FFF6E6', shade: '#EBD2A4', swirl: '#D4B37C' },
    mist:   { body: '#EFF3F8', face: '#F7FAFD', shade: '#D8E0EA', swirl: '#BFC9D6' },
    ash:    { body: '#EDE7E0', face: '#F6F2EC', shade: '#D8CFC4', swirl: '#BFB4A6' }
  };

  /* ---------- 造型零件 ---------- */
  function bib(main, trim) {
    return '<path d="M -78,-30 Q 0,-54 78,-30 L 70,58 Q 0,76 -70,58 Z" fill="' + main + '"/>' +
      '<path d="M -78,-30 Q 0,-54 78,-30 L 76,-16 Q 0,-40 -76,-16 Z" fill="' + trim + '"/>';
  }
  function scarfArt(main, trim, tailLeft) {
    return '<g transform="translate(0,-74)">' +
      '<path d="M -50,-18 q 50,28 100,0 l 4,22 q -54,30 -108,0 Z" fill="' + main + '"/>' +
      '<path d="M 30,14 q 26,14 18,52 q -16,14 -30,4 q 10,-26 -4,-44 Z" fill="' + main + '"/>' +
      '<path d="M -46,-10 q 46,24 92,0" fill="none" stroke="' + trim + '" stroke-width="4" opacity="0.55"/></g>';
  }
  function cape(main, trim) {
    return '<path d="M -86,-56 Q 0,-86 86,-56 L 108,96 Q 0,120 -108,96 Z" fill="' + main + '"/>' +
      '<path d="M -86,-56 Q 0,-86 86,-56 L 88,-40 Q 0,-68 -88,-40 Z" fill="' + trim + '"/>' +
      '<g fill="' + trim + '" opacity="0.5">' +
      '<path d="M -70,10 q 22,-16 44,-4 q 18,10 10,26 q -7,13 -19,4 q -9,-7 0,-13" fill="none" stroke="' + trim + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M 18,44 q 22,-16 44,-4 q 18,10 10,26 q -7,13 -19,4 q -9,-7 0,-13" fill="none" stroke="' + trim + '" stroke-width="4" stroke-linecap="round"/></g>';
  }
  function tuft() {
    return '<g transform="translate(6,-96)"><path d="M -9,12 C -14,-10 -4,-24 8,-22 C 16,-20 14,-6 8,10 Z" fill="#E0C08C"/>' +
      '<path d="M -9,12 C -14,-10 -4,-24 8,-22" fill="none" stroke="#C6A268" stroke-width="3"/></g>';
  }
  function snowCap() {
    return '<g transform="translate(14,-92)"><path d="M -34,10 C -40,-26 -12,-44 14,-34 C 36,-26 40,2 34,12 Z" fill="#FFFFFF"/>' +
      '<path d="M -34,10 C -40,-26 -12,-44 14,-34" fill="none" stroke="#DCE6F0" stroke-width="3"/>' +
      '<circle cx="10" cy="-36" r="8" fill="#EAF2FA"/></g>';
  }
  function peachPin() {
    return '<g transform="translate(-60,-74) rotate(-18)">' +
      '<path d="M 0,6 L 30,-8" stroke="#7FA85A" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="14" cy="-2" rx="12" ry="6" fill="#8FB35F" transform="rotate(-18,14,-2)"/>' +
      '<g transform="translate(34,-12) scale(0.8)">' +
      '<g><ellipse cx="0" cy="-13" rx="9" ry="12" fill="#FFC0D2" transform="rotate(0)"/>' +
      '<ellipse cx="0" cy="-13" rx="9" ry="12" fill="#FFC0D2" transform="rotate(72)"/>' +
      '<ellipse cx="0" cy="-13" rx="9" ry="12" fill="#FFC0D2" transform="rotate(144)"/>' +
      '<ellipse cx="0" cy="-13" rx="9" ry="12" fill="#FFC0D2" transform="rotate(216)"/>' +
      '<ellipse cx="0" cy="-13" rx="9" ry="12" fill="#FFC0D2" transform="rotate(288)"/>' +
      '<circle r="6" fill="#F5C33F"/></g></g></g>';
  }
  function coinMark() {
    return '<g transform="translate(0,-92)">' +
      '<circle r="26" fill="#F5C33F"/><circle r="19" fill="none" stroke="#C9830F" stroke-width="3" opacity="0.7"/>' +
      '<rect x="-8" y="-8" width="16" height="16" rx="2" fill="#B4161E"/></g>';
  }
  function cloudTuft() {
    return '<g transform="translate(8,-96)">' +
      '<path d="M -40,10 C -46,-16 -24,-30 -8,-22 C 2,-34 26,-30 28,-12 C 44,-12 46,10 34,12 L -32,12 Z" fill="#FFF6E4" stroke="#E8B24C" stroke-width="3"/>' +
      '<path d="M -32,12 L 34,12" stroke="#E8B24C" stroke-width="3"/></g>';
  }
  function cakeBuns() {
    return '<g transform="translate(4,-94)">' +
      '<rect x="-30" y="-4" width="24" height="22" rx="6" fill="#FFF3DC" stroke="#E0C08C" stroke-width="3"/>' +
      '<rect x="-2" y="-16" width="24" height="22" rx="6" fill="#FFF3DC" stroke="#E0C08C" stroke-width="3"/>' +
      '<rect x="26" y="-4" width="24" height="22" rx="6" fill="#FFF3DC" stroke="#E0C08C" stroke-width="3"/></g>';
  }
  function lanternHat() {
    return '<g transform="translate(34,-86) rotate(14)">' +
      '<path d="M 0,-40 L 0,-30" stroke="#C9A24C" stroke-width="4"/>' +
      '<ellipse cx="0" cy="-6" rx="24" ry="28" fill="#E13A2E"/>' +
      '<rect x="-9" y="-38" width="18" height="9" rx="4" fill="url(#GOLDG)"/>' +
      '<rect x="-9" y="18" width="18" height="9" rx="4" fill="url(#GOLDG)"/>' +
      '<path d="M 0,27 L 0,42" stroke="#C9A24C" stroke-width="3"/>' +
      '<path d="M -5,42 L 5,42 L 3,54 L -3,54 Z" fill="#F0B93C"/></g>';
  }
  function inkCurls() {
    return '<g transform="translate(2,-98)">' +
      '<path d="M -12,10 C -18,-14 -4,-28 10,-22 C 22,-16 18,2 6,4 C -4,6 -8,-4 -2,-6" fill="none" stroke="#6F7B8C" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M 18,6 C 22,-10 32,-18 40,-10" fill="none" stroke="#6F7B8C" stroke-width="6" stroke-linecap="round"/></g>';
  }
  function twinTails() {
    return '<g>' +
      '<g transform="translate(-72,-56) rotate(-26)"><circle cx="-16" cy="6" r="21" fill="#FFFDF8"/>' +
      '<circle cx="-6" cy="-4" r="12" fill="#F0E2CC" opacity="0.6"/></g>' +
      '<g transform="translate(72,-56) rotate(26)"><circle cx="16" cy="6" r="21" fill="#FFFDF8"/>' +
      '<circle cx="6" cy="-4" r="12" fill="#F0E2CC" opacity="0.6"/></g></g>';
  }
  function glassesArt() {
    return '<g fill="none" stroke="#8A6A3A" stroke-width="4.5">' +
      '<circle cx="-32" cy="-6" r="21"/><circle cx="32" cy="-6" r="21"/>' +
      '<path d="M -11,-8 q 11,-8 22,0"/><path d="M -53,-10 l -16,-6 M 53,-10 l 16,-6"/></g>';
  }
  function bellCollar() {
    return '<g transform="translate(0,-74)">' +
      '<path d="M -52,-16 q 52,26 104,0 l 0,16 q -52,26 -104,0 Z" fill="#C41E26"/>' +
      '<g transform="translate(0,26)"><circle r="19" fill="url(#BELLG)"/>' +
      '<circle cx="-6" cy="-6" r="5" fill="#FFF3C8" opacity="0.8"/>' +
      '<path d="M -7,8 q 7,8 14,0" fill="none" stroke="#B8750C" stroke-width="3" stroke-linecap="round"/></g></g>';
  }
  function heartCheek() {
    return '<g fill="#FF8FA4" opacity="0.75">' +
      '<path d="M -70,22 c -6,-8 -18,-8 -18,2 c 0,8 12,14 18,20 c 6,-6 18,-12 18,-20 c 0,-10 -12,-10 -18,-2 Z" transform="translate(-4,0)"/>' +
      '<path d="M 70,22 c -6,-8 -18,-8 -18,2 c 0,8 12,14 18,20 c 6,-6 18,-12 18,-20 c 0,-10 -12,-10 -18,-2 Z" transform="translate(4,0)"/></g>';
  }

  /* ---------- 九只原创羊 ---------- */
  var CHARS = {
    rong: { name: '绒绒', wool: 'milk', eyes: ['big', 'sparkle'], mouth: ['smile', 'w'], prop: null,
      body: function () { return bib('#C41E26', '#FFD166'); },
      head: function () { return tuft(); } },
    xuetuan: { name: '雪团', wool: 'snow', eyes: ['happy', 'gentle'], mouth: ['smile'], prop: 'moon',
      body: function () { return scarfArt('#7FB6E8', '#D6ECFF'); },
      head: function () { return snowCap(); } },
    taosu: { name: '桃酥', wool: 'pink', eyes: ['shy', 'big'], mouth: ['w', 'smile'], prop: 'branch',
      body: function () { return bib('#F58AAF', '#FFF2F6'); },
      head: function () { return peachPin(); }, extra: heartCheek },
    jinbao: { name: '金宝', wool: 'cream', eyes: ['big', 'sparkle'], mouth: ['open', 'smile'], prop: 'ingot',
      body: function () { return bib('#E0A233', '#FFF1C8'); },
      head: function () { return coinMark(); } },
    yunduo: { name: '云朵', wool: 'butter', eyes: ['gentle', 'happy'], mouth: ['smile'], prop: 'cloud',
      body: function () { return cape('#FFF0BE', '#E8B24C'); },
      head: function () { return cloudTuft(); } },
    niangao: { name: '年糕', wool: 'apricot', eyes: ['big', 'gentle'], mouth: ['open', 'w'], prop: 'candy',
      body: function () { return bib('#FFF3DC', '#E8B24C'); },
      head: function () { return cakeBuns(); } },
    dengdeng: { name: '灯灯', wool: 'apricot', eyes: ['big', 'sparkle'], mouth: ['smile', 'open'], prop: 'lantern',
      body: function () { return bib('#E8452F', '#FFD166'); },
      head: function () { return lanternHat(); } },
    mojuan: { name: '墨卷', wool: 'mist', eyes: ['gentle', 'big'], mouth: ['smile'], prop: 'scroll',
      body: function () { return scarfArt('#6F7B8C', '#C3CDDA'); },
      head: function () { return inkCurls() + glassesArt(); } },
    lingdang: { name: '铃铛', wool: 'cream', eyes: ['big', 'sparkle'], mouth: ['open', 'smile'], prop: 'bell',
      body: function () { return scarfArt('#F05A47', '#FFC7B8'); },
      head: function () { return twinTails() + bellCollar(); } }
  };
  var CHAR_KEYS = ['rong', 'xuetuan', 'taosu', 'jinbao', 'yunduo', 'niangao', 'dengdeng', 'mojuan', 'lingdang'];

  function palette(t) {
    return {
      face1: '#FFFDF8', face2: '#F3E2C4',
      horn: '#EACBA0', hoof: '#E7B294',
      eye: '#2E1C18', blush: '#FF93A6', ink: '#3A211C',
      accent: t.accent, accent2: t.accent2, deep: t.deep
    };
  }

  function defs(uid) {
    return [
      '<defs>',
      '<linearGradient id="' + uid + 'faceH" x1="-95" y1="-100" x2="75" y2="100" gradientUnits="userSpaceOnUse">',
        '<stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#000000" stop-opacity="0.07"/></linearGradient>',
      '<linearGradient id="' + uid + 'bellG" x1="-26" y1="-24" x2="26" y2="26" gradientUnits="userSpaceOnUse">',
        '<stop offset="0" stop-color="#FFF0B8"/><stop offset="0.5" stop-color="#F5C33F"/><stop offset="1" stop-color="#D8911A"/></linearGradient>',
      '<linearGradient id="' + uid + 'scarfG" x1="-60" y1="-16" x2="60" y2="20" gradientUnits="userSpaceOnUse">',
        '<stop offset="0" stop-color="#F05A47"/><stop offset="1" stop-color="#B4161E"/></linearGradient>',
      '<filter id="' + uid + 'sheepShadow" x="-40%" y="-40%" width="180%" height="180%">',
        '<feDropShadow dx="0" dy="12" stdDeviation="13" flood-color="#5A0713" flood-opacity="0.34"/></filter>',
      '</defs>'
    ].join('');
  }

  function swirl(x, y, s, rot, color, w) {
    return '<g transform="translate(' + f(x) + ',' + f(y) + ') rotate(' + (rot || 0) + ') scale(' + f(s) + ')">' +
      '<path d="M -30,6 C -36,-16 -14,-32 4,-22 C 22,-12 18,12 3,17 C -9,21 -20,12 -15,2 C -11,-6 -2,-7 -1,0" ' +
      'fill="none" stroke="' + color + '" stroke-width="' + (w || 7) + '" stroke-linecap="round"/></g>';
  }

  function body(uid, p, v) {
    var W = v.wool;
    var s = '';
    var N = 20, R = 30;
    for (var i = 0; i < N; i++) {
      var a = (i / N) * Math.PI * 2;
      s += '<circle cx="' + f(Math.cos(a) * 104) + '" cy="' + f(Math.sin(a) * 86) + '" r="' + R + '" fill="' + W.body + '"/>';
    }
    s += '<ellipse cx="0" cy="2" rx="101" ry="82" fill="' + W.body + '"/>';
    s += '<path d="M -101,-8 A 101,82 0 0 0 101,-8 L 101,84 A 101,82 0 0 1 -101,84 Z" fill="' + W.shade + '" opacity="0.22"/>';
    s += swirl(-40, 16, 1.15, -12, W.swirl, 7);
    s += swirl(46, -22, 0.92, 145, W.swirl, 6);
    s += swirl(8, 52, 0.8, 30, W.swirl, 5.5);
    if (v.charBody) s += v.charBody;
    return s;
  }

  function eyes(p, v) {
    var kind = v.eyes;
    if (kind === 'happy') {
      return '<path d="M -50,-2 q 15,-19 32,0" fill="none" stroke="' + p.eye + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M 18,-2 q 15,-19 32,0" fill="none" stroke="' + p.eye + '" stroke-width="7" stroke-linecap="round"/>';
    }
    if (kind === 'gentle') {
      return '<path d="M -48,-2 q 15,-16 32,0" fill="none" stroke="' + p.eye + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M 16,-2 q 15,-16 32,0" fill="none" stroke="' + p.eye + '" stroke-width="7" stroke-linecap="round"/>';
    }
    if (kind === 'shy') {
      return '<path d="M -50,-4 q 15,12 32,0" fill="none" stroke="' + p.eye + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M 18,-4 q 15,12 32,0" fill="none" stroke="' + p.eye + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M -52,-22 l 30,-4" stroke="' + p.eye + '" stroke-width="4.5" stroke-linecap="round" opacity="0.6"/>' +
        '<path d="M 52,-22 l -30,-4" stroke="' + p.eye + '" stroke-width="4.5" stroke-linecap="round" opacity="0.6"/>';
    }
    var star = kind === 'star';
    function g(x) {
      var o = '<g transform="translate(' + x + ',0)">';
      if (star) {
        o += '<path d="M 0,-21 L 6,-7 L 21,-6 L 9,4 L 13,19 L 0,11 L -13,19 L -9,4 L -21,-6 L -6,-7 Z" fill="' + p.eye + '"/>';
        o += '<circle cx="-4" cy="-4" r="3.4" fill="#fff"/>';
      } else {
        o += '<ellipse rx="18" ry="21" fill="' + p.eye + '"/>';
        o += '<circle cx="-6" cy="-7" r="7" fill="#fff"/>';
        o += '<circle cx="7" cy="9" r="3.4" fill="#fff" opacity="0.85"/>';
        if (kind === 'sparkle') {
          o += '<path d="M 9,-13 l 2.4,4.6 5,0.6 -3.6,3.4 0.9,5 -4.7,-2.4 -4.7,2.4 0.9,-5 -3.6,-3.4 5,-0.6 Z" fill="#fff" opacity="0.95"/>';
        }
      }
      return o + '</g>';
    }
    return g(-31) + g(31);
  }

  function mouth(p, v) {
    if (v.mouth === 'open') {
      return '<path d="M -13,26 q 13,20 26,0 q -13,9 -26,0 Z" fill="#C9636F"/>' +
        '<path d="M -9,27 q 9,12 18,0 Z" fill="#FF9AA8"/>';
    }
    if (v.mouth === 'w') {
      return '<path d="M -14,30 q 7,10 14,0 q 7,10 14,0" fill="none" stroke="#B4575F" stroke-width="5" stroke-linecap="round"/>';
    }
    return '<path d="M -15,28 q 15,14 30,0" fill="none" stroke="#B4575F" stroke-width="5" stroke-linecap="round"/>';
  }

  function head(uid, p, v, o) {
    o = o || {};
    var W = v.wool;
    var s = '';
    s += '<g transform="translate(-82,22) rotate(-24)"><ellipse rx="30" ry="16" fill="' + W.face + '"/>' +
      '<ellipse cx="4" cy="2" rx="16" ry="8" fill="' + p.blush + '" opacity="0.5"/></g>';
    s += '<g transform="translate(82,22) rotate(24)"><ellipse rx="30" ry="16" fill="' + W.face + '"/>' +
      '<ellipse cx="-4" cy="2" rx="16" ry="8" fill="' + p.blush + '" opacity="0.5"/></g>';
    s += '<circle cx="0" cy="0" r="90" fill="' + W.face + '"/>';
    for (var i = 0; i <= 10; i++) {
      var a = Math.PI + (i / 10) * Math.PI;
      s += '<circle cx="' + f(Math.cos(a) * 80) + '" cy="' + f(Math.sin(a) * 80) + '" r="19" fill="' + W.body + '"/>';
    }
    s += swirl(30, -76, 1.3, -20, W.swirl, 7.5);
    s += swirl(-36, -70, 1.0, 158, W.swirl, 6.5);
    if (v.curl > 1) s += swirl(-66, -26, 0.72, 200, W.swirl, 5.5);
    if (v.curl > 2) s += swirl(64, -18, 0.66, 24, W.swirl, 5);
    s += eyes(p, v);
    s += '<ellipse cx="-64" cy="26" rx="19" ry="11" fill="' + p.blush + '" opacity="0.55"/>';
    s += '<ellipse cx="64" cy="26" rx="19" ry="11" fill="' + p.blush + '" opacity="0.55"/>';
    if (v.charExtra) s += v.charExtra();
    s += '<ellipse cx="0" cy="26" rx="9" ry="7" fill="#C9636F"/>';
    s += mouth(p, v);
    if (v.charHead) s += v.charHead();
    return s;
  }

  function limb(p, x, y, rot, len, hoof) {
    return '<g transform="translate(' + f(x) + ',' + f(y) + ') rotate(' + f(rot) + ')">' +
      '<rect x="-17" y="-4" width="34" height="' + f(len + 4) + '" rx="17" fill="#F9EEDA" stroke="#E3D5BC" stroke-width="2.5"/>' +
      '<rect x="-16" y="' + f(len - 22) + '" width="32" height="28" rx="14" fill="' + (hoof || p.hoof) + '"/></g>';
  }

  function tail(v) {
    return '<g transform="translate(104,-6)">' +
      '<circle r="24" fill="' + v.wool.body + '"/>' +
      '<circle cx="-7" cy="-7" r="14" fill="' + v.wool.shade + '" opacity="0.55"/>' +
      '<circle cx="8" cy="5" r="12" fill="' + v.wool.body + '"/></g>';
  }

  /* ---------- 随机组合 ---------- */
  function randomCharacter(rand) {
    return pick(rand, CHAR_KEYS);
  }

  function variantFor(key, rand, theme) {
    var C = CHARS[key] || CHARS.rong;
    var v = {
      char: key,
      charName: C.name,
      wool: WOOLS[C.wool],
      eyes: pick(rand, C.eyes),
      mouth: pick(rand, C.mouth),
      curl: 1 + ((rand() * 3) | 0),
      charProp: C.prop || null
    };
    v.charBody = C.body ? C.body() : '';
    v.charHead = C.head ? C.head : function () { return ''; };
    v.charExtra = C.extra || null;
    return v;
  }

  function randomVariant(rand, theme) {
    return variantFor(randomCharacter(rand), rand, theme);
  }

  function defaultVariant() {
    var v = variantFor('rong', function () { return 0.5; });
    v.eyes = 'big'; v.mouth = 'smile';
    return v;
  }

  /* ---------- 姿态 ---------- */
  function pose(id) {
    var P = {
      squat: {
        x: 338, y: 1352, s: 1.44, eyes: 'open',
        legs: [{ x: -50, y: 72, rot: -26, len: 54 }, { x: 50, y: 72, rot: 26, len: 54 }],
        arms: [{ x: -66, y: 24, rot: -36, len: 84 }, { x: 66, y: 24, rot: 36, len: 84 }],
        prop: { kind: 'ingot', x: 0, y: 116, s: 0.92, rot: -6 }
      },
      wave: {
        x: 306, y: 1338, s: 1.46, eyes: 'open',
        legs: [{ x: -46, y: 76, rot: -10, len: 58 }, { x: 48, y: 76, rot: 12, len: 58 }],
        arms: [{ x: 68, y: 18, rot: 44, len: 60 }, { x: -68, y: 22, rot: -80, len: 80 }],
        prop: { kind: 'lantern', x: 118, y: -46, s: 0.80, rot: 8 }
      },
      lie: {
        x: 344, y: 1416, s: 1.32, eyes: 'open', squash: 0.82, headRot: 16, headX: -26,
        legs: [{ x: 46, y: 46, rot: 14, len: 44 }, { x: 76, y: 34, rot: 28, len: 42 }],
        arms: [{ x: 58, y: 42, rot: 52, len: 62 }, { x: 82, y: 28, rot: 70, len: 56 }],
        prop: { kind: 'moon', x: -128, y: 24, s: 0.84, rot: -8 }
      },
      leanL: {
        x: 258, y: 1330, s: 1.48, eyes: 'open',
        legs: [{ x: -42, y: 78, rot: -12, len: 56 }, { x: 50, y: 78, rot: 14, len: 56 }],
        arms: [{ x: 64, y: 24, rot: -54, len: 82 }, { x: -66, y: 28, rot: 14, len: 58 }],
        prop: { kind: 'branch', x: 118, y: 6, s: 0.92, rot: -12 }, headRot: 14
      },
      leanR: {
        x: 822, y: 1330, s: 1.48, eyes: 'open', dir: -1,
        legs: [{ x: -42, y: 78, rot: -12, len: 56 }, { x: 50, y: 78, rot: 14, len: 56 }],
        arms: [{ x: 64, y: 24, rot: -54, len: 82 }, { x: -66, y: 28, rot: 14, len: 58 }],
        prop: { kind: 'scroll', x: 118, y: 6, s: 0.88, rot: -12 }, headRot: -14
      },
      ride: {
        x: 540, y: 398, s: 0.60, eyes: 'open',
        legs: [{ x: -44, y: 58, rot: -18, len: 54 }, { x: 44, y: 58, rot: 18, len: 54 }],
        arms: [{ x: -66, y: 16, rot: -26, len: 58 }, { x: 66, y: 16, rot: 26, len: 58 }],
        prop: { kind: 'banner', x: 0, y: 96, s: 0.58, rot: 0 }
      },
      peekR: {
        x: 806, y: 948, s: 1.16, eyes: 'open', dir: -1, split: true,
        legs: [],
        arms: [{ x: 66, y: 26, rot: -52, len: 84 }],
        prop: { kind: 'heart', x: 146, y: -40, s: 0.72, rot: -14 }, headRot: -8
      },
      hugBack: {
        x: 830, y: 1004, s: 1.26, eyes: 'open', dir: -1, split: true,
        legs: [],
        arms: [{ x: 66, y: 22, rot: -50, len: 88 }, { x: 58, y: 48, rot: -30, len: 78 }],
        prop: { kind: 'cloud', x: 158, y: -38, s: 0.74, rot: -12 }, headRot: -6
      },
      climbR: {
        x: 844, y: 1146, s: 1.20, eyes: 'open', dir: -1,
        legs: [{ x: -28, y: 74, rot: -36, len: 58 }, { x: 28, y: 80, rot: -8, len: 54 }],
        arms: [{ x: 66, y: 16, rot: -56, len: 88 }, { x: 58, y: 36, rot: -32, len: 78 }],
        prop: { kind: 'suitcase', x: 134, y: -34, s: 0.76, rot: -10 }, headRot: -10
      }
    };
    return P[id] || P.squat;
  }

  function mirrorPose(P) {
    var Q = {};
    Object.keys(P).forEach(function (k) { Q[k] = P[k]; });
    Q.x = 1080 - P.x;
    Q.dir = P.dir || 1;
    Q.legs = P.legs.map(function (l) { return { x: -l.x, y: l.y, rot: -l.rot, len: l.len }; });
    Q.arms = P.arms.map(function (a) { return { x: -a.x, y: a.y, rot: -a.rot, len: a.len }; });
    Q.prop = { kind: P.prop.kind, x: -P.prop.x, y: P.prop.y, s: P.prop.s, rot: -P.prop.rot };
    Q.headRot = -(P.headRot || 0);
    Q.headX = -(P.headX || 0);
    return Q;
  }

  /* ---------- 组装 ---------- */
  function sheep(uid, p, poseId, o) {
    o = o || {};
    var P = pose(poseId);
    if (o.side === 'R' && (poseId === 'squat' || poseId === 'wave' || poseId === 'lie' || poseId === 'leanL')) {
      P = mirrorPose(P);
    }
    var v = o.variant || defaultVariant();
    var s = (o.scale || 1) * P.s;
    var dx = o.dx || 0, dy = o.dy || 0;
    var dir = P.dir || 1;
    var sq = P.squash || 1;
    var tf = 'translate(' + f(P.x + dx) + ',' + f(P.y + dy) + ') scale(' + f(s * dir) + ',' + f(s * sq) + ')';

    var legs = P.legs.map(function (l) { return limb(p, l.x, l.y, l.rot, l.len); }).join('');
    var headPart = '<g transform="translate(' + (P.headX || 0) + ',' + f((P.headY || -160) * sq) + ') rotate(' + (P.headRot || 0) + ')">' +
      head(uid, p, v, { eyes: P.eyes }) + '</g>';

    var back = '', front = '';
    if (P.split) {
      back = body(uid, p, v) + tail(v) + headPart;
    } else {
      front = body(uid, p, v) + tail(v) + legs + headPart;
    }
    if (v.charProp) {
      front += propGroup(uid, p, v.charProp, P.prop.x, P.prop.y, P.prop.s, P.prop.rot);
    } else {
      front += propGroup(uid, p, P.prop.kind, P.prop.x, P.prop.y, P.prop.s, P.prop.rot);
    }
    front += P.arms.map(function (a) { return limb(p, a.x, a.y, a.rot, a.len); }).join('');

    var wrap = function (inner) { return '<g transform="' + tf + '">' + inner + '</g>'; };
    return { back: wrap(back), front: wrap(front), pose: P, variant: v };
  }

  /* ---------- 吉祥物 ---------- */
  function cloudPath(fill, op, sw) {
    return '<path d="M -74,16 C -92,16 -94,-6 -76,-14 C -78,-38 -50,-50 -33,-39 C -24,-60 8,-62 18,-41 ' +
      'C 37,-53 62,-40 60,-17 C 79,-15 85,6 70,14 C 74,30 54,36 39,27 C 26,38 0,36 -10,23 ' +
      'C -25,34 -50,32 -56,17 C -62,23 -69,20 -74,16 Z" fill="' + fill + '" opacity="' + (op === undefined ? 1 : op) + '"' +
      (sw ? ' stroke="' + sw + '" stroke-width="3"' : '') + '/>';
  }

  var PROPS = {
    bell: function () {
      return '<g><g transform="translate(0,-10)"><circle r="30" fill="url(#GOLDG)"/>' +
        '<circle r="30" fill="none" stroke="#C9830F" stroke-width="2" opacity="0.5"/>' +
        '<circle cx="-9" cy="-10" r="8" fill="#FFF3C8" opacity="0.85"/>' +
        '<path d="M -12,12 q 12,12 24,0" fill="none" stroke="#B8750C" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M -30,2 A 30,30 0 0 0 30,2 L 30,10 A 30,30 0 0 1 -30,10 Z" fill="#C9830F" opacity="0.45"/></g>' +
        '<path d="M 0,-36 q -6,-16 0,-26" stroke="#C41E26" stroke-width="6" fill="none" stroke-linecap="round"/></g>';
    },
    ingot: function () {
      return '<g>' +
        '<path d="M -52,10 C -36,-20 -14,-26 0,-26 C 14,-26 36,-20 52,10 C 28,28 -28,28 -52,10 Z" fill="url(#GOLDG)"/>' +
        '<path d="M -33,-2 C -21,-16 -8,-20 0,-20 C 8,-20 21,-16 33,-2 C 12,-10 -12,-10 -33,-2 Z" fill="#FFF1CE" opacity="0.92"/>' +
        '<path d="M -44,14 C -18,24 18,24 44,14 C 22,32 -22,32 -44,14 Z" fill="#D89420" opacity="0.5"/></g>';
    },
    ingotPile: function () {
      return '<g>' +
        '<g transform="translate(-42,18) scale(0.76)">' + PROPS.ingot() + '</g>' +
        '<g transform="translate(44,18) scale(0.76)">' + PROPS.ingot() + '</g>' +
        '<g transform="translate(0,-18) scale(0.84)">' + PROPS.ingot() + '</g></g>';
    },
    coin: function () {
      return '<g><circle r="34" fill="url(#GOLDG)"/><circle r="25" fill="none" stroke="#FFF3C8" stroke-width="3" opacity="0.85"/>' +
        '<rect x="-11" y="-11" width="22" height="22" rx="3" fill="#B4161E"/></g>';
    },
    lantern: function () {
      return '<g><path d="M 0,-54 L 0,-42" stroke="#C9A24C" stroke-width="5" stroke-linecap="round"/>' +
        '<rect x="-15" y="-46" width="30" height="13" rx="6" fill="url(#GOLDG)"/>' +
        '<ellipse cx="0" cy="0" rx="37" ry="43" fill="#E13A2E"/>' +
        '<path d="M -37,0 q 37,15 74,0" fill="none" stroke="#FFB25A" stroke-width="4" opacity="0.75"/>' +
        '<path d="M -12,-40 q -9,40 0,80 M 12,-40 q 9,40 0,80" fill="none" stroke="#FF9E4A" stroke-width="3" opacity="0.5"/>' +
        '<rect x="-15" y="35" width="30" height="13" rx="6" fill="url(#GOLDG)"/>' +
        '<path d="M 0,48 L 0,68" stroke="#C9A24C" stroke-width="4"/>' +
        '<path d="M -8,68 L 8,68 L 6,88 L -6,88 Z" fill="#F0B93C"/></g>';
    },
    branch: function (p) {
      var g = '<g><path d="M -62,42 C -22,22 18,-12 64,-44" stroke="#8B4A2A" stroke-width="10" fill="none" stroke-linecap="round"/>';
      g += '<path d="M -18,6 C -6,-2 4,-8 16,-16" stroke="#8B4A2A" stroke-width="6" fill="none" stroke-linecap="round"/>';
      g += blossom(p, -30, 20, 1, -12);
      g += blossom(p, 6, -6, 1.15, 18);
      g += blossom(p, 42, -32, 0.9, 8);
      g += '<ellipse cx="54" cy="-10" rx="13" ry="7" fill="#8FA65C" transform="rotate(-28,54,-10)"/>';
      return g + '</g>';
    },
    heart: function (p) {
      return '<g><path d="M 0,34 C -42,4 -40,-28 -15,-28 C -5,-28 0,-21 0,-14 C 0,-21 5,-28 15,-28 C 40,-28 42,4 0,34 Z" fill="' + p.accent + '"/>' +
        '<path d="M -16,-16 C -24,-22 -30,-18 -30,-10 C -30,-4 -24,2 -18,7" fill="none" stroke="#fff" stroke-width="5" opacity="0.55" stroke-linecap="round"/></g>';
    },
    candy: function (p) {
      return '<g><path d="M -30,-22 L -58,-36 L -58,36 L -30,22 Z" fill="' + p.accent2 + '"/>' +
        '<path d="M 30,-22 L 58,-36 L 58,36 L 30,22 Z" fill="' + p.accent2 + '"/>' +
        '<rect x="-32" y="-23" width="64" height="46" rx="21" fill="' + p.accent + '"/>' +
        '<path d="M -18,-22 q 18,23 0,46 M 2,-22 q 18,23 0,46" fill="none" stroke="#FFF6E6" stroke-width="5" opacity="0.6"/></g>';
    },
    scroll: function () {
      return '<g><rect x="-46" y="-28" width="92" height="58" rx="6" fill="#FBEBC8"/>' +
        '<rect x="-52" y="-37" width="16" height="76" rx="7" fill="url(#GOLDG)"/>' +
        '<rect x="36" y="-37" width="16" height="76" rx="7" fill="url(#GOLDG)"/>' +
        '<path d="M -30,-12 H 24 M -30,3 H 24 M -30,18 H 8" stroke="#C0392B" stroke-width="5" stroke-linecap="round" opacity="0.6"/></g>';
    },
    banner: function (p) {
      return '<g><rect x="-62" y="-48" width="124" height="11" rx="5" fill="url(#GOLDG)"/>' +
        '<path d="M -55,-37 H 55 V 40 L 0,25 L -55,40 Z" fill="' + p.accent + '"/>' +
        '<path d="M -45,-27 H 45 V 31 L 0,19 L -45,31 Z" fill="none" stroke="#FFE9A8" stroke-width="3" opacity="0.85"/>' +
        '<path d="M -48,40 L -48,58 M 48,40 L 48,58" stroke="#F0B93C" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="-48" cy="62" r="6" fill="#F0B93C"/><circle cx="48" cy="62" r="6" fill="#F0B93C"/></g>';
    },
    gourd: function (p) {
      return '<g><path d="M 0,-44 q 8,-16 24,-20" stroke="#7A3B22" stroke-width="6" fill="none" stroke-linecap="round"/>' +
        '<circle cx="0" cy="-20" r="23" fill="' + p.accent + '"/>' +
        '<circle cx="0" cy="28" r="33" fill="' + p.accent + '"/>' +
        '<circle cx="-11" cy="-26" r="7" fill="#fff" opacity="0.35"/>' +
        '<circle cx="-13" cy="20" r="9" fill="#fff" opacity="0.28"/></g>';
    },
    koi: function () {
      return '<g><path d="M -46,0 C -30,-30 20,-34 40,-11 C 47,-3 47,3 40,11 C 20,34 -30,30 -46,0 Z" fill="#F5802A"/>' +
        '<path d="M -44,2 C -32,12 -6,15 16,11 C 0,21 -30,16 -44,2 Z" fill="#FFF3DC" opacity="0.92"/>' +
        '<path d="M 40,0 L 74,-24 L 64,0 L 74,24 Z" fill="#F5802A"/>' +
        '<path d="M -10,-26 q 14,-14 26,-6" stroke="#E56A18" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.75"/>' +
        '<circle cx="-30" cy="-7" r="5" fill="#3A211C"/><circle cx="-32" cy="-9" r="1.9" fill="#fff"/></g>';
    },
    suitcase: function (p) {
      return '<g><path d="M -18,-28 q 18,-24 36,0" stroke="#8B4A2A" stroke-width="8" fill="none" stroke-linecap="round"/>' +
        '<rect x="-54" y="-28" width="108" height="72" rx="13" fill="' + p.accent + '"/>' +
        '<rect x="-54" y="-28" width="108" height="20" rx="10" fill="' + p.accent2 + '"/>' +
        '<rect x="-11" y="-4" width="22" height="18" rx="5" fill="#FFF3DC"/></g>';
    },
    moon: function () {
      return '<g><path d="M 14,-52 A 52,52 0 1 0 14,52 A 40,40 0 1 1 14,-52 Z" fill="#FFE9A8"/>' +
        '<path d="M -56,22 C -70,22 -72,4 -58,0 C -60,-18 -40,-26 -28,-18 C -22,-32 -2,-33 -3,-18 C 10,-26 28,-18 27,-3 C 42,-2 45,16 33,20 C 36,30 22,34 14,28 C 4,34 -18,34 -24,24 C -34,30 -48,28 -56,22 Z" fill="#FFF3DC" opacity="0.92"/></g>';
    },
    cloud: function () { return cloudPath('#FFF3DC', 1); },
    firecracker: function () {
      var g = '<g>';
      var pts = [[-38, 34], [-16, 16], [6, -2], [28, -20], [48, -38]];
      pts.forEach(function (q, i) {
        g += '<g transform="translate(' + q[0] + ',' + q[1] + ') rotate(' + (-34 + i * 3) + ')">' +
          '<rect x="-11" y="-26" width="22" height="52" rx="7" fill="#E13A2E"/>' +
          '<rect x="-11" y="-30" width="22" height="12" rx="5" fill="url(#GOLDG)"/>' +
          '<rect x="-11" y="18" width="22" height="12" rx="5" fill="url(#GOLDG)"/></g>';
      });
      g += '<path d="M 48,-38 q 16,-16 8,-30" stroke="#F0B93C" stroke-width="5" fill="none" stroke-linecap="round"/>';
      g += '<circle cx="56" cy="-72" r="7" fill="#FFD166"/><circle cx="62" cy="-82" r="4" fill="#FFF3DC"/>';
      return g + '</g>';
    },
    fish: function () { return PROPS.koi(); },
    petal: function (p) { return '<ellipse rx="12" ry="7" fill="' + p.accent2 + '" transform="rotate(-24)"/>'; },
    sparkle: function () { return '<path d="M 0,-16 Q 3,-3 16,0 Q 3,3 0,16 Q -3,3 -16,0 Q -3,-3 0,-16 Z" fill="#FFE9A8"/>'; }
  };

  function blossom(p, x, y, s, rot) {
    var g = '<g transform="translate(' + f(x) + ',' + f(y) + ') scale(' + f(s) + ') rotate(' + (rot || 0) + ')">';
    for (var i = 0; i < 5; i++) {
      g += '<ellipse cx="0" cy="-14" rx="10" ry="13" fill="' + p.accent2 + '" transform="rotate(' + (i / 5) * 360 + ')"/>';
    }
    g += '<circle r="7" fill="#F5C33F"/><circle r="3" fill="#fff" opacity="0.8"/>';
    return g + '</g>';
  }

  function propGroup(uid, p, kind, x, y, s, rot) {
    var fn = PROPS[kind] || PROPS.ingot;
    return '<g transform="translate(' + f(x) + ',' + f(y) + ') scale(' + f(s || 1) + ') rotate(' + (rot || 0) + ')">' + fn(p) + '</g>';
  }

  return {
    palette: palette, defs: defs, body: body, head: head, limb: limb, tail: tail,
    sheep: sheep, propGroup: propGroup, blossom: blossom, cloudPath: cloudPath, PROPS: PROPS,
    randomVariant: randomVariant, defaultVariant: defaultVariant, variantFor: variantFor,
    WOOLS: WOOLS, swirl: swirl, CHARS: CHARS, CHAR_KEYS: CHAR_KEYS, randomCharacter: randomCharacter
  };
})();
