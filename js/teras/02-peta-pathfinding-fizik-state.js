/* ===== PETA ===== */
const R = (a) => ({ x: a[0], y: a[1], w: a[2], h: a[3] });
let walls = [
  [120, 60, 760, 12],
  [120, 60, 12, 540],
  [868, 60, 12, 540],
  [120, 588, 280, 12],
  [460, 588, 420, 12],
  [120, 280, 110, 12],
  [290, 280, 140, 12],
  [470, 280, 180, 12],
  [710, 280, 170, 12],
  [120, 340, 180, 12],
  [420, 340, 280, 12],
  [760, 340, 120, 12],
  [380, 72, 12, 208],
  [520, 72, 12, 208],
  [600, 352, 12, 236],
].map(R);
let doors = [
  [230, 280, 60, 12],
  [430, 280, 40, 12],
  [650, 280, 60, 12],
  [700, 340, 60, 12],
  [400, 588, 60, 12],
].map(R);
let rooms = [
  [132, 280, 736, 72, "#d8c2a0", "LORONG"],
  [132, 72, 248, 208, "#c9b3e0", "BILIK TIDUR UTAMA"],
  [392, 72, 128, 208, "#a8dfe8", "BILIK AIR"],
  [532, 72, 336, 208, "#f3e3a6", "DAPUR"],
  [132, 352, 468, 236, "#e2b684", "RUANG TAMU"],
  [612, 352, 256, 236, "#b9a893", "STOR"],
];
let F = [
  [540, 72, 200, 28, "#8b5a2b", "Rak Dapur"],
  [545, 150, 56, 34, "#b0bec5", "Sinki Dapur"],
  [750, 72, 60, 28, "#444", "Dapur Gas"],
  [830, 72, 34, 56, "#dfe6ea", "Peti Sejuk"],
  [700, 160, 130, 70, "#a0642d", "Meja Makan", 1],
  [140, 80, 90, 120, "#e86a8a", "Katil"],
  [318, 72, 56, 100, "#6b4a2f", "Almari", 1],
  [240, 72, 64, 26, "#c9a27a", "Meja Solek"],
  [392, 72, 120, 50, "#fff", "Tab Mandi"],
  [480, 200, 30, 36, "#f4f4f4", "Tandas"],
  [392, 230, 40, 30, "#eee", "Sinki"],
  [150, 530, 150, 50, "#d2455a", "Sofa Kegemaran"],
  [180, 440, 90, 44, "#7a4b25", "Meja Kopi", 1],
  [450, 360, 120, 26, "#222", "TV"],
  [548, 420, 44, 100, "#6b4a2f", "Almari", 1],
  [770, 360, 90, 28, "#7a5a3a", "Rak Stor"],
  [690, 490, 80, 60, "#c8a165", "Kotak", 1],
  [800, 520, 50, 50, "#c8a165", "Kotak"],
  [140, 232, 100, 38, "#8d6e43", "Meja Kerja"],
].map((a) => ({ ...R(a), c: a[4], n: a[5], hide: !!a[6] }));
const mk = (a) => a.map((x) => ({ ...R(x), c: x[4], n: x[5], hide: !!x[6] }));
let FL = [{ walls, doors, rooms, F }];
const FLH = FL;
let FLS = null;
FL.push({
  walls: [
    [120, 60, 760, 12],
    [120, 60, 12, 540],
    [868, 60, 12, 540],
    [120, 588, 760, 12],
    [120, 280, 180, 12],
    [360, 280, 240, 12],
    [660, 280, 220, 12],
    [480, 72, 12, 208],
    [120, 340, 260, 12],
    [450, 340, 430, 12],
  ].map(R),
  doors: [
    [300, 280, 60, 12],
    [600, 280, 60, 12],
    [380, 340, 70, 12],
  ].map(R),
  rooms: [
    [132, 280, 736, 72, "#d8c2a0", "LORONG ATAS"],
    [132, 72, 348, 208, "#f2c6d8", "BILIK SOLEK CIKGU"],
    [492, 72, 376, 208, "#e0c35a", "BILIK KOLEKSI PIALA"],
    [132, 352, 736, 236, "#b7c9a8", "BALKONI"],
  ],
  F: mk([
    [150, 72, 160, 34, "#f8bbd0", "Meja Solek"],
    [330, 120, 40, 40, "#ce93d8", "Puff"],
    [400, 72, 70, 90, "#6b4a2f", "Almari Baju", 1],
    [140, 215, 100, 28, "#8d6e63", "Rak Kasut"],
    [370, 215, 100, 36, "#ec407a", "Sofa Kecil"],
    [500, 72, 360, 30, "#ffd54f", "Rak Piala"],
    [530, 150, 50, 50, "#e53935", "Kotak Hadiah"],
    [820, 110, 40, 60, "#90caf9", "Almari Kaca", 1],
    [440, 293, 100, 14, "#8d6e63", "Rak Lorong"],
    [140, 520, 160, 40, "#8d6e63", "Rak Balkoni"],
    [500, 400, 50, 50, "#6d4c41", "Pasu Besar", 1],
    [700, 400, 60, 60, "#a1887f", "Kerusi Rotan"],
    [600, 480, 90, 50, "#795548", "Meja Balkoni", 1],
    [220, 380, 200, 14, "#cfd8dc", "Ampaian"],
  ]),
});
FL.forEach((f) => (f.base = f.walls.concat(f.F)));
const SHL = [
    [120, 60, 760, 12],
    [120, 60, 12, 540],
    [868, 60, 12, 540],
  ],
  LDR = [
    [320, 340, 60, 12],
    [600, 340, 60, 12],
  ],
  LWL = [
    [120, 340, 200, 12],
    [380, 340, 220, 12],
    [660, 340, 220, 12],
    [500, 352, 12, 236],
    [120, 588, 760, 12],
  ];
