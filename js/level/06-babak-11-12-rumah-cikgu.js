/* ===== BABAK 11: EPILOG — MAJLIS PERPISAHAN CIKGU SALMAH (Level 62-64) ===== */
[
  T0("Lilin Percikan Ajaib", "✨", {
    wx: 385,
    wy: 160,
    txt: "SIAPA LETAK LILIN PERCIKAN PADA TROFI AKU?! ✨🏆😱",
    em: "😱",
    re: "🏆",
  }),
  T0("Pengubah Suara Ayam", "🐔", {
    wx: 515,
    wy: 160,
    txt: "KENAPA SUARA AKU MACAM AYAM?! KOK-KOK-KOK!! 🐔🎤😳",
    em: "😳",
    re: "🐔",
  }),
  T0("Cermin Ketawa Mini", "🪞", { wx: 627, wy: 160, txt: "SILAU!! CERMIN APA NI?! 🪞✨😵", em: "😵", re: "🪞" }),
].forEach((p, i) => {
  pranks[62 + i] = p;
});
[
  {
    ...B10,
    tx: 385,
    ty: 160,
    no: "Babak 11: Level 1",
    n: "Trofi Berpercikan",
    p: 62,
    ic: "✨",
    fc: "😄",
    story:
      'Majlis Perpisahan Cikgu Salmah di Dewan Besar! Semua orang bertepuk tangan sambil Cikgu memeluk Trofi Guru Disiplin Paling Garang kesayangannya. Di belakang pentas, ada lilin percikan ajaib yang sedang menunggu giliran untuk "menyerikan" majlis.',
    storyA:
      "Majlis Perpisahan Cikgu Salmah yang sayu tapi meriah! Cikgu yang baik hati memeluk trofi kesayangannya sambil berterima kasih kepada semua. Jom kejutkan beliau dengan lilin percikan ajaib!",
    obj: "Ambil Lilin Percikan Ajaib di Meja Ucapan Belakang Pentas → letak pada Trofi Guru Disiplin Paling Garang → sorok (Q) & tunggu Cikgu datang → lari!",
    s: [
      stp("Ambil Lilin Percikan Ajaib", z10("Meja Ucapan Belakang Pentas"), "✨", () =>
        zp("Lilin Percikan Ajaib", "✨"),
      ),
      stp("Letak pada Trofi Guru Disiplin Paling Garang", z10("Trofi Guru Disiplin Paling Garang"), "🏆", () => {
        zr();
        place(62);
        toast("Lilin dah dinyalakan di trofi! ✨ Sorok (Q) & tunggu Cikgu tiup!");
      }),
    ],
  },
  {
    ...B10,
    tx: 515,
    ty: 160,
    no: "Babak 11: Level 2",
    n: "Suara Ayam Rostrum",
    p: 63,
    ic: "🐔",
    fc: "😏",
    story:
      "Tiba masa ucapan terakhir! Cikgu Salmah berdiri di Rostrum Pentas dengan skrip ucapan sepanjang tiga muka surat dan mikrofon kesayangan. Di Meja Teknikal Audio, ada alat pengubah suara yang sangat... kreatif.",
    storyA:
      "Tiba masa ucapan terima kasih! Cikgu Salmah yang lembut bersedia dengan mikrofon di Rostrum Pentas. Jom beri sedikit warna pada suaranya!",
    obj: "Ambil Pengubah Suara Ayam di Meja Teknikal Audio → pasang pada Rostrum Pentas → sorok (Q) & tunggu Cikgu berucap → lari!",
    s: [
      stp("Ambil Pengubah Suara Ayam", z10("Meja Teknikal Audio"), "🐔", () => zp("Pengubah Suara Ayam", "🐔")),
      stp("Pasang pada Rostrum Pentas", z10("Rostrum Pentas"), "🎤", () => {
        zr();
        place(63);
        toast("Pengubah suara dah dipasang! 🐔 Sorok (Q) & tunggu Cikgu berucap!");
      }),
    ],
  },
  {
    ...B10,
    tx: 627,
    ty: 160,
    no: "Babak 11: Level 3",
    n: "Lampu Sorot Silau",
    p: 64,
    ic: "🪞",
    fc: "😎",
    story:
      "Penutup Epilog! Majlis ditutup dengan upacara menyerahkan kenang-kenangan di bawah Lampu Sorot Pentas. Dalam Rak Penapis & Gear Lampu, ada cermin ketawa kecil yang sudah lama menunggu peluang untuk bersinar.",
    storyA:
      "Penutup Epilog! Cikgu Salmah yang manis menerima kenang-kenangan di bawah Lampu Sorot Pentas. Jom tambah sedikit kilauan istimewa untuk beliau!",
    obj: "Ambil Cermin Ketawa Mini di Rak Penapis & Gear Lampu → pasang pada Lampu Sorot Pentas → sorok (Q) & tunggu Cikgu bergambar → lari!",
    s: [
      stp("Ambil Cermin Ketawa Mini", z10("Rak Penapis & Gear Lampu"), "🪞", () => zp("Cermin Ketawa Mini", "🪞")),
      stp("Pasang pada Lampu Sorot Pentas", z10("Lampu Sorot Pentas"), "💡", () => {
        zr();
        place(64);
        toast("Cermin dah dipasang di lampu! 🪞 Sorok (Q) & tunggu Cikgu silau!");
      }),
    ],
  },
].forEach((v, i) => {
  LV[62 + i] = v;
});

