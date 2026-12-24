/* ===== BABAK KHAS: LEVEL 3 — CEREAL KEJUTAN (level 74) ===== */
(() => {
  const N = 74,
    SEAT = { x: 502, y: 334 };
  const RASA = {
    garam: { n: "Garam", ic: "🧂", txt: "PUIH!! MASINNYA CEREAL AKU!! 🧂🤢", em: "🤢" },
    sos: { n: "Sos Pedas", ic: "🌶️", txt: "PEDASSS!! MULUT AKU TERBAKAR!! 🌶️🔥", em: "🥵" },
  };
  pranks[N] = T0("Cereal Kejutan", "🥣", { wx: SEAT.x, wy: SEAT.y, txt: RASA.garam.txt, em: "🤢", re: "🥣" });
  const meja = () => zk("Meja Kopi"),
    KAB = { garam: zk("Kabinet Dapur Kiri"), sos: zk("Kabinet Dapur Sudut") };
  let pilih = null,
    A = null,
    bowl = null,
    eat = 0,
    go = false;
  LV[N] = {
    ...LV[72],
    no: "Babak Khas: Level 3",
    n: "Cereal Kejutan",
    p: N,
    ic: "🥣",
    fc: "😋",
    story:
      "Pagi ni Cikgu Salmah nak sarapan cereal di tempat dia letak surat khabar. Tapi cermin matanya tertinggal di Bilik Buku... inilah peluang awak!",
    storyA: "Cikgu Salmah nak sarapan cereal. Jom beri dia 'perasa' kejutan masa dia cari cermin mata!",
    obj: "Ambil GARAM (kabinet dapur kiri) atau SOS PEDAS (kabinet dapur sudut) → masukkan dalam cereal di meja antara dua tangga → tunggu Cikgu makan!",
    s: [
      stp("Ambil garam atau sos pedas", KAB.garam, "🧂", () => ambil("garam"), 34),
      stp(
        "Masukkan dalam cereal",
        meja(),
        "🥣",
        () => {
          const r = RASA[pilih];
          zr();
          Object.assign(pranks[N], { txt: r.txt, em: r.em, re: r.ic });
          go = true;
          eat = 0;
          T.pth = [];
          nz(0.2, 0.2, 1200);
          toast(r.n + " dah masuk! Cikgu datang balik... 🤫");
        },
        34,
      ),
    ],
  };
  function ambil(k) {
    if (zp(RASA[k].n, RASA[k].ic) === false) return false;
    pilih = k;
  }
  const _ga = getAct;
  getAct = function () {
    if (lv == N && st == "play" && !pl.hid && !pl.fl && !(trn.t > 0)) {
      if (Z.n == 0)
        for (const k in KAB)
          if (nearR(KAB[k], 34))
            return {
              l: "Ambil " + RASA[k].n + " " + RASA[k].ic,
              f: () => {
                if (ambil(k) !== false) Z.n = 1;
              },
            };
      if (Z.n == 1) {
        const a = getX();
        if (a) return a;
      }
    }
    return _ga.apply(this, arguments);
  };

  /* cutscene: mula di dapur */
  const CS = [
    { say: "Lapar pula pagi-pagi ni. Cikgu nak makan cereal!" },
    { say: "Cereal, susu... siap! 🥣", bowl: "bawa" },
    { say: "Makan kat tempat surat khabar tu lah, selesa sikit.", go: [SEAT.x, SEAT.y] },
    { say: "Eh, cermin mata cikgu mana? Tak nampak nak baca ni!", bowl: "meja" },
    { say: "Mesti tertinggal kat Bilik Buku. Jap, cikgu ambil dulu.", go: [865, 330] },
  ];
  function begin() {
    A = { i: -1, t: 0, all: 0 };
    st = "cs";
    setF(0);
    pl.fl = 0;
    T.fl = 0;
    T.x = 480;
    T.y = 115;
    T.a = -Math.PI / 2;
    T.st = "patrol";
    T.pth = [];
    TK.on = 0;
    next();
  }
  function next() {
    const c = CS[++A.i];
    if (!c) return end();
    A.t = 0;
    if (c.bowl) bowl = c.bowl;
    T.pth = c.go ? path(T.x, T.y, c.go[0], c.go[1]) : [];
    tone(620, 0.12, "triangle", 0.14, 760);
  }
  function end() {
    if (!A) return;
    A = null;
    bowl = "meja";
    T.x = 865;
    T.y = 330;
    T.pth = [];
    T.st = "patrol";
    T.wp = 0;
    T.wait = 22;
    T.a = 0;
    st = "play";
    toast("Cikgu cari cermin mata. Cepat, pergi dapur! 🧂🌶️");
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
    bowl = null;
    pilih = null;
    go = false;
    eat = 0;
    if (lv == N) LV[N].ln = "Rumah Cikgu Salmah — Babak Khas 3";
  };
  /* Cikgu balik ke meja, duduk makan, baru bereaksi */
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
        if (!eat) toast("Cikgu duduk & suap cereal... 🥄");
        T.pth = [];
        T.a = Math.PI / 2;
        const before = eat;
        eat += dt;
        if (((eat / 0.6) | 0) != ((before / 0.6) | 0)) tone(300, 0.08, "square", 0.1, 200);
        if (eat > 2.6) {
          p.set = true;
          p.wx = T.x;
          p.wy = T.y;
          tone(pilih == "sos" ? 900 : 200, 0.7, "sawtooth", 0.2, pilih == "sos" ? 1600 : 80);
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
    if (lv != N) return;
    if (pl.fl) return;
    const m = meja(),
      x = m.x + m.w / 2,
      y = m.y + m.h / 2,
      p = pranks[N];
    E("📰", x, y + 18, 18);
    if (bowl == "meja") E("🥣", x, y - 5, 22);
    if (bowl == "bawa") E("🥣", T.x + Math.cos(T.a) * 20, T.y + Math.sin(T.a) * 20 + 7, 20);
    for (const k in KAB) {
      const c = KAB[k];
      E(RASA[k].ic, c.x + c.w / 2, c.y + c.h / 2 + 6, 18);
    }
    if (eat && !p.done) E("🥄 nom nom", T.x, T.y - 28 - Math.abs(Math.sin(fx * 8)) * 4, 14);
    if (p.done && T.st == "reaksi")
      for (let k = 0; k < 5; k++)
        E(RASA[pilih].ic, T.x + Math.cos(fx * 5 + k * 1.26) * 34, T.y + Math.sin(fx * 5 + k * 1.26) * 34, 16);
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
