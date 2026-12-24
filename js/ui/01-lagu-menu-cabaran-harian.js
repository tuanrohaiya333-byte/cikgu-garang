/* ===== V13.3: LAGU MENU 8-BIT, KEKUNCI JEDA/KEDAI ===== */
const MN = () =>
  st == "chaos" ||
  st == "daily" ||
  st == "menu" ||
  st == "sel" ||
  st == "shop" ||
  st == "set" ||
  st == "dat" ||
  st == "ach";
const MNL = [
    72, 0, 76, 0, 79, 0, 76, 0, 72, 0, 76, 0, 79, 81, 79, 0, 77, 0, 81, 0, 84, 0, 81, 0, 77, 0, 81, 0, 79, 77, 76, 0,
    74, 0, 77, 0, 81, 0, 77, 0, 74, 0, 77, 0, 76, 74, 72, 0, 67, 0, 71, 0, 74, 0, 71, 0, 67, 0, 72, 76, 79, 76, 72, 0,
  ],
  MNB = [48, 48, 55, 55, 53, 53, 60, 60, 50, 50, 57, 57, 43, 43, 55, 55];
function mnPlay(s, t) {
  const i = s % 64,
    n = MNL[i];
  if (n) mN(m2f(n), t, 0.13, "square", 0.09);
  if (i % 2 == 0) mN(m2f(MNB[i >> 2] - 12), t, 0.26, "triangle", 0.12);
  if (i % 8 == 0) mN(70, t, 0.1, "triangle", 0.14);
  if (i % 2 == 1) mN(5200, t, 0.03, "square", 0.02);
}
let pbSel = 0,
  shF = 0;
setInterval(() => {
  if (st != "pause") pbSel = 0;
}, 300);
addEventListener(
  "keydown",
  (e) => {
    const k = e.key.toLowerCase(),
      lr = k == "arrowleft" || k == "arrowright",
      go = k == "enter" || k == " ",
      eat = () => {
        e.preventDefault();
        e.stopImmediatePropagation();
      };
    if (st == "pause") {
      if (lr) {
        pbSel = (pbSel + (k == "arrowright" ? 1 : 3)) % 4;
        tone(660, 0.04, "square", 0.06);
        eat();
      } else if (go && pbSel) {
        eat();
        if (pbSel == 1) {
          startLevel(lv);
        } else if (pbSel == 2) {
          setRet = "pause";
          st = "set";
        } else st = "menu";
        pbSel = 0;
      }
    } else if (st == "shop") {
      const n = SHI.length,
        mv = (d) => {
          shF = (shF + d + n) % n;
          tone(660, 0.04, "square", 0.06);
          eat();
        };
      if (k == "arrowright") mv(1);
      else if (k == "arrowleft") mv(-1);
      else if (k == "arrowdown") mv(3);
      else if (k == "arrowup") mv(-3);
      else if (k == "pagedown" || k == "pageup" || k == "q" || k == "e") mv(6);
      else if (go) {
        eat();
        buyS(shF);
      } else if (k >= "1" && k <= "6") {
        eat();
        buyS(((shF / 6) | 0) * 6 + (k - 1));
      }
    }
  },
  true,
);
const _pu = pauseUI;
pauseUI = function () {
  _pu();
  X.strokeStyle = "#ffeb3b";
  X.lineWidth = 4;
  X.strokeRect(78 + pbSel * 210, 398, 204, 58);
  txt("← → pilih butang • Enter sahkan", W / 2, 516, 13, "#b0bec5", "center", "normal");
};
/* fokus kedai kini dilukis dalam shopM */

