/* Animasi jalan/lari/marah/kena prank + ikon lukisan ganti emoji */
(() => {
  const TAU = Math.PI * 2, M = new WeakMap();
  const P = CanvasRenderingContext2D.prototype, asal = P.fillText;
  const E = (c, x, y, a, b, w) => { c.fillStyle = w; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); c.fill(); };
  const G = (c, w, pts) => { c.fillStyle = w; c.beginPath(); pts.forEach((p, i) => c[i ? "lineTo" : "moveTo"](p[0], p[1])); c.closePath(); c.fill(); };
  const L = (c, w, t, pts) => { c.strokeStyle = w; c.lineWidth = t; c.lineCap = "round"; c.beginPath(); pts.forEach((p, i) => c[i ? "lineTo" : "moveTo"](p[0], p[1])); c.stroke(); };
  const muka = (c, w, mata, mulut) => { E(c, 50, 50, 42, 42, w); mata(); mulut(); };
  const mata = (c) => () => { E(c, 35, 40, 6, 8, "#222"); E(c, 65, 40, 6, 8, "#222"); };
  const star = (c, x, y, r, w) => G(c, w, [...Array(8)].map((_, i) => { const a = (i * TAU) / 8, q = i % 2 ? r / 3 : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }));
  const I = {
    "😱": (c) => muka(c, "#ffd54f", mata(c), () => E(c, 50, 68, 12, 17, "#5d1a1a")),
    "😡": (c) => muka(c, "#ef5350", mata(c), () => { L(c, "#222", 6, [[24, 26], [43, 36]]); L(c, "#222", 6, [[76, 26], [57, 36]]); L(c, "#222", 6, [[36, 74], [50, 65], [64, 74]]); }),
    "🤣": (c) => muka(c, "#ffd54f", () => { L(c, "#222", 5, [[27, 35], [43, 42], [27, 49]]); L(c, "#222", 5, [[73, 35], [57, 42], [73, 49]]); }, () => E(c, 50, 68, 20, 13, "#5d1a1a")),
    "😵": (c) => muka(c, "#ffd54f", () => [35, 65].forEach((x) => { L(c, "#222", 5, [[x - 8, 32], [x + 8, 48]]); L(c, "#222", 5, [[x + 8, 32], [x - 8, 48]]); }), () => E(c, 50, 70, 10, 9, "#5d1a1a")),
    "👀": (c) => [30, 70].forEach((x) => { E(c, x, 50, 18, 24, "#fff"); E(c, x + 5, 54, 8, 10, "#222"); }),
    "🔥": (c) => { G(c, "#f4511e", [[50, 5], [72, 35], [80, 25], [86, 65], [68, 92], [32, 92], [14, 65], [28, 30], [38, 45]]); E(c, 50, 72, 17, 20, "#ffca28"); },
    "💨": (c) => [[30, 35, 14], [55, 50, 22], [28, 66, 16], [78, 62, 13]].forEach((a) => E(c, a[0], a[1], a[2], a[2], "#cfd8dc")),
    "✨": (c) => { star(c, 40, 55, 36, "#ffeb3b"); star(c, 76, 25, 20, "#fff59d"); },
    "🔒": (c) => { L(c, "#b0bec5", 10, [[30, 50], [30, 22], [50, 12], [70, 22], [70, 50]]); G(c, "#ffb300", [[18, 45], [82, 45], [82, 90], [18, 90]]); E(c, 50, 66, 7, 10, "#4e342e"); },
    "🔑": (c) => { L(c, "#ffc107", 11, [[45, 50], [92, 50], [92, 68]]); L(c, "#ffc107", 11, [[72, 50], [72, 66]]); E(c, 28, 50, 22, 22, "#ffc107"); E(c, 28, 50, 9, 9, "#5d4037"); },
    "🪙": (c) => { E(c, 50, 50, 40, 40, "#f9a825"); E(c, 50, 50, 30, 30, "#ffd54f"); star(c, 50, 50, 22, "#f9a825"); },
    "🏆": (c) => { L(c, "#ffb300", 7, [[28, 20], [10, 28], [32, 50]]); L(c, "#ffb300", 7, [[72, 20], [90, 28], [68, 50]]); G(c, "#ffc107", [[24, 10], [76, 10], [68, 50], [50, 62], [32, 50]]); G(c, "#ffa000", [[44, 58], [56, 58], [58, 78], [72, 90], [28, 90], [42, 78]]); },
    "💖": (c) => { E(c, 32, 36, 22, 22, "#ec407a"); E(c, 68, 36, 22, 22, "#ec407a"); G(c, "#ec407a", [[12, 46], [50, 34], [88, 46], [50, 90]]); },
    "👻": (c) => { E(c, 50, 42, 32, 34, "#eceff1"); G(c, "#eceff1", [[18, 42], [82, 42], [82, 92], [66, 78], [50, 92], [34, 78], [18, 92]]); mata(c)(); },
    "⏰": (c) => { E(c, 22, 20, 14, 14, "#e53935"); E(c, 78, 20, 14, 14, "#e53935"); E(c, 50, 54, 38, 38, "#e53935"); E(c, 50, 54, 29, 29, "#fff"); L(c, "#222", 6, [[50, 34], [50, 54], [66, 62]]); },
    "📍": (c) => { G(c, "#e53935", [[24, 45], [76, 45], [50, 95]]); E(c, 50, 36, 30, 30, "#e53935"); E(c, 50, 36, 11, 11, "#fff"); },
    "✅": (c) => { G(c, "#43a047", [[10, 10], [90, 10], [90, 90], [10, 90]]); L(c, "#fff", 13, [[26, 52], [44, 70], [76, 30]]); },
    "⚠": (c) => { G(c, "#ffc107", [[50, 8], [96, 90], [4, 90]]); L(c, "#222", 9, [[50, 38], [50, 62]]); E(c, 50, 76, 6, 6, "#222"); },
    "🐟": (c) => { G(c, "#29b6f6", [[66, 50], [95, 25], [95, 75]]); E(c, 42, 50, 36, 23, "#29b6f6"); E(c, 24, 44, 5, 5, "#222"); },
    "🐈": (c) => { const t = performance.now() / 110, k = Math.sin(t) * 9;
      L(c, "#ef8f3a", 9, [[24, 58], [8, 42], [14 + k / 2, 24]]);
      [[32, k], [44, -k], [60, -k], [72, k]].forEach((a) => L(c, "#d9772a", 8, [[a[0], 66], [a[0] + a[1], 88]]));
      E(c, 48, 60, 30, 18, "#ef8f3a"); E(c, 74, 40, 20, 18, "#ef8f3a");
      G(c, "#ef8f3a", [[56, 32], [60, 10], [72, 26]]); G(c, "#ef8f3a", [[76, 25], [90, 10], [92, 34]]);
      E(c, 69, 38, 3, 4, "#222"); E(c, 83, 38, 3, 4, "#222"); },
  };
  const R = (c, w, x, y, a, b) => { c.fillStyle = w; c.fillRect(x, y, a, b); };
  const buku = (w) => (c) => { R(c, w, 18, 10, 64, 80); R(c, "#fff", 28, 22, 44, 58); [34, 48, 62].forEach((y) => L(c, "#90a4ae", 5, [[34, y], [66, y]])); };
  Object.assign(I, {
    "📋": buku("#8d6e63"), "📝": buku("#ffb300"), "📖": buku("#1e88e5"),
    "🏃": (c) => { E(c, 62, 18, 13, 13, "#f1c27d"); L(c, "#1e88e5", 14, [[56, 34], [44, 58]]); L(c, "#263238", 10, [[44, 58], [66, 70], [62, 92]]); L(c, "#263238", 10, [[44, 58], [30, 78], [10, 76]]); L(c, "#f1c27d", 8, [[26, 40], [52, 38], [72, 56], [88, 50]]); },
    "🪜": (c) => { L(c, "#a1662f", 9, [[28, 6], [20, 94]]); L(c, "#a1662f", 9, [[72, 6], [80, 94]]); [24, 44, 64, 82].forEach((y) => L(c, "#c88a4a", 7, [[26, y], [74, y]])); },
    "🟢": (c) => E(c, 50, 50, 38, 38, "#43a047"),
    "🧴": (c) => { R(c, "#eceff1", 40, 6, 20, 18); R(c, "#26a69a", 26, 24, 48, 70); R(c, "#fff", 34, 46, 32, 24); },
    "❄": (c) => [0, 1, 2].forEach((i) => { const a = (i * Math.PI) / 3, x = Math.cos(a) * 40, y = Math.sin(a) * 40; L(c, "#81d4fa", 9, [[50 - x, 50 - y], [50 + x, 50 + y]]); }),
    "💾": (c) => { R(c, "#3949ab", 10, 10, 80, 80); R(c, "#cfd8dc", 28, 10, 44, 28); R(c, "#fff", 22, 52, 56, 38); },
    "🏫": (c) => { R(c, "#ffcc80", 10, 42, 80, 50); G(c, "#c62828", [[4, 44], [50, 8], [96, 44]]); R(c, "#5d4037", 42, 64, 16, 28); [20, 66].forEach((x) => R(c, "#4fc3f7", x, 54, 14, 14)); },
    "🎁": (c) => { R(c, "#e53935", 14, 36, 72, 56); R(c, "#ffca28", 43, 36, 14, 56); L(c, "#ffca28", 8, [[50, 34], [30, 12], [26, 30], [50, 34], [70, 12], [74, 30], [50, 34]]); },
    "🎯": (c) => ["#e53935", "#fff", "#e53935", "#fff", "#e53935"].forEach((w, i) => E(c, 50, 50, 44 - i * 9, 44 - i * 9, w)),
    "💦": (c) => [[28, 40], [55, 62], [76, 30]].forEach(([x, y]) => { E(c, x, y + 10, 12, 12, "#29b6f6"); G(c, "#29b6f6", [[x - 11, y + 6], [x, y - 20], [x + 11, y + 6]]); }),
    "🎄": (c) => { R(c, "#6d4c41", 42, 78, 16, 18); [[8, 40, 30], [28, 62, 36], [48, 82, 42]].forEach(([a, b, w]) => G(c, "#2e7d32", [[50, a], [50 + w, b], [50 - w, b]])); star(c, 50, 10, 14, "#ffeb3b"); },
    "📢": (c) => { G(c, "#ef5350", [[10, 38], [70, 10], [70, 82], [10, 60]]); R(c, "#b0bec5", 24, 60, 14, 30); L(c, "#ffca28", 6, [[80, 30], [94, 22]]); L(c, "#ffca28", 6, [[80, 60], [94, 68]]); },
    "⬆": (c) => G(c, "#fff", [[50, 6], [90, 50], [64, 50], [64, 94], [36, 94], [36, 50], [10, 50]]),
    "⬇": (c) => G(c, "#fff", [[50, 94], [90, 50], [64, 50], [64, 6], [36, 6], [36, 50], [10, 50]]),
    "💡": (c) => { E(c, 50, 40, 30, 30, "#ffeb3b"); R(c, "#ffeb3b", 38, 56, 24, 18); R(c, "#90a4ae", 36, 74, 28, 18); },
    "🚨": (c) => { E(c, 50, 58, 30, 36, "#e53935"); R(c, "#455a64", 12, 72, 76, 20); L(c, "#ffca28", 7, [[50, 4], [50, 14]]); L(c, "#ffca28", 7, [[14, 22], [24, 30]]); L(c, "#ffca28", 7, [[86, 22], [76, 30]]); },
    "😳": (c) => muka(c, "#ffd54f", mata(c), () => { E(c, 26, 60, 11, 7, "#ef5350"); E(c, 74, 60, 11, 7, "#ef5350"); L(c, "#222", 5, [[40, 72], [60, 72]]); }),
    "🤢": (c) => muka(c, "#9ccc65", mata(c), () => L(c, "#33691e", 6, [[30, 72], [40, 64], [50, 72], [60, 64], [70, 72]])),
  });

  const bersih = (s) => String(s).replace(/\uFE0F/g, "").trim();
  P.fillText = function (s, x, y, m) {
    const f = I[bersih(s)];
    if (!f) return m === undefined ? asal.call(this, s, x, y) : asal.call(this, s, x, y, m);
    const n = parseFloat((this.font.match(/([\d.]+)px/) || [0, 16])[1]) * 1.1,
      al = this.textAlign, bl = this.textBaseline;
    this.save();
    this.translate(x - (al == "center" ? n / 2 : al == "right" || al == "end" ? n : 0), y - n * (bl == "middle" ? 0.5 : bl == "top" ? 0 : 0.85));
    this.scale(n / 100, n / 100);
    f(this);
    this.restore();
  };

  /* emoji dalam butang/menu (DOM). Dialog dibiarkan. */
  const url = {}, re = new RegExp("(" + Object.keys(I).join("|") + ")\\uFE0F?", "u");
  const ikon = (e) => { if (!url[e]) { const c = document.createElement("canvas"); c.width = c.height = 100; I[e](c.getContext("2d")); url[e] = c.toDataURL(); }
    const i = new Image(); i.src = url[e]; i.alt = e; i.style.cssText = "width:1.15em;height:1.15em;vertical-align:-.2em"; return i; };
  const tukar = (t) => {
    const p = t.parentElement;
    if (!p || p.closest('script,style,option,textarea,[id*="dlg" i],[id*="dial" i],[class*="dlg" i],[class*="dial" i],[class*="bubble" i]')) return;
    const a = t.data.split(re);
    if (a.length > 1) t.replaceWith(...a.map((s, i) => (i % 2 ? ikon(s) : s)));
  };
  const imbas = (n) => {
    if (n.nodeType == 3) return tukar(n);
    const w = document.createTreeWalker(n, 4), a = [];
    while (w.nextNode()) a.push(w.currentNode);
    a.forEach(tukar);
  };
  imbas(document.body);
  new MutationObserver((ms) => ms.forEach((m) => (m.type == "characterData" ? tukar(m.target) : m.addedNodes.forEach(imbas))))
    .observe(document.body, { childList: true, subtree: true, characterData: true });

  /* kaki & tangan berayun ikut pergerakan sebenar */
  function kaki(o, a, r, kasut) {
    const now = performance.now();
    let s = M.get(o);
    if (!s) M.set(o, (s = { x: o.x, y: o.y, p: 0, t: 0, v: 0 }));
    const d = Math.hypot(o.x - s.x, o.y - s.y);
    if (d > 0.05 && d < 40) { s.p += d * 0.22; s.t = now; s.v = d; }
    s.x = o.x; s.y = o.y;
    const jalan = now - s.t < 120, k = jalan ? Math.sin(s.p) * r : 0;
    X.save(); X.translate(o.x, o.y); X.rotate(a || 0);
    E(X, k, -r * 0.6, r * 0.6, r * 0.38, kasut); E(X, -k, r * 0.6, r * 0.6, r * 0.38, kasut);
    E(X, -k * 0.7, -r * 1.25, 3.5, 3.5, "#f1c27d"); E(X, k * 0.7, r * 1.25, 3.5, 3.5, "#f1c27d");
    if (jalan && s.v > 2.2) for (let i = 1; i < 4; i++) E(X, -r - i * 7, Math.sin(s.p + i) * 4, 5 - i, 5 - i, "rgba(220,220,220,.5)");
    X.restore();
  }
  const p0 = drawP, t0 = drawT, n0 = drawNP;
  drawP = function () { if (!pl.hid) kaki(pl, pl.dir, 10, "#263238"); p0(); };
  drawNP = function () {
    NP.forEach((n) => n.f == pl.fl && kaki(n, n.a, 9, "#37474f"));
    n0();
    const t = performance.now() / 1000;
    NP.forEach((n) => {
      if (n.f != pl.fl) return;
      const panggil = n.al > 0,
        gelak = !panggil && T.st == "reaksi" && T.fl == n.f && Math.hypot(T.x - n.x, T.y - n.y) < 250;
      if (!panggil && !gelak) return;
      const lompat = Math.abs(Math.sin(t * 9)) * 7;
      X.save(); X.translate(n.x, n.y - lompat);
      [-1, 1].forEach((d) => { const g = Math.sin(t * 16) * d * 4; L(X, "#f1c27d", 4, [[d * 8, 0], [d * 16 + g, -13]]); });
      if (panggil) [1, 2, 3].forEach((i) => { const r = 8 + ((t * 30 + i * 9) % 27); X.strokeStyle = "rgba(255,82,82,.8)"; X.lineWidth = 2; X.beginPath(); X.arc(0, 0, r, -2.2, -0.9); X.stroke(); });
      else { X.fillStyle = "#ffeb3b"; X.font = "bold 11px sans-serif"; X.textAlign = "center"; X.fillText("HAHA!", 0, -26); }
      X.restore();
    });
  };
  drawT = function () {
    kaki(T, T.a, 14, "#1a237e");
    t0();
    const t = performance.now() / 1000;
    if (T.st == "reaksi") for (let i = 0; i < 3; i++) star(X, T.x + Math.cos(t * 6 + i * 2.1) * 20, T.y - 26 + Math.sin(t * 6 + i * 2.1) * 6, 7, "#ffeb3b");
    else if (T.st == "kejar" || T.st == "curiga") { const q = 1 + Math.sin(t * 12) * 0.2; X.save(); X.translate(T.x + 18, T.y - 24); X.scale(q, q);
      [0, 1, 2, 3].forEach((i) => { X.rotate(Math.PI / 2); L(X, "#e53935", 3, [[3, 9], [3, 3], [9, 3]]); }); X.restore(); }
  };
})();