const DK = (xs, ys) => {
  const a = [];
  xs.forEach((x) => ys.forEach((y) => a.push([x, y, 36, 24, "#c9a27a", "Meja Murid"])));
  return a;
};
FLS = [
  {
    walls: SHL.concat([
      [120, 588, 180, 12],
      [560, 588, 320, 12],
      [120, 280, 180, 12],
      [380, 280, 210, 12],
      [650, 280, 110, 12],
      [820, 280, 60, 12],
      [540, 72, 12, 60],
      [540, 180, 12, 100],
      [700, 72, 12, 208],
    ]).map(R),
    doors: [
      [300, 280, 80, 12],
      [590, 280, 60, 12],
      [760, 280, 60, 12],
    ].map(R),
    rooms: [
      [132, 280, 736, 72, "#d8c2a0", "LORONG GF"],
      [132, 72, 408, 208, "#f3e0b0", "KANTIN BESAR"],
      [552, 72, 148, 208, "#e3e8ea", "DAPUR KANTIN"],
      [712, 72, 156, 208, "#c9e7e0", "TANDAS BAWAH"],
      [132, 352, 736, 236, "#c4c9cf", "DATARAN PERHIMPUNAN"],
    ],
    F: mk([
      [140, 76, 200, 22, "#c9a27a", "Kaunter Kantin"],
      [150, 130, 130, 26, "#a0642d", "Meja Makan", 1],
      [150, 200, 130, 26, "#a0642d", "Meja Makan", 1],
      [400, 200, 110, 26, "#a0642d", "Meja Makan", 1],
      [440, 80, 90, 36, "#8d5a2b", "Meja Khas Cikgu Salmah"],
      [470, 96, 30, 16, "#fff", "Pinggan Kuih Cikgu Salmah"],
      [560, 72, 130, 22, "#6d4c41", "Rak Dapur Kantin"],
      [560, 212, 40, 58, "#dfe6ea", "Peti Sejuk"],
      [650, 150, 40, 50, "#444", "Dapur Gas"],
      [722, 72, 44, 76, "#eceff1", "Kubikel 1", 1],
      [780, 72, 44, 76, "#eceff1", "Kubikel 2", 1],
      [832, 170, 30, 80, "#cfd8dc", "Sinki Tandas"],
      [150, 400, 120, 18, "#8d6e63", "Bangku", 1],
      [150, 470, 120, 18, "#8d6e63", "Bangku", 1],
      [490, 430, 18, 18, "#9e9e9e", "Tiang Bendera"],
      [600, 500, 200, 50, "#7e57c2", "Pentas", 1],
      [700, 400, 60, 50, "#2e7d32", "Pasu Besar", 1],
    ]),
  },
  {
    walls: SHL.concat(LWL, [
      [580, 72, 12, 208],
      [120, 280, 300, 12],
      [500, 280, 140, 12],
      [700, 280, 180, 12],
    ]).map(R),
    doors: [
      [420, 280, 80, 12],
      [640, 280, 60, 12],
    ]
      .concat(LDR)
      .map(R),
    rooms: [
      [132, 280, 736, 72, "#cfc5b4", "KORIDOR LOKER PANJANG"],
      [132, 72, 448, 208, "#e6d3b3", "BILIK GURU UTAMA"],
      [592, 72, 276, 208, "#d7ccc8", "BILIK DISIPLIN 🔒"],
      [132, 352, 368, 236, "#d9e4c4", "PERPUSTAKAAN"],
      [512, 352, 356, 236, "#b8c4d6", "BILIK PENYAMARAN"],
    ],
    F: mk([
      [140, 76, 300, 16, "#6d4c41", "Rak Alat Tulis"],
      [150, 110, 70, 30, "#8d5a2b", "Meja Guru", 1],
      [150, 190, 70, 30, "#8d5a2b", "Meja Guru", 1],
      [260, 110, 70, 30, "#8d5a2b", "Meja Guru", 1],
      [260, 190, 70, 30, "#8d5a2b", "Meja Guru", 1],
      [370, 110, 70, 30, "#8d5a2b", "Meja Guru", 1],
      [370, 190, 70, 30, "#8d5a2b", "Meja Guru", 1],
      [480, 100, 80, 30, "#8d5a2b", "Meja Cikgu Salmah", 1],
      [500, 206, 76, 30, "#5d4037", "Meja Pengumuman"],
      [515, 208, 24, 12, "#222", "Mikrofon Pengumuman"],
      [545, 150, 30, 50, "#78909c", "Rak Fail", 1],
      [610, 76, 240, 20, "#6d4c41", "Rak Rotan"],
      [690, 102, 60, 10, "#c62828", "Rotan Keramat"],
      [620, 200, 130, 34, "#5d4037", "Meja Disiplin", 1],
      [820, 120, 40, 100, "#78909c", "Almari Fail", 1],
      [140, 292, 270, 14, "#607d8b", "Barisan Loker"],
      [510, 292, 120, 14, "#607d8b", "Barisan Loker"],
      [710, 292, 100, 14, "#607d8b", "Barisan Loker"],
      [150, 292, 34, 14, "#455a64", "Loker 1", 1],
      [250, 292, 34, 14, "#455a64", "Loker 2", 1],
      [350, 292, 34, 14, "#455a64", "Loker 3", 1],
      [560, 292, 34, 14, "#455a64", "Loker 4", 1],
      [140, 362, 150, 18, "#6d4c41", "Rak Buku"],
      [140, 420, 160, 18, "#6d4c41", "Rak Buku"],
      [170, 510, 110, 40, "#a0642d", "Meja Baca", 1],
      [340, 510, 110, 40, "#a0642d", "Meja Baca", 1],
      [680, 358, 160, 12, "#eceff1", "Papan Putih"],
      [560, 440, 260, 70, "#5d4037", "Meja Mesyuarat", 1],
      [800, 390, 60, 40, "#7b1fa2", "Almari Uniform"],
    ]),
  },
  {
    walls: SHL.concat(LWL, [
      [440, 72, 12, 208],
      [720, 72, 12, 208],
      [120, 280, 140, 12],
      [330, 280, 230, 12],
      [620, 280, 160, 12],
      [840, 280, 40, 12],
    ]).map(R),
    doors: [
      [260, 280, 70, 12],
      [560, 280, 60, 12],
      [780, 280, 60, 12],
    ]
      .concat(LDR)
      .map(R),
    rooms: [
      [132, 280, 736, 72, "#cfc5b4", "KORIDOR 2F"],
      [132, 72, 308, 208, "#d9e4c4", "KELAS 5 BESTARI"],
      [452, 72, 268, 208, "#c7e3ea", "MAKMAL SAINS"],
      [732, 72, 136, 208, "#d7ccc8", "STOR SUKAN"],
      [132, 352, 368, 236, "#e0e0e0", "BILIK KOMPUTER"],
      [512, 352, 356, 236, "#f3e0b0", "KELAS 4 DINAMIK"],
    ],
    F: mk(
      [
        [150, 72, 200, 14, "#2e4a3a", "Papan Hitam"],
        [290, 86, 30, 12, "#ececec", "Pemadam Papan Hitam"],
        [190, 98, 80, 28, "#a0642d", "Meja Guru", 1],
        [215, 130, 28, 24, "#6b4a2f", "Kerusi Guru"],
      ].concat(
        DK([150, 210, 340, 390], [200, 250]),
        [
          [460, 72, 250, 22, "#6d4c41", "Rak Bahan Kimia"],
          [480, 150, 70, 34, "#b0bec5", "Meja Eksperimen"],
          [600, 150, 70, 34, "#b0bec5", "Meja Eksperimen"],
          [480, 215, 70, 34, "#b0bec5", "Meja Eksperimen"],
          [600, 215, 70, 34, "#b0bec5", "Meja Eksperimen"],
          [742, 72, 118, 22, "#6d4c41", "Rak Sukan"],
          [816, 205, 44, 66, "#795548", "Rak Alatan"],
          [742, 130, 40, 40, "#c8a165", "Kotak Sukan", 1],
          [150, 380, 150, 24, "#455a64", "Meja Komputer"],
          [400, 380, 80, 24, "#455a64", "Meja Komputer"],
          [150, 470, 330, 24, "#455a64", "Meja Komputer"],
        ],
        DK([540, 640, 740], [400, 470]),
      ),
    ),
  },
];
FLS.forEach((f) => (f.base = f.walls.concat(f.F)));
const S_ = (n, f) => FLS[f].F.find((x) => x.n == n);
const WPS = [
  [260, 316, 0],
  [250, 175, 0],
  [480, 150, 0],
  [600, 316, 0],
  [610, 125, 0],
  [620, 316, 0],
  [450, 440, 0],
  [300, 450, 0],
  [838, 316, 0],
  [838, 316, 1],
  [700, 316, 1],
  [470, 316, 1],
  [330, 168, 1],
  [470, 316, 1],
  [160, 316, 1],
  [160, 316, 2],
  [250, 316, 2],
  [330, 170, 2],
  [250, 316, 2],
  [560, 200, 2],
  [590, 316, 2],
  [790, 190, 2],
  [780, 316, 2],
  [838, 316, 2],
  [838, 316, 1],
  [838, 316, 0],
].map((a) => ({ x: a[0], y: a[1], f: a[2], g: 0 }));
const PWP = [
  [200, 316],
  [330, 316],
  [470, 316],
  [620, 316],
  [760, 316],
  [400, 316],
].map((a) => ({ x: a[0], y: a[1] }));

