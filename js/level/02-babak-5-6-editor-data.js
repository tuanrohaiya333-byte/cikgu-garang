/* ===== V11: BABAK 5 — PASAR RAYA MEGA ===== */
FLN.push({
  walls: [
    [20, 40, 960, 12],
    [20, 40, 12, 640],
    [968, 40, 12, 640],
    [20, 668, 420, 12],
    [560, 668, 408, 12],
    [760, 52, 12, 110],
    [760, 200, 12, 30],
    [760, 230, 208, 12],
    [760, 250, 208, 12],
    [760, 262, 12, 70],
    [760, 392, 12, 58],
    [760, 450, 208, 12],
    [760, 462, 12, 90],
  ].map(R),
  doors: [],
  rooms: [
    [32, 52, 728, 616, "#f1f3f4", "LORONG UTAMA PASAR RAYA"],
    [32, 52, 330, 180, "#e8f5e9", "RAK SAYUR & BUAH SEGAR"],
    [412, 52, 348, 260, "#fff8e1", "LORONG SOS & TIN"],
    [32, 480, 400, 188, "#eceff1", "KAUNTER JURUWANG"],
    [440, 590, 320, 78, "#e3f2fd", "PINTU MASUK UTAMA"],
    [772, 52, 196, 178, "#d7ccc8", "STOR BELAKANG"],
    [772, 262, 196, 188, "#e1f5fe", "KAWASAN SEJUK BEKU"],
    [772, 462, 196, 206, "#f3e5f5", "LORONG MAINAN & PARTI"],
  ],
  F: mk([
    [50, 60, 300, 24, "#66bb6a", "Rak Sayur Segar"],
    [60, 150, 60, 40, "#2e7d32", "Timbunan Brokoli Segar"],
    [150, 150, 60, 40, "#ef5350", "Timbunan Tomato"],
    [240, 150, 60, 40, "#ffa726", "Timbunan Oren"],
    [330, 150, 30, 40, "#fdd835", "Timbunan Pisang"],
    [160, 212, 70, 16, "#fbc02d", "Lopak Laluan Rak Sayur"],
    [430, 100, 24, 200, "#8d6e63", "Rak Sos & Tin"],
    [520, 100, 24, 200, "#8d6e63", "Rak Sos & Tin"],
    [610, 100, 24, 200, "#8d6e63", "Rak Sos & Tin"],
    [700, 100, 24, 200, "#8d6e63", "Rak Sos & Tin"],
    [456, 262, 14, 22, "#fbc02d", "Botol Minyak Masak Pecah"],
    [600, 56, 60, 22, "#455a64", "Sistem Pembesar Suara"],
    [60, 540, 120, 30, "#5d4037", "Kaunter Juruwang"],
    [250, 540, 120, 30, "#5d4037", "Kaunter Juruwang"],
    [90, 534, 26, 14, "#222", "Pengimbas Harga Kaunter Juruwang"],
    [270, 532, 18, 14, "#c62828", "Mikrofon Tanpa Wayar"],
    [575, 605, 44, 30, "#90a4ae", "Troli Pilihan Cikgu Salmah"],
    [630, 605, 44, 30, "#b0bec5", "Troli Lain"],
    [700, 590, 56, 70, "#ef5350", "Piramid Tin Minuman"],
    [790, 60, 170, 22, "#6d4c41", "Rak Stor Belakang"],
    [800, 110, 44, 30, "#e65100", "Kotak Perkakas"],
    [900, 150, 44, 50, "#c8a165", "Kotak Stok", 1],
    [790, 280, 170, 30, "#b3e5fc", "Peti Sejuk Beku"],
    [790, 320, 170, 30, "#b3e5fc", "Peti Sejuk Beku"],
    [790, 480, 170, 24, "#ab47bc", "Rak Mainan"],
    [790, 620, 170, 24, "#f06292", "Rak Parti"],
    [880, 540, 60, 40, "#ffb300", "Bakul Mainan", 1],
    [440, 380, 70, 40, "#ffcc80", "Timbunan Kotak Promosi", 1],
    [300, 420, 70, 40, "#ffcc80", "Timbunan Kotak Promosi", 1],
  ]),
});
{
  const f = FLN[8];
  f.base = f.walls.concat(f.F);
  f.F.forEach((o) => (o.c0 = o.c));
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
pranks.push(
  T0("Minyak Pelincir & Kunci Spanar", "🔧", {
    wx: 590,
    wy: 585,
    txt: "TROLIII NI BERHANTUU!! 🛒🌀",
    em: "😱",
    re: "🌀",
  }),
  T0("Botol Minyak Masak Pecah", "🍶", { wx: 195, wy: 250, txt: "WHOAAAA LICINNN!! ⛸️😱", em: "😱", re: "⛸️" }),
  T0("Mikrofon Tanpa Wayar", "🎤", { wx: 870, wy: 410, txt: "TUTUPPP SPEAKER TUUU!! 📢😳", em: "😳", re: "📢" }),
  T0("Ular Getah Hijau", "🐍", { wx: 90, wy: 215, txt: "ULARRR DALAM SAYUR!! 🐍😱", em: "😱", re: "🐍" }),
  T0("Tin Semburan Buih Salji", "❄️", {
    wx: 105,
    wy: 512,
    txt: "AKU TAK NAK BELI APA-APA DAH!! ❄️💢",
    em: "💢",
    re: "❄️",
  }),
);
const zm = (n) => zf(8, n);
const MGX = {
  gn: "PINTU MASUK UTAMA",
  fn: "Pasar Raya",
  ln: "Pasar Raya Mega",
  px: 500,
  py: 640,
  pa: -Math.PI / 2,
  tx: 300,
  ty: 430,
  g: { x: 440, y: 610, w: 120, h: 58 },
  ex: [500, 655],
  wp: [
    [300, 430],
    [200, 260],
    [90, 250],
    [300, 300],
    [487, 200],
    [487, 330],
    [577, 200],
    [690, 330],
    [860, 415],
    [690, 450],
    [300, 500],
    [110, 512],
    [500, 500],
  ],
  pk: [
    [300, 380],
    [640, 420],
  ],
  np: () => [
    GZ(560, 640, 0, "#00897b", "Pekerja Faiz"),
    GZ(
      200,
      520,
      [
        [200, 420],
        [400, 420],
      ],
      "#00897b",
      "Pekerja Aina",
    ),
    GZ(120, 578, 0, "#ad1457", "Juruwang Kak Ani"),
    MZ(330, 300, "🛒", [
      [330, 300],
      [330, 460],
    ]),
    MZ(580, 260, "🍎"),
    MZ(690, 380, "🧃", [
      [690, 380],
      [690, 520],
    ]),
    MZ(150, 330, "🥖"),
    MZ(870, 380, "🧊"),
    MZ(480, 520, "🛒", [
      [480, 520],
      [640, 520],
    ]),
  ],
};
LV.push(
  {
    ...MGX,
    no: "Babak 5: Level 21",
    n: "Troli Roda Gila",
    p: 25,
    ic: "🛒",
    fc: "😤",
    story:
      "Insiden penimbang berat di klinik buat Cikgu Salmah bersumpah nak diet! Tapi peti sejuk rumah kosong, jadi dia meluru ke Pasar Raya Mega, capai troli kesayangan dan menolaknya macam menunggang motosikal. Roda troli itu akan jadi sangat... bersemangat!",
    obj: "Ambil Minyak Pelincir & Kunci Spanar di Stor Belakang → rosakkan roda Troli Pilihan Cikgu di Pintu Masuk → sorok (Q) & saksikan troli berpusing!",
    s: [
      {
        l: "Ambil Minyak Pelincir & Kunci Spanar",
        at: zm("Kotak Perkakas"),
        ic: "🔧",
        r: 34,
        f: () => zp("Minyak Pelincir & Kunci Spanar", "🔧"),
      },
      {
        l: "Rosakkan roda Troli Pilihan Cikgu",
        at: zm("Troli Pilihan Cikgu Salmah"),
        ic: "🛒",
        r: 34,
        f: () => {
          zr();
          place(25);
          toast("Roda troli dah gila! 🛒🌀 Sorok (Q) & tunggu Cikgu tolak troli!");
        },
      },
    ],
  },
  {
    ...MGX,
    tx: 560,
    ty: 300,
    no: "Babak 5: Level 22",
    n: "Lantai Licin Lorong Sos",
    p: 26,
    ic: "🍶",
    fc: "😳",
    story:
      'Cikgu Salmah masih terketar-ketar lepas troli berhantu. Dia mahu beli sayur untuk "diet sihat" — tapi laluan utama depan Rak Sayur baru dimop... dengan minyak masak! Siapa yang pecahkan botol di Lorong Sos tu? Entah.',
    obj: "Ambil Botol Minyak Masak Pecah di Lorong Sos → tuang di laluan utama hadapan Rak Sayur → sorok (Q) & saksikan Cikgu meluncur!",
    s: [
      {
        l: "Ambil Botol Minyak Masak Pecah",
        at: zm("Botol Minyak Masak Pecah"),
        ic: "🍶",
        r: 34,
        f: () => zp("Botol Minyak Masak Pecah", "🍶"),
      },
      {
        l: "Tuang minyak di laluan depan Rak Sayur",
        at: zm("Lopak Laluan Rak Sayur"),
        ic: "💧",
        r: 34,
        f: () => {
          zr();
          place(26);
          toast("Lantai jadi gelanggang ais! ⛸️ Sorok (Q) & tunggu Cikgu lalu!");
        },
      },
    ],
  },
  {
    ...MGX,
    tx: 300,
    ty: 300,
    no: "Babak 5: Level 23",
    n: "Pengumuman Diskaun Memalukan",
    p: 27,
    ic: "📢",
    fc: "😏",
    story:
      'Selepas jatuh licin, Cikgu Salmah masuk Lorong Sejuk Beku untuk beli ikan bilis. Tiba-tiba terlintas idea: rakam suara kelakar dan sambungkan ke speaker pasar raya! "Perhatian pembeli sekalian..."',
    obj: "Ambil Mikrofon Tanpa Wayar di Kaunter Juruwang → sambung rekod suara ke Sistem Pembesar Suara → sorok (Q) & tunggu Cikgu di Lorong Sejuk Beku!",
    s: [
      {
        l: "Ambil Mikrofon Tanpa Wayar",
        at: zm("Mikrofon Tanpa Wayar"),
        ic: "🎤",
        r: 34,
        f: () => zp("Mikrofon Tanpa Wayar", "🎤"),
      },
      {
        l: "Sambung rekod ke Sistem Pembesar Suara",
        at: zm("Sistem Pembesar Suara"),
        ic: "🔊",
        r: 34,
        f: () => {
          zr();
          place(27);
          toast("Rekod suara siap! 📢 Cikgu menuju Lorong Sejuk Beku — sorok (Q)!");
        },
      },
    ],
  },
  {
    ...MGX,
    tx: 300,
    ty: 300,
    no: "Babak 5: Level 24",
    n: "Ular Getah Dalam Timbunan Brokoli",
    p: 28,
    ic: "🐍",
    fc: "😨",
    story:
      "Cikgu Salmah berlari keluar dari Lorong Sejuk Beku dengan muka merah padam. Dia nak tenangkan hati dengan memilih brokoli segar. Sayangnya, ada penghuni baru dalam timbunan itu... berwarna hijau dan sangat getah!",
    obj: "Ambil Ular Getah Hijau di Lorong Mainan → sorokkan di bawah Timbunan Brokoli Segar → sorok (Q) & tunggu Cikgu angkat brokoli!",
    s: [
      { l: "Ambil Ular Getah Hijau", at: zm("Rak Mainan"), ic: "🐍", r: 34, f: () => zp("Ular Getah Hijau", "🐍") },
      {
        l: "Sorokkan ular dalam Timbunan Brokoli",
        at: zm("Timbunan Brokoli Segar"),
        ic: "🥦",
        r: 34,
        f: () => {
          zr();
          place(28);
          toast("Ular tersorok! 🐍🥦 Sorok (Q) & tunggu Cikgu pilih brokoli!");
        },
      },
    ],
  },
  {
    ...MGX,
    tx: 500,
    ty: 500,
    no: "Babak 5: Level 25",
    n: "Pengimbas Meletup Buih",
    p: 29,
    ic: "❄️",
    fc: "🤬",
    story:
      "Penutup Babak 5! Cikgu Salmah akhirnya ke kaunter bayaran dengan troli penuh brokoli (tanpa ular). Ada satu tin buih salji parti yang sangat teruja nak jadi pengimbas harga paling meletup di dunia!",
    obj: "Ambil Tin Semburan Buih Salji di Rak Parti → pasang perangkap pada Pengimbas Harga Kaunter Juruwang → sorok (Q) & tunggu Cikgu membayar!",
    s: [
      {
        l: "Ambil Tin Semburan Buih Salji",
        at: zm("Rak Parti"),
        ic: "❄️",
        r: 34,
        f: () => zp("Tin Semburan Buih Salji", "❄️"),
      },
      {
        l: "Pasang perangkap pada Pengimbas Harga",
        at: zm("Pengimbas Harga Kaunter Juruwang"),
        ic: "📟",
        r: 34,
        f: () => {
          zr();
          place(29);
          toast("Pengimbas dipasang! ❄️ Sorok (Q) & tunggu Cikgu bayar!");
        },
      },
    ],
  },
);
const rfd = (i) => {
  if (i == 25) {
    tone(90, 1.4, "sawtooth", 0.25, 300);
    for (let k = 0; k < 8; k++) setTimeout(() => tone(300 + k * 80, 0.1, "square", 0.14, 500), k * 120);
  } else if (i == 26) {
    for (let k = 0; k < 8; k++) setTimeout(() => tone(900 - k * 90, 0.18, "triangle", 0.18, 300), k * 110);
    nz(0.8, 0.2, 2500);
  } else if (i == 27) {
    [880, 660, 880, 660, 990].forEach((f, k) => setTimeout(() => tone(f, 0.25, "square", 0.15, f), k * 260));
  } else if (i == 28) {
    nz(0.3, 0.3, 1200);
    tone(200, 0.5, "sawtooth", 0.2, 900);
    setTimeout(() => tone(1200, 0.3, "square", 0.15, 200), 400);
  } else if (i == 29) {
    nz(1.2, 0.4, 3500);
    tone(1500, 0.6, "triangle", 0.15, 2500);
  }
};
function drawMG() {
  const E = (t, x, y, z) => {
      X.font = (z || 20) + "px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#000";
      X.fillText(t, x, y);
    },
    P = pranks,
    r = T.st == "reaksi" ? T.ri : -1,
    e = 3.4 - (T.rt || 0),
    A = (n) => zm(n);
  [
    ["Timbunan Brokoli Segar", "🥦"],
    ["Timbunan Tomato", "🍅"],
    ["Timbunan Oren", "🍊"],
    ["Timbunan Pisang", "🍌"],
    ["Botol Minyak Masak Pecah", "🍶"],
    ["Mikrofon Tanpa Wayar", "🎤"],
    ["Pengimbas Harga Kaunter Juruwang", "📟"],
    ["Sistem Pembesar Suara", "🔊"],
    ["Kotak Perkakas", "🧰"],
    ["Troli Pilihan Cikgu Salmah", "🛒"],
    ["Troli Lain", "🛒"],
    ["Piramid Tin Minuman", "🥫"],
    ["Rak Mainan", "🧸"],
    ["Rak Parti", "🎉"],
    ["Peti Sejuk Beku", "🧊"],
    ["Bakul Mainan", "🧸"],
    ["Rak Sayur Segar", "🥬🍎🍇"],
  ].forEach(([n, m]) =>
    FLN[8].F.filter((f) => f.n == n).forEach((f) =>
      E(m, f.x + f.w / 2, f.y + f.h / 2 + 7, Math.min(30, Math.max(14, f.h * 0.7))),
    ),
  );
  let o = A("Lopak Laluan Rak Sayur");
  if (P[26].set) {
    X.fillStyle = "rgba(255,193,7,.55)";
    X.beginPath();
    X.ellipse(o.x + 35, o.y + 8, P[26].done ? 70 : 48, P[26].done ? 20 : 14, 0, 0, 7);
    X.fill();
  }
  if (P[25].set && !P[25].done)
    E("🔧", A("Troli Pilihan Cikgu Salmah").x + 8, A("Troli Pilihan Cikgu Salmah").y + 6, 14);
  if (P[28].set && !P[28].done) E("🐍", A("Timbunan Brokoli Segar").x + 30, A("Timbunan Brokoli Segar").y + 38, 12);
  if (P[29].set && !P[29].done)
    E("❄️", A("Pengimbas Harga Kaunter Juruwang").x + 13, A("Pengimbas Harga Kaunter Juruwang").y - 4, 14);
  if (r == 25) {
    const q = A("Piramid Tin Minuman");
    X.save();
    X.translate(T.x, T.y);
    X.rotate(fx * 14);
    E("🛒", 34, 0, 30);
    X.restore();
    for (let i = 0; i < 8; i++)
      E("🥫", q.x + 28 + Math.sin(i * 1.7 + e * 3) * e * 30, q.y + 34 + Math.cos(i * 2.3) * e * 12, 14);
  }
  if (r == 26) {
    if (st == "play") {
      const dx = 300 - T.x,
        dy = 300 - T.y,
        d = D(dx, dy);
      if (d > 60) {
        const sp = 60 * Math.max(0, T.rt / 3.4);
        T.x += (dx / d) * sp * FDT;
        T.y += (dy / d) * sp * FDT;
      }
    }
    E("⛸️", T.x, T.y + 18, 20);
    X.strokeStyle = "rgba(255,255,255,.7)";
    X.lineWidth = 3;
    X.beginPath();
    X.moveTo(T.x - 30, T.y + 10);
    X.lineTo(T.x, T.y + 12);
    X.stroke();
  }
  if (r == 27) {
    const q = A("Sistem Pembesar Suara");
    for (let i = 0; i < 3; i++) {
      X.strokeStyle = "rgba(255,82,82," + (0.7 - i * 0.2) + ")";
      X.lineWidth = 3;
      X.beginPath();
      X.arc(q.x + 30, q.y + 11, 14 + ((fx * 60 + i * 18) % 54), 0, 7);
      X.stroke();
    }
    txt('📢 "SELUAR CIKGU SALMAH KOYAK!"', q.x + 30, q.y + 62, 14, "#ff5252");
  }
  if (r == 28) {
    E("🥦", T.x + 14, T.y - 12 - Math.abs(Math.sin(e * 3)) * 8, 22);
    E("🐍", T.x + Math.sin(e * 5) * 26, T.y - 24 - Math.abs(Math.sin(e * 4)) * 44, 30);
  }
  if (r == 29) {
    X.fillStyle = "#fff";
    for (let i = 0; i < 10; i++) {
      X.beginPath();
      X.arc(T.x + Math.cos(i * 2.1) * 10, T.y + Math.sin(i * 1.7) * 9 - 2, 4 + (i % 3) * 2, 0, 7);
      X.fill();
    }
    for (let i = 0; i < 4; i++)
      E("❄️", 105 + ((fx * 50 + i * 20) % (T.x - 105 || 1)), T.y - 4 + Math.sin(fx * 9 + i) * 8, 12);
    txt("😳?", 120, 556, 16, "#fff");
  }
}

/* ===== V11: EDITOR LEVEL SENDIRI ===== */
const EC = 60,
  ER = 35,
  CS = 16,
  EX0 = 20,
  EY0 = 96,
  CLK = "pcgCL",
  ETOOLS = [
    ["🧱", "Dinding"],
    ["⬜", "Lantai"],
    ["🚪", "Pintu"],
    ["🗄️", "Sorok"],
    ["🧍", "Mula"],
    ["👣", "Rondaan"],
    ["🐱", "Kucing"],
    ["🎁", "Barang"],
    ["🎯", "Sasaran"],
    ["🏁", "Keluar"],
    ["🧽", "Padam"],
  ];
let ED = null,
  edT = 0,
  edCur = { i: 30, j: 17 },
  edDrag = false,
  edPadT = 0,
  edMsg = { t: 0, s: "" },
  edBox = null,
  edConf = 0,
  CUC = [],
  edH = [];
const edNew = () => ({
  t: "Level Buatan Sendiri",
  s: "Cikgu Salmah sedang rehat... jom prank dia!",
  r: "KENA PRANK!! 😱",
  g: Array.from({ length: ER }, (_, j) =>
    Array.from({ length: EC }, (_, i) => (i == 0 || j == 0 || i == EC - 1 || j == ER - 1 ? 1 : 0)),
  ),
  st: null,
  wp: [],
  ct: [],
  it: null,
  tg: null,
  ex: null,
});
const edM = (s) => {
    edMsg = { t: 3.5, s };
  },
  edEnc = () => JSON.stringify({ ...ED, g: ED.g.map((r) => r.join("")) }),
  edLs = () => {
    try {
      return JSON.parse(localStorage.getItem(CLK)) || [];
    } catch (e) {
      return [];
    }
  };
function edDec(t) {
  const o = JSON.parse(t);
  if (!o || !Array.isArray(o.g) || o.g.length != ER) throw 0;
  const g = o.g.map((r) => String(r).split("").map(Number));
  if (g.some((r) => r.length != EC)) throw 0;
  return { ...edNew(), ...o, g, wp: o.wp || [], ct: o.ct || [] };
}
function edDraft() {
  try {
    localStorage.setItem(CLK + "d", edEnc());
  } catch (e) {}
}
function edOpen() {
  ia();
  try {
    ED = edDec(localStorage.getItem(CLK + "d"));
  } catch (e) {
    ED = ED || edNew();
  }
  st = "edit";
}
function edSave() {
  const L = edLs(),
    n = ED.t || "Tanpa Tajuk",
    k = L.findIndex((x) => x.n == n),
    e = { n, d: edEnc() };
  k >= 0 ? (L[k] = e) : L.push(e);
  try {
    localStorage.setItem(CLK, JSON.stringify(L));
    edDraft();
    edM("💾 Level disimpan: " + n);
  } catch (x) {
    edM("Gagal simpan");
  }
}
const edSnap = () => {
  try {
    edH.push(edEnc());
    if (edH.length > 80) edH.shift();
  } catch (e) {}
};
function edUndo() {
  if (!edH.length) {
    edM("Tiada langkah untuk di-undo");
    return;
  }
  try {
    ED = edDec(edH.pop());
    edM("↶ Undo (" + edH.length + " lagi)");
  } catch (e) {
    edM("Undo gagal");
  }
}
function edWhat(i, j) {
  const Q = ED,
    sm = (a) => a && a[0] == i && a[1] == j,
    o = [];
  if (sm(Q.st)) o.push("🧍 Mula");
  if (sm(Q.it)) o.push("🎁 Barang");
  if (sm(Q.tg)) o.push("🎯 Sasaran");
  if (sm(Q.ex)) o.push("🏁 Keluar");
  const w = Q.wp.findIndex(sm);
  if (w >= 0) o.push("👣 Rondaan " + (w + 1));
  if (Q.ct.some(sm)) o.push("🐱 Kucing");
  if (o.length) return o.join(" + ");
  return i >= 0 && j >= 0 && i < EC && j < ER ? ["", "🧱 Dinding", "🚪 Pintu", "🗄️ Sorok"][Q.g[j][i]] || "" : "";
}
function edErase(i, j) {
  const Q = ED,
    sm = (a) => a && a[0] == i && a[1] == j;
  let h = 0;
  ["st", "it", "tg", "ex"].forEach((k) => {
    if (sm(Q[k])) {
      Q[k] = null;
      h = 1;
    }
  });
  [Q.wp, Q.ct].forEach((a) => {
    for (let x = a.length - 1; x >= 0; x--)
      if (sm(a[x])) {
        a.splice(x, 1);
        h = 1;
      }
  });
  if (!h && Q.g[j][i] != 0) {
    Q.g[j][i] = 0;
    h = 1;
  }
  return h;
}
function edPut(i, j, t) {
  const Q = ED;
  if (i < 1 || j < 1 || i >= EC - 1 || j >= ER - 1) return;
  if (t == 10) {
    edErase(i, j);
    return;
  }
  const sm = (a) => a && a[0] == i && a[1] == j,
    rm = (a) => {
      const x = a.findIndex(sm);
      if (x >= 0) a.splice(x, 1);
    },
    clr = () => {
      ["st", "it", "tg", "ex"].forEach((k) => {
        if (sm(Q[k])) Q[k] = null;
      });
      rm(Q.wp);
      rm(Q.ct);
    };
  if (t <= 3) {
    Q.g[j][i] = [1, 0, 2, 3][t];
    clr();
  } else {
    if (Q.g[j][i] != 0) Q.g[j][i] = 0;
    if (t == 4) Q.st = [i, j];
    else if (t == 5) {
      sm(Q.wp[Q.wp.length - 1]) ? Q.wp.pop() : Q.wp.push([i, j]);
    } else if (t == 6) {
      Q.ct.some(sm) ? rm(Q.ct) : Q.ct.push([i, j]);
    } else if (t == 7) Q.it = [i, j];
    else if (t == 8) Q.tg = [i, j];
    else if (t == 9) Q.ex = [i, j];
  }
}
function edBuild() {
  const Q = ED,
    wl = [],
    dr = [],
    F = [],
    mid = (a) => [EX0 + a[0] * CS + CS / 2, 40 + a[1] * CS + CS / 2];
  for (let j = 0; j < ER; j++) {
    let i = 0;
    while (i < EC) {
      const v = Q.g[j][i];
      if (v == 1 || v == 2) {
        let k = i;
        while (k < EC && Q.g[j][k] == v) k++;
        (v == 1 ? wl : dr).push([EX0 + i * CS, 40 + j * CS, (k - i) * CS, CS]);
        i = k;
      } else {
        if (v == 3) F.push([EX0 + i * CS, 40 + j * CS, CS, CS, "#8d5a2b", "Tempat Sorok", 1]);
        i++;
      }
    }
  }
  F.push(
    [EX0 + Q.it[0] * CS, 40 + Q.it[1] * CS, CS, CS, "#ffb300", "Barang Prank"],
    [EX0 + Q.tg[0] * CS, 40 + Q.tg[1] * CS, CS, CS, "#e53935", "Sasaran Prank"],
  );
  FLN[11] = {
    walls: wl.map(R),
    doors: dr.map(R),
    rooms: [[EX0, 40, EC * CS, ER * CS, "#e8eaf6", "LEVEL BUATAN SENDIRI"]],
    F: mk(F),
  };
  const f = FLN[11];
  f.base = f.walls.concat(f.F);
  f.F.forEach((o) => (o.c0 = o.c));
  f.bl = new Uint8Array(GW * GH);
  for (let j = 0; j < GH; j++)
    for (let i = 0; i < GW; i++) {
      const x = i * 10 + 5,
        y = j * 10 + 5;
      f.bl[j * GW + i] = f.base.some((r) => x > r.x - 9 && x < r.x + r.w + 9 && y > r.y - 9 && y < r.y + r.h + 9)
        ? 1
        : 0;
    }
  const sp = mid(Q.st),
    tg = mid(Q.tg),
    ex = mid(Q.ex),
    wp = (Q.wp.length ? Q.wp : [Q.st]).map(mid);
  CUC = Q.ct.map((c) => {
    const p = mid(c);
    return { x: p[0], y: p[1], cd: 0 };
  });
  pranks[35] = T0("Barang Prank", "🎁", { wx: tg[0], wy: tg[1], txt: Q.r || "KENA PRANK!!", em: "😱", re: "✨" });
  pranks[35].set = pranks[35].done = false;
  LV[35] = {
    no: "Level Buatan Sendiri",
    n: Q.t || "Tanpa Tajuk",
    p: 35,
    ic: "🛠️",
    fc: "😤",
    story: Q.s || "Prank Cikgu Salmah!",
    obj: "Ambil Barang Prank → pasang pada Sasaran Prank → sorok (Q) & saksikan Cikgu lari ke Pintu Keluar!",
    gn: "PINTU KELUAR",
    fn: "Custom",
    ln: Q.t || "Level Buatan Sendiri",
    px: sp[0],
    py: sp[1],
    pa: -Math.PI / 2,
    tx: wp[0][0],
    ty: wp[0][1],
    g: { x: ex[0] - 24, y: ex[1] - 24, w: 48, h: 48 },
    ex,
    wp,
    pk: [],
    np: () => [],
    s: [
      { l: "Ambil Barang Prank", at: zf(11, "Barang Prank"), ic: "🎁", r: 34, f: () => zp("Barang Prank", "🎁") },
      {
        l: "Pasang pada Sasaran Prank",
        at: zf(11, "Sasaran Prank"),
        ic: "🎯",
        r: 34,
        f: () => {
          zr();
          place(35);
          toast("Perangkap dipasang! Sorok (Q) & tunggu Cikgu!");
        },
      },
    ],
  };
}
function edTest() {
  const Q = ED;
  if (!Q.st || !Q.it || !Q.tg || !Q.ex) {
    edM("Wajib letak: 🧍 Mula, 🎁 Barang, 🎯 Sasaran & 🏁 Keluar");
    return;
  }
  edDraft();
  edBuild();
  startLevel(35);
}
function drawCU() {
  CUC.forEach((c) => {
    X.font = "24px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    X.fillText("🐱", c.x, c.y + 8);
    c.cd -= FDT;
    if (st == "play" && !pl.hid && !(pl.iv > 0) && c.cd <= 0 && D(pl.x - c.x, pl.y - c.y) < (pl.noise > 0 ? 110 : 50)) {
      c.cd = 7;
      toast("😾 Meow!! Si Comel menjerit — Cikgu dengar!");
      tone(900, 0.3, "sawtooth", 0.2, 500);
      callT(c.x, c.y, 0);
    }
  });
}
function edBoxClose() {
  if (edBox) {
    edBox.remove();
    edBox = null;
  }
}
function edBoxOpen(m) {
  edBoxClose();
  const d = document.createElement("div");
  d.style.cssText =
    "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,92vw);background:#1b2140;border:3px solid #ffd54f;border-radius:14px;padding:14px;z-index:99;color:#fff;font:15px sans-serif;box-shadow:0 8px 40px #000a";
  const ip =
    'style="width:100%;box-sizing:border-box;margin:4px 0 8px;padding:6px;border-radius:6px;border:0;font:15px sans-serif"';
  d.innerHTML =
    m == "m"
      ? "<b>📝 Tetapan Misi</b><br>Tajuk Level<input id=ed1 maxlength=40 " +
        ip +
        ">Cerita Taklimat Misi<textarea id=ed2 rows=4 maxlength=400 " +
        ip +
        "></textarea>Teks Reaksi Cikgu (bila kena prank)<input id=ed3 maxlength=50 " +
        ip +
        '><button id=edok style="padding:8px 18px">✔ OK</button>'
      : "<b>📋 Eksport / Import Kod JSON</b><textarea id=ed4 rows=7 " +
        ip +
        ' style="font:11px monospace"></textarea><button id=edcp>📋 Salin</button> <button id=edim>⬇ Muat Masuk Kod</button> <button id=edok>✖ Tutup</button><br><br>💾 Level tersimpan: <select id=edsel style="max-width:60%"></select> <button id=edop>Buka</button> <button id=eddl>Padam</button>';
  document.body.appendChild(d);
  edBox = d;
  d.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key == "Escape") edBoxClose();
  });
  d.addEventListener("pointerdown", (e) => e.stopPropagation());
  const g = (i) => d.querySelector("#" + i);
  g("edok").onclick = edBoxClose;
  if (m == "m") {
    g("ed1").value = ED.t;
    g("ed2").value = ED.s;
    g("ed3").value = ED.r;
    g("ed1").oninput = (e) => (ED.t = e.target.value);
    g("ed2").oninput = (e) => (ED.s = e.target.value);
    g("ed3").oninput = (e) => (ED.r = e.target.value);
    g("ed1").focus();
  } else {
    const ta = g("ed4"),
      sl = g("edsel"),
      fill = () => {
        sl.innerHTML = edLs()
          .map((x, i) => "<option value=" + i + ">" + x.n.replace(/</g, "") + "</option>")
          .join("");
      };
    ta.value = edEnc();
    fill();
    g("edcp").onclick = () => {
      ta.select();
      try {
        navigator.clipboard.writeText(ta.value);
      } catch (e) {
        try {
          document.execCommand("copy");
        } catch (x) {}
      }
      edM("📋 Kod disalin!");
    };
    g("edim").onclick = () => {
      try {
        edSnap();
        ED = edDec(ta.value);
        edM("✅ Level dimuat masuk!");
        edBoxClose();
      } catch (e) {
        edM("❌ Kod JSON tidak sah");
      }
    };
    g("edop").onclick = () => {
      const L = edLs()[sl.value];
      if (L) {
        try {
          edSnap();
          ED = edDec(L.d);
          ta.value = edEnc();
          edM("📂 Dibuka: " + L.n);
        } catch (e) {
          edM("Gagal buka");
        }
      }
    };
    g("eddl").onclick = () => {
      const L = edLs();
      if (L[sl.value]) {
        L.splice(sl.value, 1);
        localStorage.setItem(CLK, JSON.stringify(L));
        fill();
        edM("🗑 Dipadam");
      }
    };
  }
}
function edBtn(i) {
  if (i != 5) edConf = 0;
  if (i == 0) edTest();
  else if (i == 1) edSave();
  else if (i == 2) edBoxOpen("j");
  else if (i == 3) edBoxOpen("m");
  else if (i == 4) edUndo();
  else if (i == 5) {
    if (edConf > 0) {
      edSnap();
      ED = edNew();
      edConf = 0;
      edM("Peta baharu dibuat");
    } else {
      edConf = 3;
      edM('Klik "Baru" sekali lagi untuk padam semua!');
    }
  } else {
    edDraft();
    st = "menu";
  }
}
function edCell(x, y, t = edT) {
  const i = ((x - EX0) / CS) | 0,
    j = ((y - EY0) / CS) | 0;
  if (x >= EX0 && y >= EY0 && i < EC && j < ER) {
    edCur = { i, j };
    edPut(i, j, t);
  }
}
function edDown(x, y, rc) {
  ia();
  if (edBox) return;
  if (y >= 660) {
    const i = ((x - 20) / 138) | 0;
    if (x >= 20 && i < 7 && x < 20 + i * 138 + 132) edBtn(i);
    return;
  }
  if (y >= 38 && y < 86) {
    const i = ((x - 20) / 88) | 0;
    if (x >= 20 && i < 11 && x < 20 + i * 88 + 84) edT = i;
    return;
  }
  edSnap();
  if (rc) {
    edCell(x, y, 10);
    edDrag = 10;
    return;
  }
  edCell(x, y);
  if (edT <= 3 || edT == 10) edDrag = true;
}
function edKey(k, e) {
  if (k == "escape") {
    if (edBox) edBoxClose();
    else {
      edDraft();
      st = "menu";
    }
    return;
  }
  if (edBox) return;
  const m = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] }[k];
  if (m) {
    edCur.i = Math.max(0, Math.min(EC - 1, edCur.i + m[0]));
    edCur.j = Math.max(0, Math.min(ER - 1, edCur.j + m[1]));
    if (e.shiftKey && (edT <= 3 || edT == 10)) {
      edSnap();
      edPut(edCur.i, edCur.j, edT);
    }
    return;
  }
  if (k == " " || k == "enter") {
    edSnap();
    edPut(edCur.i, edCur.j, edT);
  } else if (k == "backspace" || k == "delete") {
    edSnap();
    edPut(edCur.i, edCur.j, 10);
  } else if (k == "x" || k == "-") edT = 10;
  else if (k == "z") edUndo();
  else if (k == "q" || k == "[") edT = (edT + 10) % 11;
  else if (k == "e" || k == "]") edT = (edT + 1) % 11;
  else if (k.length == 1 && k >= "0" && k <= "9") edT = k == "0" ? 9 : k - 1;
  else if (k == "t") edTest();
  else if (k == "s") edSave();
  else if (k == "j") edBoxOpen("j");
  else if (k == "m") edBoxOpen("m");
}
function edPad(g, E, b) {
  if (edBox) return;
  edPadT -= FDT;
  if ((gx || gy) && edPadT <= 0) {
    edPadT = 0.09;
    edCur.i = Math.max(0, Math.min(EC - 1, edCur.i + Math.sign(gx)));
    edCur.j = Math.max(0, Math.min(ER - 1, edCur.j + Math.sign(gy)));
    if (b(0) && (edT <= 3 || edT == 10)) edPut(edCur.i, edCur.j, edT);
  }
  if (E(0)) {
    edSnap();
    edPut(edCur.i, edCur.j, edT);
  }
  if (E(1)) {
    edSnap();
    edPut(edCur.i, edCur.j, 10);
  }
  if (E(4)) edT = (edT + 10) % 11;
  if (E(5)) edT = (edT + 1) % 11;
  if (E(3)) edBoxOpen("m");
  if (E(2)) edBoxOpen("j");
  if (E(8)) edSave();
  if (E(9)) edTest();
}
function edFrame() {
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.fillStyle = "#10142b";
  X.fillRect(0, 0, W, H);
  const Q = ED;
  edConf = Math.max(0, edConf - FDT);
  txt("🛠️ EDITOR LEVEL — " + (Q.t || "Tanpa Tajuk"), 250, 26, 18, "#ffd54f");
  ETOOLS.forEach((t, i) => {
    const x = 20 + i * 88,
      on = edT == i;
    rr(
      x,
      38,
      84,
      48,
      on ? (i == 10 ? "#ff5252" : "#ffd54f") : i == 10 ? "rgba(255,82,82,.22)" : "rgba(255,255,255,.14)",
    );
    txt(t[0] + " " + t[1], x + 42, 67, 12, on ? "#222" : "#fff");
  });
  for (let j = 0; j < ER; j++)
    for (let i = 0; i < EC; i++) {
      const v = Q.g[j][i];
      X.fillStyle = v == 1 ? "#90a4ae" : v == 2 ? "#ff9800" : v == 3 ? "#8d5a2b" : (i + j) % 2 ? "#252c4d" : "#2a3256";
      X.fillRect(EX0 + i * CS, EY0 + j * CS, CS, CS);
    }
  const P = (a) => [EX0 + a[0] * CS + CS / 2, EY0 + a[1] * CS + CS / 2],
    em = (a, e) => {
      if (a) {
        const p = P(a);
        X.font = "14px sans-serif";
        X.textAlign = "center";
        X.fillStyle = "#000";
        X.fillText(e, p[0], p[1] + 5);
      }
    };
  X.strokeStyle = "#ff80ab";
  X.lineWidth = 2;
  X.beginPath();
  Q.wp.forEach((a, k) => {
    const p = P(a);
    k ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1]);
  });
  X.stroke();
  Q.wp.forEach((a, k) => {
    const p = P(a);
    X.fillStyle = "#ff4081";
    X.beginPath();
    X.arc(p[0], p[1], 6, 0, 7);
    X.fill();
    txt("" + (k + 1), p[0], p[1] + 3, 9, "#fff");
  });
  em(Q.st, "🧍");
  Q.ct.forEach((a) => em(a, "🐱"));
  em(Q.it, "🎁");
  em(Q.tg, "🎯");
  em(Q.ex, "🏁");
  X.strokeStyle = edT == 10 ? "#ff5252" : "#fff";
  X.lineWidth = 2;
  X.strokeRect(EX0 + edCur.i * CS, EY0 + edCur.j * CS, CS, CS);
  {
    const wn = edWhat(edCur.i, edCur.j);
    if (wn) {
      const cx = EX0 + edCur.i * CS + CS / 2,
        cy = Math.max(EY0 + 12, EY0 + edCur.j * CS - 6),
        w = wn.length * 7 + 14;
      rr(Math.min(cx - w / 2, W - w - 4), cy - 12, w, 16, "rgba(0,0,0,.8)");
      txt((edT == 10 ? "🧽 padam: " : "") + wn, Math.min(cx, W - w / 2 - 4), cy, 10, edT == 10 ? "#ff8a80" : "#fff");
    }
  }
  ["▶ Uji & Main", "💾 Simpan", "📋 Eksport", "📝 Misi", "↶ Undo (Z)", "🗑 Baru", "◀ Menu"].forEach((b, i) => {
    rr(20 + i * 138, 660, 132, 34, ["#43a047", "#1e88e5", "#8e24aa", "#f9a825", "#00897b", "#c62828", "#546e7a"][i]);
    txt(b, 86 + i * 138, 683, 14, i == 3 ? "#222" : "#fff");
  });
  if (edMsg.t > 0) {
    edMsg.t -= FDT;
    txt(edMsg.s, 720, 26, 13, "#ffeb3b");
  } else
    txt("Klik kanan / X / Del = PADAM objek • Z undo • Q/E alat • T uji", 720, 26, 11, "#90a4ae", "center", "normal");
}
const edP = (e) => {
  const r = C.getBoundingClientRect();
  return [((e.clientX - r.left) * W) / r.width, ((e.clientY - r.top) * H) / r.height];
};
C.addEventListener("pointermove", (e) => {
  if (st != "edit" || edBox) return;
  const [x, y] = edP(e);
  if (edDrag) edCell(x, y, edDrag == 10 ? 10 : edT);
  else {
    const i = ((x - EX0) / CS) | 0,
      j = ((y - EY0) / CS) | 0;
    if (x >= EX0 && y >= EY0 && i < EC && j < ER) edCur = { i, j };
  }
});
addEventListener("pointerup", () => {
  edDrag = false;
});
const _ea = endAct;
endAct = function () {
  if ((lv == 35 || XM()) && st == "win") {
    st = lv == 35 ? "edit" : XM() ? "sel" : "menu";
    return;
  }
  _ea();
};
const _rw = recW;
recW = function () {
  if (XM()) {
    cdn[lv] = 0;
    ST[lv] = 0;
    return;
  }
  _rw();
};

