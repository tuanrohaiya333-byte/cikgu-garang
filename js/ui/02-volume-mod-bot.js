/* ===== V18.1: VOLUME MUZIK & SFX (sehingga 300%) ===== */
let MS = null,
  AMBG = null,
  volM = 1,
  volS = 1;
(() => {
  const g = (k) => {
    try {
      const v = parseFloat(localStorage.getItem(k));
      return isNaN(v) ? 1 : Math.max(0, Math.min(3, v));
    } catch (e) {
      return 1;
    }
  };
  volM = g("pcg_volM");
  volS = g("pcg_volS");
})();
function applyVol() {
  if (MG) MG.gain.value = 0.5 * volS;
  if (AMBG) AMBG.gain.value = volS;
}
function volAdj(i, d) {
  let v = Math.round(((i ? volS : volM) + d * 0.25) * 4) / 4;
  v = Math.max(0, Math.min(3, v));
  if (i) volS = v;
  else volM = v;
  try {
    localStorage.setItem(i ? "pcg_volS" : "pcg_volM", v);
  } catch (e) {}
  ia();
  applyVol();
  if (i) tone(880, 0.12, "square", 0.25);
  else if (AC) mN(m2f(76), AC.currentTime, 0.25, "square", 0.2);
}
const _smv = setM;
setM = function () {
  _smv();
  for (let i = 0; i < 2; i++) {
    const y = 104 + i * 50,
      v = i ? volS : volM;
    rr(430, y + 4, 36, 36, "#1565c0");
    txt("−", 448, y + 31, 26);
    rr(556, y + 4, 36, 36, "#1565c0");
    txt("+", 574, y + 31, 26);
    txt(Math.round(v * 100) + "%", 511, y + 30, 18, v > 1 ? "#ffca28" : v == 0 ? "#ff8a80" : "#fff");
  }
  txt(
    "🔊 Volume: pilih Muzik / SFX → tekan  −  /  +  (boleh sampai 300%)",
    W / 2,
    686,
    13,
    "#b0bec5",
    "center",
    "normal",
  );
};
const _scv = setClick;
setClick = function (x, y) {
  ia();
  for (let i = 0; i < 2; i++) {
    const ry = 104 + i * 50;
    if (y > ry + 4 && y < ry + 40) {
      if (x > 430 && x < 466) {
        setSel = i;
        volAdj(i, -1);
        return;
      }
      if (x > 556 && x < 592) {
        setSel = i;
        volAdj(i, 1);
        return;
      }
    }
  }
  _scv(x, y);
};
addEventListener(
  "keydown",
  (e) => {
    if (st != "set" || setSel > 1) return;
    const k = e.key;
    if (k == "-" || k == "_" || k == "[") {
      volAdj(setSel, -1);
    } else if (k == "+" || k == "=" || k == "]") {
      volAdj(setSel, 1);
    } else return;
    e.preventDefault();
    e.stopImmediatePropagation();
  },
  true,
);

/* ===== V18.3: MOD HURU-HARA (Developer) ===== */
const CHS = [
    ["tr", "🧑‍🏫 Cikgu Salmah", ["Normal", "🤝 Kawan (ikut kita)", "🧍 Jadi NPC (merayau)", "🐾 Jadi Pet (rapat)"]],
    ["nc", "👮 NPC tangkap Cikgu Salmah"],
    ["np", "🐾 Semua NPC jadi pet kita"],
    ["ts", "⏩ Kelajuan masa", ["x1", "x0.5 (perlahan)", "x1.5", "x2 (laju)"]],
    ["sn", "🔇 Senyap (tiada bunyi langkah)"],
    ["tp", "🌀 Cikgu teleport rawak (6s)"],
    ["dc", "💃 Disko: Cikgu menari (3s)"],
    ["pw", "🚀 Kita laju (x1.6)"],
  ],
  TSV = [1, 0.5, 1.5, 2];
const chV = (k) => (DEV.on && DEV.ch && DEV.ch[k]) | 0,
  ct9 = { tp: 6, dc: 9, h: 0, rp: 0, st: 0 };