/* ===== V13.4: VISUAL CERIA & TERANG ===== */
const CF = ["#ff5252", "#ffeb3b", "#69f0ae", "#40c4ff", "#ea80fc"];
function bgFxOld() {
  const t = performance.now() / 1000,
    g = X.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#5b2bd9");
  g.addColorStop(0.5, "#2575fc");
  g.addColorStop(1, "#00c9a7");
  X.fillStyle = g;
  X.fillRect(0, 0, W, H);
  for (let i = 0; i < 28; i++) {
    const x = ((i * 137 + t * (12 + (i % 5) * 6)) % (W + 60)) - 30,
      y = ((i * 89 + Math.sin(t * 0.6 + i) * 30 + t * (8 + (i % 4) * 5)) % (H + 60)) - 30;
    X.globalAlpha = 0.14 + 0.1 * (i % 3);
    X.fillStyle = ["#fff", "#ffeb3b", "#ff80ab", "#b9f6ca"][i % 4];
    X.beginPath();
    if (i % 3 == 0) X.arc(x, y, 6 + (i % 5) * 3, 0, 7);
    else X.rect(x, y, 10 + (i % 4) * 4, 10 + (i % 4) * 4);
    X.fill();
  }
  X.globalAlpha = 1;
  const v = X.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, H * 0.95);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(10,0,40,.32)");
  X.fillStyle = v;
  X.fillRect(0, 0, W, H);
}
function bgFx() {
  const t = performance.now() / 1000,
    g = X.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#1b1147");
  g.addColorStop(0.55, "#3a2a8c");
  g.addColorStop(1, "#12476b");
  X.fillStyle = g;
  X.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) {
    const x = (i * 173) % W,
      y = (i * 97) % (H * 0.7),
      a = 0.3 + 0.5 * Math.abs(Math.sin(t * 1.3 + i));
    X.globalAlpha = a * 0.8;
    X.fillStyle = "#fff";
    X.fillRect(x, y, i % 4 == 0 ? 2.5 : 1.5, i % 4 == 0 ? 2.5 : 1.5);
  }
  X.globalAlpha = 1;
  X.fillStyle = "#ffe9a8";
  X.beginPath();
  X.arc(W - 120, 95, 34, 0, 7);
  X.fill();
  X.fillStyle = "#3a2a8c";
  X.beginPath();
  X.arc(W - 108, 88, 30, 0, 7);
  X.fill();
  X.fillStyle = "#161032";
  X.fillRect(0, H - 150, W, 150);
  for (let i = 0; i < 9; i++) {
    const bx = i * 125 - 20,
      bh = 70 + ((i * 53) % 50);
    X.fillStyle = i % 2 ? "#1d1744" : "#211a4e";
    X.fillRect(bx, H - 150 - bh + 90, 100, bh);
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < 4; c++) {
        X.fillStyle = (i * 7 + r * 3 + c * 5 + ((t * 0.4) | 0)) % 5 ? "#ffe08a" : "#2a2160";
        X.globalAlpha = 0.8;
        X.fillRect(bx + 10 + c * 22, H - 150 - bh + 104 + r * 18, 12, 9);
      }
    X.globalAlpha = 1;
  }
  for (let i = 0; i < 16; i++) {
    const x = ((i * 211 + t * (14 + (i % 4) * 6)) % (W + 80)) - 40,
      y = ((i * 131 + Math.sin(t * 0.7 + i) * 34) % (H - 100)) + 30;
    X.save();
    X.translate(x, y);
    X.rotate(t * 0.5 + i);
    X.globalAlpha = 0.16 + 0.08 * (i % 3);
    X.fillStyle = ["#ffd54f", "#ff80ab", "#80d8ff", "#b9f6ca"][i % 4];
    if (i % 2) {
      X.fillRect(-9, -2.5, 18, 5);
      X.fillStyle = "#fff";
      X.fillRect(-9, -2.5, 4, 5);
    } else {
      X.beginPath();
      for (let j = 0; j < 10; j++) {
        const a = (j * Math.PI) / 5,
          d = j % 2 ? 4 : 9;
        X.lineTo(Math.cos(a) * d, Math.sin(a) * d);
      }
      X.fill();
    }
    X.restore();
  }
  X.globalAlpha = 1;
  const v = X.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, H * 0.95);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(8,0,30,.45)");
  X.fillStyle = v;
  X.fillRect(0, 0, W, H);
}
const _hud = hud;
hud = function () {
  RQ = true;
  try {
    _hud();
  } finally {
    RQ = false;
  }
};
const _bt = btns;
btns = function () {
  RQ = true;
  try {
    _bt();
  } finally {
    RQ = false;
  }
};
const _dp2 = drawP;
drawP = function () {
  if (!pl.hid) {
    X.save();
    X.globalAlpha = 0.55 + 0.2 * Math.sin(fx * 6);
    X.fillStyle = "rgba(255,235,59,.4)";
    X.beginPath();
    X.ellipse(pl.x, pl.y + 7, 15, 8, 0, 0, 7);
    X.fill();
    X.restore();
  }
  _dp2();
};
const _dt2 = drawT;
drawT = function () {
  if (T.st == "kejar") {
    X.save();
    X.strokeStyle = "rgba(255,60,60," + (0.5 + 0.3 * Math.sin(fx * 12)) + ")";
    X.lineWidth = 3;
    X.beginPath();
    X.ellipse(T.x, T.y + 8, 18 + 3 * Math.sin(fx * 12), 10, 0, 0, 7);
    X.stroke();
    X.restore();
  }
  _dt2();
  if (T.st == "reaksi") {
    X.save();
    for (let i = 0; i < 16; i++) {
      const a = i * 0.4 + fx * 2.4,
        r = 16 + ((fx * 38 + i * 9) % 48);
      X.fillStyle = CF[i % 5];
      X.fillRect(T.x + Math.cos(a) * r - 2, T.y + Math.sin(a) * r - 12, 5, 5);
    }
    X.restore();
  }
};
const _ov = over;
over = function (t, c, l) {
  _ov(t, c, l);
  if (st == "win") {
    const tt = performance.now() / 1000;
    X.save();
    X.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < 46; i++) {
      const x = (i * 83 + Math.sin(tt * 2 + i) * 30) % W,
        y = ((tt * 90 * (1 + (i % 3) * 0.4) + i * 61) % (H + 30)) - 15;
      X.fillStyle = CF[i % 5];
      X.save();
      X.translate(x, y);
      X.rotate(tt * 3 + i);
      X.fillRect(-4, -2, 8, 4);
      X.restore();
    }
    X.restore();
  }
};
const KH = (t, y) => {
  if (TCH || st == "menu") return;
  X.save();
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.font = "bold 11px system-ui,sans-serif";
  const w = X.measureText(t).width + 24;
  X.globalAlpha = 0.85;
  X.fillStyle = "rgba(0,0,0,.55)";
  X.beginPath();
  rrp(W / 2 - w / 2, y - 13, w, 19, 9);
  X.fill();
  X.globalAlpha = 1;
  X.fillStyle = "#e8f5ff";
  X.textAlign = "center";
  X.fillText(t, W / 2, y);
  X.restore();
};
const _m2 = menu;
menu = function () {
  _m2();
  0;
};
const _s2 = selM;
selM = function () {
  _s2();
  if (tab != 7) KH("⌨ ←→ pilih level • Q/E tukar babak • 1-5 pilih terus • Enter main • Esc kembali", 682);
};
const _b2 = brief;
brief = function () {
  _b2();
  KH("⌨ Enter / Space untuk mula", 682);
};
const _h2 = hud;
hud = function () {
  _h2();
  if (st == "play" && !cln && !TCH)
    KH(
      cam == 2
        ? "FP: A/D atau ◀ ▶ pusing • W/S atau ▲ ▼ maju/undur • Z/X langkah sisi • Seret tetikus / dwi-klik (kunci tetikus) • C: kamera • Esc: level"
        : "⌨ WASD/←↑↓→ gerak • Shift lari • E aksi • Q sorok • H hint • I beg • C kamera • P jeda • Tab bersih",
      H - 4,
    );
};

