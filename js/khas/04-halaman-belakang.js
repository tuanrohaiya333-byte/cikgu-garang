/* ===== v22.3: HALAMAN BELAKANG (Babak Khas) — ikut lukisan pengguna: sauna+tangga, kolam, 4 kerusi malas, 5 pokok =====
   Pintu: dinding atas Dapur (x 511–573). Skrin berasingan macam Halaman Depan; Cikgu terus meronda dalam rumah (selamat di luar). */
(() => {
  const SOLID = [
    { n: "Rumah", x: 300, y: 1040, w: 355, h: 160 },
    { n: "Rumah", x: 725, y: 1040, w: 315, h: 160 },
    { n: "Kolam", x: 650, y: 185, w: 910, h: 592 },
    { n: "Sauna", x: 113, y: 233, w: 240, h: 240 },
    { n: "Pokok", x: 222, y: 50, w: 56, h: 56 },
    { n: "Pokok", x: 1372, y: 50, w: 56, h: 56 },
    { n: "Pokok", x: 95, y: 964, w: 56, h: 56 },
    { n: "Pokok", x: 1118, y: 1038, w: 56, h: 56 },
    { n: "Pokok", x: 1396, y: 1052, w: 56, h: 56 },
    { n: "Kerusi", x: 780, y: 826, w: 76, h: 92 },
    { n: "Kerusi", x: 982, y: 828, w: 76, h: 92 },
    { n: "Kerusi", x: 1155, y: 832, w: 76, h: 92 },
    { n: "Kerusi", x: 1335, y: 840, w: 76, h: 92 },
    { n: "Semak", x: 440, y: 48, w: 780, h: 70 },
    { n: "Semak", x: 40, y: 1112, w: 236, h: 62 },
    { n: "Kayu api", x: 58, y: 262, w: 46, h: 112 },
    { n: "Pancuran", x: 562, y: 722, w: 52, h: 52 },
    { n: "Pasu", x: 616, y: 990, w: 34, h: 34 },
    { n: "Pasu", x: 730, y: 990, w: 34, h: 34 },
  ];
  const hit = (x, y) =>
    window.BYROOF
      ? x < 128 || x > 338 || y < 248 || y > 458
      : x < 16 ||
        y < 30 ||
        x > 1584 ||
        y > 1184 ||
        SOLID.some(
          (b) => Math.hypot(x - Math.max(b.x, Math.min(x, b.x + b.w)), y - Math.max(b.y, Math.min(y, b.y + b.h))) < 14,
        );
  const bg = document.createElement("canvas");
  bg.width = 1600;
  bg.height = 1200;
  (() => {
    const g = bg.getContext("2d");
    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const R = (x, y, w, h, c, r = 0) => {
        g.fillStyle = c;
        g.beginPath();
        g.roundRect(x, y, w, h, r);
        g.fill();
      },
      O = (x, y, r, c) => {
        g.fillStyle = c;
        g.beginPath();
        g.arc(x, y, r, 0, 7);
        g.fill();
      },
      EL = (x, y, rx, ry, c, rot = 0) => {
        g.fillStyle = c;
        g.beginPath();
        g.ellipse(x, y, rx, ry, rot, 0, 7);
        g.fill();
      };
    const sh = (x, y, w, h, r = 8) => R(x + 8, y + 10, w, h, "#0003", r),
      TX = (t, x, y, sz, c, al = "center") => {
        g.fillStyle = c;
        g.font = "bold " + sz + "px sans-serif";
        g.textAlign = al;
        g.fillText(t, x, y);
      };
    /* rumput */
    R(0, 0, 1600, 1200, "#6fae3f");
    for (let i = 0; i < 1600; i += 160) R(i, 0, 80, 1200, "#0000000b");
    for (let i = 0; i < 5200; i++) R(rnd() * 1600, rnd() * 1200, 3, 7, rnd() < 0.5 ? "#5d9a34" : "#86c451", 1);
    for (let i = 0; i < 150; i++) {
      const a = rnd() * 1560 + 20,
        b = rnd() * 1100 + 40;
      O(a, b, 4, ["#fff", "#fff59d", "#f8bbd0", "#ce93d8"][i % 4]);
      O(a, b, 1.6, "#f9a825");
    }
    /* pagar */
    const fence = (x, y, w, h) => {
      const v = h > w,
        cx = x + w / 2,
        cy = y + h / 2;
      sh(x, y, w, h);
      R(v ? cx - 4 : x, v ? y : cy - 4, v ? 8 : w, v ? h : 8, "#8a5a2b");
      for (let i = 0; i <= (v ? h : w) - 14; i += 30) {
        const a = v ? x : x + i,
          c = v ? y + i : y;
        R(a, c, v ? w : 14, v ? 14 : h, "#f5efe2", 5);
        R(a + 3, c + 3, v ? w - 6 : 8, v ? 8 : h - 6, "#fff", 3);
      }
    };
    fence(0, 0, 1600, 22);
    fence(0, 22, 20, 1178);
    fence(1580, 22, 20, 1178);
    fence(20, 1180, 280, 20);
    fence(1040, 1180, 540, 20);
    /* rumah (dinding belakang) */
    sh(300, 1040, 740, 160);
    R(300, 1040, 740, 160, "#f3e2bd");
    for (let j = 1070; j < 1200; j += 18) R(300, j, 740, 2, "#e2cc9c");
    R(280, 1026, 780, 34, "#a8432f");
    for (let i = 280; i < 1060; i += 26) {
      R(i, 1026, 2, 34, "#8a3424");
      O(i + 13, 1060, 13, "#a8432f");
    }
    for (let x = 330; x < 1040; x += 44) {
      O(x, 1078, 6, "#ffd54f");
      O(x, 1078, 15, "#ffd54f33");
    }
    for (const wx of [340, 480, 800, 920]) {
      R(wx - 8, 1100, 116, 72, "#6d4c41", 6);
      const q = g.createLinearGradient(wx, 1108, wx + 100, 1164);
      q.addColorStop(0, "#d5f3ff");
      q.addColorStop(1, "#4ba3c7");
      R(wx, 1108, 100, 56, q);
      R(wx + 47, 1108, 6, 56, "#6d4c41");
      R(wx - 6, 1108, 24, 56, "#d9607a", 8);
      R(wx + 82, 1108, 24, 56, "#d9607a", 8);
    }
    R(645, 1070, 90, 130, "#4e342e", 8);
    R(655, 1080, 70, 120, "#8d5a3b", 4);
    R(665, 1092, 50, 40, "#764a30", 4);
    R(665, 1142, 50, 44, "#764a30", 4);
    O(712, 1140, 6, "#ffd54f");
    R(655, 1040, 70, 22, "#7a3b3b", 5);
    TX("PINTU DAPUR", 690, 1056, 11, "#ffe0b2");
    /* lantai kolam + denai */
    R(626, 160, 958, 648, "#d9d4c7", 16);
    R(626, 160, 958, 648, "#0000", 16);
    for (let j = 170; j < 808; j += 38) R(630, j, 950, 2, "#c4bfb2");
    R(626, 800, 958, 170, "#cfc8bb", 8);
    for (let j = 806; j < 970; j += 34) R(630, j, 950, 2, "#bdb6a6");
    for (let i = 640; i < 1580; i += 95) R(i, 800, 2, 170, "#bdb6a6");
    const flag = (x, y) => R(x - 28, y - 19, 56, 38, rnd() < 0.5 ? "#d8cfc0" : "#cbc0ae", 9);
    for (const [x, y] of [
      [690, 1010],
      [690, 960],
      [672, 905],
      [640, 850],
      [600, 800],
      [556, 752],
      [520, 700],
      [490, 646],
      [470, 590],
      [455, 534],
      [446, 476],
      [440, 420],
    ])
      flag(x, y);
    /* kolam */
    sh(650, 185, 910, 592, 14);
    R(650, 185, 910, 592, "#e8f4f8", 14);
    const w = g.createLinearGradient(670, 205, 1540, 757);
    w.addColorStop(0, "#8be3ff");
    w.addColorStop(0.55, "#39a7e8");
    w.addColorStop(1, "#1e6fc2");
    R(666, 201, 878, 560, w, 10);
    g.strokeStyle = "#ffffff55";
    g.lineWidth = 3;
    for (let r = 0; r < 14; r++) {
      g.beginPath();
      for (let x = 670; x <= 1540; x += 20) {
        const y = 225 + r * 40 + Math.sin(x / 38 + r) * 7;
        x == 670 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.stroke();
    }
    g.strokeStyle = "#ffffff30";
    g.lineWidth = 14;
    g.strokeRect(676, 211, 858, 540);
    for (let i = 0; i < 9; i++) {
      g.fillStyle = "#ffffff22";
      g.beginPath();
      g.ellipse(700 + rnd() * 820, 230 + rnd() * 500, 26 + rnd() * 30, 10 + rnd() * 12, rnd(), 0, 7);
      g.fill();
    }
    TX("1.2m", 690, 228, 14, "#fff9");
    TX("2.8m", 1520, 742, 14, "#fff9");
    R(666, 430, 70, 14, "#fafafa", 3);
    R(666, 444, 70, 5, "#0003");
    for (const lx of [775, 1440]) {
      g.strokeStyle = "#cfd8dc";
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(lx - 14, 748);
      g.lineTo(lx - 14, 716);
      g.arc(lx, 716, 14, Math.PI, 0);
      g.lineTo(lx + 14, 748);
      g.stroke();
      for (let k = 0; k < 3; k++) R(lx - 14, 730 + k * 7, 28, 3, "#90a4ae");
    }
    O(1010, 420, 24, "#ffd54f");
    O(1010, 420, 24, "#ffd54f");
    O(1018, 414, 8, "#fff8");
    EL(1000, 408, 8, 5, "#ff9800");
    R(1006, 412, 22, 5, "#ff7043", 2);
    O(1210, 560, 28, "#fff");
    g.fillStyle = "#e53935";
    g.beginPath();
    g.moveTo(1210, 560);
    g.arc(1210, 560, 28, 0, 1.05);
    g.fill();
    g.fillStyle = "#1e88e5";
    g.beginPath();
    g.moveTo(1210, 560);
    g.arc(1210, 560, 28, 2.1, 3.15);
    g.fill();
    g.fillStyle = "#fdd835";
    g.beginPath();
    g.moveTo(1210, 560);
    g.arc(1210, 560, 28, 4.2, 5.25);
    g.fill();
    O(1210, 560, 5, "#fff");
    EL(1400, 330, 46, 34, "#f48fb1");
    O(1366, 322, 13, "#f48fb1");
    R(1358, 308, 16, 6, "#ec407a", 3);
    O(1362, 320, 3, "#222");
    R(1394, 355, 3, 28, "#ec407a");
    R(1410, 357, 3, 24, "#ec407a");
    O(1330, 640, 32, "#ffffff");
    O(1330, 640, 20, "#39a7e8");
    /* kerusi malas */
    const lounge = (x, y, wd, ht, c1, c2) => {
      sh(x, y, wd, ht, 10);
      R(x, y, wd, ht, "#eceff1", 10);
      R(x + 2, y + 2, wd - 4, ht - 4, "#cfd8dc", 9);
      R(x + 6, y + 6, wd - 12, 28, c1, 8);
      R(x + 6, y + 38, wd - 12, ht - 46, c2, 8);
      for (let j = y + 46; j < y + ht - 12; j += 14) R(x + 8, j, wd - 16, 3, "#ffffff55");
      R(x + 10, y + ht - 34, wd - 20, 26, "#fff", 5);
      R(x + 10, y + ht - 26, wd - 20, 5, c1);
      R(x + wd + 8, y + 26, 30, 30, "#8d6e63", 15);
      O(x + wd + 23, y + 41, 9, "#81d4fa");
      R(x + wd + 29, y + 30, 3, 14, "#e53935");
    };
    lounge(780, 826, 76, 92, "#ef5350", "#ffcdd2");
    lounge(982, 828, 76, 92, "#42a5f5", "#bbdefb");
    lounge(1155, 832, 76, 92, "#ffca28", "#fff3c4");
    lounge(1335, 840, 76, 92, "#66bb6a", "#c8e6c9");
    /* pancuran */
    R(562, 722, 52, 52, "#b0bec5", 8);
    O(588, 748, 15, "#78909c");
    O(588, 748, 6, "#546e7a");
    R(584, 724, 8, 8, "#455a64");
    /* sauna */
    sh(113, 233, 240, 240, 10);
    R(113, 233, 240, 240, "#b07a4a", 10);
    for (let i = 124; i < 340; i += 22) R(i, 233, 3, 240, "#8d5f3c");
    R(125, 245, 216, 216, "#8a5a36", 8);
    for (let i = 135; i < 340; i += 18) R(i, 245, 2, 216, "#6d4326");
    R(125, 345, 216, 6, "#5d3a1e");
    R(200, 255, 150, 40, "#00000012", 6);
    R(279, 262, 34, 34, "#6d4c41", 4);
    R(285, 268, 22, 22, "#37281d", 3);
    R(150, 370, 120, 64, "#6d3b2e", 8);
    TX("SAUNA", 210, 410, 26, "#ffe0b2");
    R(344, 334, 16, 70, "#4e342e", 3);
    O(352, 376, 4, "#ffd54f");
    /* tangga sauna */
    R(360, 320, 84, 92, "#c99a6b", 4);
    for (let i = 366; i < 440; i += 13) R(i, 322, 5, 88, "#9c7148");
    R(360, 316, 84, 7, "#6d4c41", 3);
    R(360, 409, 84, 7, "#6d4c41", 3);
    for (const px of [362, 438]) {
      R(px, 314, 6, 10, "#5d4037");
      R(px, 408, 6, 10, "#5d4037");
    }
    /* kayu api, tuala, baldi */
    R(58, 262, 46, 112, "#6d4c41", 4);
    for (let j = 270; j < 372; j += 17)
      for (let i = 66; i < 100; i += 17) {
        O(i, j, 8, "#c69c6d");
        O(i, j, 4, "#a67c52");
      }
    R(130, 490, 170, 8, "#6d4c41");
    R(134, 484, 8, 48, "#6d4c41");
    R(288, 484, 8, 48, "#6d4c41");
    for (const [i, c] of [
      [150, "#ef9a9a"],
      [190, "#fff"],
      [230, "#90caf9"],
      [262, "#ffe082"],
    ])
      R(i, 498, 30, 44, c, 4);
    O(400, 450, 13, "#8d6e63");
    O(400, 450, 9, "#4fc3f7");
    R(414, 442, 26, 4, "#bcaaa4");
    /* denai tambahan & lampu taman */
    for (const [x, y] of [
      [620, 1000],
      [760, 1000],
      [470, 640],
      [510, 420],
      [1000, 1000],
      [1250, 975],
      [1500, 950],
    ]) {
      R(x - 3, y - 24, 6, 24, "#37474f");
      O(x, y - 28, 9, "#ffd54f");
      O(x, y - 28, 22, "#ffd54f26");
    }
    /* pasu */
    for (const x of [633, 747]) {
      O(x, 1007, 17, "#d84315");
      O(x, 1007, 12, "#43a047");
      O(x - 3, 1004, 4, "#ffb300");
      O(x + 4, 1010, 4, "#f48fb1");
    }
    /* semak berbunga */
    const hedge = (x, y, wd, ht) => {
      sh(x, y, wd, ht);
      R(x, y + 8, wd, ht - 16, "#2f6d32", 20);
      for (let i = x + 22; i < x + wd - 10; i += 28) {
        O(i, y + 26, 24, "#3f8c3c");
        O(i + 10, y + ht - 28, 24, "#357a36");
        O(i - 4, y + 22, 10, "#62ad4c");
      }
      for (let i = 0; i < wd / 9; i++) {
        const a = x + 20 + rnd() * (wd - 40),
          c = y + 16 + rnd() * (ht - 32);
        O(a, c, 6, ["#ff80ab", "#fff59d", "#fff"][i % 3]);
        O(a, c, 2, "#f57f17");
      }
    };
    hedge(440, 48, 780, 70);
    hedge(40, 1112, 236, 62);
    /* pokok */
    const pokok = (cx, cy, wd) => {
      O(cx, cy + 24, wd * 0.46, "#6d5a3a55");
      O(cx + 12, cy + 16, wd / 2, "#0003");
      R(cx - 12, cy, 24, 50, "#6d4c41", 8);
      for (const [c, k, m] of [
        ["#2b6b2f", 1, 9],
        ["#3b8a3a", 0.72, 8],
        ["#57a846", 0.42, 6],
      ]) {
        O(cx, cy - 8, wd * k * 0.35, c);
        for (let i = 0; i < m; i++)
          O(
            cx + Math.cos((i * 6.28) / m) * wd * k * 0.3,
            cy - 8 + Math.sin((i * 6.28) / m) * wd * k * 0.3,
            wd * k * 0.2,
            c,
          );
      }
      for (let i = 0; i < 6; i++) O(cx - 40 + rnd() * 80, cy - 45 + rnd() * 70, 7, "#ffb300");
    };
    for (const [x, y] of [
      [250, 78],
      [1400, 78],
      [123, 992],
      [1146, 1066],
      [1424, 1080],
    ])
      pokok(x, y, 150);
  })();
  const sp = document.createElement("canvas");
  sp.width = sp.height = 80;
  let cv,
    px,
    py,
    dir,
    keys = {},
    last,
    raf,
    seen,
    cached = false,
    hinted = false,
    hidden = [];
  const _o = window.RH_OUT;
  window.RH_OUT = () => _o() || !!cv;
  const _dr = draw;
  draw = function () {
    if (!cv || st != "play") _dr();
  };
  const _up = update;
  update = function (dt) {
    if (!cv) return _up(dt);
  };
  function snap(out, n, paint) {
    const one = (c) => {
      X.save();
      X.setTransform(W / C.width, 0, 0, H / C.height, 0, 0); /* 1 unit = 1 piksel, termasuk mod Chromebook */
      X.globalAlpha = 1;
      X.fillStyle = c;
      X.fillRect(0, 0, n, n);
      X.translate(n / 2, n / 2);
      paint();
      X.restore();
      return X.getImageData(0, 0, n, n);
    };
    const k = one("#000"),
      w = one("#fff").data,
      q = k.data;
    for (let i = 0; i < q.length; i += 4) {
      const al = 255 - (w[i + 1] - q[i + 1]);
      q[i + 3] = al;
      if (al) for (let j = 0; j < 3; j++) q[i + j] = (q[i + j] * 255) / al;
    }
    out.getContext("2d").putImageData(k, 0, 0);
  }
  function open() {
    px = 690;
    py = 1000;
    dir = -Math.PI / 2;
    keys = {};
    last = 0;
    cached = false;
    hinted = false;
    pl.x = 560;
    pl.y = 330;
    cv = document.createElement("canvas");
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:60;touch-action:none";
    document.body.appendChild(cv);
    cv.onpointerdown = (e) => {
      e.stopPropagation();
      if (e.clientX > innerWidth - 64 && e.clientY < 64) st = "pause";
    };
    const tc = document.getElementById("tc");
    tc.style.zIndex = 61;
    hidden = [...tc.querySelectorAll("button")].filter((b) => b.dataset.k != "S");
    raf = requestAnimationFrame(loop);
  }
  function ui(on) {
    const tc = document.getElementById("tc");
    hidden.forEach((b) => (b.style.visibility = on ? "hidden" : ""));
    tc.style.zIndex = on ? 61 : "";
    tc.querySelectorAll("#js,#kn,#bs,button[data-k=S]").forEach((e) =>
      on ? e.style.setProperty("visibility", "visible", "important") : e.style.removeProperty("visibility"),
    );
    if (on && TCH) tc.style.setProperty("display", "block", "important");
    else if (!on && tc.style.getPropertyPriority("display") == "important") {
      tc.style.removeProperty("display");
      if (TCH) tc.style.display = "block";
    }
  }
  function close() {
    cancelAnimationFrame(raf);
    ui(false);
    cv.remove();
    cv = null;
  }
  const key = (v) => (e) => {
    if (!cv || st != "play" || window.RH_IN) return;
    const k = e.key.toLowerCase();
    if (v) e.stopImmediatePropagation();
    e.preventDefault();
    keys[k] = v;
    if (v && (k == "escape" || k == "p")) st = "pause";
  };
  addEventListener("keydown", key(1), true);
  addEventListener("keyup", key(0), true);
  /* masuk dari pintu belakang Dapur (pintu mesti dibuka dengan AKSI/E dahulu) */
  setInterval(() => {
    if (cv || _o() || lv < 72 || st != "play") return;
    if (pl !== seen) {
      seen = pl;
      return;
    }
    if (pl.fl == 0 && pl.y < 32 && pl.x > 508 && pl.x < 576) open();
  }, 50);
  function loop(t) {
    if (lv < 72 || ["menu", "sel", "brief", "lose", "win"].includes(st)) return close();
    raf = requestAnimationFrame(loop);
    if (st != "play") {
      cv.style.display = "none";
      ui(false);
      last = 0;
      return;
    }
    cv.style.display = "";
    ui(true);
    if (window.RH_IN) {
      last = 0;
      return;
    }
    const dt = Math.min(0.05, (t - (last || t)) / 1000);
    last = t;
    let dx = ((keys.d || keys.arrowright) | 0) - ((keys.a || keys.arrowleft) | 0) + (Math.abs(jx) > 0.2 ? jx : 0),
      dy = ((keys.s || keys.arrowdown) | 0) - ((keys.w || keys.arrowup) | 0) + (Math.abs(jy) > 0.2 ? jy : 0);
    if (window.BYSET) {
      [px, py] = BYSET;
      window.BYSET = null;
    }
    const m = Math.hypot(dx, dy);
    if (m) {
      dir = Math.atan2(dy, dx);
      const v = ((tcRun || keys.shift ? 340 : 220) * dt) / Math.max(1, m);
      if (!hit(px + dx * v, py)) px += dx * v;
      if (!hit(px, py + dy * v)) py += dy * v;
    }
    if (py > 1034 && px > 655 && px < 725) {
      close();
      pl.x = 542;
      pl.y = 66;
      return;
    }
    if (lv != 85 && px > 360 && px < 392 && py > 325 && py < 415 && !window.RH_IN) {
      window.RH_ENTER("sauna", () => {
        px = 424;
        py = 372;
        dir = 0;
        keys = {};
      });
      return;
    }
    {
      const h = pl.hid,
        v = pl.iv;
      pl.hid = { x: pl.x, y: pl.y, w: 1, h: 1 };
      pl.iv = 1;
      try {
        updT(dt);
      } catch (e) {}
      pl.hid = h;
      pl.iv = v;
    }
    if (cached !== (window.SANGGUL ? 2 : 1)) {
      cached = window.SANGGUL ? 2 : 1;
      snap(sp, 80, () => {
        X.scale(2, 2);
        tpPlBody();
      });
    }
    const W = innerWidth,
      H = innerHeight,
      d = Math.min(1.5, devicePixelRatio || 1),
      s = Math.max(W, H) / 750;
    if (cv.width != W * d || cv.height != H * d) {
      cv.width = W * d;
      cv.height = H * d;
    }
    const Y = cv.getContext("2d"),
      vw = W / s,
      vh = H / s,
      ox = vw >= 1600 ? (1600 - vw) / 2 : Math.max(0, Math.min(1600 - vw, px - vw / 2)),
      oy = Math.max(0, Math.min(Math.max(0, 1200 - vh + 220), py - vh * 0.45));
    Y.setTransform(d, 0, 0, d, 0, 0);
    Y.fillStyle = "#33691e";
    Y.fillRect(0, 0, W, H);
    Y.setTransform(d * s, 0, 0, d * s, -d * s * ox, -d * s * oy);
    Y.drawImage(bg, 0, 0);
    if (window.BYFX) BYFX(Y, px, py, dt);
    Y.fillStyle = "#0004";
    Y.beginPath();
    Y.ellipse(px + 4, py + 6, 17, 13, 0, 0, 7);
    Y.fill();
    if (window.RH_pl) RH_pl(Y, px, py, dir);
    else {
      Y.save();
      Y.translate(px, py);
      Y.rotate(dir);
      Y.drawImage(sp, -32, -32, 64, 64);
      Y.restore();
    }
    Y.setTransform(d, 0, 0, d, 0, 0);
    Y.fillStyle = "#000a";
    Y.fillRect(8, 8, W - 80, 44);
    Y.fillRect(W - 60, 8, 52, 44);
    Y.fillStyle = "#fff";
    Y.font = "bold 14px sans-serif";
    Y.textAlign = "left";
    Y.fillText("📍 Halaman Belakang", 18, 35);
    Y.textAlign = "center";
    Y.fillText("⏸", W - 34, 36);
    const mw = 112,
      mx = 8,
      my = 58,
      k = mw / 1600,
      mh = 16 + 1200 * k;
    Y.globalAlpha = 0.75;
    Y.fillStyle = "#062b12";
    Y.fillRect(mx, my, mw, mh);
    Y.strokeStyle = "#3c6";
    Y.lineWidth = 1;
    Y.strokeRect(mx, my, mw, mh);
    Y.fillStyle = "#ffd54f";
    Y.font = "bold 10px sans-serif";
    Y.fillText("CIKGU Rumah", mx + mw / 2, my + 11);
    const M = (x, y) => [mx + x * k, my + 14 + y * k];
    Y.fillStyle = "#4a9a5a";
    for (const b of SOLID) {
      const [a, c] = M(b.x, b.y);
      Y.fillRect(a, c, Math.max(1, b.w * k), Math.max(1, b.h * k));
    }
    Y.fillStyle = "#4fc3f7";
    Y.beginPath();
    Y.arc(...M(px, py), 3, 0, 7);
    Y.fill();
    Y.globalAlpha = 1;
  }
  window.RHBY = { bg, SOLID, pos: () => [px | 0, py | 0] };
})();