function chSet(i) {
  const c = CHS[i];
  DEV.ch = DEV.ch || {};
  DEV.ch[c[0]] = c[2] ? ((DEV.ch[c[0]] | 0) + 1) % c[2].length : DEV.ch[c[0]] ? 0 : 1;
  dsv();
  tone(DEV.ch[c[0]] ? 880 : 440, 0.1, "triangle", 0.15);
}
function chOff() {
  DEV.ch = {};
  dsv();
  tone(300, 0.15, "square", 0.1);
}
function chTp() {
  const P = pl;
  for (let i = 0; i < 60; i++) {
    const x = 50 + Math.random() * (W - 100),
      y = 60 + Math.random() * (H - 120);
    if (!hit(x, y, 12) && D(x - P.x, y - P.y) > 130) {
      T.x = x;
      T.y = y;
      T.pth = [];
      toast("🌀 Cikgu Salmah teleport!");
      return;
    }
  }
}
const _ut9 = updT;
updT = function (dt) {
  const r = chV("tr"),
    P = pl;
  if (chV("sn")) P.noise = 0;
  if (chV("tp")) {
    ct9.tp -= dt;
    if (ct9.tp <= 0) {
      ct9.tp = 6;
      if (T.st != "reaksi" && T.st != "lari") chTp();
    }
  }
  if (chV("dc")) {
    ct9.dc -= dt;
    if (ct9.dc <= 0) {
      ct9.dc = 9;
      if (T.st != "reaksi" && T.st != "lari") {
        T.frz = 3;
        toast("💃 Cikgu Salmah menari disko!");
      }
    }
  }
  if (!r || T.st == "reaksi" || T.st == "lari" || T.frz > 0) {
    _ut9(dt);
    return;
  }
  T.st = "patrol";
  T.seenT = 0;
  T.lostT = 0;
  ct9.h -= dt;
  ct9.rp -= dt;
  if (T.hp > 0) T.hp -= dt;
  const pr = pranks.find((p) => p.set && !p.done);
  if (pr) {
    if (T.fl != pr.fl) {
      if (ct9.h <= 0) {
        ct9.h = 1;
        tHop(pr.fl);
      }
      return;
    }
    const d = D(T.x - pr.wx, T.y - pr.wy);
    if (d < 38) {
      const iv = P.iv;
      P.iv = 5;
      _ut9(dt);
      P.iv = iv;
      if (T.st == "patrol") T.seenT = 0;
      ct9.st = 0;
      return;
    }
    if (ct9.rp <= 0 || !T.pth.length) {
      ct9.rp = 1;
      T.pth = path(T.x, T.y, pr.wx, pr.wy);
    }
    walk(75, dt);
    ct9.st += dt;
    if (ct9.st > 6) {
      ct9.st = 0;
      T.x = pr.wx;
      T.y = pr.wy;
      T.pth = [];
    }
    return;
  }
  ct9.st = 0;
  if (r == 2) {
    if (!T.pth.length) {
      T.wait -= dt;
      if (T.wait <= 0) {
        T.wp = (T.wp + 1) % WP.length;
        gw();
        T.wait = 1 + Math.random() * 2;
      }
    }
    walk(48, dt);
    return;
  }
  if (T.fl != P.fl) {
    if (ct9.h <= 0) {
      ct9.h = 1;
      tHop(P.fl);
    }
    return;
  }
  const d = D(T.x - P.x, T.y - P.y),
    keep = r == 3 ? 34 : 75;
  if (d > keep) {
    if (ct9.rp <= 0 || !T.pth.length) {
      ct9.rp = 0.45;
      T.pth = path(T.x, T.y, P.x, P.y);
    }
    walk(Math.min(150, 50 + d * 0.8), dt);
  } else T.pth = [];
};
function chPet(n, i, dt) {
  setF(pl.fl);
  if (n.f != pl.fl) {
    n.f = pl.fl;
    n.x = pl.x + (Math.random() - 0.5) * 30;
    n.y = pl.y + (Math.random() - 0.5) * 30;
    n.pth = [];
  }
  n.al = 0;
  const d = D(n.x - pl.x, n.y - pl.y),
    keep = 30 + (i % 6) * 10;
  if (d > keep) {
    n.rp = (n.rp || 0) - dt;
    if (n.rp <= 0 || !n.pth.length) {
      n.rp = 0.5 + Math.random() * 0.3;
      n.pth = path(n.x, n.y, pl.x, pl.y);
    }
    mvN(n, dt, Math.min(140, 45 + d));
  } else n.pth = [];
}
function chCatch(n, dt) {
  if (n.f != T.fl || T.st == "reaksi" || T.st == "lari") return 0;
  n.cdc = (n.cdc || 0) - dt;
  if (n.cdc > 0) return 0;
  const d = D(n.x - T.x, n.y - T.y);
  if (d > 300) return 0;
  setF(n.f);
  n.rp = (n.rp || 0) - dt;
  if (n.rp <= 0 || !n.pth.length) {
    n.rp = 0.5;
    n.pth = path(n.x, n.y, T.x, T.y);
  }
  mvN(n, dt, 70);
  if (d < 22 && !(T.frz > 0)) {
    T.frz = 5;
    n.cdc = 14;
    n.pth = [];
    tone(200, 0.3, "square", 0.15, 100);
    toast("👮 " + (n.nm || "NPC") + " tangkap Cikgu Salmah! 🚨");
  }
  return 1;
}
const _un9 = updNP;
updNP = function (dt) {
  const pets = chV("np"),
    nc = chV("nc");
  if (chV("sn")) pl.noise = 0;
  if (!pets && !nc) {
    _un9(dt);
    return;
  }
  const all = NP,
    rest = [];
  all.forEach((n, i) => {
    if (pets && n.t != "p") {
      chPet(n, i, dt);
      return;
    }
    if (chCatch(n, dt)) return;
    rest.push(n);
  });
  NP = rest;
  try {
    _un9(dt);
  } finally {
    NP = all;
  }
  setF(pl.fl);
};
const _up9 = update;
update = function (dt) {
  _up9(dt * TSV[chV("ts")] * 1);
  if (chV("pw") && (K.w || K.a || K.s || K.d || K.arrowup || K.arrowdown || K.arrowleft || K.arrowright)) {
    const q = dt * 0.6 * (K.shift ? 160 : 95),
      dx = (K.d || K.arrowright ? 1 : 0) - (K.a || K.arrowleft ? 1 : 0),
      dy = (K.s || K.arrowdown ? 1 : 0) - (K.w || K.arrowup ? 1 : 0),
      m = D(dx, dy) || 1,
      nx = pl.x + (dx / m) * q,
      ny = pl.y + (dy / m) * q;
    if (!hit(nx, pl.y, 9)) pl.x = cl(nx, 8, W - 8);
    if (!hit(pl.x, ny, 9)) pl.y = cl(ny, 8, H - 8);
  }
};
function chM() {
  const g = X.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#3b0a2e");
  g.addColorStop(1, "#12122e");
  X.fillStyle = g;
  X.fillRect(0, 0, W, H);
  txt("🌪 MOD HURU-HARA", W / 2, 76, 42, "#ff80ab");
  txt(
    "Mod Developer sahaja • kesan aktif semasa bermain level • disimpan automatik",
    W / 2,
    106,
    14,
    "#f8bbd0",
    "center",
    "normal",
  );
  CHS.forEach((c, i) => {
    const x = 60 + (i % 2) * 450,
      y = 140 + (i >> 1) * 84,
      v = chV(c[0]),
      on = v > 0;
    rr(x, y, 420, 66, on ? "#ad1457" : "rgba(255,255,255,.1)");
    X.strokeStyle = on ? "#ff80ab" : "#607d8b";
    X.lineWidth = 2;
    X.strokeRect(x, y, 420, 66);
    txt(c[1] + "  [" + (i + 1) + "]", x + 210, y + 27, 17);
    txt(
      c[2] ? "▶ " + c[2][v] : on ? "☑ HIDUP" : "☐ MATI",
      x + 210,
      y + 52,
      15,
      on ? "#fff59d" : "#b0bec5",
      "center",
      "normal",
    );
  });
  rr(60, 500, 200, 44, "#37474f");
  txt("🧹 Matikan Semua", 160, 529, 16);
  rr(40, 610, 200, 44, "#1565c0");
  txt("◀ KEMBALI", 140, 640, 20);
  txt(
    "Klik kotak atau tekan 1–8 • Esc kembali • Cikgu Kawan/NPC/Pet akan berjalan sendiri ke prank yang dipasang",
    W / 2,
    684,
    13,
    "#90a4ae",
    "center",
    "normal",
  );
}
const _fr9 = frame;
frame = function (t) {
  if (st == "chaos") {
    requestAnimationFrame(frame);
    FDT = Math.min(0.05, (t - (frame.l || t)) / 1000);
    frame.l = t;
    X.setTransform(1, 0, 0, 1, 0, 0);
    chM();
    drawAch();
    return;
  }
  _fr9(t);
  if (st == "play" && DEV.on && DEV.ch) {
    const n = CHS.filter((c) => chV(c[0])).length;
    if (n) {
      X.save();
      X.setTransform(1, 0, 0, 1, 0, 0);
      txt("🌪 Huru-Hara ×" + n, 90, 150, 13, "#ff80ab");
      X.restore();
    }
  }
};
addEventListener(
  "pointerdown",
  (e) => {
    if (st != "chaos") return;
    const r = C.getBoundingClientRect(),
      x = ((e.clientX - r.left) * W) / r.width,
      y = ((e.clientY - r.top) * H) / r.height;
    ia();
    if (x > 40 && x < 240 && y > 610 && y < 654) st = "dat";
    else if (x > 60 && x < 260 && y > 500 && y < 544) chOff();
    else
      CHS.forEach((c, i) => {
        const bx = 60 + (i % 2) * 450,
          by = 140 + (i >> 1) * 84;
        if (x > bx && x < bx + 420 && y > by && y < by + 66) chSet(i);
      });
    e.stopImmediatePropagation();
    e.preventDefault();
  },
  true,
);
addEventListener(
  "keydown",
  (e) => {
    if (st != "chaos") return;
    const k = e.key.toLowerCase();
    if (k == "escape" || k == "backspace") st = "dat";
    else if (k >= "1" && k <= "8") chSet(k - 1);
    e.stopImmediatePropagation();
    e.preventDefault();
  },
  true,
);

