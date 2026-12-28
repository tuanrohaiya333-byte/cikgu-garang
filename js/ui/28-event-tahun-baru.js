/* ===== v24.0: 🎆 EVENT TAHUN BARU 2027 (kecil) =====
   Hiasan menu (bunga api + kiraan detik) dan misi "Azam 2027": menang 3 level semasa event -> +200 coins + pencapaian.
   Aktif 26 Dis 2026 - 7 Jan 2027. Tidak mengubah mekanik game. Simpanan: localStorage pcg_ny27. */
(() => {
  const MULA = new Date(2026, 11, 26).getTime(),
    TAMAT = new Date(2027, 0, 8).getTime(),
    TAHUN = new Date(2027, 0, 1).getTime(),
    PERLU = 3,
    HADIAH = 200,
    KEY = "pcg_ny27";
  const en = () => typeof LANG != "undefined" && LANG === "en";
  const now = () => (window.__nyNow ? window.__nyNow : Date.now());
  const aktif = () => {
    try {
      if (localStorage.getItem("pcg_ny_force") == "1") return true;
    } catch (e) {}
    const n = now();
    return n >= MULA && n < TAMAT;
  };
  const baca = () => {
    try {
      const o = JSON.parse(localStorage.getItem(KEY));
      if (o) return { w: +o.w || 0, d: o.d ? 1 : 0 };
    } catch (e) {}
    return { w: 0, d: 0 };
  };
  const simpan = (o) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(o));
    } catch (e) {}
  };
  /* pencapaian */
  const A = ["ny27", "🎆", "Azam 2027", "Siapkan misi Azam 2027 semasa event Tahun Baru"];
  if (!ACH.some((x) => x[0] == A[0])) ACH.push(A);
  try {
    Object.assign(TRD, {
      "Azam 2027": "2027 Resolution",
      "Siapkan misi Azam 2027 semasa event Tahun Baru": "Complete the 2027 Resolution mission during the New Year event",
    });
    trC.clear();
    if (window.__trc) window.__trc.clear();
  } catch (e) {}
  /* misi: kira kemenangan */
  const _rw = recW;
  recW = function () {
    _rw.apply(this, arguments);
    try {
      if (!aktif()) return;
      const o = baca();
      if (o.d) return;
      o.w++;
      if (o.w >= PERLU) {
        o.d = 1;
        simpan(o);
        dompet().e += HADIAH;
        sv();
        try {
          unlock("ny27");
        } catch (e) {}
        try {
          tone(784, 0.15, "triangle", 0.2);
          setTimeout(() => tone(1046, 0.3, "triangle", 0.2), 150);
        } catch (e) {}
        dm(
          en()
            ? "🎆 2027 Resolution complete! +" + HADIAH + " 🪙"
            : "🎆 Misi Azam 2027 siap! +" + HADIAH + " 🪙",
        );
      } else simpan(o);
    } catch (e) {}
  };
  /* bunga api menu (ringan: sedikit zarah, hanya di menu utama) */
  const WARNA = ["#ff5252", "#ffd54f", "#69f0ae", "#40c4ff", "#ea80fc", "#ffab40", "#fff"];
  let P = [],
    t0 = 0,
    nxt = 0;
  const lemah = () => {
    try {
      return localStorage.getItem("pcg_cb") == "1" || (window.RES_K && window.RES_K < 1);
    } catch (e) {
      return false;
    }
  };
  function letup() {
    const cx = 80 + Math.random() * 840,
      cy = 40 + Math.random() * 120,
      c = WARNA[(Math.random() * WARNA.length) | 0],
      n = lemah() ? 12 : 22;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + Math.random() * 0.2,
        v = 60 + Math.random() * 70;
      P.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c });
    }
  }
  function bunga(dt) {
    if (P.length < 90 && performance.now() > nxt) {
      letup();
      nxt = performance.now() + 900 + Math.random() * 900;
    }
    if (typeof RSP != "undefined" && RSP) {
      X.restore();
      RSP = 0;
    }
    X.save();
    X.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i];
      p.l -= dt * 0.7;
      if (p.l <= 0) {
        P.splice(i, 1);
        continue;
      }
      p.vy += 50 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      X.globalAlpha = Math.min(1, p.l * 1.5);
      X.fillStyle = p.c;
      X.fillRect(p.x - 2, p.y - 2, 4, 4);
    }
    X.restore();
    X.globalAlpha = 1;
  }
  function kira() {
    const n = now(),
      o = baca();
    let s;
    if (n < TAHUN) {
      const m = Math.floor((TAHUN - n) / 60000),
        d = Math.floor(m / 1440),
        j = Math.floor((m % 1440) / 60),
        mm = m % 60;
      s = en()
        ? "🎆 2027 in " + (d ? d + "d " : "") + j + "h " + mm + "m"
        : "🎆 Tahun Baru 2027 dalam " + (d ? d + " hari " : "") + j + "j " + mm + "m";
    } else s = en() ? "🎆 Happy New Year 2027!" : "🎆 Selamat Tahun Baru 2027!";
    s += o.d
      ? en()
        ? "  •  ✅ 2027 Resolution done"
        : "  •  ✅ Azam 2027 siap"
      : (en() ? "  •  🎯 2027 Resolution: win " : "  •  🎯 Azam 2027: menang ") + (en() ? PERLU + " levels " : PERLU + " level ") + o.w + "/" + PERLU;
    return s;
  }
  const _m = menu;
  menu = function () {
    _m.apply(this, arguments);
    try {
      if (st != "menu" || !aktif() || window.WNOPEN || window.CR_open) return;
      const t = performance.now(),
        dt = Math.min(0.05, t0 ? (t - t0) / 1000 : 0.03);
      t0 = t;
      bunga(dt);
      X.setTransform(1, 0, 0, 1, 0, 0);
      txt(kira(), W / 2, 203, 14, "#ffe082");
    } catch (e) {}
  };
  window.NY27 = { P: () => P, aktif, baca, reset: () => simpan({ w: 0, d: 0 }) };
})();
