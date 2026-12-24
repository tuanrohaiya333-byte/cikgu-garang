/* ===== BABAK KHAS: LEVEL 13 — MANDI JELO (level 84) ===== */
(() => {
  const N = 84,
    TUB = () => RH2.F.find((o) => o.n == "Tab Mandi 2");
  pranks[N] = T0("Mandi Jelo", "🍮", {
    wx: -999,
    wy: -999,
    txt: "EEEE!! APA YANG LEMBIK NI?! JELOOO!! 😱",
    em: "😱",
    re: "🍮",
  });
  const steps = [
    { l: "Ambil jelo", ic: "🍮", fl: 0, r: () => FL[0].F.find((o) => o.n == "Peti Sejuk"), f: () => zp("Jelo", "🍮") },
    {
      l: "Ambil sabun",
      ic: "🧼",
      fl: 1,
      r: () => RH2.F.find((o) => o.n == "Cermin dan Sink 1"),
      f: () => zp("Sabun", "🧼"),
    },
    {
      l: "Tuang jelo dalam bathtub",
      ic: "🍮",
      fl: 1,
      r: TUB,
      f: () => {
        buang("Jelo");
        tone(200, 0.3, "sine", 0.2, 90);
        toast("Jelo dah masuk! Sekarang tutup dengan sabun 🧼");
      },
    },
    {
      l: "Tutup jelo dengan sabun",
      ic: "🧼",
      fl: 1,
      r: TUB,
      f: () => {
        buang("Sabun");
        tone(700, 0.2, "sine", 0.15, 1200);
        toast("Buih sabun dah tutup jelo! Lari jauh 🏃");
      },
    },
  ];
  const buang = (n) => {
    pl.inv = pl.inv.filter((t) => !String(t).startsWith("z" + n + "|"));
    pl.sel = 0;
  };
  LV[N] = {
    ...LV[72],
    no: "Babak Khas: Level 13",
    n: "Mandi Jelo",
    p: N,
    ic: "🛁",
    fc: "😌",
    story: "Cikgu Salmah nak berendam dalam bathtub sebelah biliknya. Jom ganti air mandi dia dengan jelo!",
    obj: "Ambil JELO (Peti Sejuk, Dapur) + SABUN (Sink Bilik Air 1) → tuang jelo dalam BATHTUB (Bilik Air 2) → tutup dengan sabun → jauhkan diri!",
    s: steps.map((s) => stp(s.l, { x: -999, y: -999, w: 1, h: 1 }, s.ic, () => false)),
  };
  LV[N].storyA = LV[N].story;
  window.BKX = Object.assign({}, window.BKX, { [N]: { wtxt: "Jauhkan diri dari bilik air 🏃" } });
  let A = null,
    done = false;
  const O = (x, y, rx, ry, c) => {
    X.fillStyle = c;
    X.beginPath();
    X.ellipse(x, y, rx, ry, 0, 0, 7);
    X.fill();
  };
  const E = (t, x, y, z) => {
    X.font = z + "px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    X.fillText(t, x, y);
  };
  function jelo(t, goyang) {
    const k = TUB(),
      x = k.x + k.w / 2,
      y = k.y + k.h / 2,
      g = goyang ? Math.sin(t * 14) * 2 : Math.sin(t * 3) * 0.6;
    O(x, y, k.w / 2 - 3 + g, k.h / 2 - 3 - g, "rgba(236,64,122,.85)");
    O(x - k.w / 5 + g, y - 4, 6, 3, "rgba(255,255,255,.6)");
  }
  function buih(t) {
    const k = TUB();
    for (let i = 0; i < 60; i++) {
      const x = k.x + 6 + ((i * 0.618034) % 1) * (k.w - 12),
        y = k.y + 6 + ((i * 0.754877) % 1) * (k.h - 12);
      O(x + Math.sin(t * 2 + i) * 1.2, y, 5 + (i % 3) * 2, 5 + (i % 3) * 2, i % 3 ? "#fff" : "#e1f5fe");
    }
  }
  /* Cikgu pakai baju mandi (kepala ikut setting hijab/sanggul) */
  function robe(x, y, a, sz) {
    const b = tpTeachBody;
    tpTeachBody = () => {
      O(-2, 0, 12, 15, "#f48fb1");
      X.fillStyle = "#ec407a";
      X.fillRect(-11, -2, 19, 4);
      O(6, -13, 3.5, 3.5, "#f5cba7");
      O(6, 13, 3.5, 3.5, "#f5cba7");
    };
    try {
      CIKGU(x, y, a, sz);
    } finally {
      tpTeachBody = b;
    }
  }
  const Q = Math.PI / 2;
  const intro = [
    { v: "masuk", say: "Penatnya mengajar hari ni..." },
    { v: "tengok", say: "Nanti cikgu nak berendam lama-lama dalam bathtub ni. 🛁" },
    { v: "keluar", say: "Cikgu pergi ambil tuala dulu." },
  ];
  const akhir = [
    { v: "pintu", say: "(Pintu ditutup. Cikgu tukar baju mandi...)" },
    { v: "datang", say: "Wah, banyaknya buih! Cantik betul. 🫧" },
    { v: "rendam", say: "Ahhh... eh? Kenapa air ni lembik semacam?" },
    { v: "jelo", say: "EEEE!! JELO?! Satu badan cikgu melekit!! 😱" },
    { v: "marah", say: "SIAPA ISI BATHTUB CIKGU DENGAN JELO?! 😡" },
  ];
  function begin(list, fin) {
    A = { list, i: 0, t: 0, all: 0, fin };
    st = "cs";
  }
  function next() {
    if (!A) return;
    A.t = 0;
    if (++A.i >= A.list.length) {
      const f = A.fin;
      A = null;
      st = "play";
      f();
    } else {
      if (A.list[A.i].v == "jelo") {
        tone(180, 0.5, "sine", 0.3, 70);
        shk = 12;
      } else tone(620, 0.12, "triangle", 0.14, 760);
    }
  }
  const mine = () => st == "cs" && A && lv == N;
  const _dr = draw;
  draw = function () {
    if (!mine()) return _dr.apply(this, arguments);
    A.t += FDT;
    A.all += FDT;
    const s = A.list[A.i],
      t = A.all,
      v = s.v,
      u = Math.min(1, A.t / 1.8),
      k = TUB(),
      cx = k.x + k.w / 2,
      cy = k.y + k.h / 2;
    /* lukis peta tingkat 2 tanpa watak, lepas tu zoom ke Bilik Air 2 */
    const o = { fl: pl.fl, x: pl.x, y: pl.y },
      o2 = { x: T.x, y: T.y, fl: T.fl },
      c0 = cam,
      h0 = cln;
    cam = 0;
    cln = true;
    pl.fl = 1;
    pl.x = pl.y = -999;
    T.x = T.y = -999;
    setF(1);
    try {
      _dr.apply(this, arguments);
    } finally {
      cam = c0;
      cln = h0;
      Object.assign(pl, o);
      Object.assign(T, o2);
      setF(pl.fl);
    }
    const z = 1,
      x0 = 0,
      f = X.canvas.width / W;
    X.save();
    X.setTransform(1, 0, 0, 1, 0, 0);
    X.drawImage(X.canvas, x0 * f, 0, (W / z) * f, (H / z) * f, 0, 0, X.canvas.width, X.canvas.height);
    X.restore();
    X.save();
    X.setTransform(f * z, 0, 0, f * z, -x0 * z * f, 0);
    if (v != "masuk" && v != "tengok" && v != "keluar") {
      jelo(t, v == "jelo");
      if (v == "datang" || v == "rendam" || v == "pintu") buih(t);
    }
    if (v == "masuk") CIKGU(850 + u * 45, 150 - u * 30, Math.atan2(-30, 45), 1.3);
    else if (v == "tengok") {
      CIKGU(cx, cy + 42, -Q, 1.3);
      E("💭", cx + 28, cy + 30, 16);
    } else if (v == "keluar") CIKGU(895 - u * 48, 120 + u * 34, Math.atan2(34, -48), 1.3);
    else if (v == "pintu") {
      rr(842, 52, 126, 136, "#8d6e63");
      E("🚪", 905, 112, 38);
      txt("Tukar baju...", 905, 148, 13, "#fff");
    } else if (v == "datang") {
      robe(848 + u * 48, 154 - u * 38, Math.atan2(-38, 48), 1.3);
      E("🎵", 870, 100 + Math.sin(t * 5) * 4, 16);
    } else if (v == "rendam") {
      robe(cx, cy + 2, Q, 1.15);
      buih(t + 1);
      CIKGU(cx, cy, Q, 1.15);
      E("❓", cx + 30, cy - 4, 20);
    } else if (v == "jelo") {
      const g = Math.sin(t * 30) * 2;
      robe(cx + g, cy, Q, 1.3);
      for (let i = 0; i < 14; i++)
        O(cx + Math.cos(i * 0.9 + t * 4) * (22 + i * 2), cy + Math.sin(i * 0.9 + t * 4) * (14 + i), 4, 4, "#ec407a");
      E("❗", cx + 34, cy, 22);
    } else {
      robe(cx, cy + 46, Q, 1.35);
      [
        [-6, 44],
        [7, 52],
        [0, 34],
        [-10, 58],
        [12, 40],
      ].forEach(([a, b]) => O(cx + a, cy + b, 4, 3, "rgba(236,64,122,.9)"));
      E("💢", cx + 30, cy + 34, 20);
      E("😡", cx, cy + 20, 14);
    }
    X.restore();
    X.save();
    X.setTransform(f, 0, 0, f, 0, 0);
    rr(0, 0, W, 44, "#000");
    rr(0, H - 150, W, 150, "#000");
    rr(90, H - 138, W - 180, 104, "#fff8e1");
    CIKGU(148, H - 86, 0, 2.4);
    txt("Cikgu Salmah", 200, H - 108, 16, "#c62828", "left");
    wrap(s.say, 200, H - 78, W - 320, 24, 19, "#222");
    txt("Ketik / Enter untuk seterusnya ▶▶", W / 2, H - 12, 13, "#ccc");
    X.restore();
    if (A.t > 3.8) next();
  };
  const tap = (e) => {
    if (!mine()) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (A.t > 0.5 && !e.repeat) next();
  };
  addEventListener("pointerdown", tap, true);
  addEventListener(
    "keydown",
    (e) => {
      if (["Enter", " ", "Escape"].includes(e.key)) tap(e);
    },
    true,
  );
  const _bm = beginM;
  beginM = function () {
    _bm.apply(this, arguments);
    if (lv == N && st == "play") begin(intro, () => toast("Ambil jelo (Dapur) & sabun (Bilik Air 1) 🍮🧼"));
  };
  const _rs = reset;
  reset = function () {
    _rs.apply(this, arguments);
    A = null;
    done = false;
    if (lv == N) LV[N].ln = "Rumah Cikgu Salmah — Babak Khas 13";
  };
  const _ga = getAct;
  getAct = function () {
    const s = lv == N && st == "play" && !pl.hid && !(trn.t > 0) && steps[Z.n];
    if (s && (pl.fl | 0) == s.fl && nearR(s.r(), 36))
      return {
        l: s.l + " " + s.ic,
        f: () => {
          if (s.f() !== false) Z.n++;
        },
      };
    return _ga.apply(this, arguments);
  };
  /* lepas siap: jauhkan diri → babak akhir */
  const _ut = updT;
  updT = function (dt) {
    _ut.apply(this, arguments);
    if (lv != N || st != "play" || done || Z.n < steps.length) return;
    const k = TUB();
    if (!(pl.fl | 0) || D(pl.x - k.x - k.w / 2, pl.y - k.y - k.h / 2) > 300) {
      done = true;
      begin(akhir, () => {
        pranks[N].set = true;
        pranks[N].done = true;
        winG();
      });
    }
  };
  const _tg = tgt;
  tgt = function () {
    const s = lv == N && !esc && steps[Z.n];
    if (!s) return _tg.apply(this, arguments);
    if ((pl.fl | 0) != s.fl) {
      const q = nst(pl.x, pl.y);
      return { x: q.x, y: q.y, l: s.fl ? "🪜 Naik ke Tingkat 2" : "🪜 Turun ke bawah" };
    }
    const r = s.r();
    return { x: r.x + r.w / 2, y: r.y + r.h / 2, l: s.ic + " " + s.l };
  };
  const _bk = drawBK;
  drawBK = function () {
    _bk.apply(this, arguments);
    if (lv != N) return;
    const t = performance.now() / 1000,
      s = steps[Z.n];
    X.save();
    if ((pl.fl | 0) == 1) {
      if (Z.n >= 3) jelo(t);
      if (Z.n >= 4) buih(t);
    }
    if (s && (pl.fl | 0) == s.fl) {
      const r = s.r(),
        x = r.x + r.w / 2,
        y = r.y + r.h / 2;
      O(x, y, 26 + Math.sin(t * 5) * 4, 24, "#ffd54f66");
      E(s.ic, x, y + 8, 22);
    }
    X.restore();
  };
})();
