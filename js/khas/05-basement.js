/* ===== BASEMENT: pintu tersembunyi di belakang Tangga Kiri (Ruang Tamu atas, Tingkat Bawah) ===== */
(() => {
  const BD = { x: 374, y: 326, w: 18, h: 64 };
  let seen = false;
  try {
    seen = localStorage.getItem("pcgBsmt") == "1";
  } catch (e) {}
  const near = () =>
    lv >= 72 &&
    st == "play" &&
    !pl.hid &&
    !(trn.t > 0) &&
    !(pl.fl | 0) &&
    !window.RH_IN &&
    pl.x <= 408 &&
    nearR(BD, 18);
  const _ga = getAct;
  getAct = function () {
    if (near())
      return {
        l: "🚪 Pintu tersembunyi — turun ke Basement",
        f: () => {
          seen = true;
          try {
            localStorage.setItem("pcgBsmt", "1");
          } catch (e) {}
          try {
            tone(240, 0.3, "triangle", 0.12, 160);
          } catch (e) {}
          RH_ENTER("basement", () => {
            try {
              toast("🪜 Kembali ke Ruang Tamu");
            } catch (e) {}
          });
        },
      };
    return _ga.apply(this, arguments);
  };
  const _db = drawBK;
  drawBK = function () {
    const r = _db.apply(this, arguments);
    if (lv >= 72 && !(pl.fl | 0) && !window.RH_IN) {
      const d = Math.hypot(pl.x - cl(pl.x, 392, 442), pl.y - cl(pl.y, 270, 420)),
        a = Math.max(0, Math.min(1, (130 - d) / 50)); /* jarak dari Tangga Kiri */
      if (a > 0.02) {
        X.save();
        X.globalAlpha = a;
        X.shadowColor = "#ffd54f";
        X.shadowBlur = 14;
        X.fillStyle = "#ffd54f";
        X.fillRect(BD.x - 3, BD.y - 3, BD.w + 6, BD.h + 6);
        X.shadowBlur = 0;
        X.fillStyle = "#3e2723";
        X.fillRect(BD.x, BD.y, BD.w, BD.h);
        X.fillStyle = "#6d4c41";
        X.fillRect(BD.x + 3, BD.y + 4, BD.w - 6, BD.h - 8);
        X.fillStyle = "#4e342e";
        X.fillRect(BD.x + 3, BD.y + BD.h / 2 - 1, BD.w - 6, 2);
        X.fillStyle = "#ffd54f";
        X.beginPath();
        X.arc(BD.x + BD.w - 5, BD.y + BD.h / 2 + 8, 2.5, 0, 7);
        X.fill();
        rr(BD.x - 31, BD.y - 24, 80, 17, "rgba(0,0,0,.8)");
        txt("🕳 BASEMENT", BD.x + 9, BD.y - 11, 10, "#ffe082");
        X.restore();
      }
    }
    return r;
  };
  try {
    Object.assign(TRD, {
      "🪜 Ladder di Halaman Depan kini berfungsi: panjat untuk ke Bilik Gim.":
        "🪜 The Front Yard ladder now works: climb it to reach the Gym.",
      "🪜 Naik ladder → Bilik Gim": "🪜 Up the ladder → Gym",
      "🗺️ Peta Babak Khas dah siap!": "🗺️ The Special Chapter map is complete!",
      "🆕 Apa Baru? (v22.9)": "🆕 What's New? (v22.9)",
      "🆕 Apa Baru dalam v22.9": "🆕 What's New in v22.9",
      "Apa Baru dalam v22.9": "What's New in v22.9",
      "🚪 Pintu Basement dibaiki: pergi ke Tangga Kiri (Babak Khas, Tingkat Bawah) dan pintunya akan muncul. Berdiri di sebelah kiri tangga untuk turun.":
        "🚪 Basement door fixed: go to the Left Stairs (Special Chapter, Ground Floor) and the door will appear. Stand on the left side of the stairs to go down.",
    });
  } catch (e) {}
  try {
    Object.assign(TRD, {
      "🚪 Pintu tersembunyi — turun ke Basement": "🚪 Hidden door — go down to the Basement",
      "🪜 Kembali ke Ruang Tamu": "🪜 Back in the Living Room",
      "🕳 Basement": "🕳 Basement",
      "🏎 Kereta lumba mainan… cat merahnya masih berkilat": "🏎 A toy race car… its red paint is still shiny",
      "🛠 Meja kerja lama: ada kesan tukul dan serpihan kayu": "🛠 Old workbench: hammer marks and wood chips",
      "🔨 Tukul merah… pemegangnya kecil, macam untuk tangan budak":
        "🔨 A red hammer… the handle is small, like for a child's hand",
      '📄 Nota renyuk: "Jangan turun ke sini waktu hujan!"':
        '📄 A crumpled note: "Don\'t come down here when it rains!"',
      "📰 Timbunan surat khabar lama… tahun 1998": "📰 A pile of old newspapers… from 1998",
      "🛋 Kerusi lama berhabuk dengan kusyen hijau pudar": "🛋 A dusty old chair with a faded green cushion",
      "🪟 Bingkai kaca besar… cermin atau tingkap? Sukar dipastikan":
        "🪟 A big glass frame… a mirror or a window? Hard to tell",
      "🔒 Pintu kecil ini berkunci… mungkin ada kunci di tempat lain":
        "🔒 This small door is locked… maybe the key is somewhere else",
      "🧱 Timbunan bata dan paip hitam berkarat": "🧱 A pile of bricks and a rusty black pipe",
    });
    trC.clear();
    trL.clear();
  } catch (e) {}
})();
