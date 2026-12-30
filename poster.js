
/* =========================================================
   好运签海报合成 v3 · 1080 x 1920 (9:16)
   ========================================================= */
const ART = (function () {

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function n(v) { return Math.round(v * 10) / 10; }

  const SHAPE = 'M -220,420 L -220,-270 A 220,220 0 0 1 220,-270 L 220,420 Q 220,490 150,490 L -150,490 Q -220,490 -220,420 Z';
  const FACE = 'M -193,407 L -193,-270 A 193,193 0 0 1 193,-270 L 193,407 Q 193,463 137,463 L -137,463 Q -193,463 -193,407 Z';

  function defs(uid) {
    return [
      '<defs>',
      '<radialGradient id="' + uid + 'bg" cx="50%" cy="44%" r="78%">',
        '<stop offset="0" stop-color="#FB8F3C"/><stop offset="0.3" stop-color="#DE4526"/>',
        '<stop offset="0.62" stop-color="#B31B24"/><stop offset="1" stop-color="#76091A"/></radialGradient>',
      '<linearGradient id="' + uid + 'topv" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0" stop-color="#5A0713" stop-opacity="0.6"/><stop offset="1" stop-color="#5A0713" stop-opacity="0"/></linearGradient>',
      '<linearGradient id="' + uid + 'title" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0" stop-color="#FFFBEF"/><stop offset="1" stop-color="#FFE0A0"/></linearGradient>',
      '<linearGradient id="' + uid + 'board" x1="0" y1="0" x2="0.7" y2="1">',
        '<stop offset="0" stop-color="#FFFCF4"/><stop offset="0.45" stop-color="#FFF3DA"/>',
        '<stop offset="1" stop-color="#F6DBA6"/></linearGradient>',
      '<linearGradient id="' + uid + 'lacquer" x1="0" y1="0" x2="0.8" y2="1">',
        '<stop offset="0" stop-color="#E8402F"/><stop offset="0.5" stop-color="#C41E26"/>',
        '<stop offset="1" stop-color="#9A121C"/></linearGradient>',
      '<linearGradient id="' + uid + 'grade" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0" stop-color="#E8432F"/><stop offset="1" stop-color="#A40D19"/></linearGradient>',
      '<linearGradient id="' + uid + 'sig" x1="0" y1="0" x2="0" y2="1">',
        '<stop offset="0" stop-color="#FFF3CC"/><stop offset="1" stop-color="#DFA032"/></linearGradient>',
      '<linearGradient id="GOLDG" x1="-70" y1="-70" x2="70" y2="70" gradientUnits="userSpaceOnUse">',
        '<stop offset="0" stop-color="#FFEFC4"/><stop offset="0.5" stop-color="#F3C048"/><stop offset="1" stop-color="#DB901C"/></linearGradient>',
      '<filter id="' + uid + 'ds" x="-40%" y="-40%" width="180%" height="180%">',
        '<feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#4E0712" flood-opacity="0.5"/></filter>',
      '<filter id="' + uid + 'txt" x="-40%" y="-40%" width="180%" height="180%">',
        '<feDropShadow dx="0" dy="9" stdDeviation="7" flood-color="#6E0C14" flood-opacity="0.45"/></filter>',
      '<filter id="' + uid + 'emboss" x="-40%" y="-40%" width="180%" height="180%">',
        '<feDropShadow dx="0" dy="5" stdDeviation="3" flood-color="#7A0C16" flood-opacity="0.5"/></filter>',
      '<filter id="' + uid + 'grain" x="0" y="0" width="100%" height="100%">',
        '<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/>',
        '<feColorMatrix type="saturate" values="0"/></filter>',
      '</defs>'
    ].join('');
  }

  function corner(x, y, sx, sy) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + sx + ',' + sy + ')">' +
      '<path d="M 0,0 L 104,0" stroke="#E8B24C" stroke-width="3" stroke-linecap="round" opacity="0.9"/>' +
      '<path d="M 0,0 L 0,104" stroke="#E8B24C" stroke-width="3" stroke-linecap="round" opacity="0.9"/>' +
      '<path d="M 16,16 C 44,16 48,44 28,48 C 15,51 11,36 22,34" fill="none" stroke="#E8B24C" stroke-width="3" stroke-linecap="round" opacity="0.85"/>' +
      '<circle cx="34" cy="18" r="4.5" fill="#E8B24C" opacity="0.9"/></g>';
  }

  function frame() {
    return '<g>' +
      '<rect x="34" y="34" width="1012" height="1852" rx="48" fill="none" stroke="#E8B24C" stroke-width="3" opacity="0.85"/>' +
      '<rect x="48" y="48" width="984" height="1824" rx="38" fill="none" stroke="#E8B24C" stroke-width="1.2" opacity="0.5"/>' +
      corner(60, 60, 1, 1) + corner(1020, 60, -1, 1) +
      corner(60, 1860, 1, -1) + corner(1020, 1860, -1, -1) +
      '</g>';
  }

  function rays() {
    let s = '<g opacity="0.09" fill="#FFDE9C">';
    for (let i = 0; i < 24; i++) {
      const a1 = (i / 24) * Math.PI * 2, a2 = a1 + 0.13, r = 1500;
      s += '<path d="M 540,900 L ' + n(540 + Math.cos(a1) * r) + ' ' + n(900 + Math.sin(a1) * r) +
        ' L ' + n(540 + Math.cos(a2) * r) + ' ' + n(900 + Math.sin(a2) * r) + ' Z"/>';
    }
    return s + '</g>';
  }

  function divider(y) {
    return '<g transform="translate(540,' + y + ')" fill="none" stroke="#E8B24C" stroke-width="3" stroke-linecap="round" opacity="0.92">' +
      '<path d="M -150,0 q 36,-24 70,-6 q 28,15 15,36 q -11,17 -28,4 q -13,-11 0,-20"/>' +
      '<path d="M 150,0 q -36,-24 -70,-6 q -28,15 -15,36 q 11,17 28,4 q 13,-11 0,-20"/>' +
      '<path d="M -30,0 L 30,0"/><circle cx="0" cy="0" r="5" fill="#E8B24C" stroke="none"/></g>';
  }

  function iconVariant(v) {
    return { wool: v.wool, eyes: 'happy', mouth: 'smile', acc: 'none', curl: 1 };
  }

  function medal(uid, p, v) {
    let s = '<g transform="translate(0,-342)">';
    s += '<circle r="66" fill="url(#GOLDG)"/>';
    s += '<circle r="66" fill="none" stroke="#B8720F" stroke-width="2" opacity="0.45"/>';
    s += '<circle r="54" fill="#B4161E"/>';
    s += '<circle r="46" fill="#FFF4E0"/>';
    s += '<g transform="scale(0.30) translate(0,30)">' + SHEEP.head(uid, p, iconVariant(v), { eyes: 'happy' }) + '</g>';
    s += '</g>';
    return s;
  }

  function boardGroup(uid, p, grade, v) {
    let s = '<g transform="translate(540,810) rotate(-4.5)">';
    s += '<g filter="url(#' + uid + 'ds)">';
    s += '<path d="' + SHAPE + '" transform="translate(20,22)" fill="#7C0B1A"/>';
    s += '<path d="' + SHAPE + '" transform="translate(10,11)" fill="#A2141E"/>';
    s += '</g>';
    s += '<path d="' + SHAPE + '" fill="url(#' + uid + 'lacquer)" stroke="#8E0F19" stroke-width="10" stroke-linejoin="round"/>';
    s += '<path d="' + FACE + '" fill="url(#' + uid + 'board)"/>';
    s += '<path d="' + FACE + '" fill="none" stroke="#E0A233" stroke-width="4" opacity="0.95"/>';
    s += '<g opacity="0.38" transform="translate(0,404) scale(1.1)">' + SHEEP.cloudPath('#DFA42B', 1) + '</g>';
    s += '<g opacity="0.2" transform="translate(0,-190) scale(0.56)">' + SHEEP.cloudPath('#DFA42B', 1) + '</g>';
    s += medal(uid, p, v);
    const base = [-100, 90, 280];
    s += '<rect x="-146" y="-178" width="292" height="512" rx="46" fill="#FFFDF6" opacity="0.62"/>';
    s += '<rect x="-146" y="-178" width="292" height="512" rx="46" fill="none" stroke="#E0A233" stroke-width="2" opacity="0.45"/>';
    grade.split('').forEach(function (ch, i) {
      s += '<text class="tin" x="0" y="' + base[i] + '" text-anchor="middle" font-family="' + "'HuangYou'" +
        '" font-size="176" fill="url(#' + uid + 'grade)" stroke="#E8B24C" stroke-width="6" paint-order="stroke" stroke-linejoin="round"' +
        ' filter="url(#' + uid + 'emboss)" style="animation-delay:' + (0.2 + i * 0.16).toFixed(2) + 's">' + ch + '</text>';
    });
    s += '</g>';
    return s;
  }

  function ruyi(x, y, dir) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + dir + ',1)" fill="none" stroke="#E8B24C" stroke-width="4" stroke-linecap="round">' +
      '<path d="M 0,0 C 24,0 38,-16 29,-31 C 20,-45 -2,-41 -4,-24 C -6,-9 13,-11 11,-24"/>' +
      '<path d="M 38,-15 C 54,-22 68,-12 63,3"/></g>';
  }

  function title(uid, txt) {
    return '<text class="tin2" x="540" y="150" text-anchor="middle" font-family="' + "'KuaiLe'" +
      '" font-size="94" letter-spacing="5" fill="url(#' + uid + 'title)" stroke="#D9912A" stroke-width="11"' +
      ' paint-order="stroke" stroke-linejoin="round" filter="url(#' + uid + 'txt)"' +
      ' style="animation-delay:0.05s">' + txt + '</text>';
  }

  function plaque(uid, word) {
    const w = 420;
    let s = '<g transform="translate(540,208)">';
    s += '<g filter="url(#' + uid + 'ds)"><rect x="' + (-w / 2) + '" y="-50" width="' + w + '" height="100" rx="26" fill="#FFF6E4"/></g>';
    s += '<rect x="' + (-w / 2) + '" y="-50" width="' + w + '" height="100" rx="26" fill="none" stroke="#D9912A" stroke-width="4"/>';
    s += '<rect x="' + (-w / 2 + 11) + '" y="-41" width="' + (w - 22) + '" height="82" rx="19" fill="none" stroke="#D9912A" stroke-width="1.4" opacity="0.7"/>';
    s += '<text class="tin" x="0" y="21" text-anchor="middle" font-family="' + "'MaShan'" +
      '" font-size="70" letter-spacing="12" fill="#B01620" style="animation-delay:0.3s">' + word + '</text>';
    s += ruyi(-(w / 2 + 26), 0, 1);
    s += ruyi(w / 2 + 26, 0, -1);
    return s + '</g>';
  }

  function ribbon(uid, wish) {
    const chars = wish.split('');
    const lines = [];
    if (chars.length <= 9) { lines.push(wish); }
    else {
      const half = Math.ceil(chars.length / 2);
      lines.push(chars.slice(0, half).join(''));
      lines.push(chars.slice(half).join(''));
    }
    let s = '<g transform="translate(540,1610)">';
    s += '<g filter="url(#' + uid + 'ds)">';
    s += '<path d="M -436,-76 L 436,-76 L 436,76 L -436,76 Z" fill="#FFF6E4"/>';
    s += '<path d="M -436,-76 L -492,0 L -436,76 Z" fill="#F0D8AC"/>';
    s += '<path d="M 436,-76 L 492,0 L 436,76 Z" fill="#F0D8AC"/>';
    s += '</g>';
    s += '<path d="M -436,-76 L 436,-76 L 436,76 L -436,76 Z" fill="none" stroke="#D9912A" stroke-width="4.5"/>';
    s += '<path d="M -428,-68 L 428,-68 L 428,68 L -428,68 Z" fill="none" stroke="#D9912A" stroke-width="1.5" opacity="0.7"/>';
    s += '<path d="M -436,-76 L -492,0 L -436,76 Z" fill="none" stroke="#D9912A" stroke-width="3.5"/>';
    s += '<path d="M 436,-76 L 492,0 L 436,76 Z" fill="none" stroke="#D9912A" stroke-width="3.5"/>';
    const ys = lines.length === 1 ? [20] : [-12, 58];
    lines.forEach(function (ln, i) {
      s += '<text class="tin" x="0" y="' + ys[i] + '" text-anchor="middle" font-family="' + "'KuaiLe'" +
        '" font-size="56" letter-spacing="3" fill="#A8161E" style="animation-delay:' + (0.52 + i * 0.12).toFixed(2) + 's">' + ln + '</text>';
    });
    return s + '</g>';
  }

  function signature(uid, v) {
    var SIG = (typeof window !== 'undefined' && window.EVIJA_SIG) ? window.EVIJA_SIG : '';
    var SW = 286, SH = 147;
    let s = '<g>';
    if (SIG) {
      s += '<image class="tin" x="606" y="1714" width="' + SW + '" height="' + SH +
        '" href="' + SIG + '" xlink:href="' + SIG + '" preserveAspectRatio="xMidYMid meet" opacity="0.98" style="animation-delay:0.74s"/>';
    }
    s += '<g transform="translate(940,1785)">';
    s += '<g transform="translate(46,-40)">';
    s += '<rect x="-33" y="-33" width="66" height="66" rx="13" fill="#C41E26" stroke="#E8B24C" stroke-width="3"/>';
    s += '<g transform="scale(0.2) translate(0,44)">' + SHEEP.head(uid, SHEEP.palette({ accent: '#fff', accent2: '#fff', deep: '#fff' }), iconVariant(v), { eyes: 'happy' }) + '</g>';
    s += '</g></g>';
    return s;
  }

  /* ---------- To 签：致某人的专属标签 ---------- */
  function toTag(uid, nick) {
    if (!nick) return '';
    var name = String(nick).trim();
    if (!name) return '';
    var chars = Array.from(name);
    var show = chars.slice(0, 8).join('');
    var len = Array.from(show).length;
    var w = Math.min(620, 158 + len * 40);
    var x = -w / 2;
    var s = '<g transform="translate(540,1486) rotate(-2)">';
    s += '<g filter="url(#' + uid + 'ds)">';
    s += '<rect x="' + x + '" y="-42" width="' + w + '" height="84" rx="18" fill="#FFF6E4"/>';
    s += '</g>';
    s += '<rect x="' + x + '" y="-42" width="' + w + '" height="84" rx="18" fill="none" stroke="#D9912A" stroke-width="3.5"/>';
    s += '<rect x="' + (x + 7) + '" y="-35" width="' + (w - 14) + '" height="70" rx="13" fill="none" stroke="#D9912A" stroke-width="1.2" opacity="0.6"/>';
    /* 穿绳孔与挂绳 */
    s += '<circle cx="' + (x + 26) + '" cy="0" r="8" fill="none" stroke="#D9912A" stroke-width="3"/>';
    s += '<path d="M ' + (x + 26) + ',-8 q -18,-26 -6,-42" fill="none" stroke="#E8B24C" stroke-width="3" stroke-linecap="round" opacity="0.9"/>';
    /* To + 称呼 */
    s += '<text x="' + (x + 52) + '" y="11" font-family="' + "'KuaiLe'" + '" font-size="30" letter-spacing="2" fill="#C08A3A">TO</text>';
    s += '<path d="M ' + (x + 106) + ',-22 L ' + (x + 106) + ',22" stroke="#D9912A" stroke-width="2" opacity="0.45"/>';
    s += '<text x="' + (x + 126) + '" y="16" font-family="' + "'KuaiLe',KuaiLe" +
      '" font-size="42" fill="#8C1119">' + esc(show) + '</text>';
    s += '</g>';
    return s;
  }

  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function scatter(uid, p, theme, rand, layer) {
    const spots = layer === 'back'
      ? [[112, 352, .64], [978, 320, .56], [86, 700, .66], [1000, 668, .60], [74, 1128, .60], [1006, 1096, .64], [152, 1630, .64], [942, 1650, .58]]
      : [[244, 330, .50], [846, 344, .48], [172, 1776, .54], [788, 1796, .52], [162, 900, .48], [920, 872, .50], [886, 1412, .50], [198, 1418, .48]];
    let s = '<g>';
    spots.forEach(function (sp, i) {
      const kinds = theme.orn;
      const kind = kinds[(i + Math.floor(rand() * 3)) % kinds.length];
      const sc = sp[2] * (0.85 + rand() * 0.35);
      const rot = (rand() * 60 - 30).toFixed(1);
      s += '<g opacity="0.96">' + SHEEP.propGroup(uid, p, kind, sp[0], sp[1], sc, rot) + '</g>';
    });
    return s + '</g>';
  }

  function dust(uid, rand) {
    let s = '<g>';
    for (let i = 0; i < 80; i++) {
      const x = Math.round(rand() * 1080), y = Math.round(rand() * 1920);
      const r = (1.4 + rand() * 3.2).toFixed(1);
      const d = (rand() * 4).toFixed(2);
      s += '<circle class="tw" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#FFE9A8" opacity="0.55" style="animation-delay:' + d + 's"/>';
    }
    return s + '</g>';
  }

  function poster(d) {
    const uid = 'g' + (d.seed >>> 0).toString(36);
    const p = SHEEP.palette(d.theme);
    const rand = rng(d.seed);
    const v = d.charKey ? SHEEP.variantFor(d.charKey, rand, d.theme) : SHEEP.randomVariant(rand, d.theme);
    const sh = SHEEP.sheep(uid, p, d.theme.pose, {
      variant: v,
      side: d.theme.side || 'L',
      scale: 0.97 + rand() * 0.06,
      dx: (rand() * 34 - 17),
      dy: (rand() * 22 - 11)
    });

    let s = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1080 1920" width="1080" height="1920" font-family=KuaiLe>';
    s += '<style>' +
      '.tw{animation:tw 3.6s ease-in-out infinite}' +
      '@keyframes tw{0%,100%{opacity:.18}50%{opacity:.85}}' +
      '.tin{animation:tin .72s cubic-bezier(.18,.85,.25,1) both;transform-box:fill-box;transform-origin:center}' +
      '@keyframes tin{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}' +
      '.tin2{animation:tin2 .9s cubic-bezier(.18,.85,.25,1) both;transform-box:fill-box;transform-origin:center}' +
      '@keyframes tin2{from{opacity:0;transform:scale(.86)}to{opacity:1;transform:none}}' +
      '</style>';
    s += defs(uid) + SHEEP.defs(uid);
    s += '<rect width="1080" height="1920" fill="url(#' + uid + 'bg)"/>';
    s += rays();
    s += '<rect width="1080" height="500" fill="url(#' + uid + 'topv)"/>';
    s += '<g>' +
      '<g transform="translate(116,246) scale(0.8)">' + SHEEP.cloudPath('#FFE3B4', 0.8) + '</g>' +
      '<g transform="translate(968,212) scale(-0.68,0.68)">' + SHEEP.cloudPath('#FFE3B4', 0.75) + '</g>' +
      '<g transform="translate(92,1566) scale(0.85)">' + SHEEP.cloudPath('#FFD79A', 0.5) + '</g>' +
      '<g transform="translate(988,1520) scale(-1,1)">' + SHEEP.cloudPath('#FFE3B4', 0.62) + '</g>' +
      '<g transform="translate(150,1240) scale(0.6)">' + SHEEP.cloudPath('#FFD79A', 0.42) + '</g>' +
      '<g transform="translate(944,1246) scale(-0.62,0.62)">' + SHEEP.cloudPath('#FFD79A', 0.42) + '</g>' +
      '</g>';
    s += scatter(uid, p, d.theme, rand, 'back');
    s += sh.back;
    s += boardGroup(uid, p, d.grade, v);
    s += '<g filter="url(#' + uid + 'sheepShadow)">' + sh.front + '</g>';
    s += scatter(uid, p, d.theme, rand, 'front');
    s += dust(uid, rand);
    s += title(uid, d.title);
    s += plaque(uid, d.word);
    s += divider(292);
    s += ribbon(uid, d.wish);
    s += toTag(uid, d.nick);
    s += signature(uid, v);
    s += frame();
    s += '<rect width="1080" height="1920" filter="url(#' + uid + 'grain)" opacity="0.055"/>';
    s += '</svg>';
    return s;
  }

  return { poster: poster, rng: rng };
})();
