/* ===== v23.9: topi & aksesori dilukis betul-betul atas kepala pemain + item kedai baharu ===== */
(() => {
  SHI.push(
    { k: "w", n: "Topi Koboi", ic: "🤠", c: 180, d: "Topi koboi berlengkung lebar, dipakai di kepala awak. Hiasan sahaja." },
    { k: "z", n: "Beanie Pom-Pom", ic: "🧶", c: 140, d: "Topi kait merah dengan pom-pom putih. Hiasan sahaja." },
    { k: "g", n: "Topi Penyihir", ic: "🧙", c: 220, d: "Topi tirus ungu bertabur bintang. Hiasan sahaja." },
    { k: "x", n: "Cermin Mata Gelap", ic: "😎", c: 120, d: "Nampak cool bila berlari. Hiasan sahaja." },
    { k: "e", n: "Jubah Wira", ic: "🦸", c: 250, d: "Jubah merah berkibar di belakang awak. Hiasan sahaja." },
    { k: "o", n: "Jejak Pelangi", ic: "🌈", c: 150, d: "Titik warna-warni mengekori langkah awak. Hiasan sahaja." },
    { k: "q", n: "Dompet Emas", ic: "👛", c: 800, d: "Dapat +25 coins tambahan setiap kali menang." },
  );
  const HAT = ["h", "c", "w", "z", "g"],
    TAU = Math.PI * 2;
  const C = (x, y, r, f, s, lw) => {
    X.beginPath();
    X.arc(x, y, r, 0, TAU);
    if (f) {
      X.fillStyle = f;
      X.fill();
    }
    if (s) {
      X.strokeStyle = s;
      X.lineWidth = lw || 1;
      X.stroke();
    }
  };
  const E = (x, y, a, b, f, s) => {
    X.beginPath();
    X.ellipse(x, y, a, b, 0, 0, TAU);
    X.fillStyle = f;
    X.fill();
    if (s) {
      X.strokeStyle = s;
      X.lineWidth = 1;
      X.stroke();
    }
  };
  /* semua dilukis dalam ruang pemain: kepala di (1,0) jejari ~7, menghadap +x */
  const hat = {
    c() {
      E(1, 0, 10.5, 10, "#161616", "#000");
      C(1, 0, 6.6, "#2a2a2a", "#000", 1);
      C(1, 0, 6.6, 0, "#c62828", 2);
      X.fillStyle = "rgba(255,255,255,.28)";
      X.beginPath();
      X.ellipse(-0.5, -2.5, 3, 1.4, -0.5, 0, TAU);
      X.fill();
    },
    h() {
      C(1, 0, 8, "#ffc107", "#b8860b", 1.2);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * TAU,
          bx = 1 + Math.cos(a) * 8,
          by = Math.sin(a) * 8;
        X.fillStyle = "#ffd54f";
        X.strokeStyle = "#b8860b";
        X.lineWidth = 1;
        X.beginPath();
        X.moveTo(1 + Math.cos(a - 0.38) * 7.2, Math.sin(a - 0.38) * 7.2);
        X.lineTo(1 + Math.cos(a) * 11.6, Math.sin(a) * 11.6);
        X.lineTo(1 + Math.cos(a + 0.38) * 7.2, Math.sin(a + 0.38) * 7.2);
        X.closePath();
        X.fill();
        X.stroke();
        C(bx, by, 1.5, ["#e53935", "#1e88e5", "#43a047", "#e53935", "#1e88e5"][i]);
      }
      C(1, 0, 4.6, "#ffe082", "#b8860b", 0.8);
    },
    w() {
      E(1, 0, 12.5, 10.5, "#a9743a", "#6d4520");
      E(1, 0, 11, 9, "#b9844a");
      C(1, 0, 5.8, "#8d5a2b", "#5d3a1a", 1);
      C(1, 0, 5.8, 0, "#3e2723", 1.8);
      X.strokeStyle = "#5d3a1a";
      X.lineWidth = 1;
      X.beginPath();
      X.moveTo(-3.5, 0);
      X.lineTo(5.5, 0);
      X.stroke();
    },
    z() {
      C(1, 0, 7.6, "#e53935", "#8e0000", 1);
      X.strokeStyle = "rgba(255,255,255,.5)";
      X.lineWidth = 1.4;
      for (let r = 2.5; r < 7; r += 2.2) C(1, 0, r, 0, "rgba(255,255,255,.35)", 1);
      C(-0.5, 0, 3.4, "#fff", "#ddd", 1);
      C(-1.4, -1, 1, "rgba(0,0,0,.08)");
    },
    g() {
      E(1, 0, 12, 11, "#4a148c", "#2a0a52");
      C(1, 0, 7, "#6a1b9a", "#2a0a52", 1);
      C(0, 0, 2.6, "#7b1fa2", "#2a0a52", 1);
      X.fillStyle = "#ffd600";
      for (const [x, y] of [
        [4, -3],
        [-3, 3.5],
        [3, 4],
      ]) {
        X.fillRect(x - 0.9, y - 0.9, 1.8, 1.8);
      }
      C(0, 0, 1, "#ffd600");
    },
  };
  function onHead() {
    for (const k of HAT) if (shOn(k)) return k;
    return null;
  }
  function cape(mv) {
    const s = Math.sin(fx * 9) * 2.2 * (mv ? 1 : 0.4);
    X.fillStyle = "#d32f2f";
    X.strokeStyle = "#8e0000";
    X.lineWidth = 1;
    X.beginPath();
    X.moveTo(-5, -8);
    X.quadraticCurveTo(-16, -11 + s, -24, -9 + s);
    X.quadraticCurveTo(-20, 0, -24, 9 - s);
    X.quadraticCurveTo(-16, 11 - s, -5, 8);
    X.closePath();
    X.fill();
    X.stroke();
    X.fillStyle = "rgba(255,255,255,.18)";
    X.beginPath();
    X.moveTo(-6, -4);
    X.quadraticCurveTo(-14, -5 + s, -20, -3);
    X.lineTo(-6, 0);
    X.fill();
  }
  function atas() {
    const k = onHead();
    if (k) hat[k]();
    if (shOn("x")) {
      E(5.2, -3, 2.3, 3, "#0b0b0b");
      E(5.2, 3, 2.3, 3, "#0b0b0b");
      X.fillStyle = "#0b0b0b";
      X.fillRect(4.6, -1, 1.2, 2);
      X.fillStyle = "rgba(255,255,255,.55)";
      X.fillRect(4.2, -4.4, 1, 1.4);
      X.fillRect(4.2, 1.6, 1, 1.4);
    }
  }
  /* untuk level khas yang melukis di kanvas sendiri: pemain beranimasi + kostum (skala 1.6 seperti sprite lama) */
  window.RH_pl = function (Y, px, py, dir) {
    const old = X,
      ox = pl.x,
      oy = pl.y;
    try {
      pl.x = px; /* supaya animasi langkah nampak pergerakan */
      pl.y = py;
      X = Y;
      Y.save();
      if (shOn("o")) {
        if (!tr2.length || Math.hypot(px - tr2[tr2.length - 1].x, py - tr2[tr2.length - 1].y) > 6) {
          tr2.push({ x: px, y: py, f: pl.fl });
          if (tr2.length > 18) tr2.shift();
        }
        tr2.forEach((q, i) => {
          Y.globalAlpha = ((i + 1) / tr2.length) * 0.75;
          C(q.x, q.y + 3, 4.5 + (i / tr2.length) * 2, "hsl(" + (((i * 28 + fx * 60) % 360) | 0) + ",90%,60%)");
        });
        Y.globalAlpha = 1;
      }
      Y.translate(px, py);
      Y.rotate(dir);
      Y.scale(1.6, 1.6);
      if (shOn("e")) cape(true);
      tpPlBody();
      atas();
    } finally {
      Y.restore();
      X = old;
      pl.x = ox;
      pl.y = oy;
    }
  };
  /* Cikgu beranimasi di kanvas level khas (skala 1.6 seperti sprite lama) */
  window.RH_cikgu = function (Y, x, y, a) {
    const old = X,
      ox = T.x,
      oy = T.y,
      oa = T.a;
    try {
      X = Y;
      Y.save();
      T.x = 0;
      T.y = 0;
      T.a = a;
      Y.translate(x, y);
      Y.scale(1.6, 1.6);
      T.x = x;
      T.y = y;
      Y.translate(-x, -y);
      drawT();
    } finally {
      Y.restore();
      X = old;
      T.x = ox;
      T.y = oy;
      T.a = oa;
    }
  };
  let tr2 = [],
    lx = 0,
    ly = 0;
  const _dp = drawP;
  drawP = function () {
    const ok = pl && !pl.hid && (st == "play" || st == "pause");
    try {
      if (ok && shOn("o")) {
        if (st == "play" && Math.hypot(pl.x - lx, pl.y - ly) > 6) {
          tr2.push({ x: pl.x, y: pl.y, f: pl.fl });
          lx = pl.x;
          ly = pl.y;
          if (tr2.length > 18) tr2.shift();
        }
        X.save();
        tr2.forEach((q, i) => {
          if (q.f != pl.fl) return;
          X.globalAlpha = ((i + 1) / tr2.length) * 0.75;
          C(q.x, q.y + 3, 3.2 + (i / tr2.length) * 1.5, "hsl(" + ((i * 28 + fx * 60) % 360 | 0) + ",90%,60%)");
        });
        X.restore();
      } else if (!ok && st != "play") tr2.length = 0;
      if (ok && shOn("e")) {
        X.save();
        X.translate(pl.x, pl.y);
        X.rotate(pl.dir || 0);
        cape(Math.hypot(pl.x - lx, pl.y - ly) > 0.5);
        X.restore();
      }
    } catch (e) {
      try {
        X.restore();
      } catch (_) {}
    }
    const r = _dp.apply(this, arguments);
    try {
      if (ok) {
        if (onHead() || shOn("x")) {
          if (typeof RSP != "undefined" && RSP) {
            X.restore();
            RSP = 0;
          }
          X.save();
          X.translate(pl.x, pl.y);
          X.rotate(pl.dir || 0);
          atas();
          X.restore();
        }
      }
    } catch (e) {
      try {
        X.restore();
      } catch (_) {}
    }
    return r;
  };
})();
