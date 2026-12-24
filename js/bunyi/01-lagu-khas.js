/* ===== LAGU KHAS (asal): tambahan, advance, Krismas — normal & kena kejar ===== */
(() => {
  const _ = null;
  // akar = not bass setiap bar; A = lagu normal, B = lagu kejar (16 langkah, semiton dari akar oktaf tinggi)
  const LAGU = {
    tambah: {
      akar: [48, 53, 55, 48],
      jenis: "triangle",
      A: [0, _, 4, 7, 9, _, 7, 4, 0, _, 2, 4, 7, _, _, _],
      B: [0, 4, 7, 4, 9, 7, 4, 7, 12, 7, 9, 7, 4, 2, 0, 2],
    },
    adv: {
      akar: [45, 45, 41, 44],
      jenis: "sawtooth",
      A: [0, _, _, 3, _, _, 7, _, 8, _, 7, _, 3, _, _, _],
      B: [0, 12, 3, 12, 7, 12, 3, 12, 8, 12, 7, 6, 3, 2, 1, 0],
    },
    xmas: {
      akar: [53, 58, 60, 53],
      jenis: "sine",
      A: [7, _, 9, 7, 4, _, 0, _, 2, 4, 5, 2, 4, _, _, _],
      B: [12, 11, 9, 7, 12, 11, 9, 7, 5, 9, 12, 9, 7, 4, 2, 4],
    },
  };
  const pilih = () =>
    XM()
      ? LAGU.xmas
      : lv == 35 && String(LV[35].no).startsWith("Level Tambahan")
        ? String(LV[35].no).includes("Advance")
          ? LAGU.adv
          : LAGU.tambah
        : lv >= 62 && lv <= 64
          ? LAGU.tambah
          : lv >= 65 && lv <= 69
            ? LAGU.adv
            : null;
  const asal = mPlay;
  mPlay = function (mode, step, t) {
    const G = pilih();
    if (!G) return asal.apply(this, arguments);
    const q = step % 16,
      bar = (step >> 4) % 4,
      r = G.akar[bar],
      n = (mode ? G.B : G.A)[q];
    if (n !== _) {
      mN(m2f(r + 24 + n), t, mode ? 0.09 : 0.16, G.jenis, G.jenis == "sawtooth" ? 0.07 : 0.14);
      if (G == LAGU.xmas) mN(m2f(r + 36 + n), t, 0.22, "sine", 0.05);
    }
    if (mode) {
      mN(m2f(r - 12 + (q % 2 ? 12 : 0)), t, 0.07, "square", 0.09);
      if (q % 4 == 0) mN(60, t, 0.09, "sine", 0.3);
      if (q % 4 == 2) mN(1800, t, 0.02, "square", 0.04);
    } else {
      if (q % 4 == 0) mN(m2f(r - 12 + (q == 8 ? 7 : 0)), t, 0.3, "triangle", 0.18);
      if (q % 4 == 2)
        [0, 4, 7].forEach((c) => mN(m2f(r + 12 + (G == LAGU.adv && c == 4 ? 3 : c)), t, 0.1, "sine", 0.04));
    }
  };
})();
