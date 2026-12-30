
/* =========================================================
   抽签流程 · 动画 · 导出
   ========================================================= */
(function () {
  const $ = function (s) { return document.querySelector(s); };
  const stage = $('#stage'), slot = $('#posterSlot'), tubeScene = $('#tubeScene'), fx = $('#fx');
  const drawBtn = $('#drawBtn'), saveBtn = $('#saveBtn'), againBtn = $('#againBtn'), tip = $('#tip');
  const card = $('#resultCard'), chips = $('#chips'), chipCount = $('#ledgerCount');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let current = null, busy = false, drawn = 0;
  const seen = {};

  /* ---------- 签筒 ---------- */
  function tubeSVG() {
    let slips = '';
    [[-72, -16, 10], [-26, -6, 4], [24, 5, -5], [70, 14, -12]].forEach(function (c) {
      slips += '<g transform="translate(' + (300 + c[0]) + ',' + (690 + c[1]) + ') rotate(' + c[2] + ')">' +
        '<rect x="-19" y="-212" width="38" height="212" rx="14" fill="#FFF3DC"/>' +
        '<rect x="-19" y="-212" width="38" height="44" rx="14" fill="#E8B24C"/>' +
        '<rect x="-8" y="-100" width="16" height="92" rx="8" fill="#C41E26" opacity="0.45"/>' +
        '<rect x="-19" y="-212" width="38" height="212" rx="14" fill="none" stroke="#C9A24C" stroke-width="2.5" opacity="0.7"/></g>';
    });
    let sparks = '';
    [[120, 210, 5], [468, 268, 4], [96, 430, 3.4], [506, 470, 5], [176, 132, 3],
     [430, 120, 3.6], [60, 300, 3], [540, 330, 3.4], [250, 96, 3], [360, 60, 4]].forEach(function (p) {
      sparks += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#FFE9A8" opacity="' + (0.35 + (p[2] / 12)).toFixed(2) + '"/>';
    });
    return '<svg viewBox="0 0 600 1067" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">' +
      '<defs><linearGradient id="tubeg" x1="150" y1="0" x2="450" y2="0" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0" stop-color="#9E141C"/><stop offset="0.34" stop-color="#E8452F"/>' +
      '<stop offset="0.7" stop-color="#C41E26"/><stop offset="1" stop-color="#84101A"/></linearGradient>' +
      '<linearGradient id="tubeb" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#FFF6E2"/><stop offset="1" stop-color="#EFD3A0"/></linearGradient>' +
      '<radialGradient id="tubeglow" cx="50%" cy="50%" r="50%">' +
      '<stop offset="0" stop-color="#FFC978" stop-opacity="0.5"/><stop offset="1" stop-color="#FFC978" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="scenebg" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#C3241F"/><stop offset="0.55" stop-color="#A8181F"/><stop offset="1" stop-color="#7C0B1A"/></linearGradient></defs>' +
      '<rect width="600" height="1067" fill="url(#scenebg)"/>' +
      '<g opacity="0.08" fill="#FFE9A8">' +
      '<path d="M 300,760 L 60,-60 L 150,-60 Z"/><path d="M 300,760 L 250,-60 L 350,-60 Z"/>' +
      '<path d="M 300,760 L 460,-60 L 540,-60 Z"/></g>' +
      '<circle cx="300" cy="360" r="196" fill="url(#tubeglow)"/>' +
      '<g opacity="0.16"><circle cx="300" cy="360" r="132" fill="none" stroke="#FFE9A8" stroke-width="4"/>' +
      '<text x="300" y="424" text-anchor="middle" font-family="MaShan, serif" font-size="172" fill="#FFE9A8">羊</text></g>' +
      sparks +
      '<ellipse cx="300" cy="1000" rx="168" ry="30" fill="#4A0710" opacity="0.5"/>' +
      '<path d="M 150,700 L 150,980 Q 150,1006 300,1006 Q 450,1006 450,980 L 450,700 Z" fill="url(#tubeg)"/>' +
      '<rect x="150" y="856" width="300" height="52" fill="url(#tubeb)" opacity="0.94"/>' +
      '<rect x="150" y="856" width="300" height="7" fill="#B8720F" opacity="0.45"/>' +
      '<rect x="150" y="901" width="300" height="7" fill="#B8720F" opacity="0.45"/>' +
      '<text x="300" y="806" text-anchor="middle" font-family="MaShan, serif" font-size="74" fill="#FFE9C4" opacity="0.96" letter-spacing="10">好运签</text>' +
      '<g opacity="0.8">' +
      '<path d="M 210,940 q 26,-18 52,-5 q 21,12 12,31 q -8,15 -22,4 q -11,-8 0,-17" fill="none" stroke="#E8B24C" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M 330,948 q 26,-18 52,-5 q 21,12 12,31 q -8,15 -22,4 q -11,-8 0,-17" fill="none" stroke="#E8B24C" stroke-width="4.5" stroke-linecap="round" opacity="0.8"/></g>' +
      '<ellipse cx="300" cy="700" rx="150" ry="46" fill="#E8B24C"/>' +
      '<ellipse cx="300" cy="700" rx="128" ry="34" fill="#4A0710"/>' +
      slips +
      '<path d="M 150,700 A 150,46 0 0 0 450,700" fill="none" stroke="#E8B24C" stroke-width="10" stroke-linecap="round"/>' +
      '</svg>';
  }

  /* ---------- 粒子 ---------- */
  let parts = [], raf = null, ctx = null, dpr = 1;
  function sizeFx() {
    const r = stage.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    fx.width = r.width * dpr; fx.height = r.height * dpr;
    fx.style.width = r.width + 'px'; fx.style.height = r.height + 'px';
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function burst(cx, cy, n2, colors, spread) {
    if (reduce) return;
    for (let i = 0; i < n2; i++) {
      const a = Math.random() * Math.PI * 2, v = 2 + Math.random() * 7;
      parts.push({
        x: cx, y: cy, vx: Math.cos(a) * v * spread, vy: Math.sin(a) * v * spread - 4,
        w: 3 + Math.random() * 6, h: 4 + Math.random() * 8,
        rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.5,
        c: colors[(Math.random() * colors.length) | 0], life: 1
      });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function tick() {
    if (!ctx) { raf = null; return; }
    ctx.clearRect(0, 0, fx.width / dpr, fx.height / dpr);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.vy += 0.3; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 0.018;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    raf = parts.length ? requestAnimationFrame(tick) : null;
  }

  /* ---------- 抽签 ---------- */
  function pick(a) { return a[(Math.random() * a.length) | 0]; }

  function makeDraw() {
    const theme = pick(LUCK.themes);
    const grade = Math.random() < 0.58 ? LUCK.grades[0] : LUCK.grades[1];
    const inp = document.getElementById('nickInput');
    const nick = inp ? inp.value.trim() : '';
    return {
      theme: theme, grade: grade,
      word: pick(theme.words), wish: pick(theme.wishes),
      nick: nick,
      title: LUCK.title, seed: (Math.random() * 4294967295) >>> 0
    };
  }

  function slipEl(d) {
    const el = document.createElement('div');
    el.className = 'slip';
    el.innerHTML = '<div class="slip-inner">' +
      '<div class="slip-face slip-front"></div>' +
      '<div class="slip-face slip-back"><span>' + d.grade + '</span></div></div>';
    return el;
  }

  function runDraw() {
    if (busy) return;
    busy = true;
    drawBtn.disabled = true;
    drawBtn.querySelector('span').textContent = '摇签中…';
    saveBtn.hidden = true; againBtn.hidden = true;
    card.hidden = true;
    tubeScene.classList.remove('gone');
    tubeScene.classList.remove('shaking');
    slot.classList.remove('show');
    slot.innerHTML = '';
    tip.textContent = '签筒摇起来了……';

    const d = makeDraw();
    const rect = stage.getBoundingClientRect();
    const cx = rect.width / 2, cy = rect.height * 0.74;

    setTimeout(function () {
      tubeScene.classList.add('shaking');
      burst(cx, cy, 26, ['#FFE9A8', '#F3C048', '#FF7FA0'], 0.7);
    }, 60);

    setTimeout(function () {
      tubeScene.classList.remove('shaking');
      const el = slipEl(d);
      stage.appendChild(el);
      requestAnimationFrame(function () { el.classList.add('rise'); });
      burst(cx, cy - 40, 30, ['#FFE9A8', '#F3C048', '#FFF1D2'], 1);
      tip.textContent = '一支签正在升起……';
    }, reduce ? 120 : 900);

    setTimeout(function () {
      const el = stage.querySelector('.slip');
      if (el) el.classList.add('flip');
      const r = stage.getBoundingClientRect();
      burst(r.width / 2, r.height * 0.42, 46, ['#FFE9A8', '#F3C048', '#FF7FA0', '#FFF1D2'], 1.3);
    }, reduce ? 200 : 1500);

    setTimeout(function () {
      const el = stage.querySelector('.slip');
      if (el) { el.classList.add('gone'); setTimeout(function () { el.remove(); }, 520); }
      tubeScene.classList.add('gone');
      render(d);
    }, reduce ? 320 : 2050);
  }

  function render(d) {
    current = d;
    slot.innerHTML = ART.poster(d);
    requestAnimationFrame(function () { slot.classList.add('show'); });

    $('#themeTag').textContent = d.theme.tag;
    $('#themeTag').style.background = d.theme.accent2;
    $('#themeTag').style.color = d.theme.deep;
    try {
      var cv = SHEEP.randomVariant(ART.rng(d.seed), d.theme);
      var cn = document.getElementById('charName');
      if (cn) cn.textContent = cv.charName;
    } catch (e) {}
    $('#gradeStamp').textContent = d.grade;
    $('#gradeStamp').style.color = d.theme.deep;
    $('#gradeStamp').style.borderColor = d.theme.deep;
    $('#themeName').textContent = d.theme.name;
    const nt = document.getElementById('nickTag');
    if (nt) {
      if (d.nick) { nt.hidden = false; nt.textContent = '致 ' + d.nick; }
      else { nt.hidden = true; }
    }
    $('#wordLine').textContent = d.word;
    $('#wishLine').textContent = d.wish;
    card.hidden = false;
    card.style.setProperty('--ac', d.theme.accent);
    const emptyCard = document.getElementById('emptyCard');
    if (emptyCard) emptyCard.hidden = true;

    drawn++;
    seen[d.theme.id] = (seen[d.theme.id] || 0) + 1;
    tip.textContent = '已抽出 ' + drawn + ' 支 · 共 336 种好签组合';
    saveBtn.hidden = false; againBtn.hidden = false;
    busy = false;
    drawBtn.disabled = false;
    drawBtn.querySelector('span').textContent = '再摇一支 · 换换手气';

    const empty = chips.querySelector('.empty');
    if (empty) empty.remove();
    const pre = chips.querySelector('.chip.pending[data-theme="' + d.theme.id + '"]');
    if (pre) {
      pre.className = 'chip got fresh';
      pre.style.background = d.theme.accent2;
      pre.style.borderColor = d.theme.accent;
      pre.style.color = d.theme.deep;
      pre.innerHTML = d.theme.name + '<i>' + d.grade + ' · ' + seen[d.theme.id] + '</i>';
    }
    chipCount.textContent = drawn;
    updateProgress();

    const r = stage.getBoundingClientRect();
    setTimeout(function () { burst(r.width / 2, r.height * 0.34, 34, ['#FFE9A8', '#F3C048', '#FF7FA0'], 1.1); }, 260);
  }

  /* ---------- 导出 PNG ---------- */
  function download(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  async function exportPNG() {
    const svgEl = slot.querySelector('svg');
    if (!svgEl) return;
    saveBtn.disabled = true;
    saveBtn.textContent = '正在生成…';
    try {
      await document.fonts.ready;
      const clone = svgEl.cloneNode(true);
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      clone.setAttribute('width', '1080');
      clone.setAttribute('height', '1920');
      const st = clone.querySelector('style');
      if (st) st.parentNode.removeChild(st);
      const fs = document.createElementNS('http://www.w3.org/2000/svg', 'style');
      fs.textContent = (window.FONT_CSS || '');
      clone.insertBefore(fs, clone.firstChild);

      const src = new XMLSerializer().serializeToString(clone);
      const blob = new Blob([src], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      await new Promise(function (res, rej) {
        img.onload = res; img.onerror = rej; img.src = url;
      });
      const c = document.createElement('canvas');
      c.width = 1080; c.height = 1920;
      const g = c.getContext('2d');
      g.drawImage(img, 0, 0, 1080, 1920);
      URL.revokeObjectURL(url);
      const png = await new Promise(function (res) { c.toBlob(res, 'image/png'); });
      download(png, '2027羊年好运签-' + current.grade + '-' + current.word +
        (current.nick ? '-致' + current.nick : '') + '.png');
      tip.textContent = '海报已保存，去分享你的好运吧';
    } catch (e) {
      tip.textContent = '保存失败，请长按图片保存或重试';
    }
    saveBtn.disabled = false;
    saveBtn.textContent = '保存海报';
  }

  /* ---------- 页面背景：祥云与金粉 ---------- */
  var CLOUD_PATH = 'M -74,16 C -92,16 -94,-6 -76,-14 C -78,-38 -50,-50 -33,-39 C -24,-60 8,-62 18,-41 ' +
    'C 37,-53 62,-40 60,-17 C 79,-15 85,6 70,14 C 74,30 54,36 39,27 C 26,38 0,36 -10,23 ' +
    'C -25,34 -50,32 -56,17 C -62,23 -69,20 -74,16 Z';

  function buildBackdrop() {
    var wrap = document.getElementById('bgClouds');
    if (!wrap) return;
    ['c1', 'c2', 'c3'].forEach(function (cls) {
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '-100 -70 190 115');
      svg.setAttribute('class', cls);
      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', CLOUD_PATH);
      path.setAttribute('fill', '#FFE9C4');
      svg.appendChild(path);
      wrap.appendChild(svg);
    });
    var sp = document.getElementById('bgSparks');
    if (!sp) return;
    for (var i = 0; i < 46; i++) {
      var d = document.createElement('i');
      var s = 2 + Math.random() * 4;
      d.style.left = (Math.random() * 100).toFixed(2) + '%';
      d.style.top = (Math.random() * 100).toFixed(2) + '%';
      d.style.width = s.toFixed(1) + 'px';
      d.style.height = s.toFixed(1) + 'px';
      d.style.animationDelay = (Math.random() * 5).toFixed(2) + 's';
      d.style.animationDuration = (3 + Math.random() * 3).toFixed(2) + 's';
      sp.appendChild(d);
    }
  }

  function buildTicker() {
    var track = document.getElementById('tickerTrack');
    if (!track) return;
    var words = [];
    LUCK.themes.forEach(function (t) {
      t.wishes.forEach(function (w, i) { if (i % 2 === 0) words.push(w); });
    });
    var line = words.slice(0, 16).join('　·　');
    track.innerHTML = '<span>' + line + '</span><span>' + line + '</span>';
  }

  function updateProgress() {
    var got = chips.querySelectorAll('.chip.got').length;
    var bar = document.getElementById('progressBar');
    if (bar) bar.style.width = (got / LUCK.themes.length * 100) + '%';
  }

  /* ---------- 初始化 ---------- */
  function init() {
    if (window.EVIJA_SIG) {
      document.querySelectorAll('img[data-sig]').forEach(function (img) { img.src = window.EVIJA_SIG; });
    }
    if (window.FONT_CSS) {
      const st = document.createElement('style');
      st.textContent = window.FONT_CSS;
      document.head.appendChild(st);
    }
    buildBackdrop();
    buildTicker();
    tubeScene.innerHTML = tubeSVG();
    LUCK.themes.forEach(function (t) {
      const c = document.createElement('span');
      c.className = 'chip pending';
      c.dataset.theme = t.id;
      c.style.background = 'rgba(255,244,224,.07)';
      c.style.borderColor = 'rgba(232,178,76,.3)';
      c.style.color = 'rgba(255,233,168,.55)';
      c.innerHTML = t.name + '<i>' + t.tag + '</i>';
      chips.appendChild(c);
    });
    ctx = fx.getContext('2d');
    sizeFx();
    window.addEventListener('resize', sizeFx);
    const nickInput = document.getElementById('nickInput');
    if (nickInput) {
      nickInput.addEventListener('input', function () {
        if (busy) return;
        tip.textContent = nickInput.value.trim()
          ? '称呼已改 · 再抽一次，海报上会带上您的称呼'
          : '共 336 种好签组合 · 每支签都是为你现抽的';
      });
    }
    drawBtn.addEventListener('click', runDraw);
    againBtn.addEventListener('click', runDraw);
    saveBtn.addEventListener('click', exportPNG);
    slot.addEventListener('click', function (e) {
      if (e.target.closest('#saveBtn')) return;
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* 分享链接可直接开抽：?auto=1 */
  if (/[?&]auto=1/.test(location.search)) setTimeout(runDraw, 260);
})();