const fn = (n, f = 0) => FL[f].F.find((x) => x.n == n);
let base = FL[0].base;
function setF(n) {
  ({ walls, doors, rooms, F, base, bl } = FL[n]);
}
const pranks = [
  {
    item: "Sos Cili Ekstra Pedas",
    place: "Letak sos dalam Cawan Kopi",
    tag: "Sos Cili → Cawan Kopi Cikgu",
    tr: fn("Meja Makan"),
    sh: fn("Rak Dapur"),
    ix: 600,
    iy: 90,
    wx: 765,
    wy: 252,
    ic: "🌶️",
    txt: "PEDASSS!! 🔥",
    em: "🥵",
  },
  {
    item: "Gam Gajah",
    place: "Sapu gam pada sofa",
    tag: "Gam Gajah → Sofa Kegemaran",
    tr: fn("Sofa Kegemaran"),
    sh: fn("Rak Stor"),
    ix: 815,
    iy: 378,
    wx: 225,
    wy: 507,
    ic: "🧴",
    txt: "ALAMAK MELEKAT!! 😱",
    em: "😵",
  },
  {
    item: "Sabun Licin",
    place: "Letak sabun di lantai",
    tag: "Sabun Licin → Lantai Bilik Air",
    tr: { x: 400, y: 150, w: 110, h: 120 },
    sh: fn("Meja Solek"),
    ix: 272,
    iy: 88,
    wx: 450,
    wy: 190,
    ic: "🧼",
    txt: "ADUHHH LICIN!! 💫",
    em: "🤕",
  },
  {
    item: "Semburan Bau Busuk",
    place: "Tukar dengan Minyak Wangi Cikgu",
    tag: "Bau Busuk → Minyak Wangi (Bilik Solek T2)",
    tr: fn("Meja Solek", 1),
    sh: fn("Rak Lorong", 1),
    ix: 490,
    iy: 322,
    wx: 230,
    wy: 140,
    ic: "💨",
    txt: "BUSUKNYAAA!! 🤢",
    em: "🤢",
    fl: 1,
    sf: 1,
  },
  {
    item: "Sarang Tebuan",
    place: "Sorok dalam Kotak Hadiah",
    tag: "Sarang Tebuan → Kotak Hadiah (Bilik Piala)",
    tr: fn("Kotak Hadiah", 1),
    sh: fn("Rak Balkoni", 1),
    ix: 220,
    iy: 508,
    wx: 565,
    wy: 222,
    ic: "🐝",
    txt: "TOLONG TEBUAN!! 🐝😱",
    em: "😱",
    fl: 1,
    sf: 1,
  },
];
pranks.push(
  {
    item: "Kotak Paku Tekan",
    place: "Letak Paku Tekan atas Kerusi Guru",
    tag: "Paku Tekan → Kerusi Guru (Kelas 5 Bestari 2F)",
    tr: S_("Kerusi Guru", 2),
    sh: S_("Rak Alat Tulis", 1),
    ix: 240,
    iy: 108,
    wx: 250,
    wy: 170,
    ic: "📌",
    txt: "ADUHHH TAJAM!! 📌😱",
    em: "😖",
    fl: 2,
    sf: 1,
  },
  {
    item: "Serbuk Cili Padi",
    place: "Tabur pada Pinggan Kuih Cikgu",
    tag: "Serbuk Cili → Pinggan Kuih (Kantin GF)",
    tr: S_("Pinggan Kuih Cikgu Salmah", 0),
    sh: S_("Rak Dapur Kantin", 0),
    ix: 625,
    iy: 112,
    wx: 480,
    wy: 150,
    ic: "🌶️",
    txt: "AIRRR MANA AIRRR!! 🥟🔥",
    em: "🥵",
    fl: 0,
    sf: 0,
  },
  {
    item: "Serbuk Kimia Berbuih",
    place: "Sapu pada Pemadam Papan Hitam",
    tag: "Serbuk Berbuih → Pemadam (Kelas 5 Bestari 2F)",
    tr: S_("Pemadam Papan Hitam", 2),
    sh: S_("Rak Bahan Kimia", 2),
    ix: 585,
    iy: 112,
    wx: 305,
    wy: 115,
    ic: "🧪",
    txt: "APA BENDA NI?! 🫧😵",
    em: "😵",
    fl: 2,
    sf: 2,
  },
  {
    item: "Cip Pengubah Suara",
    place: "Pasang Cip pada Mikrofon Pengumuman",
    tag: "Cip Suara → Mikrofon (Bilik Guru 1F)",
    tr: S_("Mikrofon Pengumuman", 1),
    sh: S_("Rak Alatan", 2),
    ix: 838,
    iy: 240,
    wx: 520,
    wy: 170,
    ic: "💾",
    txt: "KENAPA SUARA AKU MACAM NI?! 🐿️📢",
    em: "🐿️",
    fl: 1,
    sf: 2,
  },
  {
    item: "Rotan Mainan Itik",
    place: "Tukar Rotan Keramat dengan Rotan Itik",
    tag: "Rotan Itik → Rotan Keramat (Bilik Disiplin 1F)",
    tr: S_("Rotan Keramat", 1),
    sh: S_("Rak Sukan", 2),
    ix: 800,
    iy: 112,
    wx: 710,
    wy: 150,
    ic: "🦆",
    txt: "SIAPA TUKAR ROTAN AKU?! 🦆💢",
    em: "😡",
    fl: 1,
    sf: 2,
  },
);
pranks.forEach((p) => {
  p.fl = p.fl || 0;
  p.sf = p.sf || 0;
});
const WPall = [
  [260, 316],
  [280, 200],
  [260, 316],
  [450, 316],
  [450, 190, 2],
  [450, 316],
  [600, 316],
  [765, 252, 0],
  [600, 316],
  [730, 316],
  [740, 430],
  [730, 316],
  [360, 390],
  [225, 507, 1],
  [360, 420],
].map((a) => ({ x: a[0], y: a[1], p: a[2] }));
WPall.forEach((w) => (w.f = 0));
let WP = WPall;
[
  [600, 316, 0],
  [838, 316, 0],
  [838, 316, 1],
  [700, 316, 1],
  [330, 316, 1],
  [330, 230, 1],
  [230, 140, 1],
  [330, 230, 1],
  [330, 316, 1],
  [630, 316, 1],
  [630, 230, 1],
  [565, 222, 1],
  [630, 230, 1],
  [630, 316, 1],
  [415, 316, 1],
  [415, 420, 1],
  [220, 470, 1],
  [415, 420, 1],
  [415, 316, 1],
  [838, 316, 1],
  [838, 316, 0],
].forEach((a) => WPall.push({ x: a[0], y: a[1], f: a[2] }));
const WP0 = WPall.filter((w) => !w.f);
/* ===== PATHFINDING (grid 10px) ===== */
const GW = 100,
  GH = 70,
  DX = [1, -1, 0, 0, 1, 1, -1, -1],
  DY = [0, 0, 1, -1, 1, -1, 1, -1];
