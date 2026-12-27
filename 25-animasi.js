/* Animasi watak: langkah kaki, hayunan tangan, lari berdebu, nafas, kesan marah & kena prank */
(() => {
  const TAU = Math.PI * 2, M = new WeakMap();
  const E = (x, y, a, b, w, r = 0) => { X.fillStyle = w; X.beginPath(); X.ellipse(x, y, a, b, r, 0, TAU); X.fill(); };
  const had = (v, a, b) => Math.max(a, Math.min(b, v));

  function gerak(o) {
    const now = performance.now();
    let s = M.get(o);
    if (!s) M.set(o, (s = { x: o.x, y: o.y, p: 0, k: 0, v: 0, t: -999, last: now }));
    const dt = now - s.last;
    if (dt > 4) {
      const d = Math.hypot(o.x - s.x, o.y - s.y), ada = d > 0.05 && d < 40;
      const u = Math.min(1, dt / 110);
      if (ada) { s.t = now; s.p += d * (0.098 - 0.028 * had((s.v - 0.11) / 0.04, 0, 1)); } /* satu kitaran: ~64px jalan, ~90px lari */
      s.v += ((ada ? d / Math.min(dt, 60) : 0) - s.v) * u;
      s.k += ((now - s.t < 110 ? 1 : 0) - s.k) * u;
      s.x = o.x; s.y = o.y; s.last = now;
    }
    const lari = had((s.v - 0.11) / 0.04, 0, 1) * s.k;
    return { p: s.p, k: s.k, lari, l: Math.sin(s.p) * s.k, h: Math.abs(Math.cos(s.p)) * s.k, nafas: Math.sin(now / 460) * (1 - s.k) };
  }

  /* dalam koordinat badan (hadap +x). Kaki yang memijak nampak lebih lama, bukan berayun laju */
  function kaki(g, sisi, langkah, rx, ry, seluar) {
    const ayun = (Math.asin(Math.sin(g.p) * 0.96) / 1.287) * g.k;
    for (const a of [-1, 1]) {
      const x = a * ayun * langkah, y = a * sisi;
      X.strokeStyle = seluar; X.lineWidth = ry * 1.9; X.lineCap = "round";
      X.beginPath(); X.moveTo(0, y * 0.85); X.lineTo(x, y); X.stroke();
      E(x + 2, y, rx, ry, "#1d1a1c"); /* kasut */
    }
  }
  const gelap = (w, f) => /^#[0-9a-f]{6}$/i.test(w) ? "#" + [1, 3, 5].map((i) => Math.round(parseInt(w.substr(i, 2), 16) * f).toString(16).padStart(2, "0")).join("") : "#3b2f45";
  function debu(g, jarak) {
    if (g.lari < 0.25 || window.LOWQ) return;
    for (let i = 0; i < 3; i++) {
      const u = (g.p / TAU + i / 3) % 1;
      E(-jarak - u * 18, (i - 1) * 5 * (0.4 + u), 2 + u * 4, 2 + u * 4, "rgba(214,200,170," + 0.5 * (1 - u) * g.lari + ")");
    }
  }
  /* tangan dilukis oleh badan sebagai bulatan kecil di sisi; anjak ikut hayunan */
  function hayun(anjak, lukis) {
    const A = X.arc;
    X.arc = function (x, y, r, ...a) { if (r <= 3.2 && Math.abs(y) >= 9) x += y < 0 ? anjak : -anjak; return A.call(this, x, y, r, ...a); };
    try { lukis(); } finally { X.arc = A; }
  }
  function badan(g, sisi, langkah, seluar, lukis) {
    X.save();
    if (!window.LOWQ) E(1, 2, 9, 11, "rgba(0,0,0,.18)");
    debu(g, 10);
    if (g.k > 0.02) kaki(g, sisi, langkah * (1 + g.lari * 0.3), 4, 2.8, seluar);
    X.translate(g.lari * 2.2, 0);                 /* condong bila lari */
    X.rotate(g.l * (0.05 + g.lari * 0.04));       /* bahu berpusing */
    const q = 1 + g.h * (0.012 + g.lari * 0.025) + g.nafas * 0.022;
    X.scale(q, q);
    hayun(g.l * (3 + g.lari * 2.5), lukis);
    X.restore();
  }

  function bintang(x, y, r, w) {
    X.fillStyle = w; X.strokeStyle = "#8a5a00"; X.lineWidth = 1; X.beginPath();
    for (let i = 0; i < 10; i++) { const a = (i * TAU) / 10 - TAU / 4, q = i % 2 ? r * 0.45 : r; X.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    X.closePath(); X.fill(); X.stroke();
  }
  function urat(x, y, s) { /* tanda marah */
    X.strokeStyle = "#ff1744"; X.lineWidth = 2.4; X.lineCap = "round";
    for (let i = 0; i < 4; i++) {
      X.save(); X.translate(x, y); X.rotate((i * TAU) / 4); X.scale(s, s);
      X.beginPath(); X.moveTo(1.8, 6); X.quadraticCurveTo(2, 2, 6, 1.8); X.stroke(); X.restore();
    }
  }

  const pb = tpPlBody, nb = tpNPBody, t0 = drawT, n0 = drawNP;
  tpPlBody = function (...a) { badan(gerak(pl), 5.5, 11.5, "#4b4a50", () => pb.apply(this, a)); };
  tpNPBody = function (n, tua, ...a) { badan(gerak(n), 5, 10.5, tua ? gelap(n.c, 0.45) : "#2f4a34", () => nb.call(this, n, tua, ...a)); };
  drawT = function (...a) {
    const g = gerak(T), t = performance.now() / 1000;
    X.save();
    X.translate(T.x, T.y); X.rotate(T.a || 0);
    debu(g, 17);
    if (g.k > 0.02) kaki(g, 6.5, 17.5 * (1 + g.lari * 0.15), 5, 4, "#4a1d66"); /* seluar ungu gelap */
    X.rotate(-(T.a || 0));
    X.rotate(g.l * 0.03);
    const q = 1 + g.h * (0.02 + g.lari * 0.03) + g.nafas * 0.018;
    X.scale(q, q); X.translate(-T.x, -T.y);
    t0.apply(this, a);
    X.restore();
    X.save();
    if (T.st == "reaksi")
      for (let i = 0; i < 3; i++) { const u = t * 4 + (i * TAU) / 3; bintang(T.x + Math.cos(u) * 17, T.y - 24 + Math.sin(u) * 5, 5.5, "#ffd600"); }
    else if (T.st == "kejar") {
      urat(T.x + 15, T.y - 17, 1 + Math.sin(t * 12) * 0.18);
      for (let i = 0; i < 2; i++) { const u = (t * 1.8 + i / 2) % 1; E(T.x - 14 - u * 8, T.y - 14 - u * 14, 2 + u * 4, 2 + u * 4, "rgba(255,255,255," + 0.8 * (1 - u) + ")"); }
    }
    X.restore();
  };
  /* penanda lembut untuk murid yang boleh dicari (ganti gegelung merah) */
  drawNP = function (...a) {
    const t = performance.now() / 1000;
    X.save();
    if (!window.LOWQ) NP.forEach((n) => { if (n.f == pl.fl && n.al > 0) { const u = 1 + Math.sin(t * 4) * 0.1; E(n.x, n.y, 16 * u, 16 * u, "rgba(255,213,79,.22)"); } });
    X.restore();
    n0.apply(this, a);
    X.save();
    X.lineJoin = "round";
    NP.forEach((n) => {
      if (n.f != pl.fl || !(n.al > 0)) return;
      const y = n.y - 24 + Math.sin(t * 5 + n.x) * 2.5;
      X.beginPath(); X.moveTo(n.x - 6, y - 7); X.lineTo(n.x + 6, y - 7); X.lineTo(n.x, y); X.closePath();
      X.strokeStyle = "#4e342e"; X.lineWidth = 2.5; X.stroke(); X.fillStyle = "#ffd54f"; X.fill();
    });
    X.restore();
  };
  /* subtitle cutscene ialah perbualan: kekalkan emoji biasa */
  const w0 = wrap;
  wrap = function (t, x, y, mw, lh, sz, c) {
    const cakap = x === 200 && c === "#222" && window.LUKIS;
    if (cakap) LUKIS.biasa++;
    try { return w0.apply(this, arguments); } finally { if (cakap) LUKIS.biasa--; }
  };
})();
