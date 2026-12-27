/* ===== Halaman Depan Rumah Cikgu Salmah (pratonton jalan-jalan) ===== */
(() => {
  const D = [
    ["Rumah", 250, 0, 1100, 230, "#efe0bd"],
    ["Pintu depan", 740, 95, 120, 135, "#6d4c41"],
    ["Anjung", 340, 230, 930, 210, "#d7ccc8"],
    ["Laluan", 740, 370, 120, 650, "#d7ccc8"],
    ["Pokok", 90, 830, 140, 140, "#2e7d32", 1],
    ["Pagar", 20, 220, 20, 800, "#5d4037"],
    ["Pagar", 1570, 220, 20, 800, "#5d4037"],
    ["Pagar", 20, 1010, 700, 20, "#5d4037"],
    ["Pagar", 880, 1010, 200, 20, "#5d4037"],
    ["Pagar kereta", 1080, 1008, 340, 24, "#263238"],
    ["Pagar", 1420, 1010, 170, 20, "#5d4037"],
    ["Ke backyard", 65, -15, 100, 30, "#ffd54f"],
    ["Mula", 776, 1066, 48, 48, "#1e88e5", 1],
    ["Ke backyard", 1405, 55, 100, 30, "#ffd54f"],
    ["Benda custom", 5, 26, 240, 200, "#8d6e63", 0],
    ["Pokok", 1380, 850, 140, 140, "#2e7d32", 1],
    ["Benda custom", 43, 455, 690, 80, "#00ff00", 0],
    ["Benda custom", 873, 455, 690, 80, "#00ff00", 0],
    ["Benda custom", 43, 705, 690, 80, "#00ff00", 0],
    ["Benda custom", 873, 705, 690, 80, "#00ff00", 0],
    ["Pagar", 333, 231, 20, 210, "#876300", 0],
    ["Pagar", 533, 241, 20, 390, "#876300", 0, 1],
    ["Pagar", 1053, 241, 20, 390, "#876300", 0, 1],
    ["Pagar", 1253, 231, 20, 210, "#876300", 0],
    ["Tingkap (ke bilik tv)", 964, 57, 170, 120, "#00ffff", 0],
    ["Tingkap (ke bilik sebelah kiri bilik piano)", 440, 61, 170, 120, "#00ffff", 0],
    ["Pintu pagar", 721, 1016, 160, 20, "#7a7a7a", 0],
    ["Tangga(ladder ke tingkat 2)", 262, -1, 50, 380, "#854b00", 0],
  ];
  const B = D.map((o) => {
    const [n, x, y, w, h] = o,
      r = o[7] % 2;
    return {
      n,
      c: o[5],
      round: o[6],
      x: r ? x + w / 2 - h / 2 : x,
      y: r ? y + h / 2 - w / 2 : y,
      w: r ? h : w,
      h: r ? w : h,
    };
  });
  const SOLID = B.filter((b) => /^(Rumah|Pagar|Pokok|Benda)/.test(b.n));
  {
    const i = SOLID.findIndex((b) => b.x == 43 && b.y == 455),
      h = SOLID[i];
    SOLID.splice(i, 1, { ...h, w: 107 }, { ...h, x: 200, w: 533 });
  } /* lubang rahsia */
  const hit = (x, y) =>
    x < 14 ||
    y < 14 ||
    x > 1586 ||
    y > 1186 ||
    SOLID.some(
      (b) => Math.hypot(x - Math.max(b.x, Math.min(x, b.x + b.w)), y - Math.max(b.y, Math.min(y, b.y + b.h))) < 14,
    );
  const bg = document.createElement("canvas");
  bg.width = 1600;
  bg.height = 1200;
  (() => {
    const g = bg.getContext("2d");
    let seed = 7;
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
      };
    const sh = (x, y, w, h) => R(x + 8, y + 10, w, h, "#0003", 8);
    R(0, 0, 1600, 1200, "#6fae3f");
    for (let i = 0; i < 5000; i++) R(rnd() * 1600, rnd() * 1050, 3, 7, rnd() < 0.5 ? "#5d9a34" : "#86c451", 1);
    R(0, 1040, 1600, 26, "#cfc8bb");
    R(0, 1066, 1600, 134, "#4a5258");
    for (let x = 20; x < 1600; x += 110) R(x, 1130, 60, 8, "#f4e9a1", 3);
    for (const b of B) {
      const { n, x, y, w, h } = b,
        cx = x + w / 2,
        cy = y + h / 2;
      if (n == "Rumah") {
        sh(x, y, w, h);
        R(x, y, w, h, "#f3e2bd");
        for (let j = 60; j < h; j += 18) R(x, j, w, 2, "#e2cc9c");
        R(x - 20, 0, w + 40, 48, "#a8432f");
        for (let i = x - 20; i < x + w + 20; i += 26) {
          R(i, 0, 2, 48, "#8a3424");
          O(i + 13, 48, 13, "#a8432f");
        }
        R(x, h - 14, w, 14, "#8d6e63");
      } else if (n == "Anjung") {
        sh(x, y, w, h);
        R(x, y, w, h, "#c99a6b");
        for (let j = y; j < y + h; j += 22) {
          R(x, j, w, 2, "#9c7148");
          for (let i = x + (j % 44 ? 40 : 110); i < x + w; i += 150) R(i, j, 2, 22, "#9c7148");
        }
      } else if (n == "Laluan") {
        R(x - 6, y, w + 12, h, "#8f877a");
        for (let j = y; j < y + h; j += 40)
          for (let i = 0; i < 2; i++) R(x + i * 60 + 3, j + 3, 54, 34, rnd() < 0.5 ? "#d8cfc0" : "#cbc0ae", 8);
      } else if (n.startsWith("Tingkap")) {
        R(x - 8, y - 8, w + 16, h + 16, "#6d4c41", 6);
        const q = g.createLinearGradient(x, y, x + w, y + h);
        q.addColorStop(0, "#d5f3ff");
        q.addColorStop(1, "#4ba3c7");
        R(x, y, w, h, q);
        R(cx - 3, y, 6, h, "#6d4c41");
        R(x, cy - 3, w, 6, "#6d4c41");
        R(x - 6, y, 28, h, "#d9607a", 8);
        R(x + w - 22, y, 28, h, "#d9607a", 8);
        R(x - 12, y + h + 8, w + 24, 14, "#8d6e63", 4);
        for (let i = x; i < x + w; i += 22) {
          O(i + 8, y + h + 8, 8, "#3e8e41");
          O(i + 8, y + h + 4, 4, "#ffd54f");
        }
      } else if (n == "Pintu depan") {
        R(x - 10, y - 10, w + 20, h + 10, "#4e342e", 8);
        R(x, y, w, h, "#8d5a3b", 4);
        R(x + 14, y + 12, w - 28, 45, "#764a30", 4);
        R(x + 14, y + 72, w - 28, 50, "#764a30", 4);
        O(x + w - 20, cy, 8, "#ffd54f");
        R(x + 10, y + h + 6, w - 20, 26, "#7a3b3b", 5);
      } else if (n.startsWith("Tangga")) {
        R(x, y, 8, h, "#7a4a12", 3);
        R(x + w - 8, y, 8, h, "#7a4a12", 3);
        for (let j = y + 14; j < y + h; j += 24) R(x + 4, j, w - 8, 7, "#b9772a", 3);
      } else if (n == "Pagar") {
        const v = h > w;
        sh(x, y, w, h);
        R(v ? cx - 4 : x, v ? y : cy - 4, v ? 8 : w, v ? h : 8, "#8a5a2b");
        for (let i = 0; i <= (v ? h : w) - 14; i += 30) {
          const a = v ? x : x + i,
            c = v ? y + i : y;
          R(a, c, v ? w : 14, v ? 14 : h, "#f5efe2", 5);
          R(a + 3, c + 3, v ? w - 6 : 8, v ? 8 : h - 6, "#fff", 3);
        }
      } else if (n == "Pagar kereta") {
        sh(x, y, w, h);
        R(x, y, w, 6, "#263238");
        R(x, y + h - 6, w, 6, "#263238");
        for (let i = x; i < x + w; i += 22) {
          R(i, y - 8, 7, h + 16, "#37474f", 3);
          O(i + 3, y - 10, 5, "#ffca28");
        }
      } else if (n == "Pintu pagar") {
        for (const a of [x - 22, x + w]) {
          R(a, y - 18, 24, 56, "#8d6e63", 5);
          O(a + 12, y - 18, 11, "#ffd54f");
        }
        R(x + 2, y - 4, 14, 44, "#546e7a", 3);
        R(x + w - 16, y - 4, 14, 44, "#546e7a", 3);
      } else if (n == "Pokok") {
        O(cx + 12, cy + 16, w / 2, "#0003");
        R(cx - 12, cy, 24, 50, "#6d4c41", 8);
        for (const [c, k, m] of [
          ["#2b6b2f", 1, 9],
          ["#3b8a3a", 0.72, 8],
          ["#57a846", 0.42, 6],
        ]) {
          O(cx, cy - 8, w * k * 0.35, c);
          for (let i = 0; i < m; i++)
            O(
              cx + Math.cos((i * 6.28) / m) * w * k * 0.3,
              cy - 8 + Math.sin((i * 6.28) / m) * w * k * 0.3,
              w * k * 0.2,
              c,
            );
        }
        for (let i = 0; i < 6; i++) O(cx - 40 + rnd() * 80, cy - 45 + rnd() * 70, 7, "#ffb300");
      } else if (b.c == "#00ff00") {
        sh(x, y, w, h);
        R(x, y + 8, w, h - 16, "#2f6d32", 20);
        for (let i = x + 22; i < x + w - 10; i += 28) {
          O(i, y + 26, 24, "#3f8c3c");
          O(i + 10, y + h - 28, 24, "#357a36");
          O(i - 4, y + 22, 10, "#62ad4c");
        }
        for (let i = 0; i < 34; i++) {
          const a = x + 20 + rnd() * (w - 40),
            c = y + 16 + rnd() * (h - 32);
          O(a, c, 6, ["#ff80ab", "#fff59d", "#fff"][i % 3]);
          O(a, c, 2, "#f57f17");
        }
      } else if (n == "Benda custom") {
        sh(x, y, w, h);
        R(x, y + 50, w, h - 50, "#b07a50", 6);
        for (let i = x + 24; i < x + w; i += 24) R(i, y + 50, 3, h - 50, "#8d5f3c");
        R(x - 5, y, w + 10, 62, "#6d3b2e", 8);
        R(cx - 28, y + h - 95, 56, 95, "#5d3a24", 5);
        O(cx + 14, y + h - 45, 5, "#ffd54f");
      } else if (n == "Ke backyard") {
        R(cx - 4, y + 10, 8, 40, "#6d4c41");
        R(x, y, w, h, "#ffd54f", 6);
        g.fillStyle = "#3e2723";
        g.font = "bold 14px sans-serif";
        g.textAlign = "center";
        g.fillText("Backyard 🔒", cx, cy + 5);
      }
    }
  })();
  {
    const g = bg.getContext("2d");
    g.fillStyle = "#10301455";
    g.beginPath();
    g.ellipse(175, 500, 17, 30, 0, 0, 7);
    g.fill();
  }
  const sp = document.createElement("canvas");
  sp.width = sp.height = 80;
  const sc = document.createElement("canvas");
  sc.width = sc.height = 120;
  let cv,
    px,
    py,
    dir,
    keys = {},
    last,
    raf,
    seen,
    ao = false,
    armed = false,
    visited = false,
    trail = [],
    ck = null,
    wait = 0,
    hinted = false,
    hidden = [];
  window.RH_OUT = () => !!cv;
  const _dr = draw;
  draw = function () {
    if (!cv || st != "play") _dr();
  };
  let cached = false;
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
  function open(fromGate) {
    px = 801;
    py = fromGate ? 1085 : 285;
    dir = fromGate ? -Math.PI / 2 : Math.PI / 2;
    keys = {};
    last = 0;
    ck = null;
    cached = false;
    trail = [[800, 262]];
    wait = fromGate ? 0 : 2.5;
    ao = !fromGate && (T.st == "curiga" || T.st == "kejar");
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
  setInterval(() => {
    if (cv || lv < 72 || st != "play") return;
    if (pl !== seen) {
      seen = pl;
      visited = false;
      armed = false;
      open(true);
      return;
    }
    if (pl.y < 600) armed = true;
    if (armed && pl.fl == 0 && !pranks[lv].set && pl.y > 644 && pl.x > 440 && pl.x < 566) {
      armed = false;
      open(false);
    }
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
    const m = Math.hypot(dx, dy);
    if (m) {
      dir = Math.atan2(dy, dx);
      const v = ((tcRun || keys.shift ? 340 : 220) * dt) / Math.max(1, m);
      if (!hit(px + dx * v, py)) px += dx * v;
      if (!hit(px, py + dy * v)) py += dy * v;
    }
    if (px > 740 && px < 860 && py < 252) {
      close();
      visited = true;
      pl.x = 500;
      pl.y = 620;
      armed = false;
      return;
    }
    /* ladder Halaman Depan → Bilik Gim (Tingkat 2) */
    if (!ck && px > 255 && px < 320 && py < 262 && !(trn.t > 0)) {
      close();
      visited = true;
      armed = false;
      pl.x = 500;
      pl.y = 620;
      stairs(1, 120, 568);
      LV[72].ln = "Rumah Cikgu Salmah — Tingkat 2";
      toast("🪜 Naik ladder → Bilik Gim");
      return;
    }
    if (!ck && px > 85 && px < 165 && py < 262 && !window.RH_IN) {
      window.RH_ENTER("shed", () => {
        px = 125;
        py = 282;
        dir = Math.PI / 2;
        keys = {};
      });
      return;
    }
    if (ck && !hinted && px < 250 && py < 300) {
      hinted = true;
      toast("😨 Cikgu di luar! Tak sempat masuk Stor");
    }
    if (!ck) {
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
    if (visited) {
      const l = trail[trail.length - 1];
      if (Math.hypot(px - l[0], py - l[1]) > 12) trail.push([px, py]);
      if (!ck && !ao && trail.length > 1) trail = [[800, 262]];
      if (wait > 0) {
        wait -= dt;
        if (T.st == "curiga" || T.st == "kejar") ao = true;
        if (wait <= 0 && ao) ck = { x: 800, y: 262, a: Math.PI / 2 };
      } else if (!ck && !ao && (T.st == "curiga" || T.st == "kejar")) {
        ao = true;
        wait = 1;
      }
      if (ck && trail.length) {
        const [a, b] = trail[0],
          ex = a - ck.x,
          ey = b - ck.y,
          d = Math.hypot(ex, ey),
          v = 170 * dt;
        if (!(a < 330 && b < 455)) {
          if (d) {
            ck.a = Math.atan2(ey, ex);
            ck.x += (ex / d) * Math.min(v, d);
            ck.y += (ey / d) * Math.min(v, d);
          }
          if (d <= v) trail.shift();
        }
        if (Math.hypot(px - ck.x, py - ck.y) < 28 && !(pl.iv > 0)) {
          ck = null;
          wait = 3;
          trail = [[800, 262]];
          lose();
          if (st != "play") return;
        }
      }
    }
    if (cached !== (window.SANGGUL ? 2 : 1)) {
      cached = window.SANGGUL ? 2 : 1;
      snap(sp, 80, () => {
        X.scale(2, 2);
        tpPlBody();
      });
      snap(sc, 120, () => {
        X.scale(2, 2);
        X.translate(-T.x, -T.y);
        drawT();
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
    window.KH2pot && KH2pot(Y, px, py);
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
    if (ck) {
      if (window.RH_cikgu) RH_cikgu(Y, ck.x, ck.y, ck.a);
      else Y.drawImage(sc, ck.x - 48, ck.y - 48, 96, 96);
    }
    Y.globalAlpha = 0.55;
    Y.drawImage(bg, 150, 455, 50, 80, 150, 455, 50, 80);
    Y.globalAlpha = 1;
    Y.setTransform(d, 0, 0, d, 0, 0);
    Y.fillStyle = "#000a";
    Y.fillRect(8, 8, W - 80, 44);
    Y.fillRect(W - 60, 8, 52, 44);
    Y.fillStyle = "#fff";
    Y.font = "bold 14px sans-serif";
    Y.textAlign = "left";
    Y.fillText("📍 Halaman Depan", 18, 35);
    Y.textAlign = "center";
    Y.fillText("⏸", W - 34, 36);
    /* peta kecil: tunjuk dalam rumah bila Cikgu di dalam */
    const mw = 112,
      mx = 8,
      my = 58,
      inside = !ck,
      k = mw / (inside ? 1000 : 1600),
      mh = 16 + (inside ? 680 : 1200) * k;
    Y.globalAlpha = 0.75;
    Y.fillStyle = "#062b12";
    Y.fillRect(mx, my, mw, mh);
    Y.strokeStyle = "#3c6";
    Y.lineWidth = 1;
    Y.strokeRect(mx, my, mw, mh);
    Y.fillStyle = inside ? "#ffd54f" : "#ff8a80";
    Y.font = "bold 10px sans-serif";
    Y.fillText(inside ? "CIKGU Rumah" : "CIKGU Luar", mx + mw / 2, my + 11);
    const M = (x, y) => [mx + x * k, my + 14 + y * k];
    Y.fillStyle = "#4a9a5a";
    for (const b of inside ? FL[pl.fl].walls : SOLID) {
      const [a, c] = M(b.x, Math.max(0, b.y));
      Y.fillRect(a, c, Math.max(1, b.w * k), Math.max(1, b.h * k));
    }
    const dot = (x, y, c) => {
      Y.fillStyle = c;
      Y.beginPath();
      Y.arc(...M(x, y), 3, 0, 7);
      Y.fill();
    };
    if (inside) dot(T.x, T.y, "#ff5252");
    else {
      dot(px, py, "#4fc3f7");
      dot(ck.x, ck.y, "#ff5252");
    }
    Y.globalAlpha = 1;
  }
})();
