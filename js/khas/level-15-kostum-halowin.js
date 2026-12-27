/* ===== BABAK KHAS: LEVEL 15 — KOSTUM HALOWIN BERSENGAT (level 86) ===== */
(() => {
  const N = 86,
    BOX = { x: 462, y: 448, w: 40, h: 30 },
    POKOK = { x: 160, y: 900 },
    STAND = { x: 482, y: 505 };
  pranks[N] = T0("Kostum Halowin", "🎃", {
    wx: -999,
    wy: -999,
    txt: "TEBUAN!! DALAM KOSTUM HALOWIN AKU!! TOLONGGG!! 🐝😱",
    em: "😱",
    re: "🐝",
  });
  LV[N] = {
    ...LV[72],
    no: "Babak Khas: Level 15",
    n: "Kostum Halowin",
    p: N,
    ic: "🎃",
    fc: "😍",
    story: "Kostum helowin Cikgu Salmah dah sampai! Jom masukkan sarang tebuan dalam bungkusan tu sebelum dia buka.",
    obj: "Ambil BOXCUTTER (Kabinet Kecil Dapur), SELLO TAPE (Meja Laptop, Ofis T2), SARUNG TANGAN (Kabinet Dapur Kiri) → ambil SARANG TEBUAN di pokok halaman depan (WAJIB pakai sarung tangan!) → buka kotak, masukkan sarang, tampal balik.",
    s: [
      "Ambil boxcutter, tape & sarung tangan",
      "Ambil sarang tebuan di pokok",
      "Buka kotak & masukkan sarang",
      "Tampal balik kotak",
    ].map((l) => stp(l, { x: -999, y: -999, w: 1, h: 1 }, "📦", () => false)),
  };
  LV[N].storyA = LV[N].story;
  window.BKX = Object.assign({}, window.BKX, {
    [N]: { wtxt: "Tunggu Cikgu buka kotak 📦", win: "Cikgu Salmah kena serbu tebuan!" },
  });
  const ALAT = {
    cutter: { n: "Boxcutter", ic: "🔪", fl: 0, r: () => zk("Kabinet Kecil Dapur") },
    tape: { n: "Sello Tape", ic: "🧻", fl: 1, r: () => RH2.F.find((o) => o.n == "Meja Laptop Ofis") },
    glove: { n: "Sarung Tangan", ic: "🧤", fl: 0, r: () => zk("Kabinet Dapur Kiri") },
  };
  let got = {},
    box = "luar",
    go = false,
    eat = 0,
    A = null,
    sting = false,
    amaran = 0;
  const E = (t, x, y, z) => {
    X.font = z + "px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    X.fillText(t, x, y);
  };
  const kira = () => {
    Z.n =
      box == "siap"
        ? 4
        : box == "isi" || (box == "buka" && got.nest)
          ? 3
          : got.nest
            ? 2
            : got.cutter && got.tape && got.glove
              ? 1
              : 0;
  };
  /* tindakan di kotak */
  function kotak() {
    if (box == "tutup")
      return got.cutter
        ? {
            l: "Buka kotak 🔪",
            f: () => {
              box = "buka";
              tone(1500, 0.1, "square", 0.2, 400);
              nz(0.2, 0.2, 3500);
              toast("Kotak dah dibuka! ✂️");
            },
          }
        : { l: "Perlu boxcutter 🔪", f: () => toast("Cari boxcutter di Kabinet Kecil Dapur 🔪") };
    if (box == "buka")
      return got.nest
        ? {
            l: "Masukkan sarang tebuan 🐝",
            f: () => {
              box = "isi";
              tone(180, 0.6, "sawtooth", 0.15, 220);
              toast("Bzzz... sarang dah masuk! Tampal balik cepat 🧻");
            },
          }
        : { l: "Perlu sarang tebuan 🐝", f: () => toast("Sarang tebuan ada di pokok halaman depan 🌳") };
    if (box == "isi")
      return got.tape
        ? {
            l: "Tampal balik dengan tape 🧻",
            f: () => {
              box = "siap";
              zr();
              go = true;
              eat = 0;
              T.pth = [];
              nz(0.3, 0.25, 2500);
              toast("Siap! Sorok (Q) & tunggu Cikgu buka kotak 🤫");
            },
          }
        : { l: "Perlu sello tape 🧻", f: () => toast("Sello tape ada di Meja Laptop, Ofis Rumah (T2) 🧻") };
    return null;
  }
  const _ga = getAct;
  getAct = function () {
    if (lv == N && st == "play" && !pl.hid && !(trn.t > 0) && !go) {
      for (const k in ALAT) {
        const a = ALAT[k];
        if (!got[k] && (pl.fl | 0) == a.fl && nearR(a.r(), 36))
          return {
            l: "Ambil " + a.n + " " + a.ic,
            f: () => {
              if (zp(a.n, a.ic) !== false) {
                got[k] = 1;
                kira();
              }
            },
          };
      }
      if (!(pl.fl | 0) && nearR(BOX, 36)) {
        const a = kotak();
        if (a)
          return {
            l: a.l,
            f: () => {
              a.f();
              kira();
            },
          };
      }
    }
    return _ga.apply(this, arguments);
  };
  /* sarang tebuan di pokok halaman depan */
  const _pot = window.KH2pot;
  window.KH2pot = (g, px, py) => {
    if (_pot) _pot(g, px, py);
    if (lv != N || got.nest) return;
    const { x, y } = POKOK,
      t = performance.now() / 200;
    g.save();
    g.textAlign = "center";
    g.fillStyle = "#000";
    for (let i = 0; i < 5; i++) {
      g.fillStyle = i % 2 ? "#a1887f" : "#8d6e63";
      g.beginPath();
      g.ellipse(x + 18, y - 12 + i * 8, [9, 15, 18, 15, 9][i], 6, 0, 0, 7);
      g.fill();
    }
    g.fillStyle = "#3e2723";
    g.beginPath();
    g.arc(x + 18, y + 10, 4, 0, 7);
    g.fill();
    g.font = "18px sans-serif";
    for (let i = 0; i < 4; i++)
      g.fillText("🐝", x + 18 + Math.cos(t + i * 1.6) * 34, y + 4 + Math.sin(t * 1.3 + i * 1.6) * 26);
    g.font = "bold 16px sans-serif";
    g.fillStyle = "#fff";
    g.fillText(got.glove ? "Ambil sarang tebuan 🧤" : "⚠️ Perlu sarung tangan!", x + 30, y - 70);
    g.restore();
    if (st != "play" || Math.hypot(px - x, py - y) > 105) return;
    if (!got.glove) {
      if (performance.now() < amaran) return;
      amaran = performance.now() + 3000;
      sting = true;
      pl.iv = 0;
      toast("ADUH! Kena sengat! 🐝");
      nz(0.8, 0.4, 3000);
      lose();
      return;
    }
    if (zp("Sarang Tebuan", "🐝") !== false) {
      got.nest = 1;
      kira();
      toast("Dapat sarang tebuan! Masuk rumah, pergi ke kotak 📦");
    }
  };
  const _ov = over;
  over = function (t, c, l) {
    if (lv == N && sting && st == "lose") {
      t = "KENA SENGAT! 🐝";
      l = ["Tangan kosong ambil sarang tebuan? Ambil SARUNG TANGAN dulu!", "R: Ulang  |  Esc: Pilih Level"];
    }
    return _ov.call(this, t, c, l);
  };
  const _tg = tgt;
  tgt = function () {
    if (lv != N || go || esc) return _tg.apply(this, arguments);
    let k = ["cutter", "tape", "glove"].find((k) => !got[k]);
    if (k || got.nest) {
      const a = k ? ALAT[k] : null,
        r = k ? a.r() : BOX,
        fl = k ? a.fl : 0;
      if ((pl.fl | 0) != fl) {
        const q = nst(pl.x, pl.y);
        return { x: q.x, y: q.y, l: "🪜 " + (fl ? "Naik ke Tingkat 2" : "Turun ke Tingkat 1") };
      }
      return { x: r.x + r.w / 2, y: r.y + r.h / 2, l: k ? a.ic + " " + a.n : "📦 Kotak kostum" };
    }
    if (pl.fl | 0) {
      const q = nst(pl.x, pl.y);
      return { x: q.x, y: q.y, l: "🪜 Turun ke Tingkat 1" };
    }
    return { x: 500, y: 650, l: "🌳 Pokok halaman depan" };
  };
  /* Cikgu datang buka kotak */
  const _ut = updT;
  updT = function (dt) {
    if (lv != N || st != "play") return _ut.apply(this, arguments);
    const p = pranks[N];
    if (habisReaksi()) return;
    if (go && !p.set) {
      T.st = "patrol";
      try {
        setF(T.fl);
        doors.forEach((o) => {
          if (!o.open && D(T.x - o.x - o.w / 2, T.y - o.y - o.h / 2) < 40) o.open = true;
        });
        const q = T.fl ? nst(T.x, T.y) : STAND;
        if (D(T.x - q.x, T.y - q.y) > (T.fl ? 24 : 14)) {
          if (!T.pth.length) T.pth = path(T.x, T.y, q.x, q.y);
          if (T.pth.length) walk(100, dt);
          else {
            T.x = q.x;
            T.y = q.y;
          }
        } else if (T.fl) {
          T.fl = 0;
          T.pth = [];
        } else {
          if (!eat) toast("Cikgu: Haa, jom tengok kostum baru! 🎃");
          T.pth = [];
          T.a = -Math.PI / 2;
          const b = eat;
          eat += dt;
          if (((eat / 0.5) | 0) != ((b / 0.5) | 0)) tone(300, 0.08, "square", 0.1, 200);
          if (eat > 2.5) {
            box = "meletup";
            p.set = true;
            p.wx = T.x;
            p.wy = T.y;
            tone(200, 1, "sawtooth", 0.25, 260);
          }
        }
      } finally {
        setF(pl.fl);
      }
      return;
    }
    return _ut.apply(this, arguments);
  };
  const lebah = (x, y, n, r) => {
    for (let i = 0; i < n; i++)
      E(
        "🐝",
        x + Math.cos(fx * 6 + i * 1.9) * (r + (i % 3) * 9),
        y + Math.sin(fx * 7 + i * 2.3) * (r + (i % 2) * 8),
        15,
      );
  };
  const _bk = drawBK;
  drawBK = function () {
    _bk.apply(this, arguments);
    if (lv != N) return;
    const fl = pl.fl | 0;
    X.save();
    if (!go && !A)
      for (const k in ALAT) {
        const a = ALAT[k];
        if (got[k] || fl != a.fl) continue;
        const r = a.r(),
          x = r.x + r.w / 2,
          y = r.y + r.h / 2;
        X.fillStyle = "#ffd54f66";
        X.beginPath();
        X.arc(x, y, 24 + Math.sin(performance.now() / 200) * 4, 0, 7);
        X.fill();
        E(a.ic, x, y + 8, 22);
      }
    if (!fl && box != "luar") {
      const x = BOX.x + BOX.w / 2,
        y = BOX.y + BOX.h / 2;
      rr(BOX.x, BOX.y, BOX.w, BOX.h, "#c8955a");
      rr(x - 3, BOX.y, 6, BOX.h, box == "tutup" || box == "siap" ? "#fff59d" : "#5d4037");
      E("🎃", x - 10, y + 5, 13);
      if (box == "buka" || box == "isi" || box == "meletup") rr(BOX.x + 5, BOX.y - 7, BOX.w - 10, 9, "#3e2723");
      if (box == "isi" || box == "meletup") lebah(x, y - 8, box == "meletup" ? 7 : 2, 14);
    }
    if (pranks[N].done && T.st == "reaksi") lebah(T.x, T.y, 9, 24);
    X.restore();
  };
  /* ---- cutscene: telefon -> van -> bawa kotak ---- */
  const CS = [
    { v: "call", say: "Hello? Saya Salmah. Kostum helowin saya tu dah lama tak sampai-sampai! 📱" },
    { v: "call", say: "Apa? Dah dekat? Baik, saya tunggu kat rumah. Cepat sikit ya!" },
    { v: "van", say: "Pip pip! Bungkusan untuk Cikgu Salmah! 🚚" },
    { v: "bawa", say: "Yeay, sampai pun! Cikgu letak kat hall dulu." },
    { v: "letak", say: "Jap lagi baru buka. Nak tengok TV sekejap. 📺" },
  ];
  function scene() {
    const v = CS[A.i].v,
      f = v == "call" ? 1 : 0;
    pl.fl = f;
    setF(f);
    T.fl = f;
    T.st = "patrol";
    T.pth = [];
    if (v == "call") {
      T.x = 494;
      T.y = 565;
      T.a = -Math.PI / 2;
    }
    if (v == "bawa") {
      T.x = 500;
      T.y = 635;
      T.a = -Math.PI / 2;
      box = "luar";
    }
    if (v == "letak") {
      box = "tutup";
      T.x = STAND.x;
      T.y = STAND.y;
    }
    tone(v == "van" ? 440 : 620, 0.15, "triangle", 0.14, 760);
  }
  function begin() {
    A = { i: 0, t: 0, all: 0 };
    st = "cs";
    TK.on = 0;
    scene();
  }
  function next() {
    if (!A) return;
    A.t = 0;
    if (++A.i >= CS.length) end();
    else scene();
  }
  function end() {
    if (!A) return;
    A = null;
    box = "tutup";
    pl.fl = 0;
    setF(0);
    T.fl = 0;
    T.x = 695;
    T.y = 480;
    T.a = 0;
    T.st = "patrol";
    T.pth = [];
    T.wp = 0;
    T.wait = 60;
    st = "play";
    toast("Cari boxcutter 🔪, sello tape 🧻 & sarung tangan 🧤!");
  }
  function van(t) {
    const u = Math.min(1, t / 1.8),
      vx = W + 200 - u * (W - 160);
    X.setTransform(1, 0, 0, 1, 0, 0);
    rr(0, 0, W, H, "#9bd3f0");
    rr(0, 330, W, H - 330, "#6fae3f");
    rr(0, 430, W, 130, "#4a5258");
    for (let x = 20; x < W; x += 42)
      if (x < 380 || x > 600) {
        rr(x, 270, 14, 90, "#f5efe2");
      }
    rr(360, 250, 20, 120, "#8d6e63");
    rr(600, 250, 20, 120, "#8d6e63");
    /* bungkusan dilukis DI BELAKANG van supaya tersembunyi dalam van dan muncul keluar */
    if (t > 2.1) {
      const k = Math.min(1, (t - 2.1) / 0.7);
      E("📦", vx + 90 - (vx + 90 - 490) * k, 420 - Math.sin(k * Math.PI) * 90 - k * 40, 60);
    }
    rr(vx, 350, 250, 120, "#eceff1");
    rr(vx - 70, 390, 80, 80, "#cfd8dc");
    rr(vx - 58, 400, 48, 30, "#4ba3c7");
    txt("KURIER", vx + 125, 410, 30, "#c62828");
    E("⚫", vx - 30, 488, 44);
    E("⚫", vx + 200, 488, 44);
  }
  const _dr = draw;
  draw = function () {
    if (!(st == "cs" && A && lv == N)) return _dr.apply(this, arguments);
    A.t += FDT;
    A.all += FDT;
    const v = CS[A.i].v;
    if (v == "bawa") {
      setF(0);
      if (!T.pth.length && D(T.x - STAND.x, T.y - STAND.y) > 14) T.pth = path(T.x, T.y, STAND.x, STAND.y);
      if (T.pth.length) walk(75, FDT);
    }
    if (v == "van") van(A.t);
    else {
      const c0 = cam,
        h0 = cln;
      cam = 0;
      cln = true;
      _dr.apply(this, arguments);
      cam = c0;
      cln = h0;
      X.setTransform(1, 0, 0, 1, 0, 0);
      if (v == "call") E("📱", T.x + 22, T.y - 18, 22);
      if (v == "bawa") E("📦", T.x, T.y - 20, 30);
    }
    rr(0, 0, W, 54, "#000");
    rr(0, H - 150, W, 150, "#000");
    rr(90, H - 138, W - 180, 104, "#fff8e1");
    CIKGU(148, H - 86, 0, 2.4);
    txt(v == "van" ? "Penghantar Barang" : "Cikgu Salmah", 200, H - 108, 16, "#c62828", "left");
    wrap(CS[A.i].say, 200, H - 78, W - 320, 24, 19, "#222");
    txt("Ketik / Enter untuk seterusnya ▶▶", W / 2, H - 12, 13, "#ccc");
    if (A.t > 3.8) next();
  };
  const tap = (e) => {
    if (st != "cs" || !A || lv != N) return;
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
    if (lv == N && st == "play") begin();
  };
  const _rs = reset;
  reset = function () {
    _rs.apply(this, arguments);
    got = {};
    box = "luar";
    go = false;
    eat = 0;
    A = null;
    sting = false;
    amaran = 0;
    if (lv == N) LV[N].ln = "Rumah Cikgu Salmah — Babak Khas 15";
  };
})();
