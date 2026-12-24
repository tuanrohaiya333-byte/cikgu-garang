/* ===== BABAK KHAS: LEVEL 11 — KERUSI MALAS PATAH (level 82) ===== */
(() => {
  const N = 82,
    C = { x: 818, y: 872 },
    SAW = { x: 230, y: 350 };
  pranks[N] = T0("Kerusi Malas Patah", "🪚", {
    wx: -999,
    wy: -999,
    txt: "ADUH!! KERUSI CIKGU PATAH!! 😡",
    em: "💥",
    re: "🪚",
  });
  LV[N] = {
    ...LV[72],
    no: "Babak Khas: Level 11",
    n: "Kerusi Malas Patah",
    p: N,
    ic: "🪚",
    fc: "😎",
    story: "Cikgu Salmah nak bersenam lepas tu berjemur kat tepi kolam. Jom potong kaki kerusi malas dia!",
    obj: "Ambil GERGAJI TANGAN (Stor Lama, halaman depan) → Halaman Belakang (pintu Dapur) → gergaji kaki kerusi malas MERAH → jauhkan diri!",
    s: ["Ambil gergaji di Stor", "Gergaji kaki kerusi malas"].map((l) =>
      stp(l, { x: -999, y: -999, w: 1, h: 1 }, "🪚", () => false),
    ),
  };
  LV[N].storyA = LV[N].story;
  window.BKX = Object.assign({}, window.BKX, { [N]: { wtxt: "Jauhkan diri dari kerusi 🏃" } });
  let A = null,
    cut = 0,
    done = false;
  const O = (g, x, y, rx, ry, c) => {
    g.fillStyle = c;
    g.beginPath();
    g.ellipse(x, y, rx, ry, 0, 0, 7);
    g.fill();
  };
  const E = (g, t, x, y, z) => {
    g.font = z + "px sans-serif";
    g.textAlign = "center";
    g.fillStyle = "#000";
    g.fillText(t, x, y);
  };
  const ln = (g, a, b, c, d, col, w) => {
    g.strokeStyle = col;
    g.lineWidth = w;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(a, b);
    g.lineTo(c, d);
    g.stroke();
  };
  /* guna design asal; k = gerak senaman */
  function cikgu(g, x, y, k, marah, a = -Math.PI / 2) {
    CIKGU(x, y, a + (k && !marah ? (k - 0.5) * 0.7 : 0), 1.6 + (k || 0) * 0.2);
    if (marah) E(g, "😡", x, y - 34, 20);
  }
  function patah(g, t) {
    /* tutup kerusi asal dengan kerusi patah */
    rr2(g, 772, 820, 96, 110, "#cfc8bb");
    g.save();
    g.translate(C.x, C.y + 8);
    g.rotate(0.35);
    rr2(g, -38, -46, 76, 42, "#ef5350");
    rr2(g, -32, -40, 64, 30, "#ffcdd2");
    g.restore();
    g.save();
    g.translate(C.x, C.y + 22);
    g.rotate(-0.25);
    rr2(g, -38, -4, 76, 40, "#ffcdd2");
    g.restore();
    [
      [775, 830],
      [862, 838],
      [778, 918],
      [866, 912],
    ].forEach(([x, y], i) => ln(g, x, y, x + (i % 2 ? 14 : -12), y + 9, "#8d6e63", 6));
  }
  const rr2 = (g, x, y, w, h, c) => {
    g.fillStyle = c;
    g.beginPath();
    g.roundRect(x, y, w, h, 7);
    g.fill();
  };
  const intro = [
    { v: "senam", say: "Satu, dua, tiga, empat! Badan kena sihat! 💪" },
    { v: "senam", say: "Lima, enam, tujuh, lapan! Fuhh, berpeluh juga." },
    { v: "jalan", say: "Cikgu pergi minum air dulu. Lepas ni nak berjemur kat kerusi merah kegemaran cikgu. 😎" },
  ];
  const akhir = [
    { v: "datang", say: "Haa, cuaca cantik! Masa untuk berjemur~ ☀️" },
    { v: "baring", say: "Ahhh, selesanya kerusi ni..." },
    { v: "jatuh", say: "KRAKKK!! 💥 ADOI!!" },
    { v: "marah", say: "Kaki kerusi ni kena GERGAJI! SIAPA PUNYA KERJA NI?! 😡" },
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
      const v = A.list[A.i].v;
      if (v == "jatuh") {
        nz(0.6, 0.5, 900);
        shk = 14;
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
      u = Math.min(1, A.t / 1.8),
      v = s.v,
      g = X;
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = "#6fae3f";
    g.fillRect(0, 0, W, H);
    const sh = v == "jatuh" && A.t < 0.7 ? Math.sin(A.t * 70) * 8 : 0;
    g.translate(sh, 0);
    window.CSVIEW(g, 940);
    g.drawImage(RHBY.bg, 0, 0);
    if (v == "senam") {
      const k = (Math.sin(t * 6) + 1) / 2;
      cikgu(g, 900, 940 - k * 7, k, false, Math.PI / 2);
      E(g, "💦", 928, 915, 14);
    } else if (v == "jalan") cikgu(g, 900 - u * 200, 940 + u * 60, 0, false, Math.atan2(60, -200));
    else if (v == "datang") cikgu(g, 700 + u * 118, 1000 - u * 120, 0, false, Math.atan2(-120, 118));
    else if (v == "baring") {
      cikgu(g, C.x, C.y, 0, false, Math.PI / 2);
      E(g, "☀️", 885, 830 + Math.sin(t * 3) * 3, 28);
      E(g, "💤", 850, 845, 14);
    } else {
      patah(g, t);
      cikgu(
        g,
        C.x + (v == "marah" ? 38 : 0),
        C.y + 14 + (v == "marah" ? Math.sin(t * 18) * 3 : 0),
        0,
        true,
        Math.PI / 2,
      );
      if (v == "jatuh") E(g, "💥", C.x - 8, C.y - 28, 42);
      else {
        E(g, "💢", C.x + 70, C.y - 12, 24);
        E(g, "🪚", C.x - 48, C.y + 52, 26);
      }
    }
    g.restore();
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    rr(0, 0, W, 44, "#000");
    rr(0, H - 150, W, 150, "#000");
    rr(90, H - 138, W - 180, 104, "#fff8e1");
    CIKGU(148, H - 86, 0, 2.4);
    txt("Cikgu Salmah", 200, H - 108, 16, "#c62828", "left");
    wrap(s.say, 200, H - 78, W - 320, 24, 19, "#222");
    txt("Ketik / Enter untuk seterusnya ▶▶", W / 2, H - 12, 13, "#ccc");
    g.restore();
    if (A.t > 3.6) next();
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

  /* gergaji di dalam Stor Lama */
  const _sh = window.KH4shed;
  window.KH4shed = (g, px, py) => {
    if (_sh) _sh(g, px, py);
    if (lv != N || Z.n) return;
    g.save();
    O(g, SAW.x, SAW.y, 30 + Math.sin(performance.now() / 200) * 4, 30, "#ffd54f66");
    E(g, "🪚", SAW.x, SAW.y + 13, 38);
    g.font = "bold 14px sans-serif";
    g.fillStyle = "#fff";
    g.fillText("Gergaji Tangan", SAW.x, SAW.y - 36);
    g.restore();
    if (Math.hypot(px - SAW.x, py - SAW.y) < 52 && zp("Gergaji Tangan", "🪚") !== false) {
      Z.n = 1;
      toast("Dapat gergaji! Pergi Halaman Belakang (pintu Dapur) 🪚");
    }
  };
  /* kerusi malas di Halaman Belakang */
  window.BYFX = (g, px, py, dt) => {
    if (lv != N || done || !Z.n) return;
    const d = Math.hypot(px - C.x, py - C.y);
    g.save();
    if (Z.n == 1) {
      O(g, C.x, C.y, 62 + Math.sin(performance.now() / 200) * 4, 66, "#ffd54f44");
      const dekat = d < 80;
      cut = dekat ? cut + dt : 0;
      g.font = "bold 15px sans-serif";
      g.textAlign = "center";
      rr2(g, C.x - 90, C.y - 100, 180, 26, "#000c");
      g.fillStyle = "#fff";
      g.fillText(dekat ? "Menggergaji... jangan gerak jauh" : "Dekati kerusi merah 🪚", C.x, C.y - 82);
      if (dekat) {
        E(g, "🪚", C.x + Math.sin(cut * 22) * 14, C.y + 40, 30);
        rr2(g, C.x - 50, C.y - 70, 100, 10, "#333");
        rr2(g, C.x - 50, C.y - 70, 100 * Math.min(1, cut / 3), 10, "#76ff03");
        if (Math.floor(cut * 4) != Math.floor((cut - dt) * 4)) nz(0.12, 0.2, 4000);
      }
      if (cut >= 3) {
        Z.n = 2;
        zr();
        toast("Kaki kerusi dah dipotong! Jauhkan diri 🏃");
      }
    } else {
      ln(g, C.x - 42, C.y + 40, C.x - 30, C.y + 44, "#5d4037", 4);
      ln(g, C.x + 30, C.y + 44, C.x + 42, C.y + 40, "#5d4037", 4);
      g.font = "bold 15px sans-serif";
      g.textAlign = "center";
      rr2(g, px - 80, py - 56, 160, 24, "#000c");
      g.fillStyle = "#fff";
      g.fillText("Lari jauh dari kerusi!", px, py - 39);
      if (d > 260) {
        done = true;
        begin(akhir, () => {
          pranks[N].set = true;
          pranks[N].done = true;
          winG();
        });
      }
    }
    g.restore();
  };
  const _bm = beginM;
  beginM = function () {
    _bm.apply(this, arguments);
    if (lv == N && st == "play") begin(intro, () => toast("Ambil gergaji di Stor Lama, halaman depan 🏚"));
  };
  const _rs = reset;
  reset = function () {
    _rs.apply(this, arguments);
    A = null;
    cut = 0;
    done = false;
    if (lv == N) LV[N].ln = "Rumah Cikgu Salmah — Babak Khas 11";
  };
  const _tg = tgt;
  tgt = function () {
    if (lv != N || esc) return _tg.apply(this, arguments);
    if (pl.fl | 0) {
      const q = nst(pl.x, pl.y);
      return { x: q.x, y: q.y, l: "🪜 Turun ke bawah" };
    }
    return Z.n ? { x: 542, y: 40, l: "🌳 Halaman Belakang" } : { x: 480, y: 628, l: "🏚 Stor Lama (halaman depan)" };
  };
})();
