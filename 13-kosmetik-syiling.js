/* ===== v22.1: kosmetik Kedai Coins, bunyi syiling, lagu khas dari 0:00 ===== */
(() => {
  const NEW = {
    "🎹 Babak Khas (Piano Berhantu): lagu latar dipaksa bermula dari 0:00 setiap kali.":
      "🎹 Special Chapter (Haunted Piano): the background song is forced to start from 0:00 every time.",
    "Kasut Roket": "Rocket Shoes",
    "Pelincir Senyap": "Silent Lubricant",
    "Jubah Halimunan Mini": "Mini Invisibility Cloak",
    "Buku Hint Tambahan": "Extra Hint Book",
    "Bekas Ikan Bilis": "Anchovy Tin",
    "Jejak Coins": "Coin Trail",
    "Topi Kartun": "Cartoon Hat",
    "Aura Bercahaya": "Glowing Aura",
    "Bunyi Syiling": "Coin Sound",
    "Bergerak 12% lebih laju (jalan & lari).": "Move 12% faster (walking & running).",
    "Bunyi lari berkurang lagi 30%. Boleh digabung dengan Kasut Ninja.":
      "Running noise drops another 30%. Stacks with Ninja Shoes.",
    "Mulakan setiap level dengan halimunan 4 saat.": "Start every level with 4 seconds of invisibility.",
    "Dapat 2 hint tambahan setiap level (digabung dengan Radar Super: maks 7).":
      "Get 2 extra hints every level (with Super Radar: max 7).",
    "Mulakan level dengan 1 Ikan Bilis untuk umpan kucing (bila ada kucing).":
      "Start a level with 1 Anchovy to lure the cat (when there is a cat).",
    "Coins berkilau mengekori langkah awak. Hiasan sahaja.": "Sparkling coins follow your steps. Cosmetic only.",
    "Topi tinggi yang bergaya di atas kepala awak. Hiasan sahaja.": "A stylish top hat on your head. Cosmetic only.",
    "Lingkaran cahaya lembut di sekeliling awak. Hiasan sahaja.": "A soft ring of light around you. Cosmetic only.",
    'Bunyi "ting" ceria bila awak ambil barang atau gadget.': 'A cheerful "ting" when you pick up an item or gadget.',
    "🟢 AKTIF": "🟢 ON",
    "⚪ MATI": "⚪ OFF",
    "AKTIF 🟢 (kesan dihidupkan)": "ON 🟢 (effect enabled)",
    "MATI ⚪ (kesan dimatikan)": "OFF ⚪ (effect disabled)",
    "◀ Halaman": "◀ Page",
    "Halaman ▶": "Page ▶",
    "Halaman ": "Page ",
    "← → ↑ ↓ pilih • Enter / 1-6: beli atau HIDUP/MATI kesan • Q/E tukar halaman • Esc kembali":
      "← → ↑ ↓ select • Enter / 1-6: buy or turn effect ON/OFF • Q/E switch page • Esc back",
    "Apa Baru dalam v22.1": "What’s New in v22.1",
    "🆕 Apa Baru? (v22.1)": "🆕 What’s New? (v22.1)",
    "VERSI 22.9 • 🎄 Krismas • 🏆 Pencapaian • ♾️ Endless • 🛠️ Editor":
      "VERSION 22.9 • 🎄 Christmas • 🏆 Achievements • ♾️ Endless • 🛠️ Editor",
    "🛒 Kedai Coins diperluas: 12 item kini ada (2 halaman). Baharu: Kasut Roket, Pelincir Senyap, Jubah Halimunan Mini, Buku Hint Tambahan, Bekas Ikan Bilis, Jejak Coins, Topi Kartun, Aura Bercahaya & Bunyi Syiling.":
      "🛒 The Coin Shop is bigger: 12 items now (2 pages). New: Rocket Shoes, Silent Lubricant, Mini Invisibility Cloak, Extra Hint Book, Anchovy Tin, Coin Trail, Cartoon Hat, Glowing Aura & Coin Sound.",
    "🔘 Item yang dimiliki boleh dihidupkan atau dimatikan bila-bila masa di Kedai (klik, Enter atau nombor 1-6). Pilihan disimpan automatik.":
      "🔘 Items you own can be turned ON or OFF any time in the Shop (click, Enter or keys 1-6). Your choice is saved automatically.",
    "📄 Tukar halaman Kedai dengan butang ◀ ▶, anak panah, Q/E atau PgUp/PgDn.":
      "📄 Switch Shop pages with the ◀ ▶ buttons, arrow keys, Q/E or PgUp/PgDn.",
    "🎵 Lagu khas Level Tambahan & Level Advance kini DIPAKSA main di semua level Tambahan (Babak 11) dan Advance (Babak 12). Versi Remix/Extended lagu yang sama masih boleh dipilih di Pilih Lagu.":
      "🎵 The special Extra Levels & Advance Levels songs are now FORCED to play in every Extra level (Chapter 11) and Advance level (Chapter 12). Remix/Extended versions of the same song can still be picked in Pick Music.",
    "⏮ Lagu khas Tambahan & Advance sentiasa bermula dari 0:00 setiap kali level bermula atau diulang.":
      "⏮ The special Extra & Advance songs always start from 0:00 whenever a level begins or is retried.",
    "🎧 Babak 12 (Advance) kini ada lagu gelap tersendiri, tidak lagi guna lagu biasa.":
      "🎧 Chapter 12 (Advance) now has its own dark theme song instead of the normal one.",
  };
  try {
    Object.assign(TRD, NEW);
    trC.clear();
    try {
      trL.clear();
    } catch (e) {}
    Object.keys(NEW)
      .filter((k) => /[A-Za-z]/.test(k) && (k.trim().length >= 5 || /\s/.test(k.trim())))
      .forEach((k) => {
        if (trFrag.indexOf(k) < 0) trFrag.push(k);
      });
    trFrag.sort((a, b) => b.length - a.length);
  } catch (e) {}
  let trail = [],
    lx = 0,
    ly = 0;
  const _dp = drawP;
  drawP = function () {
    try {
      if (pl && !pl.hid && (st == "play" || st == "pause")) {
        X.save();
        if (shOn("a")) {
          const p = 0.5 + 0.5 * Math.sin(fx * 4),
            g = X.createRadialGradient(pl.x, pl.y, 2, pl.x, pl.y, 34);
          g.addColorStop(0, "rgba(255,241,118," + (0.38 + 0.15 * p) + ")");
          g.addColorStop(1, "rgba(255,241,118,0)");
          X.fillStyle = g;
          X.beginPath();
          X.arc(pl.x, pl.y, 34, 0, 7);
          X.fill();
        }
        if (shOn("t")) {
          if (st == "play" && Math.hypot(pl.x - lx, pl.y - ly) > 7) {
            trail.push({ x: pl.x, y: pl.y, f: pl.fl });
            lx = pl.x;
            ly = pl.y;
            if (trail.length > 14) trail.shift();
          }
          X.font = "13px sans-serif";
          X.textAlign = "center";
          trail.forEach((q, i) => {
            if (q.f != pl.fl) return;
            X.globalAlpha = ((i + 1) / trail.length) * 0.8;
            X.fillText(i % 2 ? "✨" : "🪙", q.x + Math.sin(fx * 6 + i) * 3, q.y + 4);
          });
        }
        X.restore();
      } else if (st == "brief" || st == "menu" || st == "sel") trail.length = 0;
    } catch (e) {
      try {
        X.restore();
      } catch (_) {}
    }
    const r = _dp.apply(this, arguments);
    try {
      if (pl && !pl.hid && shOn("c") && (st == "play" || st == "pause")) {
        X.save();
        X.font = "20px sans-serif";
        X.textAlign = "center";
        /* topi kini dilukis oleh 26-kedai-tambahan.js */
        X.restore();
      }
    } catch (e) {
      try {
        X.restore();
      } catch (_) {}
    }
    return r;
  };
  const _tn = tone;
  tone = function (f, d, ty, v, f2) {
    const r = _tn.apply(this, arguments);
    try {
      if (
        shOn("s") &&
        st == "play" &&
        ty == "triangle" &&
        ((f == 600 && d == 0.12 && f2 == 900) || (f == 800 && d == 0.1 && f2 == 1200))
      ) {
        _tn(1568, 0.07, "square", 0.09);
        setTimeout(() => _tn(2093, 0.16, "square", 0.08), 70);
      }
    } catch (e) {}
    return r;
  };
  /* setiap kali level bermula/diulang, lagu bermula dari 0:00 */
  const _sl = startLevel;
  startLevel = function (i) {
    try {
      if (window.PCG_lagu0) window.PCG_lagu0();
      if (window.PCG_PBGM0) window.PCG_PBGM0();
      mStep = 0;
      mNext = 0;
    } catch (e) {}
    return _sl.apply(this, arguments);
  };
})();