/* ===== V19.2: PENGOPTIMUM AUTO (kekal 60fps pada phone) ===== */
(function () {
  let n = 0,
    sum = 0,
    lvl = 0,
    last = 0,
    cool = 0;
  const o = frame;
  frame = function (t) {
    const d = t - (last || t);
    last = t;
    if (st == "play" || (typeof cam != "undefined" && cam == 2 && st != "menu")) {
      if (d > 0 && d < 200) {
        sum += d;
        n++;
      }
    }
    if (n >= 90) {
      const avg = sum / n;
      sum = 0;
      n = 0;
      if (cool > 0) cool--;
      else if (avg > 22 && lvl < 2) {
        lvl++;
        NC = lvl == 1 ? 125 : 100;
        CW = W / NC;
        cool = 2;
        try {
          toast("⚙ Auto-prestasi: kualiti Orang Pertama dikurangkan (" + Math.round(1000 / avg) + " fps)");
        } catch (e) {}
      }
    }
    o(t);
  };
})();

/* ===== V20.1: KEKUNCI PC TAMBAHAN (bantuan ?, slot [ ], tetapan) ===== */
let kbH = 0;
const KBL = [
  ["🎮 DALAM GAME", ""],
  ["W A S D / ← ↑ ↓ →", "Gerak • pusing (kamera Orang Pertama)"],
  ["Shift", "Lari"],
  ["E / Space", "Aksi"],
  ["Q", "Sorok / keluar sorok"],
  ["F  /  G", "Guna gadget  /  tukar gadget"],
  ["1 – 5  /  [  ]", "Pilih slot  /  slot sebelum & seterusnya"],
  ["H", "Petunjuk"],
  ["I  /  J", "Halimunan  /  Bayang panduan"],
  ["C  /  Tab", "Tukar kamera  /  skrin bersih"],
  ["M  /  V", "Tukar HUD  /  tukar radar"],
  ["B  /  N", "Muzik  /  SFX on-off"],
  ["P / Esc", "Jeda"],
  ["R", "Ulang level"],
  ["O", "Setting"],
  ["L", "Skrin penuh"],
  ["📋 MENU & SKRIN LAIN", ""],
  ["↑ ↓ ← →  Enter", "Pilih & sahkan butang"],
  ["1 – 3", "Tahap kesukaran (menu)"],
  ["A  H  K  X  U", "Pencapaian • Harian • Data • Event • Editor"],
  ["V  N", "Mod Muzium / Mod Zoo (menu)"],
  ["Z  X  C", "Mutator (skrin pilih level)"],
  ["Backspace / Esc", "Kembali"],
];
function kbDraw() {
  X.save();
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.globalAlpha = 1;
  X.fillStyle = "rgba(8,10,24,.93)";
  X.fillRect(0, 0, W, H);
  txt("⌨ KEKUNCI KEYBOARD", W / 2, 52, 34, "#ffd54f");
  KBL.forEach((r, i) => {
    const y = 96 + i * 25;
    if (!r[1]) {
      txt(r[0], 60, y + (i ? 12 : 0), 16, "#80cbc4", "left");
      return;
    }
    txt(r[0], 60, y + (i > 16 ? 12 : 0), 14, "#fff", "left");
    txt(r[1], 330, y + (i > 16 ? 12 : 0), 14, "#cfd8dc", "left", "normal");
  });
  txt(
    "Tekan sebarang kekunci / klik untuk tutup  •  buka semula: ? atau F1",
    W / 2,
    H - 18,
    14,
    "#90a4ae",
    "center",
    "normal",
  );
  X.restore();
}
function kbB(t, x, y, al) {
  X.save();
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.globalAlpha = 1;
  X.font = "800 11px system-ui,sans-serif";
  const w = Math.max(19, X.measureText(t).width + 12),
    h = 17,
    bx = Math.round(al == "r" ? x - w : al == "c" ? x - w / 2 : x),
    by = Math.round(y);
  X.shadowColor = "rgba(0,0,0,.55)";
  X.shadowBlur = 4;
  X.shadowOffsetY = 2;
  X.fillStyle = "#8a6a00";
  X.beginPath();
  rrp(bx, by + 2, w, h, 5);
  X.fill();
  X.shadowColor = "transparent";
  X.shadowBlur = 0;
  X.shadowOffsetY = 0;
  const g = X.createLinearGradient(0, by, 0, by + h);
  g.addColorStop(0, "#fffbe6");
  g.addColorStop(1, "#ffd54f");
  X.fillStyle = g;
  X.beginPath();
  rrp(bx, by, w, h, 5);
  X.fill();
  X.strokeStyle = "rgba(255,255,255,.8)";
  X.lineWidth = 1;
  X.stroke();
  X.fillStyle = "#3b2a00";
  X.textAlign = "center";
  X.textBaseline = "alphabetic";
  X.fillText(t, bx + w / 2, by + 12.5);
  X.restore();
}
function kbBadges() {
  if (window.WNOPEN) return;
  const pp = st == "play" || st == "pause";
  if (pp) {
    if (st == "play") {
      [
        ["B", W - 90],
        ["C", W - 132],
        ["Tab", W - 174],
        ["O", W - 216],
      ].forEach((a) => kbB(a[0], a[1] + 19, 146, "c"));
      kbB("H", W - 90, 199, "r");
      kbB("I", W - 134, 235, "r");
      kbB("J", W - 134, 271, "r");
      kbB("L", W - 134, 307, "r");
      if (!cln) {
        if (hm == 2) kbB("M", 44, 16);
        else kbB("M", 298, 15);
        if (rm == 2) kbB("V", 932, 12, "r");
        else kbB("V", 801, 12, "r");
      }
    }
    if (st == "play") txt("1-5 • [ ] • roda = slot", 503, H - 72, 10, "#ffd54f");
    if (st == "pause") {
      kbB("P", 284, 391, "r");
      kbB("R", 494, 391, "r");
      kbB("O", 704, 391, "r");
      kbB("Bksp", 914, 391, "r");
    }
  } else if (st == "menu") {
    kbB("Enter", 636, 444, "r");
    for (let i = 0; i < 3; i++) kbB("" + (i + 1), 229 + i * 190, 348);
    kbB("B", 636, 564, "r");
    kbB("X", 956, 444, "r");
    kbB("U", 956, 512, "r");
    kbB("O", 636, 512, "r");
    kbB("S", 336, 436, "r");
    kbB("V", 336, 512, "r");
    kbB("N", 336, 564, "r");
    kbB("C", 956, 564, "r");
    kbB("K", 166, 16, "r");
    kbB("A", 186, 58, "r");
    kbB("H", 976, 16, "r");
    kbB("W", 592, 622, "r");
  } else if (st == "sel" && tab != 7) {
    kbB("Esc", 178, 52);
    for (let j = 0; j < (tab == 12 ? 1 : tab == 13 ? 3 : 5); j++) kbB("" + (j + 1), 51 + j * 184, 229);
    kbB("Q", 12, 112);
    kbB("E", W - 12, 112, "r");
    [
      ["Z", 0],
      ["X", 1],
      ["C", 2],
    ].forEach((a) => kbB(a[0], 51 + a[1] * 310, 496));
  } else if (st == "shop") {
    for (let i = 0; i < 6; i++) kbB("" + (i + 1), 66 + (i % 3) * 300, 208 + ((i / 3) | 0) * 170);
    kbB("Esc", 178, 52);
  } else if (st == "ach" || st == "daily") kbB("Esc", 178, 52);
  else if (st == "set") {
    kbB("Esc", 374, 581, "r");
    kbB("Bksp", 644, 581, "r");
    kbB("D", 864, 581, "r");
  } else if (st == "dat") kbB("Esc", 236, 622, "r");
}
{
  const _fk = frame;
  frame = function (t) {
    _fk(t);
    if (!TCH && !kbH) kbBadges();
    if (kbH) kbDraw();
  };
}
addEventListener(
  "keydown",
  (e) => {
    if (kbH) {
      kbH = 0;
      e.stopImmediatePropagation();
      e.preventDefault();
      return;
    }
    const k = e.key;
    if ((k == "?" || k == "F1") && ["menu", "pause", "set", "sel", "play", "brief", "win", "lose"].includes(st)) {
      e.stopImmediatePropagation();
      e.preventDefault();
      if (e.repeat) return;
      if (st == "play") pause();
      kbH = 1;
      return;
    }
    if (st == "set" && setSel >= 6 && (k == "ArrowLeft" || k == "ArrowRight")) {
      e.stopImmediatePropagation();
      e.preventDefault();
      return;
    }
    if (st == "play" && (k == "[" || k == "]") && !e.repeat) {
      selSlot(((pl.sel || 0) + (k == "]" ? 1 : 4)) % 5);
      e.stopImmediatePropagation();
      e.preventDefault();
    }
  },
  true,
);
C.addEventListener(
  "pointerdown",
  (e) => {
    if (kbH) {
      kbH = 0;
      e.stopImmediatePropagation();
      e.preventDefault();
    }
  },
  true,
);
{
  const _sk = setM;
  setM = function () {
    _sk();
    if (setSel >= 6) {
      X.save();
      X.strokeStyle = "#ffd54f";
      X.lineWidth = 4;
      X.strokeRect(setSel == 6 ? 140 : 410, 590, 230, 50);
      X.restore();
    }
  };
}