/* ===== V12: BABAK 6 — HARI SUKAN TAHUNAN ===== */
FLN.push({
  walls: [
    [20, 40, 960, 12],
    [20, 40, 12, 640],
    [968, 40, 12, 640],
    [20, 668, 420, 12],
    [560, 668, 408, 12],
  ].map(R),
  doors: [],
  rooms: [
    [32, 52, 936, 616, "#9ccc65", "PADANG SEKOLAH"],
    [100, 380, 780, 200, "#c8643c", "TREK LARIAN"],
    [100, 380, 18, 200, "#fff", "GARISAN MULA"],
    [380, 56, 240, 110, "#fffde7", "ASTAKA VIP"],
    [32, 56, 260, 110, "#c5e1a5", "KHEMAH RUMAH SUKAN"],
    [700, 56, 268, 110, "#c5e1a5", "KHEMAH RUMAH SUKAN"],
    [700, 190, 268, 100, "#ffcdd2", "PBSM & STOR SUKAN"],
    [740, 550, 200, 80, "#b2dfdb", "GERAI MINUMAN"],
    [440, 636, 120, 32, "#eeeeee", "PAGAR KELUAR"],
  ],
  F: mk([
    [40, 70, 110, 70, "#e53935", "Khemah Rumah Merah", 1],
    [170, 70, 110, 70, "#1e88e5", "Khemah Rumah Biru", 1],
    [720, 70, 110, 70, "#fdd835", "Khemah Rumah Kuning", 1],
    [850, 70, 110, 70, "#43a047", "Khemah Rumah Hijau", 1],
    [380, 58, 240, 40, "#fff59d", "Astaka VIP", 1],
    [420, 84, 16, 18, "#29b6f6", "Botol Air VIP Cikgu"],
    [560, 70, 44, 28, "#6d4c41", "Peti Simpanan Hadiah"],
    [400, 150, 200, 26, "#7e57c2", "Pentas Penyampaian Hadiah"],
    [490, 152, 22, 14, "#ffd54f", "Pingat Emas VIP"],
    [60, 430, 90, 28, "#8d6e63", "Meja Hakim"],
    [90, 424, 24, 10, "#222", "Pistol Pelepas (Starting Gun)"],
    [60, 330, 110, 70, "#8d6e63", "Khemah Hakim", 1],
    [180, 350, 26, 14, "#ec407a", "Kasut Sukan Khas Cikgu"],
    [650, 330, 100, 28, "#8d6e63", "Meja Urusetia"],
    [690, 324, 22, 10, "#ffa000", "Megafon / Hailer Cikgu"],
    [720, 200, 110, 70, "#ef9a9a", "Khemah PBSM", 1],
    [850, 200, 110, 80, "#6d4c41", "Stor Alatan Sukan"],
    [760, 560, 160, 50, "#26a69a", "Gerai Minuman"],
    [300, 230, 60, 40, "#ffb74d", "Timbunan Kotak", 1],
    [560, 250, 60, 40, "#ffb74d", "Timbunan Kotak", 1],
  ]),
});
{
  const f = FLN[9];
  f.base = f.walls.concat(f.F);
  f.F.forEach((o) => (o.c0 = o.c));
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
pranks.push(
  T0("Bekas Serbuk Konfeti & Buih", "🎉", { wx: 110, wy: 405, txt: "APA BENDA MELETUP NI?! 🎉😳", em: "😳", re: "🎉" }),
  T0("Botol Pati Cuka & Garam", "🍋", { wx: 430, wy: 120, txt: "UWEKKK MASAM NAK MATIII!! 🍋🤢", em: "🤢", re: "🍋" }),
  T0("Cip Rakaman Suara Ayam", "🐓", { wx: 700, wy: 305, txt: "KENAPA AKU BERKOKOK NI?! 🐓📢", em: "😵", re: "🐓" }),
  T0("Gam Kuat Industri", "🧴", { wx: 193, wy: 330, txt: "KASUT AKU TAK BOLEH ANGKAT!! 👟😱", em: "😱", re: "👟" }),
  T0("Pingat Coklat Mudah Cair", "🍫", { wx: 500, wy: 195, txt: "BAJU AKU KOTORRR!! 🏅🍫😭", em: "😭", re: "🍫" }),
);
const zs = (n) => zf(9, n);
const SPX = {
  gn: "PAGAR KELUAR PADANG",
  fn: "Padang",
  ln: "Padang Sekolah",
  px: 500,
  py: 640,
  pa: -Math.PI / 2,
  tx: 300,
  ty: 300,
  g: { x: 440, y: 610, w: 120, h: 58 },
  ex: [500, 655],
  wp: [
    [300, 300],
    [110, 405],
    [430, 125],
    [560, 125],
    [700, 305],
    [193, 330],
    [500, 300],
    [600, 500],
    [300, 520],
    [850, 520],
  ],
  pk: [
    [300, 330],
    [600, 480],
  ],
  np: () => [
    GZ(150, 480, 0, "#6a1b9a", "Cikgu Hakim Zul"),
    GZ(
      560,
      320,
      [
        [560, 320],
        [560, 480],
        [400, 480],
      ],
      "#00838f",
      "Cikgu Hakim Mimi",
    ),
    GZ(
      250,
      265,
      [
        [100, 265],
        [300, 265],
      ],
      "#1565c0",
      "Pengawas Sukan Amir",
    ),
    GZ(
      800,
      300,
      [
        [760, 300],
        [940, 300],
      ],
      "#1565c0",
      "Pengawas Sukan Dina",
    ),
    MZ(250, 440, "🏃", [
      [250, 440],
      [800, 440],
    ]),
    MZ(300, 500, "🤸"),
    MZ(600, 440, "🏃", [
      [600, 440],
      [300, 440],
    ]),
    MZ(850, 330, "🥤"),
    MZ(500, 260, "📣"),
    MZ(640, 230, "🏅"),
    MZ(180, 250, "🧢"),
    MZ(780, 500, "🩹"),
  ],
};
LV.push(
  {
    ...SPX,
    no: "Babak 6: Level 26",
    n: "Pistol Pelepas Konfeti",
    p: 30,
    ic: "🔫",
    fc: "😤",
    story:
      "Hari Sukan Tahunan! Cikgu Salmah bertugas melepaskan peserta pecut 100m dengan penuh gaya. Tapi peluru pistol itu... entah kenapa nampak macam bekas serbuk parti. Memang kebetulan. Memang.",
    obj: "Ambil Bekas Serbuk Konfeti & Buih di Khemah Rumah Kuning → tukar peluru Pistol Pelepas di Meja Hakim → sorok (Q) & tunggu Cikgu tembak!",
    s: [
      {
        l: "Ambil Bekas Serbuk Konfeti & Buih",
        at: zs("Khemah Rumah Kuning"),
        ic: "🎉",
        r: 34,
        f: () => zp("Bekas Serbuk Konfeti & Buih", "🎉"),
      },
      {
        l: "Tukar peluru Pistol Pelepas",
        at: zs("Pistol Pelepas (Starting Gun)"),
        ic: "🔫",
        r: 34,
        f: () => {
          zr();
          place(30);
          toast("Peluru ditukar! 🎉 Sorok (Q) & tunggu Cikgu tembak!");
        },
      },
    ],
  },
  {
    ...SPX,
    tx: 500,
    ty: 300,
    no: "Babak 6: Level 27",
    n: "Air Isotonik Masam Melampau",
    p: 31,
    ic: "🍋",
    fc: "😅",
    story:
      'Penat menjerit di tengah panas, Cikgu Salmah mahu meneguk air isotonik sejuk di Astaka VIP. Malangnya, ada tangan nakal yang "menambah perisa" ke dalam botolnya...',
    obj: "Ambil Botol Pati Cuka & Garam di Gerai Minuman → tuang ke Botol Air VIP Cikgu di Astaka → sorok (Q) & tunggu Cikgu minum!",
    s: [
      {
        l: "Ambil Botol Pati Cuka & Garam",
        at: zs("Gerai Minuman"),
        ic: "🍋",
        r: 34,
        f: () => zp("Botol Pati Cuka & Garam", "🍋"),
      },
      {
        l: "Tuang ke Botol Air VIP Cikgu",
        at: zs("Botol Air VIP Cikgu"),
        ic: "🧃",
        r: 34,
        f: () => {
          zr();
          place(31);
          toast('Air isotonik dah "dirasa"! 🍋 Sorok (Q) & tunggu!');
        },
      },
    ],
  },
  {
    ...SPX,
    tx: 300,
    ty: 300,
    no: "Babak 6: Level 28",
    n: "Megafon Suara Ayam Berkokok",
    p: 32,
    ic: "🐓",
    fc: "😠",
    story:
      "Cikgu Salmah asyik memarahi pelajar menggunakan megafon. Hari ini megafonnya akan mendapat... suara baharu. Satu padang akan menjadi saksi!",
    obj: "Ambil Cip Rakaman Suara Ayam di Stor Sukan → pasang pada Megafon Cikgu di meja urusetia → sorok (Q) & tunggu Cikgu bercakap!",
    s: [
      {
        l: "Ambil Cip Rakaman Suara Ayam",
        at: zs("Stor Alatan Sukan"),
        ic: "🐓",
        r: 34,
        f: () => zp("Cip Rakaman Suara Ayam", "🐓"),
      },
      {
        l: "Pasang cip pada Megafon Cikgu",
        at: zs("Megafon / Hailer Cikgu"),
        ic: "📢",
        r: 34,
        f: () => {
          zr();
          place(32);
          toast("Cip dipasang! 🐓 Sorok (Q) & tunggu Cikgu bercakap!");
        },
      },
    ],
  },
  {
    ...SPX,
    tx: 500,
    ty: 300,
    no: "Babak 6: Level 29",
    n: "Kasut Lari Melekat Di Trek",
    p: 33,
    ic: "👟",
    fc: "😎",
    story:
      "Cikgu Salmah nak tunjuk demo larian gaya profesional depan murid-murid. Kasut sukan khasnya sudah sedia di Khemah Hakim... dengan sedikit gam. Sedikit sahaja. Industri.",
    obj: "Ambil Gam Kuat Industri di Stor Sukan → sapu pada Kasut Sukan Khas Cikgu di Khemah Hakim → sorok (Q) & tunggu Cikgu melangkah!",
    s: [
      {
        l: "Ambil Gam Kuat Industri",
        at: zs("Stor Alatan Sukan"),
        ic: "🧴",
        r: 34,
        f: () => zp("Gam Kuat Industri", "🧴"),
      },
      {
        l: "Sapu gam pada Kasut Sukan Cikgu",
        at: zs("Kasut Sukan Khas Cikgu"),
        ic: "👟",
        r: 34,
        f: () => {
          zr();
          place(33);
          toast("Kasut dah melekat! 👟 Sorok (Q) & tunggu Cikgu lari!");
        },
      },
    ],
  },
  {
    ...SPX,
    tx: 500,
    ty: 300,
    no: "Babak 6: Level 30",
    n: "Pingat Emas Coklat Cair",
    p: 34,
    ic: "🏅",
    fc: "🤩",
    story:
      "Penutup Babak 6! Cikgu Salmah sudah bersiap mengalungkan pingat emas VIP di Pentas Hadiah. Malangnya pingat itu bakal bertukar menjadi sesuatu yang sangat... manis dan sangat cair.",
    obj: "Cari Kunci Kotak Hadiah di Meja Hakim → buka peti simpanan di Astaka → tukar Pingat Emas VIP dengan Pingat Coklat Mudah Cair → sorok (Q) & tunggu!",
    s: [
      { l: "Cari Kunci Kotak Hadiah", at: zs("Meja Hakim"), ic: "🔑", r: 34, f: () => zp("Kunci Kotak Hadiah", "🔑") },
      {
        l: "Buka peti simpanan di Astaka",
        at: zs("Peti Simpanan Hadiah"),
        ic: "📦",
        r: 34,
        f: () => {
          zr();
          zp("Pingat Coklat Mudah Cair", "🍫");
          toast("Peti terbuka! 🔓 Ambil Pingat Coklat!");
        },
      },
      {
        l: "Tukar Pingat Emas VIP dengan Pingat Coklat",
        at: zs("Pingat Emas VIP"),
        ic: "🏅",
        r: 34,
        f: () => {
          zr();
          place(34);
          toast("Pingat sudah bertukar! 🍫 Sorok (Q) & tunggu!");
        },
      },
    ],
  },
);
const rfe = (i) => {
  if (i == 30) {
    tone(1200, 0.08, "square", 0.3, 200);
    nz(0.5, 0.3, 3000);
    [1046, 1318, 1568, 1318, 1568, 2093].forEach((f, k) =>
      setTimeout(() => tone(f, 0.1, "triangle", 0.12), 200 + k * 90),
    );
  } else if (i == 31) {
    nz(0.9, 0.3, 1800);
    tone(130, 0.7, "sawtooth", 0.2, 50);
  } else if (i == 32) {
    for (let k = 0; k < 6; k++)
      setTimeout(() => {
        tone(500, 0.12, "square", 0.2, 950);
        setTimeout(() => tone(1000, 0.18, "square", 0.18, 600), 140);
      }, k * 420);
  } else if (i == 33) {
    tone(220, 0.3, "triangle", 0.2, 70);
    setTimeout(() => nz(0.3, 0.3, 500), 500);
  } else if (i == 34) {
    tone(300, 0.5, "sine", 0.2, 700);
    setTimeout(() => {
      nz(0.5, 0.25, 700);
      tone(120, 0.5, "sawtooth", 0.18, 50);
    }, 500);
  }
};
function drawSP() {
  const E = (t, x, y, z) => {
      X.font = (z || 20) + "px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#000";
      X.fillText(t, x, y);
    },
    P = pranks,
    r = T.st == "reaksi" ? T.ri : -1,
    e = 3.4 - (T.rt || 0),
    A = zs;
  [
    ["Khemah Rumah Merah", "⛺"],
    ["Khemah Rumah Biru", "⛺"],
    ["Khemah Rumah Kuning", "⛺"],
    ["Khemah Rumah Hijau", "⛺"],
    ["Khemah Hakim", "🏁"],
    ["Khemah PBSM", "⛑️"],
    ["Stor Alatan Sukan", "🏀"],
    ["Gerai Minuman", "🥤"],
    ["Astaka VIP", "👑"],
    ["Pentas Penyampaian Hadiah", "🏆"],
    ["Botol Air VIP Cikgu", "🧃"],
    ["Peti Simpanan Hadiah", "📦"],
    ["Pingat Emas VIP", "🏅"],
    ["Kasut Sukan Khas Cikgu", "👟"],
    ["Megafon / Hailer Cikgu", "📢"],
    ["Pistol Pelepas (Starting Gun)", "🔫"],
    ["Meja Urusetia", "📋"],
  ].forEach(([n, m]) =>
    FLN[9].F.filter((f) => f.n == n).forEach((f) =>
      E(m, f.x + f.w / 2, f.y + f.h / 2 + 7, Math.min(30, Math.max(14, f.h * 0.7))),
    ),
  );
  const mk = (i, n, m) => {
    if (P[i].set && !P[i].done) {
      const o = A(n);
      E(m, o.x + o.w / 2, o.y - 4, 14);
    }
  };
  mk(30, "Pistol Pelepas (Starting Gun)", "🎉");
  mk(31, "Botol Air VIP Cikgu", "🍋");
  mk(32, "Megafon / Hailer Cikgu", "🐓");
  mk(33, "Kasut Sukan Khas Cikgu", "🧴");
  mk(34, "Pingat Emas VIP", "🍫");
  if (r == 30) {
    const g = A("Pistol Pelepas (Starting Gun)");
    E("💥", g.x + 12, g.y - 6, 26);
    for (let i = 0; i < 16; i++)
      E(i % 2 ? "🎉" : "🎊", T.x + Math.sin(i * 1.9 + e * 2) * 28, T.y - 30 + ((fx * 60 + i * 11) % 52), 14);
    txt("POP!", T.x, T.y - 50, 18, "#ffeb3b");
  }
  if (r == 31) {
    for (let i = 0; i < 10; i++) E("💦", T.x + 16 + i * 6, T.y - 6 + Math.sin(i * 2 + fx * 12) * 6, 14);
    E("🍋", T.x - 18, T.y - 22, 18);
  }
  if (r == 32) {
    const g = A("Megafon / Hailer Cikgu");
    for (let i = 0; i < 3; i++) {
      X.strokeStyle = "rgba(255,160,0," + (0.7 - i * 0.2) + ")";
      X.lineWidth = 3;
      X.beginPath();
      X.arc(g.x + 11, g.y + 5, 12 + ((fx * 70 + i * 20) % 80), 0, 7);
      X.stroke();
    }
    txt("KUKURUYUKKK!!", T.x, T.y - 34 - Math.abs(Math.sin(fx * 8)) * 6, 15, "#ffb300");
    E("🐓", T.x + 22, T.y - 6, 22);
  }
  if (r == 33) {
    E("👟", T.x, T.y + 16, 20);
    E("🟤", T.x, T.y + 22, 12);
    for (let i = 0; i < 3; i++)
      E("⭐", T.x + Math.cos(fx * 5 + i * 2.1) * 18, T.y - 24 + Math.sin(fx * 5 + i * 2.1) * 6, 12);
  }
  if (r == 34) {
    X.fillStyle = "#5d4037";
    for (let i = 0; i < 9; i++) {
      X.beginPath();
      X.ellipse(T.x + Math.cos(i * 2.3) * 8, T.y + Math.sin(i * 1.9) * 7, 4 + (i % 3) * 2, 3 + (i % 2) * 2, 0, 0, 7);
      X.fill();
    }
    X.fillRect(T.x - 6, T.y + 4, 2, 8 + Math.abs(Math.sin(fx * 3)) * 5);
    X.fillRect(T.x + 3, T.y + 4, 2, 6 + Math.abs(Math.sin(fx * 4)) * 6);
    E("🍫", T.x + 20, T.y - 14, 18);
  }
}

/* ===== V12: REVERSE MODE & ENDLESS MODE ===== */
FLN.push({
  walls: [
    [20, 40, 960, 12],
    [20, 40, 12, 640],
    [968, 40, 12, 640],
    [20, 668, 960, 12],
    [20, 250, 120, 12],
    [200, 250, 200, 12],
    [460, 250, 180, 12],
    [700, 250, 140, 12],
    [900, 250, 80, 12],
    [300, 52, 12, 198],
    [560, 52, 12, 198],
    [760, 52, 12, 198],
    [20, 360, 100, 12],
    [200, 360, 360, 12],
    [640, 360, 200, 12],
    [900, 360, 80, 12],
    [500, 372, 12, 296],
    [760, 372, 12, 296],
  ].map(R),
  doors: [],
  rooms: [
    [32, 262, 936, 98, "#cfc5b4", "KORIDOR LOKER"],
    [32, 52, 268, 198, "#d9e4c4", "KELAS 5 BESTARI"],
    [312, 52, 248, 198, "#c7e3ea", "MAKMAL SAINS"],
    [572, 52, 188, 198, "#d7ccc8", "BILIK DISIPLIN"],
    [772, 52, 196, 198, "#e6d3b3", "BILIK GURU"],
    [32, 372, 468, 296, "#f3e0b0", "KANTIN"],
    [512, 372, 248, 296, "#e0e0e0", "STOR SUKAN"],
    [772, 372, 196, 296, "#d9e4c4", "PERPUSTAKAAN"],
  ],
  F: mk([
    [60, 60, 200, 14, "#2e4a3a", "Papan Hitam"],
    [60, 86, 80, 28, "#a0642d", "Meja Guru", 1],
    [90, 118, 28, 24, "#6b4a2f", "Kerusi Guru"],
    [50, 170, 36, 24, "#c9a27a", "Meja Murid"],
    [100, 170, 36, 24, "#c9a27a", "Meja Murid"],
    [220, 170, 36, 24, "#c9a27a", "Meja Murid"],
    [250, 120, 36, 24, "#c9a27a", "Meja Murid"],
    [330, 60, 210, 22, "#6d4c41", "Rak Kimia"],
    [340, 130, 70, 34, "#b0bec5", "Meja Eksperimen"],
    [460, 130, 70, 34, "#b0bec5", "Meja Eksperimen"],
    [590, 60, 150, 22, "#6d4c41", "Rak Rotan"],
    [610, 140, 110, 30, "#5d4037", "Meja Disiplin", 1],
    [790, 60, 160, 16, "#6d4c41", "Rak Alat Tulis"],
    [790, 120, 70, 30, "#8d5a2b", "Meja Cikgu Salmah", 1],
    [905, 120, 55, 30, "#8d5a2b", "Meja Guru Lain", 1],
    [790, 190, 60, 30, "#8d5a2b", "Meja Guru Lain", 1],
    [40, 264, 90, 14, "#607d8b", "Barisan Loker"],
    [210, 264, 180, 14, "#607d8b", "Barisan Loker"],
    [470, 264, 160, 14, "#607d8b", "Barisan Loker"],
    [710, 264, 120, 14, "#607d8b", "Barisan Loker"],
    [910, 264, 50, 14, "#607d8b", "Barisan Loker"],
    [260, 264, 34, 14, "#455a64", "Loker Cikgu", 1],
    [50, 420, 200, 26, "#a0642d", "Meja Makan", 1],
    [50, 480, 200, 26, "#a0642d", "Meja Makan", 1],
    [300, 420, 170, 26, "#a0642d", "Meja Makan", 1],
    [300, 480, 170, 26, "#a0642d", "Meja Makan", 1],
    [50, 620, 200, 26, "#c9a27a", "Kaunter Kantin"],
    [300, 600, 80, 30, "#8d5a2b", "Meja Khas Cikgu Salmah"],
    [320, 606, 30, 16, "#fff", "Pinggan Kuih Cikgu"],
    [680, 380, 50, 22, "#6d4c41", "Rak Sukan"],
    [540, 450, 60, 40, "#c8a165", "Kotak Sukan", 1],
    [660, 450, 60, 40, "#c8a165", "Kotak Sukan", 1],
    [790, 380, 40, 18, "#6d4c41", "Rak Buku"],
    [930, 380, 30, 18, "#6d4c41", "Rak Buku"],
    [800, 480, 60, 40, "#a0642d", "Meja Baca", 1],
  ]),
});
{
  const f = FLN[10];
  f.base = f.walls.concat(f.F);
  f.F.forEach((o) => (o.c0 = o.c));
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
pranks[35] = pranks[36] = pranks[37] = T0("-", "-", { wx: 0, wy: 0, txt: "", em: "" });
LV.push({ ...LV[34] });
let md = { t: 0, c: 0, done: 0, bad: [], gd: [], ct: [] };
const bestS = () => {
    try {
      return +localStorage.getItem("pcgBest") || 0;
    } catch (e) {
      return 0;
    }
  },
  zq = (n) => zf(10, n),
  RT = [
    [170, 135, "Meja Guru"],
    [340, 580, "Kantin"],
    [440, 110, "Makmal"],
    [240, 300, "Loker"],
  ],
  DIS = [
    [610, 105],
    [650, 105],
    [690, 105],
    [730, 105],
    [700, 215],
  ];
const DUM = { x: -99, y: -99, w: 1, h: 1 },
  SCH = {
    px: 500,
    py: 300,
    pa: -Math.PI / 2,
    g: { x: -300, y: -300, w: 1, h: 1 },
    ex: [-300, -300],
    pk: [],
    gn: "-",
    fn: "Sekolah",
    ln: "Sekolah Besar",
  };
LV.push(
  {
    ...SCH,
    no: "Mod Khas: Reverse",
    n: "Jadi Cikgu Salmah!",
    p: 36,
    ic: "👵",
    fc: "😠",
    tx: -300,
    ty: -300,
    wp: [[-300, -300]],
    story:
      "Kali ini awak ialah Cikgu Salmah! 5 pelajar nakal sedang menyelinap ke Meja Guru, Kantin, Makmal dan Loker untuk pasang prank. Ronda, kejar dan tekan AKSI (Space/E/sentuh) bila dekat untuk tangkap mereka dan hantar ke Bilik Disiplin. Tangkap semua dalam 3 minit — jangan biar 3 prank siap!",
    obj: "Tangkap 5 pelajar nakal → hantar ke Bilik Disiplin → jangan biar 3 prank siap • masa 3 minit",
    s: [{ l: "Tangkap pelajar nakal", at: DUM, ic: "👵", r: 1, f: () => {} }],
    np: () => {
      md = { t: 180, c: 0, done: 0, bad: [], gd: [], ct: [] };
      ["Ali", "Siti", "Joe", "Mat", "Dina"].forEach((nm, i) => {
        const p = [
            [120, 300],
            [500, 320],
            [700, 300],
            [275, 540],
            [860, 420],
          ][i],
          n = MZ(p[0], p[1], "😈");
        Object.assign(n, { nm: nm + " Nakal", caught: false, st: "new", k: -1, prog: 0 });
        md.bad.push(n);
      });
      return md.bad.concat([MZ(430, 330, "📖"), MZ(600, 310, "🥤"), MZ(380, 470, "🍛")]);
    },
  },
  {
    ...SCH,
    no: "Mod Khas: Endless",
    n: "Mod Tanpa Henti",
    p: 37,
    ic: "♾️",
    fc: "😎",
    tx: 500,
    ty: 520,
    wp: [
      [500, 305],
      [170, 300],
      [430, 300],
      [670, 300],
      [870, 300],
      [150, 400],
      [530, 520],
      [900, 540],
      [275, 540],
    ],
    get story() {
      return (
        "Prank rawak tanpa henti! Setiap prank berjaya: +1 Kombo & +25 saat. Cikgu makin laju, dan setiap 2 kombo muncul Pengawas atau Kucing Si Comel. Rekod Kombo Tertinggi (Best Streak): " +
        bestS() +
        " 🏆"
      );
    },
    obj: "Ikut misi di atas skrin: ambil barang → pasang prank → ulang selagi masa ada!",
    s: [{ l: "Misi prank rawak", at: DUM, ic: "♾️", r: 1, f: () => {} }],
    np: () => {
      md = { t: 75, c: 0, done: 0, bad: [], gd: [], ct: [], has: false, m: null };
      mdMk();
      return [MZ(430, 330, "📖"), MZ(600, 310, "🥤"), MZ(380, 470, "🍛"), MZ(850, 430, "🧃")];
    },
  },
);
function mdStart(n) {
  ia();
  startLevel(n);
}
function rvNew(n) {
  let k;
  do k = (Math.random() * 4) | 0;
  while (k == n.k);
  n.k = k;
  n.st = "walk";
  n.prog = 0;
  n.pth = path(n.x, n.y, RT[k][0], RT[k][1]);
}
function mdMk() {
  const I = [
      ["Paku Tekan", "📌"],
      ["Serbuk Cili", "🌶️"],
      ["Cip Suara", "💾"],
      ["Gam Kuat", "🧴"],
      ["Buih Salji", "❄️"],
      ["Ular Getah", "🐍"],
    ],
    S = ["Rak Alat Tulis", "Rak Kimia", "Rak Sukan", "Kaunter Kantin", "Rak Buku"],
    Dd = ["Kerusi Guru", "Meja Eksperimen", "Pinggan Kuih Cikgu", "Loker Cikgu", "Meja Cikgu Salmah"],
    i = I[(Math.random() * 6) | 0],
    a = S[(Math.random() * 5) | 0],
    b = Dd[(Math.random() * 5) | 0];
  md.m = { it: i[0], ic: i[1], sn: a, dn: b, src: zq(a), dst: zq(b) };
  md.has = false;
  LV[37].s[0].l = "Misi: " + i[0] + " → " + b;
}
function mdBest() {
  if (md.c > bestS()) {
    try {
      localStorage.setItem("pcgBest", md.c);
    } catch (e) {}
  }
}
function mdCatch(b) {
  b.caught = true;
  b.st = "dis";
  const sp = DIS[md.bad.filter((x) => x.caught).length - 1];
  b.x = sp[0];
  b.y = sp[1];
  b.pth = [];
  b.e = "🔒";
  toast("🚔 " + b.nm + " ditangkap & dihantar ke Bilik Disiplin!");
  tone(660, 0.15, "square", 0.2, 330);
  if (md.bad.every((x) => x.caught)) winG();
}
function mdDone() {
  zr();
  md.has = false;
  md.c++;
  md.t += 25;
  toast("🎉 Prank berjaya! Kombo " + md.c + " • +25 saat");
  [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.2, "triangle", 0.18), i * 90));
  mdBest();
  if (md.c % 2 == 0) {
    if ((md.c / 2) % 2) {
      if (md.gd.length < 3) {
        const g = GZ(880, 420, 0, "#1565c0", "Pengawas");
        g.cd = 1e9;
        g.pth = [];
        md.gd.push(g);
        NP.push(g);
        toast("⚠️ Pengawas sekolah mula meronda!");
      }
    } else if (md.ct.length < 3) {
      const p = [
          [230, 300],
          [430, 540],
          [870, 330],
        ][md.ct.length],
        c = MZ(p[0], p[1], "🐱");
      c.cd = 0;
      md.ct.push(c);
      NP.push(c);
      toast("🐱 Si Comel muncul — jangan bising!");
    }
  }
  mdMk();
}
function mdAct() {
  if (lv == 36) {
    const b = md.bad.find((n) => !n.caught && D(n.x - pl.x, n.y - pl.y) < 54);
    return b ? { l: "Tangkap " + b.nm + "!", f: () => mdCatch(b) } : null;
  }
  const m = md.m;
  if (!m) return null;
  return nearR(md.has ? m.dst : m.src, 34)
    ? md.has
      ? { l: "Pasang prank pada " + m.dn, f: mdDone }
      : {
          l: "Ambil " + m.it + " " + m.ic,
          f: () => {
            zp(m.it, m.ic);
            md.has = true;
            toast("Dapat " + m.it + "! Pergi ke " + m.dn);
          },
        }
    : null;
}
function mdTgt() {
  if (lv == 36) {
    const b =
      md.bad.filter((n) => !n.caught).sort((a, c) => D(a.x - pl.x, a.y - pl.y) - D(c.x - pl.x, c.y - pl.y))[0] || pl;
    return { x: b.x, y: b.y, l: "😈 Pelajar nakal" };
  }
  const r = md.has ? md.m.dst : md.m.src;
  return { x: r.x + r.w / 2, y: r.y + r.h / 2, l: md.has ? "📍 Pasang di " + md.m.dn : "🎒 Ambil " + md.m.it };
}
function mdTick(dt) {
  md.t -= dt;
  if (md.t <= 0) {
    toast("⏰ Masa tamat!");
    md.why =
      lv == 36
        ? "Masa 3 minit tamat — masih ada pelajar nakal berkeliaran di sekolah!"
        : "Masa habis sebelum sempat pasang prank seterusnya!";
    if (lv == 37) mdBest();
    lose();
    return;
  }
  setF(0);
  if (lv == 36) {
    md.bad.forEach((n) => {
      if (n.caught) return;
      if (n.st == "new") rvNew(n);
      const d = D(n.x - pl.x, n.y - pl.y);
      if (n.st == "walk") {
        mvN(n, dt, d < 140 ? 100 : 58);
        n.sk = (n.sk || 0) + dt;
        if (D(n.x - (n.lx || 0), n.y - (n.ly || 0)) > 3) {
          n.lx = n.x;
          n.ly = n.y;
          n.sk = 0;
        } else if (n.sk > 2.5) {
          n.sk = 0;
          n.x = 500;
          n.y = 320;
          rvNew(n);
        }
        if (!n.pth.length) {
          if (D(n.x - RT[n.k][0], n.y - RT[n.k][1]) < 60) {
            n.st = "set";
            n.prog = 0;
          } else {
            n.x = 500;
            n.y = 320;
            rvNew(n);
          }
        }
      } else {
        n.prog += dt / 8;
        n.a = Math.atan2(RT[n.k][1] - n.y, RT[n.k][0] - n.x);
        if (d < 110 && los(n.x, n.y, pl.x, pl.y)) {
          toast("😈 " + n.nm + " nampak awak — lari!");
          rvNew(n);
        } else if (n.prog >= 1) {
          md.done++;
          toast("😈 " + n.nm + " siap pasang prank di " + RT[n.k][2] + "! (" + md.done + "/3)");
          tone(200, 0.4, "sawtooth", 0.2, 100);
          if (md.done >= 3) {
            md.why = "3 prank sudah siap dipasang — sekolah jadi huru-hara!";
            lose();
            return;
          }
          rvNew(n);
        }
      }
    });
  } else {
    md.gd.forEach((g) => {
      g.tp = (g.tp || 0) - dt;
      if (g.tp <= 0) {
        g.tp = 0.5;
        g.pth = path(g.x, g.y, pl.x, pl.y);
      }
      mvN(g, dt, 62 + md.c * 3);
      if (D(g.x - pl.x, g.y - pl.y) < 18 && !pl.hid) {
        toast("🔦 Pengawas tangkap awak!");
        md.why = "Pengawas sekolah menangkap awak!";
        mdBest();
        lose();
      }
    });
    md.ct.forEach((c) => {
      c.cd -= dt;
      if (c.cd <= 0 && !pl.hid && !(pl.iv > 0) && D(c.x - pl.x, c.y - pl.y) < (pl.noise > 0 ? 110 : 50)) {
        c.cd = 7;
        toast("😾 Meow!! Si Comel menjerit!");
        tone(900, 0.3, "sawtooth", 0.2, 500);
        callT(c.x, c.y, 0);
      }
    });
  }
  setF(pl.fl);
}
function drawRV() {
  md.bad.forEach((n) => {
    if (n.caught) return;
    if (n.st == "set") {
      rr(n.x - 15, n.y - 24, 30, 6, "#000");
      rr(n.x - 14, n.y - 23, 28 * Math.min(1, n.prog), 4, "#ff5252");
      txt("😈 memasang...", n.x, n.y - 30, 10, "#ffeb3b");
    } else txt("😈", n.x, n.y - 18, 14);
  });
  txt("👵 Cikgu Salmah", pl.x, pl.y - 22, 11, "#ffe082");
}
function drawEN() {
  const m = md.m;
  if (!m) return;
  const r = md.has ? m.dst : m.src,
    b = Math.sin(fx * 6) * 4;
  txt(md.has ? "🎯" : "⭐", r.x + r.w / 2, r.y - 6 + b, 20);
}
const _up = update;
update = function (dt) {
  _up(dt);
  if (lv >= 36 && lv <= 37 && st == "play") mdTick(dt);
};
const _ut = updT;
updT = function (dt) {
  if (lv == 36) return;
  _ut(lv == 37 ? dt * (1 + Math.min(0.6, md.c * 0.06)) : dt);
};
const _gx = getX;
getX = function () {
  return lv >= 36 && lv <= 37 ? mdAct() : _gx();
};
const _tg = tgt;
tgt = function () {
  return lv >= 36 && lv <= 37 ? mdTgt() : _tg();
};
const _ls = lose;
lose = function () {
  if (lv == 37) {
    if (!md.why) md.why = "Cikgu Salmah menangkap awak!";
    mdBest();
  }
  _ls();
};
const mdLoseTxt = () => (md.why || "") + (lv == 37 ? "  •  Kombo: " + md.c + "  •  Terbaik: " + bestS() : "");
const _dp = drawP;
drawP = function () {
  if (lv == 36 && !pl.hid) {
    const o = { x: T.x, y: T.y, a: T.a, st: T.st };
    T.x = pl.x;
    T.y = pl.y;
    T.a = pl.dir || 0;
    T.st = "patrol";
    drawT();
    T.x = o.x;
    T.y = o.y;
    T.a = o.a;
    T.st = o.st;
  } else _dp();
};
const _dr = draw;
draw = function () {
  _dr();
  if (lv >= 36 && lv <= 37 && (st == "play" || st == "pause")) {
    X.setTransform(1, 0, 0, 1, 0, 0);
    const m = Math.max(0, md.t | 0),
      tt = ((m / 60) | 0) + ":" + String(m % 60).padStart(2, "0");
    rr(W / 2 - 250, 6, 500, 34, "rgba(0,0,0,.65)");
    txt(
      lv == 36
        ? "⏱ " + tt + "   😈 Tangkap " + md.bad.filter((b) => b.caught).length + "/5   ⚠ Prank siap " + md.done + "/3"
        : "⏱ " + tt + "   🔥 Kombo " + md.c + "   🏆 Terbaik " + bestS(),
      W / 2,
      29,
      15,
      "#ffeb3b",
    );
    if (lv == 37 && md.m)
      txt(
        md.has
          ? "📍 Pasang " + md.m.it + " " + md.m.ic + " pada " + md.m.dn
          : "🎒 Ambil " + md.m.it + " " + md.m.ic + " di " + md.m.sn,
        W / 2,
        62,
        13,
        "#fff",
      );
  }
};