/* ===== BABAK 12: ADVANCE (Level 66-70) — Dewan Besar, tiada NPC, Cikgu lebih laju ===== */
[
  T0("Siren Dewan Berantai", "🚨", {
    wx: 500,
    wy: 165,
    txt: "SIREN APA NI?! DEWAN NI BERGEMA!! 🚨📢😱",
    em: "😱",
    re: "🚨",
  }),
  T0("Hujan Konfeti Awal", "🎊", {
    wx: 500,
    wy: 165,
    txt: "BELUM MASA LAGI!! KONFETI DAH JATUH!! 🎊😳",
    em: "😳",
    re: "🎊",
  }),
  T0("Karpet Licin Bertabur Bedak", "🛼", {
    wx: 500,
    wy: 400,
    txt: "AAAAA! KARPET NI LICIN GILA!! 🛼😵",
    em: "😵",
    re: "🛼",
  }),
  T0("Disko Lampu Sorot", "🪩", { wx: 627, wy: 160, txt: "LAMPU NI DAH JADI DISKO!! 🪩🕺😵", em: "😵", re: "🪩" }),
  T0("Trofi Muktamad Bersuara", "🏆", {
    wx: 385,
    wy: 160,
    txt: "TROFI AKU... BERNYANYI & BERPERCIK?! 🏆🎤✨😱",
    em: "😱",
    re: "🏆",
  }),
].forEach((p, i) => {
  pranks[65 + i] = p;
});
const ADV = (o) => ({ ...B10, np: () => [], adv: 1, px: 500, py: 640, ...o }),
  pk3 = (n, ic, z) => stp("Ambil " + n, z10(z), ic, () => zp(n, ic)),
  pl3 = (z, ic, p, m) =>
    stp(z[0], z10(z[1]), ic, () => {
      zr();
      place(p);
      toast(m);
    });
[
  ADV({
    tx: 500,
    ty: 165,
    no: "Babak 12: Level 1",
    n: "Siren Berantai",
    p: 65,
    ic: "🚨",
    fc: "😤",
    story:
      "Advance! Dewan Besar kosong tanpa sesiapa, tapi Cikgu Salmah meronda lebih laju dan lebih peka. Kumpul dua alat bunyi dari dua sudut berlainan untuk satu siren besar.",
    storyA: "Advance! Dewan sunyi dan Cikgu Salmah lebih peka. Gabungkan dua alat bunyi untuk kejutan siren.",
    obj: "Ambil Jam Loceng di Meja Ucapan Belakang Pentas → ambil Pembesar Suara di Meja Teknikal Audio → pasang pada Rostrum Pentas → sorok (Q) → lari!",
    s: [
      pk3("Jam Loceng Besar", "⏰", "Meja Ucapan Belakang Pentas"),
      pk3("Pembesar Suara", "📢", "Meja Teknikal Audio"),
      pl3(["Pasang pada Rostrum Pentas", "Rostrum Pentas"], "🎤", 65, "Siren dipasang! 🚨 Sorok (Q) & tunggu Cikgu!"),
    ],
  }),
  ADV({
    tx: 500,
    ty: 165,
    no: "Babak 12: Level 2",
    n: "Hujan Konfeti Awal",
    p: 66,
    ic: "🎊",
    fc: "😠",
    story:
      "Konfeti sepatutnya jatuh hujung majlis. Hari ini ia jatuh awal. Ambil pemicu dan konfeti dari dua bilik belakang pentas yang berjauhan.",
    storyA: "Konfeti hujan lebih awal sebagai kejutan manis untuk Cikgu.",
    obj: "Ambil Tali Pemicu di Rak Tali Belon Gergasi → ambil Konfeti di Peti Loket Cahaya → pasang pada Jaring Belon & Konfeti Siling → sorok (Q) → lari!",
    s: [
      pk3("Tali Pemicu", "🪢", "Rak Tali Belon Gergasi"),
      pk3("Konfeti Tambahan", "🎊", "Peti Loket Cahaya"),
      pl3(
        ["Pasang pada Jaring Siling", "Jaring Belon & Konfeti Siling"],
        "🎈",
        66,
        "Jaring siap dipasang! 🎊 Sorok (Q) & tunggu Cikgu!",
      ),
    ],
  }),
  ADV({
    tx: 500,
    ty: 400,
    no: "Babak 12: Level 3",
    n: "Karpet Licin VIP",
    p: 67,
    ic: "🛼",
    fc: "😡",
    story:
      "Karpet Merah Laluan VIP ialah laluan kegemaran Cikgu. Pengilat ada di stor jauh di sudut bawah, bedak pula di belakang pentas. Larian jauh dan Cikgu meronda!",
    storyA: "Karpet Merah jadi gelanggang luncur mini untuk Cikgu.",
    obj: "Ambil Pengilat di Rak Pengilat Lantai → ambil Bedak di Peti Loket Cahaya → tabur pada Karpet Merah Laluan VIP → sorok (Q) → lari!",
    s: [
      pk3("Pengilat Ekstra Licin", "🧴", "Rak Pengilat Lantai"),
      pk3("Bedak Tabur", "🧂", "Peti Loket Cahaya"),
      pl3(
        ["Tabur pada Karpet Merah", "Karpet Merah Laluan VIP"],
        "🛼",
        67,
        "Karpet dah licin! 🛼 Sorok (Q) & tunggu Cikgu lalu!",
      ),
    ],
  }),
  ADV({
    tx: 627,
    ty: 160,
    no: "Babak 12: Level 4",
    n: "Disko Lampu Sorot",
    p: 68,
    ic: "🪩",
    fc: "😎",
    story: "Bilik kawalan lampu ada semua yang diperlukan, tapi Cikgu menjaga pentas dengan rapat. Cepat dan senyap!",
    storyA: "Lampu sorot ditukar jadi lampu disko untuk Cikgu menari.",
    obj: "Ambil Penapis Warna di Rak Penapis & Gear Lampu → ambil Bola Cermin di Peti Loket Cahaya → pasang pada Lampu Sorot Pentas → sorok (Q) → lari!",
    s: [
      pk3("Penapis Warna Disko", "🎛️", "Rak Penapis & Gear Lampu"),
      pk3("Bola Cermin Mini", "🪩", "Peti Loket Cahaya"),
      pl3(
        ["Pasang pada Lampu Sorot Pentas", "Lampu Sorot Pentas"],
        "💡",
        68,
        "Lampu dah jadi disko! 🪩 Sorok (Q) & tunggu Cikgu!",
      ),
    ],
  }),
  ADV({
    tx: 385,
    ty: 160,
    no: "Babak 12: Level 5",
    n: "Trofi Muktamad",
    p: 69,
    ic: "🏆",
    fc: "😈",
    story:
      "Cabaran terakhir Advance! Tiga alat dari tiga sudut dewan dikumpul untuk satu trofi yang bernyanyi dan berpercik. Satu silap, Cikgu terus nampak.",
    storyA: "Kejutan terakhir: trofi yang menyanyi dan berpercik untuk Cikgu.",
    obj: "Ambil Pita Rakaman di Meja Ucapan → Pembesar Suara di Meja Teknikal Audio → Lilin Percikan di Peti Loket Cahaya → pasang pada Trofi Guru Disiplin → sorok (Q) → lari!",
    s: [
      pk3("Pita Rakaman Lagu", "🎙️", "Meja Ucapan Belakang Pentas"),
      pk3("Pembesar Suara Mini", "📢", "Meja Teknikal Audio"),
      pk3("Lilin Percikan", "✨", "Peti Loket Cahaya"),
      pl3(
        ["Pasang pada Trofi Guru Disiplin", "Trofi Guru Disiplin Paling Garang"],
        "🏆",
        69,
        "Trofi dah bersedia! 🏆 Sorok (Q) & tunggu Cikgu!",
      ),
    ],
  }),
].forEach((v, i) => {
  LV[65 + i] = v;
});
const _uAdv = updT;
updT = function (dt) {
  _uAdv(lv >= 65 && lv <= 69 ? dt * 1.2 : dt);
};
/* ===== BABAK KHAS: RUMAH CIKGU SALMAH — TINGKAT BAWAH (Level 72, kunci selepas Babak 12) =====
   Peta = draf pengguna (rumah_gf.js) di bawah, tidak diubah. Pelarasan game diasingkan dalam RH_* supaya mudah ubah/buang. */
