/* ===== BABAK KHAS: LEVEL 4 — TV KESAYANGAN (level 75) ===== */
(() => {
  const N = 75,
    SEAT = { x: 695, y: 480 };
  const ALAT = {
    crowbar: {
      n: "Crowbar",
      ic: "🪓",
      x: 700,
      y: 356,
      txt: "TV AKU!!! PECAH BERKECAI!! 📺💥😱",
      em: "😱",
      buat: "Pecahkan TV 💥",
    },
    pemotong: {
      n: "Pemotong Wayar",
      ic: "✂️",
      x: 128,
      y: 300,
      txt: "KENAPA TV TAK HIDUP?! WAYAR PUTUS!! ✂️😫",
      em: "😫",
      buat: "Potong wayar TV ✂️",
    },
  };
  pranks[N] = T0("TV Kesayangan", "📺", { wx: SEAT.x, wy: SEAT.y, txt: ALAT.crowbar.txt, em: "😱", re: "📺" });
  const tv = () => zk("TV Besar");
  let pilih = null,
    A = null,
    eat = 0,
    go = false;
  const rosak = () => {
    const r = ALAT[pilih];
    zr();
    Object.assign(pranks[N], { txt: r.txt, em: r.em, re: r.ic });
    go = true;
    eat = 0;
    T.pth = [];
    if (pilih == "crowbar") {
      nz(0.8, 0.5, 3000);
      tone(180, 0.4, "sawtooth", 0.25, 60);
      shk = 14;
      toast("PRANGG!! 💥 Cikgu dengar... dia datang!");
    } else {
      tone(1800, 0.08, "square", 0.25, 200);
      nz(0.2, 0.25, 5000);
      toast("Ktak! Wayar dah putus ✂️ Cikgu datang balik...");
    }
  };
  LV[N] = {
    ...LV[72],
    no: "Babak Khas: Level 4",
    n: "TV Kesayangan",
    p: N,
    ic: "📺",
    fc: "😎",
    story:
      "Cikgu Salmah nak tonton rancangan kegemarannya di Bilik TV. Sementara dia pergi buat snek, awak ada masa untuk ambil alat di Stor Lama...",
    storyA: "Cikgu Salmah nak tonton TV. Jom beri dia kejutan sementara dia buat snek!",
    obj: "Pergi ke Stor Lama (halaman depan, kiri) → ambil CROWBAR atau PEMOTONG WAYAR → pergi Bilik TV & prank TV → tunggu Cikgu!",
    s: [
      stp(
        "Ambil crowbar / pemotong wayar di Stor",
        { x: 480, y: 628, w: 40, h: 16 },
        "🏚",
        () => {
          toast("Stor Lama ada di halaman depan, sebelah kiri 🏚");
          return false;
        },
        20,
      ),
      stp("Prank TV di Bilik TV", tv(), "📺", rosak, 34),
    ],
  };
  /* alat di dalam Stor Lama */
  window.KH4shed = (g, px, py) => {
    if (lv != N || Z.n) return;
    g.save();
    g.textAlign = "center";
    for (const k in ALAT) {
      const a = ALAT[k];
      g.fillStyle = "#ffd54f55";
      g.beginPath();
      g.arc(a.x, a.y, 28 + Math.sin(performance.now() / 200) * 4, 0, 7);
      g.fill();
      if (k == "crowbar") {
        g.strokeStyle = "#c62828";
        g.lineWidth = 9;
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(a.x - 26, a.y + 14);
        g.lineTo(a.x + 18, a.y - 12);
        g.quadraticCurveTo(a.x + 32, a.y - 20, a.x + 24, a.y - 4);
        g.stroke();
      } else {
        g.font = "34px sans-serif";
        g.fillStyle = "#000";
        g.fillText(a.ic, a.x, a.y + 12);
      }
      g.font = "bold 14px sans-serif";
      g.fillStyle = "#fff";
      g.fillText(a.n, a.x, a.y - 34);
      if (!Z.n && Math.hypot(px - a.x, py - a.y) < 52 && zp(a.n, a.ic) !== false) {
        pilih = k;
        Z.n = 1;
        toast("Dapat " + a.n + "! Sekarang pergi Bilik TV 📺");
      }
    }
    g.restore();
  };
  const _ga = getAct;
  getAct = function () {
    if (lv == N && st == "play" && !pl.hid && !pl.fl && !(trn.t > 0) && Z.n == 1) {
      const a = getX();
      if (a) return { l: ALAT[pilih].buat, f: a.f };
    }
    return _ga.apply(this, arguments);
  };

  /* cutscene: mula di Bilik TV */
  const CS = [
    { say: "Haa, rancangan kegemaran cikgu dah nak mula! 📺" },
    { say: "TV besar ni memang cikgu sayang betul." },
    { say: "Eh, tengok TV tak sah kalau tak ada snek. Jap!", go: [483, 152] },
    { say: "Keropok mana pula cikgu simpan ni..." },
  ];
  function begin() {
    A = { i: -1, t: 0, all: 0 };
    st = "cs";
    setF(0);
    pl.fl = 0;
    T.fl = 0;
    T.x = SEAT.x;
    T.y = SEAT.y;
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
    T.pth = c.go ? path(T.x, T.y, c.go[0], c.go[1]) : [];
    tone(620, 0.12, "triangle", 0.14, 760);
  }
  function end() {
    if (!A) return;
    A = null;
    T.x = 483;
    T.y = 152;
    T.pth = [];
    T.st = "patrol";
    T.wp = 0;
    T.wait = 25;
    T.a = -Math.PI / 2;
    st = "play";
    toast("Cikgu sibuk cari snek. Pergi Stor Lama! 🏚");
  }
  function step(dt) {
    const c = CS[A.i];
    A.t += dt;
    A.all += dt;
    doors.forEach((o) => {
      if (!o.open && D(T.x - o.x - o.w / 2, T.y - o.y - o.h / 2) < 40) o.open = true;
    });
    if (T.pth.length) walk(110, dt);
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
  const _rs = reset;
  reset = function () {
    _rs.apply(this, arguments);
    A = null;
    pilih = null;
    go = false;
    eat = 0;
    if (lv == N) LV[N].ln = "Rumah Cikgu Salmah — Babak Khas 4";
  };
  /* Cikgu balik ke Bilik TV, cuba tonton, baru bereaksi */
  const _ut = updT;
  updT = function (dt) {
    if (lv != N || st != "play") return _ut.apply(this, arguments);
    const p = pranks[N];
    if (T.st == "reaksi" && T.rt <= 0.25) {
      T.st = "patrol";
      winG();
      return;
    }
    if (go && !p.set) {
      T.st = "patrol";
      setF(0);
      if (T.fl) {
        T.fl = 0;
        T.x = SEAT.x;
        T.y = 250;
        T.pth = [];
      }
      doors.forEach((o) => {
        if (!o.open && D(T.x - o.x - o.w / 2, T.y - o.y - o.h / 2) < 40) o.open = true;
      });
      if (D(T.x - SEAT.x, T.y - SEAT.y) > 14) {
        if (!T.pth.length) T.pth = path(T.x, T.y, SEAT.x, SEAT.y);
        if (T.pth.length) walk(100, dt);
        else {
          T.x = SEAT.x;
          T.y = SEAT.y;
        }
      } else {
        if (!eat) toast("Cikgu ambil remote... 📺");
        T.pth = [];
        T.a = 0;
        const before = eat;
        eat += dt;
        if (((eat / 0.6) | 0) != ((before / 0.6) | 0)) tone(300, 0.08, "square", 0.1, 200);
        if (eat > 2.2) {
          p.set = true;
          p.wx = T.x;
          p.wy = T.y;
          tone(700, 0.7, "sawtooth", 0.2, 100);
        }
      }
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
  const _bk = drawBK;
  drawBK = function () {
    _bk.apply(this, arguments);
    if (lv != N || pl.fl) return;
    const t = tv(),
      p = pranks[N],
      x = t.x,
      y = t.y,
      w = t.w,
      h = t.h;
    X.save();
    if (!go) {
      X.fillStyle = ["#4fc3f7", "#81c784", "#ffd54f", "#f06292"][((fx * 3) | 0) % 4];
      X.fillRect(x + 2, y + 3, w - 4, h - 6);
      X.fillStyle = "#4fc3f733";
      X.beginPath();
      X.moveTo(x, y);
      X.lineTo(x - 34, y - 8);
      X.lineTo(x - 34, y + h + 8);
      X.lineTo(x, y + h);
      X.fill();
    } else {
      X.fillStyle = "#000";
      X.fillRect(x + 1, y + 2, w - 2, h - 4);
      if (pilih == "crowbar") {
        X.strokeStyle = "#fff";
        X.lineWidth = 1.5;
        for (let k = 0; k < 7; k++) {
          X.beginPath();
          X.moveTo(x + w / 2, y + h / 2);
          X.lineTo(x + (k % 2 ? -9 : w + 6), y + (k * h) / 6);
          X.stroke();
        }
        for (let k = 0; k < 9; k++) {
          X.fillStyle = "#cfefff";
          X.fillRect(x - 22 + ((k * 7) % 18), y + 8 + ((k * 13) % h), 4, 3);
        }
      } else {
        X.strokeStyle = "#111";
        X.lineWidth = 3;
        X.beginPath();
        X.moveTo(x + w / 2, y + h);
        X.quadraticCurveTo(x - 8, y + h + 8, x - 4, y + h + 18);
        X.moveTo(x - 16, y + h + 22);
        X.quadraticCurveTo(x - 30, y + h + 12, x - 34, y + h + 30);
        X.stroke();
        if (((fx * 8) | 0) % 3 == 0) E("⚡", x - 10, y + h + 24, 14);
      }
    }
    X.restore();
    if (eat && !p.done) E("📱 klik klik", T.x, T.y - 28 - Math.abs(Math.sin(fx * 8)) * 4, 14);
    if (p.done && T.st == "reaksi")
      for (let k = 0; k < 5; k++)
        E(ALAT[pilih].ic, T.x + Math.cos(fx * 5 + k * 1.26) * 34, T.y + Math.sin(fx * 5 + k * 1.26) * 34, 16);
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
      if (["Enter", " ", "Escape"].includes(e.key)) skip(e);
    },
    true,
  );
})();

/* ===== BABAK KHAS: LEVEL 5 — BAJU PARTY (level 76) ===== */
(() => {
  const N = 76,
    STAND = { x: 656, y: 100 };
  const OFIS = () => RH2.F.find((o) => o.n == "Meja Laptop Ofis"),
    KAB = () => zk("Kabinet Hitam"),
    ALM = () => RH2.F.find((o) => o.n == "Almari Cikgu");
  const ALAT = {
    gunting: {
      n: "Gunting",
      ic: "✂️",
      fl: 1,
      r: OFIS,
      txt: "BAJU PARTY AKU!! KENAPA KOYAK RABAK?! ✂️😭👗",
      em: "😭",
      buat: "Potong baju dalam almari ✂️",
    },
    mancis: {
      n: "Mancis",
      ic: "🔥",
      fl: 0,
      r: KAB,
      txt: "BAJU PARTY AKU HANGUS!! SIAPA BAKAR NI?! 🔥😱👗",
      em: "😱",
      buat: "Bakar baju dalam almari 🔥",
    },
  };
  pranks[N] = T0("Baju Party", "👗", { wx: STAND.x, wy: STAND.y, fl: 1, txt: ALAT.gunting.txt, em: "😭", re: "👗" });
  let pilih = null,
    A = null,
    go = false,
    eat = 0;
  const rosak = () => {
    const r = ALAT[pilih];
    zr();
    Object.assign(pranks[N], { txt: r.txt, em: r.em, re: r.ic });
    go = true;
    eat = 0;
    T.pth = [];
    if (pilih == "gunting") {
      tone(1800, 0.08, "square", 0.25, 200);
      nz(0.2, 0.25, 5000);
      setTimeout(() => {
        tone(1600, 0.08, "square", 0.25, 300);
        nz(0.15, 0.2, 4500);
      }, 170);
      toast("Snip snip! ✂️ Baju dah koyak rabak... Cikgu akan naik tak lama lagi 🤫");
    } else {
      nz(0.9, 0.4, 2500);
      tone(220, 0.6, "sawtooth", 0.2, 90);
      shk = 10;
      toast("Fwooosh! 🔥 Baju dah hangus... Cikgu akan naik tak lama lagi 🤫");
    }
  };
  LV[N] = {
    ...LV[72],
    no: "Babak Khas: Level 5",
    n: "Baju Party",
    p: N,
    ic: "👗",
    fc: "😍",
    story:
      "Cikgu Salmah baru dapat jemputan PARTY di rumah kawannya malam ni! Dia nak pakai baju kegemaran dalam almari di Bilik Cikgu Salmah (Tingkat 2). Sebelum dia naik... jom 'ubah suai' baju tu dengan GUNTING ✂️ atau MANCIS 🔥!",
    storyA: "Cikgu Salmah nak ke party. Jom beri baju kegemarannya sedikit 'kejutan' sebelum dia pakai!",
    obj: "Ambil GUNTING (Meja Laptop, Ofis Rumah T2) atau MANCIS (Kabinet Hitam, Dapur) → pergi Bilik Cikgu Salmah (T2) → potong atau bakar baju dalam almari → sorok & tunggu Cikgu!",
    s: [
      stp("Ambil gunting atau mancis", { x: 480, y: 628, w: 40, h: 16 }, "✂️", () => false, 34),
      stp("Potong / bakar baju dalam almari", { x: 630, y: 54, w: 52, h: 22 }, "👗", rosak, 34),
    ],
  };
  /* ambil alat + rosakkan baju (dua tingkat, jadi getAct sendiri) */
  const _ga = getAct;
  getAct = function () {
    if (lv == N && st == "play" && !pl.hid && !(trn.t > 0) && !go) {
      if (Z.n == 0)
        for (const k in ALAT) {
          const a = ALAT[k];
          if (pl.fl == a.fl && nearR(a.r(), 36))
            return {
              l: "Ambil " + a.n + " " + a.ic,
              f: () => {
                if (zp(a.n, a.ic) !== false) {
                  pilih = k;
                  Z.n = 1;
                  toast("Dapat " + a.n + "! Sekarang ke almari Bilik Cikgu Salmah (Tingkat 2) 👗");
                }
              },
            };
        }
      if (Z.n == 1 && pl.fl == 1 && nearR(ALM(), 36)) return { l: ALAT[pilih].buat, f: rosak };
    }
    return _ga.apply(this, arguments);
  };
  const _tg = tgt;
  tgt = function () {
    if (lv != N || go || pranks[N].set || esc) return _tg.apply(this, arguments);
    const w = Z.n == 0 ? (pl.fl ? "gunting" : "mancis") : "almari",
      r = w == "almari" ? ALM() : ALAT[w].r(),
      fl = w == "almari" ? 1 : ALAT[w].fl;
    if (pl.fl != fl) {
      const q = nst(pl.x, pl.y);
      return { x: q.x, y: q.y, l: "🪜 " + (fl ? "Naik ke Tingkat 2" : "Turun ke Tingkat 1") };
    }
    return { x: r.x + r.w / 2, y: r.y + r.h / 2, l: w == "almari" ? "👗 Almari Cikgu" : ALAT[w].ic + " " + ALAT[w].n };
  };
  /* cutscene: mula di Bilik Buku */
  const CS = [
    { say: "Hmm... ada mesej baru masuk. Kawan cikgu hantar gambar. 📱" },
    { say: "Wah! Malam ni kawan cikgu buat PARTY kat rumah dia! 🎉🥳" },
    { say: "Semua tetamu kena pakai baju cantik-cantik. Hmm... cikgu nak pakai apa ya?" },
    { say: "Haa! Baju kesayangan cikgu dalam almari bilik tidur tu! Mesti padan! 👗✨" },
    { say: "Jap, cikgu balas mesej kawan dulu. Lepas tu baru naik pilih baju." },
  ];
  function begin() {
    A = { i: -1, t: 0, all: 0 };
    st = "cs";
    setF(0);
    pl.fl = 0;
    T.fl = 0;
    T.x = 865;
    T.y = 330;
    T.a = Math.PI;
    T.st = "patrol";
    T.pth = [];
    TK.on = 0;
    next();
  }
  function next() {
    const c = CS[++A.i];
    if (!c) return end();
    A.t = 0;
    tone(620, 0.12, "triangle", 0.14, 760);
  }
  function end() {
    if (!A) return;
    A = null;
    T.x = 865;
    T.y = 330;
    T.pth = [];
    T.st = "patrol";
    T.wp = 0;
    T.wait = 45;
    T.a = Math.PI;
    st = "play";
    toast("Cikgu sibuk balas mesej party. Cari GUNTING ✂️ (Ofis T2) atau MANCIS 🔥 (Dapur)!");
  }
  function step(dt) {
    A.t += dt;
    A.all += dt;
    if (A.t > 3.4) next();
  }
  const _bm = beginM;
  beginM = function () {
    _bm.apply(this, arguments);
    if (lv == N && st == "play") begin();
  };
  const _rs = reset;
  reset = function () {
    _rs.apply(this, arguments);
    A = null;
    pilih = null;
    go = false;
    eat = 0;
    if (lv == N) LV[N].ln = "Rumah Cikgu Salmah — Babak Khas 5";
  };
  /* Cikgu habis balas mesej -> naik ke almari -> buka -> baru bereaksi */
  const _ut = updT;
  updT = function (dt) {
    if (lv != N || st != "play") return _ut.apply(this, arguments);
    const p = pranks[N];
    if (T.st == "reaksi" && T.rt <= 0.25) {
      T.st = "patrol";
      winG();
      return;
    }
    if (go && !p.set) {
      T.st = "patrol";
      try {
        if (T.fl != 1) {
          setF(T.fl);
          const q = nst(T.x, T.y);
          if (q.d < 24) {
            tHop(1);
            setF(T.fl);
          } else {
            if (!T.pth.length) T.pth = path(T.x, T.y, q.x, q.y);
            walk(105, dt);
          }
          return;
        }
        setF(1);
        doors.forEach((o) => {
          if (!o.open && D(T.x - o.x - o.w / 2, T.y - o.y - o.h / 2) < 40) o.open = true;
        });
        if (D(T.x - STAND.x, T.y - STAND.y) > 14) {
          if (!T.pth.length) T.pth = path(T.x, T.y, STAND.x, STAND.y);
          if (T.pth.length) walk(100, dt);
          else {
            T.x = STAND.x;
            T.y = STAND.y;
          }
        } else {
          if (!eat) toast("Cikgu buka almari... 👗");
          T.pth = [];
          T.a = -Math.PI / 2;
          const b = eat;
          eat += dt;
          if (((eat / 0.6) | 0) != ((b / 0.6) | 0)) tone(300, 0.08, "square", 0.1, 200);
          if (eat > 2.4) {
            p.set = true;
            p.wx = T.x;
            p.wy = T.y;
            tone(700, 0.7, "sawtooth", 0.2, 100);
          }
        }
      } finally {
        setF(pl.fl);
      }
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
  const _bk = drawBK;
  drawBK = function () {
    _bk.apply(this, arguments);
    if (lv != N) return;
    const p = pranks[N];
    X.save();
    if (Z.n == 0 && !go)
      for (const k in ALAT) {
        const a = ALAT[k];
        if (pl.fl != a.fl) continue;
        const r = a.r(),
          x = r.x + r.w / 2,
          y = r.y + r.h / 2;
        X.fillStyle = "#ffd54f55";
        X.beginPath();
        X.arc(x, y, 26 + Math.sin(performance.now() / 200) * 4, 0, 7);
        X.fill();
        E(a.ic, x, y + 10, 30);
        X.font = "bold 13px sans-serif";
        X.fillStyle = "#fff";
        X.textAlign = "center";
        X.fillText(a.n, x, y - 26);
      }
    if (pl.fl == 1) {
      const a = ALM(),
        x = a.x + a.w / 2;
      if (!go) {
        if (Z.n == 1) {
          X.fillStyle = "#ffd54f55";
          X.beginPath();
          X.arc(x, a.y + a.h / 2, 34 + Math.sin(performance.now() / 200) * 4, 0, 7);
          X.fill();
        }
        E("👗", x, a.y + a.h - 4, 18);
      } else if (pilih == "mancis") {
        for (let k = 0; k < 5; k++)
          E("🔥", x - 22 + k * 11, a.y + 8 - Math.abs(Math.sin(fx * 9 + k)) * 8, 16 + (k % 2) * 5);
        if (!p.done) E("💨", x + Math.sin(fx * 3) * 8, a.y - 14 - ((fx * 30) % 22), 14);
      } else {
        E("✂️", x + Math.sin(fx * 14) * 10, a.y - 6, 18);
        E("🧵", x - 18, a.y + a.h + 8, 12);
        E("🧵", x + 18, a.y + a.h + 10, 12);
      }
    }
    X.restore();
    if (pl.fl == 0 && !go && T.fl == 0 && T.st == "patrol" && (A || T.wait > 0))
      E("📱", T.x + Math.cos(T.a) * 18, T.y - 24, 18);
    if (p.done && T.st == "reaksi" && T.fl == pl.fl)
      for (let k = 0; k < 5; k++)
        E(ALAT[pilih].ic, T.x + Math.cos(fx * 5 + k * 1.26) * 34, T.y + Math.sin(fx * 5 + k * 1.26) * 34, 16);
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
      if (["Enter", " ", "Escape"].includes(e.key)) skip(e);
    },
    true,
  );
  try {
    Object.assign(TRD, {
      "Baju Party": "Party Dress",
      "Babak Khas: Level 5": "Special Chapter: Level 5",
      "Gunting": "Scissors",
      "Mancis": "Matches",
      "Ambil gunting atau mancis": "Take scissors or matches",
      "Potong / bakar baju dalam almari": "Cut / burn the dress in the wardrobe",
      "Tunggu Cikgu buka almari 👗": "Wait for Teacher to open the wardrobe 👗",
      "Baju party Cikgu Salmah dah kena!": "Teacher Salmah's party dress got pranked!",
      "Cikgu Salmah nak ke party. Jom beri baju kegemarannya sedikit 'kejutan' sebelum dia pakai!":
        "Teacher Salmah is off to a party. Let's give her favourite dress a little 'surprise' before she wears it!",
      "Cikgu Salmah baru dapat jemputan PARTY di rumah kawannya malam ni! Dia nak pakai baju kegemaran dalam almari di Bilik Cikgu Salmah (Tingkat 2). Sebelum dia naik... jom 'ubah suai' baju tu dengan GUNTING ✂️ atau MANCIS 🔥!":
        "Teacher Salmah just got invited to a PARTY at her friend's house tonight! She wants to wear her favourite dress from the wardrobe in her bedroom (Floor 2). Before she goes up... let's 'customise' that dress with SCISSORS ✂️ or MATCHES 🔥!",
      "Ambil GUNTING (Meja Laptop, Ofis Rumah T2) atau MANCIS (Kabinet Hitam, Dapur) → pergi Bilik Cikgu Salmah (T2) → potong atau bakar baju dalam almari → sorok & tunggu Cikgu!":
        "Take the SCISSORS (Laptop Desk, Home Office F2) or MATCHES (Black Cabinet, Kitchen) → go to Teacher Salmah's Bedroom (F2) → cut or burn the dress in the wardrobe → hide & wait for Teacher!",
      "Hmm... ada mesej baru masuk. Kawan cikgu hantar gambar. 📱":
        "Hmm... a new message. Cikgu's friend sent a photo. 📱",
      "Wah! Malam ni kawan cikgu buat PARTY kat rumah dia! 🎉🥳":
        "Wow! Tonight my friend is throwing a PARTY at her house! 🎉🥳",
      "Semua tetamu kena pakai baju cantik-cantik. Hmm... cikgu nak pakai apa ya?":
        "All guests must dress up. Hmm... what should I wear?",
      "Haa! Baju kesayangan cikgu dalam almari bilik tidur tu! Mesti padan! 👗✨":
        "Aha! My favourite dress in the bedroom wardrobe! Perfect! 👗✨",
      "Jap, cikgu balas mesej kawan dulu. Lepas tu baru naik pilih baju.":
        "Wait, let me reply to my friend first. Then I'll go up and pick the dress.",
    });
    trC.clear();
  } catch (e) {}
})();