/* ===== V12.1: DATA — SIMPAN / MUAT / RESET & DEVELOPER ===== */
const DEVCODE = "cikgurahsia";
let DEV = { on: 0, unl: 0, god: 0, dbg: 0 },
  datRet = "menu",
  datSel = 0,
  datMsg = { t: 0, s: "" },
  datArm = { k: "", t: 0 },
  DV = null;
try {
  Object.assign(DEV, JSON.parse(localStorage.getItem("pcgDev")) || {});
} catch (e) {}
const dsv = () => {
    try {
      localStorage.setItem("pcgDev", JSON.stringify(DEV));
    } catch (e) {}
  },
  dm = (s, t) => {
    datMsg = { t: t || 3.5, s };
  };
const datKeys = () => {
  try {
    return Object.keys(localStorage)
      .filter((k) => k.startsWith("pcg"))
      .sort();
  } catch (e) {
    return [];
  }
};
const datCtx = () => setRet == "pause" && datRet == "set" && lv < LV.length && pl && T;
function datReload() {
  let o = null;
  try {
    o = JSON.parse(localStorage.getItem("pcg10"));
  } catch (e) {}
  cdn = o && Array.isArray(o.cdn) ? o.cdn : [];
  ST = o && Array.isArray(o.ST) ? o.ST : [];
  SH = Object.assign({ k: 0, b: 0, r: 0 }, (o && o.SH) || {});
  dif = o && o.dif != null ? o.dif : 1;
  WAL = (o && o.WAL) || null;
  while (cdn.length < 35) cdn.push(0);
  while (ST.length < 35) ST.push(0);
  try {
    DEV = Object.assign({ on: 0, unl: 0, god: 0, dbg: 0 }, JSON.parse(localStorage.getItem("pcgDev")) || {});
  } catch (e) {}
}
function datEnc() {
  const ls = {};
  datKeys().forEach((k) => {
    ls[k] = localStorage.getItem(k);
  });
  const j = JSON.stringify({ g: "pcg", v: 12, t: Date.now(), ls });
  try {
    return btoa(unescape(encodeURIComponent(j)));
  } catch (e) {
    return j;
  }
}
function datDec(t) {
  t = (t || "").trim();
  let j = t;
  if (t[0] != "{") j = decodeURIComponent(escape(atob(t)));
  const o = JSON.parse(j);
  if (!o || o.g != "pcg" || !o.ls) throw 0;
  return o;
}
function datExport() {
  sv();
  const c = datEnc();
  try {
    navigator.clipboard && navigator.clipboard.writeText(c);
  } catch (e) {}
  prompt("Kod simpanan awak (cuba disalin ke papan klip). Tekan Ctrl+C untuk salin:", c);
  dm("📤 Kod simpanan dieksport (" + c.length + " aksara)");
}
function datApply(t) {
  try {
    const o = datDec(t),
      ks = Object.keys(o.ls).filter((k) => k.startsWith("pcg") && typeof o.ls[k] == "string");
    if (!ks.length) throw 0;
    ks.forEach((k) => localStorage.setItem(k, o.ls[k]));
    datReload();
    dm("📥 Import berjaya: " + ks.length + " item dimuat");
  } catch (e) {
    dm("⚠ Fail/kod simpanan tidak sah!");
  }
}
function datFile() {
  sv();
  const c = datEnc(),
    d = new Date(),
    p = (n) => String(n).padStart(2, "0"),
    nm =
      "prank-cikgu-save-" +
      d.getFullYear() +
      p(d.getMonth() + 1) +
      p(d.getDate()) +
      "-" +
      p(d.getHours()) +
      p(d.getMinutes()) +
      ".txt";
  try {
    const b = new Blob([c], { type: "text/plain" }),
      u = URL.createObjectURL(b),
      a = document.createElement("a");
    a.href = u;
    a.download = nm;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(u);
    }, 4000);
    dm("⬇ Fail simpanan dimuat turun: " + nm);
  } catch (e) {
    dm('⚠ Muat turun gagal — guna "Salin Kod" sebagai ganti');
  }
}
let datFI = null;
function datPick() {
  if (!datFI) {
    datFI = document.createElement("input");
    datFI.type = "file";
    datFI.accept = ".txt,.json,text/plain,application/json";
    datFI.style.cssText = "position:fixed;left:-999px;top:0;opacity:0";
    document.body.appendChild(datFI);
    datFI.addEventListener("change", () => {
      const f = datFI.files && datFI.files[0];
      if (!f) return;
      const R = new FileReader();
      R.onload = () => datApply(String(R.result || ""));
      R.onerror = () => dm("⚠ Gagal baca fail");
      R.readAsText(f);
      datFI.value = "";
    });
  }
  datFI.click();
}
function datCopyCode() {
  sv();
  const c = datEnc();
  let ok = false;
  try {
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(c)
        .then(() => dm("📋 Kod disalin ke papan klip"))
        .catch(() => prompt("Salin kod ini:", c));
      ok = true;
    }
  } catch (e) {}
  if (!ok) prompt("Salin kod ini:", c);
}
function datPaste() {
  const t = prompt("Tampal kod simpanan di sini:");
  if (t) datApply(t);
}
function datImport() {
  const t = prompt("Tampal kod simpanan di sini:");
  if (!t) return;
  try {
    const o = datDec(t),
      ks = Object.keys(o.ls).filter((k) => k.startsWith("pcg") && typeof o.ls[k] == "string");
    if (!ks.length) throw 0;
    if (!confirm("Timpa data sekarang dengan " + ks.length + " item daripada kod ini?")) return;
    ks.forEach((k) => localStorage.setItem(k, o.ls[k]));
    datReload();
    dm("📥 Import berjaya: " + ks.length + " item dimuat");
  } catch (e) {
    dm("⚠ Kod simpanan tidak sah!");
  }
}
function datReset(k) {
  if (datArm.k != k || datArm.t <= 0) {
    datArm = { k, t: 4 };
    dm("⚠ Tekan SEKALI LAGI dalam 4 saat untuk SAHKAN reset!", 4);
    return;
  }
  datArm = { k: "", t: 0 };
  if (k == "lvl") {
    cdn.fill(0);
    ST.fill(0);
    WAL = { e: 0, s: 0 };
    sv();
    dm("♻ Kemajuan level & coins di-reset");
  } else if (k == "shop") {
    SH = { k: 0, b: 0, r: 0 };
    dompet().s = 0;
    sv();
    dm("♻ Item Kedai Coins di-reset");
  } else if (k == "rec") {
    ["pcgBest", "pcgCL", "pcgCLd"].forEach((x) => localStorage.removeItem(x));
    try {
      ED = null;
    } catch (e) {}
    dm("♻ Rekod Endless & level custom dipadam");
  } else {
    datKeys().forEach((x) => localStorage.removeItem(x));
    DEV = { on: 0, unl: 0, god: 0, dbg: 0 };
    datReload();
    try {
      ED = null;
    } catch (e) {}
    dm("☠ SEMUA data dipadam — game kembali baharu");
  }
  tone(200, 0.3, "sawtooth", 0.15, 80);
}
function datDevOn() {
  if (DEV.on) {
    DEV.on = 0;
    dsv();
    dm("Mod Developer DIMATIKAN");
    return;
  }
  const c = prompt("Masukkan kod developer:");
  if (c === DEVCODE) {
    DEV.on = 1;
    dsv();
    dm("🧑‍💻 Mod Developer DIHIDUPKAN");
    tone(880, 0.15, "triangle", 0.2);
  } else if (c != null) dm("⚠ Kod salah");
}
const datTg = (k) => {
  DEV[k] = DEV[k] ? 0 : 1;
  dsv();
  dm(
    k == "unl"
      ? "🔓 Buka semua level: " + (DEV.unl ? "HIDUP" : "MATI")
      : k == "god"
        ? "🛡 Mod Tuhan: " + (DEV.god ? "HIDUP" : "MATI")
        : "🐞 Overlay debug: " + (DEV.dbg ? "HIDUP" : "MATI"),
  );
};
const dwr = (a) =>
  a.flatMap((t) => {
    const o = [];
    while (t.length > 104) {
      let k = t.lastIndexOf(" ", 104);
      if (k < 20) k = 104;
      o.push(t.slice(0, k));
      t = "    " + t.slice(k).trim();
    }
    o.push(t);
    return o;
  });
