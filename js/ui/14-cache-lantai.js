/* ===== v22.2: CACHE LAPISAN STATIK RUMAH (kurangkan frame drop; Babak Khas sahaja) =====
   Lantai, perabot, tangga & papan nama bilik dilukis sekali ke kanvas luar skrin; setiap frame hanya ditampal. */
(() => {
  /* v24.0: peranti lemah (Chromebook / resolusi auto turun) guna cache 1:1 supaya tampalan tak perlu dikecilkan (jauh lebih ringan);
     peranti biasa kekal 1.8x (lebih licin). Dinding hanya ditampal di kawasan yang ada dinding. */
  const lemahK = () => {
    try {
      return localStorage.getItem("pcg_cb") == "1" || /CrOS/.test(navigator.userAgent) || (window.RES_K && window.RES_K < 1);
    } catch (e) {
      return false;
    }
  };
  let S = lemahK() ? 1 : 1.8,
    CW = Math.ceil(W * S),
    CH = Math.ceil(H * S),
    wr = [];
  let fl = null,
    wl = null,
    sg = null,
    lg = null;
  const setS = () => {
    const n = lemahK() ? 1 : 1.8;
    if (n === S) return false;
    S = n;
    CW = Math.ceil(W * S);
    CH = Math.ceil(H * S);
    fl = wl = sg = null;
    return true;
  };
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
    setS();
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
        c.drawImage(C, 0, 0, C.width, C.height, Math.round(S * x), Math.round(S * y), W, H);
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
    /* kawasan dinding: grid 25px, gabung sel bersebelahan jadi jalur (tak bertindih supaya bayang tak berganda) */
    const G = 25,
      gw = Math.ceil(W / G),
      gh = Math.ceil(H / G),
      m = new Uint8Array(gw * gh);
    ws.forEach((a) => {
      const x0 = Math.max(0, Math.floor((a.x - 2) / G)),
        x1 = Math.min(gw - 1, Math.floor((a.x + a.w + 6) / G)),
        y0 = Math.max(0, Math.floor((a.y - 2) / G)),
        y1 = Math.min(gh - 1, Math.floor((a.y + a.h + 6) / G));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) m[y * gw + x] = 1;
    });
    wr = [];
    for (let y = 0; y < gh; y++)
      for (let x = 0; x < gw; ) {
        if (!m[y * gw + x]) {
          x++;
          continue;
        }
        let e = x;
        while (e < gw && m[y * gw + e]) e++;
        wr.push([x * G, y * G, Math.min(W, e * G) - x * G, Math.min(H, (y + 1) * G) - y * G]);
        x = e;
      }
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
      for (let i = 0; i < wr.length; i++) {
        const r = wr[i];
        X.drawImage(wl, r[0] * S, r[1] * S, r[2] * S, r[3] * S, r[0], r[1], r[2], r[3]);
      }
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
  /* lukis terus ke kanvas cache (tanpa getImageData, jadi tak sangkut masa tukar tingkat) */
  function layer(dst, paint) {
    const c = dst.getContext("2d"),
      main = X;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, CW, CH);
    c.save();
    c.setTransform(S, 0, 0, S, 0, 0);
    X = c;
    try {
      paint();
    } finally {
      if (RSP) {
        c.restore();
        RSP = 0;
      }
      c.restore();
      X = main;
    }
  }
  function build(n) {
    A = A || mk();
    B = B || mk();
    layer(A, paintA);
    layer(B, paintB);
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