/* ===== BOT: RAKAM & MAIN BALIK (deterministik: benih rawak + dt + input) ===== */
const nseed = () => (_R() * 4294967296) >>> 0;
function seed(a) {
  a >>>= 0;
  B.rng = Math.random = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const _sl = startLevel;
startLevel = function (i) {
  B.sd1 = B.mode == "play" ? B.rec.s1 : nseed();
  seed(B.sd1);
  B.fresh = true;
  B.live = false;
  _sl(i);
};
try {
  B.recOn = localStorage.getItem("pcg_rec") == "1";
} catch (e) {
  B.recOn = false;
}
const _bm = beginM;
beginM = function () {
  _bm();
  if (B.mode == "play") {
    seed(B.rec.s2);
    return;
  }
  B.live = false;
  if (!B.fresh || lv == 35) return;
  B.fresh = false;
  const s2 = nseed();
  seed(s2);
  B.cur = {
    g: "pcgbot",
    v: 1,
    lv,
    s1: B.sd1,
    s2,
    dif,
    sh: Object.assign({}, SH),
    mut: Object.assign({}, MUT),
    cam,
    alt: ALT,
    k0: Object.keys(K).filter((k) => K[k]),
    d: [],
    e: [],
    n: [],
    m: [],
  };
  B.ls = "";
  B.live = !!B.recOn;
};
B.say = (t) => {
  B.msg = t;
  B.mt = 4.5;
};
B.put = (r) => {
  B.mem[r.lv] = r;
  try {
    localStorage.setItem("zbot_" + r.lv, JSON.stringify(r));
  } catch (e) {
    B.say("⚠ Storan penuh — guna 💾 Simpan Fail");
  }
};
B.get = (l) => {
  if (B.mem[l]) return B.mem[l];
  try {
    const r = JSON.parse(localStorage.getItem("zbot_" + l));
    if (r && r.d && r.d.length) {
      B.mem[l] = r;
      return r;
    }
  } catch (e) {}
  return null;
};
B.fin = () => {
  B.live = false;
  const r = B.cur;
  if (!r || !r.d.length) return;
  r.tm = Math.round(tm * 10) / 10;
  B.put(r);
  B.say("🎬 Rakaman Level disimpan! Y: Main Balik (Bot) • U: Simpan Fail");
};
B.save = (l) => {
  const r = B.get(l);
  if (!r) {
    B.say("Tiada rakaman untuk level ini");
    return;
  }
  try {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(r)], { type: "application/json" }));
    a.download = "prank-cikgu-bot-level" + (l + 1) + "-" + Date.now() + ".json";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 600);
    B.say("💾 Rakaman disimpan ke fail");
  } catch (e) {
    B.say("⚠ Gagal simpan fail");
  }
};
const _bi = document.createElement("input");
_bi.type = "file";
_bi.accept = ".json,application/json";
_bi.style.display = "none";
document.body.appendChild(_bi);
_bi.onchange = () => {
  const f = _bi.files[0];
  if (!f) return;
  const fr = new FileReader();
  fr.onload = () => {
    try {
      const r = JSON.parse(fr.result);
      if (r.g != "pcgbot" || !r.d || !r.d.length || typeof r.lv != "number" || !LV[r.lv]) throw 0;
      B.put(r);
      B.say("📂 Rakaman Level " + (r.lv + 1) + " dimuat! Pilih level itu & tekan Bot");
    } catch (e) {
      B.say("⚠ Fail rakaman tidak sah");
    }
  };
  fr.readAsText(f);
  _bi.value = "";
};
B.play = (l) => {
  const r = B.get(l);
  if (!r) {
    B.say("Tiada rakaman untuk level ini");
    return;
  }
  B.orig = { dif, sh: Object.assign({}, SH), mut: Object.assign({}, MUT), cam, alt: ALT };
  B.rec = r;
  B.i = B.ei = B.ni = B.mi = 0;
  dif = r.dif;
  Object.assign(SH, r.sh);
  Object.assign(MUT, r.mut);
  cam = r.cam;
  ALT = r.alt;
  B.mode = "play";
  B.live = false;
  K = {};
  r.k0.forEach((k) => (K[k] = 1));
  startLevel(r.lv);
  beginM();
};
B.stop = (m) => {
  if (B.mode != "play") return;
  B.mode = "";
  const o = B.orig;
  if (o) {
    dif = o.dif;
    Object.assign(SH, o.sh);
    Object.assign(MUT, o.mut);
    cam = o.cam;
    ALT = o.alt;
  }
  K = {};
  tcRun = false;
  tL = tR = 0;
  if (m) B.say(m);
};
B.disp = (ev) => {
  const t = ev[0];
  let e;
  if (t == "kd" || t == "ku")
    e = new KeyboardEvent(t == "kd" ? "keydown" : "keyup", {
      key: ev[1],
      shiftKey: !!ev[2],
      repeat: !!ev[3],
      bubbles: true,
      cancelable: true,
    });
  else if (t == "cd" || t == "cu") {
    const r = C.getBoundingClientRect();
    e = new PointerEvent(t == "cd" ? "pointerdown" : "pointerup", {
      clientX: r.left + ev[1] * r.width,
      clientY: r.top + ev[2] * r.height,
      button: ev[3],
      pointerType: ev[4] || "mouse",
      bubbles: true,
      cancelable: true,
    });
  } else {
    const b = document.querySelector('#tc button[data-k="' + ev[1] + '"]');
    if (!b) return;
    e = new PointerEvent(t == "bd" ? "pointerdown" : "pointerup", { bubbles: true, cancelable: true });
    e.__bot = 1;
    b.dispatchEvent(e);
    return;
  }
  e.__bot = 1;
  (t[0] == "k" ? window : C).dispatchEvent(e);
};
B.fd = function (dt) {
  if (B.mode == "play") {
    const r = B.rec;
    if (st != "play") {
      if (st == "win" || st == "lose")
        B.stop(
          st == "win" ? "🤖 Bot berjaya tamatkan level!" : "⚠ Rakaman tidak sepadan (desync) — kawalan dipulangkan",
        );
      return dt;
    }
    const i = B.i;
    if (i >= r.d.length) {
      B.stop("⚠ Rakaman habis — kawalan dipulangkan");
      return dt;
    }
    while (B.ei < r.e.length && r.e[B.ei][0] <= i) {
      B.disp(r.e[B.ei].slice(1));
      B.ei++;
    }
    while (B.ni < r.n.length && r.n[B.ni][0] <= i) {
      const a = r.n[B.ni++];
      jx = a[1];
      jy = a[2];
      gx = a[3];
      gy = a[4];
      tcRun = !!a[5];
      tL = a[6];
      tR = a[7];
    }
    if (B.mi < r.m.length && r.m[B.mi][0] == i) mdx = r.m[B.mi++][1] / 1e4;
    else mdx = 0;
    if (st != "play") return dt;
    B.i++;
    return r.d[i] / 1e5;
  }
  if (B.live) {
    if (st == "play") {
      dt = Math.round(dt * 1e5) / 1e5;
      const r = B.cur,
        i = r.d.length,
        q = (v) => Math.round(v * 1e3) / 1e3;
      r.d.push(Math.round(dt * 1e5));
      B.q.forEach((ev) => r.e.push([i].concat(ev)));
      B.q.length = 0;
      jx = q(jx);
      jy = q(jy);
      gx = q(gx);
      gy = q(gy);
      const a = [jx, jy, gx, gy, tcRun ? 1 : 0, tL, tR],
        s = a.join();
      if (s != B.ls) {
        B.ls = s;
        r.n.push([i].concat(a));
      }
      mdx = Math.round(mdx * 1e4) / 1e4;
      if (mdx) r.m.push([i, Math.round(mdx * 1e4)]);
    } else if (st == "win") B.fin();
    else if (st != "pause") {
      B.live = false;
      B.q.length = 0;
    }
  }
  return dt;
};
B.btns = () => {
  if (B.mode) return [];
  if (st == "win" && lv != 61 && B.get(lv))
    return [
      { x: W / 2 - 260, y: H - 62, w: 250, h: 42, t: "▶ Main Balik (Bot) [Y]", on: 1, f: () => B.play(lv) },
      { x: W / 2 + 10, y: H - 62, w: 250, h: 42, t: "💾 Simpan Fail [U]", on: 1, f: () => B.save(lv) },
    ];
  if (st == "sel" && tab != 7) {
    const l = TB(selF),
      h = !!B.get(l);
    return [
      { x: 50, y: 556, w: 300, h: 42, t: "▶ Bot: Main Balik Level " + (l + 1), on: h, f: () => B.play(l) },
      { x: 370, y: 556, w: 260, h: 42, t: "💾 Simpan Fail Rakaman", on: h, f: () => B.save(l) },
      { x: 650, y: 556, w: 300, h: 42, t: "📂 Muat Fail Rakaman", on: 1, f: () => _bi.click() },
      {
        x: 50,
        y: 606,
        w: 300,
        h: 38,
        t: B.recOn ? "⏺ Rakam level: HIDUP" : "⏺ Rakam level: MATI",
        on: 1,
        f: () => {
          B.recOn = !B.recOn;
          try {
            localStorage.setItem("pcg_rec", B.recOn ? "1" : "0");
          } catch (e) {}
          tone(B.recOn ? 880 : 440, 0.1, "triangle", 0.15);
          B.say(B.recOn ? "⏺ Rakaman level dihidupkan" : "⏹ Rakaman level dimatikan");
        },
      },
    ];
  }
  return [];
};
B.uiClick = (e) => {
  const b = B.btns();
  if (!b.length) return false;
  const r = C.getBoundingClientRect(),
    x = ((e.clientX - r.left) * W) / r.width,
    y = ((e.clientY - r.top) * H) / r.height,
    h = b.find((q) => x > q.x && x < q.x + q.w && y > q.y && y < q.y + q.h);
  if (!h) return false;
  h.f();
  return true;
};
B.ui = () => {
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.globalAlpha = 1;
  if (B.mode == "play" && B.rec && (st == "play" || st == "pause")) {
    const p = Math.min(1, B.i / B.rec.d.length);
    rr(14, H - 64, 300, 26, "rgba(0,0,0,.7)");
    rr(16, H - 42, 296 * p, 4, "#ff5252");
    txt("🤖 BOT MAIN BALIK • Esc: henti", 164, H - 45, 13, "#fff");
  } else if (B.live && st == "play") txt("⏺ REC", 40, H - 30, 12, "#ff5252");
  B.btns().forEach((b) => {
    rr(b.x, b.y, b.w, b.h, b.on ? "#2e7d32" : "#555");
    X.strokeStyle = "#fff";
    X.lineWidth = 2;
    X.strokeRect(b.x, b.y, b.w, b.h);
    txt(b.t, b.x + b.w / 2, b.y + 27, 16, b.on ? "#fff" : "#aaa");
  });
  if (B.mt > 0) {
    B.mt -= FDT;
    const y = st == "win" || st == "sel" ? H - 118 : H - 96;
    rr(W / 2 - 300, y, 600, 30, "rgba(0,0,0,.75)");
    txt(B.msg, W / 2, y + 21, 15, "#ffeb3b");
  }
};

/* audio tidak boleh makan rawak ber-benih */
const _nzO = nz;
nz = function (...a) {
  const s = Math.random;
  Math.random = _R;
  try {
    return _nzO(...a);
  } finally {
    Math.random = s;
  }
};
const _mHO = mH;
mH = function (...a) {
  const s = Math.random;
  Math.random = _R;
  try {
    return _mHO(...a);
  } finally {
    Math.random = s;
  }
};
const _vNO = vNB;
vNB = function (...a) {
  const s = Math.random;
  Math.random = _R;
  try {
    return _vNO(...a);
  } finally {
    Math.random = s;
  }
};