(function () {
  const T = 12,
    W = [],
    DG = [];
  const H = (y, a, b, g = []) => {
    let s = a;
    [...g]
      .sort((p, q) => p[0] - q[0])
      .forEach(([x1, x2]) => {
        DG.push([x1, y, x2 - x1, T, "h"]);
        if (x1 > s) W.push([s, y, x1 - s, T]);
        s = x2;
      });
    if (b > s) W.push([s, y, b - s, T]);
  };
  const V = (x, a, b, g = []) => {
    let s = a;
    [...g]
      .sort((p, q) => p[0] - q[0])
      .forEach(([y1, y2]) => {
        DG.push([x, y1, T, y2 - y1, "v"]);
        if (y1 > s) W.push([x, s, T, y1 - s]);
        s = y2;
      });
    if (b > s) W.push([x, s, T, b - s]);
  };
  H(40, 20, 980, [[511, 573]]);
  V(20, 40, 632);
  V(968, 40, 632);
  H(620, 20, 438);
  H(620, 566, 980);
  V(438, 620, 668);
  V(554, 620, 668);
  H(668, 438, 566 + T);
  H(238, 32, 968, [
    [115, 185],
    [445, 515],
    [850, 920],
  ]);
  V(280, 52, 238, [[110, 180]]);
  V(720, 52, 238, [[95, 165]]);
  V(255, 318, 620, [
    [350, 420],
    [515, 585],
  ]);
  H(318, 32, 255);
  /* dinding pemisah: ruang bawah Dining 1 vs Bilik Permainan */ H(478, 32, 255, [[125, 195]]);
  H(440, 255, 380, [[290, 360]]);
  V(380, 440, 620);
  V(620, 424, 620);
  H(424, 620, 740, [[645, 715]]);
  V(740, 238, 620, [
    [265, 335],
    [515, 585],
  ]);
  H(424, 740, 968, [
    [775, 845],
    [865, 935],
  ]);
  const rooms = [
    [32, 52, 248, 186, "#d7ccc8", "DINING ROOM 1"],
    [292, 52, 428, 186, "#ffe0b2", "DAPUR"],
    [732, 52, 236, 186, "#d7ccc8", "DINING ROOM 2"],
    [32, 250, 235, 68, "#c8e6c9", ""],
    [32, 330, 223, 148, "#c5cae9", "BILIK PERMAINAN"],
    [32, 490, 223, 130, "#f8bbd0", "BEDROOM 2"],
    [267, 452, 113, 168, "#e1bee7", "BILIK PIANO"],
    [267, 250, 473, 174, "#c8e6c9", "RUANG TAMU (ATAS)"],
    [380, 424, 240, 196, "#c8e6c9", "RUANG TAMU"],
    [450, 620, 104, 48, "#c8e6c9", ""],
    [632, 436, 108, 184, "#b3e5fc", "BILIK TV"],
    [752, 250, 216, 174, "#d1c4e9", "BILIK BUKU"],
    [752, 436, 216, 184, "#ffccbc", "BEDROOM 1"],
  ];
  DG.forEach((d) =>
    rooms.push([d[0], d[1], d[2], d[3], "#efe6d8", ""]),
  ); /* lantai di ambang pintu supaya bilik nampak bersambung */
  const F = [
    // [nama,x,y,w,h,warna,boleh-sorok(,tinggi-halangan utk custom)]
    ["Tangga ke Tingkat 2 (Dapur)", 300, 100, 40, 98, "#8d6e63", 0],
    ["Tangga Kiri ke Tingkat 2", 392, 270, 50, 150, "#8d6e63", 0],
    ["Tangga Kanan ke Tingkat 2", 528, 270, 50, 150, "#8d6e63", 0],
    ["Meja Makan Panjang", 95, 75, 40, 130, "#6d4c41", 0],
    ["Kabinet Hidangan", 160, 60, 100, 24, "#8d6e63", 0],
    ["Kabinet Dapur Kiri", 372, 55, 50, 26, "#a1887f", 0],
    ["Sinki Dapur", 449, 55, 60, 30, "#90a4ae", 0],
    ["Kabinet Dapur Sudut", 575, 55, 64, 26, "#a1887f", 0],
    ["Kabinet Hitam", 650, 55, 58, 26, "#263238", 0],
    ["Kabinet Gelas", 303, 202, 44, 26, "#b39ddb", 0],
    ["Kabinet Pinggan", 378, 202, 66, 26, "#9fa8da", 0],
    ["Meja Dapur", 505, 131, 46, 40, "#6d4c41", 0],
    ["Kerusi Dapur A", 564, 142, 16, 16, "#8d6e63", 0],
    ["Kerusi Dapur B", 516, 186, 16, 16, "#8d6e63", 0],
    ["Kabinet Kecil Dapur", 694, 168, 22, 20, "#a1887f", 0],
    ["Peti Sejuk", 692, 192, 24, 32, "#b0bec5", 0],
    ["Meja Makan Bulat", 835, 95, 40, 100, "#6d4c41", 0],
    ["Sofa Pemain", 190, 350, 40, 85, "#5e35b1", 0],
    ["Konsol TV Permainan", 135, 336, 35, 80, "#37474f", 0],
    ["Rak Permainan", 40, 360, 40, 100, "#7e57c2", 0],
    ["Katil Bilik 2", 35, 490, 45, 85, "#ec407a", 0],
    ["Almari Bilik 2", 160, 590, 90, 30, "#8d6e63", 0],
    ["Piano Besar", 270, 460, 25, 50, "#212121", 0],
    ["Bangku Piano", 300, 495, 20, 40, "#5d4037", 0],
    ["Sofa L Ruang Tamu", 445, 350, 25, 60, "#00838f", 0],
    ["Meja Kopi", 485, 350, 34, 60, "#a1887f", 0],
    ["Pasu Besar", 590, 585, 24, 24, "#2e7d32", 0],
    ["TV Besar", 725, 445, 16, 70, "#212121", 0],
    ["Sofa TV", 635, 470, 40, 70, "#c62828", 0],
    ["Rak Buku A", 755, 345, 24, 80, "#6d4c41", 0],
    ["Rak Buku B", 755, 250, 80, 24, "#6d4c41", 0],
    ["Meja Baca", 915, 295, 40, 100, "#a0642d", 0],
    ["Katil Besar Bilik 1", 790, 540, 80, 50, "#ec407a", 0],
    ["Meja Solek", 880, 590, 70, 24, "#f48fb1", 0],
    ["Almari Bilik 1", 940, 480, 24, 56, "#8d6e63", 0],
    ["Kerusi", 735, 175, 25, 60, "#8d6e63", 0, 24],
  ];
  /* buang pintu (dan kotak kuningnya) antara Dining Room 1 dan tangga Dapur; laluan kekal terbuka */
  {
    const i = DG.findIndex((d) => d[0] == 280 && d[1] == 110);
    if (i >= 0) DG.splice(i, 1);
    const r = rooms.find((r) => r[0] == 280 && r[1] == 110);
    if (r) r[5] = null;
  }
  window.RHGF = { walls: W, rooms, F, DG };
})();
const BKI = FLN.length;
/* --- pelarasan (semua boleh dibuang/ubah di sini) --- */
const RH_NUDGE = {}; /* lega kan pintu yang tersumbat oleh perabot (jarak < 18px) */
const RH_WALK = /^Tangga/; /* tangga boleh dipijak (belum jadi pintu ke Tingkat 2) */
const RH_HIDE = [
  "Almari Bilik 2",
  "Almari Bilik 1",
  "Katil Bilik 2",
  "Sofa L Ruang Tamu",
  "Meja Makan Panjang",
  "Meja Baca",
]; /* tempat sorok (Q) */
const RH_PLACEHOLDER = {
  px: 500,
  py: 650,
  pa: -Math.PI / 2,
  g: { x: 452, y: 636, w: 100, h: 30 },
  ex: [500, 650],
  gn: "PINTU DEPAN (SEMENTARA)",
}; /* TANGGUH: pintu depan & tempat mula */
const RH_H = (n) =>
  /Tangga/.test(n)
    ? 6
    : /Almari|Peti Sejuk|Rak Buku|Kabinet|Bufet|Rak Rempah|Rak Permainan/.test(n)
      ? 80
      : /Pasu/.test(n)
        ? 36
        : /TV Besar/.test(n)
          ? 50
          : /Piano/.test(n)
            ? 44
            : 24;
{
  const RH_SK = /Tangga|Dapur|Gelas|Pinggan|Peti Sejuk|Kabinet Hitam/;
  const RF = window.RHGF.F.map((f) => {
    const a = f.slice(),
      n = RH_NUDGE[a[0]];
    if (n) {
      if (n.x != null) a[1] = n.x;
      if (n.y != null) a[2] = n.y;
    }
    if (!RH_SK.test(a[0]) || a[0] == "Kabinet Hidangan") {
      const w = a[3] * 0.78,
        h = a[4] * 0.78;
      a[1] += (a[3] - w) / 2;
      a[2] += (a[4] - h) / 2;
      a[3] = w;
      a[4] = h;
    }
    if (RH_HIDE.includes(a[0])) a[6] = 1;
    return a;
  });
  FLN.push({
    walls: window.RHGF.walls.map(R),
    doors: window.RHGF.DG.map((d) => R(d.slice(0, 4))),
    rooms: window.RHGF.rooms,
    F: mkB(RF),
  });
  const f = FLN[BKI];
  f.base = f.walls.concat(f.F.filter((o) => !RH_WALK.test(o.n)));
  f.F.forEach((o) => {
    o.c0 = o.c;
    o.fh = RH_H(o.n);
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
}
const zk = (n) => FLN[BKI].F.find((f) => f.n == n);
pranks[72] = T0("Piano Berhantu", "🎹", {
  wx: 340,
  wy: 484,
  txt: "PIANO AKU BERMAIN SENDIRI?! 🎹👻😱",
  em: "😱",
  re: "🎹",
});
LV[72] = {
  gn: RH_PLACEHOLDER.gn,
  fn: "Rumah",
  ln: "Rumah Cikgu Salmah — Tingkat Bawah",
  px: RH_PLACEHOLDER.px,
  py: RH_PLACEHOLDER.py,
  pa: RH_PLACEHOLDER.pa,
  g: RH_PLACEHOLDER.g,
  ex: RH_PLACEHOLDER.ex,
  tx: 340,
  ty: 484,
  wp: [
    [483, 152, "minum"],
    [479, 105, "cuci"],
    [672, 205, "fridge"],
    [150, 200],
    [210, 105, "hidang"],
    [430, 385, "surat"],
    [95, 415, "konsol"],
    [335, 490, "piano"],
    [500, 600],
    [575, 570, "pokok"],
    [695, 482, "tv"],
    [895, 345, "buku"],
    [780, 520, "katil"],
    [915, 572, "solek"],
    [860, 215],
    [470, 330],
  ],
  pk: [
    [320, 330],
    [600, 520],
  ],
  np: () => [],
  no: "Babak Khas: Level 1",
  n: "Piano Berhantu",
  p: 72,
  ic: "🎹",
  fc: "😈",
  story:
    "Babak Khas! Awak menyelinap masuk ke rumah Cikgu Salmah. Setiap bilik ada rahsia, dan di Bilik Piano ada Piano Besar kesayangan Cikgu yang dia main setiap petang. Di Bilik Permainan ada pita rakaman bunyi seram, dan di Bilik Buku ada speaker mini yang sudah lama tak dipakai. Jom bagi piano itu 'penghuni' baharu!",
  storyA:
    "Babak Khas! Awak melawat rumah Cikgu Salmah yang hangat. Cikgu suka bermain piano untuk menghiburkan jiran. Jom beri pianonya sedikit 'muzik ajaib' sebagai kejutan manis!",
  obj: "Ambil Pita Rakaman Hantu di Konsol TV Permainan → ambil Speaker Mini di Meja Baca (Bilik Buku) → pasang pada Piano Besar di Bilik Piano → sorok (Q) & tunggu Cikgu → lari!",
  s: [
    stp("Ambil Pita Rakaman Hantu", zk("Konsol TV Permainan"), "👻", () => zp("Pita Rakaman Hantu", "👻")),
    stp("Ambil Speaker Mini", zk("Meja Baca"), "🔊", () => zp("Speaker Mini", "🔊")),
    stp("Pasang pada Piano Besar", zk("Piano Besar"), "🎹", () => {
      zr();
      place(72);
      toast("Piano dah berhantu! 🎹👻 Sorok (Q) & tunggu Cikgu main piano!");
    }),
  ],
};
/* --- Tugas khas Cikgu Salmah (bukan meronda je): berhenti buat sesuatu di waypoint bertanda --- */
const BK_TASKS = {
  minum: { d: 6, a: 0, ic: "☕", t: "MINUM TEH ☕" },
  cuci: { d: 5, a: -Math.PI / 2, ic: "🫧", t: "CUCI PINGGAN 🍽️" },
  fridge: { d: 4, a: 0, ic: "🥤", t: "AMBIL MINUMAN 🥤" },
  hidang: { d: 4, a: -Math.PI / 2, ic: "🍽️", t: "SUSUN PINGGAN 🍽️" },
  surat: { d: 7, a: 0, ic: "📰", t: "BACA SURAT KHABAR 📰" },
  konsol: { d: 4, a: Math.PI, ic: "🧸", t: "KEMAS RAK PERMAINAN 🧸" },
  piano: { d: 8, a: Math.PI, ic: "🎹", t: "LATIH PIANO 🎹" },
  pokok: { d: 4, a: 0, ic: "🪴", t: "SIRAM POKOK 🪴" },
  tv: { d: 7, a: 0, ic: "📺", t: "TONTON TV 📺" },
  buku: { d: 6, a: 0, ic: "📖", t: "BACA BUKU 📖" },
  katil: { d: 4, a: Math.PI / 4, ic: "🛏️", t: "KEMAS KATIL 🛏️" },
  solek: { d: 4, a: Math.PI / 2, ic: "💄", t: "BERSOLEK 💄" },
  baju: { d: 5, a: Math.PI, ic: "👕", t: "SUSUN BAJU 👕" },
  gim: { d: 7, a: 0, ic: "🏋️", t: "BERSENAM 🏋️" },
  fail: { d: 6, a: 0, ic: "📂", t: "SEMAK FAIL 📂" },
  gitar: { d: 8, a: 0, ic: "🎸", t: "LATIH GITAR 🎸" },
  patung: { d: 6, a: 0, ic: "🗿", t: "LAP PATUNG 🗿" },
};
const TK = { cur: -1, t: 0, max: 1, on: 0, k: null };
function bkTask(dt) {
  const w = lv >= 72 && st == "play" ? WP[T.wp] : null,
    k = w && LV[72].wp[T.wp] && BK_TASKS[LV[72].wp[T.wp][2]];
  if (!k || T.st != "patrol" || T.pr || T.pth.length || D(T.x - w.x, T.y - w.y) > 28) {
    TK.on = 0;
    if (T.pth.length || T.st != "patrol") TK.cur = -1;
    return;
  }
  if (TK.cur != T.wp) {
    TK.cur = T.wp;
    TK.t = TK.max = k.d;
    TK.k = k;
    T.a = k.a;
    T.wait = k.d + 0.6;
  }
  if (TK.t > 0) {
    TK.t -= dt;
    TK.on = 1;
    T.wait = Math.max(T.wait, 0.5);
  } else TK.on = 0;
}
const _uBKt = updT;
updT = function (dt) {
  _uBKt(dt);
  bkTask(dt);
};
const _drBK = draw;
draw = function () {
  _drBK();
  if (lv >= 72 && TK.on && TK.k && (st == "play" || st == "pause")) {
    X.setTransform(1, 0, 0, 1, 0, 0);
    rr(W / 2 - 170, 8, 340, 30, "rgba(0,0,0,.88)");
    txt("Cikgu Salmah: " + tr(TK.k.t), W / 2, 29, 15, "#ffe082");
  }
};
function drawBK() {
  (window.RH2 && lv >= 72 && pl.fl ? RH2.F : FLN[BKI].F).forEach((o) => {
    if (!RH_WALK.test(o.n) || (window.RHc && RHc.on())) return;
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
  if (TK.on && TK.k && T.fl == pl.fl) {
    X.save();
    X.textAlign = "center";
    X.font = "22px sans-serif";
    X.fillStyle = "#000";
    X.fillText(TK.k.ic, T.x, T.y - 34 + Math.sin(fx * 4) * 2);
    X.fillStyle = "rgba(0,0,0,.45)";
    X.fillRect(T.x - 16, T.y - 28, 32, 4);
    X.fillStyle = "#ffd54f";
    X.fillRect(T.x - 16, T.y - 28, (32 * Math.max(0, TK.t)) / TK.max, 4);
    X.restore();
  }
  const p = pranks[72];
  if (p && p.set && !p.done && !pl.fl) {
    const a = zk("Piano Besar");
    if (a) {
      X.font = "22px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#000";
      X.fillText("🎶", a.x + a.w / 2 + Math.sin(fx * 5) * 10, a.y - 6 - ((fx * 40) % 14));
    }
  }
}
try {
  Object.assign(TRD, {
    "Babak Khas: Level 1": "Special Chapter: Level 1",
    "MINUM TEH ☕": "DRINKING TEA ☕",
    "CUCI PINGGAN 🍽️": "WASHING DISHES 🍽️",
    "AMBIL MINUMAN 🥤": "GRABBING A DRINK 🥤",
    "SUSUN PINGGAN 🍽️": "ARRANGING PLATES 🍽️",
    "BACA SURAT KHABAR 📰": "READING THE NEWSPAPER 📰",
    "KEMAS RAK PERMAINAN 🧸": "TIDYING THE GAME SHELF 🧸",
    "LATIH PIANO 🎹": "PRACTISING PIANO 🎹",
    "SIRAM POKOK 🪴": "WATERING THE PLANT 🪴",
    "TONTON TV 📺": "WATCHING TV 📺",
    "BACA BUKU 📖": "READING A BOOK 📖",
    "KEMAS KATIL 🛏️": "MAKING THE BED 🛏️",
    "BERSOLEK 💄": "PRIMPING 💄",
    "Piano Berhantu": "Haunted Piano",
    "Rumah Cikgu Salmah — Tingkat Bawah": "Teacher Salmah's House — Ground Floor",
    "Rumah": "House",
    "PINTU DEPAN (SEMENTARA)": "FRONT DOOR (TEMPORARY)",
    "Babak Khas • Rumah Cikgu Salmah": "Special Chapter • Teacher Salmah's House",
    "Babak Khas • Tingkat Bawah (kunci selepas Babak 12)": "Special Chapter • Ground Floor (unlocks after Chapter 12)",
    "Babak Khas! Awak menyelinap masuk ke rumah Cikgu Salmah. Setiap bilik ada rahsia, dan di Bilik Piano ada Piano Besar kesayangan Cikgu yang dia main setiap petang. Di Bilik Permainan ada pita rakaman bunyi seram, dan di Bilik Buku ada speaker mini yang sudah lama tak dipakai. Jom bagi piano itu 'penghuni' baharu!":
      "Special Chapter! You sneak into Teacher Salmah's house. Every room has a secret, and in the Piano Room sits Teacher's beloved Grand Piano that she plays every evening. The Game Room has a creepy sound tape, and the Book Room has a little speaker that hasn't been used in ages. Let's give that piano a new 'resident'!",
    "Babak Khas! Awak melawat rumah Cikgu Salmah yang hangat. Cikgu suka bermain piano untuk menghiburkan jiran. Jom beri pianonya sedikit 'muzik ajaib' sebagai kejutan manis!":
      "Special Chapter! You visit Teacher Salmah's cozy home. She loves playing piano to cheer up the neighbours. Let's give her piano a little 'magic music' as a sweet surprise!",
    "Ambil Pita Rakaman Hantu di Konsol TV Permainan → ambil Speaker Mini di Meja Baca (Bilik Buku) → pasang pada Piano Besar di Bilik Piano → sorok (Q) & tunggu Cikgu → lari!":
      "Take the Ghost Recording Tape at the Game Console TV → take the Mini Speaker at the Reading Table (Book Room) → attach to the Grand Piano in the Piano Room → hide (Q) & wait for Teacher → run!",
    "Ambil Pita Rakaman Hantu": "Take the Ghost Recording Tape",
    "Pita Rakaman Hantu": "Ghost Recording Tape",
    "Ambil Speaker Mini": "Take the Mini Speaker",
    "Speaker Mini": "Mini Speaker",
    "Pasang pada Piano Besar": "Attach to the Grand Piano",
    "Piano dah berhantu! 🎹👻 Sorok (Q) & tunggu Cikgu main piano!":
      "The piano is haunted! 🎹👻 Hide (Q) & wait for Teacher to play!",
    "PIANO AKU BERMAIN SENDIRI?! 🎹👻😱": "MY PIANO IS PLAYING BY ITSELF?! 🎹👻😱",
    "BILIK PERMAINAN": "GAME ROOM",
    "BILIK PIANO": "PIANO ROOM",
    "RUANG TAMU (ATAS)": "LIVING ROOM (UPPER)",
    "BILIK TV": "TV ROOM",
    "BILIK BUKU": "BOOK ROOM",
    "Kabinet Hidangan": "Serving Cabinet",
    "Kabinet Dapur Kiri": "Kitchen Cabinet (Left)",
    "Kabinet Dapur Sudut": "Corner Kitchen Cabinet",
    "Kabinet Hitam": "Black Cabinet",
    "Kabinet Gelas": "Glass Cabinet",
    "Kabinet Pinggan": "Plate Cabinet",
    "Meja Dapur": "Kitchen Table",
    "Kerusi Dapur A": "Kitchen Chair",
    "Kerusi Dapur B": "Kitchen Chair",
    "Kabinet Kecil Dapur": "Small Kitchen Cabinet",
    "Tangga ke Tingkat 2 (Dapur)": "Stairs to Floor 2 (Kitchen)",
    "Tangga Kiri ke Tingkat 2": "Left Stairs to Floor 2",
    "Tangga Kanan ke Tingkat 2": "Right Stairs to Floor 2",
    "Meja Makan Panjang": "Long Dining Table",
    "Kabinet Pinggan": "Plate Cabinet",
    "Meja Makan Bulat": "Round Dining Table",
    "Bufet": "Buffet",
    "Sofa Pemain": "Player Sofa",
    "Konsol TV Permainan": "Game Console TV",
    "Rak Permainan": "Game Shelf",
    "Katil Bilik 2": "Bed (Bedroom 2)",
    "Almari Bilik 2": "Wardrobe (Bedroom 2)",
    "Piano Besar": "Grand Piano",
    "Bangku Piano": "Piano Bench",
    "Sofa L Ruang Tamu": "L-Shaped Living Room Sofa",
    "TV Besar": "Big TV",
    "Sofa TV": "TV Sofa",
    "Rak Buku A": "Bookshelf A",
    "Rak Buku B": "Bookshelf B",
    "Katil Besar Bilik 1": "Big Bed (Bedroom 1)",
    "Almari Bilik 1": "Wardrobe (Bedroom 1)",
  });
  trC.clear();
  trL.clear();
} catch (e) {}

/* ===== v21.8: PENGAWAL ANTI-STUCK CIKGU (halimunan + sorok + Cikgu sedang periksa) ===== */
const _uWd = updT;
updT = function (dt) {
  if (st != "play" || !T || !pl) return _uWd(dt);
  const Wd = T.wd || (T.wd = { x: T.x, y: T.y, m: 0, s: "", n: 0, k: 0, c: 0, cl: 0, e: 0, calm: 0 });
  let nz0 = null;
  if (Wd.calm > 0) {
    Wd.calm -= dt;
    nz0 = pl.noise;
    pl.noise = 0;
  } /* lepas dibetulkan, jangan terus dengar bising */
  _uWd(dt);
  if (nz0 != null) pl.noise = nz0;
  try {
    if (T.st == "reaksi" || T.st == "lari" || T.frz > 0 || T.hp > 0) {
      Wd.x = T.x;
      Wd.y = T.y;
      Wd.m = 0;
      Wd.e = 0;
      return;
    }
    if (T.st != Wd.s) {
      Wd.s = T.st;
      Wd.n = 0;
    } else Wd.n += dt;
    Wd.cl += dt;
    if (Wd.cl > 10) Wd.c = 0;
    const unseen = pl.hid || pl.iv > 0,
      wpx = () => WP[T.wp];
    const baik = () => {
      T.pth = [];
      T.wait = 0.4;
      Wd.m = 0;
      Wd.n = 0;
      Wd.k = 0;
      Wd.e = 0;
      Wd.cl = 0;
      Wd.calm = 1.6;
      Wd.x = T.x;
      Wd.y = T.y;
      T.seenT = 0;
      T.lostT = 0;
      T.look = 0;
      T.hearT = 1.5;
    };
    const pulang = () => {
      T.st = "patrol";
      baik();
      T.wp = (T.wp + 1) % WP.length;
      gw();
    };
    /* A: curiga terlalu lama (contoh: dia periksa tempat awak sorok & tak habis-habis) */
    if (T.st == "curiga" && Wd.n > 9) {
      pulang();
      return;
    }
    /* B: mengejar orang yang halimunan / bersembunyi terlalu lama */
    if (T.st == "kejar" && unseen && !esc) {
      Wd.k += dt;
      if (Wd.k > 10) {
        T.st = "curiga";
        baik();
        return;
      }
    } else Wd.k = 0;
    /* C: ada laluan tapi tak bergerak (tersangkut pada perabot/pintu) */
    if (T.pth.length) {
      if (D(T.x - Wd.x, T.y - Wd.y) > 6) {
        Wd.x = T.x;
        Wd.y = T.y;
        Wd.m = 0;
      } else {
        Wd.m += dt;
        if (Wd.m > 2) {
          Wd.c++;
          if (T.st == "kejar") {
            baik();
            T.st = "curiga";
          } else if (T.pr && T.st == "patrol") {
            baik();
            T.pt = 0;
          } else pulang();
          if (Wd.c >= 3) {
            const far = D(T.x - pl.x, T.y - pl.y) > 320 || pl.fl != T.fl;
            if (Wd.c >= 6 && far) {
              Wd.c = 0;
              if (T.pr && T.pr.f == T.fl) {
                T.x = T.pr.x;
                T.y = T.pr.y;
              } else {
                T.fl = wpx().f;
                T.x = wpx().x;
                T.y = wpx().y;
              }
              T.pth = [];
              T.st = "patrol";
            } else {
              const q = nf(cl((T.x / 10) | 0, 0, 99), cl((T.y / 10) | 0, 0, 69));
              T.x = q[0] * 10 + 5;
              T.y = q[1] * 10 + 5;
              T.pth = [];
              if (T.pr && T.pr.f == T.fl && Wd.c < 5) gt(T.pr.x, T.pr.y);
              else {
                T.pr = null;
                T.st = "patrol";
                T.wp = (T.wp + 1) % WP.length;
                gw();
              }
              if (Wd.c >= 8) Wd.c = 5;
            }
          }
          return;
        }
      }
    } else {
      Wd.x = T.x;
      Wd.y = T.y;
      Wd.m = 0;
      /* D: tiada laluan langsung dalam rondaan / menuju perangkap */
      if (T.st == "patrol") {
        Wd.e += dt;
        if (Wd.e > (T.pr ? 3 : 6)) {
          Wd.e = 0;
          Wd.c++;
          const far = D(T.x - pl.x, T.y - pl.y) > 320 || pl.fl != T.fl;
          if (T.pr && T.pr.f == T.fl) {
            if (Wd.c >= 3 && far) {
              T.x = T.pr.x;
              T.y = T.pr.y;
              T.pth = [];
            } else {
              T.pr = null;
              T.wp = (T.wp + 1) % WP.length;
              gw();
            }
          } else {
            T.wp = (T.wp + 1) % WP.length;
            if (Wd.c >= 3 && far) {
              T.fl = wpx().f;
              T.x = wpx().x;
              T.y = wpx().y;
              T.pth = [];
            }
            gw();
          }
          Wd.calm = 1.6;
        }
      } else Wd.e = 0;
    }
  } catch (e) {}
};
