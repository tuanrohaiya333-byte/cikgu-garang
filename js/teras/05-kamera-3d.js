/* ===== V7: 3 MOD KAMERA, ORANG PERTAMA (RAYCAST 2.5D), HUD ===== */
let cam = 0,
  cln = false,
  rm = 0,
  FDT = 0.016,
  czx = W / 2,
  czy = H / 2,
  czz = 1,
  lastFc = "#cccccc",
  RS = 0;
var NC = 200,
  CW = W / NC;
const CAMN = ["🗺️ Pandangan Penuh", "🎥 Kamera Ikut Pemain", "👁️ Pandangan Orang Pertama"],
  FOV = 1.15,
  PD = W / 2 / Math.tan(FOV / 2),
  EYE = 35,
  WH = 70,
  SC = {};
function camNext() {
  if (lv >= 72 && st != "menu" && !(window.RH_OUT && window.RH_OUT())) {
    toast("🎥 Kamera dikunci: Ikut Pemain (Babak Khas)");
    return;
  }
  cam = (cam + 1) % 2;
  toast("Kamera " + (cam + 1) + "/2: " + CAMN[cam]);
}
function togM() {
  musicOn = !musicOn;
  ia();
  toast(musicOn ? "🎵 Muzik latar: HIDUP" : "🎵 Muzik latar: MATI (SFX kekal)");
}
function togC() {
  cln = !cln;
  toast(cln ? "👁️ Skrin Bersih: Radar & Misi disembunyikan (Tab untuk paparkan)" : "👁️ Radar & Misi dipaparkan semula");
}
function camB() {
  const act = st == "play" || st == "pause" || st == "lose" || st == "win",
    fc = act && (cam == 1 || (lv >= 72 && !(window.RH_OUT && window.RH_OUT()))),
    z = fc ? 1.8 : 1,
    k = Math.min(1, FDT * 6);
  czz += (z - czz) * k;
  czx += ((fc ? pl.x : W / 2) - czx) * k;
  czy += ((fc ? pl.y : H / 2) - czy) * k;
  const hx = W / 2 / czz,
    hy = H / 2 / czz,
    cx0 = cl(czx, hx, W - hx),
    cy0 = cl(czy, hy, H - hy),
    sn = lv >= 72 && Math.abs(czz - 1.8) < 0.002,
    cx = sn ? (W / 2 - Math.round(W / 2 - cx0 * czz)) / czz : cx0,
    cy = sn ? (H / 2 - Math.round(H / 2 - cy0 * czz)) / czz : cy0;
  X.save();
  X.translate(W / 2, H / 2);
  X.scale(czz, czz);
  X.translate(-cx, -cy);
}
const camE = () => X.restore();
function FPc(dt) {
  const ro = (K.d || K.arrowright ? 1 : 0) - (K.a || K.arrowleft ? 1 : 0) + tR - tL + gx,
    f = (K.w || K.arrowup ? 1 : 0) - (K.s || K.arrowdown ? 1 : 0) - (Math.abs(jy) > 0.2 ? jy : 0) - gy,
    sd = (K.x ? 1 : 0) - (K.z ? 1 : 0) + (Math.abs(jx) > 0.2 ? jx : 0);
  pl.tv = (pl.tv || 0) + (ro * 2.5 - (pl.tv || 0)) * Math.min(1, dt * 14);
  pl.va += pl.tv * dt + mdx;
  mdx = 0;
  const c = Math.cos(pl.va),
    s = Math.sin(pl.va);
  return [c * f - s * sd, s * f + c * sd];
}
function btns() {
  X.save();
  if (cln && (st == "play" || st == "pause")) X.globalAlpha = 0.45;
  const B = (x, ic, lb, on) => {
    rr(x, 150, 38, 36, on ? "rgba(255,193,7,.45)" : "rgba(0,0,0,.6)");
    txt(ic, x + 19, 170, 16);
    txt(lb, x + 19, 182, 7, "#fffc");
  };
  if (st == "play" || st == "pause") {
    B(W - 90, musicOn ? "🎵" : "🔇", "MUZIK", musicOn);
    B(W - 132, ["🗺️", "🎥", "🧍"][cam], "KAMERA", cam > 0);
    B(W - 174, "👁️", "BERSIH", cln);
    B(W - 216, "⚙", "SETTING", false);
  }
  X.restore();
}
/* --- raycaster --- */
const rgbc = {},
  rgb = (c) =>
    rgbc[c] ||
    (rgbc[c] = /^#[0-9a-f]{6}$/i.test(c)
      ? [1, 3, 5].map((i) => parseInt(c.substr(i, 2), 16))
      : /^#[0-9a-f]{3}$/i.test(c)
        ? [1, 2, 3].map((i) => parseInt(c[i] + c[i], 16))
        : [200, 200, 200]);
const atas = (f) =>
  F.find(
    (g) =>
      g != f &&
      !/Barisan|Bas |Kolam|Karpet/.test(g.n) &&
      g.w * g.h > f.w * f.h * 2 &&
      Math.max(0, Math.min(f.x + f.w, g.x + g.w) - Math.max(f.x, g.x)) *
        Math.max(0, Math.min(f.y + f.h, g.y + g.h) - Math.max(f.y, g.y)) >
        f.w * f.h * 0.3,
  );
const fh = (f) =>
  f.fh ||
  (f.fh = atas(f)
    ? fh(atas(f)) + 10
    : /Pentas|Rak Kasut|Rak Lorong|Rak Balkoni|Ampaian/.test(f.n)
      ? 14
      : /Almari|Rak|Peti|Papan|Loker|Barisan|Kubikel/.test(f.n)
        ? 62
        : /Tiang|Pokok|Khemah|Lampu|Pagar|Rumah/.test(f.n)
          ? 70
          : 26);
