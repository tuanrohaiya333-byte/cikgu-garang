/* ===== BABAK KHAS: LEVEL 2 — PERANGKAP DALAM AKHBAR (level 73) ===== */
(() => {
  const N = 73,
    POT = { x: 905, y: 266 },
    TRAP_AT = { x: 480, y: 628, w: 40, h: 16 };
  pranks[N] = T0("Perangkap Tikus", "🪤", {
    wx: 502,
    wy: 336,
    txt: "ADOIII!! JARI AKU KENA PERANGKAP TIKUS! 🪤😭",
    em: "😭",
    re: "🪤",
  });
  const meja = () => zk("Meja Kopi");
  LV[N] = {
    ...LV[72],
    no: "Babak Khas: Level 2",
    n: "Perangkap Dalam Akhbar",
    p: N,
    ic: "🪤",
    fc: "😌",
    story:
      "Cikgu Salmah nak rehat sambil baca surat khabar. Dia tak tahu ada perangkap tikus tersimpan dalam pasu bunga di depan pintu. Masa dia buat teh... giliran awak!",
    storyA: "Cikgu Salmah nak rehat sambil baca surat khabar. Jom sediakan kejutan kecil sementara dia buat teh!",
    obj: "Ambil perangkap tikus di pasu bunga depan pintu (sebelah kanan) → letak atas meja antara dua tangga → tutup dengan surat khabar → sorok (Q) & tunggu!",
    s: [
      stp(
        "Ambil Perangkap Tikus (pasu depan pintu)",
        TRAP_AT,
        "🚪",
        () => {
          toast("Perangkap ada di luar, pasu bunga sebelah kanan pintu 🌷");
          return false;
        },
        20,
      ),
      stp(
        "Letak perangkap atas meja",
        meja(),
        "🪤",
        () => {
          zr();
          tone(300, 0.2, "square", 0.15, 500);
          toast("Perangkap atas meja! Sekarang tutup 📰");
        },
        34,
      ),
      stp(
        "Tutup dengan surat khabar",
        meja(),
        "📰",
        () => {
          zr();
          place(N);
          toast("Siap! Sorok (Q) & tunggu Cikgu 🤫");
        },
        34,
      ),
    ],
  };

  /* pasu bunga di halaman depan */
  window.KH2pot = (g, px, py) => {
    if (lv != N) return;
    const { x, y } = POT;
    g.save();
    g.fillStyle = "#0004";
    g.beginPath();
    g.ellipse(x + 4, y + 20, 24, 9, 0, 0, 7);
    g.fill();
    g.fillStyle = "#b5562f";
    g.beginPath();
    g.moveTo(x - 22, y - 4);
    g.lineTo(x + 22, y - 4);
    g.lineTo(x + 15, y + 24);
    g.lineTo(x - 15, y + 24);
    g.fill();
    g.fillRect(x - 25, y - 9, 50, 8);
    g.textAlign = "center";
    g.font = "28px sans-serif";
    g.fillStyle = "#000";
    g.fillText("🌷", x - 10, y - 8);
    g.fillText("🌼", x + 11, y - 10);
    if (!Z.n) {
      g.font = "bold 16px sans-serif";
      g.fillStyle = "#fff";
      g.fillText("🪤 ⬇", x, y - 44 + Math.sin(performance.now() / 180) * 4);
      if (Math.hypot(px - x, py - y) < 55 && zp("Perangkap Tikus", "🪤") !== false) {
        Z.n = 1;
        toast("Dapat perangkap tikus! Masuk rumah, pergi ke meja 🤫");
      }
    }
    g.restore();
  };

  /* cutscene permulaan */
  const PAPER = { x: 566, y: 548 };
  const CS = [
    { say: "Haaa... penatnya! Hari ni cikgu nak rehat puas-puas." },
    { say: "Eh, surat khabar pagi tadi cikgu belum baca lagi!", go: [PAPER.x - 18, PAPER.y] },
    { say: "Ha, ni pun dia. 📰", take: 1 },
    { say: "Letak atas meja dulu...", go: [502, 334] },
    { say: "Jap lagi baru baca. Nak buat teh dulu. ☕", put: 1 },
    { say: "Teh panas, surat khabar... sempurna!", go: [483, 152] },
  ];
  let A = null,
    paper = "lantai";
  function begin() {
    A = { i: -1, t: 0, all: 0 };
    paper = "lantai";
    st = "cs";
    setF(0);
    pl.fl = 0;
    T.fl = 0;
    T.x = 480;
    T.y = 560;
    T.a = 0;
    T.st = "patrol";
    T.pth = [];
    TK.on = 0;
    next();
  }
  function next() {
    const c = CS[++A.i];
    if (!c) return end();
    A.t = 0;
    if (c.take) paper = "bawa";
    if (c.put) paper = "meja";
    T.pth = c.go ? path(T.x, T.y, c.go[0], c.go[1]) : [];
    tone(620, 0.12, "triangle", 0.14, 760);
  }
  function end() {
    if (!A) return;
    A = null;
    paper = "meja";
    T.x = 483;
    T.y = 152;
    T.pth = [];
    T.st = "patrol";
    T.wp = 0;
    T.wait = 6;
    T.a = -Math.PI / 2;
    st = "play";
    toast("Cari perangkap tikus di pasu depan pintu 🌷");
  }
  function step(dt) {
    const c = CS[A.i];
    A.t += dt;
    A.all += dt;
    doors.forEach((o) => {
      if (!o.open && D(T.x - o.x - o.w / 2, T.y - o.y - o.h / 2) < 40) o.open = true;
    });
    if (T.pth.length) walk(105, dt);
    if (!T.pth.length && A.t > 2.3) next();
    else if (A.t > 12) {
      T.pth = [];
      next();
    }
  }

  const _bm = beginM;
  beginM = function () {
    _bm.apply(this, arguments);
    if (lv == N && st == "play") begin();
  };
  const _ga = getAct;
  getAct = function () {
    if (lv == N && st == "play" && !pl.hid && !pl.fl && !(trn.t > 0) && Z.n) {
      const a = getX();
      if (a) return a;
    }
    return _ga.apply(this, arguments);
  };
  const _rs = reset;
  reset = function () {
    _rs.apply(this, arguments);
    A = null;
    paper = "lantai";
    if (lv == N) LV[N].ln = "Rumah Cikgu Salmah — Babak Khas 2";
  };
  const _ut = updT;
  updT = function (dt) {
    if (lv == N && st == "play" && T.st == "reaksi" && T.rt <= 0.25) {
      T.st = "patrol";
      winG();
      return;
    }
    return _ut.apply(this, arguments);
  };

  const E = (t, x, y, z) => {
    X.font = z + "px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    X.fillText(t, x, y);
  };
  const akhbar = (x, y) => {
    X.save();
    X.translate(x, y);
    X.rotate(-0.12);
    X.fillStyle = "#f1ede2";
    X.fillRect(-15, -12, 30, 24);
    X.fillStyle = "#333";
    X.fillRect(-12, -9, 24, 4);
    for (let k = -2; k < 10; k += 4) {
      X.fillRect(-12, k, 10, 1.5);
      X.fillRect(2, k, 10, 1.5);
    }
    X.restore();
  };
  const _bk = drawBK;
  drawBK = function () {
    _bk.apply(this, arguments);
    if (lv != N || pl.fl) return;
    const m = meja(),
      x = m.x + m.w / 2,
      y = m.y + m.h / 2,
      p = pranks[N];
    if (paper == "lantai") akhbar(PAPER.x, PAPER.y);
    if (paper == "bawa") akhbar(T.x + Math.cos(T.a) * 18, T.y + Math.sin(T.a) * 18);
    if (Z.n >= 2 && !p.set) E("🪤", x, y - 4, 18);
    if (paper == "meja" && !p.done) akhbar(x, p.set ? y - 9 : y + 13);
    if (p.done) {
      E("🪤", x, y - 4, 18);
      akhbar(x + 24, y + 34);
    }
  };

  const _dr = draw;
  draw = function () {
    if (!(st == "cs" && A && lv == N)) return _dr.apply(this, arguments);
    step(FDT);
    const c0 = cam,
      h0 = cln;
    cam = 0;
    cln = true;
    _dr.apply(this, arguments);
    cam = c0;
    cln = h0;
    if (!A) return;
    const c = CS[A.i];
    X.setTransform(1, 0, 0, 1, 0, 0);
    rr(0, 0, W, 54, "#000");
    rr(0, H - 150, W, 150, "#000");
    rr(90, H - 138, W - 180, 104, "#fff8e1");
    E("👩‍🏫", 150, H - 68, 48);
    txt("Cikgu Salmah", 200, H - 108, 16, "#c62828", "left");
    wrap(tr(c.say), 200, H - 78, W - 320, 24, 19, "#222");
    txt("Ketik / Enter untuk langkau ▶▶", W / 2, H - 12, 13, "#ccc");
  };

  const skip = (e) => {
    if (st != "cs" || lv != N) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (A && A.all > 0.6 && !e.repeat) end();
  };
  addEventListener("pointerdown", skip, true);
  addEventListener(
    "keydown",
    (e) => {
      if (st == "cs" && ["Enter", " ", "Escape"].includes(e.key)) skip(e);
    },
    true,
  );
})();