function datRaw() {
  const L = ["Kunci simpanan (localStorage):"];
  datKeys().forEach((k) => L.push("  • " + k + "   (" + (localStorage.getItem(k) || "").length + " bait)"));
  L.push(
    "",
    "Ringkasan kemajuan:",
    "  Level tamat: " +
      cdn.filter((x) => x).length +
      "/" +
      lvTot() +
      "  →  " +
      (cdn
        .map((c, i) => (c ? i + 1 : 0))
        .filter(Boolean)
        .join(", ") || "tiada"),
    "  Coins: " + stT() + " terkumpul • " + stS() + " dibelanja • " + stA() + " baki",
    "  Item kedai: " + JSON.stringify(SH) + "  •  Tahap: " + DF[dif].n,
    "  Rekod Endless terbaik: " + bestS(),
  );
  let cl = [];
  try {
    cl = edLs();
  } catch (e) {}
  L.push(
    "  Level custom: " + cl.length + (cl.length ? "  →  " + cl.map((x) => x.n).join(", ") : ""),
    "  Mod Developer: " + JSON.stringify(DEV),
    "",
    "Data mentah pcg10:",
  );
  const raw = localStorage.getItem("pcg10") || "(kosong)";
  for (let i = 0; i < raw.length; i += 100) L.push("  " + raw.slice(i, i + 100));
  DV = { t: "🗃 Data Simpanan Mentah", l: dwr(L), o: 0 };
}
function datStars() {
  while (ST.length < LV.length) ST.push(0);
  ST.fill(1);
  SH = {};
  SHI.forEach((i) => (SH[i.k] = 1));
  dompet().e += 10000;
  sv();
  dm("🪙 Semua level 10000 🪙 & semua item kedai dibuka");
}
function datCheck() {
  if (setRet == "pause" && datRet == "set") {
    dm("⚠ Pengesah hanya boleh dijalankan dari Menu Utama (bukan semasa bermain)");
    return;
  }
  const keep = { lv, st, tab },
    R = [],
    N = LV.length;
  let ok = 0,
    wn = 0;
  for (let i = 0; i < N; i++) {
    const v = LV[i],
      is = [],
      lb = LN(i) + " • " + (v.n || "?");
    try {
      lv = i;
      reset();
      const p = pranks[v.p];
      if (!v.n) is.push("tiada nama");
      if (!v.story) is.push("tiada cerita");
      if (!v.obj) is.push("tiada objektif");
      if (!p) is.push("prank tiada");
      else if (i >= 10 && !p.txt) is.push("teks reaksi kosong");
      if (!WP || !WP.length) is.push("tiada waypoint Cikgu");
      const GWd = GW,
        fr = (x, y) =>
          !bl[Math.max(0, Math.min(GH - 1, (y / 10) | 0)) * GWd + Math.max(0, Math.min(GWd - 1, (x / 10) | 0))];
      setF(pl.fl);
      const pF = fr(pl.x, pl.y);
      if (!pF) is.push("titik mula pemain tersekat");
      setF(0);
      const seen = new Uint8Array(GW * GH),
        q = [Math.min(GH - 1, (pl.y / 10) | 0) * GW + Math.min(GW - 1, (pl.x / 10) | 0)];
      if (pF && !bl[q[0]]) {
        seen[q[0]] = 1;
        for (let h = 0; h < q.length; h++) {
          const c = q[h],
            a = c % GW,
            b = (c / GW) | 0;
          for (const [da, db] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ]) {
            const x = a + da,
              y = b + db;
            if (x < 0 || y < 0 || x >= GW || y >= GH) continue;
            const n = y * GW + x;
            if (seen[n] || bl[n]) continue;
            seen[n] = 1;
            q.push(n);
          }
        }
      }
      const rp = (x, y) =>
          seen[Math.max(0, Math.min(GH - 1, (y / 10) | 0)) * GW + Math.max(0, Math.min(GW - 1, (x / 10) | 0))],
        rr_ = (r, m) => {
          for (let y = r.y - m; y <= r.y + r.h + m; y += 10)
            for (let x = r.x - m; x <= r.x + r.w + m; x += 10) {
              const d = D(x - cl(x, r.x, r.x + r.w), y - cl(y, r.y, r.y + r.h));
              if (d < m && rp(x, y)) return true;
            }
          return false;
        };
      if (pF) {
        if (i >= 10) {
          if (!rr_({ x: T.x, y: T.y, w: 0, h: 0 }, 24)) is.push("titik mula Cikgu tersekat / terpisah dari pemain");
          WP.forEach((w, k) => {
            if (!rr_({ x: w.x, y: w.y, w: 0, h: 0 }, 30))
              is.push("waypoint " + (k + 1) + " tersekat (tiada ruang bebas berdekatan)");
          });
          (v.pk || []).forEach((w, k) => {
            if (!rr_({ x: w[0], y: w[1], w: 0, h: 0 }, 24)) is.push("jam " + (k + 1) + " tak boleh dicapai");
          });
          if (i < 15 && GATE && !rr_(GATE, 26)) is.push("pintu keluar tak boleh dicapai");
          if (v.ex && !v.fly && !rp(v.ex[0], v.ex[1])) is.push("laluan lari Cikgu (ex) tersekat");
          (v.s || []).forEach((s, k) => {
            if (s.at && !rr_(s.at, (s.r || 28) - 2)) is.push("langkah " + (k + 1) + " (" + s.l + ") tak boleh dicapai");
          });
          if (p && !rr_({ x: p.wx, y: p.wy, w: 0, h: 0 }, 16)) is.push("lokasi Cikgu terkena prank tak boleh dicapai");
        } else if (GATE && !rr_(GATE, 26)) is.push("pintu pagar tak boleh dicapai dari titik mula");
      }
    } catch (e) {
      is.push("RALAT: " + (e && e.message));
    }
    if (is.length) {
      wn++;
      R.push("⚠ " + lb);
      is.forEach((t) => R.push("      – " + t));
    } else {
      ok++;
      R.push("✅ " + lb);
    }
  }
  lv = keep.lv;
  tab = keep.tab;
  try {
    reset();
  } catch (e) {}
  st = keep.st;
  DV = {
    t: "🧪 Pengesah Semua Level — " + ok + " OK • " + wn + " amaran",
    l: [
      "Semakan: data level, titik mula, waypoint Cikgu, jam, langkah prank, pintu keluar & laluan lari (dikira dari titik mula pemain).",
      "",
      ...R,
    ].flatMap((t) => dwr([t])),
    o: 0,
  };
  dm("🧪 Pengesah siap: " + ok + " OK, " + wn + " amaran");
}
function datAct(i) {
  const it = datItems()[i];
  if (!it) return;
  if (!it.en) {
    dm(it.why || "🔒 Aktifkan Mod Developer dahulu");
    tone(120, 0.15, "square", 0.1);
    return;
  }
  ia();
  it.fn();
}
function datItems() {
  const a = [],
    dv = !!DEV.on,
    cx = !!datCtx(),
    arm = (k) => datArm.k == k && datArm.t > 0;
  [
    [
      "💾 Simpan Sekarang",
      () => {
        sv();
        dm("💾 Disimpan pada " + new Date().toLocaleTimeString());
      },
    ],
    [
      "🔄 Muat Semula (Load) dari Storan",
      () => {
        datReload();
        dm("🔄 Data dimuat semula dari storan");
      },
    ],
    ["⬇ Muat Turun Fail Simpanan", datFile],
    ["⬆ Import Fail Simpanan", datPick],
    ["📋 Salin Kod Simpanan", datCopyCode],
    ["📝 Tampal Kod Simpanan", datPaste],
    ["♻ Reset Kemajuan Level & Coins", () => datReset("lvl"), "lvl"],
    ["♻ Reset Item Kedai Coins", () => datReset("shop"), "shop"],
    ["♻ Reset Rekod Endless & Level Custom", () => datReset("rec"), "rec"],
    ["☠ RESET SEMUA DATA", () => datReset("all"), "all"],
  ].forEach((b, i) =>
    a.push({
      l: arm(b[2]) ? "⚠ TEKAN LAGI UNTUK SAHKAN!" : b[0],
      fn: b[1],
      x: 40,
      y: 112 + i * 40,
      w: 400,
      h: 35,
      en: 1,
      c: b[2] ? (arm(b[2]) ? "#ef6c00" : "#8e2424") : "#2e3a59",
    }),
  );
  a.push({
    l: dv ? "🧑‍💻 Mod Developer: HIDUP (klik = matikan)" : "🧑‍💻 Aktifkan Mod Developer (perlu kod)",
    fn: datDevOn,
    x: 480,
    y: 120,
    w: 490,
    h: 40,
    en: 1,
    c: dv ? "#2e7d32" : "#5e35b1",
  });
  const G = [
    ["🔓 Buka semua level: " + (DEV.unl ? "ON" : "OFF"), () => datTg("unl"), DEV.unl],
    ["🛡 Mod Tuhan: " + (DEV.god ? "ON" : "OFF"), () => datTg("god"), DEV.god],
    ["🐞 Overlay debug: " + (DEV.dbg ? "ON" : "OFF"), () => datTg("dbg"), DEV.dbg],
    ["🪙 Beri semua 🪙 & item kedai", datStars],
    ["🧪 Pengesah Semua Level", datCheck],
    ["🗃 Lihat Data Mentah", datRaw],
  ];
  G.forEach((b, i) =>
    a.push({
      l: b[0],
      fn: b[1],
      x: 480 + (i % 2) * 255,
      y: 168 + (i >> 1) * 48,
      w: 235,
      h: 40,
      en: dv,
      c: b[2] ? "#2e7d32" : "#2e3a59",
    }),
  );
  const C = [
    [
      "✅ Menang Segera",
      () => {
        st = "play";
        winG();
      },
    ],
    [
      "🎯 Pasang Prank Sekarang",
      () => {
        const p = LV[lv].p;
        if (pranks[p].set) dm("Prank sudah dipasang");
        else {
          place(p);
          st = "pause";
          dm("🎯 Prank dipasang");
        }
      },
    ],
    [
      "🚪 Teleport ke Pintu Keluar",
      () => {
        pl.fl = 0;
        pl.x = GATE.x + GATE.w / 2;
        pl.y = GATE.y + GATE.h / 2;
        st = "pause";
        dm("🚪 Diteleport ke pintu");
      },
    ],
    [
      "👻 Halimunan 30 saat",
      () => {
        pl.iv = 30;
        dm("👻 Halimunan 30s");
      },
    ],
    [
      "⏰ +1 Jam Loceng",
      () => {
        pl.gd.push("jam");
        dm("⏰ +1 Jam Loceng");
      },
    ],
  ];
  C.forEach((b, i) =>
    a.push({
      l: b[0],
      fn: b[1],
      x: 480 + (i % 2) * 255,
      y: 312 + (i >> 1) * 48,
      w: 235,
      h: 40,
      en: dv && cx,
      why: dv ? "🔒 Hanya tersedia semasa bermain (buka Setting dari menu Jeda)" : "🔒 Aktifkan Mod Developer dahulu",
      c: "#37474f",
    }),
  );
  a.push({
    l: "📦 Papar Hitbox: " + (DEV.hb ? "ON" : "OFF"),
    fn: () => {
      DEV.hb = DEV.hb ? 0 : 1;
      dsv();
      dm("📦 Hitbox: " + (DEV.hb ? "HIDUP" : "MATI"));
    },
    x: 735,
    y: 408,
    w: 235,
    h: 40,
    en: dv,
    c: DEV.hb ? "#2e7d32" : "#2e3a59",
  });
  a.push({
    l: "🌪 MOD HURU-HARA (kacau game!)",
    fn: () => {
      st = "chaos";
    },
    x: 480,
    y: 482,
    w: 490,
    h: 32,
    en: dv,
    c: "#ad1457",
  });
  return a;
}
function datNav(dx, dy) {
  const it = datItems(),
    c = it[datSel];
  if (!c) return;
  let best = -1,
    bd = 1e9;
  it.forEach((q, i) => {
    if (i == datSel) return;
    const vx = q.x + q.w / 2 - (c.x + c.w / 2),
      vy = q.y + q.h / 2 - (c.y + c.h / 2),
      dot = vx * dx + vy * dy;
    if (dot <= 0) return;
    const d = Math.hypot(vx, vy) + Math.abs(dx ? vy : vx) * 1.5;
    if (d < bd) {
      bd = d;
      best = i;
    }
  });
  if (best >= 0) datSel = best;
}
function datBack() {
  if (DV) {
    DV = null;
    return;
  }
  st = datRet;
}
function datDown(x, y) {
  if (DV) {
    if (y > 578 && y < 620) {
      if (x > 560 && x < 740) datCopy();
      else if (x > 760 && x < 930) DV = null;
    }
    return;
  }
  if (x > 40 && x < 240 && y > 610 && y < 654) {
    st = datRet;
    return;
  }
  datItems().forEach((q, i) => {
    if (x > q.x && x < q.x + q.w && y > q.y && y < q.y + q.h) {
      datSel = i;
      datAct(i);
    }
  });
}
function datCopy() {
  try {
    navigator.clipboard.writeText(DV.l.join("\n"));
    dm("📋 Disalin ke papan klip");
  } catch (e) {
    dm("Tak dapat salin");
  }
}
function datKey(k, e) {
  if (DV) {
    if (k == "escape" || k == "backspace" || k == "enter") DV = null;
    else if (k == "arrowdown") DV.o = Math.min(Math.max(0, DV.l.length - 20), DV.o + 1);
    else if (k == "arrowup") DV.o = Math.max(0, DV.o - 1);
    else if (k == "pagedown") DV.o = Math.min(Math.max(0, DV.l.length - 20), DV.o + 10);
    else if (k == "pageup") DV.o = Math.max(0, DV.o - 10);
    else if (k == "c") datCopy();
    return;
  }
  if (k == "escape" || k == "backspace") st = datRet;
  else if (k == "arrowdown") datNav(0, 1);
  else if (k == "arrowup") datNav(0, -1);
  else if (k == "arrowleft") datNav(-1, 0);
  else if (k == "arrowright") datNav(1, 0);
  else if (k == "enter" || k == " ") datAct(datSel);
}
function datPad(E) {
  if (DV) {
    if (E(1) || E(0)) DV = null;
    if (E(13)) DV.o = Math.min(Math.max(0, DV.l.length - 20), DV.o + 3);
    if (E(12)) DV.o = Math.max(0, DV.o - 3);
    return;
  }
  if (E(1) || E(9)) st = datRet;
  if (E(12)) datNav(0, -1);
  if (E(13)) datNav(0, 1);
  if (E(14)) datNav(-1, 0);
  if (E(15)) datNav(1, 0);
  if (E(0)) datAct(datSel);
}
C.addEventListener(
  "wheel",
  (e) => {
    if (st == "dat" && DV) {
      DV.o = Math.max(0, Math.min(Math.max(0, DV.l.length - 20), DV.o + (e.deltaY > 0 ? 3 : -3)));
      e.preventDefault();
    }
  },
  { passive: false },
);
function datM() {
  X.setTransform(1, 0, 0, 1, 0, 0);
  bgFx();
  datArm.t -= FDT;
  datMsg.t -= FDT;
  txt(devVis() ? "💾 DATA & DEVELOPER" : "💾 DATA", W / 2, 70, 40, "#ffd54f");
  txt("DATA PERMAINAN", 40, 106, 15, "#80cbc4", "left");
  txt(devVis() ? "🧑‍💻 DEVELOPER" : "", 480, 106, 15, DEV.on ? "#a5d6a7" : "#ef9a9a", "left");
  if (DEV.on && !datCtx())
    txt("Alat bermain (aktif bila dibuka dari menu Jeda › Setting › Data)", 480, 474, 12, "#90a4ae", "left", "normal");
  datItems().forEach((q, i) => {
    rr(q.x, q.y, q.w, q.h, q.en ? q.c : "#222");
    if (i == datSel) {
      X.strokeStyle = "#ffd54f";
      X.lineWidth = 3;
      X.strokeRect(q.x, q.y, q.w, q.h);
    }
    txt(q.l, q.x + q.w / 2, q.y + 26, q.l.length > 34 && q.w < 300 ? 13 : 15, q.en ? "#fff" : "#777");
  });
  rr(40, 520, 930, 72, "rgba(255,255,255,.08)");
  txt(
    "Level tamat: " +
      cdn.filter((x) => x).length +
      "/" +
      lvTot() +
      "  •  Coins: " +
      stT() +
      " terkumpul / " +
      stS() +
      " dibelanja / " +
      stA() +
      " baki  •  Tahap: " +
      DF[dif].n,
    55,
    547,
    14,
    "#fff",
    "left",
    "normal",
  );
  let sz = 0;
  datKeys().forEach((k) => (sz += (localStorage.getItem(k) || "").length));
  txt(
    "Simpanan: " + datKeys().length + " kunci • " + sz + " bait • Auto-save aktif" + (DEV.on ? "  •  🧑‍💻 DEV ON" : ""),
    55,
    575,
    14,
    "#90caf9",
    "left",
    "normal",
  );
  if (datMsg.t > 0) txt(datMsg.s, W / 2, 606, 16, "#ffeb3b");
  rr(40, 610, 200, 44, "#1565c0");
  txt("◀ KEMBALI", 140, 640, 20);
  txt("↑↓←→ pilih • Enter aksi • Esc kembali • Pad: D-pad + A/B", W / 2, 684, 13, "#90a4ae", "center", "normal");
  if (DV) {
    rr(0, 0, W, H, "rgba(0,0,0,.6)");
    rr(50, 60, 900, 570, "#0d1224");
    X.strokeStyle = "#ffd54f";
    X.lineWidth = 3;
    X.strokeRect(50, 60, 900, 570);
    txt(DV.t, 70, 95, 20, "#ffd54f", "left");
    DV.l
      .slice(DV.o, DV.o + 20)
      .forEach((t, i) =>
        txt(
          t,
          70,
          130 + i * 22,
          13,
          /^⚠|RALAT/.test(t) ? "#ffab91" : /^✅/.test(t) ? "#a5d6a7" : /^ {4,}–/.test(t) ? "#ffccbc" : "#e0e0e0",
          "left",
          "normal",
        ),
      );
    if (DV.l.length > 20) {
      const h = (440 * 20) / DV.l.length;
      rr(936, 110 + ((440 - h) * DV.o) / (DV.l.length - 20), 6, h, "#ffd54f88");
    }
    rr(560, 578, 180, 42, "#00695c");
    txt("📋 Salin (C)", 650, 605, 17);
    rr(760, 578, 170, 42, "#b71c1c");
    txt("✖ Tutup", 845, 605, 17);
    txt("↑↓ / roda tetikus: skrol • PgUp/PgDn", 70, 605, 12, "#90a4ae", "left", "normal");
  }
}
function drawHB() {
  X.save();
  X.lineWidth = 2;
  const kotak = (l, c) => {
      X.strokeStyle = c;
      l.forEach((b) => X.strokeRect(b.x, b.y, b.w, b.h));
    },
    bulat = (x, y, r, c) => {
      X.strokeStyle = c;
      X.beginPath();
      X.arc(x, y, r, 0, 7);
      X.stroke();
    };
  kotak(
    base.filter((b) => !walls.includes(b)),
    "#00e5ff",
  );
  kotak(walls, "#ff1744");
  kotak(
    doors.filter((d) => !d.open),
    "#ffea00",
  );
  if (!pl.hid) bulat(pl.x, pl.y, 9, "#00ff66");
  if (T.fl == pl.fl) {
    bulat(T.x, T.y, 9, "#ff00ff");
    bulat(T.x, T.y, 20, "#ff00ff");
  }
  const p = pranks[LV[lv].p];
  if (lv < 10 && p) {
    if (p.set && !p.done && p.fl == pl.fl) bulat(p.wx, p.wy, 42, "#ff9100");
    if (!p.set && p.fl == pl.fl) kotak([p.tr], "#ff9100");
  }
  X.restore();
}
function datOv() {
  if (!pl || !T) return;
  try {
    if (DEV.hb && cam == 2) {
      setF(pl.fl);
      X.save();
      X.setTransform(1, 0, 0, 1, 0, 0);
      rr(8, 120, 170, 170, "rgba(0,0,0,.75)");
      X.beginPath();
      X.rect(8, 120, 170, 170);
      X.clip();
      X.translate(93 - pl.x, 205 - pl.y);
      drawHB();
      X.restore();
    }
    if (!DEV.dbg) return;
    X.save();
    X.setTransform(1, 0, 0, 1, 0, 0);
    const p = LV[lv] && pranks[LV[lv].p],
      l = [
        "🐞 DEBUG • FPS " +
          (FDT ? Math.round(1 / FDT) : 0) +
          " • lv " +
          lv +
          " " +
          ((LV[lv] && (LV[lv].no || LV[lv].n)) || ""),
        "st " + st + " • kamera " + cam + " • tahap " + DF[dif].n,
        "Pemain " +
          (pl.x | 0) +
          "," +
          (pl.y | 0) +
          " fl" +
          pl.fl +
          " • bunyi " +
          (pl.noise | 0) +
          " • halimunan " +
          (pl.iv > 0 ? pl.iv : 0).toFixed(1),
        "Cikgu " +
          T.st +
          " " +
          (T.x | 0) +
          "," +
          (T.y | 0) +
          " fl" +
          T.fl +
          " • nampak " +
          (T.seenT || 0).toFixed(2) +
          " ri" +
          (T.ri || 0),
        "esc " + esc + " • dikesan " + det + " • masa " + tm.toFixed(1) + "s • coins " + stA(),
        "Prank " +
          (p ? "got:" + +!!p.got + " set:" + +!!p.set + " done:" + +!!p.done : "-") +
          " • langkah " +
          (Z && Z.n),
        "NPC " + NP.length + " • inv " + pl.inv.length + " gadget " + pl.gd.length + " • hint " + hintT.toFixed(1),
      ];
    rr(8, 300, 430, l.length * 16 + 12, "rgba(0,0,0,.68)");
    l.forEach((t, i) => txt(t, 14, 317 + i * 16, 11, "#7CFC00", "left", "normal"));
    X.restore();
  } catch (e) {
    X.restore();
  }
}