/* ===== V13.6: CABARAN HARIAN ===== */
var DQ_B = 0;
const DQP = [...Array(35).keys(), 41, 42, 43, 44, 45, 46, 47, 48, 49, 50],
  DQR = [10, 10, 20, 20, 30],
  DQALL = 30,
  DQS = ["play", "pause", "brief", "win", "lose"];
let DQ = { d: 0, done: [0, 0, 0, 0, 0], b: 0 },
  DQC = [],
  dqRun = null,
  dqBak = null,
  dqMsg = "";
const dqKey = () => {
  const t = new Date();
  return t.getFullYear() * 10000 + (t.getMonth() + 1) * 100 + t.getDate();
};
function dqRng(s) {
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function dqGen(k) {
  const r = dqRng(k * 7919 + 13),
    L = [];
  for (let i = 0; i < 5; i++) {
    const seg = DQP.slice(i * 8, i * 8 + 8),
      l = seg[Math.floor(r() * 8)];
    let m = [0, 0, 0];
    if (i == 1 || i == 2) m[Math.floor(r() * 3)] = 1;
    else if (i == 3) {
      m = [1, 1, 1];
      m[Math.floor(r() * 3)] = 0;
    } else if (i == 4) m = [1, 1, 1];
    L.push({ lv: l, m });
  }
  return L;
}
function dqLoad() {
  let o = null;
  try {
    o = JSON.parse(localStorage.getItem("pcgDaily"));
  } catch (e) {}
  const k = dqKey();
  DQ = { d: k, done: [0, 0, 0, 0, 0], b: 0 };
  if (o) {
    DQ.b = o.b | 0;
    if (o.d == k && Array.isArray(o.done)) DQ.done = [0, 1, 2, 3, 4].map((i) => (o.done[i] ? 1 : 0));
  }
  DQ_B = DQ.b;
  DQC = dqGen(k);
}
function dqSave() {
  try {
    localStorage.setItem("pcgDaily", JSON.stringify(DQ));
  } catch (e) {}
}
function dqOpen() {
  ia();
  dqLoad();
  st = "daily";
}
function dqStart(i) {
  if (DQ.done[i]) {
    tone(120, 0.2, "square", 0.1);
    return;
  }
  ia();
  dqBak = Object.assign({}, MUT);
  const c = DQC[i];
  MUT.d = c.m[0];
  MUT.t = c.m[1];
  MUT.n = c.m[2];
  dqRun = { i };
  dqMsg = "";
  startLevel(c.lv);
}
function dqEnd() {
  if (dqBak) {
    Object.assign(MUT, dqBak);
    dqBak = null;
  }
  dqRun = null;
}
const dqCD = () => {
  const n = new Date(),
    t = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1),
    s = Math.max(0, Math.floor((t - n) / 1000));
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((v) => String(v).padStart(2, "0")).join(":");
};
const _rw8 = recW;
recW = function () {
  if (dqRun) {
    const i = dqRun.i;
    if (!DQ.done[i]) {
      DQ.done[i] = 1;
      const all = DQ.done.every((x) => x),
        g = DQR[i] + (all ? DQALL : 0);
      DQ.b += g;
      DQ_B = DQ.b;
      bayar(g);
      dqMsg = "🎁 +" + g + " 🪙 Ganjaran Cabaran Harian!" + (all ? " (Semua siap!)" : "");
      dqSave();
      try {
        [523, 659, 784, 1047].forEach((f, j) => setTimeout(() => tone(f, 0.12, "triangle", 0.15), j * 110));
      } catch (e) {}
    }
    return;
  }
  _rw8();
};
const _ea8 = endAct;
endAct = function () {
  if (dqRun && st == "win") {
    dqEnd();
    st = "daily";
    return;
  }
  _ea8();
};
function dqM() {
  const g = X.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#1a1042");
  g.addColorStop(1, "#0d2b4a");
  X.fillStyle = g;
  X.fillRect(0, 0, W, H);
  txt("📅 CABARAN HARIAN", W / 2, 80, 44, "#ffd54f");
  txt("⏳ Cabaran baru dalam " + dqCD(), W / 2, 114, 18, "#80deea", "center", "normal");
  txt(
    DQ.done.filter((x) => x).length + " / 5 siap   •   Bonus 🪙 terkumpul: " + DQ.b,
    W / 2,
    146,
    15,
    "#ffcc80",
    "center",
    "normal",
  );
  DQC.forEach((c, i) => {
    const x = 47 + i * 184,
      y = 175,
      d = DQ.done[i],
      L = LV[c.lv] || {};
    rr(x, y, 170, 290, d ? "rgba(46,125,50,.35)" : "rgba(255,255,255,.1)");
    X.strokeStyle = d ? "#66bb6a" : "#90a4ae";
    X.lineWidth = 2;
    X.strokeRect(x, y, 170, 290);
    txt("Cabaran " + (i + 1), x + 85, y + 28, 16, "#ffd54f");
    txt(["😀", "🙂", "😬", "😰", "😈"][i], x + 85, y + 78, 44);
    txt(LN(c.lv), x + 85, y + 118, 15);
    const nm = tr(String(L.n || ""));
    txt(nm.length > 20 ? nm.slice(0, 19) + "…" : nm, x + 85, y + 138, 12, "#b0bec5", "center", "normal");
    const mt = (c.m[0] ? "🔦" : "") + (c.m[1] ? "⚡" : "") + (c.m[2] ? "💀" : "");
    txt(mt || "Biasa", x + 85, y + 176, mt ? 24 : 14, "#ff8a65", "center", "normal");
    txt("Ganjaran: " + DQR[i] + " 🪙", x + 85, y + 210, 16, "#fff176");
    rr(x + 15, y + 232, 140, 42, d ? "#2e7d32" : "#e65100");
    txt(d ? "✅ Siap" : "▶ Main (" + (i + 1) + ")", x + 85, y + 259, 16);
  });
  txt("🎁 Siapkan kesemua 5 untuk bonus +" + DQALL + " 🪙!", W / 2, 502, 17, "#ffe082");
  txt(
    "🔦 Gelap   ⚡ Cikgu Turbo   💀 Tanpa Kesilapan   •   🪙 bonus boleh dibelanja di Kedai",
    W / 2,
    534,
    13,
    "#b0bec5",
    "center",
    "normal",
  );
  rr(40, 40, 130, 40, "#455a64");
  txt("⬅ Menu", 105, 66, 16);
}
function dqBtn() {
  X.save();
  X.setTransform(1, 0, 0, 1, 0, 0);
  const n = DQ.done.some((x) => !x) && DQ.d == dqKey();
  rr(770, 20, 210, 40, "#6a1b9a");
  X.strokeStyle = "#ce93d8";
  X.lineWidth = 2;
  X.strokeRect(770, 20, 210, 40);
  txt("📅 Cabaran Harian" + (n ? " ❗" : ""), 875, 46, 15);
  if (window.WNOPEN) {
    X.fillStyle = "rgba(8,10,24,.78)";
    X.beginPath();
    rrp(768, 18, 214, 44, 12);
    X.fill();
  }
  X.restore();
}
const _fr8 = frame;
frame = function (t) {
  if (st == "daily") {
    requestAnimationFrame(frame);
    FDT = Math.min(0.05, (t - (frame.l || t)) / 1000);
    frame.l = t;
    X.setTransform(1, 0, 0, 1, 0, 0);
    if (dqRun) dqEnd();
    if (DQ.d != dqKey()) dqLoad();
    dqM();
    drawAch();
    return;
  }
  if (dqRun && !DQS.includes(st)) dqEnd();
  _fr8(t);
  if (st == "menu") {
    if (DQ.d != dqKey()) dqLoad();
    dqBtn();
    if (window.WN_dim) WN_dim(770, 20, 210, 40);
  }
  if (dqRun && st == "win" && dqMsg) {
    X.save();
    X.setTransform(1, 0, 0, 1, 0, 0);
    rr(W / 2 - 260, 50, 520, 40, "rgba(230,81,0,.95)");
    txt(dqMsg, W / 2, 77, 17);
    X.restore();
  }
};
addEventListener(
  "pointerdown",
  (e) => {
    const r = C.getBoundingClientRect(),
      x = ((e.clientX - r.left) * W) / r.width,
      y = ((e.clientY - r.top) * H) / r.height;
    if (st == "menu" && x > 770 && x < 980 && y > 20 && y < 60) {
      dqOpen();
      e.stopImmediatePropagation();
      e.preventDefault();
      return;
    }
    if (st == "daily") {
      ia();
      if (x > 40 && x < 170 && y > 40 && y < 80) st = "menu";
      else for (let i = 0; i < 5; i++) if (x > 47 + i * 184 && x < 217 + i * 184 && y > 175 && y < 465) dqStart(i);
      e.stopImmediatePropagation();
      e.preventDefault();
    }
  },
  true,
);
addEventListener(
  "keydown",
  (e) => {
    const k = e.key.toLowerCase(),
      h = () => {
        e.stopImmediatePropagation();
        e.preventDefault();
      };
    if (st == "daily") {
      if (k == "escape" || k == "backspace" || k == "h") st = "menu";
      else if (k >= "1" && k <= "5") dqStart(k - 1);
      h();
      return;
    }
    if (st == "menu" && k == "h") {
      dqOpen();
      h();
    }
  },
  true,
);
const _dr8 = datReload;
datReload = function () {
  _dr8();
  dqLoad();
};
dqLoad();

/* ===== V13.7: BULATAN PENGAWAS ===== */