const roomAt = (x, y) => rooms.find((r) => x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]) || null;
function rayRect(px, py, dx, dy, r) {
  let a = -1e9,
    b = 1e9,
    sd = 0;
  if (dx > 1e-9 || dx < -1e-9) {
    let t1 = (r.x - px) / dx,
      t2 = (r.x + r.w - px) / dx;
    if (t1 > t2) {
      const q = t1;
      t1 = t2;
      t2 = q;
    }
    a = t1;
    b = t2;
  } else if (px < r.x || px > r.x + r.w) return -1;
  if (dy > 1e-9 || dy < -1e-9) {
    let t1 = (r.y - py) / dy,
      t2 = (r.y + r.h - py) / dy;
    if (t1 > t2) {
      const q = t1;
      t1 = t2;
      t2 = q;
    }
    if (t1 > a) {
      a = t1;
      sd = 1;
    }
    if (t2 < b) b = t2;
  } else if (py < r.y || py > r.y + r.h) return -1;
  if (a > b || a < 0.5 || a > 800) return -1;
  RS = sd;
  return a;
}
function emImg(e) {
  const k = "e" + e;
  if (SC[k]) return SC[k];
  const cv = document.createElement("canvas");
  cv.width = cv.height = 64;
  const q = cv.getContext("2d");
  q.font = "46px sans-serif";
  q.textAlign = "center";
  q.textBaseline = "middle";
  q.fillText(e, 32, 34);
  return (SC[k] = cv);
}
function chImg(kd, c, h, s) {
  const xh = kd == "c" && XM(),
    k = kd + c + h + s + (xh ? "X" : "") + (window.SANGGUL ? "S" : "");
  if (SC[k]) return SC[k];
  const cv = document.createElement("canvas");
  cv.width = 64;
  cv.height = 128;
  const q = cv.getContext("2d");
  q.fillStyle = "rgba(0,0,0,.3)";
  q.beginPath();
  q.ellipse(32, 124, 20, 4, 0, 0, 7);
  q.fill();
  q.fillStyle = kd == "c" ? "#4a1d66" : kd == "m" ? "#2f4a34" : "#3b2f45";
  q.fillRect(21, 92, 9, 32);
  q.fillRect(34, 92, 9, 32);
  q.fillStyle = c;
  q.fillRect(15, 50, 34, 46);
  q.fillRect(7, 52, 9, 36);
  q.fillRect(48, 52, 9, 36);
  if (kd == "c") q.fillRect(12, 90, 40, 22);
  if (kd == "m") {
    q.fillStyle = "#1a237e";
    q.fillRect(30, 50, 4, 40);
  }
  q.fillStyle = s == "r" ? "#ff7b6b" : "#ffd2a8";
  q.fillRect(7, 86, 9, 8);
  q.fillRect(48, 86, 9, 8);
  q.fillRect(28, 44, 8, 8);
  q.beginPath();
  q.arc(32, 36, 15, 0, 7);
  q.fill();
  if (kd == "c" && !window.SANGGUL) {
    q.fillStyle = "#e1bee7";
    q.strokeStyle = "#8e24aa";
    q.lineWidth = 1.5;
    q.beginPath();
    q.moveTo(32, 13);
    q.bezierCurveTo(10, 13, 9, 38, 7, 58);
    q.quadraticCurveTo(7, 70, 20, 72);
    q.lineTo(44, 72);
    q.quadraticCurveTo(57, 70, 57, 58);
    q.bezierCurveTo(55, 38, 54, 13, 32, 13);
    q.closePath();
    q.fill();
    q.stroke();
    q.strokeStyle = "rgba(142,36,170,.4)";
    q.lineWidth = 1;
    q.beginPath();
    q.moveTo(32, 60);
    q.quadraticCurveTo(22, 66, 14, 64);
    q.moveTo(32, 60);
    q.quadraticCurveTo(42, 66, 50, 64);
    q.stroke();
    q.fillStyle = s == "r" ? "#ff7b6b" : "#ffd2a8";
    q.beginPath();
    q.ellipse(32, 38, 13, 15.5, 0, 0, 7);
    q.fill();
    q.strokeStyle = "#8e24aa";
    q.lineWidth = 1.5;
    q.beginPath();
    q.ellipse(32, 38, 13.5, 16, 0, 0, 7);
    q.stroke();
    q.fillStyle = "#d1a3da";
    q.beginPath();
    q.arc(32, 63, 3, 0, 7);
    q.fill();
  } else {
    q.fillStyle = h;
    q.beginPath();
    q.arc(32, 33, 16, Math.PI, 0);
    q.fill();
    q.fillRect(16, 32, 4, 14);
    q.fillRect(44, 32, 4, 14);
    if (kd == "c") {
      q.beginPath();
      q.arc(32, 16, 7, 0, 7);
      q.fill();
    }
  }
  q.fillStyle = "#111";
  q.fillRect(25, 37, 4, 5);
  q.fillRect(36, 37, 4, 5);
  q.strokeStyle = "#111";
  q.lineWidth = 1.5;
  if (kd != "m") {
    q.beginPath();
    q.arc(27, 39.5, 5, 0, 7);
    q.stroke();
    q.beginPath();
    q.arc(38, 39.5, 5, 0, 7);
    q.stroke();
  }
  if (s == "k") {
    q.lineWidth = 2.5;
    q.beginPath();
    q.moveTo(21, 30);
    q.lineTo(30, 35);
    q.moveTo(43, 30);
    q.lineTo(34, 35);
    q.stroke();
    q.fillStyle = "#7f0000";
    q.beginPath();
    q.ellipse(32, 47, 5, 4, 0, 0, 7);
    q.fill();
  } else if (s == "r") {
    q.fillStyle = "#7f0000";
    q.beginPath();
    q.ellipse(32, 47, 6, 6, 0, 0, 7);
    q.fill();
  } else {
    q.beginPath();
    q.moveTo(27, 47);
    q.lineTo(37, 47);
    q.stroke();
  }
  q.textAlign = "center";
  q.textBaseline = "middle";
  if (s == "k") {
    q.font = "bold 30px sans-serif";
    q.fillStyle = "#ff1744";
    q.fillText("!", 54, 20);
  } else if (s == "c") {
    q.font = "bold 28px sans-serif";
    q.fillStyle = "#ffd600";
    q.fillText("?", 54, 20);
  } else if (s == "r") {
    q.font = "22px sans-serif";
    q.fillText("🤪", 52, 18);
  }
  if (xh) {
    q.fillStyle = "#d32f2f";
    q.beginPath();
    q.moveTo(15, 28);
    q.lineTo(49, 28);
    q.lineTo(41, 5);
    q.closePath();
    q.fill();
    q.fillStyle = "#fff";
    q.fillRect(14, 25, 36, 7);
    q.beginPath();
    q.arc(42, 5, 5, 0, 7);
    q.fill();
  }
  return (SC[k] = cv);
}
function fpRender() {
  const px = pl.x,
    py = pl.y,
    va = pl.va || 0,
    hz = H / 2,
    out = (lv >= 12 && lv < 20) || lv >= 41 || (pl.fl == 0 && lv < 10 && (py > 604 || px < 122 || px > 878 || py < 62)),
    r0 = roomAt(px, py);
  if (r0) lastFc = r0[4];
  const fc = rgb(lv >= 12 ? (r0 ? r0[4] : "#4f9a47") : out ? "#3f8a3d" : lastFc);
  let g = X.createLinearGradient(0, 0, 0, hz);
  if (out) {
    if (lv >= 15) {
      g.addColorStop(0, "#1b1238");
      g.addColorStop(1, "#d9814e");
    } else {
      g.addColorStop(0, "#5aa0dc");
      g.addColorStop(1, "#bfe0f5");
    }
  } else {
    g.addColorStop(0, "#12151d");
    g.addColorStop(1, "#3a4152");
  }
  X.fillStyle = g;
  X.fillRect(0, 0, W, hz);
  g = X.createLinearGradient(0, hz, 0, H);
  g.addColorStop(0, `rgb(${(fc[0] * 0.3) | 0},${(fc[1] * 0.3) | 0},${(fc[2] * 0.3) | 0})`);
  g.addColorStop(1, `rgb(${(fc[0] * 0.9) | 0},${(fc[1] * 0.9) | 0},${(fc[2] * 0.9) | 0})`);
  X.fillStyle = g;
  X.fillRect(0, hz, W, hz);
  X.fillStyle = "rgba(0,0,0,.13)";
  for (let d = 36; d < 700; d += 36) X.fillRect(0, hz + (EYE * PD) / d, W, 1.5);
  const L = [];
  walls.forEach((r) => L.push({ r, k: 0, h: WH }));
  doors.forEach((r) => {
    if (!r.open) L.push({ r, k: 1, h: 62 });
  });
  F.forEach((r) => L.push({ r, k: 2, h: fh(r) }));
  const SP = [],
    bob = Math.sin(fx * 4) * 3,
    cx = (r) => r.x + r.w / 2,
    cy = (r) => r.y + r.h / 2,
    p0 = pranks[LV[lv].p];
  const addS = (x, y, img, wh, z) => {
    const dx = x - px,
      dy = y - py,
      rel = ad(Math.atan2(dy, dx), va),
      pp = Math.cos(rel) * D(dx, dy);
    if (Math.abs(rel) > FOV / 2 + 0.5 || pp < 6) return;
    const sx = W / 2 + Math.tan(rel) * PD,
      hh = (wh * PD) / pp;
    SP.push({
      t: pp,
      img,
      x0: sx - (hh * img.width) / img.height / 2,
      w: (hh * img.width) / img.height,
      y: hz + ((EYE - (z || 0)) * PD) / pp - hh,
      h: hh,
    });
  };
  if (T.fl == pl.fl)
    addS(
      T.x,
      T.y,
      chImg(
        "c",
        "#7b1fa2",
        "#3b2a20",
        T.st == "kejar" || T.st == "lari" ? "k" : T.st == "curiga" ? "c" : T.st == "reaksi" ? "r" : "n",
      ),
      69,
      0,
    );
  if (XM()) xmSpr(addS);
  NP.forEach((n) => {
    if (n.f == pl.fl)
      addS(n.x, n.y, n.t != "m" ? chImg("g", n.c, n.h, n.al > 0 ? "k" : "n") : chImg("m", "#f5f5f5", n.h, "n"), 66, 0);
  });
  if (Pg && Pg.f == pl.fl) addS(Pg.x, Pg.y, chImg("g", "#1565c0", "#222", Pg.al > 0 ? "k" : "n"), 66, 0);
  if (lv >= 2 && lv < 5 && pl.fl == 0) addS(Kt.x, Kt.y, emImg("🐈"), 20, 0);
  if (MK && lv >= 41) addS(MK.x, MK.y, emImg("🐒"), 26, 0);
  if (lv >= 10) {
    const s0 = LV[lv].s[Z.n];
    if (s0 && !esc && !p0.set && !(lv >= 72 && pl.fl))
      addS(s0.at.x + s0.at.w / 2, s0.at.y + s0.at.h / 2, emImg(s0.ic), 22, fh(s0.at) + 6 + bob);
  } else if (!p0.got && !p0.set && p0.sf == pl.fl) addS(p0.ix, p0.iy, emImg(p0.ic), 22, 28 + bob);
  if (pl.item != null) {
    const q = pranks[pl.item];
    if (q.fl == pl.fl && !q.set) addS(cx(q.tr), cy(q.tr), emImg("📍"), 24, 50 + bob);
  }
  if (!pl.fl) pk.forEach((p) => addS(p.x, p.y, emImg(p.t == "jam" ? "⏰" : "🐟"), 16, 6 + bob));
  al.forEach((a) => {
    if (a.fl == pl.fl) addS(a.x, a.y, emImg("⏰"), 20, 6);
  });
  if (fish && !pl.fl) addS(fish.x, fish.y, emImg("🐟"), 16, 4);
  if (KL() && pl.fl == KF() && !pl.key)
    DRNC().forEach((n, i) => {
      const f = fn(n, KF());
      if (f && !kd[i]) addS(cx(f), cy(f), emImg("🗄️"), 18, fh(f) + 4);
    });
  (lv >= 10 ? [] : SS() ? STRS : [STR]).forEach((s) => addS(cx(s), cy(s), emImg("🪜"), 50, 0));
  if (!pl.fl) addS(GATE.x + GATE.w / 2, GATE.y + GATE.h / 2, emImg(esc ? "🏁" : "🚪"), esc ? 64 : 54, 0);
  if (hintT > 0) {
    const t = tgt();
    addS(t.x, t.y, emImg("⭐"), 24, 62 + bob);
  }
  if (shd && shd.f == pl.fl) addS(shd.x, shd.y, emImg("🫥"), 44, 0);
  const CO = Array.from({ length: NC }, () => []);
  SP.forEach((s) => {
    const a = Math.max(0, Math.floor(s.x0 / CW)),
      b = Math.min(NC - 1, Math.floor((s.x0 + s.w) / CW));
    for (let c = a; c <= b; c++) CO[c].push({ t: s.t, s });
  });
  for (let c = 0; c < NC; c++) {
    const th = Math.atan(((c + 0.5) * CW - W / 2) / PD),
      a = va + th,
      dx = Math.cos(a),
      dy = Math.sin(a),
      ct = Math.cos(th),
      E = CO[c],
      x = c * CW;
    for (const o of L) {
      const t = rayRect(px, py, dx, dy, o.r);
      if (t > 0) E.push({ t: t * ct, o, sd: RS, hx: px + dx * t, hy: py + dy * t, dx, dy });
    }
    E.sort((p, q) => q.t - p.t);
    for (const e of E) {
      if (e.s) {
        const s = e.s,
          u0 = Math.max(0, (x - s.x0) / s.w),
          u1 = Math.min(1, (x + CW - s.x0) / s.w);
        if (u1 > u0)
          X.drawImage(
            s.img,
            u0 * s.img.width,
            0,
            (u1 - u0) * s.img.width,
            s.img.height,
            Math.max(x, s.x0),
            s.y,
            (u1 - u0) * s.w,
            s.h,
          );
        continue;
      }
      const o = e.o,
        r = o.r,
        pp = Math.max(4, e.t),
        top = hz - ((o.h - EYE) * PD) / pp,
        bot = hz + (EYE * PD) / pp,
        ht = bot - top,
        u = e.sd ? e.hx - r.x : e.hy - r.y,
        fog = Math.max(0.2, 1 - e.t / 640) * (e.sd ? 0.8 : 1);
      let c0,
        m = fog;
      if (o.k == 0) {
        const q = roomAt(e.hx - e.dx * 4, e.hy - e.dy * 4);
        c0 = q ? rgb(q[4]) : [218, 206, 184];
        m *= 0.8 * (((u / 24) | 0) & 1 ? 0.93 : 1);
      } else if (o.k == 1) c0 = r.lk ? [183, 28, 28] : [150, 98, 48];
      else c0 = rgb(r.c);
      X.fillStyle = `rgb(${(c0[0] * m) | 0},${(c0[1] * m) | 0},${(c0[2] * m) | 0})`;
      X.fillRect(x, top, CW + 0.7, ht);
      if (o.k == 0) {
        X.fillStyle = "rgba(0,0,0,.16)";
        X.fillRect(x, top + ht * 0.72, CW + 0.7, ht * 0.28);
        X.fillStyle = "rgba(255,255,255,.22)";
        X.fillRect(x, top, CW + 0.7, Math.max(1, ht * 0.035));
      } else if (o.k == 1) {
        const len = e.sd ? r.w : r.h;
        if (u > 6 && u < len - 6) {
          X.fillStyle = "rgba(0,0,0,.2)";
          X.fillRect(x, top + ht * 0.1, CW + 0.7, ht * 0.32);
          X.fillRect(x, top + ht * 0.5, CW + 0.7, ht * 0.38);
        }
        if (Math.abs(u - (len - 10)) < 2.5) {
          X.fillStyle = "#ffd54f";
          X.fillRect(x, top + ht * 0.52, CW + 0.7, Math.max(2, ht * 0.05));
        }
      } else {
        X.fillStyle = "rgba(255,255,255,.3)";
        X.fillRect(x, top, CW + 0.7, Math.max(2, ht * 0.05));
        X.fillStyle = "rgba(0,0,0,.18)";
        X.fillRect(x, top + ht * 0.88, CW + 0.7, ht * 0.12);
      }
    }
  }
}
function drawV() {
  setF(pl.fl);
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.clearRect(0, 0, W, H);
  X.save();
  X.translate((Math.random() - 0.5) * shk * 2, (Math.random() - 0.5) * shk * 2);
  fpRender();
  if (pl.hid) {
    X.fillStyle = "#000";
    X.fillRect(0, 0, W, H * 0.4);
    X.fillRect(0, H * 0.6, W, H * 0.4);
  }
  const g = X.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.95);
  g.addColorStop(0, "rgba(5,5,30,0)");
  g.addColorStop(1, "rgba(20,10,60,.3)");
  X.fillStyle = g;
  X.fillRect(0, 0, W, H);
  if (T.st == "kejar") {
    X.fillStyle = `rgba(255,0,0,${(esc ? 0.2 : 0.1) + 0.08 * Math.sin(fx * 11)})`;
    X.fillRect(0, 0, W, H);
  }
  if (lv >= 15 && lv < 20) {
    X.fillStyle = "rgba(15,5,50,.3)";
    X.fillRect(0, 0, W, H);
  }
  if (pl.iv > 0) {
    X.fillStyle = "rgba(150,80,255,.18)";
    X.fillRect(0, 0, W, H);
  }
  if (!pl.hid) {
    X.fillStyle = "rgba(255,255,255,.55)";
    X.fillRect(W / 2 - 1, H / 2 - 7, 2, 14);
    X.fillRect(W / 2 - 7, H / 2 - 1, 14, 2);
  }
  if (!pl.hid && arr && (esc || pranks[LV[lv].p].set || hintT > 0)) {
    X.save();
    X.translate(W / 2 - 195, 26);
    X.rotate(ad(Math.atan2(arr.y - pl.y, arr.x - pl.x), pl.va));
    X.scale(0.8, 0.8);
    X.fillStyle = "rgba(255,235,59,.95)";
    X.strokeStyle = "#000";
    X.lineWidth = 2;
    X.beginPath();
    X.moveTo(0, -16);
    X.lineTo(12, 12);
    X.lineTo(0, 6);
    X.lineTo(-12, 12);
    X.closePath();
    X.fill();
    X.stroke();
    X.restore();
  }
  darkOv(1);
  hud();
  if (trn.t > 0) {
    X.fillStyle = `rgba(0,0,0,${Math.sin(Math.PI * Math.min(1, trn.t / 0.6))})`;
    X.fillRect(0, 0, W, H);
  }
  X.restore();
}

