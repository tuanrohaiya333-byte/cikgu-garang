/* ===== BABAK KHAS: LEVEL 14 — SAUNA BUSUK (level 85) ===== */
(() => {
  const N = 85,
    BOM = { x: 600, y: 450 },
    CH = { x: 296, y: 279 };
  pranks[N] = T0("Sauna Busuk", "💣", {
    wx: -999,
    wy: -999,
    txt: "BUSUKNYA!! SIAPA CAMPAK BOM BUSUK NI?! 🤢",
    em: "🤢",
    re: "💨",
  });
  LV[N] = {
    ...LV[72],
    no: "Babak Khas: Level 14",
    n: "Sauna Busuk",
    p: N,
    ic: "💣",
    fc: "😌",
    story: "Cikgu Salmah bersenam dekat sauna. Jom sediakan bom busuk untuk dia!",
    obj: "Ambil BOM BUSUK (Basement, pintu tersembunyi belakang Tangga Kiri) → Halaman Belakang → naik tangga ke ATAS SAUNA → campak bom!",
    s: ["Ambil bom busuk di Basement", "Naik atas sauna & campak bom"].map((l) =>
      stp(l, { x: -999, y: -999, w: 1, h: 1 }, "💣", () => false),
    ),
  };
  LV[N].storyA = LV[N].story;
  window.BKX = Object.assign({}, window.BKX, { [N]: { wtxt: "Tunggu Cikgu kena bau 🤢" } });
  let A = null,
    seen = 0;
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
  const bom = (g, x, y, r) => {
    O(g, x, y, r, r, "#37474f");
    O(g, x - r * 0.3, y - r * 0.3, r * 0.25, r * 0.25, "#90a4ae");
    g.strokeStyle = "#76ff03";
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(x + r * 0.5, y - r * 0.7);
    g.quadraticCurveTo(x + r, y - r * 1.6, x + r * 1.5, y - r * 1.2);
    g.stroke();
    E(g, "🤢", x, y + r * 0.4, r);
  };
  const gas = (g, x, y, t, n, s) => {
    for (let i = 0; i < n; i++) {
      const u = (t * 0.35 + i / n) % 1;
      O(
        g,
        x + Math.sin(i * 2.4 + t) * s * u,
        y + Math.cos(i * 1.7 + t) * s * 0.7 * u,
        9 + u * 20,
        9 + u * 20,
        "rgba(124,179,66," + (0.6 * (1 - u)).toFixed(2) + ")",
      );
    }
  };
  const KITA = (g, x, y, a, sz) => {
    g.save();
    g.translate(x, y);
    g.scale(sz, sz);
    g.rotate(a);
    tpPlBody();
    g.restore();
  };
  const intro = [
    { v: "senam", say: "Satu, dua, tiga, empat! Sihat badan, segar otak! 💪" },
    { v: "senam", say: "Lima, enam, tujuh, lapan! Fuhh, berpeluh sungguh." },
  ];
  const pergi = [
    { v: "cakap", say: "Lenguh pula badan lepas bersenam. Cikgu nak masuk sauna lah! 🧖" },
    { v: "masuk", say: "Ahhh, masa untuk berehat dalam sauna~" },
  ];
  const akhir = [
    { v: "campak", say: "Hup! Bom busuk masuk ikut lubang atas bumbung!" },
    { v: "bau", say: "Hmm? Bau apa ni... 🤨" },
    { v: "keluar", say: "Uwekk!! Busuknya!! Tak boleh tahan!! 🤢" },
    { v: "marah", say: "SIAPA CAMPAK BOM BUSUK DALAM SAUNA NI?! 😡" },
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
      if (A.list[A.i].v == "bau") nz(0.6, 0.4, 500);
      else tone(620, 0.12, "triangle", 0.14, 760);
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
      u = Math.min(1, A.t / 2),
      g = X;
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = "#6fae3f";
    g.fillRect(0, 0, W, H);
    window.CSVIEW(g, 375);
    g.drawImage(RHBY.bg, 0, 0);
    if (v == "senam") {
      const k = (Math.sin(t * 6) + 1) / 2;
      CIKGU(505, 420 - k * 8, Math.PI / 2 + (k - 0.5) * 0.7, 1.7 + k * 0.2);
      E(g, "💦", 540, 398, 18);
    } else if (v == "cakap") {
      CIKGU(505, 420, Math.PI, 1.7);
      E(g, "🧖", 540, 385, 24);
    } else if (v == "masuk") {
      if (u < 0.95) CIKGU(505 - u * 150, 420 - u * 45, Math.atan2(-45, -150), 1.7);
      else gas(g, 200, 300, 0, 0, 0);
    } else if (v == "campak") {
      KITA(g, 320, 360, Math.atan2(-81, -24), 1.8);
      if (u < 0.75) {
        const k = u / 0.75;
        bom(
          g,
          320 + (CH.x - 320) * k,
          340 + (CH.y - 340) * k - Math.sin(k * Math.PI) * 55,
          13 * (1 + Math.sin(k * Math.PI) * 0.4),
        );
      } else E(g, "💨", CH.x, CH.y + 8, 30);
    } else if (v == "bau") {
      KITA(g, 320, 360, -Math.PI / 2, 1.8);
      gas(g, CH.x, CH.y, t, 9, 50);
      E(g, "❓", 175, 330, 30);
    } else {
      gas(g, 233, 350, t, 18, 130);
      gas(g, 352, 378, t + 0.5, 8, 60);
      if (v == "keluar") {
        const x = 355 + u * 150;
        CIKGU(x, 385 + u * 30 + Math.sin(t * 25) * 2, 0, 1.7);
        E(g, "🤢", x + 8, 350, 24);
      } else {
        CIKGU(505, 415 + Math.sin(t * 18) * 2, Math.PI, 1.9);
        E(g, "😡", 505, 378, 24);
        E(g, "💢", 545, 400, 22);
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
  /* bom busuk dalam Basement */
  window.KHBS = (g, px, py) => {
    if (lv != N || Z.n) return;
    g.save();
    O(g, BOM.x, BOM.y, 34 + Math.sin(performance.now() / 200) * 4, 34, "#ffd54f66");
    bom(g, BOM.x, BOM.y + 2, 17);
    g.font = "bold 14px sans-serif";
    g.fillStyle = "#fff";
    g.fillText("Bom Busuk", BOM.x, BOM.y - 40);
    g.restore();
    if (Math.hypot(px - BOM.x, py - BOM.y) < 52 && zp("Bom Busuk", "💣") !== false) {
      Z.n = 1;
      begin(pergi, () => toast("Cikgu dah masuk sauna! Pergi Halaman Belakang & naik tangga sauna 🪜"));
    }
  };
  /* butang campak (atas bumbung) */
  const bar = document.createElement("div");
  bar.style.cssText = "position:fixed;left:0;right:0;top:64px;z-index:70;display:none;justify-content:center";
  const b = document.createElement("button");
  b.textContent = "💣 Campak bom busuk (1)";
  b.style.cssText =
    "font:bold 17px sans-serif;padding:13px 18px;border:0;border-radius:12px;color:#fff;background:#558b2f";
  bar.appendChild(b);
  document.body.appendChild(bar);
  const boleh = () => lv == N && st == "play" && window.BYROOF && Z.n == 1 && performance.now() - seen < 200;
  function campak() {
    if (!boleh()) return;
    Z.n = 2;
    zr();
    begin(akhir, () => {
      pranks[N].set = true;
      pranks[N].done = true;
      winG();
    });
  }
  b.onpointerdown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    campak();
  };
  addEventListener(
    "keydown",
    (e) => {
      if (!e.repeat && e.key == "1") campak();
    },
    true,
  );
  setInterval(() => {
    bar.style.display = boleh() ? "flex" : "none";
  }, 60);
  let spr = null,
    gaya;
  function sprite() {
    if (spr && gaya === !!window.SANGGUL) return spr;
    gaya = !!window.SANGGUL;
    const ambil = (c) => {
      X.save();
      X.setTransform(W / C.width, 0, 0, H / C.height, 0, 0); /* 1 unit = 1 piksel, termasuk mod Chromebook */
      X.globalAlpha = 1;
      X.fillStyle = c;
      X.fillRect(0, 0, 120, 120);
      CIKGU(60, 60, Math.PI / 2, 1.6);
      const d = X.getImageData(0, 0, 120, 120);
      X.restore();
      return d;
    };
    const k = ambil("#000"),
      w = ambil("#fff").data,
      q = k.data;
    for (let i = 0; i < q.length; i += 4) {
      const al = 255 - (w[i + 1] - q[i + 1]);
      q[i + 3] = al;
      if (al) for (let j = 0; j < 3; j++) q[i + j] = (q[i + j] * 255) / al;
    }
    spr = document.createElement("canvas");
    spr.width = spr.height = 120;
    spr.getContext("2d").putImageData(k, 0, 0);
    return spr;
  }
  const _by = window.BYFX;
  window.BYFX = (g, px, py, dt) => {
    if (_by) _by(g, px, py, dt);
    if (lv != N) return;
    seen = performance.now();
    g.save();
    const tag = (t, x, y) => {
      g.font = "bold 15px sans-serif";
      g.textAlign = "center";
      const w = g.measureText(t).width + 18;
      g.fillStyle = "#000c";
      g.fillRect(x - w / 2, y - 17, w, 24);
      g.fillStyle = "#fff";
      g.fillText(t, x, y);
    };
    if (!Z.n) {
      const t = performance.now() / 1000,
        k = (Math.sin(t * 6) + 1) / 2;
      const y = 420 - k * 8,
        z = 1.3 + k * 0.15;
      O(g, 505, 420, 70, 70, "rgba(255,23,68,.18)");
      g.save();
      g.translate(505, y);
      g.rotate((k - 0.5) * 0.7);
      g.drawImage(sprite(), -37.5 * z, -37.5 * z, 75 * z, 75 * z);
      g.restore();
      E(g, "💦", 535, 398, 16);
      if (Math.hypot(px - 505, py - 420) < 70 && st == "play") {
        toast("Cikgu nampak awak! 😡");
        lose();
      }
    }
    if (Z.n == 1 && !window.BYROOF) {
      O(g, 402, 366, 52 + Math.sin(performance.now() / 200) * 4, 56, "#ffd54f55");
      tag("🪜 Naik atas sauna", 402, 300);
      if (px > 358 && px < 446 && py > 318 && py < 418) {
        window.BYSET = [320, 380];
        window.BYROOF = true;
        tone(300, 0.2, "triangle", 0.15, 600);
      }
    }
    if (window.BYROOF && Z.n == 1) {
      O(g, CH.x, CH.y, 30 + Math.sin(performance.now() / 200) * 4, 30, "#ffd54f77");
      tag("Cikgu ada kat bawah... campak bom!", 233, 225);
    }
    if ((Z.n && !window.BYROOF) || window.BYROOF) E(g, "🧖", 170, 300, 26);
    g.restore();
  };
  /* Level ni Cikgu ada kat LUAR (senaman → sauna), jadi dia tiada dalam rumah */
  const keluar = () => Object.assign(T, { x: -999, y: -999, fl: 0, st: "patrol", seenT: 0, pth: [], want: null });
  const _ut = updT;
  updT = function (dt) {
    if (lv != N) return _ut.apply(this, arguments);
    keluar();
  };
  const _dT = drawT;
  drawT = function () {
    if (lv == N && T.x < -500) return;
    return _dT.apply(this, arguments);
  };
  const _bm = beginM;
  beginM = function () {
    _bm.apply(this, arguments);
    if (lv == N) keluar();
    if (lv == N && st == "play") begin(intro, () => toast("Ambil bom busuk di Basement (belakang Tangga Kiri) 💣"));
  };
  const _rs = reset;
  reset = function () {
    _rs.apply(this, arguments);
    A = null;
    window.BYROOF = false;
    window.BYSET = null;
    if (lv == N) LV[N].ln = "Rumah Cikgu Salmah — Babak Khas 14";
  };
  const _tg = tgt;
  tgt = function () {
    if (lv != N || esc) return _tg.apply(this, arguments);
    if (pl.fl | 0) {
      const q = nst(pl.x, pl.y);
      return { x: q.x, y: q.y, l: "🪜 Turun ke bawah" };
    }
    return Z.n ? { x: 542, y: 40, l: "🧖 Sauna (belakang Dapur)" } : { x: 383, y: 358, l: "🕳 Basement" };
  };
})();
