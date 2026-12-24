/* ===== v22.2: CACHE LAPISAN STATIK RUMAH (kurangkan frame drop; Babak Khas sahaja) =====
   Lantai, perabot, tangga & papan nama bilik dilukis sekali ke kanvas luar skrin; setiap frame hanya ditampal. */
(() => {
  const S = 1.8,
    CW = Math.ceil(W * S),
    CH = Math.ceil(H * S);
  let fl = null,
    wl = null,
    sg = null,
    lg = null;
  function paintFloor() {
    rr(-20, -20, W + 40, H + 40, pl.fl ? "#39424f" : "#4e9a4a");
    if (!pl.fl) {
      X.fillStyle = "#3f8a3d";
      tufts.forEach((t) => X.fillRect(t[0], t[1], 3, 6));
    }
    if (!pl.fl && lv < 10)
      [
        [60, 140],
        [60, 520],
        [950, 200],
        [950, 560],
        [80, 660],
      ].forEach(([x, y]) => {
        X.fillStyle = "rgba(0,0,0,.25)";
        X.beginPath();
        X.arc(x + 8, y + 8, 34, 0, 7);
        X.fill();
        X.fillStyle = "#2f7d32";
        X.beginPath();
        X.arc(x, y, 34, 0, 7);
        X.fill();
        X.fillStyle = "#43a047";
        X.beginPath();
        X.arc(x - 8, y - 8, 20, 0, 7);
        X.fill();
      });
    if (!pl.fl && lv < 10) {
      rr(400, 600, 60, 100, "#cfc4b0");
      txt(SS() ? "LAMAN SEKOLAH" : "LAMAN LUAR", 600, 640, 14, "#ffffffaa");
      drawGate();
    }
    if (lv < 10) rr(130, 70, 760, 540, "rgba(0,0,0,.28)");
    rooms.forEach((r) => {
      rr(r[0], r[1], r[2], r[3], r[4]);
      X.fillStyle = "rgba(0,0,0,.07)";
      for (let y = r[1]; y < r[1] + r[3]; y += 20) X.fillRect(r[0], y, r[2], 1);
      const G = X.createLinearGradient(r[0], r[1], r[0] + r[2], r[1] + r[3]);
      G.addColorStop(0, "rgba(255,255,255,.2)");
      G.addColorStop(0.5, "rgba(255,255,255,0)");
      G.addColorStop(1, "rgba(60,0,90,.16)");
      X.fillStyle = G;
      X.fillRect(r[0], r[1], r[2], r[3]);
      X.strokeStyle = "rgba(255,255,255,.35)";
      X.lineWidth = 3;
      X.strokeRect(r[0] + 4, r[1] + 4, r[2] - 8, r[3] - 8);
    });
    F.forEach((f) => {
      rr(f.x + 4, f.y + 4, f.w, f.h, "rgba(0,0,0,.3)");
      rr(f.x, f.y, f.w, f.h, f.c);
      rr(f.x, f.y, f.w, 3, "rgba(255,255,255,.35)");
      rr(f.x, f.y + f.h - 3, f.w, 3, "rgba(0,0,0,.2)");
      if (f.w > 45 && f.n != "Tab Mandi") txt(f.n, f.x + f.w / 2, f.y + f.h / 2 + 4, 10, "#fffd");
    });
    FLN[BKI].F.forEach((o) => {
      if (!RH_WALK.test(o.n)) return;
      X.save();
      X.fillStyle = "rgba(238,228,206,.92)";
      X.fillRect(o.x, o.y, o.w, o.h);
      X.strokeStyle = "rgba(109,76,65,.9)";
      X.lineWidth = 1.5;
      X.setLineDash([5, 4]);
      X.strokeRect(o.x + 1, o.y + 1, o.w - 2, o.h - 2);
      X.setLineDash([]);
      X.lineWidth = 1;
      const vt = o.h >= o.w;
      for (let t = 8; t < (vt ? o.h : o.w); t += 8) {
        X.beginPath();
        if (vt) {
          X.moveTo(o.x + 3, o.y + t);
          X.lineTo(o.x + o.w - 3, o.y + t);
        } else {
          X.moveTo(o.x + t, o.y + 3);
          X.lineTo(o.x + t, o.y + o.h - 3);
        }
        X.stroke();
      }
      X.font = "16px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#5d4037";
      X.fillText("👣", o.x + o.w / 2, o.y + o.h / 2 + 6);
      X.restore();
    });
    rooms.forEach((r) => {
      const p = lv >= 10 || SS() ? [r[0] + r[2] / 2, r[1] + (r[3] < 100 ? r[3] / 2 + 10 : r[3] - 14)] : LB[r[5]];
      if (p && !(lv == 35 && String(LV[35].no).startsWith("Level Tambahan"))) sign(r[5], p[0], p[1]);
    });
  }
  const mk = () => {
    const c = document.createElement("canvas");
    c.width = CW;
    c.height = CH;
    return c;
  };
  function same() {
    const A = FLN[BKI].F;
    if (!fl || !sg || lg !== LANG || sg.length != A.length * 5) return false;
    for (let i = 0, k = 0; i < A.length; i++, k += 5) {
      const o = A[i];
      if (sg[k] !== o.x || sg[k + 1] !== o.y || sg[k + 2] !== o.w || sg[k + 3] !== o.h || sg[k + 4] !== o.c)
        return false;
    }
    return true;
  }
  function build() {
    fl = fl || mk();
    wl = wl || mk();
    const c = fl.getContext("2d"),
      w = wl.getContext("2d"),
      A = FLN[BKI].F;
    sg = [];
    A.forEach((o) => sg.push(o.x, o.y, o.w, o.h, o.c));
    lg = LANG;
    X.save();
    for (let y = 0; y < H; y += 350)
      for (let x = 0; x < W; x += 500) {
        X.setTransform(S, 0, 0, S, -S * x, -S * y);
        X.globalAlpha = 1;
        X.shadowColor = "transparent";
        X.shadowBlur = 0;
        paintFloor();
        X.setTransform(1, 0, 0, 1, 0, 0);
        c.drawImage(C, 0, 0, W, H, Math.round(S * x), Math.round(S * y), W, H);
      }
    X.restore();
    w.setTransform(1, 0, 0, 1, 0, 0);
    w.clearRect(0, 0, CW, CH);
    w.setTransform(S, 0, 0, S, 0, 0);
    const ws = FLN[BKI].walls;
    w.fillStyle = "rgba(0,0,0,.35)";
    ws.forEach((a) => w.fillRect(a.x + 3, a.y + 3, a.w, a.h));
    w.fillStyle = "#f4efe6";
    ws.forEach((a) => w.fillRect(a.x, a.y, a.w, a.h));
  }
  window.RHc = {
    on() {
      if (lv < 72 || F !== FLN[BKI].F) return false;
      if (!same()) build();
      return true;
    },
    blit() {
      X.drawImage(fl, 0, 0, CW, CH, 0, 0, W, H);
    },
    blitW() {
      X.drawImage(wl, 0, 0, CW, CH, 0, 0, W, H);
    },
    valid: same,
    build,
  };
  setInterval(() => {
    try {
      if (lv >= 72 && F === FLN[BKI].F && !same()) build();
    } catch (e) {}
  }, 150);
})();