/* ===== V8: PUSING FP + BABAK 2.25 & 2.5 ===== */
const SS = () => lv >= 5 && lv < 10,
  LN = (i) => (i >= 10 ? LV[i].no : "Level " + (i + 1)),
  LAST = () =>
    lv == 9 ||
    lv == 34 ||
    lv == 61 ||
    lv == 69 ||
    (lv == 60 && !OK(61)) ||
    (lv >= 35 && lv <= 40) ||
    lv == 70 ||
    lv == 71 ||
    lv == 72,
  OK = (i) =>
    i == 0 ||
    (DEV.on && DEV.unl) ||
    (window.RHO && RHO.indexOf(i) >= 0
      ? cdn[i] || cdn[RHO.indexOf(i) ? RHO[RHO.indexOf(i) - 1] : 69]
      : i == 61
        ? cdn[60] && (AG.vhs || VP >= 1 || (typeof TLS != "undefined" && TLS.un))
        : cdn[i == 10 ? 4 : i == 15 ? 14 : i == 41 ? 34 : i == 46 ? 45 : i - 1]);
let Z = { n: 0, sk: 0, kk: 0, wc: 0, wt: 14 },
  tL = 0,
  tR = 0,
  mdx = 0,
  drg = false,
  lpx = 0,
  fcl = -1;
