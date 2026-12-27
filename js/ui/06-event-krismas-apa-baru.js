/* ===== v21.4: LAGU PILIHAN DALAM EVENT KRISMAS + SKRIN "APA BARU?" ===== */
(() => {
  /* Edit senarai ini bila ada kemas kini baru. Naikkan "ver" supaya popup muncul sekali lagi. */
  const WN = {
    ver: "23.9",
    tajuk: "Apa Baru dalam v23.9",
    item: [
      "🎨 Semua emoji (kecuali dalam perbualan) kini lukisan kami sendiri.",
      "👣 Animasi baru: langkah kaki, hayunan tangan, debu semasa lari, kesan marah dan pening.",
      "👖 Cikgu Salmah kini berseluar ungu gelap; watak lain pun dirapikan.",
      "⚡ Mod peranti lemah: lebih banyak kesan dikurangkan untuk kurangkan lag.",
      "🌐 Lebih banyak teks Melayu yang tertinggal kini diterjemah dalam mod English.",
      "👑 Skrin tamat dan kredit dikemas kini.",
      "🖥️ Resolusi auto: game turunkan resolusi sendiri bila lag dan naikkan semula bila lancar.",
      "🛒 Topi dan mahkota kini dilukis betul-betul di atas kepala dan berputar mengikut arah awak. Kedai ada 7 item baharu: Topi Koboi, Beanie, Topi Penyihir, Cermin Mata Gelap, Jubah Wira, Jejak Pelangi dan Dompet Emas.",
    ],
  };
  window.WN_open = () => wn;
  /* malapkan butang yang dilukis selepas overlay (Remix, Cabaran Harian) */
  window.WN_dim = () => {};
  const _ = null,
    XB = {
      akar: [53, 58, 60, 53],
      jenis: "sine",
      A: [7, _, 9, 7, 4, _, 0, _, 2, 4, 5, 2, 4, _, _, _],
      B: [12, 11, 9, 7, 12, 11, 9, 7, 5, 9, 12, 9, 7, 4, 2, 4],
    };
  const NAMA = ["Auto (asal)", "Jingle Bells", "Krismas Baru"];
  let sel = 0,
    seen = "";
  try {
    seen = localStorage.getItem("pcg_wn") || "";
  } catch (e) {}
  const ID = WN.ver + "-kb";
  let wn = seen !== ID ? 1 : 0;
  Object.defineProperty(window, "WNOPEN", { get: () => wn });
  function xmBaru(mode, step, t) {
    const G = XB,
      q = step % 16,
      bar = (step >> 4) % 4,
      r = G.akar[bar],
      n = (mode ? G.B : G.A)[q];
    if (n !== _) {
      mN(m2f(r + 24 + n), t, mode ? 0.09 : 0.16, G.jenis, 0.14);
      mN(m2f(r + 36 + n), t, 0.22, "sine", 0.05);
    }
    if (mode) {
      mN(m2f(r - 12 + (q % 2 ? 12 : 0)), t, 0.07, "square", 0.09);
      if (q % 4 == 0) mN(60, t, 0.09, "sine", 0.3);
      if (q % 4 == 2) mN(1800, t, 0.02, "square", 0.04);
    } else {
      if (q % 4 == 0) mN(m2f(r - 12 + (q == 8 ? 7 : 0)), t, 0.3, "triangle", 0.18);
      if (q % 4 == 2) [0, 4, 7].forEach((c) => mN(m2f(r + 12 + c), t, 0.1, "sine", 0.04));
    }
  }
  /* lagu pilihan hanya aktif di skrin event Krismas dan 5 misi Krismas (38-40, 70-71) */
  const asal = mPlay;
  mPlay = function (mode, step, t) {
    if (sel && XM()) {
      return sel == 1 ? xmPlay(mode, step, t) : xmBaru(mode, step, t);
    }
    return asal.apply(this, arguments);
  };
  try {
    const asalMn = mnPlay;
    mnPlay = function (s, t) {
      if (sel && st == "sel" && tab == 7) {
        return sel == 1 ? xmPlay(0, s, t) : xmBaru(0, s, t);
      }
      return asalMn(s, t);
    };
  } catch (e) {}
  const EB = { x: 385, y: 518, w: 230, h: 32 },
    WB = { x: 400, y: 626, w: 200, h: 28 };
  const hit = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
  const simpanLihat = () => {
    seen = ID;
    try {
      localStorage.setItem("pcg_wn", ID);
    } catch (e) {}
  };
  const tutup = () => {
    wn = 0;
    simpanLihat();
  };
  function bungkus(t, n) {
    t = tr(t);
    const o = [];
    let l = "";
    t.split(" ").forEach((w) => {
      if ((l + w).length > n) {
        o.push(l.trim());
        l = "";
      }
      l += w + " ";
    });
    if (l.trim()) o.push(l.trim());
    return o;
  }
  function lukisOverlay() {
    const bl = WN.item.map((t) => bungkus(t, 78)),
      nl = bl.reduce((n, l) => n + l.length, 0),
      h = Math.min(H - 20, 150 + nl * 24 + bl.length * 9 + 70),
      top = Math.max(10, ((H - h) / 2) | 0);
    X.save();
    X.setTransform(1, 0, 0, 1, 0, 0);
    X.globalAlpha = 1;
    X.fillStyle = "rgba(0,0,0,.8)";
    X.fillRect(0, 0, W, H);
    rr(140, top, 720, h, "#1a2238");
    txt("🆕 " + WN.tajuk, W / 2, top + 58, 30, "#ffd54f");
    let y = top + 110;
    bl.forEach((ls) => {
      ls.forEach((l, i) => {
        txt(l, i ? 188 : 168, y, 16, "#fff", "left", "normal");
        y += 24;
      });
      y += 9;
    });
    rr(400, top + h - 62, 200, 44, "#43a047");
    txt("OK ✔", W / 2, top + h - 32, 22);
    X.restore();
  }
  const _menu = menu;
  menu = function () {
    _menu();
    X.save();
    X.setTransform(1, 0, 0, 1, 0, 0);
    rr(WB.x, WB.y, WB.w, WB.h, "rgba(255,255,255,.14)");
    txt("🆕 Apa Baru? (v" + WN.ver + ")", WB.x + WB.w / 2, WB.y + 21, 13, "#ffe082");
    if (seen !== ID) {
      X.fillStyle = "#ff5252";
      X.beginPath();
      X.arc(WB.x + WB.w - 4, WB.y + 4, 6, 0, 7);
      X.fill();
    }
    X.restore();
    window.WN_PEND = wn ? 1 : 0;
  };
  window.WN_DRAW = () => {
    X.save();
    X.setTransform(1, 0, 0, 1, 0, 0);
    X.fillStyle = "rgba(0,0,0,.5)";
    X.fillRect(0, 0, W, H);
    X.restore();
    lukisOverlay();
  };
  const _xs = xmSel;
  xmSel = function () {
    _xs();
    X.save();
    X.setTransform(1, 0, 0, 1, 0, 0);
    rr(EB.x, EB.y, EB.w, EB.h, "rgba(255,255,255,.14)");
    txt("🎵 Pilih Lagu Krismas ▸", EB.x + EB.w / 2, EB.y + 21, 14, "#ffe082");
    if (!musicOn) txt("(muzik mati, tekan B)", W / 2, EB.y + 50, 11, "#90a4ae", "center", "normal");
    X.restore();
  };
  const xy = (e) => {
    const r = C.getBoundingClientRect();
    return [((e.clientX - r.left) * W) / r.width, ((e.clientY - r.top) * H) / r.height];
  };
  const stop = (e) => {
    e.stopImmediatePropagation();
    e.preventDefault();
  };
  addEventListener(
    "pointerdown",
    (e) => {
      if (e.target !== C) return;
      const [x, y] = xy(e);
      if (wn && st == "menu") {
        stop(e);
        ia();
        tutup();
        return;
      }
      if (st == "menu" && hit(WB, x, y)) {
        stop(e);
        ia();
        wn = 1;
        return;
      }
      if (st == "sel" && tab == 7 && hit(EB, x, y)) {
        stop(e);
        ia();
        setTimeout(() => window.PL_buka(), 250);
        return;
      }
    },
    true,
  );
  addEventListener(
    "keydown",
    (e) => {
      if (wn && st == "menu") {
        stop(e);
        const k = e.key;
        if (k == "Enter" || k == " " || k == "Escape" || k.toLowerCase() == "e") tutup();
      }
    },
    true,
  );
})();
