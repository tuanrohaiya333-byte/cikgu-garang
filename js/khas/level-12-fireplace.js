/* ===== BABAK KHAS: LEVEL 12 — FIREPLACE MELETUP (level 83) ===== */
(() => {
  const N = 83,
    P = { x: 825, y: 1000 },
    PT = { x: 230, y: 350 },
    BOX = { n: "Perapian", x: 783, y: 972, w: 84, h: 54 };
  pranks[N] = T0("Fireplace Meletup", "🔥", {
    wx: -999,
    wy: -999,
    txt: "APA DAH JADI NI?! MUKA CIKGU HITAM!! 😡",
    em: "💨",
    re: "💨",
  });
  LV[N] = {
    ...LV[72],
    no: "Babak Khas: Level 12",
    n: "Fireplace Meletup",
    p: N,
    ic: "🔥",
    fc: "🥶",
    story: "Cikgu Salmah kesejukan dan nak hidupkan fireplace kat luar dapur. Jom kenakan dia!",
    obj: "Ambil SEJAG AIR (Meja Dapur) + SEBOTOL PETROL (Stor Lama) → Fireplace (kanan pintu, luar Dapur) → tuang AIR DULU, baru petrol → jauhkan diri. Petrol dulu = MELETUP, game over!",
    s: ["Ambil sejag air & petrol", "Tuang air, lepas tu petrol"].map((l) =>
      stp(l, { x: -999, y: -999, w: 1, h: 1 }, "🔥", () => false),
    ),
  };
  LV[N].storyA = LV[N].story;
  window.BKX = Object.assign({}, window.BKX, { [N]: { wtxt: "Jauhkan diri dari fireplace 🏃" } });
  let A = null,
    has = {},
    tuang = null,
    prog = 0,
    air = false,
    petrol = false,
    seen = 0,
    dekat = false;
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
  const R = (g, x, y, w, h, c, r = 4) => {
    g.fillStyle = c;
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fill();
  };
  const buang = (n) => {
    pl.inv = pl.inv.filter((t) => !String(t).startsWith("z" + n + "|"));
    pl.sel = 0;
  };
  function api(g, mode) {
    /* fireplace dari atas */
    R(g, BOX.x + 6, BOX.y + 8, BOX.w, BOX.h, "#0004");
    R(g, BOX.x, BOX.y, BOX.w, BOX.h, "#8d4a35", 6);
    for (let i = 0; i < 6; i++) {
      R(g, BOX.x + 2 + i * 14, BOX.y + 2, 12, 9, "#a1553b");
      R(g, BOX.x + 2 + i * 14, BOX.y + BOX.h - 11, 12, 9, "#a1553b");
    }
    R(g, BOX.x + 10, BOX.y + 13, BOX.w - 20, BOX.h - 26, "#1b1411");
    g.strokeStyle = "#6d4c41";
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(P.x - 24, P.y - 8);
    g.lineTo(P.x + 24, P.y + 8);
    g.moveTo(P.x + 24, P.y - 8);
    g.lineTo(P.x - 24, P.y + 8);
    g.stroke();
    if (mode == "nyala")
      for (let i = 0; i < 3; i++) E(g, "🔥", P.x - 20 + i * 20, P.y + 6 + Math.sin(performance.now() / 90 + i) * 3, 24);
  }

  /* lukisan watak KITA (pemain), top down */
  const KITA = (x, y, a, sz) => {
    X.save();
    X.translate(x, y);
    X.scale(sz, sz);
    X.rotate(a);
    tpPlBody();
    X.restore();
  };
  const intro = [
    { v: "sejuk", say: "Brrr... sejuklah malam ni! 🥶" },
    { v: "sejuk", say: "Sejuk betul... Nasib baik ada fireplace kat luar dapur ni." },
    { v: "pergi", say: "Cikgu ambil selimut dulu, lepas tu baru nyalakan api." },
  ];
  const akhir = [
    { v: "datang", say: "Brrr, sejuknya! Dah ada selimut, jom nyalakan api." },
    { v: "nyala", say: "Cetuskan mancis... satu, dua, tiga!" },
    { v: "letup", say: "BOOOMM!! 💥" },
    { v: "hitam", say: "Uhuk uhuk! Muka cikgu hitam!! SIAPA MAIN-MAIN DENGAN FIREPLACE NI?! 😡" },
  ];
  const salah = [
    { v: "letup", kita: 1, say: "BOOOMM!! 💥 Alamak, petrol kena bara sebelum disiram air!" },
    {
      v: "gosong",
      kita: 1,
      say: "Uhuk uhuk! Muka saya hitam! 😵 Game over! Ingat, air dulu. (Di dunia sebenar, JANGAN sekali-kali main petrol dengan api.)",
    },
  ];
  function begin(list, fin) {
    A = { list, i: 0, t: 0, all: 0, fin };
    st = "cs";
    if (list[0].v == "letup") bum();
  }
  function bum() {
    nz(0.9, 0.6, 700);
    tone(120, 0.6, "sawtooth", 0.3, 50);
    shk = 18;
  }
  function next() {
    if (!A) return;
    A.t = 0;
    if (++A.i >= A.list.length) {
      const f = A.fin;
      A = null;
      st = "play";
      f();
    } else if (A.list[A.i].v == "letup") bum();
    else tone(620, 0.12, "triangle", 0.14, 760);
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
    const sh = v == "letup" && A.t < 0.8 ? Math.sin(A.t * 70) * 10 : 0;
    g.translate(sh, 0);
    window.CSVIEW(g, 985);
    g.drawImage(RHBY.bg, 0, 0);
    api(g, v == "nyala" ? "nyala" : "");
    const Q = Math.PI / 2;
    if (s.kita) {
      const y = P.y - 52 - (v == "letup" ? Math.min(1, A.t * 3) * 16 : 14);
      if (v == "letup") E(g, "💥", P.x, P.y + 18, 90);
      KITA(P.x, y, Q, 2.4);
      if (v == "gosong") {
        O(g, P.x, y + 4, 13, 11, "rgba(20,15,12,.72)");
        O(g, P.x - 5, y + 7, 3, 3, "#fff");
        O(g, P.x + 5, y + 7, 3, 3, "#fff");
        for (let i = 0; i < 7; i++)
          O(
            g,
            P.x - 36 + i * 12,
            y - 20 - ((t * 26 + i * 9) % 40),
            7 + (i % 3) * 2,
            7 + (i % 3) * 2,
            "rgba(70,70,70,.5)",
          );
        E(g, "😵", P.x + 38, y - 4, 22);
      }
    } else if (v == "sejuk") {
      const x = P.x + Math.sin(t * 45) * 1.5;
      CIKGU(x, P.y - 52, Q, 1.7);
      E(g, "🥶", x + 34, P.y - 66, 20);
      E(g, "❄️", x - 40, P.y - 70 + Math.sin(t * 3) * 5, 18);
    } else if (v == "pergi") {
      CIKGU(P.x - u * 140, P.y - 52 + u * 30, Math.atan2(30, -140), 1.7);
    } else if (v == "datang") {
      CIKGU(P.x - 140 + u * 140, P.y - 22 - u * 30, Math.atan2(-30, 140), 1.7);
      E(g, "🧣", P.x - 118 + u * 140, P.y - 20 - u * 30, 18);
    } else if (v == "nyala") {
      CIKGU(P.x, P.y - 52, Q, 1.7);
      E(g, "✨", P.x, P.y - 24, 20);
    } else if (v == "letup") {
      E(g, "💥", P.x, P.y + 18, 90);
      CIKGU(P.x, P.y - 52 - Math.min(1, A.t * 3) * 16, Q, 1.7);
    } else {
      const y = P.y - 68;
      CIKGU(P.x, y, Q, 1.7);
      O(g, P.x, y + 6, 13, 12, "rgba(20,15,12,.78)");
      O(g, P.x - 5, y + 7, 3, 3, "#fff");
      O(g, P.x + 5, y + 7, 3, 3, "#fff");
      for (let i = 0; i < 7; i++)
        O(
          g,
          P.x - 36 + i * 12,
          y - 20 - ((t * 26 + i * 9) % 40),
          7 + (i % 3) * 2,
          7 + (i % 3) * 2,
          "rgba(70,70,70,.5)",
        );
      E(g, "💢", P.x + 38, y - 4, 22);
    }
    g.restore();
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    rr(0, 0, W, 44, "#000");
    rr(0, H - 150, W, 150, "#000");
    rr(90, H - 138, W - 180, 104, "#fff8e1");
    if (s.kita) KITA(148, H - 86, 0, 3);
    else CIKGU(148, H - 86, 0, 2.4);
    txt(s.kita ? "Awak" : "Cikgu Salmah", 200, H - 108, 16, s.kita ? "#1565c0" : "#c62828", "left");
    wrap(s.say, 200, H - 78, W - 320, 24, 19, "#222");
    txt("Ketik / Enter untuk seterusnya ▶▶", W / 2, H - 12, 13, "#ccc");
    g.restore();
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

  /* botol petrol di Stor Lama */
  const _sh = window.KH4shed;
  window.KH4shed = (g, px, py) => {
    if (_sh) _sh(g, px, py);
    if (lv != N || has.petrol) return;
    g.save();
    O(g, PT.x, PT.y, 30 + Math.sin(performance.now() / 200) * 4, 30, "#ffd54f66");
    R(g, PT.x - 12, PT.y - 14, 24, 34, "#c62828", 6);
    R(g, PT.x - 5, PT.y - 24, 10, 11, "#212121", 2);
    E(g, "⛽", PT.x, PT.y + 11, 16);
    g.font = "bold 14px sans-serif";
    g.fillStyle = "#fff";
    g.fillText("Botol Petrol", PT.x, PT.y - 36);
    g.restore();
    if (Math.hypot(px - PT.x, py - PT.y) < 52 && zp("Petrol", "⛽") !== false) {
      has.petrol = true;
      toast(
        has.air ? "Dapat petrol! Pergi Fireplace — AIR DULU! 💧" : "Dapat petrol! Jangan lupa sejag air kat Dapur 💧",
      );
    }
  };
  /* sejag air di Dapur */
  const meja = () => FL[0].F.find((o) => o.n == "Meja Dapur");
  const _ga = getAct;
  getAct = function () {
    if (lv == N && st == "play" && !has.air && !pl.hid && !(trn.t > 0) && !(pl.fl | 0) && nearR(meja(), 36))
      return {
        l: "Ambil sejag air 💧",
        f: () => {
          if (zp("Sejag Air", "💧") !== false) has.air = true;
        },
      };
    return _ga.apply(this, arguments);
  };
  const _bk = drawBK;
  drawBK = function () {
    _bk.apply(this, arguments);
    if (lv != N || pl.fl | 0 || has.air) return;
    const m = meja(),
      x = m.x + m.w / 2,
      y = m.y + m.h / 2;
    X.save();
    O(X, x, y, 24, 24, "#ffd54f66");
    E(X, "🫗", x, y + 9, 24);
    X.restore();
  };
  /* butang pilih tuang di Fireplace */
  const bar = document.createElement("div");
  bar.style.cssText = "position:fixed;left:0;right:0;top:64px;z-index:70;display:none;gap:10px;justify-content:center";
  document.body.appendChild(bar);
  const btn = (k, label, c) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.dataset.tuang = k;
    b.style.cssText =
      "font:bold 16px sans-serif;padding:12px 16px;border:0;border-radius:12px;color:#fff;background:" + c;
    b.onpointerdown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      pilih(k);
    };
    bar.appendChild(b);
    return b;
  };
  const bAir = btn("air", "💧 Tuang air (1)", "#1e88e5"),
    bPet = btn("petrol", "⛽ Tuang petrol (2)", "#c62828");
  function pilih(k) {
    if (lv != N || st != "play" || !dekat || tuang || !has[k]) return;
    if (k == "petrol" && !air) {
      has = {};
      zr();
      begin(salah, () => lose());
      return;
    }
    if ((k == "air" && air) || (k == "petrol" && petrol)) return;
    tuang = k;
    prog = 0;
    nz(0.3, 0.2, k == "air" ? 2500 : 900);
  }
  addEventListener(
    "keydown",
    (e) => {
      if (!e.repeat && (e.key == "1" || e.key == "2")) pilih(e.key == "1" ? "air" : "petrol");
    },
    true,
  );
  setInterval(() => {
    const on = lv == N && st == "play" && dekat && !tuang && !petrol && performance.now() - seen < 200;
    bar.style.display = on ? "flex" : "none";
    bAir.style.display = has.air && !air ? "" : "none";
    bPet.style.display = has.petrol ? "" : "none";
  }, 60);

  const _by = window.BYFX;
  window.BYFX = (g, px, py, dt) => {
    if (_by) _by(g, px, py, dt);
    if (lv != N) return;
    g.save();
    api(g, "");
    seen = performance.now();
    const d = Math.hypot(px - P.x, py - P.y);
    dekat = d < 95;
    g.textAlign = "center";
    g.font = "bold 15px sans-serif";
    const tag = (t, x, y) => {
      const w = g.measureText(t).width + 18;
      R(g, x - w / 2, y - 17, w, 24, "#000c");
      g.fillStyle = "#fff";
      g.fillText(t, x, y);
    };
    if (!petrol) {
      O(g, P.x, P.y, 60 + Math.sin(performance.now() / 200) * 4, 46, "#ffd54f33");
      tag(
        !has.air && !air
          ? "Fireplace — ambil air & petrol dulu"
          : air && !has.petrol
            ? "Sekarang ambil petrol di Stor"
            : air
              ? "Tuang petrol ⛽"
              : "Tuang yang mana dulu?",
        P.x,
        P.y - 42,
      );
      if (tuang) {
        if (!dekat) tuang = null;
        else {
          prog += dt;
          E(g, tuang == "air" ? "💧" : "⛽", P.x + Math.sin(prog * 20) * 8, P.y - 6, 26);
          R(g, P.x - 50, P.y - 70, 100, 10, "#333");
          R(g, P.x - 50, P.y - 70, 100 * Math.min(1, prog / 1.8), 10, "#76ff03");
          if (prog >= 1.8) {
            if (tuang == "air") {
              air = true;
              buang("Sejag Air");
              has.air = false;
              toast("Fireplace dah disiram 💧");
            } else {
              petrol = true;
              buang("Petrol");
              toast("Siap! Jauhkan diri 🏃");
            }
            tuang = null;
          }
        }
      }
    } else {
      tag("Lari jauh dari fireplace!", px, py - 40);
      if (d > 260) {
        petrol = false;
        air = false;
        has = { air: true, petrol: true };
        dekat = false;
        begin(akhir, () => {
          pranks[N].set = true;
          pranks[N].done = true;
          winG();
        });
      }
    }
    g.restore();
  };
  /* fireplace jadi halangan hanya untuk level ni */
  const HAL = { n: "Fireplace", x: BOX.x, y: BOX.y, w: BOX.w, h: BOX.h };
  const _bm = beginM;
  beginM = function () {
    _bm.apply(this, arguments);
    if (lv == N && st == "play") begin(intro, () => toast("Ambil sejag air (Dapur) & petrol (Stor Lama)"));
  };
  const _rs = reset;
  reset = function () {
    _rs.apply(this, arguments);
    A = null;
    has = {};
    tuang = null;
    prog = 0;
    air = petrol = dekat = false;
    const S = window.RHBY && RHBY.SOLID;
    if (S) {
      const i = S.indexOf(HAL);
      if (i >= 0) S.splice(i, 1);
      if (lv == N) S.push(HAL);
    }
    if (lv == N) LV[N].ln = "Rumah Cikgu Salmah — Babak Khas 12";
  };
  const _tg = tgt;
  tgt = function () {
    if (lv != N || esc) return _tg.apply(this, arguments);
    if (pl.fl | 0) {
      const q = nst(pl.x, pl.y);
      return { x: q.x, y: q.y, l: "🪜 Turun ke bawah" };
    }
    if (!has.air && !air) {
      const m = meja();
      return { x: m.x + m.w / 2, y: m.y + m.h / 2, l: "💧 Sejag air" };
    }
    return has.petrol
      ? { x: 542, y: 40, l: "🔥 Fireplace (belakang Dapur)" }
      : { x: 480, y: 628, l: "⛽ Stor Lama (halaman depan)" };
  };
})();