const CX = [165, 295, 425, 555, 685],
  CY = [190, 255, 320, 385, 450],
  GR = [
    [480, 225],
    [400, 230],
    [300, 215],
    [200, 215],
    [300, 290],
    [480, 290],
    [600, 330],
    [560, 225],
  ];
const cf = [
  [250, 74, 400, 10, "#f5f5f5", "Papan Putih"],
  [380, 125, 140, 36, "#8d5a2b", "Meja Guru"],
  [440, 132, 34, 22, "#c62828", "Buku Rekod Kedatangan"],
  [336, 128, 30, 28, "#6b4a2f", "Kerusi Guru"],
  [140, 552, 250, 30, "#6d4c41", "Almari Buku Belakang"],
  [470, 552, 250, 30, "#6d4c41", "Almari Buku Kanan"],
  [745, 455, 22, 20, "#ff7043", "Beg Kawan"],
  [830, 540, 24, 24, "#78909c", "Tong Sampah"],
];
CY.forEach((y) => CX.forEach((x) => cf.push([x, y, 52, 26, "#c9a27a", "Meja Murid", 1])));
const of = [
  [130, 110, 120, 62, "#e53935", "Kereta Kesayangan Cikgu Salmah"],
  [270, 110, 90, 62, "#3949ab", "Kereta Guru Lain"],
  [60, 200, 64, 36, "#f9a825", "Peti Alatan Garaj"],
  [50, 262, 140, 8, "#ffeb3b", "Palang Garaj"],
  [440, 115, 60, 24, "#8d6e63", "Meja Pondok"],
  [446, 116, 16, 22, "#c62828", "Termos Kopi"],
  [505, 110, 22, 30, "#795548", "Papan Kunci"],
  [548, 120, 24, 36, "#546e7a", "Kotak Suis Loceng"],
  [716, 84, 100, 22, "#6d4c41", "Rak Cat & Stiker"],
  [830, 84, 100, 22, "#6d4c41", "Rak Perisa & Serbuk"],
  [860, 124, 80, 22, "#a0642d", "Kaunter Makcik"],
  [60, 340, 190, 14, "#546e7a", "Basikal Parkir", 1],
  [60, 380, 190, 14, "#546e7a", "Basikal Parkir", 1],
  [60, 420, 190, 14, "#546e7a", "Basikal Parkir", 1],
  [800, 520, 110, 16, "#8d6e63", "Bangku Bas", 1],
  [890, 250, 60, 60, "#80cbc4", "Tandas Awam"],
  [340, 440, 40, 40, "#2e7d32", "Pokok Besar", 1],
  [640, 430, 44, 44, "#2e7d32", "Pokok Besar", 1],
  [520, 330, 12, 12, "#9e9e9e", "Tiang Bendera"],
];
const FLN = [
  {
    walls: [
      [120, 60, 760, 12],
      [120, 60, 12, 540],
      [868, 60, 12, 240],
      [868, 360, 12, 240],
      [120, 588, 760, 12],
      [880, 60, 100, 12],
      [880, 588, 100, 12],
      [968, 60, 12, 540],
    ].map(R),
    doors: [[868, 300, 12, 60]].map(R),
    rooms: [
      [132, 72, 736, 516, "#dcc9a0", "BILIK DARJAH 5 CEMERLANG"],
      [880, 72, 88, 516, "#cfc5b4", "KORIDOR"],
    ],
    F: mk(cf),
  },
  {
    walls: [
      [20, 40, 960, 12],
      [20, 40, 12, 640],
      [968, 40, 12, 640],
      [20, 668, 960, 12],
      [420, 100, 120, 10],
      [420, 100, 10, 90],
      [530, 100, 10, 90],
      [420, 180, 35, 10],
      [505, 180, 35, 10],
      [700, 70, 250, 10],
      [700, 70, 10, 100],
      [940, 70, 10, 100],
      [700, 160, 70, 10],
      [860, 160, 90, 10],
    ].map(R),
    doors: [
      [455, 180, 50, 10],
      [770, 160, 90, 10],
    ].map(R),
    rooms: [
      [32, 580, 936, 88, "#6f7279", "JALAN RAYA"],
      [50, 70, 330, 210, "#9aa0a6", "GARAJ KERETA GURU"],
      [420, 110, 110, 70, "#e6d7a8", "PONDOK PAK GUARD"],
      [710, 80, 230, 80, "#f0d9a8", "KEDAI RUNCIT / GERAI MAKCIK"],
      [50, 320, 240, 130, "#b5aa97", "TEMPAT LETAK BASIKAL"],
      [770, 500, 190, 76, "#b0b7bf", "PERHENTIAN BAS"],
    ],
    F: mk(of),
  },
];