/* ===== v23.4: CACHE LANTAI + PERABOT UNTUK SEMUA LEVEL BIASA (jimat CPU/GPU, terutama Chromebook & telefon) =====
   Lantai/bilik/pokok (lapisan A) dan perabot (lapisan B) dilukis sekali ke kanvas luar skrin, kemudian ditampal setiap frame.
   Pagar (animasi bila Cikgu mengejar) dilukis semula setiap frame. Cache dibina semula bila susun atur/warna/bahasa berubah;
   jika terlalu kerap berubah (animasi), cache dimatikan sendiri untuk level itu. */
(() => {
  const S = 1,
    CW = Math.ceil(W * S),
    CH = Math.ceil(H * S);
  let A = null,
    B = null,
    sg = null,
    good = false,
    bad = 0,
    lastLv = -1,
    cnt = 0,
    fr = 0;
  const mk = () => {
    const c = document.createElement("canvas");
    c.width = CW;
    c.height = CH;
    return c;
  };
  function paintA() {
    rr(-20, -20, W + 40, H + 40, pl.fl ? "#39424f" : "#4e9a4a");
    if (!pl.fl) {
      X.fillStyle = "#3f8a3d";
      tufts.forEach((t) => X.fillRect(t[0], t[1], 3, 6));
    }
    if (!pl.fl && lv < 10)
      [
        [60, 140],
        [60, 520],
        [950, 200],
        [950, 560],
        [80, 660],
      ].forEach(([x, y]) => {
        X.fillStyle = "rgba(0,0,0,.25)";
        X.beginPath();
        X.arc(x + 8, y + 8, 34, 0, 7);
        X.fill();
        X.fillStyle = "#2f7d32";
        X.beginPath();
        X.arc(x, y, 34, 0, 7);
        X.fill();
        X.fillStyle = "#43a047";
        X.beginPath();
        X.arc(x - 8, y - 8, 20, 0, 7);
        X.fill();
      });
    if (!pl.fl && lv < 10) {
      rr(400, 600, 60, 100, "#cfc4b0");
      txt(SS() ? "LAMAN SEKOLAH" : "LAMAN LUAR", 600, 640, 14, "#ffffffaa");
    }
    if (lv < 10) rr(130, 70, 760, 540, "rgba(0,0,0,.28)");
    rooms.forEach((r) => {
      rr(r[0], r[1], r[2], r[3], r[4]);
      X.fillStyle = "rgba(0,0,0,.07)";
      for (let y = r[1]; y < r[1] + r[3]; y += 20) X.fillRect(r[0], y, r[2], 1);
      const G = X.createLinearGradient(r[0], r[1], r[0] + r[2], r[1] + r[3]);
      G.addColorStop(0, "rgba(255,255,255,.2)");
      G.addColorStop(0.5, "rgba(255,255,255,0)");
      G.addColorStop(1, "rgba(60,0,90,.16)");
      X.fillStyle = G;
      X.fillRect(r[0], r[1], r[2], r[3]);
      X.strokeStyle = "rgba(255,255,255,.35)";
      X.lineWidth = 3;
      X.strokeRect(r[0] + 4, r[1] + 4, r[2] - 8, r[3] - 8);
    });
  }
  function paintB() {
    F.forEach((f) => {
      rr(f.x + 4, f.y + 4, f.w, f.h, "rgba(0,0,0,.3)");
      rr(f.x, f.y, f.w, f.h, f.c);
      rr(f.x, f.y, f.w, 3, "rgba(255,255,255,.35)");
      rr(f.x, f.y + f.h - 3, f.w, 3, "rgba(0,0,0,.2)");
      if (f.w > 45 && f.n != "Tab Mandi") txt(f.n, f.x + f.w / 2, f.y + f.h / 2 + 4, 10, "#fffd");
    });
  }
  function sig() {
    const o = [lv, pl.fl | 0, LANG, SS() ? 1 : 0, tufts.length, tufts.length ? tufts[0][0] + "," + tufts[0][1] : "", F, rooms.length];
    for (let i = 0; i < F.length; i++) {
      const f = F[i];
      o.push(f.x, f.y, f.w, f.h, f.c, f.n);
    }
    for (let i = 0; i < rooms.length; i++) {
      const r = rooms[i];
      o.push(r[0], r[1], r[2], r[3], r[4], r[5]);
    }
    return o;
  }
  function same(n) {
    if (!sg || sg.length != n.length) return false;
    for (let i = 0; i < n.length; i++) if (sg[i] !== n[i]) return false;
    return true;
  }
  function tile(dst, paint) {
    const c = dst.getContext("2d");
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, CW, CH);
    for (let y = 0; y < H; y += 350)
      for (let x = 0; x < W; x += 500) {
        X.save();
        X.setTransform(1, 0, 0, 1, 0, 0);
        X.clearRect(0, 0, W, H);
        X.setTransform(S, 0, 0, S, -S * x, -S * y);
        X.globalAlpha = 1;
        X.shadowColor = "transparent";
        X.shadowBlur = 0;
        paint();
        if (RSP) {
          X.restore();
          RSP = 0;
        }
        X.setTransform(1, 0, 0, 1, 0, 0);
        c.drawImage(C, 0, 0, Math.round(500 * S), Math.round(350 * S), Math.round(S * x), Math.round(S * y), Math.round(500 * S), Math.round(350 * S));
        X.restore();
      }
  }
  /* lapisan lutsinar: X ialah kanvas tanpa alfa, jadi lukis atas hitam & putih lalu kira alfa */
  function tileAlpha(dst, paint) {
    const c = dst.getContext("2d");
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, CW, CH);
    const tw = Math.round(500 * S),
      th = Math.round(350 * S);
    for (let y = 0; y < H; y += 350)
      for (let x = 0; x < W; x += 500) {
        const pass = (bg) => {
          X.save();
          X.setTransform(1, 0, 0, 1, 0, 0);
          X.fillStyle = bg;
          X.fillRect(0, 0, W, H);
          X.setTransform(S, 0, 0, S, -S * x, -S * y);
          X.globalAlpha = 1;
          X.shadowColor = "transparent";
          X.shadowBlur = 0;
          paint();
          if (RSP) {
            X.restore();
            RSP = 0;
          }
          X.setTransform(1, 0, 0, 1, 0, 0);
          const d = X.getImageData(0, 0, tw, th);
          X.restore();
          return d;
        };
        const k = pass("#000"),
          w = pass("#fff"),
          o = k.data,
          q = w.data;
        for (let i = 0; i < o.length; i += 4) {
          const al = 255 - (q[i] - o[i] + q[i + 1] - o[i + 1] + q[i + 2] - o[i + 2]) / 3;
          if (al <= 0.5) {
            o[i] = o[i + 1] = o[i + 2] = o[i + 3] = 0;
          } else {
            const f = 255 / al;
            o[i] = Math.min(255, o[i] * f);
            o[i + 1] = Math.min(255, o[i + 1] * f);
            o[i + 2] = Math.min(255, o[i + 2] * f);
            o[i + 3] = Math.min(255, al);
          }
        }
        c.putImageData(k, Math.round(S * x), Math.round(S * y));
      }
  }
  function build(n) {
    A = A || mk();
    B = B || mk();
    tile(A, paintA);
    tileAlpha(B, paintB);
    sg = n;
  }
  let ready = false;
  window.FLg = {
    /* dipanggil di awal drawTop (sebelum X.save/camB) supaya keadaan kanvas bersih */
    prep() {
      ready = false;
      if (RSP) {
        X.restore();
        RSP = 0;
      }
      if (lv >= 72 && F === FLN[BKI].F) return;
      if (lv !== lastLv) {
        lastLv = lv;
        bad = 0;
        cnt = 0;
        fr = 0;
      }
      if (bad) return;
      if (++fr > 120) {
        fr = 0;
        cnt = 0;
      }
      const n = sig();
      if (!same(n)) {
        if (++cnt > 12) {
          bad = 1;
          return;
        }
        if (RSP) {
          X.restore();
          RSP = 0;
        }
        build(n);
        X.clearRect(0, 0, W, H);
      }
      ready = true;
    },
    on() {
      good = ready && Math.abs(czz - 1) < 0.02;
      return good;
    },
    ok() {
      return good;
    },
    blitA() {
      X.drawImage(A, 0, 0, CW, CH, 0, 0, W, H);
      if (!pl.fl && lv < 10) drawGate();
    },
    blitB() {
      X.drawImage(B, 0, 0, CW, CH, 0, 0, W, H);
    },
  };
})();
