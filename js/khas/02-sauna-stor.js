/* ===== v22.4: DALAM SAUNA & STOR LAMA — kini boleh dimasuki (Halaman Belakang / Depan, Babak Khas Level 1) ===== */
(() => {
  const R = (g, x, y, w, h, c, r = 0) => {
      g.fillStyle = c;
      g.beginPath();
      g.roundRect(x, y, w, h, r);
      g.fill();
    },
    O = (g, x, y, r, c) => {
      g.fillStyle = c;
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
    };
  const mk = (w, h, f) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    f(c.getContext("2d"));
    return c;
  };

  /* ===== BASEMENT (ikut lukisan pengguna): gudang kayu, dimasuki melalui pintu tersembunyi di belakang Tangga Kiri ===== */
  const rs = (cx, cy, w, h, deg) => {
    const a = (deg * Math.PI) / 180,
      lg = Math.max(w, h),
      sh = Math.min(w, h),
      ax = w >= h ? a : a + Math.PI / 2,
      n = Math.max(1, Math.ceil(lg / (sh * 0.8))),
      sd = sh * 0.9,
      o = [];
    for (let i = 0; i < n; i++) {
      const t = ((i + 0.5) / n) * lg - lg / 2;
      o.push([cx + t * Math.cos(ax) - sd / 2, cy + t * Math.sin(ax) - sd / 2, sd, sd]);
    }
    return o;
  };
  const ROT = (g, cx, cy, deg, f) => {
    g.save();
    g.translate(cx, cy);
    g.rotate((deg * Math.PI) / 180);
    f();
    g.restore();
  };
  const SH = (g, w, h, r = 4) => {
    g.fillStyle = "rgba(0,0,0,.3)";
    g.beginPath();
    g.roundRect(-w / 2 + 5, -h / 2 + 7, w, h, r);
    g.fill();
  };
  const BOX = (g, cx, cy, w, h, deg, c1, c2) =>
    ROT(g, cx, cy, deg, () => {
      SH(g, w, h);
      R(g, -w / 2, -h / 2, w, h, c1, 4);
      R(g, -w / 2 + 4, -h / 2 + 4, w - 8, h - 8, c2, 3);
      g.strokeStyle = "rgba(0,0,0,.35)";
      g.lineWidth = 2;
      g.strokeRect(-w / 2 + 2, -h / 2 + 2, w - 4, h - 4);
      for (let x = -w / 2 + 14; x < w / 2 - 6; x += 14) R(g, x, -h / 2 + 4, 1.5, h - 8, "rgba(0,0,0,.18)");
    });
  const GRATE = (g, cx, cy, w, h, deg) =>
    ROT(g, cx, cy, deg, () => {
      SH(g, w, h, 3);
      R(g, -w / 2, -h / 2, w, h, "#26262a", 3);
      R(g, -w / 2 + 4, -h / 2 + 4, w - 8, h - 8, "#141416", 2);
      for (let x = -w / 2 + 8; x < w / 2 - 6; x += 9) R(g, x, -h / 2 + 5, 3, h - 10, "#8a8a92");
      R(g, -w / 2, -h / 2, w, 3, "#55555c");
    });
  const BSMT = {
    w: 1000,
    h: 706,
    title: "🕳 Basement",
    door: [550, 625],
    wall: 30,
    solids: [
      ...rs(343, 56, 46, 50, 0),
      ...rs(351, 72, 78, 40, -33),
      ...rs(422, 79, 75, 50, -3),
      ...rs(290, 120, 62, 38, 0),
      ...rs(536, 111, 103, 46, 0),
      ...rs(477, 185, 72, 45, 0),
      ...rs(332, 200, 110, 28, 0),
      ...rs(430, 277, 80, 56, -8),
      ...rs(642, 240, 115, 58, 0),
      ...rs(653, 334, 75, 46, 59),
      ...rs(948, 227, 52, 76, -5),
      ...rs(207, 425, 70, 160, -21),
      ...rs(369, 440, 40, 38, -5),
      ...rs(390, 542, 76, 50, 0),
      ...rs(302, 568, 60, 95, -15),
      ...rs(115, 632, 38, 38, -4),
      ...rs(490, 513, 80, 58, -6),
      ...rs(826, 402, 70, 55, -35),
      ...rs(775, 576, 80, 60, -8),
      ...rs(935, 590, 44, 40, -40),
      ...rs(885, 640, 44, 40, -40),
    ],
    hints: [
      [642, 240, 85, "🏎 Kereta lumba mainan… cat merahnya masih berkilat"],
      [207, 425, 115, "🛠 Meja kerja lama: ada kesan tukul dan serpihan kayu"],
      [372, 283, 48, "🔨 Tukul merah… pemegangnya kecil, macam untuk tangan budak"],
      [801, 501, 45, '📄 Nota renyuk: "Jangan turun ke sini waktu hujan!"'],
      [302, 568, 75, "📰 Timbunan surat khabar lama… tahun 1998"],
      [910, 615, 85, "🛋 Kerusi lama berhabuk dengan kusyen hijau pudar"],
      [536, 111, 75, "🪟 Bingkai kaca besar… cermin atau tingkap? Sukar dipastikan"],
      [946, 410, 50, "🔒 Pintu kecil ini berkunci… mungkin ada kunci di tempat lain"],
      [290, 120, 60, "🧱 Timbunan bata dan paip hitam berkarat"],
    ],
    draw(g) {
      const W = 1000,
        H = 706;
      let sd = 11;
      const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
      R(g, 0, 0, W, H, "#3a3632");
      const pal = ["#8b857c", "#7d776e", "#948e84", "#767067", "#857f75", "#6f6a62"];
      for (let x = 30; x < W - 30;) {
        const w = 26 + rnd() * 12;
        R(g, x, 30, w - 1.5, H - 60, pal[(rnd() * pal.length) | 0]);
        for (let k = 0; k < 5; k++)
          R(g, x + rnd() * (w - 4), 30 + rnd() * (H - 70), 1.5, 30 + rnd() * 120, "rgba(0,0,0,.10)");
        if (rnd() < 0.35) O(g, x + w / 2, 30 + rnd() * (H - 60), 2.2, "rgba(0,0,0,.35)");
        x += w;
      }
      for (let y = 60; y < H - 30; y += rnd() * 170 + 110) {
        for (let x = 30; x < W - 30; x += 70 + rnd() * 60) R(g, x, y, 2, 10, "rgba(0,0,0,.25)");
      }
      /* dinding */ const wl = "#2b2623";
      R(g, 0, 0, W, 30, wl);
      R(g, 0, 0, 30, H, wl);
      R(g, W - 30, 0, 30, H, wl);
      R(g, 0, H - 30, W, 30, wl);
      for (let x = 0; x < W; x += 40) {
        R(g, x, 6, 2, 18, "#00000040");
        R(g, x + 20, H - 24, 2, 18, "#00000040");
      }
      for (let y = 0; y < H; y += 40) {
        R(g, 6, y, 18, 2, "#00000040");
        R(g, W - 24, y + 20, 18, 2, "#00000040");
      }
      g.strokeStyle = "#0d0b0a";
      g.lineWidth = 4;
      g.strokeRect(30, 30, W - 60, H - 60);
      /* tingkap dinding atas */ R(g, 732, 6, 100, 26, "#111");
      R(g, 737, 9, 42, 20, "rgba(190,205,215,.5)");
      R(g, 785, 9, 42, 20, "rgba(190,205,215,.5)");
      /* pintu keluar */ R(g, 540, H - 34, 95, 34, "#1a1412");
      R(g, 552, H - 30, 71, 30, "#8d6e63");
      R(g, 552, H - 30, 71, 4, "#5d4037");
      g.fillStyle = "#fff";
      g.font = "bold 11px sans-serif";
      g.textAlign = "center";
      g.fillText("⬇ KELUAR / EXIT", 587, H - 8);
      /* pintu kecil berkunci (dinding kanan) */ R(g, W - 34, 372, 34, 76, "#4e2c17", 3);
      R(g, W - 30, 376, 26, 68, "#6d3b1f", 2);
      O(g, W - 14, 410, 3.5, "#ffd54f");
      R(g, W - 22, 426, 12, 10, "#37474f", 2);
      O(g, W - 16, 431, 2, "#ffd54f");
      /* bata & paip */ ROT(g, 290, 120, 0, () => {
        SH(g, 62, 38, 2);
        for (let r = 0; r < 4; r++)
          for (let c = 0; c < 5; c++)
            R(
              g,
              -31 + c * 12.4 + (r % 2) * 5,
              -19 + r * 9.5,
              11.4,
              8.5,
              ["#a1553b", "#8d4a35", "#b0634a"][(r + c) % 3],
              1.5,
            );
      });
      R(g, 255, 90, 62, 6, "#15151a", 2);
      R(g, 255, 90, 62, 2, "#4a4a52", 1);
      /* peti kayu + jeriji atas kiri */ BOX(g, 343, 56, 46, 50, 0, "#5a3320", "#7a4a2c");
      GRATE(g, 351, 72, 78, 40, -33);
      /* papan lapuk */ ROT(g, 422, 79, -3, () => {
        SH(g, 75, 50, 2);
        R(g, -37, -25, 75, 50, "#cdbf9f", 2);
        R(g, -33, -21, 67, 42, "#e0d3b5", 2);
        for (let i = -26; i < 30; i += 11) R(g, i, -21, 1.5, 42, "#00000018");
        g.strokeStyle = "rgba(120,100,70,.5)";
        g.strokeRect(-33, -21, 67, 42);
      });
      /* bingkai kaca besar */ ROT(g, 536, 111, 0, () => {
        SH(g, 103, 46, 2);
        R(g, -52, -23, 103, 46, "#141414", 2);
        R(g, -46, -17, 43, 34, "#a9a9a2");
        R(g, 3, -17, 43, 34, "#a9a9a2");
        R(g, -46, -17, 43, 12, "rgba(255,255,255,.22)");
        R(g, 3, -17, 43, 12, "rgba(255,255,255,.22)");
      });
      BOX(g, 477, 185, 72, 45, 0, "#5b3421", "#7d4a2b");
      /* papan panjang + batang */ ROT(g, 332, 200, 0, () => {
        SH(g, 110, 28, 2);
        R(g, -55, -14, 110, 28, "#cdbf9f", 2);
        R(g, -51, -10, 102, 20, "#e1d5b8", 2);
        for (let i = -44; i < 50; i += 18) R(g, i, -10, 1.5, 20, "#00000015");
      });
      R(g, 276, 198, 50, 5, "#1a1a1d", 2);
      /* tindanan kotak + tukul */ BOX(g, 432, 272, 78, 52, -8, "#4d2b1a", "#6e3f25");
      BOX(g, 430, 277, 76, 52, -5, "#5a3320", "#7a4a2c");
      ROT(g, 372, 283, 20, () => {
        R(g, -16, -3, 28, 6, "#b0302a", 2);
        R(g, 8, -6, 10, 12, "#78828a", 2);
      });
      /* kereta lumba merah */ ROT(g, 642, 240, -2, () => {
        SH(g, 115, 58, 28);
        [
          [-38, -26],
          [28, -26],
          [-38, 20],
          [28, 20],
        ].forEach(([x, y]) => R(g, x, y, 18, 10, "#0c0c0c", 3));
        R(g, -57, -18, 114, 36, "#c62828", 18);
        R(g, -50, -14, 100, 14, "rgba(255,255,255,.22)", 8);
        R(g, -14, -12, 34, 24, "#7f1515", 12);
        R(g, -8, -8, 22, 16, "#2a0d0d", 8);
        R(g, 38, -6, 12, 12, "#fbc02d", 6);
      });
      /* kotak + jeriji tengah */ BOX(g, 657, 335, 70, 44, 0, "#5b3421", "#7d4a2b");
      GRATE(g, 653, 334, 75, 46, 59);
      /* kotak kanan atas */ BOX(g, 948, 227, 52, 76, -5, "#5b3421", "#7d4a2b");
      /* meja kerja */ ROT(g, 207, 425, -21, () => {
        SH(g, 70, 160, 4);
        R(g, -35, -80, 70, 160, "#f2f2ee", 3);
        R(g, -29, -80, 58, 160, "#a4602d", 2);
        R(g, -25, -74, 50, 148, "#b86f36", 2);
        for (let y = -70; y < 74; y += 12) R(g, -25, y, 50, 1.5, "#00000020");
        R(g, -35, -92, 70, 10, "#16161a", 2);
        R(g, -35, -78, 70, 5, "#16161a", 2);
        R(g, -38, -96, 8, 18, "#f2f2ee", 2);
        R(g, 30, -96, 8, 18, "#f2f2ee", 2);
      });
      BOX(g, 369, 440, 40, 38, -5, "#6a4a2c", "#8b6a42");
      /* peti beige */ ROT(g, 390, 542, 0, () => {
        SH(g, 76, 50, 3);
        R(g, -38, -25, 76, 50, "#c9b992", 3);
        R(g, -34, -21, 68, 42, "#e3d6b2", 2);
        for (let i = -26; i < 34; i += 13) R(g, i, -21, 1.5, 42, "#00000020");
        R(g, -38, -3, 76, 6, "#8d7b55");
        R(g, -3, -25, 6, 50, "#8d7b55");
      });
      /* surat khabar */ for (let i = 0; i < 5; i++)
        ROT(g, 302 + i * 2, 568 - i * 3, -15 + i * 5, () => {
          SH(g, 56, 92, 2);
          R(g, -28, -46, 56, 92, i % 2 ? "#e8e2d0" : "#d8d2c0", 2);
          g.fillStyle = "rgba(0,0,0,.25)";
          for (let y = -38; y < 40; y += 7) g.fillRect(-22, y, 44, 2);
        });
      BOX(g, 115, 632, 38, 38, -4, "#7a5a38", "#9a7448");
      BOX(g, 490, 513, 80, 58, -6, "#4d2b1a", "#6e3f25");
      BOX(g, 492, 509, 76, 54, -3, "#5a3320", "#7a4a2c");
      BOX(g, 826, 402, 70, 55, -35, "#5b3421", "#7d4a2b");
      BOX(g, 775, 576, 80, 60, -8, "#4d2b1a", "#6e3f25");
      BOX(g, 777, 572, 76, 56, -5, "#5a3320", "#7a4a2c");
      /* nota */ ROT(g, 801, 501, 25, () => {
        R(g, -10, -10, 20, 20, "#efe6bf", 2);
        for (let y = -5; y < 8; y += 5) R(g, -7, y, 14, 1.5, "#00000040");
      });
      /* kerusi lama */ [
        [935, 590],
        [885, 640],
      ].forEach(([x, y]) =>
        ROT(g, x, y, -40, () => {
          SH(g, 46, 42, 6);
          R(g, -23, -21, 46, 42, "#16161a", 6);
          R(g, -19, -17, 38, 34, "#9db89a", 5);
          R(g, -19, -17, 38, 10, "rgba(255,255,255,.2)", 4);
          R(g, -23, -4, 6, 26, "#16161a", 3);
        }),
      );
      R(g, 904, 618, 40, 10, "#16161a", 3);
      /* habuk & sarang labah-labah */ g.strokeStyle = "rgba(255,255,255,.3)";
      g.lineWidth = 1.3;
      for (let i = 0; i < 5; i++) {
        g.beginPath();
        g.moveTo(32, 32);
        g.lineTo(32 + i * 18, 32 + (4 - i) * 18);
        g.stroke();
      }
      for (let r = 22; r < 80; r += 18) {
        g.beginPath();
        g.arc(32, 32, r, 0, Math.PI / 2);
        g.stroke();
      }
    },
  };
  const ROOMS = {
    sauna: {
      w: 900,
      h: 640,
      title: "🧖 Sauna",
      door: [400, 500],
      wall: 34,
      solids: [
        [56, 56, 120, 120],
        [210, 56, 640, 106],
        [790, 180, 56, 260],
        [234, 254, 52, 52],
      ],
      hints: [
        [116, 116, 95, "🔥 Batu panas! Jangan sentuh 🥵"],
        [260, 280, 70, "🪣 Baldi air & senduk kayu… shhhh! 💨"],
        [500, 110, 80, "🪵 Bangku sauna — tuala masih lembap"],
        [818, 310, 70, "🪟 Tingkap kecil… berkabus"],
      ],
      draw(g) {
        const W = 900,
          H = 640;
        R(g, 0, 0, W, H, "#6b4423");
        R(g, 34, 34, 832, 572, "#c68b59", 6);
        for (let i = 0; i < 832; i += 46) R(g, 34 + i, 34, 2, 572, "#a8713f");
        for (let i = 0; i < 14; i++) R(g, 34, 60 + i * 40, 832, 1, "#00000012");
        g.strokeStyle = "#4e342e";
        g.lineWidth = 6;
        g.strokeRect(34, 34, 832, 572);
        for (let i = 0; i < W; i += 30) {
          R(g, i, 0, 2, 34, "#4e342e55");
          R(g, i, 606, 2, 34, "#4e342e55");
        }
        R(g, 874, 250, 22, 140, "#b3e5fc", 4);
        R(g, 874, 316, 22, 4, "#8d6e63");
        g.strokeStyle = "#5d4037";
        g.lineWidth = 3;
        g.strokeRect(874, 250, 22, 140);
        /* kiuas */ const gl = g.createRadialGradient(116, 116, 10, 116, 116, 120);
        gl.addColorStop(0, "rgba(255,112,67,.55)");
        gl.addColorStop(1, "rgba(255,112,67,0)");
        g.fillStyle = gl;
        g.fillRect(0, 0, 300, 300);
        R(g, 100, 36, 32, 26, "#37474f", 4);
        R(g, 56, 56, 120, 120, "#263238", 10);
        R(g, 64, 64, 104, 104, "#1c262b", 8);
        [
          [84, 84],
          [112, 80],
          [142, 90],
          [90, 114],
          [120, 116],
          [148, 122],
          [100, 144],
          [132, 146],
        ].forEach(([x, y], i) => {
          O(g, x, y, 13, ["#78909c", "#607d8b", "#546e7a", "#90a4ae"][i % 4]);
          O(g, x - 3, y - 3, 4, "#ffffff30");
        });
        /* bangku */ R(g, 210, 56, 640, 56, "#d7a56b", 6);
        R(g, 210, 112, 640, 50, "#e6b985", 6);
        for (let i = 230; i < 850; i += 34) {
          R(g, i, 56, 2, 106, "#b5834d");
        }
        R(g, 210, 160, 640, 4, "#00000022");
        R(g, 790, 180, 56, 260, "#d7a56b", 6);
        for (let j = 196; j < 440; j += 32) R(g, 790, j, 56, 2, "#b5834d");
        R(g, 300, 64, 74, 42, "#ef9a9a", 6);
        for (let i = 0; i < 4; i++) R(g, 300, 70 + i * 10, 74, 3, "#fff6");
        R(g, 500, 64, 74, 42, "#90caf9", 6);
        for (let i = 0; i < 4; i++) R(g, 500, 70 + i * 10, 74, 3, "#fff6");
        R(g, 700, 70, 60, 30, "#fff59d", 5);
        /* baldi */ O(g, 262, 284, 28, "#00000022");
        O(g, 260, 280, 27, "#8d6e63");
        O(g, 260, 280, 22, "#5d4037");
        O(g, 260, 280, 17, "#4fc3f7");
        O(g, 254, 274, 5, "#ffffff80");
        R(g, 284, 268, 56, 8, "#6d4c41", 4);
        O(g, 344, 272, 10, "#6d4c41");
        /* alas */ R(g, 330, 330, 240, 170, "#a1887f", 14);
        R(g, 342, 342, 216, 146, "#bcaaa4", 10);
        for (let i = 0; i < 216; i += 24) R(g, 342 + i, 342, 10, 146, "#a1887f55");
        /* pintu */ R(g, 394, 600, 112, 40, "#3e2723", 4);
        R(g, 402, 606, 96, 34, "#a1887f");
        g.fillStyle = "#fff";
        g.font = "bold 14px sans-serif";
        g.textAlign = "center";
        g.font = "bold 11px sans-serif";
        g.fillText("⬇ KELUAR / EXIT", 450, 630);
      },
    },
    shed: {
      w: 800,
      h: 600,
      title: "🏚 Stor Lama",
      door: [350, 450],
      wall: 30,
      solids: [
        [60, 40, 680, 80],
        [36, 170, 100, 262],
        [664, 154, 72, 72],
        [640, 240, 100, 90],
        [290, 250, 120, 80],
        [560, 396, 170, 92],
      ],
      hints: [
        [400, 80, 90, "🎨 Tin cat, paku & balang… semuanya berhabuk"],
        [90, 300, 80, "🔨 Meja kerja: tukul, playar & ragum"],
        [350, 290, 80, "🗝️ Peti lama… berkunci. Mungkin berguna nanti"],
        [640, 440, 90, "🚜 Mesin rumput… dah berkarat"],
        [690, 190, 60, "🛢 Tong kayu berbunyi kosong"],
      ],
      draw(g) {
        const W = 800,
          H = 600;
        R(g, 0, 0, W, H, "#4e342e");
        R(g, 30, 30, 740, 540, "#6d4c41", 4);
        for (let j = 0; j < 14; j++) R(g, 30, 30 + j * 40, 740, 2, "#5a3d2f");
        let s = 5;
        const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
        for (let i = 0; i < 70; i++) R(g, 40 + rnd() * 720, 40 + rnd() * 520, 8 + rnd() * 22, 3, "#00000018", 2);
        g.strokeStyle = "#3e2723";
        g.lineWidth = 6;
        g.strokeRect(30, 30, 740, 540);
        for (let i = 0; i < W; i += 28) {
          R(g, i, 0, 2, 30, "#3e272366");
          R(g, i, 570, 2, 30, "#3e272366");
        }
        /* rak */ R(g, 60, 40, 680, 80, "#8d6e63", 4);
        R(g, 60, 76, 680, 6, "#5d4037");
        R(g, 60, 116, 680, 6, "#5d4037");
        ["#e53935", "#1e88e5", "#43a047", "#fdd835", "#8e24aa", "#fb8c00"].forEach((c, i) => {
          const x = 80 + i * 58;
          R(g, x, 48, 32, 28, c, 4);
          R(g, x, 46, 32, 6, "#cfd8dc", 3);
          R(g, x + 3, 60, 26, 5, "#ffffff55");
        });
        for (let i = 0; i < 5; i++) {
          const x = 440 + i * 56;
          R(g, x, 84, 30, 30, i % 2 ? "#a1887f" : "#bcaaa4", 3);
          R(g, x + 10, 84, 10, 30, "#00000022");
        }
        [
          [430, 48],
          [470, 48],
        ].forEach(([x, y]) => {
          O(g, x + 14, y + 14, 14, "#90caf955");
          O(g, x + 14, y + 14, 10, "#b0bec5");
        });
        /* meja kerja */ R(g, 36, 170, 100, 262, "#a1887f", 6);
        R(g, 44, 178, 84, 246, "#bcaaa4", 4);
        R(g, 56, 200, 60, 10, "#78909c", 3);
        R(g, 56, 200, 14, 34, "#5d4037", 3);
        R(g, 62, 268, 64, 14, "#b0bec5", 3);
        R(g, 54, 320, 70, 40, "#8d6e63", 4);
        R(g, 66, 380, 44, 30, "#546e7a", 6);
        /* tong & kotak */ O(g, 700, 190, 38, "#00000022");
        O(g, 700, 190, 36, "#795548");
        O(g, 700, 190, 28, "#5d4037");
        R(g, 664, 186, 72, 5, "#3e2723");
        R(g, 640, 240, 100, 90, "#bcaaa4", 4);
        R(g, 640, 282, 100, 10, "#8d6e63");
        R(g, 686, 240, 10, 90, "#8d6e63");
        R(g, 650, 252, 28, 18, "#d7ccc8", 3);
        /* peti lama */ R(g, 290, 250, 120, 80, "#5d4037", 8);
        R(g, 290, 282, 120, 9, "#ffd54f88");
        R(g, 296, 250, 10, 80, "#4e342e");
        R(g, 394, 250, 10, 80, "#4e342e");
        O(g, 350, 296, 8, "#ffd54f");
        O(g, 350, 296, 3, "#3e2723");
        /* mesin rumput */ R(g, 566, 402, 150, 80, "#00000020", 14);
        R(g, 570, 396, 110, 86, "#d32f2f", 14);
        R(g, 596, 416, 48, 48, "#455a64", 8);
        O(g, 620, 440, 10, "#263238");
        R(g, 520, 432, 56, 7, "#b0bec5", 3);
        R(g, 512, 418, 10, 36, "#607d8b", 4);
        [
          [580, 392],
          [580, 478],
          [652, 392],
          [652, 478],
        ].forEach(([x, y]) => R(g, x, y, 26, 12, "#212121", 4));
        /* hos */ g.strokeStyle = "#2e7d32";
        g.lineWidth = 9;
        [44, 32, 20].forEach((r) => {
          g.beginPath();
          g.arc(210, 440, r, 0, 7);
          g.stroke();
        });
        /* sarang labah-labah */ g.strokeStyle = "#ffffff66";
        g.lineWidth = 1.5;
        for (let i = 0; i < 5; i++) {
          g.beginPath();
          g.moveTo(32, 32);
          g.lineTo(32 + i * 16, 32 + (4 - i) * 16);
          g.stroke();
        }
        for (let r = 20; r < 70; r += 16) {
          g.beginPath();
          g.arc(32, 32, r, 0, Math.PI / 2);
          g.stroke();
        }
        /* tingkap */ R(g, 520, 28, 120, 10, "#6d4c41");
        R(g, 530, 0, 100, 30, "#d5f3ff", 3);
        /* pintu */ R(g, 344, 564, 112, 36, "#3e2723", 4);
        R(g, 352, 570, 96, 30, "#8d6e63");
        g.fillStyle = "#fff";
        g.font = "bold 14px sans-serif";
        g.textAlign = "center";
        g.font = "bold 11px sans-serif";
        g.fillText("⬇ KELUAR / EXIT", 400, 592);
      },
    },
    basement: BSMT,
  };
  let tcZ0,
    cv,
    px,
    py,
    dir,
    last,
    raf,
    cb,
    rm,
    key,
    cache = {},
    sp,
    K = {},
    sc = 1,
    ox = 0,
    oy = 0,
    parts = [],
    t0 = 0,
    hc = {},
    hot = 0;
  const hit = (x, y) => {
    const r = rm,
      w = r.wall + 12;
    const inDoor = x > r.door[0] && x < r.door[1];
    if (x < w || x > r.w - w || y < w) return true;
    if (y > r.h - r.wall - 10 && !inDoor) return true;
    if (y > r.h - 6) return true;
    return r.solids.some(
      (b) =>
        Math.hypot(x - Math.max(b[0], Math.min(x, b[0] + b[2])), y - Math.max(b[1], Math.min(y, b[1] + b[3]))) < 12,
    );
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
  const kh = (v) => (e) => {
    if (!cv || st != "play") return;
    const k = e.key.toLowerCase();
    if (v) e.stopImmediatePropagation();
    e.preventDefault();
    K[k] = v;
    if (v && (k == "escape" || k == "p")) st = "pause";
  };
  addEventListener("keydown", kh(1), true);
  addEventListener("keyup", kh(0), true);
  function close(back) {
    cancelAnimationFrame(raf);
    if (cv) {
      cv.remove();
      cv = null;
    }
    window.RH_IN = false;
    K = {};
    {
      const t = document.getElementById("tc");
      if (t && tcZ0 !== undefined) {
        t.style.zIndex = tcZ0;
        tcZ0 = undefined;
      }
    }
    if (back && cb) cb();
  }
  window.RH_ENTER = (kind, done) => {
    if (cv || window.RH_IN) return;
    rm = ROOMS[kind];
    if (!rm) return;
    cb = done;
    window.RH_IN = true;
    K = {};
    last = 0;
    parts = [];
    hc = {};
    hot = 0;
    t0 = performance.now();
    if (!cache[kind]) cache[kind] = mk(rm.w, rm.h, rm.draw);
    rm.bg = cache[kind];
    px = (rm.door[0] + rm.door[1]) / 2;
    py = rm.h - rm.wall - 46;
    dir = -Math.PI / 2;
    cv = document.createElement("canvas");
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:60;touch-action:none";
    document.body.appendChild(cv); /* 60 (bukan 62): kawalan telefon (#tc z>=61) kekal di atas Sauna/Stor/Basement */
    {
      const t = document.getElementById("tc");
      if (t) {
        tcZ0 = t.style.zIndex;
        if (!(+getComputedStyle(t).zIndex >= 61)) t.style.zIndex = 61;
      }
    } /* dalam rumah, Halaman Depan sudah reset z-index #tc → naikkan semula (hanya z-index; paparan telefon/laptop tidak disentuh) */
    cv.onpointerdown = (e) => {
      e.stopPropagation();
      if (e.clientX > innerWidth - 64 && e.clientY < 64) st = "pause";
    };
    try {
      toast(rm.title + " — jalan ke pintu di bawah untuk keluar");
    } catch (e) {}
    raf = requestAnimationFrame(loop);
  };
  function loop(t) {
    if (!cv) return;
    if (lv < 72 || ["menu", "sel", "brief", "lose", "win"].includes(st)) return close(false);
    raf = requestAnimationFrame(loop);
    if (st != "play") {
      cv.style.display = "none";
      last = 0;
      return;
    }
    cv.style.display = "";
    const dt = Math.min(0.05, (t - (last || t)) / 1000);
    last = t;
    const sau = rm == ROOMS.sauna;
    let dx = ((K.d || K.arrowright) | 0) - ((K.a || K.arrowleft) | 0) + (Math.abs(jx) > 0.2 ? jx : 0),
      dy = ((K.s || K.arrowdown) | 0) - ((K.w || K.arrowup) | 0) + (Math.abs(jy) > 0.2 ? jy : 0);
    const m = Math.hypot(dx, dy);
    if (m) {
      dir = Math.atan2(dy, dx);
      const v = ((tcRun || K.shift ? 300 : 200) * dt) / Math.max(1, m);
      if (!hit(px + dx * v, py)) px += dx * v;
      if (!hit(px, py + dy * v)) py += dy * v;
    }
    if (py > rm.h - rm.wall + 4 && px > rm.door[0] && px < rm.door[1]) {
      close(true);
      return;
    }
    {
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
    const now = performance.now();
    rm.hints.forEach((h, i) => {
      if (Math.hypot(px - h[0], py - h[1]) < h[2] && now - (hc[i] || 0) > 6000) {
        hc[i] = now;
        try {
          toast(h[3]);
        } catch (e) {}
        if (sau && i == 1)
          for (let k = 0; k < 18; k++)
            parts.push({
              x: 260 + Math.random() * 30 - 15,
              y: 260,
              vy: -40 - Math.random() * 50,
              vx: Math.random() * 30 - 15,
              r: 10 + Math.random() * 14,
              a: 0.7,
            });
      }
    });
    if (!sp) {
      sp = document.createElement("canvas");
      sp.width = sp.height = 80;
      snap(sp, 80, () => {
        X.scale(2, 2);
        tpPlBody();
      });
    }
    const W = innerWidth,
      H = innerHeight,
      d = Math.min(1.5, devicePixelRatio || 1);
    if (cv.width != W * d || cv.height != H * d) {
      cv.width = W * d;
      cv.height = H * d;
    }
    sc = Math.min(W / (rm.w + 40), (H - 70) / (rm.h + 40));
    ox = (W - rm.w * sc) / 2;
    oy = (H - rm.h * sc) / 2 + 30;
    const Y = cv.getContext("2d");
    Y.setTransform(d, 0, 0, d, 0, 0);
    Y.fillStyle = sau ? "#2b1a10" : "#1c1511";
    Y.fillRect(0, 0, W, H);
    Y.setTransform(d * sc, 0, 0, d * sc, d * ox, d * oy);
    Y.drawImage(rm.bg, 0, 0);
    const sec = (now - t0) / 1000;
    if (rm == ROOMS.shed && window.KH4shed) KH4shed(Y, px, py);
    if (rm == ROOMS.basement && window.KHBS) KHBS(Y, px, py);
    if (sau) {
      if (Math.random() < dt * 14)
        parts.push({
          x: 100 + Math.random() * 32,
          y: 60,
          vy: -30 - Math.random() * 30,
          vx: Math.random() * 20 - 10,
          r: 8 + Math.random() * 10,
          a: 0.35,
        });
      parts = parts.filter(
        (p) => (p.a -= dt * 0.22) > 0 && ((p.y += p.vy * dt), (p.x += p.vx * dt), (p.r += dt * 8), true),
      );
      Y.save();
      parts.forEach((p) => {
        Y.globalAlpha = Math.max(0, p.a);
        Y.fillStyle = "#fff";
        Y.beginPath();
        Y.arc(p.x, p.y, p.r, 0, 7);
        Y.fill();
      });
      Y.restore();
    }
    Y.fillStyle = "#0005";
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
    if (sau) {
      const tmp = 60 + Math.min(38, sec * 1.3);
      hot = tmp;
      const a = Math.max(0, (tmp - 72) / 160);
      if (a > 0) {
        const gr = Y.createRadialGradient(rm.w / 2, rm.h / 2, rm.h * 0.25, rm.w / 2, rm.h / 2, rm.h * 0.85);
        gr.addColorStop(0, "rgba(255,87,34,0)");
        gr.addColorStop(1, "rgba(255,87,34," + a.toFixed(3) + ")");
        Y.fillStyle = gr;
        Y.fillRect(0, 0, rm.w, rm.h);
      }
      if (sec > 28 && !hc.hot) {
        hc.hot = 1;
        try {
          toast("🥵 Panas sangat… keluar sekejap!");
        } catch (e) {}
      }
    } else if (rm == ROOMS.basement) {
      const fk = 0.9 + 0.1 * Math.sin(sec * 7) * Math.sin(sec * 3.1),
        gr = Y.createRadialGradient(rm.w / 2, rm.h / 2, rm.h * 0.16, rm.w / 2, rm.h / 2, rm.h * 0.8);
      gr.addColorStop(0, "rgba(255,214,140," + (0.07 * fk).toFixed(3) + ")");
      gr.addColorStop(0.55, "rgba(0,0,0,.2)");
      gr.addColorStop(1, "rgba(0,0,0,.6)");
      Y.fillStyle = gr;
      Y.fillRect(0, 0, rm.w, rm.h);
    } else if (rm == ROOMS.shed) {
      const bx = Y.createLinearGradient(640, 30, 420, 330);
      bx.addColorStop(0, "rgba(255,248,200,.30)");
      bx.addColorStop(1, "rgba(255,248,200,0)");
      Y.fillStyle = bx;
      Y.beginPath();
      Y.moveTo(530, 30);
      Y.lineTo(640, 30);
      Y.lineTo(420, 380);
      Y.lineTo(300, 380);
      Y.fill();
      Y.fillStyle = "#fff";
      for (let i = 0; i < 22; i++) {
        const x = 300 + ((i * 97 + sec * 6) % 330),
          yy = 40 + ((i * 53 + sec * 9) % 320);
        Y.globalAlpha = 0.25 + 0.2 * Math.sin(sec * 2 + i);
        Y.fillRect(x - (yy - 40) * 0.38 + 60, yy, 2, 2);
      }
      Y.globalAlpha = 1;
    }
    Y.setTransform(d, 0, 0, d, 0, 0);
    Y.fillStyle = "#000a";
    Y.fillRect(8, 8, W - 80, 44);
    Y.fillRect(W - 60, 8, 52, 44);
    Y.fillStyle = "#fff";
    Y.font = "bold 14px sans-serif";
    Y.textAlign = "left";
    Y.fillText("📍 " + rm.title, 18, 35);
    if (sau) {
      Y.textAlign = "right";
      Y.fillStyle = hot > 85 ? "#ff8a65" : "#ffe082";
      Y.fillText("🌡 " + Math.round(hot) + "°C", W - 76, 35);
    }
    Y.textAlign = "center";
    Y.fillStyle = "#fff";
    Y.fillText("⏸", W - 34, 36);
  }
})();