FLN.push(
  {
    walls: [
      [20, 40, 960, 12],
      [20, 40, 12, 640],
      [968, 40, 12, 260],
      [968, 400, 12, 280],
      [20, 668, 960, 12],
    ].map(R),
    doors: [],
    rooms: [
      [32, 52, 936, 248, "#2f3d2a", "HUTAN KECIL"],
      [32, 300, 936, 100, "#4d4638", "LORONG PINTAS GELAP"],
      [32, 400, 936, 268, "#2f3d2a", "SEMAK LEBAT"],
    ],
    F: mk([
      [150, 262, 100, 36, "#1f6b2a", "Semak", 1],
      [420, 262, 120, 36, "#1f6b2a", "Semak", 1],
      [660, 262, 90, 36, "#1f6b2a", "Semak", 1],
      [250, 402, 110, 36, "#1f6b2a", "Semak", 1],
      [560, 402, 120, 36, "#1f6b2a", "Semak", 1],
      [820, 402, 100, 36, "#1f6b2a", "Semak", 1],
      [570, 268, 70, 28, "#5d4037", "Dahan Pokok"],
      [150, 404, 34, 34, "#546e7a", "Tong Sampah"],
      [80, 130, 64, 64, "#2e7d32", "Pokok Besar"],
      [300, 100, 70, 70, "#2e7d32", "Pokok Besar"],
      [560, 110, 70, 70, "#2e7d32", "Pokok Besar"],
      [820, 110, 70, 70, "#2e7d32", "Pokok Besar"],
      [150, 520, 70, 70, "#2e7d32", "Pokok Besar"],
      [430, 540, 70, 70, "#2e7d32", "Pokok Besar"],
      [700, 530, 70, 70, "#2e7d32", "Pokok Besar"],
      [880, 470, 60, 60, "#2e7d32", "Pokok Besar"],
    ]),
  },
  {
    walls: [
      [20, 40, 960, 12],
      [20, 40, 12, 640],
      [968, 40, 12, 640],
      [20, 668, 420, 12],
      [560, 668, 408, 12],
    ].map(R),
    doors: [],
    rooms: [
      [32, 52, 936, 300, "#5f9a50", "TAMAN HIJAU"],
      [32, 352, 936, 316, "#a29f8f", "DATARAN PERMAINAN"],
    ],
    F: mk([
      [90, 80, 130, 80, "#8d6e63", "Pondok Taman"],
      [430, 190, 140, 90, "#4fc3f7", "Air Pancut"],
      [490, 160, 20, 30, "#b0bec5", "Paip Air Pancut"],
      [620, 240, 80, 22, "#6d4c41", "Bangku Rehat Cikgu"],
      [740, 230, 90, 40, "#2e7d32", "Semak Taman", 1],
      [330, 170, 80, 40, "#2e7d32", "Semak Taman", 1],
      [800, 400, 70, 110, "#fbc02d", "Gelongsor", 1],
      [140, 420, 150, 20, "#e53935", "Buaian"],
      [140, 500, 150, 20, "#e53935", "Buaian"],
      [400, 560, 120, 16, "#7e57c2", "Jongkang-jongket"],
      [820, 100, 64, 64, "#2e7d32", "Pokok Besar"],
      [900, 180, 60, 60, "#2e7d32", "Pokok Besar"],
      [50, 230, 60, 60, "#2e7d32", "Pokok Besar"],
      [880, 560, 60, 60, "#2e7d32", "Pokok Besar"],
      [260, 300, 80, 20, "#8d6e63", "Bangku Taman"],
      [640, 560, 80, 20, "#8d6e63", "Bangku Taman"],
    ]),
  },
  {
    walls: [
      [20, 40, 960, 12],
      [20, 40, 12, 260],
      [20, 400, 12, 280],
      [968, 40, 12, 640],
      [20, 668, 960, 12],
    ].map(R),
    doors: [],
    rooms: [
      [32, 52, 936, 200, "#bfa77a", "DAPUR WARUNG"],
      [32, 252, 936, 260, "#cdbd9a", "RUANG MAKAN TERBUKA"],
      [32, 512, 936, 156, "#6f7279", "TEPI JALAN"],
    ],
    F: mk([
      [100, 120, 220, 40, "#a0642d", "Meja Dapur"],
      [400, 80, 150, 50, "#444", "Dapur Gas Besar"],
      [820, 70, 60, 100, "#dfe6ea", "Peti Sejuk"],
      [600, 70, 160, 28, "#6d4c41", "Rak Pinggan"],
      [780, 200, 60, 40, "#d7ccc8", "Karung Beras", 1],
      [900, 300, 50, 60, "#546e7a", "Tong Air Besar", 1],
      [600, 340, 140, 44, "#8d5a2b", "Meja Makan"],
      [655, 352, 30, 20, "#e0f7fa", "Mangkuk ABC Cikgu"],
      [200, 340, 140, 44, "#8d5a2b", "Meja Makan"],
      [200, 450, 140, 44, "#8d5a2b", "Meja Makan"],
      [420, 450, 140, 44, "#8d5a2b", "Meja Makan"],
    ]),
  },
  {
    walls: [
      [20, 40, 960, 12],
      [20, 40, 12, 640],
      [968, 40, 12, 340],
      [968, 440, 12, 240],
      [20, 668, 960, 12],
    ].map(R),
    doors: [],
    rooms: [
      [32, 52, 936, 110, "#4b4650", "GERAI BUAH & KUIH"],
      [32, 162, 936, 100, "#5a5560", "LORONG PASAR 1"],
      [32, 262, 936, 270, "#55505e", "PASAR MALAM UTAMA"],
      [32, 532, 936, 136, "#4a4a50", "TEPI JALAN PASAR"],
    ],
    F: mk([
      [100, 90, 230, 70, "#ffb74d", "Khemah Kuih"],
      [380, 90, 240, 70, "#9ccc65", "Gerai Buah"],
      [670, 90, 230, 70, "#81c784", "Khemah Baju"],
      [100, 270, 220, 70, "#f06292", "Gerai Mainan"],
      [380, 270, 240, 70, "#ff8a65", "Khemah Goreng"],
      [680, 270, 220, 70, "#4fc3f7", "Khemah Minuman"],
      [100, 460, 220, 70, "#90a4ae", "Khemah Ikan"],
      [380, 460, 240, 70, "#aed581", "Khemah Sayur"],
      [680, 460, 220, 70, "#ba68c8", "Khemah Kasut"],
      [930, 55, 30, 28, "#546e7a", "Tong Sampah Pasar", 1],
      [340, 400, 60, 40, "#a1887f", "Kotak Barang", 1],
      [640, 390, 50, 40, "#a1887f", "Kotak Barang", 1],
    ]),
  },
  {
    walls: [
      [20, 40, 960, 12],
      [20, 40, 12, 640],
      [968, 40, 12, 640],
      [20, 668, 960, 12],
    ].map(R),
    doors: [],
    rooms: [
      [32, 52, 936, 198, "#4f6f45", "HALAMAN RUMAH CIKGU"],
      [32, 250, 936, 172, "#5d6068", "JALAN TAMAN PERUMAHAN"],
      [32, 422, 936, 246, "#5f6b50", "RUMAH JIRAN & PADANG"],
    ],
    F: mk([
      [380, 70, 240, 120, "#f5e6c8", "Rumah Cikgu"],
      [40, 248, 430, 12, "#8d6e63", "Pagar Rumah Cikgu"],
      [570, 248, 390, 12, "#8d6e63", "Pagar Rumah Cikgu"],
      [470, 246, 100, 16, "#4e342e", "Pintu Pagar Rumah Cikgu"],
      [150, 470, 60, 50, "#c8a165", "Kotak Buangan Jiran"],
      [250, 470, 34, 34, "#546e7a", "Tong Sampah Jiran", 1],
      [700, 470, 130, 60, "#3949ab", "Kereta Jiran", 1],
      [600, 440, 80, 36, "#2e7d32", "Semak Jiran", 1],
      [330, 440, 90, 36, "#2e7d32", "Semak Jiran", 1],
      [780, 560, 170, 90, "#d7ccc8", "Rumah Jiran"],
      [60, 570, 150, 80, "#d7ccc8", "Rumah Jiran"],
      [300, 430, 14, 14, "#ffeb3b", "Lampu Jalan"],
      [700, 430, 14, 14, "#ffeb3b", "Lampu Jalan"],
    ]),
  },
);
FLN.forEach((f) => {
  f.base = f.walls.concat(f.F);
  f.F.forEach((o) => (o.c0 = o.c));
  f.bl = new Uint8Array(GW * GH);
  for (let j = 0; j < GH; j++)
    for (let i = 0; i < GW; i++) {
      const x = i * 10 + 5,
        y = j * 10 + 5;
      f.bl[j * GW + i] = f.base.some((r) => x > r.x - 9 && x < r.x + r.w + 9 && y > r.y - 9 && y < r.y + r.h + 9)
        ? 1
        : 0;
    }
});
const zf = (k, n) => FLN[k].F.find((f) => f.n == n);
const T0 = (t, i, p) => ({
  item: t,
  place: "",
  tag: "",
  tr: { x: 0, y: 0, w: 1, h: 1 },
  sh: { x: -999, y: -999, w: 1, h: 1 },
  ix: -999,
  iy: -999,
  ic: i,
  fl: 0,
  sf: 0,
  ...p,
});
pranks.push(
  T0("Gam Lendir Hijau", "🟢", { wx: 450, wy: 172, txt: "EIII APA MELEKIT NI?! 🤢📗", em: "🤢" }),
  T0("Bantal Kentut", "💨", { wx: 351, wy: 172, txt: "SIAPA PUNYA KERJA NI?! 💨😳", em: "😳" }),
  T0("Cat Pink & Stiker", "🎨", { wx: 195, wy: 195, txt: "KERETA AKUUU!! 🚗💖😱", em: "😱" }),
  T0("Kunci Palang Garaj", "🗝️", { wx: 195, wy: 195, txt: "TAYAR AKU DIKUNCI?! 🔒🚗😤", em: "😤" }),
  T0("Pemutar Skru", "🪛", { wx: 612, wy: 140, txt: "EH BELUM WAKTU BALIK LAGI!! 🔔🏃‍♂️💨", em: "😵" }),
);

