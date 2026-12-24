/* ===== BABAK KHAS: RUMAH CIKGU SALMAH — TINGKAT 2 (level 72) =====
   Peta ikut lakaran pengguna. Bilik yang terpotong dibesarkan. Perabot: kemudian. */
(function () {
  const TH = 12,
    W = [],
    DG = [];
  const H = (y, a, b, g = []) => {
    let s = a;
    [...g]
      .sort((p, q) => p[0] - q[0])
      .forEach(([x1, x2]) => {
        DG.push([x1, y, x2 - x1, TH, "h"]);
        if (x1 > s) W.push([s, y, x1 - s, TH]);
        s = x2;
      });
    if (b > s) W.push([s, y, b - s, TH]);
  };
  const V = (x, a, b, g = []) => {
    let s = a;
    [...g]
      .sort((p, q) => p[0] - q[0])
      .forEach(([y1, y2]) => {
        DG.push([x, y1, TH, y2 - y1, "v"]);
        if (y1 > s) W.push([x, s, TH, y1 - s]);
        s = y2;
      });
    if (b > s) W.push([x, s, TH, b - s]);
  };
  H(40, 20, 980);
  V(20, 40, 668);
  V(968, 40, 668);
  H(656, 20, 980);
  /* baris atas: Bilik Air 1 | Bilik Tidur 1 | ruang tangga | Bilik Cikgu Salmah | Bilik Air 2 */
  H(188, 20, 400, [[330, 398]]);
  H(188, 612, 968);
  V(150, 40, 188, [[100, 170]]);
  V(400, 40, 200, [[100, 170]]);
  V(600, 40, 200, [[56, 116]]);
  V(830, 40, 188, [[124, 184]]);
  /* tengah: Bilik Patung | dewan | Bilik Seksa */
  V(250, 200, 424, [[290, 360]]);
  V(738, 200, 424, [[290, 360]]);
  H(424, 20, 262);
  H(424, 738, 968);
  /* baris bawah: lorong + 5 bilik */
  H(492, 20, 968, [
    [75, 145],
    [265, 335],
    [455, 525],
    [645, 715],
    [840, 910],
  ]);
  V(200, 504, 656, [[572, 642]]);
  V(390, 504, 656, [[572, 642]]);
  V(580, 504, 656, [[572, 642]]);
  V(770, 504, 656, [[572, 642]]);
  const rooms = [
    [32, 52, 118, 136, "#b3e5fc", "BILIK AIR 1"],
    [162, 52, 238, 136, "#f8bbd0", "BILIK TIDUR 1"],
    [412, 52, 188, 136, "#c8e6c9", "RUANG ATAS"],
    [612, 52, 218, 136, "#d1c4e9", "BILIK CIKGU SALMAH"],
    [638, 87, 75, 61, "#9575cd", ""],
    [842, 52, 126, 136, "#b3e5fc", "BILIK AIR 2"],
    [262, 188, 476, 236, "#c8e6c9", "DEWAN TINGKAT 2"],
    [32, 200, 218, 224, "#d7a8a8", "BILIK SEKSA"],
    [750, 200, 218, 224, "#cfd8dc", "BILIK PATUNG"],
    [32, 436, 936, 56, "#c8e6c9", "LORONG"],
    [262, 424, 476, 12, "#c8e6c9", ""],
    [32, 504, 168, 152, "#ffe0b2", "BILIK GIM"],
    [212, 504, 178, 152, "#d7ccc8", "OFIS RUMAH"],
    [402, 504, 178, 152, "#e1bee7", "BILIK TIDUR 3"],
    [592, 504, 178, 152, "#b2dfdb", "BILIK TIDUR 4"],
    [782, 504, 186, 152, "#fff59d", "BILIK MUZIK"],
  ];
  DG.forEach((d) => rooms.push([d[0], d[1], d[2], d[3], "#efe6d8", ""]));
  const F2 = [
    ["Tangga Turun Kiri", 392, 270, 50, 150, "#8d6e63", 0],
    ["Tangga Turun Kanan", 528, 270, 50, 150, "#8d6e63", 0],
    ["Tangga Turun (Dapur)", 300, 100, 40, 98, "#8d6e63", 0],
    ["Katil Tidur 1", 176, 58, 84, 50, "#ec407a", 1],
    ["Almari Tidur 1", 166, 150, 56, 32, "#8d6e63", 1],
    ["Meja Solek Tidur 1", 350, 60, 40, 24, "#f48fb1", 0],
    ["Katil Tidur 3", 448, 598, 92, 50, "#5c6bc0", 1],
    ["Almari Tidur 3", 410, 512, 40, 32, "#8d6e63", 1],
    ["Meja Belajar Tidur 3", 538, 512, 36, 48, "#a0642d", 0],
    ["Katil Tidur 4", 640, 598, 92, 50, "#26a69a", 1],
    ["Almari Tidur 4", 600, 512, 40, 32, "#8d6e63", 1],
    ["Rak Buku Tidur 4", 732, 512, 30, 48, "#6d4c41", 0],
    ["Tab Mandi 1", 36, 56, 84, 30, "#e0f7fa", 1],
    ["Paip Mandi 1", 36, 104, 18, 26, "#90a4ae", 0],
    ["Cermin dan Sink 1", 36, 140, 28, 44, "#b0bec5", 0],
    ["Tandas 1", 82, 158, 26, 26, "#fafafa", 0],
    ["Tab Mandi 2", 880, 56, 84, 30, "#e0f7fa", 1],
    ["Paip Mandi 2", 946, 104, 18, 26, "#90a4ae", 0],
    ["Cermin dan Sink 2", 936, 140, 28, 44, "#b0bec5", 0],
    ["Tandas 2", 892, 158, 26, 26, "#fafafa", 0],
    ["Almari Cikgu", 630, 54, 52, 22, "#8d6e63", 1],
    ["Katil Cikgu", 742, 62, 76, 60, "#ec407a", 1],
    ["Meja Solek Cikgu", 614, 124, 20, 28, "#f48fb1", 0],
    ["Peti Pakaian Cikgu", 614, 160, 22, 26, "#a1887f", 0],
    ["Almari Panjang Cikgu", 640, 160, 86, 28, "#8d6e63", 1],
    ["Meja Sisi Cikgu", 728, 164, 28, 24, "#a0642d", 0],
    ["Rak Patung 1", 763, 210, 60, 20, "#6d4c41", 0],
    ["Patung 1", 843, 212, 16, 16, "#b0bec5", 0],
    ["Patung 2", 866, 212, 16, 16, "#b0bec5", 0],
    ["Patung 3", 889, 212, 16, 16, "#b0bec5", 0],
    ["Meja Patung", 910, 204, 46, 22, "#a0642d", 0],
    ["Patung 4", 832, 254, 16, 16, "#b0bec5", 0],
    ["Patung 5", 756, 262, 16, 16, "#b0bec5", 0],
    ["Patung 6", 906, 266, 16, 16, "#b0bec5", 0],
    ["Patung Besar 1", 942, 280, 24, 46, "#90a4ae", 0],
    ["Meja Besar Patung", 840, 293, 57, 71, "#a0642d", 1],
    ["Rak Patung 2", 752, 372, 18, 50, "#6d4c41", 0],
    ["Patung Besar 2", 926, 378, 36, 32, "#90a4ae", 0],
    /* --- BILIK MUZIK (lakaran pengguna) --- */
    ["Pembesar Suara Kiri", 786, 508, 18, 24, "#37474f", 0],
    ["Pembesar Suara Kanan", 944, 508, 18, 24, "#37474f", 0],
    ["Pelantar Mikrofon", 846, 552, 12, 12, "#90a4ae", 0],
    ["Piano Muzik", 786, 526, 26, 42, "#212121", 0],
    ["Set Dram", 924, 574, 38, 34, "#c62828", 0],
    ["Bangku Dram", 936, 614, 14, 14, "#6d4c41", 0],
    ["Amplifier Kiri", 786, 632, 22, 22, "#455a64", 0],
    ["Amplifier Kanan", 942, 632, 22, 22, "#455a64", 0],
    ["Kabinet Alat Muzik", 940, 534, 24, 34, "#5d4037", 1],
    ["Rak CD Muzik", 808, 506, 24, 20, "#6d4c41", 0],
    /* --- OFIS RUMAH --- */
    ["Sofa Ofis", 214, 506, 24, 56, "#546e7a", 1],
    ["Meja Laptop Ofis", 338, 506, 50, 30, "#a0642d", 0],
    ["Kerusi Ofis", 350, 540, 16, 16, "#37474f", 0],
    ["Mesin Cetak A4", 214, 624, 34, 30, "#cfd8dc", 0],
    ["Rak Fail Ofis", 354, 624, 32, 30, "#6d4c41", 0],
    /* --- BILIK GIM --- */
    ["Treadmill", 36, 508, 28, 66, "#455a64", 0],
    ["Rak Dumbbell", 176, 508, 20, 64, "#37474f", 0],
    ["Bola Gim", 160, 628, 24, 24, "#ef6c00", 0],
    ["Bangku Angkat Berat", 56, 610, 58, 24, "#212121", 0],
    ["Beg Tinju", 38, 580, 20, 20, "#c62828", 0],
    ["Rak Kettlebell", 120, 630, 28, 22, "#546e7a", 0],
    ["Dispenser Air Gim", 152, 508, 18, 22, "#4fc3f7", 0],
    ["Cermin Gim", 70, 644, 44, 10, "#b3e5fc", 0],
    /* --- BILIK SEKSA (rekaan: gaya kurungan zaman silam, kartun) --- */
    ["Roda Seksa", 44, 210, 66, 66, "#6d4c41", 0],
    ["Pasung Kayu", 134, 212, 66, 24, "#5d4037", 0],
    ["Dara Besi", 212, 206, 30, 60, "#607d8b", 1],
    ["Rak Alat Seksa", 36, 300, 20, 66, "#455a64", 0],
    ["Kuali Besar", 44, 372, 52, 46, "#263238", 0],
    ["Meja Seksa Besi", 130, 372, 70, 42, "#78909c", 0],
    ["Kurungan Besi", 208, 368, 36, 50, "#546e7a", 0],
  ];
  const FHX = {
    "Pembesar Suara Kiri": 56,
    "Pembesar Suara Kanan": 56,
    "Pelantar Mikrofon": 50,
    "Set Dram": 34,
    "Amplifier Kiri": 40,
    "Amplifier Kanan": 40,
    "Mesin Cetak A4": 34,
    "Rak Fail Ofis": 60,
    "Treadmill": 36,
    "Rak Dumbbell": 40,
    "Beg Tinju": 50,
    "Rak Kettlebell": 30,
    "Dispenser Air Gim": 50,
    "Cermin Gim": 20,
    "Roda Seksa": 36,
    "Pasung Kayu": 30,
    "Dara Besi": 80,
    "Rak Alat Seksa": 60,
    "Kuali Besar": 40,
    "Kurungan Besi": 80,
  };
  /* karpet: hiasan lantai, TIADA hitbox (bukan sebahagian F2) */
  const CARP = [
    [806, 540, 146, 100, "#6a1b9a"],
    [232, 574, 130, 60, "#455a64"],
    [84, 540, 66, 36, "#7cb342"],
    [70, 304, 176, 50, "#7f0000"],
  ];
  const f = { walls: W.map(R), doors: DG.map((d) => R(d.slice(0, 4))), rooms, F: mkB(F2) };
  f.base = f.walls.concat(f.F.filter((o) => !RH_WALK.test(o.n)));
  f.F.forEach((o) => {
    o.c0 = o.c;
    o.fh = FHX[o.n] || RH_H(o.n);
  });
  f.bl = new Uint8Array(GW * GH);
  for (let j = 0; j < GH; j++)
    for (let i = 0; i < GW; i++) {
      const x = i * 10 + 5,
        y = j * 10 + 5;
      f.bl[j * GW + i] = f.base.some((r) => x > r.x - 9 && x < r.x + r.w + 9 && y > r.y - 9 && y < r.y + r.h + 9)
        ? 1
        : 0;
    }
  window.RH2 = f;
  /* karpet dilukis SEBELUM perabot supaya tidak menindih barang */
  window.RHcarp = function () {
    if (window.RH2 && lv >= 72 && pl.fl) {
      X.save();
      CARP.forEach((c) => {
        X.fillStyle = c[4];
        X.globalAlpha = 0.88;
        X.beginPath();
        X.roundRect(c[0], c[1], c[2], c[3], 10);
        X.fill();
        X.globalAlpha = 1;
        X.strokeStyle = "rgba(255,255,255,.45)";
        X.lineWidth = 2;
        X.setLineDash([6, 5]);
        X.beginPath();
        X.roundRect(c[0] + 6, c[1] + 6, c[2] - 12, c[3] - 12, 6);
        X.stroke();
      });
      X.restore();
    }
  };
  LV[72].wp.push(
    [150, 330, "", 1],
    [500, 310, "", 1],
    [652, 138, "solek", 1],
    [218, 125, "katil", 1],
    [800, 330, "patung", 1],
    [428, 566, "baju", 1],
    [110, 580, "gim", 1],
    [300, 580, "fail", 1],
    [716, 578, "buku", 1],
    [875, 580, "gitar", 1],
  );
  try {
    Object.assign(TRD, {
      "SUSUN BAJU 👕": "FOLDING CLOTHES 👕",
      "BERSENAM 🏋️": "WORKING OUT 🏋️",
      "SEMAK FAIL 📂": "CHECKING FILES 📂",
      "LATIH GITAR 🎸": "PRACTISING GUITAR 🎸",
      "Katil Tidur 1": "Bed (Bedroom 1)",
      "Almari Tidur 1": "Wardrobe (Bedroom 1)",
      "Meja Solek Tidur 1": "Dressing Table (Bedroom 1)",
      "Katil Tidur 3": "Bed (Bedroom 3)",
      "Almari Tidur 3": "Wardrobe (Bedroom 3)",
      "Meja Belajar Tidur 3": "Study Desk (Bedroom 3)",
      "Katil Tidur 4": "Bed (Bedroom 4)",
      "Almari Tidur 4": "Wardrobe (Bedroom 4)",
      "Meja Belajar Tidur 4": "Study Desk (Bedroom 4)",
      "Rak Buku Tidur 4": "Bookshelf (Bedroom 4)",
      "LAP PATUNG 🗿": "DUSTING THE STATUES 🗿",
      "Almari Cikgu": "Wardrobe (Teacher)",
      "Katil Cikgu": "Bed (Teacher)",
      "Meja Solek Cikgu": "Dressing Table (Teacher)",
      "Peti Pakaian Cikgu": "Clothes Chest (Teacher)",
      "Almari Panjang Cikgu": "Long Wardrobe (Teacher)",
      "Meja Sisi Cikgu": "Side Table (Teacher)",
      "Rak Patung 1": "Statue Shelf 1",
      "Rak Patung 2": "Statue Shelf 2",
      "Meja Patung": "Statue Table",
      "Patung 1": "Statue 1",
      "Patung 2": "Statue 2",
      "Patung 3": "Statue 3",
      "Patung 4": "Statue 4",
      "Patung 5": "Statue 5",
      "Patung 6": "Statue 6",
      "Patung Besar 1": "Big Statue 1",
      "Patung Besar 2": "Big Statue 2",
      "Meja Besar Patung": "Big Table (Statue Room)",
      "Tab Mandi 1": "Bathtub (Bathroom 1)",
      "Paip Mandi 1": "Shower Tap (Bathroom 1)",
      "Cermin dan Sink 1": "Mirror and Sink (Bathroom 1)",
      "Tandas 1": "Toilet (Bathroom 1)",
      "Tab Mandi 2": "Bathtub (Bathroom 2)",
      "Paip Mandi 2": "Shower Tap (Bathroom 2)",
      "Cermin dan Sink 2": "Mirror and Sink (Bathroom 2)",
      "Tandas 2": "Toilet (Bathroom 2)",
      "Tangga Turun Kiri": "Left Stairs Down",
      "Tangga Turun Kanan": "Right Stairs Down",
      "Tangga Turun (Dapur)": "Stairs Down (Kitchen)",
    });
  } catch (e) {}
  try {
    Object.assign(TRD, {
      "Pembesar Suara Kiri": "Left Speaker",
      "Pembesar Suara Kanan": "Right Speaker",
      "Pelantar Mikrofon": "Microphone Stand",
      "Piano Muzik": "Piano (Music Room)",
      "Set Dram": "Drum Kit",
      "Bangku Dram": "Drum Stool",
      "Amplifier Kiri": "Left Amplifier",
      "Amplifier Kanan": "Right Amplifier",
      "Kabinet Alat Muzik": "Instrument Cabinet",
      "Rak CD Muzik": "CD Rack",
      "Sofa Ofis": "Office Sofa",
      "Meja Laptop Ofis": "Laptop Desk (Office)",
      "Kerusi Ofis": "Office Chair",
      "Mesin Cetak A4": "A4 Printer",
      "Rak Fail Ofis": "File Rack (Office)",
      "Treadmill": "Treadmill",
      "Rak Dumbbell": "Dumbbell Rack",
      "Bola Gim": "Gym Ball",
      "Bangku Angkat Berat": "Weight Bench",
      "Beg Tinju": "Punching Bag",
      "Rak Kettlebell": "Kettlebell Rack",
      "Dispenser Air Gim": "Water Dispenser (Gym)",
      "Cermin Gim": "Gym Mirror",
      "Roda Seksa": "Torture Wheel",
      "Pasung Kayu": "Wooden Stocks",
      "Dara Besi": "Iron Maiden",
      "Rak Alat Seksa": "Torture Tool Rack",
      "Kuali Besar": "Big Cauldron",
      "Meja Seksa Besi": "Iron Torture Table",
      "Kurungan Besi": "Iron Cage",
    });
  } catch (e) {}
  const _rs = reset;
  reset = function () {
    _rs.apply(this, arguments);
    if (lv >= 72) {
      FL = [FLN[BKI], f];
      f.doors.forEach((d) => {
        d.open = false;
        d.cd = 0;
      });
      WP = LV[72].wp.map((a) => ({ x: a[0], y: a[1], f: a[3] || 0 }));
      LV[72].ln = "Rumah Cikgu Salmah — Tingkat Bawah";
      setF(0);
    }
  };
  const _dz = drawZN;
  drawZN = function () {
    if (lv >= 72 && pl.fl) {
      const g = GATE;
      GATE = { x: -999, y: -999, w: 1, h: 1 };
      try {
        _dz.apply(this, arguments);
      } finally {
        GATE = g;
      }
    } else _dz.apply(this, arguments);
  };
  const _gx2 = getX;
  getX = function () {
    return lv >= 72 && pl.fl ? null : _gx2.apply(this, arguments);
  };
  const _tg2 = tgt;
  tgt = function () {
    if (lv >= 72 && pl.fl) {
      const q = nst(pl.x, pl.y);
      return { x: q.x, y: q.y, l: "🪜 Turun ke Tingkat 1" };
    }
    return _tg2.apply(this, arguments);
  };
  /* tangga: pemain */
  const LAND = {
    "Tangga Kiri ke Tingkat 2": [1, 417, 246],
    "Tangga Kanan ke Tingkat 2": [1, 553, 246],
    "Tangga ke Tingkat 2 (Dapur)": [1, 366, 150],
    "Tangga Turun Kiri": [0, 417, 442],
    "Tangga Turun Kanan": [0, 553, 442],
    "Tangga Turun (Dapur)": [0, 366, 150],
  };
  const _ga = getAct;
  getAct = function () {
    if (lv >= 72 && st == "play" && !pl.hid && !(trn.t > 0)) {
      const fl = pl.fl | 0,
        s = FL[fl] && FL[fl].F.find((o) => LAND[o.n] && nearR(o, 16));
      if (s) {
        const L = LAND[s.n];
        return {
          l: "🪜 " + (L[0] ? "Naik ke Tingkat 2" : "Turun ke Tingkat 1"),
          f: () => {
            stairs(L[0], L[1], L[2]);
            LV[72].ln = "Rumah Cikgu Salmah — " + (L[0] ? "Tingkat 2" : "Tingkat Bawah");
            toast(L[0] ? "🪜 Tingkat 2" : "🪜 Tingkat Bawah");
          },
        };
      }
    }
    return _ga.apply(this, arguments);
  };
  /* tangga: Cikgu berjalan ke tangga, bukan teleport antara tingkat semasa rondaan */
  const _ut = updT;
  updT = function (dt) {
    if (lv < 72 || st != "play") return _ut(dt);
    let f0 = T.fl;
    if (T.want != null) {
      if (T.st != "patrol" || T.pr || T.fl == T.want) T.want = null;
      else if (!(T.hp > 0)) {
        const q = nst(T.x, T.y);
        if (q.d < 24) {
          tHop(T.want);
          T.want = null;
          f0 = T.fl;
          setF(T.fl);
          gw();
        } else if (!T.pth.length) {
          setF(T.fl);
          gt(q.x, q.y);
        }
      }
    }
    _ut(dt);
    if (T.want == null && T.st == "patrol" && !T.pr && T.fl != f0) {
      const nf = T.fl;
      T.fl = f0;
      T.want = nf;
      setF(T.fl);
      const q = nst(T.x, T.y);
      gt(q.x, q.y);
    }
  };
})();