let bl;
FL.forEach((f) => {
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
FLS.forEach((f) => {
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
function nf(i, j) {
  if (!bl[j * GW + i]) return [i, j];
  for (let r = 1; r < 15; r++)
    for (let dj = -r; dj <= r; dj++)
      for (let di = -r; di <= r; di++) {
        const a = i + di,
          b = j + dj;
        if (a >= 0 && b >= 0 && a < GW && b < GH && !bl[b * GW + a]) return [a, b];
      }
  return [i, j];
}
function path(sx, sy, tx, ty) {
  const [si, sj] = nf(cl((sx / 10) | 0, 0, 99), cl((sy / 10) | 0, 0, 69)),
    [ti, tj] = nf(cl((tx / 10) | 0, 0, 99), cl((ty / 10) | 0, 0, 69)),
    par = new Int32Array(GW * GH).fill(-2),
    q = [sj * GW + si];
  par[q[0]] = -1;
  for (let h = 0; h < q.length; h++) {
    const c = q[h];
    if (c == tj * GW + ti) break;
    const ci = c % GW,
      cj = (c / GW) | 0;
    for (let d = 0; d < 8; d++) {
      const a = ci + DX[d],
        b = cj + DY[d];
      if (a < 0 || b < 0 || a >= GW || b >= GH) continue;
      const n = b * GW + a;
      if (par[n] != -2 || bl[n]) continue;
      if (d > 3 && (bl[cj * GW + a] || bl[b * GW + ci])) continue;
      par[n] = c;
      q.push(n);
    }
  }
  const o = [];
  let c = tj * GW + ti;
  if (par[c] == -2) return o;
  while (c != -1) {
    o.push({ x: (c % GW) * 10 + 5, y: ((c / GW) | 0) * 10 + 5 });
    c = par[c];
  }
  o.reverse();
  while (o.length > 1 && D(o[0].x - sx, o[0].y - sy) < 13) o.shift();
  return o;
}
/* ===== FIZIK / LOS ===== */
/* senarai dinding+pintu tertutup dicache: dulu dicipta semula (concat+filter) pada setiap ray/los/hit */
const _cs = { a: null, d: null, la: -1, ld: -1, m1: -1, m2: -1, r: null },
  _cw = { a: null, d: null, la: -1, ld: -1, m1: -1, m2: -1, r: null },
  _cached = (c, a) => {
    let m1 = 0,
      m2 = 0;
    for (let i = 0; i < doors.length; i++)
      if (!doors[i].open) {
        m1 += i + 1;
        m2 += (i + 1) * (i + 1);
      }
    if (c.r && c.a === a && c.d === doors && c.la === a.length && c.ld === doors.length && c.m1 === m1 && c.m2 === m2)
      return c.r;
    c.a = a;
    c.d = doors;
    c.la = a.length;
    c.ld = doors.length;
    c.m1 = m1;
    c.m2 = m2;
    return (c.r = a.concat(doors.filter((d) => !d.open)));
  };
const solids = () => _cached(_cs, base),
  wallR = () => _cached(_cw, walls);
const hit = (x, y, r) => solids().some((b) => D(x - cl(x, b.x, b.x + b.w), y - cl(y, b.y, b.y + b.h)) < r);
const pin = (x, y, l) => l.some((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
function los(x1, y1, x2, y2) {
  const l = wallR(),
    n = (D(x2 - x1, y2 - y1) / 6) | 0;
  for (let i = 1; i < n; i++) if (pin(x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n, l)) return false;
  return true;
}
function ray(x, y, a, m) {
  const l = wallR(),
    c = Math.cos(a),
    s = Math.sin(a);
  let d = 0;
  while (d < m && !pin(x + c * d, y + s * d, l)) d += 6;
  return d;
}
const nearR = (r, m) => D(pl.x - cl(pl.x, r.x, r.x + r.w), pl.y - cl(pl.y, r.y, r.y + r.h)) < m;
/* ===== STATE ===== */
let lv = 0,
  tab = 0,
  Pg = null,
  cdn = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  hintT = 0,
  hm = 0,
  dif = 1,
  TCH = matchMedia("(pointer:coarse)").matches,
  esc = false,
  big = { t: 0, l: [] },
  fp = [],
  trn = { t: 0 },
  kd = [],
  ka = 0,
  arr = null,
  arrT = 0,
  det = 0,
  shk = 0,
  al = [],
  pk = [],
  fish = null,
  Kt,
  gx = 0,
  gy = 0,
  gr = false,
  pb = [],
  st = "menu",
  pl,
  T,
  rings,
  tm,
  msg = { t: 0, txt: "" },
  K = {},
  jx = 0,
  jy = 0,
  tcRun = false,
  hb = 0,
  winT = 0,
  fx = 0,
  NP = [];
const tufts = Array.from({ length: 110 }, () => [Math.random() * W, Math.random() * H]);
var hintN = 0;
function reset() {
  hintN = 0;
  xmReset();
  FL = lv >= 10 ? [FLN[MI(lv)]] : SS() ? FLS : FLH;
  FL.forEach((f) =>
    f.doors.forEach((d) => {
      d.open = false;
      d.cd = 0;
    }),
  );
  FLH[1].doors[1].lk = lv == 4;
  FLS[1].doors[1].lk = lv == 9;
  setF(0);
  hintT = 0;
  WP =
    lv >= 10
      ? LV[lv].wp.map((a) => ({ x: a[0], y: a[1], f: 0 }))
      : SS()
        ? WPS.filter((w) => !(lv == 9 && w.g))
        : lv >= 3
          ? WPall
          : WPall.filter((w) => w.x != 838);
  esc = false;
  big.t = 0;
  fp = [];
  trn = { t: 0 };
  shd = null;
  shCd = 0;
  ivCd = 0;
  kd = [0, 0, 0, 0];
  ka = lv == 4 || lv == 9 ? (Math.random() * 4) | 0 : -1;
  arr = null;
  arrT = 0;
  pranks.forEach((p) => {
    p.got = p.set = p.done = false;
  });
  Z = { n: 0, sk: 0, kk: 0, wc: 0, wt: 14 };
  if (lv >= 10) pranks[LV[lv].p].got = true;
  FLN.forEach((f) =>
    f.F.forEach((o) => {
      if (o.c0) o.c = o.c0;
    }),
  );
  pl = {
    va: -Math.PI / 2,
    inv: [],
    sel: 0,
    fl: 0,
    key: 0,
    x: 430,
    y: 655,
    item: null,
    hid: null,
    noise: 0,
    st: 0,
    rg: 0,
    gd: [],
    ps: 0,
    dg: 0,
  };
  if (shOn("b")) pl.gd.push("jam");
  if (shOn("n") && lv >= 2 && !XM()) pl.gd.push("ikan");
  if (shOn("v")) pl.iv = 4;
  T = {
    fl: 0,
    fw: 0,
    x: 260,
    y: 316,
    a: 0,
    st: "patrol",
    wp: 0,
    pth: [],
    wait: 1,
    seenT: 0,
    lostT: 0,
    last: { x: 260, y: 316 },
    rt: 0,
    ri: 0,
    look: 0,
    hearT: 0,
    rp: 0,
    sf: 0,
    hp: 0,
  };
  rings = [];
  tm = 0;
  winT = 0;
  det = 0;
  shk = 0;
  al = [];
  fish = null;
  pk = [
    { x: 280, y: 230, t: "jam" },
    { x: 560, y: 316, t: "jam" },
    { x: 620, y: 130, t: "ikan" },
    { x: 700, y: 440, t: "ikan" },
  ];
  if (lv < 2) pk = pk.filter((p) => p.t != "ikan");
  if (SS())
    pk = [
      { x: 250, y: 316, t: "jam" },
      { x: 620, y: 316, t: "jam" },
      { x: 560, y: 450, t: "jam" },
    ];
  if (lv >= 10) pk = LV[lv].pk.map((a) => ({ x: a[0], y: a[1], t: "jam" }));
  Pg = lv >= 7 && lv < 10 ? { x: 600, y: 316, a: 0, pth: [], wait: 1, dis: 0, al: 0, cd: 0, f: 1 } : null;
  NP = lv >= 10 ? mkZ() : SS() ? mkNP() : [];
  Kt = { x: 640, y: 200, pth: [], wait: 1, dis: 0, al: 0, cd: 0 };
  if (lv >= 10) {
    const v = LV[lv];
    pl.x = v.px;
    pl.y = v.py;
    pl.va = v.pa;
    T.x = v.tx;
    T.y = v.ty;
    T.last = { x: v.tx, y: v.ty };
    GATE = v.g;
  } else GATE = GT0;
  st = "play";
  toast(LN(lv) + ": " + LV[lv].n);
}
const toast = (t) => (msg = { t: 3, txt: t });
/* V17: level Suara Kartun (tupai) - radius pandangan guru diperkecil supaya 3 bintang boleh dicapai */
const gR = (n) => (lv == 7 ? (n.w ? 85 : 110) : n.w ? 170 : 210);
const gt = (x, y) => {
    T.pth = path(T.x, T.y, x, y);
  },
  gw = () => {
    while (WP[T.wp].f != T.fl) T.wp = (T.wp + 1) % WP.length;
    gt(WP[T.wp].x, WP[T.wp].y);
  };
function lose() {
  if (DEV.on && DEV.god) {
    pl.iv = 2.5;
    T.st = "patrol";
    T.seenT = 0;
    T.pth = [];
    T.wait = 1;
    toast("🛡 Mod Tuhan: tangkapan diabaikan");
    return;
  }
  st = "lose";
  shk = 20;
  tone(400, 0.8, "sawtooth", 0.2, 80);
  setTimeout(() => tone(300, 0.6, "square", 0.1, 60), 300);
}
function pick(i) {
  if (pl.inv.length + pl.gd.length >= 5) {
    toast("Inventori penuh! (5 slot)");
    return;
  }
  pl.inv.push(i);
  pl.item = i;
  pranks[i].got = true;
  tone(600, 0.12, "triangle", 0.2, 900);
  toast("Dapat: " + pranks[i].item + " " + pranks[i].ic);
}
function place(i) {
  const p = pranks[i];
  p.set = true;
  pl.ps = 1.4;
  pl.item = null;
  pl.inv = pl.inv.filter((t) => t !== i);
  pl.sel = 0;
  tone(300, 0.2, "square", 0.15, 500);
  nz(0.15, 0.2, 800);
  T.pr = { x: p.wx, y: p.wy, f: p.fl };
  T.pt = 0;
  toast("Perangkap dipasang! Cikgu menuju ke sini — sedia LARI ke Pintu Pagar! 🏃");
}
function tog(o) {
  if (o.cd > 0) return;
  if (o.lk) {
    if (pl.key == 1) {
      o.cd = 0.4;
      o.lk = false;
      o.open = true;
      pl.key = 2;
      pl.inv = pl.inv.filter((t) => t != "key");
      tone(700, 0.2, "triangle", 0.2, 1200);
      toast(SS() ? "Klik! Bilik Disiplin terbuka 🔓" : "Klik! Pintu Bilik Piala terbuka 🔓");
    } else {
      tone(120, 0.2, "square", 0.12);
      toast(
        SS()
          ? "Berkunci! Cari Kunci Bilik Disiplin 🔑 (dalam Loker Koridor 1F)"
          : "Berkunci! Cari Kunci Emas 🔑 (laci/meja di Tingkat 1)",
      );
    }
    return;
  }
  if (o.open) {
    const ps = (e) => {
        if (D(e.x - cl(e.x, o.x, o.x + o.w), e.y - cl(e.y, o.y, o.y + o.h)) < 16) {
          if (o.w >= o.h) e.y = e.y < o.y + o.h / 2 ? o.y - 12 : o.y + o.h + 12;
          else e.x = e.x < o.x + o.w / 2 ? o.x - 12 : o.x + o.w + 12;
          return 1;
        }
      },
      a = ps(pl),
      b = T.fl == pl.fl && ps(T);
    if (a || b) {
      tone(160, 0.12, "square", 0.12, 80);
    }
  }
  o.cd = 0.4;
  o.open = !o.open;
  tone(o.open ? 200 : 130, 0.15, "square", 0.1, 90);
}
const DRN = ["Meja Kerja", "Meja Solek", "Meja Kopi", "Meja Makan"],
  DRNS = ["Loker 1", "Loker 2", "Loker 3", "Loker 4"],
  KL = () => lv == 4 || lv == 9,
  KF = () => (SS() ? 1 : 0),
  DRNC = () => (SS() ? DRNS : DRN);
function drw(i) {
  kd[i] = 1;
  tone(260, 0.12, "square", 0.1, 180);
  if (ka == i) {
    pl.key = 1;
    pl.inv.push("key");
    tone(900, 0.15, "triangle", 0.2, 1400);
    toast(
      SS()
        ? "Jumpa KUNCI BILIK DISIPLIN! 🔑 Ambil Rotan Itik di Stor Sukan (2F), kemudian buka Bilik Disiplin (1F)"
        : "Jumpa KUNCI EMAS! 🔑 Cuba pintu Bilik Piala di Tingkat 2",
    );
  } else
    toast(
      SS()
        ? "Loker kosong... cuba loker lain"
        : i
          ? "Laci kosong... cuba tempat lain"
          : "Atas meja kerja tiada apa-apa",
    );
}
function stairs(to, x, y) {
  if (trn.t > 0) return;
  if (T.st == "kejar" && T.fl == pl.fl) T.fw = 9;
  trn = { t: 0.6, to, d: 0, x, y };
  tone(330, 0.25, "triangle", 0.12, 520);
}
function getAct() {
  if (pl.hid || trn.t > 0) return null;
  if (lv >= 10) {
    const a = getX();
    if (a) return a;
  }
  if (pl.item != null) {
    const p = pranks[pl.item];
    if (!p.set && p.fl == pl.fl && nearR(p.tr, 26)) return { l: p.place, f: () => place(pl.item) };
  }
  for (const i of [LV[lv].p]) {
    const p = pranks[i];
    if (!p.got && !p.set && p.sf == pl.fl && nearR(p.sh, 26)) return { l: "Ambil " + p.item, f: () => pick(i) };
  }
  if (KL() && pl.fl == KF() && !pl.key) {
    const N = DRNC();
    for (let i = 0; i < 4; i++)
      if (!kd[i] && nearR(fn(N[i], KF()), 24))
        return { l: SS() ? "Buka " + N[i] : i ? "Buka laci " + N[i] : "Periksa atas Meja Kerja", f: () => drw(i) };
  }
  if (SS() && pl.fl == 1 && !(pl.dg > 0) && nearR(S_("Almari Uniform", 1), 26))
    return {
      l: "Pakai uniform pelajar (menyamar 25 saat)",
      f: () => {
        pl.dg = 25;
        tone(700, 0.2, "triangle", 0.2, 1100);
        toast("Awak kini menyamar jadi pelajar! 🧑‍🎓 25 saat");
      },
    };
  if (SS()) {
    const s = STRS.find((s) => nearR(s, 16));
    if (s) {
      const to = pl.fl == 0 ? 1 : pl.fl == 2 ? 1 : pl.y < 316 ? 2 : 0;
      return {
        l: (to > pl.fl ? "Naik" : "Turun") + " ke " + FNm()[to] + " (" + s.n + ")",
        f: () => stairs(to, s.x + 24, to > pl.fl ? 322 : 310),
      };
    }
  }
  if (lv < 5 && nearR(STR, 16))
    return {
      l: pl.fl ? "Turun tangga ke Tingkat 1" : "Naik tangga ke Tingkat 2",
      f: () => stairs(1 - pl.fl, 838, 316),
    };
  for (const o of doors)
    if (nearR(o, 34))
      return {
        l: o.lk
          ? pl.key == 1
            ? "Guna " + KY() + " buka pintu"
            : "Cuba buka pintu 🔒"
          : (o.open ? "Tutup" : "Buka") + " pintu",
        f: () => tog(o),
      };
  return null;
}
const act = () => {
  if (st != "play") return;
  const a = getAct();
  if (a) a.f();
};
function hide() {
  if (st != "play" || trn.t > 0) return;
  if (pl.hid) {
    const f = pl.hid,
      cx = f.x + f.w / 2,
      cy = f.y + f.h / 2;
    const cands = [
        [cx, f.y + f.h + 14],
        [cx, f.y - 14],
        [f.x - 14, cy],
        [f.x + f.w + 14, cy],
        [f.x - 14, f.y - 14],
        [f.x + f.w + 14, f.y - 14],
        [f.x - 14, f.y + f.h + 14],
        [f.x + f.w + 14, f.y + f.h + 14],
      ].filter(([x, y]) => !hit(x, y, 9)),
      open_ = (x0, y0) => {
        const seen = new Set([x0 + "," + y0]),
          q = [[x0, y0]];
        let n = 0;
        while (q.length && n++ < 2500) {
          const [x, y] = q.pop();
          if (D(x - x0, y - y0) > 80) return true;
          for (const [dx, dy] of [
            [6, 0],
            [-6, 0],
            [0, 6],
            [0, -6],
          ]) {
            const nx = x + dx,
              ny = y + dy,
              k = nx + "," + ny;
            if (nx < 8 || ny < 8 || nx > W - 8 || ny > H - 8 || seen.has(k) || hit(nx, ny, 9)) continue;
            seen.add(k);
            q.push([nx, ny]);
          }
        }
        return false;
      };
    const ok = cands.find(([x, y]) => open_(x, y)) || cands[0];
    if (ok) {
      pl.x = ok[0];
      pl.y = ok[1];
      pl.hid = null;
      return;
    }
    return;
  }
  const f = F.find((f) => f.hide && nearR(f, 30));
  if (!f) return;
  if (esc) {
    toast("Cikgu sedang AMUK! Tak boleh sorok — LARI! 🏃");
    return;
  }
  if (T.st == "kejar" && D(T.x - pl.x, T.y - pl.y) < 170) {
    toast("Terlambat! Cikgu nampak awak! 😱");
    return;
  }
  pl.hid = f;
  pl.x = f.x + f.w / 2;
  pl.y = f.y + f.h / 2;
  tone(250, 0.15, "sine", 0.15, 120);
}
const pause = () => {
  if (st == "play") st = "pause";
  else if (st == "pause") st = "play";
};