const gdN = () => NP.find((n) => n.t == "p");
const zr = () => {
  pl.inv = pl.inv.filter((t) => !(typeof t == "string" && t[0] == "z"));
  pl.sel = 0;
};
function zp(n, ic) {
  if (pl.inv.length + pl.gd.length >= 5) {
    toast("Inventori penuh! (5 slot)");
    return false;
  }
  pl.inv.push("z" + n + "|" + ic);
  tone(600, 0.12, "triangle", 0.2, 900);
  toast("Dapat: " + n + " " + ic);
}
function flood() {
  const r = pranks[14];
  for (let k = 0; k < 6; k++)
    setTimeout(() => {
      tone(1300 + (k % 2) * 300, 0.3, "square", 0.2, 1100);
    }, k * 380);
  for (let i = 0; i < 18; i++) {
    const tx = r.wx + (Math.random() - 0.5) * 110,
      ty = r.wy + (Math.random() - 0.5) * 90;
    NP.push({
      t: "m",
      f: 0,
      x: 620 + Math.random() * 60,
      y: 64 + Math.random() * 10,
      a: 1.57,
      pth: [],
      wait: i * 0.12,
      ri: 0,
      r: [[tx, ty]],
      e: ["🎒", "😆", "🏃", "📢"][i % 4],
      o: Math.random() * 9,
      h: "#2b1d12",
    });
  }
}
LV.push(
  {
    no: "Babak 2.25-A",
    n: "Buku Kedatangan Berlendir",
    p: 10,
    ic: "📗",
    fc: "😠",
    story:
      'Bilik darjah padat dan sibuk! Cikgu Salmah sentiasa menandatangani Buku Rekod Kedatangan dengan penuh gaya. Hari ini buku itu akan jadi "agak melekit". Murid-murid yang ramai boleh jadi pelindung pandangan awak — sorok di barisan belakang!',
    obj: "Ambil Gam Lendir Hijau di Almari Buku (belakang kelas) → sapu pada Buku Rekod Kedatangan di Meja Guru → LARI keluar pintu kelas!",
    gn: "PINTU KELAS",
    fn: "Kelas",
    ln: "Bilik Darjah 5 Cemerlang",
    px: 840,
    py: 330,
    pa: Math.PI,
    tx: 300,
    ty: 175,
    g: { x: 884, y: 300, w: 80, h: 60 },
    wp: [
      [800, 330],
      [800, 175],
      [600, 175],
      [256, 175],
      [256, 300],
      [386, 430],
      [646, 365],
      [800, 430],
    ],
    pk: [
      [800, 500],
      [256, 515],
    ],
    s: [
      {
        l: "Ambil Gam Lendir Hijau",
        at: zf(0, "Almari Buku Belakang"),
        ic: "🟢",
        f: () => zp("Gam Lendir Hijau", "🟢"),
      },
      {
        l: "Sapu gam pada Buku Kedatangan",
        at: zf(0, "Buku Rekod Kedatangan"),
        ic: "📗",
        f: () => {
          zr();
          place(10);
          toast("Gam disapu! Cikgu menuju ke meja — LARI keluar pintu kelas! 🏃");
        },
      },
    ],
  },
  {
    no: "Babak 2.25-B",
    n: "Kerusi Angin",
    p: 11,
    ic: "💨",
    fc: "😏",
    story:
      'Cikgu Salmah baru mengajar tajuk "Adab & Disiplin" dan suka duduk dengan penuh gaya di kerusinya. Jom bagi satu bantal yang "bersuara" supaya satu kelas ketawa terbahak-bahak! Jangan kantoi dengan murid-murid yang memerhati!',
    obj: "Ambil Bantal Kentut dalam Beg Kawan (meja belakang) → letak di bawah alas Kerusi Guru → LARI sebelum Cikgu duduk!",
    gn: "PINTU KELAS",
    fn: "Kelas",
    ln: "Bilik Darjah 5 Cemerlang",
    px: 840,
    py: 330,
    pa: Math.PI,
    tx: 300,
    ty: 175,
    g: { x: 884, y: 300, w: 80, h: 60 },
    wp: [
      [800, 330],
      [800, 175],
      [600, 175],
      [256, 175],
      [256, 300],
      [386, 430],
      [646, 365],
      [800, 430],
    ],
    pk: [
      [800, 500],
      [256, 515],
    ],
    s: [
      { l: "Ambil Bantal Kentut dalam Beg", at: zf(0, "Beg Kawan"), ic: "💨", f: () => zp("Bantal Kentut", "💨") },
      {
        l: "Letak bantal di bawah Kerusi Guru",
        at: zf(0, "Kerusi Guru"),
        ic: "🪑",
        f: () => {
          zr();
          place(11);
          toast("Bantal dipasang! Cikgu menuju ke kerusi — LARI keluar kelas! 🏃");
        },
      },
    ],
  },
  {
    no: "Babak 2.5-A",
    n: "Kereta Cikgu Berkilat",
    p: 12,
    ic: "🚗",
    fc: "😤",
    story:
      'Cikgu Salmah sayang kereta merahnya macam anak sendiri — setiap pagi dia lap sampai berkilat! Hari ini kereta itu akan dapat "makeover" ceria. Awas Pak Guard yang meronda dengan lampu picit dan wisel!',
    obj: "Ambil Cat Pink & Stiker Kartun di Kedai Runcit → conteng & tampal pada Kereta Kesayangan Cikgu di Garaj → LARI ke Perhentian Bas!",
    gn: "PERHENTIAN BAS",
    fn: "Luar",
    ln: "Luar Pagar Sekolah",
    px: 500,
    py: 625,
    pa: -Math.PI / 2,
    tx: 560,
    ty: 300,
    g: { x: 780, y: 540, w: 170, h: 34 },
    wp: [
      [420, 300],
      [230, 215],
      [330, 215],
      [480, 300],
      [600, 400],
      [760, 330],
      [820, 225],
      [620, 230],
    ],
    pk: [
      [300, 620],
      [700, 620],
    ],
    s: [
      {
        l: "Ambil Cat Pink & Stiker (Kedai)",
        at: zf(1, "Rak Cat & Stiker"),
        ic: "🎨",
        f: () => zp("Cat Pink & Stiker", "🎨"),
      },
      {
        l: "Conteng & tampal kereta Cikgu",
        at: zf(1, "Kereta Kesayangan Cikgu Salmah"),
        ic: "🚗",
        f: () => {
          zr();
          zf(1, "Kereta Kesayangan Cikgu Salmah").c = "#ff4fa3";
          place(12);
          toast("Kereta jadi PINK kartun! 🚗💖 LARI ke Perhentian Bas!");
        },
      },
    ],
  },
  {
    no: "Babak 2.5-B",
    n: "Kopi Pak Guard Tertukar",
    p: 13,
    ic: "☕",
    fc: "🤬",
    story:
      "Pak Guard tak pernah berenggang dengan termos kopinya. Kalau dia terpaksa tinggalkan pos sekejap, Kunci Palang Garaj boleh dicuri dan tayar kereta Cikgu Salmah boleh dikunci! Sabar... tunggu masa dia meronda.",
    obj: "Ambil Serbuk Julap di Gerai Makcik → masukkan dalam Termos Kopi (Pondok) masa Pak Guard meronda → curi Kunci Palang bila dia ke tandas → kunci tayar kereta Cikgu → LARI!",
    gn: "PERHENTIAN BAS",
    fn: "Luar",
    ln: "Luar Pagar Sekolah",
    px: 500,
    py: 625,
    pa: -Math.PI / 2,
    tx: 560,
    ty: 300,
    g: { x: 780, y: 540, w: 170, h: 34 },
    wp: [
      [420, 300],
      [230, 215],
      [330, 215],
      [480, 300],
      [600, 400],
      [760, 330],
      [820, 225],
      [620, 230],
    ],
    pk: [
      [300, 620],
      [700, 620],
    ],
    s: [
      {
        l: "Ambil Serbuk Julap (Gerai Makcik)",
        at: zf(1, "Rak Perisa & Serbuk"),
        ic: "🧂",
        f: () => zp("Serbuk Julap", "🧂"),
      },
      {
        l: "Masuk Julap dalam Termos Kopi",
        w: "Pak Guard dekat — tunggu dia meronda",
        ng: "👀 Pak Guard masih dekat pondok! Tunggu dia pergi meronda...",
        at: zf(1, "Termos Kopi"),
        r: 36,
        ic: "☕",
        ok: () => {
          const g = gdN();
          return !g || D(g.x - 480, g.y - 150) > 110;
        },
        f: () => {
          zr();
          Z.sk = 1;
          toast("Julap masuk Termos! ☕😈 Sorok & tunggu Pak Guard minum...");
        },
      },
      {
        l: "Curi Kunci Palang (guard ke tandas)",
        w: "Tunggu Pak Guard lari ke tandas",
        ng: "Tunggu Pak Guard minum kopi & lari ke tandas dulu! 🚽",
        at: zf(1, "Papan Kunci"),
        r: 36,
        ic: "🗝️",
        ok: () => Z.wc,
        f: () => {
          const r = zp("Kunci Palang Garaj", "🗝️");
          if (r !== false) {
            Z.kk = 1;
            Z.sk = 0;
          }
          return r;
        },
      },
      {
        l: "Kunci tayar Kereta Cikgu",
        at: zf(1, "Kereta Kesayangan Cikgu Salmah"),
        ic: "🔒",
        f: () => {
          zr();
          place(13);
          toast("Tayar dikunci! 🔒 Cikgu menuju ke kereta — LARI ke Perhentian Bas!");
        },
      },
    ],
  },
  {
    no: "Babak 2.5-C",
    n: "Loceng Balik Awal",
    p: 14,
    ic: "🔔",
    fc: "😡",
    story:
      "Loceng balik sekolah ialah musuh nombor satu Cikgu Salmah bila dia nak cepat keluar... tetapi hari ini awak yang tentukan waktunya! Satu sekolah akan menyerbu keluar. Hati-hati, Pak Guard menjaga pondok.",
    obj: "Ambil Pemutar Skru di Garaj → buka & ubah suai Kotak Suis Loceng di dinding luar Pondok Guard → loceng berbunyi awal → LARI ke Perhentian Bas!",
    gn: "PERHENTIAN BAS",
    fn: "Luar",
    ln: "Luar Pagar Sekolah",
    px: 500,
    py: 625,
    pa: -Math.PI / 2,
    tx: 560,
    ty: 300,
    g: { x: 780, y: 540, w: 170, h: 34 },
    wp: [
      [420, 300],
      [230, 215],
      [330, 215],
      [480, 300],
      [600, 400],
      [760, 330],
      [820, 225],
      [620, 230],
    ],
    pk: [
      [300, 620],
      [700, 620],
    ],
    s: [
      { l: "Ambil Pemutar Skru (Garaj)", at: zf(1, "Peti Alatan Garaj"), ic: "🪛", f: () => zp("Pemutar Skru", "🪛") },
      {
        l: "Ubah suai Kotak Suis Loceng",
        at: zf(1, "Kotak Suis Loceng"),
        ic: "🔔",
        f: () => {
          zr();
          place(14);
          flood();
          toast("Loceng berbunyi AWAL! 🔔 Pelajar menyerbu keluar — LARI ke Perhentian Bas!");
        },
      },
    ],
  },
);
function getX() {
  const v = LV[lv],
    s = v.s[Z.n];
  if (!s || esc || pranks[v.p].set || !nearR(s.at, s.r || 28)) return null;
  if (s.ok && !s.ok()) return { l: s.w, f: () => toast(s.ng) };
  return {
    l: s.l,
    f: () => {
      if (s.f() !== false) Z.n++;
    },
  };
}
function mkZ() {
  if (lv >= 15) return LV[lv].np();
  const M = (x, y, e) => ({
    t: "m",
    f: 0,
    x,
    y,
    a: -1.57,
    pth: [],
    wait: Math.random() * 2,
    ri: 0,
    r: 0,
    e,
    o: Math.random() * 9,
    h: ["#2b1d12", "#5d4037", "#212121", "#6d4c41"][(Math.random() * 4) | 0],
  });
  if (lv < 12) {
    const E = ["📖", "✏️", "😴", "📝", "🤔", "", "✏️"],
      sk = ["0,2", "2,0", "3,3", "1,4", "4,4"],
      o = [];
    CY.forEach((y, r) =>
      CX.forEach((x, c) => {
        if (!sk.includes(c + "," + r)) o.push(M(x + 26, y + 44, E[(c * 3 + r * 5) % 7]));
      }),
    );
    return o;
  }
  return [
    {
      t: "p",
      f: 0,
      x: 470,
      y: 160,
      a: 1.57,
      pth: [],
      wait: 1,
      ri: 0,
      r: 0,
      c: "#1565c0",
      nm: "Pak Guard",
      o: 3,
      al: 0,
      cd: 0,
      w: true,
      h: "#9e9e9e",
      gs: "jaga",
      tm: 4,
    },
    M(815, 115, "🧕"),
  ];
}
function cov(x1, y1, x2, y2) {
  const dx = x2 - x1,
    dy = y2 - y1,
    L = dx * dx + dy * dy;
  if (L < 1) return false;
  return NP.some((n) => {
    if (n.t != "m") return false;
    const u = ((n.x - x1) * dx + (n.y - y1) * dy) / L;
    if (u < 0.12 || u > 0.88) return false;
    return D(n.x - (x1 + dx * u), n.y - (y1 + dy * u)) < 12;
  });
}
function mvN(n, dt, sp) {
  if (!n.pth.length) return;
  const q = n.pth[0],
    dx = q.x - n.x,
    dy = q.y - n.y,
    dd = D(dx, dy);
  if (dd < 3) n.pth.shift();
  else {
    const m = Math.min(dd, sp * dt);
    n.x += (dx / dd) * m;
    n.y += (dy / dd) * m;
    n.a += ad(Math.atan2(dy, dx), n.a) * Math.min(1, dt * 7);
  }
}
function updZ(dt) {
  const g = gdN();
  if (!g || g.al > 0) return;
  setF(0);
  const P = pl;
  g.tm -= dt;
  if (g.pth.length) mvN(g, dt, g.gs == "wc" ? 125 : g.gs == "back" ? 70 : 55);
  else if (g.gs == "jaga") {
    g.a += ad(1.57, g.a) * Math.min(1, dt * 3);
    if (g.tm <= 0) {
      if (Z.sk && !Z.kk) {
        g.gs = "wc";
        g.pth = path(g.x, g.y, 858, 292);
        Z.wc = 1;
        toast("☕ Pak Guard minum kopi... PERUT SAKIT! Dia lari ke tandas! 🚽💨");
        nz(0.6, 0.3, 600);
        tone(150, 0.6, "sawtooth", 0.2, 60);
      } else {
        g.gs = "ronda";
        g.ri = 0;
        g.pth = path(g.x, g.y, GR[0][0], GR[0][1]);
      }
    }
  } else if (g.gs == "ronda") {
    g.ri++;
    if (g.ri >= GR.length) {
      g.gs = "back";
      g.pth = path(g.x, g.y, 480, 160);
    } else g.pth = path(g.x, g.y, GR[g.ri][0], GR[g.ri][1]);
  } else if (g.gs == "wc") {
    g.gs = "wcw";
    g.tm = Z.wt;
  } else if (g.gs == "wcw") {
    if (g.tm <= 0) {
      g.gs = "back";
      Z.wc = 0;
      g.pth = path(g.x, g.y, 480, 160);
      toast("Pak Guard keluar dari tandas... 😤");
    }
  } else if (g.gs == "back") {
    g.gs = "jaga";
    g.tm = 4 + Math.random() * 3;
  }
  if (!Z.wc && g.cd <= 0 && !P.hid) {
    const dd = D(P.x - g.x, P.y - g.y),
      car = zf(1, "Kereta Kesayangan Cikgu Salmah"),
      nc = D(P.x - (car.x + car.w / 2), P.y - (car.y + car.h / 2)) < 150,
      seen =
        !(P.iv > 0) &&
        dd < 200 &&
        (Math.abs(ad(Math.atan2(P.y - g.y, P.x - g.x), g.a)) < 0.6 || dd < 40) &&
        los(g.x, g.y, P.x, P.y);
    if ((seen && nc) || (P.noise > 0 && dd < 110 && los(g.x, g.y, P.x, P.y))) {
      g.al = 2.2;
      g.cd = 10;
      g.pth = [];
      g.a = Math.atan2(P.y - g.y, P.x - g.x);
      shk = Math.max(shk, 8);
      whistle();
      toast("🔦 Pak Guard: Hoi! Siapa tu?! 🔔 Cikgu Salmah dipanggil!");
      callT(P.x, P.y, 0, 1);
    }
  }
}
function drawZN() {
  const v = LV[lv],
    p = pranks[v.p],
    g = GATE,
    pu = esc ? 0.5 + 0.5 * Math.sin(fx * 8) : 0;
  rr(g.x, g.y, g.w, g.h, esc ? `rgba(255,235,59,${0.4 + 0.4 * pu})` : "rgba(255,255,255,.22)");
  txt(v.gn, g.x + g.w / 2, g.y - 6, 12, esc ? "#ffeb3b" : "#fff");
  if (lv >= 15 && p.set && !p.done) {
    X.font = "24px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    X.fillText(p.re || ["👻", "💦", "🧂", "🎈", "🐭"][lv - 15] || "✨", p.wx, p.wy - 8);
  }
  if (lv == 10 && p.set) rr(441, 133, 32, 20, "rgba(80,220,60,.85)");
  if (lv == 11 && p.set) {
    X.fillStyle = "#ffab91";
    X.beginPath();
    X.ellipse(351, 142, 12, 9, 0, 0, 7);
    X.fill();
    txt("💨", 351, 146, 12);
  }
  if (lv >= 12 && lv < 15) {
    const c = zf(1, "Kereta Kesayangan Cikgu Salmah");
    X.font = "16px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    if (pranks[12].set) {
      ["⭐", "🌈", "💖", "🐱"].forEach((e, i) => X.fillText(e, c.x + 16 + i * 29, c.y + (i % 2 ? 24 : 46)));
    }
    if (pranks[13].set) X.fillText("🔒", c.x + 14, c.y + c.h - 6);
    const gd = gdN();
    if (gd && !Z.wc) {
      const rg = gd.al > 0 ? 200 : 170,
        fv = 0.5;
      X.beginPath();
      X.moveTo(gd.x, gd.y);
      for (let k = 0; k <= 12; k++) {
        const a = gd.a - fv / 2 + (k * fv) / 12,
          d = ray(gd.x, gd.y, a, rg);
        X.lineTo(gd.x + Math.cos(a) * d, gd.y + Math.sin(a) * d);
      }
      X.closePath();
      X.fillStyle = gd.al > 0 ? "rgba(255,255,120,.4)" : "rgba(255,255,200,.2)";
      X.fill();
    }
    if (Z.wc) txt("🚽💨", 860, 278, 16);
  }
  const s = v.s[Z.n];
  if (s && !esc && !p.set && !(lv >= 72 && pl.fl)) {
    const cx = s.at.x + s.at.w / 2,
      cy = s.at.y - 6 - Math.abs(Math.sin(fx * 4)) * 5;
    X.font = "22px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    X.fillText(s.ic, cx, cy);
  }
}
const rfz = (i) => {
  if (i >= 51) {
    b9Sfx(i);
    return;
  }
  if (i >= 46) {
    b8Sfx(i);
    return;
  }
  if (i >= 41) {
    b7Sfx(i);
    return;
  }
  if (i >= 38) {
    xmSfx(i);
    return;
  }
  if (i >= 30 && i < 35) rfe(i);
  else if (i >= 25) rfd(i);
  else if (i >= 20) rfc(i);
  if (i >= 15) {
    for (let k = 0; k < 5; k++) setTimeout(() => tone(900 + k * 180, 0.12, "square", 0.16, 500), k * 90);
    return;
  }
  if (i == 10) {
    for (let k = 0; k < 6; k++) setTimeout(() => tone(300 - k * 20, 0.15, "sawtooth", 0.15, 150), k * 110);
  } else if (i == 11) {
    tone(90, 0.9, "sawtooth", 0.35, 40);
    nz(0.9, 0.4, 400);
    setTimeout(() => tone(80, 0.5, "square", 0.2, 45), 350);
    for (let k = 0; k < 8; k++) setTimeout(() => tone(500 + Math.random() * 400, 0.1, "triangle", 0.12), 600 + k * 130);
  } else if (i == 12) {
    tone(1200, 0.4, "triangle", 0.2, 300);
    tone(900, 0.3, "sine", 0.2, 1500);
  } else if (i == 13) {
    tone(200, 0.3, "square", 0.2, 100);
    setTimeout(() => tone(120, 0.4, "square", 0.2, 60), 200);
  } else if (i == 14) {
    for (let k = 0; k < 6; k++) setTimeout(() => tone(1300 + (k % 2) * 300, 0.2, "square", 0.15, 1200), k * 180);
    nz(1.5, 0.25, 1800);
  }
};
function fpCls() {
  const o = (cam == 2 && (st == "play" || st == "pause")) || (st == "vhs" && V.cam) ? 1 : 0;
  if (o != fcl) {
    fcl = o;
    document.body.classList.toggle("fp", !!o);
  }
}
C.addEventListener("pointerdown", (e) => {
  if (e.button == 0 || e.pointerType == "touch") {
    drg = true;
    lpx = e.clientX;
  }
});
addEventListener("pointerup", () => {
  drg = false;
});
addEventListener("pointercancel", () => {
  drg = false;
});
addEventListener("pointermove", (e) => {
  if (cam != 2 || st != "play") return;
  if (document.pointerLockElement == C) mdx += (e.movementX || 0) * 0.0032;
  else if (drg) {
    mdx += (e.clientX - lpx) * 0.0045;
    lpx = e.clientX;
  }
});
C.addEventListener("dblclick", () => {
  if (cam == 2 && st == "play" && C.requestPointerLock)
    try {
      C.requestPointerLock();
    } catch (e) {}
});
