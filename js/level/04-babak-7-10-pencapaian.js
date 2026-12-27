/* ===== V13: BABAK 7 • PENCAPAIAN • MUTATOR • EDITOR PINTAS ===== */
const TB = (j) =>
  tab == 14
    ? 65 + j
    : tab == 13
      ? 62 + j
      : tab == 12
        ? 61 + j
        : tab == 11
          ? 56 + j
          : tab == 10
            ? 51 + j
            : tab == 9
              ? 46 + j
              : tab == 8
                ? 41 + j
                : tab * 5 + j;
FLN[13] = {
  walls: [
    [20, 40, 960, 12],
    [20, 40, 12, 640],
    [968, 40, 12, 640],
    [20, 668, 420, 12],
    [560, 668, 408, 12],
    [40, 52, 240, 10],
    [40, 52, 10, 168],
    [270, 52, 10, 168],
    [40, 210, 80, 10],
    [190, 210, 90, 10],
  ].map(R),
  doors: [],
  rooms: [
    [32, 52, 936, 616, "#4e7d3a", "HUTAN TAPAK KEM"],
    [40, 62, 230, 148, "#a1887f", "KHEMAH UTAMA KEM KOMANDAN"],
    [400, 225, 200, 140, "#6d4c41", "KAWASAN UNGGUN API"],
    [460, 380, 80, 40, "#a07040", "TITI KAYU"],
    [700, 430, 268, 150, "#bcaaa4", "DAPUR MEDAN"],
    [50, 470, 180, 100, "#8d6e63", "STOR KEM"],
    [440, 636, 120, 32, "#eeeeee", "PINTU GERBANG KEM"],
  ],
  F: mk([
    [70, 70, 140, 34, "#43a047", "Beg Tidur (Sleeping Bag)"],
    [215, 70, 45, 40, "#6d4c41", "Peti Komandan"],
    [330, 70, 100, 70, "#558b2f", "Khemah Peserta", 1],
    [450, 70, 100, 70, "#33691e", "Khemah Peserta", 1],
    [570, 70, 100, 70, "#558b2f", "Khemah Peserta", 1],
    [730, 70, 130, 80, "#c62828", "Khemah VIP Cikgu"],
    [740, 158, 14, 14, "#8d6e63", "Pancang Khemah VIP"],
    [836, 158, 14, 14, "#8d6e63", "Pancang Khemah VIP"],
    [310, 170, 110, 26, "#8d6e63", "Meja Urusetia"],
    [350, 164, 16, 10, "#fdd835", "Wisel Keramat Cikgu"],
    [860, 150, 90, 26, "#8d6e63", "Meja Kompas"],
    [890, 144, 16, 10, "#37474f", "Kompas Utama Cikgu"],
    [80, 300, 80, 44, "#5d4037", "Longgokan Barang Belakang Khemah"],
    [470, 255, 60, 50, "#e65100", "Unggun Api Utama"],
    [420, 255, 18, 50, "#6d4c41", "Kayu Balak"],
    [562, 255, 18, 50, "#6d4c41", "Kayu Balak"],
    [32, 380, 428, 40, "#29b6f6", "Sungai Cetek"],
    [540, 380, 428, 40, "#29b6f6", "Sungai Cetek"],
    [250, 428, 70, 22, "#33691e", "Tepi Sungai (Katak Mainan)"],
    [50, 480, 150, 80, "#6d4c41", "Stor Kem"],
    [230, 520, 100, 70, "#558b2f", "Khemah Peserta", 1],
    [740, 440, 120, 26, "#8d6e63", "Meja Dapur Medan"],
    [900, 440, 50, 40, "#fff59d", "Guni Tepung Jagung"],
    [760, 520, 60, 40, "#757575", "Periuk Besar"],
    [600, 560, 60, 40, "#c8a165", "Kotak Alatan", 1],
  ]),
};
{
  const f = FLN[13];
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
const z7 = (n) => FLN[13].F.find((f) => f.n == n),
  z7s = FLN[13].F.filter((f) => f.n == "Khemah Peserta")[3];
const B7 = {
  gn: "PINTU GERBANG KEM",
  fn: "Hutan",
  ln: "Tapak Perkhemahan Hutan",
  px: 500,
  py: 640,
  pa: -Math.PI / 2,
  tx: 300,
  ty: 280,
  g: { x: 440, y: 610, w: 120, h: 58 },
  ex: [500, 655],
  wp: [
    [300, 280],
    [155, 185],
    [365, 225],
    [500, 340],
    [790, 190],
    [905, 220],
    [905, 330],
    [500, 340],
    [500, 470],
    [300, 470],
    [420, 570],
    [830, 500],
    [640, 520],
    [500, 470],
  ],
  pk: [
    [300, 230],
    [600, 500],
  ],
  np: () => [
    GZ(
      330,
      300,
      [
        [330, 300],
        [700, 300],
      ],
      "#2e7d32",
      "Pengakap Ketua Azman",
    ),
    GZ(
      600,
      480,
      [
        [600, 480],
        [300, 480],
      ],
      "#1565c0",
      "Kadet Polis Sofea",
    ),
    MZ(240, 300, "🎒"),
    MZ(560, 330, "🪵"),
    MZ(380, 450, "🥾", [
      [380, 450],
      [620, 450],
    ]),
    MZ(880, 520, "🍲"),
    MZ(700, 330, "📻"),
    MZ(110, 600, "🧭"),
    MZ(780, 300, "⛺"),
  ],
};
[
  ["Katak Mainan Melompat", "🐸", 150, 185, "TOLONGGG KATAK GERGASI!! 🐸😱", "😱"],
  ["Stokin Lama Berbau", "🧦", 500, 340, "BAU APA NI?! SESAK NAFAS!! 🧦🤢", "🤢"],
  ["Serbuk Tepung Jagung", "💨", 365, 225, "MUKA AKU MACAM HANTU TEPUNG!! 💨👻", "👻"],
  ["Tukul Kayu & Tali", "🔨", 790, 190, "SIAPA CABUT PANCANG KHEMAH NI?! ⛺💢", "💢"],
  ["Magnet Kuat", "🧲", 905, 220, "KENAPA KITA PUSING TEMPAT SAMA JE NI?! 🧭😵", "😵"],
].forEach((a, i) => {
  pranks[41 + i] = T0(a[0], a[1], { wx: a[2], wy: a[3], txt: a[4], em: a[5], re: ["🐸", "🧦", "💨", "⛺", "🧭"][i] });
});
const stp = (l, at, ic, f, r) => ({ l, at, ic, r: r || 34, f });
[
  {
    ...B7,
    no: "Babak 7: Level 31",
    n: "Katak Dalam Beg Tidur",
    p: 41,
    ic: "🐸",
    fc: "😴",
    story:
      'Malam pertama di Kem Kadet! Cikgu Salmah, Komandan Kem, sudah menggulung diri dalam beg tidur sambil berpesan: "Siapa bising, kena lari keliling padang!" Ada seekor katak mainan yang nampak sangat... rindu pada beg tidur itu.',
    obj: "Ambil Katak Mainan Melompat di tepi sungai (seberang titi kayu) → sorokkan dalam Beg Tidur di Khemah Cikgu Salmah → sorok (Q) & tunggu Cikgu masuk!",
    s: [
      stp("Ambil Katak Mainan Melompat", z7("Tepi Sungai (Katak Mainan)"), "🐸", () =>
        zp("Katak Mainan Melompat", "🐸"),
      ),
      stp("Sorokkan dalam Beg Tidur Cikgu", z7("Beg Tidur (Sleeping Bag)"), "🛌", () => {
        zr();
        place(41);
        toast("Katak dah bersembunyi! 🐸 Sorok (Q) & tunggu Cikgu masuk khemah!");
      }),
    ],
  },
  {
    ...B7,
    tx: 560,
    ty: 330,
    no: "Babak 7: Level 32",
    n: "Asap Stokin Unggun Api",
    p: 42,
    ic: "🧦",
    fc: "😤",
    story:
      'Taklimat malam di tepi unggun api! Cikgu Salmah akan berucap panjang tentang "disiplin kadet" sambil menghidu bau hutan yang segar. Sayang sekali, ada stokin lama yang sudah bertahun tak dibasuh. Bantu bau itu berhijrah ke api!',
    obj: "Ambil Stokin Lama Berbau di belakang khemah → campak ke Unggun Api Utama → sorok (Q) & saksikan asap hijau!",
    s: [
      stp("Ambil Stokin Lama Berbau", z7("Longgokan Barang Belakang Khemah"), "🧦", () =>
        zp("Stokin Lama Berbau", "🧦"),
      ),
      stp(
        "Campak stokin ke Unggun Api",
        z7("Unggun Api Utama"),
        "🔥",
        () => {
          zr();
          place(42);
          toast("Stokin dah masuk api! 🧦🔥 Sorok (Q) & tunggu Cikgu hampiri!");
        },
        40,
      ),
    ],
  },
  {
    ...B7,
    tx: 500,
    ty: 300,
    no: "Babak 7: Level 33",
    n: "Wisel Tepung Berapi",
    p: 43,
    ic: "💨",
    fc: "😠",
    story:
      'Cikgu Salmah tiup wisel keramatnya setiap 5 minit — bangun pagi, lari pagi, makan, tidur, semuanya dengan wisel! Hari ini wisel itu akan mengeluarkan "bunyi" yang lebih... berserbuk.',
    obj: "Ambil Serbuk Tepung Jagung di Dapur Medan → isikan ke dalam Wisel Keramat Cikgu di meja urusetia → sorok (Q) & tunggu Cikgu meniup!",
    s: [
      stp("Ambil Serbuk Tepung Jagung", z7("Guni Tepung Jagung"), "🌽", () => zp("Serbuk Tepung Jagung", "💨")),
      stp("Isikan tepung ke Wisel Keramat", z7("Wisel Keramat Cikgu"), "📯", () => {
        zr();
        place(43);
        toast("Wisel dah berisi! 💨 Sorok (Q) & tunggu Cikgu meniup!");
      }),
    ],
  },
  {
    ...B7,
    tx: 300,
    ty: 280,
    no: "Babak 7: Level 34",
    n: "Khemah Runtuh Automatik",
    p: 44,
    ic: "⛺",
    fc: "😎",
    story:
      'Khemah VIP Cikgu Salmah ialah satu-satunya khemah yang ada "kipas mini" dan permaidani. Kedekut betul. Jom bagi khemah itu sedikit... kejutan kejuruteraan!',
    obj: "Ambil Tukul Kayu & Tali di Stor Kem → longgarkan pancang Khemah VIP Cikgu → sorok (Q) & tunggu khemah mengempis!",
    s: [
      stp("Ambil Tukul Kayu & Tali", z7("Stor Kem"), "🔨", () => zp("Tukul Kayu & Tali", "🔨")),
      stp("Longgarkan pancang Khemah VIP", z7("Pancang Khemah VIP"), "⛺", () => {
        zr();
        place(44);
        toast("Pancang dah longgar! ⛺ Sorok (Q) & tunggu khemah runtuh!");
      }),
    ],
  },
  {
    ...B7,
    tx: 300,
    ty: 280,
    no: "Babak 7: Level 35",
    n: "Kompas Sesat Hutan",
    p: 45,
    ic: "🧭",
    fc: "🤬",
    story:
      'Penutup Babak 7! Aktiviti merentas hutan bermula esok pagi. Cikgu Salmah berbangga dengan kompas utamanya yang "tak pernah silap". Kita akan menguji kenyataan itu dengan seketul magnet yang sangat berkuasa.',
    obj: "Cari Kunci Kotak Alatan di Khemah Peserta (selatan) → buka Kotak Alatan & ambil Magnet Kuat → lekatkan di bawah Kompas Utama Cikgu → sorok (Q) & tunggu!",
    s: [
      stp("Cari Kunci Kotak Alatan", z7s, "🔑", () => zp("Kunci Kotak Alatan", "🔑")),
      stp("Buka Kotak Alatan", z7("Kotak Alatan"), "🧰", () => {
        zr();
        return zp("Magnet Kuat", "🧲");
      }),
      stp("Lekatkan magnet pada Kompas Cikgu", z7("Kompas Utama Cikgu"), "🧭", () => {
        zr();
        place(45);
        toast("Magnet dah melekat! 🧲 Sorok (Q) & tunggu Cikgu sesat!");
      }),
    ],
  },
].forEach((v, i) => {
  LV[41 + i] = v;
});
const b7Sfx = (i) => {
  if (i == 41) {
    for (let k = 0; k < 5; k++) setTimeout(() => tone(500 + k * 160, 0.1, "square", 0.16, 900 + k * 100), k * 130);
  } else if (i == 42) {
    nz(1, 0.3, 700);
    tone(110, 0.9, "sawtooth", 0.2, 55);
  } else if (i == 43) {
    nz(0.7, 0.4, 3500);
    setTimeout(whistle, 120);
  } else if (i == 44) {
    nz(0.5, 0.3, 500);
    tone(160, 0.6, "triangle", 0.25, 50);
  } else if (i == 45) {
    for (let k = 0; k < 8; k++) setTimeout(() => tone(400 + (k % 2) * 260, 0.12, "sine", 0.16, 300 + k * 60), k * 140);
  }
};
const _u7 = updT;
updT = function (dt) {
  _u7(dt);
  if (lv == 45 && T.st == "reaksi" && T.ri == 45) {
    if (!T.bc) {
      T.bc = { x: T.x, y: T.y };
      T.ba = 0;
    }
    T.ba += dt * 3.6;
    T.x = T.bc.x + Math.cos(T.ba) * 30 - 30;
    T.y = T.bc.y + Math.sin(T.ba) * 30;
    T.a = T.ba + 1.57;
  } else if (T.bc) T.bc = null;
};
function drawB7() {
  const E = (t, x, y, z) => {
      X.font = (z || 20) + "px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#000";
      X.fillText(t, x, y);
    },
    P = pranks,
    r = T.st == "reaksi" ? T.ri : -1,
    e = 3.4 - (T.rt || 0),
    A = z7;
  [
    [250, 330],
    [660, 330],
    [40, 620],
    [170, 630],
    [330, 640],
    [680, 640],
    [930, 620],
    [640, 250],
    [240, 250],
    [940, 330],
  ].forEach((a) => E("🌲", a[0], a[1], 30));
  for (let k = 0; k < 6; k++) rr(466 + k * 13, 383, 9, 34, "#5d4037");
  [
    ["Beg Tidur (Sleeping Bag)", "🛌"],
    ["Khemah Peserta", "⛺"],
    ["Khemah VIP Cikgu", "⛺"],
    ["Unggun Api Utama", "🔥"],
    ["Stor Kem", "📦"],
    ["Guni Tepung Jagung", "🌽"],
    ["Periuk Besar", "🍲"],
    ["Kotak Alatan", "🧰"],
    ["Meja Kompas", "🧭"],
    ["Meja Urusetia", "📋"],
  ].forEach(([n, m]) =>
    FLN[13].F.filter((f) => f.n == n).forEach((f) =>
      E(m, f.x + f.w / 2, f.y + f.h / 2 + 7, Math.min(30, Math.max(14, f.h * 0.7))),
    ),
  );
  const mk2 = (i, n, m) => {
    if (P[i].set && !P[i].done) {
      const o = A(n);
      E(m, o.x + o.w / 2, o.y - 4, 14);
    }
  };
  mk2(41, "Beg Tidur (Sleeping Bag)", "🐸");
  mk2(42, "Unggun Api Utama", "🧦");
  mk2(43, "Wisel Keramat Cikgu", "💨");
  mk2(44, "Pancang Khemah VIP", "🔨");
  mk2(45, "Kompas Utama Cikgu", "🧲");
  if (r == 41) {
    E("🐸", T.x + Math.sin(e * 9) * 8, T.y - 14 - Math.abs(Math.sin(e * 7)) * 28, e < 2.2 ? 30 : 20);
    E("🐸", T.x - 14, T.y - 8 - Math.abs(Math.sin(e * 5)) * 14, 16);
  }
  if (r == 42) {
    for (let i = 0; i < 12; i++) {
      X.fillStyle = "rgba(80,200,60,.33)";
      X.beginPath();
      X.arc(T.x + Math.sin(i * 1.7 + e * 2) * (10 + i * 3), T.y - 6 - ((fx * 40 + i * 13) % 58), 8 + (i % 4) * 3, 0, 7);
      X.fill();
    }
    E("🧦", T.x + 20, T.y - 18, 18);
  }
  if (r == 43) {
    for (let i = 0; i < 16; i++) {
      X.fillStyle = "rgba(255,255,255,.7)";
      X.beginPath();
      X.arc(
        T.x + Math.sin(i * 1.9 + e * 5) * (14 + e * 8),
        T.y - 8 + Math.cos(i * 2.3 + e * 4) * (10 + e * 5),
        4 + (i % 3) * 2,
        0,
        7,
      );
      X.fill();
    }
    X.fillStyle = "rgba(255,255,255,.85)";
    X.beginPath();
    X.arc(T.x, T.y - 2, 12, 0, 7);
    X.fill();
    E("💨", T.x + 18, T.y - 14, 22);
  }
  if (r == 44) {
    const k = Math.min(1, e / 1.2);
    X.fillStyle = "#c62828";
    X.beginPath();
    X.moveTo(T.x - 32, T.y + 14);
    X.lineTo(T.x, T.y - 34 + k * 26);
    X.lineTo(T.x + 32, T.y + 14);
    X.closePath();
    X.fill();
    X.strokeStyle = "#7f0000";
    X.lineWidth = 3;
    X.stroke();
    E("⛺", T.x, T.y - 34 + k * 22, 22);
  }
  if (r == 45) {
    X.save();
    X.translate(T.x, T.y - 34);
    X.rotate(fx * 12);
    E("🧭", 0, 8, 24);
    X.restore();
    E("💫", T.x + Math.cos(fx * 6) * 22, T.y - 14 + Math.sin(fx * 6) * 8, 16);
    E("💫", T.x - Math.cos(fx * 6) * 22, T.y - 14 - Math.sin(fx * 6) * 8, 16);
  }
  if (MK) {
    const k = MK,
      a = k.al > 0;
    X.setLineDash([5, 6]);
    X.strokeStyle = a ? "rgba(255,60,60,.7)" : "rgba(255,170,60,.4)";
    X.lineWidth = 2;
    X.beginPath();
    X.arc(k.x, k.y, 80, 0, 7);
    X.stroke();
    X.setLineDash([]);
    E("🐒", k.x, k.y + 8 + (a ? Math.sin(fx * 40) * 3 : 0), a ? 36 : 28);
    if (a) txt("EEK!! EEK!!", k.x, k.y - 26, 15, "#ff5252");
  }
}
let MK = null;
const _rs7 = reset;
reset = function () {
  _rs7();
  MK = lv >= 41 && lv <= 45 ? { x: 870, y: 310, cd: 0, al: 0 } : null;
};
function monkey(dt) {
  const k = MK;
  k.cd -= dt;
  k.al -= dt;
  if (st != "play") return;
  const d = D(pl.x - k.x, pl.y - k.y);
  if (k.cd <= 0 && !pl.hid && !(pl.iv > 0) && d < (pl.noise > 0 ? 150 : 80)) {
    k.al = 1.6;
    k.cd = 9;
    shk = Math.max(shk, 8);
    for (let i = 0; i < 5; i++)
      setTimeout(() => tone(1300 + (i % 2) * 500, 0.09, "square", 0.18, 2000 - i * 150), i * 85);
    toast("🐒 Monyet Hutan menjerit: EEK EEK! Cikgu Salmah dengar!");
    callT(pl.x, pl.y, 0, 0);
  }
}
/* --- Mutator --- */
let MUT = { d: 0, t: 0, n: 0 };
try {
  /* sekali sahaja: buang mod yang terhidup sendiri akibat pepijat sentuhan */
  if (!localStorage.getItem("pcgMutBaiki")) {
    localStorage.removeItem("pcgMut");
    localStorage.setItem("pcgMutBaiki", "1");
  }
  MUT = Object.assign(MUT, JSON.parse(localStorage.getItem("pcgMut")) || {});
} catch (e) {}
const MUTN = [
    ["d", "🔦 Mod Gelap Gelita"],
    ["t", "⚡ Cikgu Turbo (+40%)"],
    ["n", "💀 Tanpa Kesilapan"],
  ],
  mutReg = () => (lv < 35 || lv >= 41) && !(lv >= 62 && lv <= 69) && lv < 72;
function togMut(i) {
  const xt = document.getElementById("xt");
  if (xt && xt.style.display != "none") return;
  const k = "dtn"[i];
  MUT[k] = MUT[k] ? 0 : 1;
  try {
    localStorage.setItem("pcgMut", JSON.stringify(MUT));
  } catch (e) {}
  tone(MUT[k] ? 880 : 440, 0.1, "triangle", 0.15);
}
const _sm7 = selM;
selM = function () {
  _sm7();
  if (tab == 7) return;
  MUTN.forEach((m, i) => {
    const x = 47 + i * 310,
      on = MUT[m[0]];
    rr(x, 512, 290, 40, on ? "#bf360c" : "rgba(255,255,255,.12)");
    X.strokeStyle = on ? "#ffab91" : "#607d8b";
    X.lineWidth = 2;
    X.strokeRect(x, 512, 290, 40);
    txt((on ? "☑ " : "☐ ") + m[1], x + 145, 538, 15);
  });
  txt("🎯 Cabaran Khas — klik kotak atau tekan Z / X / C", W / 2, 578, 13, "#ffcc80", "center", "normal");
};
/* Lubang cahaya dilukis SEKALI sahaja, lepas tu cuma ditampal setiap frame (elak lag) */
let darkSp = null;
function darkSprite() {
  if (darkSp) return darkSp;
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d"),
    g = x.createRadialGradient(128, 128, 128 * 0.3, 128, 128, 128);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,.97)");
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  return (darkSp = c);
}
function darkOv(f) {
  if (!MUT.d || !mutReg() || (st != "play" && st != "pause")) return;
  const r = f ? 300 : 130,
    x = Math.round(f ? W / 2 : pl.x) - r,
    y = Math.round(f ? H / 2 : pl.y) - r,
    d = r * 2;
  X.drawImage(darkSprite(), x, y, d, d);
  /* gelapkan luar bulatan: satu fill sahaja, berlubang di tengah */
  X.fillStyle = "rgba(0,0,0,.97)";
  X.beginPath();
  if (f) X.rect(0, 0, W, H);
  else X.rect(-2000, -2000, 5000, 5000);
  X.rect(x, y, d, d);
  X.fill("evenodd");
}
const _tb7 = updT;
updT = function (dt) {
  if (!MUT.t || !mutReg()) return _tb7(dt);
  const o = DF[dif].sp;
  DF[dif].sp = o * 1.4;
  try {
    _tb7(dt);
  } finally {
    DF[dif].sp = o;
  }
};
const _up7 = update;
update = function (dt) {
  if (MK) monkey(dt);
  _up7(dt);
  if (st == "play" && MUT.n && mutReg() && !esc && T.st == "kejar" && !(T.frz > 0)) {
    toast("💀 Tanpa Kesilapan: Cikgu mula MENGEJAR!");
    lose();
  }
};
/* --- Pencapaian --- */
const ACH = [
  ["first", "👣", "Langkah Pertama", "Tamat Level 1"],
  ["ghost", "👻", "Hantu Senyap", "Tamat level tanpa sekali pun dikesan Cikgu"],
  ["flash", "⚡", "Kilat Menyambar", "Tamat level dalam masa bawah 35 saat"],
  ["freeze", "🧊", "Pembeku Tegar", "Bekukan Cikgu dengan bola salji (Event Krismas)"],
  ["hunter", "👵", "Pemburu Pelajar", "Menang Mod Jadi Cikgu Salmah"],
  ["combo", "🔥", "Raja Kombo", "Capai 5 kombo dalam Endless Mode"],
  ["arch", "🛠️", "Arkitek Prank", "Simpan 1 level di Custom Mode"],
  ["field", "🏃", "Juara Padang", "Tamat Babak 6 (Hari Sukan)"],
  ["cmdr", "⛺", "Komandan Hutan", "Tamat Babak 7 (Kem Kadet)"],
  ["legend", "🏆", "Legenda Prankster", "Kumpul 2500 Coins 🪙"],
  ["vhs", "👁️", "Penjaga Rahsia 1998", "Tamatkan Level Rahsia (FAIL_HILANG_1998.DAT)"],
  ["school", "🏫", "Habis Sekolah", "Tamat Level 10 (Babak 2)"],
  ["rush", "🚀", "Pantas Gila", "Tamat level dalam masa bawah 20 saat"],
  ["star25", "🪙", "Pengumpul Coins", "Kumpul 1000 Coins 🪙"],
];
let AG = {};
try {
  AG = JSON.parse(localStorage.getItem("pcgAch")) || {};
} catch (e) {}
const AQ = [];
function unlock(id) {
  if (AG[id]) return;
  AG[id] = 1;
  try {
    localStorage.setItem("pcgAch", JSON.stringify(AG));
  } catch (e) {}
  AQ.push({ id, t: 0 });
  setTimeout(() => {
    tone(1046, 0.12, "triangle", 0.18);
    setTimeout(() => tone(1568, 0.25, "triangle", 0.18), 120);
  }, 50);
}
function achSync() {
  if (cdn[9]) unlock("school");
  if (stT() >= 1000) unlock("star25");
  if (cdn[0]) unlock("first");
  if (cdn[34]) unlock("field");
  if (cdn[45]) unlock("cmdr");
  if (stT() >= 2500) unlock("legend");
}
function achWin() {
  const g = lv < 35 || lv >= 41;
  if (lv == 9) unlock("school");
  if (g && tm < 20) unlock("rush");
  if (lv == 0) unlock("first");
  if (g && det == 0) unlock("ghost");
  if (g && tm < 35) unlock("flash");
  if (lv == 36) unlock("hunter");
  if (lv == 34) unlock("field");
  if (lv == 45) unlock("cmdr");
}
const _rw7 = recW;
recW = function () {
  achWin();
  _rw7();
  achSync();
};
const _xf7 = xmFreeze;
xmFreeze = function () {
  _xf7.apply(this, arguments);
  unlock("freeze");
};
const _md7 = mdDone;
mdDone = function () {
  _md7.apply(this, arguments);
  if (lv == 37 && md.c >= 5) unlock("combo");
};
const _es7 = edSave;
edSave = function () {
  _es7.apply(this, arguments);
  unlock("arch");
};
function drawAch() {
  const q = AQ[0];
  if (!q) return;
  q.t += FDT || 0.016;
  const a = ACH.find((x) => x[0] == q.id);
  if (!a || q.t > 4) {
    AQ.shift();
    return;
  }
  const k = q.t < 0.5 ? q.t / 0.5 : q.t > 3.5 ? Math.max(0, (4 - q.t) / 0.5) : 1;
  X.save();
  X.setTransform(1, 0, 0, 1, 0, 0);
  const y = -60 + k * 74,
    w = 360,
    x = W / 2 - w / 2;
  X.fillStyle = "#ffca28";
  X.fillRect(x - 3, y - 3, w + 6, 56);
  X.fillStyle = "#3e2723";
  X.fillRect(x, y, w, 50);
  txt("🏆 Pencapaian Dibuka!", W / 2, y + 18, 12, "#ffd54f");
  txt(a[1] + " " + tr(a[2]), W / 2, y + 40, 18, "#fff");
  X.restore();
}
function achM() {
  X.fillStyle = "#10142b";
  X.fillRect(0, 0, W, H);
  const n = ACH.filter((a) => AG[a[0]]).length;
  txt("🏆 PENCAPAIAN", W / 2, 86, 44, "#ffd54f");
  txt(n + " / " + ACH.length + " dibuka  •  🪙 " + stT() + " / 2500", W / 2, 118, 16, "#ffcc80", "center", "normal");
  X.save();
  X.translate(112, 19);
  X.scale(0.78, 0.78);
  ACH.forEach((a, i) => {
    const x = 50 + (i % 2) * 455,
      y = 140 + ((i / 2) | 0) * 88,
      u = AG[a[0]];
    rr(x, y, 440, 80, u ? "#33401f" : "#222a3f");
    X.strokeStyle = u ? "#ffd54f" : "#555";
    X.lineWidth = 3;
    X.strokeRect(x, y, 440, 80);
    X.font = "40px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    X.fillText(u ? a[1] : "🔒", x + 40, y + 56);
    txt(a[2], x + 80, y + 32, 19, u ? "#ffd54f" : "#90a4ae", "left");
    txt(a[3], x + 80, y + 56, 13, u ? "#fff" : "#78909c", "left", "normal");
    txt(u ? "✅ DIBUKA" : "🔒 TERKUNCI", x + 80, y + 76, 12, u ? "#69f0ae" : "#e57373", "left");
  });
  X.restore();
  rr(40, 40, 130, 40, "rgba(255,255,255,.15)");
  txt("◀ Menu", 105, 67, 18);
}
const _mn7 = menu;
menu = function () {
  _mn7();
  rr(20, 62, 170, 34, "#f9a825");
  txt("🏆 Pencapaian", 105, 85, 13, "#222");
};
/* --- Editor pintas (Custom Mode) --- */
const EDS = ["play", "pause", "lose", "win", "brief"];
function toEd() {
  try {
    if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
  } catch (e) {}
  K = {};
  st = "edit";
}
function ovl7() {
  X.save();
  X.setTransform(1, 0, 0, 1, 0, 0);
  if (lv == 35 && !String(LV[35].no).startsWith("Level Tambahan") && EDS.includes(st)) {
    rr(W / 2 - 120, 8, 240, 28, "rgba(0,105,92,.92)");
    X.strokeStyle = "#fff8";
    X.lineWidth = 2;
    X.strokeRect(W / 2 - 120, 8, 240, 28);
    txt("🛠️ KEMBALI KE EDITOR (U)", W / 2, 28, 14);
  }
  if ((st == "play" || st == "pause") && mutReg()) {
    const m = (MUT.d ? "🔦" : "") + (MUT.t ? "⚡" : "") + (MUT.n ? "💀" : "");
    if (m) txt("Cabaran: " + m, W / 2, 118, 13, "#ff8a65");
  }
  X.restore();
  drawAch();
}
const _fr7 = frame;
frame = function (t) {
  if (st == "ach") {
    requestAnimationFrame(frame);
    FDT = Math.min(0.05, (t - (frame.l || t)) / 1000);
    frame.l = t;
    X.setTransform(1, 0, 0, 1, 0, 0);
    achM();
    drawAch();
    return;
  }
  _fr7(t);
  ovl7();
};
addEventListener(
  "pointerdown",
  (e) => {
    const r = C.getBoundingClientRect(),
      x = ((e.clientX - r.left) * W) / r.width,
      y = ((e.clientY - r.top) * H) / r.height,
      h = () => {
        e.stopImmediatePropagation();
        e.preventDefault();
      };
    if (st == "ach") {
      ia();
      if (x > 40 && x < 170 && y > 40 && y < 80) st = "menu";
      h();
      return;
    }
    if (st == "menu" && x > 20 && x < 190 && y > 62 && y < 96) {
      ia();
      st = "ach";
      h();
      return;
    }
    if (st == "sel" && tab != 7 && y > 512 && y < 552)
      for (let i = 0; i < 3; i++)
        if (x > 47 + i * 310 && x < 337 + i * 310) {
          togMut(i);
          h();
          return;
        }
    if (
      lv == 35 &&
      !String(LV[35].no).startsWith("Level Tambahan") &&
      EDS.includes(st) &&
      x > W / 2 - 120 &&
      x < W / 2 + 120 &&
      y > 8 &&
      y < 36
    ) {
      toEd();
      h();
      return;
    }
  },
  true,
);
addEventListener(
  "keydown",
  (e) => {
    const k = e.key.toLowerCase(),
      h = () => {
        e.stopImmediatePropagation();
        e.preventDefault();
      };
    if (st == "ach") {
      if (k == "escape" || k == "backspace" || k == "a" || k == "enter") st = "menu";
      h();
      return;
    }
    if (st == "menu" && k == "a") {
      ia();
      st = "ach";
      h();
      return;
    }
    if (st == "sel" && tab != 7 && k.length == 1 && "zxc".includes(k)) {
      togMut("zxc".indexOf(k));
      h();
      return;
    }
    if (lv == 35 && !String(LV[35].no).startsWith("Level Tambahan") && k == "u" && EDS.includes(st)) {
      toEd();
      h();
      return;
    }
  },
  true,
);
achSync();

function goSehari() {
  try {
    ia();
    tone(880, 0.1, "triangle", 0.15);
  } catch (e) {}
  setTimeout(() => {
    location.href = "sehari.html";
  }, 120);
}
/* ===== V13.2: KAWALAN PAPAN KEKUNCI & TETIKUS PENUH (LAPTOP) ===== */
let mnF = 0,
  selF = 0,
  _mdn = null,
  _ps = "";
const MNI = () => [
  { x: 360, y: 440, w: 280, h: 66, f: () => start() },
  { x: 60, y: 440, w: 280, h: 66, f: () => goSehari() },
  {
    x: 360,
    y: 516,
    w: 280,
    h: 44,
    f: () => {
      setRet = "menu";
      st = "set";
    },
  },
  {
    x: 360,
    y: 568,
    w: 280,
    h: 44,
    f: () => {
      st = "shop";
    },
  },
  { x: 60, y: 516, w: 280, h: 44, f: () => mdStart(36) },
  { x: 60, y: 568, w: 280, h: 44, f: () => mdStart(37) },
  { x: 660, y: 516, w: 300, h: 44, f: () => edOpen() },
  { x: 660, y: 440, w: 300, h: 66, f: () => xmOpen() },
  {
    x: 20,
    y: 20,
    w: 150,
    h: 34,
    f: () => {
      datRet = "menu";
      st = "dat";
    },
  },
  {
    x: 20,
    y: 62,
    w: 170,
    h: 34,
    f: () => {
      st = "ach";
    },
  },
  { x: 770, y: 20, w: 210, h: 40, f: () => dqOpen() },
  ...DF.map((d, i) => ({
    x: 225 + i * 190,
    y: 345,
    w: 170,
    h: 50,
    f: () => {
      dif = i;
    },
  })),
];
function mnNav(dx, dy) {
  const it = MNI(),
    c = it[mnF];
  let best = -1,
    bd = 1e9;
  it.forEach((q, i) => {
    if (i == mnF) return;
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
  if (best >= 0) {
    mnF = best;
    tone(660, 0.04, "square", 0.06);
  }
}
function selTab(d) {
  const o = [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13];
  let i = o.indexOf(tab);
  if (i < 0) i = 0;
  tab = o[Math.max(0, Math.min(o.length - 1, i + d))];
  tone(520, 0.05, "square", 0.07);
}
function mnFocus() {
  const q = MNI()[mnF];
  X.save();
  X.strokeStyle = "#fff";
  X.lineWidth = 3;
  X.setLineDash([8, 5]);
  X.lineDashOffset = -performance.now() / 60;
  X.strokeRect(q.x - 4, q.y - 4, q.w + 8, q.h + 8);
  X.restore();
  txt(
    "⌨ ↑↓←→ pilih • Enter OK • 1-3 tahap • O Setting • B Kedai • K Data • A Pencapaian • X Event • U Editor • V/N Mod • H Harian • L Penuh • ? Bantuan",
    W / 2,
    662,
    12,
    "#cfd8dc",
    "center",
    "normal",
  );
  txt(
    "🖱️ Klik butang • Dalam game: klik = Aksi (E) • klik kanan = Sorok (Q) • roda = tukar slot • seret = pusing (kamera FP) • Esc = Jeda",
    W / 2,
    682,
    12,
    "#cfd8dc",
    "center",
    "normal",
  );
}
const _fr132 = frame;
frame = function (t) {
  if (st == "menu" && _ps != "menu") mnF = 0;
  _ps = st;
  _fr132(t);
};
const _cx = (e) => {
  const r = C.getBoundingClientRect();
  return [((e.clientX - r.left) * W) / r.width, ((e.clientY - r.top) * H) / r.height];
};
C.addEventListener("pointermove", (e) => {
  const [x, y] = _cx(e);
  if (st == "menu") {
    const i = MNI().findIndex((q) => x > q.x && x < q.x + q.w && y > q.y && y < q.y + q.h);
    if (i >= 0) mnF = i;
  } else if (st == "sel" && tab != 7) {
    for (let i = 0; i < (tab == 12 ? 1 : tab == 13 ? 3 : 5); i++)
      if (x > 47 + i * 184 && x < 217 + i * 184 && y > 225 && y < 455) selF = i;
  }
});
C.addEventListener("pointerdown", (e) => {
  _mdn = { x: e.clientX, y: e.clientY, t: performance.now(), b: e.button };
});
C.addEventListener("pointerup", (e) => {
  const m = _mdn;
  _mdn = null;
  if (!m || st != "play" || TCH || (pl.hid && m.b == 0 && false)) return;
  if (Math.hypot(e.clientX - m.x, e.clientY - m.y) > 6 || performance.now() - m.t > 350) return;
  const [x, y] = _cx(e);
  if (
    (x > W - 270 && y > 140 && y < 340) ||
    (y > H - 70 && x > 360 && x < 640) ||
    (x < 300 && y < 130) ||
    (x > 790 && y < 145)
  )
    return;
  if (m.b == 2) hide();
  else if (m.b == 0) act();
});
C.addEventListener("contextmenu", (e) => e.preventDefault());
C.addEventListener(
  "wheel",
  (e) => {
    if (st == "play") {
      selSlot(((pl.sel || 0) + (e.deltaY > 0 ? 1 : 4)) % 5);
      e.preventDefault();
    }
  },
  { passive: false },
);

/* ===== V18: BABAK 8 — LAWATAN SAMBIL BELAJAR KE MUZIUM & ZOO NEGARA (Level 36-40) ===== */
var LOVE8 = {
  "46": "ALAMAK, MANA DINOSAURNYA, SAYANG-SAYANG? 🗺️💖",
  "47": "WAH, T-REX NAK BERKAWAN DENGAN CIKGU! 🦖💖",
  "48": "AWWW MONYET-MONYET NI SAYANGKAN CIKGU! 🐒💖",
  "49": "EHEHE KERUSI NI PELIK TAPI CIKGU SUKA! 🟢💕",
  "50": "ADOI... CIKGU TERTAHAN PULA! SIAPA BUAT NI? 🚌💦😅",
};
const mkB = (a) => mk(a.map((q) => [q[1], q[2], q[3], q[4], q[5], q[0], q[6]]));
const B8I = FLN.length;
FLN.push({
  walls: [
    [20, 40, 960, 12],
    [20, 40, 12, 640],
    [968, 40, 12, 640],
    [20, 668, 420, 12],
    [560, 668, 408, 12],
    [520, 52, 12, 198],
    [520, 320, 12, 100],
    [32, 420, 200, 12],
    [332, 420, 200, 12],
    [400, 52, 12, 100],
    [400, 152, 64, 12],
    [40, 320, 70, 12],
    [150, 320, 12, 100],
    [600, 70, 160, 8],
    [600, 70, 8, 130],
    [752, 70, 8, 130],
    [600, 192, 160, 8],
    [790, 70, 160, 8],
    [790, 70, 8, 130],
    [942, 70, 8, 130],
    [790, 192, 160, 8],
    [560, 450, 140, 12],
    [800, 450, 168, 12],
    [560, 450, 12, 218],
  ].map(R),
  doors: [],
  rooms: [
    [32, 52, 936, 616, "#a5c58d", "KOMPLEKS MUZIUM & ZOO NEGARA"],
    [40, 62, 480, 358, "#d7c9a8", "GALERI SEJARAH & FOSIL DINOSAUR"],
    [412, 62, 108, 90, "#cfd8dc", "BILIK KAWALAN MUZIUM"],
    [40, 332, 110, 88, "#d7ccc8", "STOR PENYAPU"],
    [540, 52, 428, 368, "#8fbf6a", "KAWASAN ZOO TERBUKA"],
    [600, 70, 160, 130, "#c5a86a", "KANDANG SINGA"],
    [790, 70, 160, 130, "#b08968", "KANDANG MONYET"],
    [32, 440, 408, 228, "#9e9e9e", "TEMPAT LETAK BAS ROMBONGAN"],
    [572, 462, 396, 206, "#f5e1c8", "KEDAI CENDERAMATA"],
    [440, 430, 120, 238, "#c9c2b4", "LORONG MASUK"],
  ],
  F: mkB([
    ["Rangka Fosil T-Rex", 190, 190, 200, 70, "#d7ccc8"],
    ["Kotak Pameran Kaca", 60, 90, 80, 40, "#b3e5fc", 1],
    ["Kotak Pameran Kaca", 60, 240, 80, 40, "#b3e5fc", 1],
    ["Kotak Pameran Kaca", 300, 90, 80, 40, "#b3e5fc", 1],
    ["Meja Kaunter Tiket", 350, 372, 100, 28, "#8d6e63"],
    ["Meja Rehat Cikgu Salmah", 180, 340, 70, 26, "#a0642d"],
    ["Pasu Palma", 66, 170, 28, 28, "#2e7d32", 1],
    ["Pasu Palma", 460, 330, 28, 28, "#2e7d32", 1],
    ["Rak Peralatan Kawalan", 420, 62, 90, 28, "#455a64"],
    ["Penyapu & Baldi", 60, 345, 50, 60, "#8d6e63", 1],
    ["Bangku Rehat Zoo", 800, 215, 90, 22, "#8d6e63", 1],
    ["Beg Tangan Cikgu Salmah", 845, 206, 26, 16, "#e91e63"],
    ["Kolam Buaya", 620, 270, 160, 70, "#26a69a"],
    ["Gerai Zoo", 830, 320, 110, 40, "#ff7043"],
    ["Pasu Besar", 590, 240, 32, 32, "#2e7d32", 1],
    ["Pasu Besar", 900, 390, 32, 32, "#2e7d32", 1],
    ["Bas Rombongan Sekolah", 80, 500, 260, 70, "#fbc02d"],
    ["Tandas Dalam Bas Rombongan", 330, 520, 26, 34, "#546e7a"],
    ["Ruang Bagasi", 100, 578, 150, 24, "#8d6e63"],
    ["Tong Sampah", 380, 600, 30, 30, "#455a64", 1],
    ["Tong Sampah", 60, 620, 30, 30, "#455a64", 1],
    ["Rak Mainan Cenderamata", 590, 470, 120, 26, "#ab47bc"],
    ["Rak Cenderamata Peta", 850, 470, 100, 26, "#26a69a"],
    ["Kaunter Cenderamata", 700, 560, 160, 34, "#5d4037"],
    ["Kerusi Jurujual", 770, 606, 30, 30, "#37474f"],
    ["Meja Cenderamata", 600, 520, 50, 24, "#8d6e63"],
    ["Timbunan Beg Plush", 900, 560, 50, 50, "#f48fb1", 1],
  ]),
});
{
  const f = FLN[B8I];
  f.base = f.walls.concat(f.F);
  f.F.forEach((o) => {
    o.c0 = o.c;
    if (/Rangka/.test(o.n)) o.fh = 130;
    else if (/Bas Rombongan/.test(o.n)) o.fh = 96;
    else if (/Kolam/.test(o.n)) o.fh = 6;
    else if (/Kotak Pameran/.test(o.n)) o.fh = 44;
    else if (/Bangku|Meja|Kaunter|Kerusi|Beg Tangan|Tong/.test(o.n)) o.fh = o.fh || 24;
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
const z8 = (n) => FLN[B8I].F.find((f) => f.n == n);
const B8 = {
  gn: "PINTU KELUAR KOMPLEKS",
  fn: "Kompleks",
  ln: "Kompleks Muzium & Zoo Negara",
  px: 500,
  py: 640,
  pa: -Math.PI / 2,
  tx: 300,
  ty: 330,
  g: { x: 440, y: 610, w: 120, h: 58 },
  ex: [500, 655],
  wp: [
    [300, 330],
    [120, 215],
    [290, 298],
    [470, 350],
    [545, 285],
    [700, 235],
    [850, 258],
    [880, 375],
    [700, 400],
    [500, 445],
    [385, 540],
    [745, 622],
    [650, 580],
    [500, 470],
    [215, 392],
  ],
  pk: [
    [330, 340],
    [700, 400],
  ],
  np: () => [
    GZ(
      330,
      340,
      [
        [330, 340],
        [470, 340],
      ],
      "#1565c0",
      "Pengawal Muzium",
    ),
    GZ(
      700,
      235,
      [
        [640, 235],
        [900, 258],
      ],
      "#2e7d32",
      "Penjaga Zoo",
    ),
    MZ(120, 300, "🎒"),
    MZ(250, 150, "📸"),
    MZ(700, 390, "🎒"),
    MZ(900, 280, "🍌"),
    MZ(420, 470, "🧳"),
    MZ(640, 545, "🧸"),
    MZ(500, 480, "📒"),
    MZ(780, 500, "🛍️"),
  ],
};
[
  T0("Penanda Kekal & Peta Kartun", "🖍️", { wx: 215, wy: 392, txt: "EH MANA DINOSAURNYA?! 🗺️😵", em: "😵", re: "🗺️" }),
  T0("Pembesar Suara Bluetooth & Mesin Asap Mini", "🔊", {
    wx: 290,
    wy: 298,
    txt: "DINOSAUR NI HIDUP BALIK!! 🦖😱",
    em: "😱",
    re: "🦖",
  }),
  T0("Topeng Muka Monyet & Pisang", "🍌", {
    wx: 850,
    wy: 258,
    txt: "JANGAN TARIK TUDUNG AKU MONYET!! 🐒🍌",
    em: "😫",
    re: "🐒",
  }),
  T0("Slime Hijau Berkilat", "🟢", { wx: 745, wy: 622, txt: "APA BUNYI PELIK NI?! 🟢😳", em: "😳", re: "🟢" }),
  T0("Pelekat Tanda Rosak & Tali Pengikat", "🏷️", {
    wx: 385,
    wy: 540,
    txt: "BUKAKKK PINTU NI CEPAT!! 🚌💦😱",
    em: "😱",
    re: "🚌",
  }),
].forEach((p, i) => {
  pranks[46 + i] = p;
});
[
  {
    ...B8,
    tx: 300,
    ty: 330,
    no: "Babak 8: Level 36",
    n: "Peta Lawatan Palsu",
    p: 46,
    ic: "🗺️",
    fc: "😄",
    story:
      "Hari lawatan sambil belajar! Cikgu Salmah mengepalai rombongan Muzium & Zoo Negara dengan penuh semangat, menggenggam Peta Jadual Lawatan yang dijaga lebih rapi daripada buku rekodnya. Kedai Cenderamata ada peta kartun dan penanda kekal yang sangat... kreatif.",
    storyA:
      'Hari lawatan! Cikgu Salmah yang penyayang membawa bekal karipap untuk semua pelajar sambil menggenggam Peta Jadual Lawatan dengan senyuman bangga. Kedai Cenderamata ada peta kartun comel... jom beri dia "kejutan sayang" yang tersasar sedikit!',
    obj: "Ambil Penanda Kekal & Peta Kartun di Kedai Cenderamata → tukar dengan Peta Jadual Lawatan di meja rehat Cikgu Salmah → sorok (Q) & tunggu → lari!",
    s: [
      stp("Ambil Penanda Kekal & Peta Kartun", z8("Rak Cenderamata Peta"), "🗺️", () =>
        zp("Penanda Kekal & Peta Kartun", "🖍️"),
      ),
      stp("Tukar dengan Peta Jadual Lawatan", z8("Meja Rehat Cikgu Salmah"), "📍", () => {
        zr();
        place(46);
        toast("Peta dah ditukar! 🗺️ Sorok (Q) & tunggu Cikgu sesat!");
      }),
    ],
  },
  {
    ...B8,
    tx: 470,
    ty: 330,
    no: "Babak 8: Level 37",
    n: "Ngauman T-Rex Berapi",
    p: 47,
    ic: "🦖",
    fc: "😤",
    story:
      "Galeri Dinosaur! Cikgu Salmah berdiri di hadapan Rangka Fosil T-Rex sambil memberi taklimat sejarah dengan suara bak pengacara berita. Bilik Kawalan muzium ada pembesar suara dan mesin asap kecil yang sangat... berbakat berlakon.",
    storyA:
      'Di Galeri Dinosaur, Cikgu Salmah yang lemah-lembut memberi taklimat sambil membahagikan gula-gula kepada pelajar. T-Rex tua itu nampak sunyi... jom beri dia suara dan sedikit asap supaya lebih "mesra pelawat"!',
    obj: "Ambil Pembesar Suara Bluetooth & Mesin Asap Mini di Bilik Kawalan Muzium → pasang di bawah Rangka Fosil T-Rex → sorok (Q) & tunggu taklimat → lari!",
    s: [
      stp("Ambil Pembesar Suara Bluetooth & Mesin Asap Mini", z8("Rak Peralatan Kawalan"), "🔊", () =>
        zp("Pembesar Suara Bluetooth & Mesin Asap Mini", "🔊"),
      ),
      stp("Pasang di bawah Rangka Fosil T-Rex", z8("Rangka Fosil T-Rex"), "🦖", () => {
        zr();
        place(47);
        toast("Speaker & asap dah dipasang! 🦖 Sorok (Q) & tunggu taklimat!");
      }),
    ],
  },
  {
    ...B8,
    tx: 700,
    ty: 235,
    no: "Babak 8: Level 38",
    n: "Topeng Monyet Di Kandang",
    p: 48,
    ic: "🐒",
    fc: "😎",
    story:
      'Di Zoo Negara, Cikgu Salmah berehat di bangku tepi kandang monyet sambil mengipas diri dengan tudung. Beg tangannya diletak di sebelah — betul-betul di sebelah sepasang mata monyet yang sangat berminat. Mari bantu mereka berkenalan dengan "ketua kumpulan".',
    storyA:
      "Cikgu Salmah yang penyayang menghulur pisang kepada monyet-monyet di Zoo sambil berbual mesra. Beg tangannya ada di bangku... jom beri monyet-monyet itu sebab untuk jadi sahabat baik Cikgu!",
    obj: "Ambil Topeng Muka Monyet & Pisang di Gerai Zoo → letak atas Beg Tangan Cikgu Salmah di bangku rehat tepi kandang monyet → sorok (Q) & tunggu → lari!",
    s: [
      stp("Ambil Topeng Muka Monyet & Pisang", z8("Gerai Zoo"), "🎭", () => zp("Topeng Muka Monyet & Pisang", "🍌")),
      stp("Letak atas Beg Tangan Cikgu Salmah", z8("Beg Tangan Cikgu Salmah"), "👜", () => {
        zr();
        place(48);
        toast("Topeng & pisang dah di beg! 🐒🍌 Sorok (Q) & tunggu monyet bertindak!");
      }),
    ],
  },
  {
    ...B8,
    tx: 640,
    ty: 560,
    no: "Babak 8: Level 39",
    n: "Kerusi Berlendir Cenderamata",
    p: 49,
    ic: "🟢",
    fc: "🧐",
    story:
      "Di Kedai Cenderamata, Cikgu Salmah duduk di Kerusi Jurujual mengira resit semua pelajar sambil mengomel tentang harga anak patung. Rak mainan ada slime hijau berkilat yang sangat ingin berkenalan dengan kerusi itu.",
    storyA:
      'Cikgu Salmah yang mesra membantu mengira resit pelajar di Kedai Cenderamata sambil membeli hadiah untuk semua orang. Slime hijau berkilat... jom jadikan kerusi itu paling "meriah"!',
    obj: "Ambil Slime Hijau Berkilat di rak mainan Kedai Cenderamata → sapu pada Kerusi Jurujual → sorok (Q) & tunggu Cikgu duduk → lari!",
    s: [
      stp("Ambil Slime Hijau Berkilat", z8("Rak Mainan Cenderamata"), "🟢", () => zp("Slime Hijau Berkilat", "🟢")),
      stp("Sapu pada Kerusi Jurujual", z8("Kerusi Jurujual"), "🪑", () => {
        zr();
        place(49);
        toast("Slime dah disapu! 🟢 Sorok (Q) & tunggu Cikgu duduk!");
      }),
    ],
  },
  {
    ...B8,
    tx: 300,
    ty: 330,
    no: "Babak 8: Level 40",
    n: "Tandas Bas Terkunci",
    p: 50,
    ic: "🚌",
    fc: "🤬",
    story:
      'Penutup Babak 8! Dalam perjalanan pulang, Cikgu Salmah meminum dua botol air kelapa dengan penuh bangga. Malangnya bas rombongan hanya ada satu tandas... dan satu pelekat "ROSAK" yang bakal menjadi sangat bermakna.',
    storyA:
      'Penutup Babak 8! Cikgu Salmah yang baik hati menghulur air kelapa kepada semua pelajar, termasuk dirinya sendiri. Sebelum bas bertolak, jom "bantu" tandas bas berehat sekejap!',
    obj: "Ambil Pelekat Tanda Rosak & Tali Pengikat di ruang bagasi bas → kunci pintu Tandas Dalam Bas Rombongan selepas Cikgu minum air kelapa → sorok (Q) & tunggu → lari!",
    s: [
      stp("Ambil Pelekat Tanda Rosak & Tali Pengikat", z8("Ruang Bagasi"), "🧳", () =>
        zp("Pelekat Tanda Rosak & Tali Pengikat", "🏷️"),
      ),
      stp("Kunci pintu Tandas Dalam Bas Rombongan", z8("Tandas Dalam Bas Rombongan"), "🔒", () => {
        zr();
        place(50);
        toast("Pintu tandas dikunci! 🚌 Sorok (Q) & tunggu Cikgu pulang... menahan hajat!");
      }),
    ],
  },
].forEach((v, i) => {
  LV[46 + i] = v;
});
const b8Sfx = (i) => {
  if (i == 46) {
    for (let k = 0; k < 5; k++) setTimeout(() => tone(700 - k * 90, 0.12, "triangle", 0.18, 500 - k * 60), k * 140);
  } else if (i == 47) {
    tone(90, 1.3, "sawtooth", 0.3, 40);
    nz(1.2, 0.35, 700);
    setTimeout(() => {
      tone(55, 0.5, "square", 0.3, 35);
    }, 500);
  } else if (i == 48) {
    for (let k = 0; k < 9; k++)
      setTimeout(() => tone(1000 + (k % 3) * 350, 0.07, "square", 0.15, 1800 - k * 80), k * 90);
  } else if (i == 49) {
    for (let k = 0; k < 5; k++) setTimeout(() => tone(280 + k * 120, 0.09, "square", 0.15, 200), k * 110);
  } else if (i == 50) {
    for (let k = 0; k < 6; k++) setTimeout(() => tone(170, 0.05, "square", 0.2, 120), k * 120);
    nz(0.6, 0.2, 2500);
  }
};
const _u8 = updT;
updT = function (dt) {
  _u8(dt);
  if (lv >= 46 && T.st == "reaksi") {
    const e = 3.4 - (T.rt || 0);
    if (!T.b8) T.b8 = { x: T.x, y: T.y, sq: 0 };
    const b = T.b8;
    if (T.ri == 47) T.y = b.y - Math.abs(Math.sin(e * 9)) * 16 * (e < 2.4 ? 1 : 0);
    else if (T.ri == 50) T.y = b.y - Math.abs(Math.sin(e * 13)) * 10;
    else if (T.ri == 49) {
      b.sq -= dt;
      if (b.sq <= 0) {
        b.sq = 0.38;
        tone(1200 + Math.random() * 700, 0.05, "square", 0.12, 800);
      }
      T.x = b.x + Math.sin(e * 7) * 7;
    } else if (T.ri == 46) {
      T.x += (130 - T.x) * dt * 0.35;
      T.y += (380 - T.y) * dt * 0.35;
    }
  } else if (T.b8) {
    if (T.ri != 46) {
      T.y = T.b8.y;
      if (T.ri == 49) T.x = T.b8.x;
    }
    T.b8 = null;
  }
};
function drawB8() {
  const E = (t, x, y, z) => {
      X.font = (z || 20) + "px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#000";
      X.fillText(t, x, y);
    },
    P = pranks,
    r = T.st == "reaksi" ? T.ri : -1,
    e = 3.4 - (T.rt || 0),
    A = z8,
    F8 = FLN[B8I].F;
  [
    [560, 70],
    [590, 440],
    [960, 440],
    [34, 445],
    [535, 432],
    [962, 236],
    [560, 330],
    [930, 420],
    [546, 150],
  ].forEach((a) => E("🌳", a[0], a[1], 28));
  [
    [470, 60],
    [100, 60],
    [30, 300],
  ].forEach((a) => E("🪴", a[0], a[1] + 10, 20));
  [
    ["Rangka Fosil T-Rex", "🦴", 46],
    ["Kotak Pameran Kaca", "🏺", 22],
    ["Meja Kaunter Tiket", "🎫", 20],
    ["Meja Rehat Cikgu Salmah", "☕", 20],
    ["Rak Peralatan Kawalan", "🎛️", 22],
    ["Penyapu & Baldi", "🧹", 30],
    ["Bangku Rehat Zoo", "🪑", 18],
    ["Beg Tangan Cikgu Salmah", "👜", 16],
    ["Kolam Buaya", "🐊", 34],
    ["Gerai Zoo", "🍌", 26],
    ["Bas Rombongan Sekolah", "🚌", 72],
    ["Tandas Dalam Bas Rombongan", "🚽", 18],
    ["Ruang Bagasi", "🧳", 20],
    ["Rak Mainan Cenderamata", "🧸", 24],
    ["Rak Cenderamata Peta", "🗺️", 22],
    ["Kaunter Cenderamata", "🧾", 20],
    ["Kerusi Jurujual", "🪑", 22],
    ["Meja Cenderamata", "🎁", 18],
    ["Timbunan Beg Plush", "🧸", 30],
    ["Tong Sampah", "🗑️", 20],
  ].forEach(([n, m, z]) => F8.filter((f) => f.n == n).forEach((f) => E(m, f.x + f.w / 2, f.y + f.h / 2 + z * 0.33, z)));
  {
    const o = A("Rangka Fosil T-Rex");
    E("🦖", o.x + o.w / 2, o.y + o.h / 2 + 30, r == 47 ? 92 + Math.sin(fx * 30) * 6 : 84);
  }
  E("🦁", 680, 142, 46);
  [
    [830, 120],
    [870, 152],
    [912, 118],
  ].forEach(([x, y], i) => E("🐒", x, y + (r == 48 ? -Math.abs(Math.sin(fx * 9 + i)) * 16 : 0), r == 48 ? 30 : 26));
  {
    const o = A("Meja Rehat Cikgu Salmah");
    if (!P[46].set) E("🗺️", o.x + o.w / 2 - 14, o.y + 8, 14);
    else E("🖍️", o.x + o.w / 2 - 14, o.y + 8, 14);
  }
  const mk8 = (i, n, m) => {
    if (P[i].set && !P[i].done) {
      const o = A(n);
      E(m, o.x + o.w / 2, o.y - 4, 15);
    }
  };
  mk8(46, "Meja Rehat Cikgu Salmah", "🗺️");
  mk8(47, "Rangka Fosil T-Rex", "🔊");
  mk8(48, "Beg Tangan Cikgu Salmah", "🎭");
  mk8(49, "Kerusi Jurujual", "🟢");
  mk8(50, "Tandas Dalam Bas Rombongan", "🔒");
  if (P[50].done) {
    const o = A("Tandas Dalam Bas Rombongan");
    E("🚫", o.x + o.w / 2, o.y - 4, 18);
  }
  if (r == 46) {
    E("🗺️", T.x, T.y - 36, 26);
    for (let i = 0; i < 3; i++) {
      E("❓", T.x + Math.cos(fx * 5 + i * 2.1) * 26, T.y - 14 + Math.sin(fx * 5 + i * 2.1) * 10, 16);
      E("🎒", T.x - 22 - i * 17, T.y + 8 + Math.sin(fx * 7 + i) * 4, 15);
    }
    E("🧹", 130, 372, 22);
  }
  if (r == 47) {
    const o = A("Rangka Fosil T-Rex");
    for (let i = 0; i < 12; i++) {
      X.fillStyle = "rgba(235,235,235,.42)";
      X.beginPath();
      X.arc(
        o.x + o.w / 2 + Math.sin(i * 1.9 + e * 3) * (30 + i * 5),
        o.y + o.h / 2 - 6 - ((fx * 60 + i * 17) % 78),
        10 + (i % 4) * 4,
        0,
        7,
      );
      X.fill();
    }
    txt("RAWR!", o.x + o.w / 2, o.y - 6, 22 + Math.abs(Math.sin(fx * 14)) * 5, "#ff5252");
    E("💥", T.x + 22, T.y - 20, 20);
    E("😱", T.x, T.y - 34, 16);
  }
  if (r == 48) {
    const k = Math.min(1, e / 1.1);
    [
      [830, 120],
      [870, 152],
      [912, 118],
    ].forEach(([x, y], i) => {
      const tx = T.x + (i - 1) * 20,
        ty = T.y - 8 - Math.abs(Math.sin(e * 8 + i)) * 12;
      E("🐒", x + (tx - x) * k, y + (ty - y) * k - Math.sin(k * 3.14) * 40, 24);
    });
    E("🍌", T.x + Math.cos(fx * 6) * 24, T.y - 24, 16);
    E("🧣", T.x + 8, T.y - 6 + Math.sin(fx * 14) * 3, 15);
  }
  if (r == 49) {
    for (let i = 0; i < 7; i++) {
      X.fillStyle = "rgba(80,230,70,.55)";
      X.beginPath();
      X.ellipse(
        T.x + Math.sin(i * 2.3) * 16,
        T.y + 10 + Math.cos(i * 1.7) * 6,
        6 + (i % 3) * 2,
        4 + (i % 2) * 2,
        0,
        0,
        7,
      );
      X.fill();
    }
    E("🟢", T.x + 18, T.y - 18, 18);
    txt("SQUEAK~", T.x + (Math.floor(fx * 3) % 2 ? 30 : -30), T.y - 30 - Math.abs(Math.sin(fx * 9)) * 6, 13, "#b9f6ca");
  }
  if (r == 50) {
    const o = A("Tandas Dalam Bas Rombongan");
    for (let i = 0; i < 5; i++) E("💦", T.x + Math.sin(fx * 10 + i) * 14, T.y + 10 + ((fx * 55 + i * 11) % 26), 12);
    E("🚪", o.x + o.w / 2, o.y + o.h / 2 + 8, 20);
    E("💢", T.x + 20, T.y - 26, 18);
    txt("TOK TOK TOK!", o.x + o.w / 2, o.y - 12, Math.floor(fx * 8) % 2 ? 15 : 12, "#ffd54f");
  }
}
try {
  const ks = Object.keys({
    "Babak 8: Level 36": "Chapter 8: Level 36",
    "Babak 8: Level 37": "Chapter 8: Level 37",
    "Babak 8: Level 38": "Chapter 8: Level 38",
    "Babak 8: Level 39": "Chapter 8: Level 39",
    "Babak 8: Level 40": "Chapter 8: Level 40",
    "Peta Lawatan Palsu": "Fake Tour Map",
    "Ngauman T-Rex Berapi": "Roaring T-Rex",
    "Topeng Monyet Di Kandang": "Monkey Mask at the Cage",
    "Kerusi Berlendir Cenderamata": "Slimy Souvenir Chair",
    "Tandas Bas Terkunci": "Locked Bus Toilet",
    "Hari lawatan sambil belajar! Cikgu Salmah mengepalai rombongan Muzium & Zoo Negara dengan penuh semangat, menggenggam Peta Jadual Lawatan yang dijaga lebih rapi daripada buku rekodnya. Kedai Cenderamata ada peta kartun dan penanda kekal yang sangat... kreatif.":
      "Field trip day! Teacher Salmah leads the National Museum & Zoo tour with great enthusiasm, gripping a Tour Schedule Map she guards more carefully than her record book. The Souvenir Shop has a cartoon map and a permanent marker that are very... creative.",
    'Hari lawatan! Cikgu Salmah yang penyayang membawa bekal karipap untuk semua pelajar sambil menggenggam Peta Jadual Lawatan dengan senyuman bangga. Kedai Cenderamata ada peta kartun comel... jom beri dia "kejutan sayang" yang tersasar sedikit!':
      'Field trip day! Kind Teacher Salmah brought curry puffs for all the students and holds the Tour Schedule Map with a proud smile. The Souvenir Shop has a cute cartoon map... let\'s give her a "sweet surprise" that goes slightly off course!',
    "Ambil Penanda Kekal & Peta Kartun di Kedai Cenderamata → tukar dengan Peta Jadual Lawatan di meja rehat Cikgu Salmah → sorok (Q) & tunggu → lari!":
      "Take the Permanent Marker & Cartoon Map at the Souvenir Shop → swap it with the Tour Schedule Map on Teacher Salmah's rest table → hide (Q) & wait → run!",
    "Galeri Dinosaur! Cikgu Salmah berdiri di hadapan Rangka Fosil T-Rex sambil memberi taklimat sejarah dengan suara bak pengacara berita. Bilik Kawalan muzium ada pembesar suara dan mesin asap kecil yang sangat... berbakat berlakon.":
      "Dinosaur Gallery! Teacher Salmah stands before the T-Rex Fossil Skeleton giving a history briefing in a news-anchor voice. The museum Control Room has a speaker and a mini smoke machine that are very... talented at acting.",
    'Di Galeri Dinosaur, Cikgu Salmah yang lemah-lembut memberi taklimat sambil membahagikan gula-gula kepada pelajar. T-Rex tua itu nampak sunyi... jom beri dia suara dan sedikit asap supaya lebih "mesra pelawat"!':
      'In the Dinosaur Gallery, gentle Teacher Salmah gives a briefing while handing out sweets to the students. That old T-Rex looks lonely... let\'s give it a voice and a little smoke to be more "visitor-friendly"!',
    "Ambil Pembesar Suara Bluetooth & Mesin Asap Mini di Bilik Kawalan Muzium → pasang di bawah Rangka Fosil T-Rex → sorok (Q) & tunggu taklimat → lari!":
      "Take the Bluetooth Speaker & Mini Smoke Machine in the Museum Control Room → install it under the T-Rex Fossil Skeleton → hide (Q) & wait for the briefing → run!",
    'Di Zoo Negara, Cikgu Salmah berehat di bangku tepi kandang monyet sambil mengipas diri dengan tudung. Beg tangannya diletak di sebelah — betul-betul di sebelah sepasang mata monyet yang sangat berminat. Mari bantu mereka berkenalan dengan "ketua kumpulan".':
      'At the National Zoo, Teacher Salmah rests on the bench beside the monkey cage, fanning herself with her scarf. Her handbag sits next to her — right beside a pair of very interested monkey eyes. Let\'s help them meet their "group leader".',
    "Cikgu Salmah yang penyayang menghulur pisang kepada monyet-monyet di Zoo sambil berbual mesra. Beg tangannya ada di bangku... jom beri monyet-monyet itu sebab untuk jadi sahabat baik Cikgu!":
      "Kind Teacher Salmah hands bananas to the zoo monkeys while chatting warmly. Her handbag is on the bench... let's give the monkeys a reason to become Teacher's best friends!",
    "Ambil Topeng Muka Monyet & Pisang di Gerai Zoo → letak atas Beg Tangan Cikgu Salmah di bangku rehat tepi kandang monyet → sorok (Q) & tunggu → lari!":
      "Take the Monkey Face Mask & Banana at the Zoo Stall → place it on Teacher Salmah's Handbag on the rest bench beside the monkey cage → hide (Q) & wait → run!",
    "Di Kedai Cenderamata, Cikgu Salmah duduk di Kerusi Jurujual mengira resit semua pelajar sambil mengomel tentang harga anak patung. Rak mainan ada slime hijau berkilat yang sangat ingin berkenalan dengan kerusi itu.":
      "At the Souvenir Shop, Teacher Salmah sits in the Salesperson's Chair counting all the students' receipts while grumbling about plush toy prices. The toy rack has shiny green slime that is very eager to meet that chair.",
    'Cikgu Salmah yang mesra membantu mengira resit pelajar di Kedai Cenderamata sambil membeli hadiah untuk semua orang. Slime hijau berkilat... jom jadikan kerusi itu paling "meriah"!':
      "Friendly Teacher Salmah helps count the students' receipts at the Souvenir Shop while buying gifts for everyone. Shiny green slime... let's make that chair the most \"lively\" one!",
    "Ambil Slime Hijau Berkilat di rak mainan Kedai Cenderamata → sapu pada Kerusi Jurujual → sorok (Q) & tunggu Cikgu duduk → lari!":
      "Take the Shiny Green Slime at the Souvenir Shop toy rack → smear it on the Salesperson's Chair → hide (Q) & wait for Teacher to sit → run!",
    'Penutup Babak 8! Dalam perjalanan pulang, Cikgu Salmah meminum dua botol air kelapa dengan penuh bangga. Malangnya bas rombongan hanya ada satu tandas... dan satu pelekat "ROSAK" yang bakal menjadi sangat bermakna.':
      'Chapter 8 finale! On the way home, Teacher Salmah proudly drinks two bottles of coconut water. Unfortunately the tour bus has only one toilet... and one "OUT OF ORDER" sticker that is about to become very meaningful.',
    'Penutup Babak 8! Cikgu Salmah yang baik hati menghulur air kelapa kepada semua pelajar, termasuk dirinya sendiri. Sebelum bas bertolak, jom "bantu" tandas bas berehat sekejap!':
      'Chapter 8 finale! Kind-hearted Teacher Salmah hands coconut water to all the students, herself included. Before the bus leaves, let\'s "help" the bus toilet take a short break!',
    "Ambil Pelekat Tanda Rosak & Tali Pengikat di ruang bagasi bas → kunci pintu Tandas Dalam Bas Rombongan selepas Cikgu minum air kelapa → sorok (Q) & tunggu → lari!":
      "Take the Out-of-Order Sticker & Binding Rope in the bus luggage compartment → lock the Tour Bus Toilet door after Teacher drinks the coconut water → hide (Q) & wait → run!",
    "Ambil Penanda Kekal & Peta Kartun": "Take the Permanent Marker & Cartoon Map",
    "Tukar dengan Peta Jadual Lawatan": "Swap with the Tour Schedule Map",
    "Penanda Kekal & Peta Kartun": "Permanent Marker & Cartoon Map",
    "Peta dah ditukar! 🗺️ Sorok (Q) & tunggu Cikgu sesat!":
      "The map is swapped! 🗺️ Hide (Q) & wait for Teacher to lose her way!",
    "Ambil Pembesar Suara Bluetooth & Mesin Asap Mini": "Take the Bluetooth Speaker & Mini Smoke Machine",
    "Pasang di bawah Rangka Fosil T-Rex": "Install under the T-Rex Fossil Skeleton",
    "Pembesar Suara Bluetooth & Mesin Asap Mini": "Bluetooth Speaker & Mini Smoke Machine",
    "Speaker & asap dah dipasang! 🦖 Sorok (Q) & tunggu taklimat!":
      "Speaker & smoke installed! 🦖 Hide (Q) & wait for the briefing!",
    "Ambil Topeng Muka Monyet & Pisang": "Take the Monkey Face Mask & Banana",
    "Letak atas Beg Tangan Cikgu Salmah": "Place on Teacher Salmah's Handbag",
    "Topeng Muka Monyet & Pisang": "Monkey Face Mask & Banana",
    "Topeng & pisang dah di beg! 🐒🍌 Sorok (Q) & tunggu monyet bertindak!":
      "Mask & banana are in the bag! 🐒🍌 Hide (Q) & wait for the monkeys to act!",
    "Ambil Slime Hijau Berkilat": "Take the Shiny Green Slime",
    "Sapu pada Kerusi Jurujual": "Smear on the Salesperson's Chair",
    "Slime Hijau Berkilat": "Shiny Green Slime",
    "Slime dah disapu! 🟢 Sorok (Q) & tunggu Cikgu duduk!": "Slime smeared on! 🟢 Hide (Q) & wait for Teacher to sit!",
    "Ambil Pelekat Tanda Rosak & Tali Pengikat": "Take the Out-of-Order Sticker & Binding Rope",
    "Kunci pintu Tandas Dalam Bas Rombongan": "Lock the Tour Bus Toilet door",
    "Pelekat Tanda Rosak & Tali Pengikat": "Out-of-Order Sticker & Binding Rope",
    "Pintu tandas dikunci! 🚌 Sorok (Q) & tunggu Cikgu pulang... menahan hajat!":
      "The toilet door is locked! 🚌 Hide (Q) & wait for Teacher to come back... desperate!",
    "EH MANA DINOSAURNYA?! 🗺️😵": "WHERE ARE THE DINOSAURS?! 🗺️😵",
    "DINOSAUR NI HIDUP BALIK!! 🦖😱": "THE DINOSAUR IS ALIVE!! 🦖😱",
    "JANGAN TARIK TUDUNG AKU MONYET!! 🐒🍌": "STOP PULLING MY SCARF MONKEYS!! 🐒🍌",
    "APA BUNYI PELIK NI?! 🟢😳": "WHAT IS THAT WEIRD NOISE?! 🟢😳",
    "BUKAKKK PINTU NI CEPAT!! 🚌💦😱": "OPEN THIS DOOR RIGHT NOW!! 🚌💦😱",
    "ALAMAK, MANA DINOSAURNYA, SAYANG-SAYANG? 🗺️💖": "OH DEAR, WHERE ARE THE DINOSAURS, MY DARLINGS? 🗺️💖",
    "WAH, T-REX NAK BERKAWAN DENGAN CIKGU! 🦖💖": "WOW, THE T-REX WANTS TO BE FRIENDS WITH TEACHER! 🦖💖",
    "AWWW MONYET-MONYET NI SAYANGKAN CIKGU! 🐒💖": "AWWW THESE MONKEYS REALLY LOVE TEACHER! 🐒💖",
    "EHEHE KERUSI NI PELIK TAPI CIKGU SUKA! 🟢💕": "EHEHE THIS CHAIR IS WEIRD BUT TEACHER LIKES IT! 🟢💕",
    "ADOI... CIKGU TERTAHAN PULA! SIAPA BUAT NI? 🚌💦😅": "OH DEAR... TEACHER IS IN A PICKLE! WHO DID THIS? 🚌💦😅",
    "KOMPLEKS MUZIUM & ZOO NEGARA": "NATIONAL MUSEUM & ZOO COMPLEX",
    "GALERI SEJARAH & FOSIL DINOSAUR": "HISTORY & DINOSAUR FOSSIL GALLERY",
    "BILIK KAWALAN MUZIUM": "MUSEUM CONTROL ROOM",
    "STOR PENYAPU": "BROOM CLOSET",
    "KAWASAN ZOO TERBUKA": "OPEN ZOO AREA",
    "KANDANG SINGA": "LION ENCLOSURE",
    "KANDANG MONYET": "MONKEY ENCLOSURE",
    "KOLAM BUAYA": "CROCODILE POND",
    "TEMPAT LETAK BAS ROMBONGAN": "TOUR BUS PARKING",
    "KEDAI CENDERAMATA": "SOUVENIR SHOP",
    "LORONG MASUK": "ENTRANCE PATH",
    "Rangka Fosil T-Rex": "T-Rex Fossil Skeleton",
    "Kotak Pameran Kaca": "Glass Display Case",
    "Meja Kaunter Tiket": "Ticket Counter Desk",
    "Meja Rehat Cikgu Salmah": "Teacher Salmah's Rest Table",
    "Rak Peralatan Kawalan": "Control Equipment Rack",
    "Penyapu & Baldi": "Brooms & Buckets",
    "Pasu Palma": "Palm Pot",
    "Bangku Rehat Zoo": "Zoo Rest Bench",
    "Beg Tangan Cikgu Salmah": "Teacher Salmah's Handbag",
    "Kolam Buaya": "Crocodile Pond",
    "Gerai Zoo": "Zoo Stall",
    "Bas Rombongan Sekolah": "School Tour Bus",
    "Tandas Dalam Bas Rombongan": "Tour Bus Toilet",
    "Ruang Bagasi": "Luggage Compartment",
    "Rak Mainan Cenderamata": "Souvenir Toy Rack",
    "Rak Cenderamata Peta": "Souvenir Map Rack",
    "Kaunter Cenderamata": "Souvenir Counter",
    "Kerusi Jurujual": "Salesperson's Chair",
    "Meja Cenderamata": "Souvenir Table",
    "Timbunan Beg Plush": "Pile of Plush Toys",
    "Peta Jadual Lawatan": "Tour Schedule Map",
    "Pengawal Muzium": "Museum Guard",
    "Penjaga Zoo": "Zookeeper",
    "PINTU KELUAR KOMPLEKS": "COMPLEX EXIT GATE",
    "Kompleks Muzium & Zoo Negara": "National Museum & Zoo Complex",
    "Kompleks": "Complex",
    "B8: MUZIUM & ZOO": "C8: MUSEUM & ZOO",
    "Babak 8: Lawatan Sambil Belajar ke Muzium & Zoo Negara • Cikgu Salmah mengepalai rombongan — prank dia di antara dinosaur & monyet! • Buka selepas Babak 7":
      "Chapter 8: Field Trip to the National Museum & Zoo • Teacher Salmah leads the tour — prank her among the dinosaurs & monkeys! • Unlock after Chapter 7",
    "   🏆 BABAK 7 tamat — 🔓 Babak 8: Muzium & Zoo dibuka!":
      "   🏆 CHAPTER 7 complete — 🔓 Chapter 8: Museum & Zoo unlocked!",
    "   🏆 BABAK 8 tamat — Lawatan Cemerlang!": "   🏆 CHAPTER 8 complete — Brilliant Field Trip!",
    "Kenakan Cikgu Salmah dengan 45 Level, 1 prank setiap level. Habis prank, LARI ke pagar! 🐱🏫":
      "Prank Teacher Salmah across 45 Levels, 1 prank per level. After the prank, RUN to the gate! 🐱🏫",
    "RAWR!": "RAWR!",
    "TOK TOK TOK!": "KNOCK KNOCK KNOCK!",
    "SQUEAK~": "SQUEAK~",
  });
} catch (e) {}
try {
  tlApply();
} catch (e) {}

/* ===== V19: BABAK 9 (L41-45), BABAK 10 (L46-50) & LEVEL BONUS 56 — GRAND FINALE ===== */
Object.assign(LOVE8, {
  "51": "AWWW COMELNYA GAMBAR BADUT NI! 🤡💖",
  "52": "AIYOO SIREN COMEL NI KEJUTKAN CIKGU! ⏰💕",
  "53": "WAH, DAKWAT PEN NI SIHIR! CIKGU SUKA! 🖋️✨",
  "54": "HEHE ANGIN KENCANG, KERTAS MENARI! 🌪️💖",
  "55": "AIYAH CIKGU TERKUNCI DENGAN BUKU... CIKGU BACA SAJALAH! 🔑📚",
  "56": "WAH LICINNYA, CIKGU MACAM BINTANG FILEM! ✨💃",
  "57": "AWWW PANTUN CIKGU MEMBUAT SEMUA GELAK! 📜💖",
  "58": "WAH, DISKO! CIKGU PUN NAK MENARI! 🪩💃",
  "59": "EHEHE TROFI NI GELAKKAN CIKGU! 🏆😂",
  "60": "WAAH KONFETI! TERIMA KASIH SEMUA! 🎊💖",
  "61": "TERIMA KASIH SAYANG... 💖",
});
const MAPFIX = (idx) => {
  const f = FLN[idx];
  f.base = f.walls.concat(f.F.filter((o) => !/^Karpet/.test(o.n)));
  f.F.forEach((o) => {
    o.c0 = o.c;
    if (/Karpet/.test(o.n)) o.fh = 4;
    else if (/Jaring/.test(o.n)) o.fh = 70;
    else if (/Lampu Sorot|Kipas/.test(o.n)) o.fh = 50;
    else if (/Kerusi|Meja|Rak|Laci|Kotak|Rostrum|Trofi|Gugusan|Konsol|Peti|Sofa/.test(o.n)) o.fh = o.fh || 24;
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
};
const B9I = FLN.length;
FLN.push({
  walls: [
    [20, 40, 960, 12],
    [20, 40, 12, 640],
    [968, 40, 12, 640],
    [20, 668, 420, 12],
    [560, 668, 408, 12],
    [232, 52, 12, 148],
    [32, 200, 212, 12],
    [740, 52, 12, 160],
    [740, 200, 120, 12],
    [32, 540, 162, 12],
    [182, 540, 12, 40],
    [182, 650, 12, 18],
    [800, 540, 168, 12],
    [800, 540, 12, 40],
    [800, 650, 12, 18],
  ].map(R),
  doors: [],
  rooms: [
    [32, 52, 936, 616, "#e6dcc3", "DEWAN PEPERIKSAAN BESAR"],
    [330, 62, 340, 110, "#8d6e63", "PENTAS KETUA PENGAWAS"],
    [40, 62, 192, 138, "#b0bec5", "BILIK KEBAL KERTAS SOALAN 🔒"],
    [752, 62, 216, 138, "#c8e6c9", "BILIK REHAT PENGAWAS"],
    [40, 552, 142, 116, "#d7ccc8", "STOR DEWAN"],
    [812, 552, 156, 116, "#b3e5fc", "TANDAS DEWAN"],
  ],
  F: mkB([
    ["Laci Meja Ketua Pengawas", 345, 90, 80, 34, "#8d6e63", 0],
    ["Meja Pentas Cikgu Salmah", 450, 90, 130, 34, "#6d4c41", 0],
    ["Kipas Berdiri Pentas", 610, 90, 34, 34, "#90a4ae", 0],
    ["Gugusan Kunci Cikgu", 560, 138, 40, 18, "#ffb300", 0],
    ["Rak Stor Dewan", 45, 575, 100, 28, "#8d6e63", 0],
    ["Meja Pengawas", 250, 610, 100, 28, "#a0642d", 0],
    ["Kotak Alatan", 620, 610, 70, 28, "#ef6c00", 0],
    ["Rak Rehat Pengawas", 880, 62, 80, 30, "#6d4c41", 0],
    ["Meja Rehat Pengawas", 770, 150, 70, 26, "#a0642d", 0],
    ["Sofa Pengawas", 770, 62, 90, 28, "#5d4037", 0],
    ["Meja Peperiksaan", 90, 250, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 90, 320, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 90, 390, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 90, 460, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 190, 250, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 190, 320, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 190, 390, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 190, 460, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 290, 250, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 290, 320, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 290, 390, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 290, 460, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 630, 250, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 630, 320, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 630, 390, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 630, 460, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 730, 250, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 730, 320, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 730, 390, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 730, 460, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 830, 250, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 830, 320, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 830, 390, 80, 26, "#a1887f", 1],
    ["Meja Peperiksaan", 830, 460, 80, 26, "#a1887f", 1],
  ]),
});
MAPFIX(B9I);
const B10I = FLN.length;
FLN.push({
  walls: [
    [20, 40, 960, 12],
    [20, 40, 12, 640],
    [968, 40, 12, 640],
    [20, 668, 420, 12],
    [560, 668, 408, 12],
    [292, 52, 12, 148],
    [32, 200, 160, 12],
    [716, 52, 12, 148],
    [716, 200, 150, 12],
    [32, 540, 162, 12],
    [182, 540, 12, 40],
    [182, 650, 12, 18],
  ].map(R),
  doors: [],
  rooms: [
    [32, 52, 936, 616, "#cdbb9c", "DEWAN UTAMA SEKOLAH"],
    [304, 62, 400, 130, "#7b4a3a", "PENTAS UTAMA"],
    [455, 200, 90, 468, "#b71c1c", "KARPET MERAH LALUAN VIP"],
    [40, 62, 252, 138, "#d1c4e9", "BILIK PERSIAPAN BELAKANG PENTAS"],
    [728, 62, 240, 138, "#cfd8dc", "BILIK KAWALAN LAMPU/AUDIO"],
    [40, 552, 142, 116, "#d7ccc8", "BILIK STOR DEWAN"],
  ],
  F: mkB([
    ["Trofi Guru Disiplin Paling Garang", 330, 90, 40, 36, "#ffd54f", 0],
    ["Rostrum Pentas", 470, 90, 60, 40, "#5d4037", 0],
    ["Lampu Sorot Pentas", 630, 90, 36, 36, "#fdd835", 0],
    ["Jaring Belon & Konfeti Siling", 400, 58, 200, 14, "#ec407a", 0],
    ["Karpet Merah Laluan VIP", 470, 380, 60, 14, "#b71c1c", 0],
    ["Rak Pengilat Lantai", 45, 575, 100, 28, "#8d6e63", 0],
    ["Meja Ucapan Belakang Pentas", 45, 80, 110, 28, "#a0642d", 0],
    ["Rak Tali Belon Gergasi", 175, 80, 100, 28, "#6d4c41", 0],
    ["Peti Loket Cahaya", 90, 150, 70, 26, "#7e57c2", 0],
    ["Rak Penapis & Gear Lampu", 740, 70, 110, 28, "#455a64", 0],
    ["Meja Teknikal Audio", 865, 70, 80, 28, "#37474f", 0],
    ["Konsol Lampu", 740, 140, 90, 26, "#546e7a", 0],
    ["Kerusi Tetamu VIP", 90, 270, 260, 26, "#5e35b1", 1],
    ["Kerusi Tetamu VIP", 90, 330, 260, 26, "#5e35b1", 1],
    ["Kerusi Tetamu VIP", 90, 390, 260, 26, "#5e35b1", 1],
    ["Kerusi Tetamu VIP", 90, 450, 260, 26, "#5e35b1", 1],
    ["Kerusi Tetamu VIP", 650, 270, 260, 26, "#5e35b1", 1],
    ["Kerusi Tetamu VIP", 650, 330, 260, 26, "#5e35b1", 1],
    ["Kerusi Tetamu VIP", 650, 390, 260, 26, "#5e35b1", 1],
    ["Kerusi Tetamu VIP", 650, 450, 260, 26, "#5e35b1", 1],
  ]),
});
MAPFIX(B10I);
const z9 = (n) => FLN[B9I].F.find((f) => f.n == n),
  z10 = (n) => FLN[B10I].F.find((f) => f.n == n);
const B9 = {
  gn: "PINTU KELUAR DEWAN",
  fn: "Dewan",
  ln: "Dewan Peperiksaan Besar",
  px: 500,
  py: 640,
  pa: -Math.PI / 2,
  tx: 515,
  ty: 160,
  g: { x: 440, y: 610, w: 120, h: 58 },
  ex: [500, 655],
  wp: [
    [515, 160],
    [385, 160],
    [627, 160],
    [500, 260],
    [500, 350],
    [500, 450],
    [500, 540],
    [300, 295],
    [800, 435],
    [880, 140],
    [100, 625],
    [880, 610],
    [300, 435],
    [750, 230],
    [215, 295],
    [700, 295],
  ],
  pk: [
    [300, 295],
    [800, 435],
  ],
  np: () => [
    GZ(
      100,
      295,
      [
        [100, 295],
        [380, 295],
      ],
      "#6a1b9a",
      "Cikgu Pengawas Hamid",
    ),
    GZ(
      640,
      435,
      [
        [640, 435],
        [900, 435],
      ],
      "#00695c",
      "Cikgu Pengawas Mariam",
    ),
    MZ(130, 263, "✍️"),
    MZ(230, 263, "📝"),
    MZ(330, 263, "✍️"),
    MZ(130, 333, "📝"),
    MZ(330, 403, "✍️"),
    MZ(670, 263, "✍️"),
    MZ(770, 333, "📝"),
    MZ(870, 403, "✍️"),
    MZ(670, 473, "📝"),
    MZ(870, 473, "✍️"),
    MZ(210, 473, "✍️"),
    MZ(790, 263, "📝"),
  ],
};
const B10 = {
  gn: "PINTU KELUAR DEWAN",
  fn: "Dewan",
  ln: "Dewan Besar Sekolah",
  px: 500,
  py: 640,
  pa: -Math.PI / 2,
  tx: 500,
  ty: 440,
  g: { x: 440, y: 610, w: 120, h: 58 },
  ex: [500, 655],
  wp: [
    [500, 165],
    [350, 165],
    [648, 165],
    [500, 240],
    [405, 300],
    [595, 300],
    [405, 450],
    [595, 450],
    [500, 520],
    [595, 560],
    [405, 560],
    [120, 625],
    [260, 150],
    [880, 150],
    [250, 240],
    [750, 240],
  ],
  pk: [
    [405, 300],
    [595, 450],
  ],
  np: () => [
    GZ(
      405,
      520,
      [
        [405, 520],
        [405, 255],
      ],
      "#00695c",
      "Cikgu Pengiring VIP",
    ),
    GZ(
      120,
      240,
      [
        [120, 240],
        [330, 240],
      ],
      "#6a1b9a",
      "Cikgu Pengacara Majlis",
    ),
    MZ(60, 300, "🎓"),
    MZ(60, 420, "🏅"),
    MZ(940, 300, "👨‍👩‍👧"),
    MZ(940, 420, "👨‍👩‍👦"),
    MZ(220, 240, "🤵"),
    MZ(780, 240, "👩‍🏫"),
    MZ(150, 520, "🎓"),
    MZ(850, 520, "👨‍👩‍👧"),
    MZ(150, 283, "👨‍👩‍👧"),
    MZ(250, 343, "🧓"),
    MZ(750, 403, "👨‍👩‍👦"),
    MZ(850, 343, "🧓"),
  ],
};
const B10B = {
  ...B10,
  wp: [
    [500, 165],
    [470, 172],
    [535, 172],
    [500, 215],
  ],
  pk: [
    [405, 300],
    [595, 450],
  ],
  np: () => [
    MZ(60, 300, "🎓"),
    MZ(940, 300, "👨‍👩‍👧"),
    MZ(220, 240, "🤵"),
    MZ(780, 240, "👩‍🏫"),
    MZ(150, 520, "🎓"),
    MZ(850, 520, "👨‍👩‍👧"),
  ],
};
[
  T0("Cop Mainan Gambar Badut & Dakwat Merah Jambu", "🤡", {
    wx: 515,
    wy: 160,
    txt: "APA GAMBAR NI?! 🤡📝",
    em: "😳",
    re: "🤡",
  }),
  T0("Jam Loceng Digital Bising", "⏰", {
    wx: 385,
    wy: 160,
    txt: "SIAPA BAWA SIREN MASUK DEWAN?! ⏰🚨😱",
    em: "😱",
    re: "🚨",
  }),
  T0("Pen Khas Dakwat Hilang", "🖋️", {
    wx: 515,
    wy: 160,
    txt: "MANA PERGI DAKWAT PEN AKU NI?! 🖋️😵",
    em: "😵",
    re: "🖋️",
  }),
  T0("Pemutar Skru", "🪛", { wx: 627, wy: 160, txt: "KERTAS SOALAN AKUUU!! 🌪️📄😱", em: "😱", re: "🌪️" }),
  T0("Kunci Utama", "🗝️", {
    wx: 880,
    wy: 140,
    txt: "BUKAKKK PINTU NI, PEPERIKSAAN DAH NAK MULA!! 🔑💢",
    em: "😡",
    re: "🔑",
  }),
  T0("Pengilat Lantai Ekstra Licin", "🧴", { wx: 500, wy: 440, txt: "WHOAAA LICINNN!! ✨⛸️", em: "🤩", re: "✨" }),
  T0("Kertas Ucapan Palsu", "📜", { wx: 500, wy: 165, txt: "SIAPA TUKAR SKRIP UCAPAN NI?! 📜😳", em: "😳", re: "📜" }),
  T0("Penapis Kaca Warna & Gear Laju", "🎛️", {
    wx: 648,
    wy: 165,
    txt: "KENAPA LAMPU NI BERPUSING MACAM DISKO?! 🪩😵",
    em: "😵",
    re: "🪩",
  }),
  T0("Alat Perakam Suara Mini", "🎙️", { wx: 350, wy: 165, txt: "TROFI NI MENGEJEK AKU KE?! 🏆😂", em: "😒", re: "🏆" }),
  T0("Tali Pencetus Belon Gergasi", "🪢", {
    wx: 500,
    wy: 165,
    txt: "APA JADI KAT ROTAN AKU NI?! 🎊⚡",
    em: "😲",
    re: "🎊",
  }),
].forEach((p, i) => {
  pranks[51 + i] = p;
});
pranks[61] = T0("Loket Cahaya Persahabatan", "💎", {
  wx: 500,
  wy: 165,
  txt: "TERIMA KASIH... AWAK SEDARKAN CIKGU! 💖",
  em: "😭",
  re: "💖",
});
[
  {
    ...B9,
    tx: 515,
    ty: 160,
    no: "Babak 9: Level 41",
    n: "Cop Pengawas Kartun",
    p: 51,
    ic: "🤡",
    fc: "😤",
    story:
      "Minggu Peperiksaan Akhir Tahun! Dewan Peperiksaan Besar sunyi sepi dan Cikgu Salmah naik ke Pentas Ketua Pengawas, Cop Rasmi Peperiksaan sudah tersedia di mejanya. Di Bilik Rehat Pengawas ada cop mainan gambar badut dan dakwat merah jambu yang sangat... kreatif.",
    storyA:
      "Minggu Peperiksaan! Cikgu Salmah yang penyayang menyediakan air sirap untuk semua pelajar sebelum mengecop kertas jawapan dengan Cop Rasmi. Cop mainan badut di Bilik Rehat nampak comel... jom beri dia kejutan ceria!",
    obj: "Ambil Cop Mainan Gambar Badut & Dakwat Merah Jambu di Bilik Rehat Pengawas → tukar dengan Cop Rasmi Peperiksaan di meja pentas Cikgu Salmah → sorok (Q) & tunggu → lari!",
    s: [
      stp("Ambil Cop Mainan Badut & Dakwat Merah Jambu", z9("Rak Rehat Pengawas"), "🤡", () =>
        zp("Cop Mainan Gambar Badut & Dakwat Merah Jambu", "🤡"),
      ),
      stp("Tukar dengan Cop Rasmi Peperiksaan", z9("Meja Pentas Cikgu Salmah"), "📍", () => {
        zr();
        place(51);
        toast("Cop dah ditukar! 🤡 Sorok (Q) & tunggu Cikgu mengecop!");
      }),
    ],
  },
  {
    ...B9,
    tx: 385,
    ty: 160,
    no: "Babak 9: Level 42",
    n: "Jam Penggera Dalam Laci Meja",
    p: 52,
    ic: "⏰",
    fc: "😐",
    story:
      "Dewan sunyi sepi, hanya bunyi pen menulis dan Cikgu Salmah yang meronda dengan mata helang. Di stor dewan ada Jam Loceng Digital Bising yang boleh dibunyikan sekuat siren. Laci Meja Ketua Pengawas pula... kebetulan muat.",
    storyA:
      'Dewan begitu tenang dan Cikgu Salmah yang lembut menepuk bahu pelajar yang gementar. Jam loceng digital di stor itu nampak sunyi... jom beri laci meja pengawas sedikit "muzik" semangat!',
    obj: "Ambil Jam Loceng Digital Bising di Stor Dewan → tetapkan bunyi siren kuat dan sorokkan di dalam Laci Meja Ketua Pengawas → sorok (Q) & tunggu dewan sunyi sepi → lari!",
    s: [
      stp("Ambil Jam Loceng Digital Bising", z9("Rak Stor Dewan"), "⏰", () => zp("Jam Loceng Digital Bising", "⏰")),
      stp("Sorok dalam Laci Meja Ketua Pengawas", z9("Laci Meja Ketua Pengawas"), "🗄️", () => {
        zr();
        place(52);
        toast("Siren dah ditetapkan! ⏰ Sorok (Q) & tunggu dewan sunyi sepi!");
      }),
    ],
  },
  {
    ...B9,
    tx: 515,
    ty: 160,
    no: "Babak 9: Level 43",
    n: "Pen Merah Dakwat Halimunan",
    p: 53,
    ic: "🖋️",
    fc: "🧐",
    story:
      "Cikgu Salmah memeriksa kertas jawapan dengan Pen Merah Kesayangan yang tidak pernah berpisah daripadanya. Di Bilik Rehat Pengawas ada pen khas yang dakwatnya hilang selepas beberapa saat. Sains yang sangat... berguna.",
    storyA:
      'Cikgu Salmah yang penyayang menanda kertas sambil memberi senyuman pada setiap jawapan. Pen khas di Bilik Rehat nampak ajaib... jom jadikan dakwatnya sedikit "misteri"!',
    obj: "Ambil Pen Khas Dakwat Hilang di Bilik Rehat Pengawas → tukar dengan Pen Merah Kesayangan Cikgu di atas meja pentas → sorok (Q) & tunggu → lari!",
    s: [
      stp("Ambil Pen Khas Dakwat Hilang", z9("Meja Rehat Pengawas"), "🖋️", () => zp("Pen Khas Dakwat Hilang", "🖋️")),
      stp("Tukar dengan Pen Merah Kesayangan Cikgu", z9("Meja Pentas Cikgu Salmah"), "📍", () => {
        zr();
        place(53);
        toast("Pen dah ditukar! 🖋️ Sorok (Q) & tunggu Cikgu menanda!");
      }),
    ],
  },
  {
    ...B9,
    tx: 627,
    ty: 160,
    no: "Babak 9: Level 44",
    n: "Kipas Pentas Taufan",
    p: 54,
    ic: "🌪️",
    fc: "😠",
    story:
      "Dewan panas dan Cikgu Salmah menyusun timbunan kertas soalan di mejanya dengan teliti. Kipas Berdiri Pentas bergoyang perlahan di sebelahnya... sehingga seseorang meminjam pemutar skru dari kotak alatan.",
    storyA:
      'Cikgu Salmah yang baik hati menyusun kertas soalan sambil mengipas pelajar yang berpeluh. Kipas pentas itu nampak sayu... jom beri ia sedikit "semangat taufan"!',
    obj: "Ambil Pemutar Skru di Kotak Alatan → ubah suai tombol Kipas Berdiri Pentas kepada kelajuan turbo di hadapan meja Cikgu → sorok (Q) & tunggu → lari!",
    s: [
      stp("Ambil Pemutar Skru", z9("Kotak Alatan"), "🪛", () => zp("Pemutar Skru", "🪛")),
      stp("Ubah suai tombol Kipas Berdiri Pentas", z9("Kipas Berdiri Pentas"), "🌀", () => {
        zr();
        place(54);
        toast("Kipas dah turbo! 🌪️ Sorok (Q) & tunggu kertas berterbangan!");
      }),
    ],
  },
  {
    ...B9,
    tx: 880,
    ty: 140,
    no: "Babak 9: Level 45",
    n: "Kunci Bilik Kebal Bertukar",
    p: 55,
    ic: "🔑",
    fc: "🤬",
    story:
      "Penutup Babak 9! Peperiksaan hampir bermula dan Cikgu Salmah mahu mengambil buku latihan di Bilik Rehat Pengawas menggunakan Gugusan Kunci kesayangannya. Kunci Utama di Meja Pengawas pula ada label yang... boleh bertukar tempat.",
    storyA:
      'Penutup Babak 9! Cikgu Salmah yang penyayang mahu mengambil buku latihan untuk dikongsi dengan semua pelajar. Jom tukar label kunci supaya Cikgu dapat "rehat sebentar" bersama buku-bukunya!',
    obj: "Cari Kunci Utama di Meja Pengawas → tukar label kunci pada Gugusan Kunci Cikgu supaya Cikgu terkunci di dalam Bilik Rehat Pengawas bersama selonggok buku latihan → sorok (Q) & tunggu → lari!",
    s: [
      stp("Ambil Kunci Utama", z9("Meja Pengawas"), "🗝️", () => zp("Kunci Utama", "🗝️")),
      stp("Tukar label pada Gugusan Kunci Cikgu", z9("Gugusan Kunci Cikgu"), "🔑", () => {
        zr();
        place(55);
        toast("Label dah bertukar! 🔑 Sorok (Q) & tunggu Cikgu terkunci!");
      }),
    ],
  },
  {
    ...B10,
    tx: 500,
    ty: 440,
    no: "Babak 10: Level 46",
    n: "Karpet Merah Licin Kilat",
    p: 56,
    ic: "✨",
    fc: "😄",
    story:
      "Majlis Anugerah Cemerlang bermula! Dewan Besar gah dengan Karpet Merah Laluan VIP dan Cikgu Salmah melangkah masuk penuh bergaya. Bilik Stor Dewan menyimpan pengilat lantai ekstra licin yang sangat... bersemangat.",
    storyA:
      'Majlis Anugerah bermula dan Cikgu Salmah yang penyayang melangkah di karpet merah sambil melambai kepada semua ibu bapa. Jom beri karpet itu sedikit "kilauan bintang filem"!',
    obj: "Ambil Pengilat Lantai Ekstra Licin di Bilik Stor Dewan → sapu di atas Karpet Merah Laluan VIP → sorok (Q) & tunggu → lari!",
    s: [
      stp("Ambil Pengilat Lantai Ekstra Licin", z10("Rak Pengilat Lantai"), "🧴", () =>
        zp("Pengilat Lantai Ekstra Licin", "🧴"),
      ),
      stp("Sapu di atas Karpet Merah Laluan VIP", z10("Karpet Merah Laluan VIP"), "🧽", () => {
        zr();
        place(56);
        toast("Karpet dah berkilat! ✨ Sorok (Q) & tunggu Cikgu melangkah!");
      }),
    ],
  },
  {
    ...B10,
    tx: 500,
    ty: 165,
    no: "Babak 10: Level 47",
    n: "Teks Ucapan Bertukar Komik",
    p: 57,
    ic: "📜",
    fc: "😌",
    story:
      "Tiba masa ucapan perasmian! Cikgu Salmah berdiri megah di rostrum pentas dengan Fail Ucapan Rasmi yang telah dilatih berkali-kali. Di belakang pentas ada kertas ucapan palsu yang... penuh dengan pantun.",
    storyA:
      'Cikgu Salmah yang lembut bersedia berucap sambil tersenyum pada ibu bapa. Kertas ucapan palsu di belakang pentas nampak ceria... jom tambah sedikit "hiburan"!',
    obj: "Ambil Kertas Ucapan Palsu di belakang pentas → tukar dengan Fail Ucapan Rasmi Cikgu di rostrum pentas → sorok (Q) & tunggu → lari!",
    s: [
      stp("Ambil Kertas Ucapan Palsu", z10("Meja Ucapan Belakang Pentas"), "📜", () => zp("Kertas Ucapan Palsu", "📜")),
      stp("Tukar dengan Fail Ucapan Rasmi Cikgu", z10("Rostrum Pentas"), "📍", () => {
        zr();
        place(57);
        toast("Skrip dah ditukar! 📜 Sorok (Q) & tunggu Cikgu berucap!");
      }),
    ],
  },
  {
    ...B10,
    tx: 648,
    ty: 165,
    no: "Babak 10: Level 48",
    n: "Lampu Sorot Disko Warna-Warni",
    p: 58,
    ic: "🪩",
    fc: "😎",
    story:
      "Cikgu Salmah berdiri di bawah Lampu Sorot Pentas untuk menyambut tetamu. Di Bilik Kawalan ada penapis kaca warna-warni dan gear laju yang sudah lama teringin jadi lampu disko.",
    storyA:
      "Cikgu Salmah yang ceria menyambut tetamu di bawah lampu sorot. Penapis warna-warni di Bilik Kawalan nampak cantik... jom jadikan pentas ini lebih meriah!",
    obj: "Ambil Penapis Kaca Warna & Gear Laju di Bilik Kawalan → pasang pada Lampu Sorot Pentas (Spotlight) → sorok (Q) & tunggu → lari!",
    s: [
      stp("Ambil Penapis Kaca Warna & Gear Laju", z10("Rak Penapis & Gear Lampu"), "🎛️", () =>
        zp("Penapis Kaca Warna & Gear Laju", "🎛️"),
      ),
      stp("Pasang pada Lampu Sorot Pentas", z10("Lampu Sorot Pentas"), "🔦", () => {
        zr();
        place(58);
        toast("Lampu dah berpusing! 🪩 Sorok (Q) & tunggu disko bermula!");
      }),
    ],
  },
  {
    ...B10,
    tx: 350,
    ty: 165,
    no: "Babak 10: Level 49",
    n: "Trofi Bersuara Kelakar",
    p: 59,
    ic: "🏆",
    fc: "😏",
    story:
      "Cikgu Salmah bangga dengan Trofi Guru Disiplin Paling Garang yang diletakkan di pentas khas untuknya. Di meja teknikal ada alat perakam suara mini yang boleh menyimpan ketawa kartun.",
    storyA:
      'Cikgu Salmah yang rendah hati menerima trofi sambil berterima kasih kepada semua pelajar. Alat perakam kecil itu nampak teruja... jom beri trofi itu "suara ceria"!',
    obj: "Ambil Alat Perakam Suara Mini di meja teknikal → pasang di bawah Trofi Guru Disiplin Paling Garang → sorok (Q) & tunggu → lari!",
    s: [
      stp("Ambil Alat Perakam Suara Mini", z10("Meja Teknikal Audio"), "🎙️", () => zp("Alat Perakam Suara Mini", "🎙️")),
      stp("Pasang di bawah Trofi Guru Disiplin Paling Garang", z10("Trofi Guru Disiplin Paling Garang"), "🏆", () => {
        zr();
        place(59);
        toast("Perakam dah dipasang! 🏆 Sorok (Q) & tunggu Cikgu angkat trofi!");
      }),
    ],
  },
  {
    ...B10,
    tx: 500,
    ty: 165,
    no: "Babak 10: Level 50",
    n: "Konfeti Gergasi Penutup Majlis",
    p: 60,
    ic: "🎊",
    fc: "🤗",
    story:
      "Penutup Babak 10! Majlis hampir tamat dan Cikgu Salmah mengangkat Rotan Keramat 1998 sebagai tanda penghormatan. Di belakang pentas ada tali pencetus belon gergasi yang sedia disambung ke jaring konfeti di siling.",
    storyA:
      "Penutup Babak 10! Cikgu Salmah yang penyayang mengangkat rotan lamanya sambil tersenyum pada semua orang. Jom tutup majlis dengan hujan konfeti yang paling meriah!",
    obj: "Ambil Tali Pencetus Belon Gergasi di belakang pentas → sambungkan ke Jaring Belon & Konfeti Siling tepat di atas Cikgu → sorok (Q) & tunggu → lari!",
    s: [
      stp("Ambil Tali Pencetus Belon Gergasi", z10("Rak Tali Belon Gergasi"), "🪢", () =>
        zp("Tali Pencetus Belon Gergasi", "🪢"),
      ),
      stp("Sambungkan ke Jaring Belon & Konfeti Siling", z10("Jaring Belon & Konfeti Siling"), "🎈", () => {
        zr();
        place(60);
        toast("Tali dah disambung! 🎊 Sorok (Q) & tunggu konfeti jatuh!");
      }),
    ],
  },
].forEach((v, i) => {
  LV[51 + i] = v;
});
{
  const rotDyn = {
    get x() {
      return T.x - 14;
    },
    get y() {
      return T.y - 14;
    },
    w: 28,
    h: 28,
    n: "Rotan Retak Cikgu Salmah",
    fh: 24,
  };
  LV[61] = {
    ...B10B,
    tx: 500,
    ty: 165,
    no: "Bonus: Level 56",
    n: "Sumpahan Rotan 1998 Terlerai!",
    p: 61,
    ic: "💎",
    fc: "😢",
    story:
      "Kuasa gelap pada Rotan Keramat 1998 semakin lemah akibat semua prank awak! Menyelinap naik ke Pentas Utama buat kali terakhir dan pasangkan 'Loket Cahaya Persahabatan' pada Rotan Retak Cikgu Salmah untuk membebaskannya daripada sumpahan!",
    storyA:
      "Kuasa gelap pada Rotan Keramat 1998 semakin lemah akibat semua kejutan awak! Naik ke Pentas Utama buat kali terakhir dan pasangkan 'Loket Cahaya Persahabatan' pada Rotan Retak Cikgu Salmah untuk membebaskannya!",
    obj: "Ambil Loket Cahaya di Bilik Persiapan → dekati Cikgu Salmah yang sedang kebingungan di Pentas Utama → pasang loket pada rotan tersebut!",
    s: [
      stp("Ambil Loket Cahaya Persahabatan", z10("Peti Loket Cahaya"), "💎", () =>
        zp("Loket Cahaya Persahabatan", "💎"),
      ),
      stp("Pasang Loket pada Rotan Retak Cikgu Salmah", rotDyn, "🪄", () => {
        zr();
        winG();
      }),
    ],
  };
}
ACH.push(["true", "👑", "LEGENDA SEJATI", "100% TAMAT — Tamatkan Level Bonus 56: Sumpahan Rotan 1998 Terlerai"]);
const b9Sfx = (i) => {
  if (i == 51) {
    for (let k = 0; k < 3; k++) setTimeout(() => tone(200, 0.08, "square", 0.25, 90), k * 160);
    for (let k = 0; k < 6; k++) setTimeout(() => tone(900 + k * 80, 0.06, "square", 0.12, 1300), 500 + k * 90);
  } else if (i == 52) {
    for (let k = 0; k < 10; k++)
      setTimeout(() => tone(k % 2 ? 1200 : 850, 0.14, "square", 0.2, k % 2 ? 900 : 1250), k * 150);
  } else if (i == 53) {
    for (let k = 0; k < 7; k++) setTimeout(() => tone(1300 - k * 140, 0.1, "sine", 0.16, 700 - k * 60), k * 110);
  } else if (i == 54) {
    nz(1.8, 0.4, 900);
    tone(180, 1.6, "sawtooth", 0.14, 70);
  } else if (i == 55) {
    for (let k = 0; k < 7; k++) setTimeout(() => tone(150, 0.06, "square", 0.28, 110), k * 150);
    nz(0.3, 0.2, 600);
  } else if (i == 56) {
    for (let k = 0; k < 7; k++) setTimeout(() => tone(600 + k * 140, 0.1, "triangle", 0.18, 900 + k * 60), k * 110);
  } else if (i == 57) {
    for (let k = 0; k < 9; k++) setTimeout(() => tone(380 + (k % 2) * 220, 0.07, "square", 0.14, 300), k * 100);
  } else if (i == 58) {
    for (let k = 0; k < 12; k++) setTimeout(() => tone(500 + (k % 4) * 170, 0.08, "square", 0.14, 700), k * 95);
  } else if (i == 59) {
    for (let k = 0; k < 6; k++)
      setTimeout(() => tone(1100 - k * 60 + (k % 2) * 200, 0.09, "square", 0.14, 800), k * 110);
  } else if (i == 60) {
    nz(0.6, 0.3, 3200);
    [523, 659, 784, 1046].forEach((f, k) => setTimeout(() => tone(f, 0.25, "triangle", 0.2, f * 1.05), 200 + k * 120));
  }
};
const _u9 = updT;
updT = function (dt) {
  _u9(dt);
  if (lv >= 51 && lv <= 60 && T.st == "reaksi") {
    const e = 3.4 - (T.rt || 0);
    if (!T.b9) T.b9 = { x: T.x, y: T.y, sq: 0 };
    const b = T.b9,
      ri = T.ri;
    if (ri == 52) T.y = b.y - Math.abs(Math.sin(e * 10)) * 18 * (e < 2.6 ? 1 : 0);
    else if (ri == 55) T.x = b.x + Math.sin(e * 22) * 4;
    else if (ri == 54) T.x = b.x + Math.sin(e * 6) * 9;
    else if (ri == 56) T.y += (215 - T.y) * dt * 1.5;
    else if (ri == 57) T.y = b.y - Math.abs(Math.sin(e * 8)) * 12;
    else if (ri == 58) {
      T.x = b.x + Math.sin(e * 5) * 14;
      T.y = b.y + Math.cos(e * 5) * 8;
    } else if (ri == 59) {
      b.sq -= dt;
      if (b.sq <= 0) {
        b.sq = 0.4;
        tone(900 + Math.random() * 600, 0.06, "square", 0.12, 500);
      }
      T.y = b.y - Math.abs(Math.sin(e * 9)) * 8;
    } else if (ri == 60) T.y = b.y - Math.abs(Math.sin(e * 13)) * 8;
  } else if (T.b9) {
    if (T.ri != 56) T.y = T.b9.y;
    if (T.ri == 54 || T.ri == 55 || T.ri == 58) T.x = T.b9.x;
    T.b9 = null;
  }
};
function drawB9() {
  const E = (t, x, y, z) => {
      X.font = (z || 20) + "px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#000";
      X.fillText(t, x, y);
    },
    P = pranks,
    r = T.st == "reaksi" ? T.ri : -1,
    e = 3.4 - (T.rt || 0),
    F = FLN[lv >= 56 ? B10I : B9I].F,
    A = (n) => F.find((f) => f.n == n),
    dec = (l) =>
      l.forEach(([n, m, z]) =>
        F.filter((f) => f.n == n).forEach((f) => E(m, f.x + f.w / 2, f.y + f.h / 2 + z * 0.33, z)),
      ),
    mk = (i, n, m) => {
      if (P[i].set && !P[i].done) {
        const o = A(n);
        E(m, o.x + o.w / 2, o.y - 4, 15);
      }
    };
  if (lv < 56) {
    dec([
      ["Laci Meja Ketua Pengawas", "🗄️", 20],
      ["Meja Pentas Cikgu Salmah", "📋", 22],
      ["Kipas Berdiri Pentas", "🌀", 22],
      ["Gugusan Kunci Cikgu", "🔑", 16],
      ["Rak Stor Dewan", "📦", 22],
      ["Meja Pengawas", "🗝️", 20],
      ["Kotak Alatan", "🧰", 22],
      ["Rak Rehat Pengawas", "🗃️", 20],
      ["Meja Rehat Pengawas", "☕", 18],
      ["Sofa Pengawas", "🛋️", 24],
      ["Meja Peperiksaan", "📄", 14],
    ]);
    E("🔐", 138, 208, 28);
    E("🚽", 890, 618, 30);
    E("🕑", 400, 82, 20);
    E("🕑", 600, 82, 20);
    [
      [60, 640],
      [960, 300],
      [300, 640],
    ].forEach((a) => E("🪴", a[0], a[1], 22));
    txt("PEPERIKSAAN AKHIR TAHUN", 500, 78, 11, "#ffe082");
    mk(51, "Meja Pentas Cikgu Salmah", "🤡");
    mk(52, "Laci Meja Ketua Pengawas", "⏰");
    mk(53, "Meja Pentas Cikgu Salmah", "🖋️");
    mk(54, "Kipas Berdiri Pentas", "🌪️");
    mk(55, "Gugusan Kunci Cikgu", "🔄");
    if (P[54].done)
      [
        [150, 300],
        [420, 200],
        [560, 330],
        [700, 420],
        [250, 500],
        [820, 300],
        [470, 480],
      ].forEach((a) => E("📄", a[0], a[1], 16));
    if (P[55].done) {
      E("🔒", 905, 208, 24);
      E("📚", 800, 110, 22);
      E("📚", 930, 150, 22);
    }
    if (r == 51) {
      for (let i = 0; i < 6; i++) E("😂", T.x + (i - 2.5) * 34, T.y + 34 + Math.sin(fx * 4 + i) * 8, 16);
      [
        [130, 240],
        [330, 240],
        [670, 240],
        [870, 240],
      ].forEach(([x, y], i) => E("🤭", x, y - Math.abs(Math.sin(fx * 7 + i)) * 10, 20));
      E("🤡", T.x, T.y - 36, 26);
      E("📝", T.x + 18, T.y - 8, 20);
      txt("HAHA!", T.x + Math.sin(fx * 9) * 20, T.y - 58, 14, "#ff4081");
    }
    if (r == 52) {
      const o = A("Laci Meja Ketua Pengawas"),
        ox = o.x + o.w / 2,
        oy = o.y + o.h / 2;
      for (let i = 0; i < 3; i++) {
        const k = (fx * 1.6 + i * 0.33) % 1;
        X.strokeStyle = "rgba(255,60,60," + (0.6 - k * 0.6) + ")";
        X.lineWidth = 3;
        X.beginPath();
        X.arc(ox, oy, 10 + k * 130, 0, 7);
        X.stroke();
      }
      E("🚨", ox, oy - 24, 28 + Math.abs(Math.sin(fx * 12)) * 6);
      txt("WEEE-OOO!", ox, oy - 52, 16, "#ff5252");
      [
        [130, 240],
        [330, 240],
        [670, 240],
        [870, 240],
        [230, 330],
      ].forEach(([x, y], i) => E("😲", x, y - Math.abs(Math.sin(fx * 8 + i)) * 8, 18));
      E("😱", T.x, T.y - 34, 16);
    }
    if (r == 53) {
      X.globalAlpha = Math.max(0, Math.min(1, 1.2 - Math.max(0, e - 0.6) * 0.45));
      for (let i = 0; i < 6; i++) E(i % 2 ? "✔️" : "❌", T.x - 60 + i * 24, T.y + 36, 16);
      X.globalAlpha = 1;
      E("🖋️", T.x + 16, T.y - 12, 20);
      E("❓", T.x + Math.cos(fx * 5) * 22, T.y - 34, 16);
      E("😵", T.x, T.y - 48, 18);
    }
    if (r == 54) {
      const o = A("Kipas Berdiri Pentas");
      for (let i = 0; i < 16; i++)
        E("📄", ((fx * 120 + i * 83) % 900) + 50, 130 + Math.sin(fx * 3 + i) * 40 + (i % 5) * 90, 16);
      E("🌪️", o.x + o.w / 2, o.y + o.h / 2, 34 + Math.sin(fx * 10) * 4);
      E("😱", T.x, T.y - 34, 16);
    }
    if (r == 55) {
      E("🔒", 905, 208, 24);
      for (let i = 0; i < 4; i++) E("📚", 780 + i * 40, 120 + (i % 2) * 40, 20);
      E("👊", T.x + 14, T.y - 8 + Math.sin(fx * 20) * 4, 16);
      E("💢", T.x + 22, T.y - 28, 18);
      txt("TOK TOK TOK!", 905, 196, Math.floor(fx * 8) % 2 ? 15 : 12, "#ffd54f");
    }
  } else {
    dec([
      ["Karpet Merah Laluan VIP", "✨", 16],
      ["Rostrum Pentas", "🎤", 22],
      ["Lampu Sorot Pentas", "🔦", 22],
      ["Trofi Guru Disiplin Paling Garang", "🏆", 26],
      ["Rak Pengilat Lantai", "🧴", 22],
      ["Meja Ucapan Belakang Pentas", "📜", 22],
      ["Rak Tali Belon Gergasi", "🪢", 22],
      ["Peti Loket Cahaya", "💎", 20],
      ["Rak Penapis & Gear Lampu", "🎛️", 22],
      ["Meja Teknikal Audio", "🎚️", 20],
      ["Konsol Lampu", "💡", 20],
    ]);
    F.filter((f) => f.n == "Kerusi Tetamu VIP").forEach((f) => {
      for (let k = 0; k < 8; k++) E("💺", f.x + 16 + k * 32, f.y + 20, 18);
    });
    for (let k = 0; k < 6; k++) E("🎈", 410 + k * 36, 80, 16);
    E("🎭", 322, 84, 22);
    E("🎭", 688, 84, 22);
    [
      [330, 222],
      [670, 222],
      [60, 215],
      [940, 215],
    ].forEach((a) => E("🪴", a[0], a[1], 22));
    E("🚪", 100, 208, 16);
    txt("MAJLIS ANUGERAH CEMERLANG", 500, 86, 11, "#ffe082");
    mk(56, "Karpet Merah Laluan VIP", "✨");
    mk(57, "Rostrum Pentas", "📜");
    mk(58, "Lampu Sorot Pentas", "🪩");
    mk(59, "Trofi Guru Disiplin Paling Garang", "🎙️");
    mk(60, "Jaring Belon & Konfeti Siling", "🪢");
    const glow = () => {
      const gg = X.createRadialGradient(T.x, T.y, 4, T.x, T.y, 46);
      gg.addColorStop(0, "rgba(255,215,64,.7)");
      gg.addColorStop(1, "rgba(255,215,64,0)");
      X.fillStyle = gg;
      X.beginPath();
      X.arc(T.x, T.y, 46 + Math.sin(fx * 4) * 4, 0, 7);
      X.fill();
    };
    if (lv == 61) {
      glow();
      E("🦯", T.x + 16, T.y - 4, 24);
      E("❓", T.x - 4, T.y - 36 + Math.sin(fx * 5) * 3, 18);
    }
    if (lv == 60 && (P[60].done || r == 60)) {
      glow();
      E("🦯", T.x + 16, T.y - 6, 24);
    }
    if (r == 56) {
      for (let i = 0; i < 8; i++) E("✨", T.x + Math.cos(fx * 5 + i) * 30, T.y + Math.sin(fx * 6 + i) * 18 - 6, 14);
      E("🕶️", T.x, T.y - 30, 20);
      E(Math.floor(fx * 6) % 2 ? "📸" : "🤩", 380, 300, 18);
      E(Math.floor(fx * 6) % 2 ? "🤩" : "📸", 620, 300, 18);
    }
    if (r == 57) {
      for (let i = 0; i < 8; i++) E("🤣", 100 + i * 110, 255 - Math.abs(Math.sin(fx * 8 + i)) * 10, 20);
      E("📜", T.x - 20, T.y - 8, 20);
      E("🎤", T.x + 18, T.y - 8, 20);
      txt("🎵 Pantun Kelakar! 🎵", T.x, T.y - 54, 13, "#ff4081");
    }
    if (r == 58) {
      const o = A("Lampu Sorot Pentas"),
        lx = o.x + o.w / 2,
        ly = o.y + o.h / 2,
        C = ["#ff1744", "#ffea00", "#00e676", "#00b0ff", "#d500f9"];
      X.save();
      for (let i = 0; i < 9; i++) {
        const an = fx * 3 + i * 0.7;
        X.globalAlpha = 0.3;
        X.fillStyle = C[i % 5];
        X.beginPath();
        X.moveTo(lx, ly);
        X.lineTo(lx + Math.cos(an) * 190, ly + Math.sin(an) * 190);
        X.lineTo(lx + Math.cos(an + 0.22) * 190, ly + Math.sin(an + 0.22) * 190);
        X.closePath();
        X.fill();
      }
      X.globalAlpha = 0.14;
      X.fillStyle = C[((fx * 8) | 0) % 5];
      X.fillRect(304, 62, 400, 130);
      X.restore();
      E("🪩", lx, ly - 26, 32);
      E("😵", T.x, T.y - 34, 16);
      for (let i = 0; i < 3; i++)
        E("💫", T.x + Math.cos(fx * 6 + i * 2.1) * 20, T.y - 48 + Math.sin(fx * 6 + i * 2.1) * 6, 12);
    }
    if (r == 59) {
      E("😂", T.x, T.y - 34, 16);
      txt("HA HA HA!", 350 + Math.sin(fx * 6) * 10, T.y - 54, 15, "#ffd54f");
      for (let i = 0; i < 5; i++) E("🎵", 330 + i * 20, T.y - 70 - ((fx * 40 + i * 13) % 40), 13);
      for (let i = 0; i < 8; i++) E("😂", 100 + i * 110, 255 - Math.abs(Math.sin(fx * 8 + i)) * 8, 18);
    }
    if (r == 60) {
      for (let i = 0; i < 60; i++) {
        X.fillStyle = CF[i % 5];
        X.fillRect(
          330 + ((i * 53) % 340) + Math.sin(fx * 2 + i) * 10,
          60 + ((fx * 160 * (1 + (i % 3) * 0.3) + i * 37) % 330),
          5,
          8,
        );
      }
      for (let i = 0; i < 8; i++) E("🎈", 360 + i * 40, 80 + ((fx * 70 + i * 41) % 280), 20);
      glow();
      E("🦯", T.x + 16, T.y - 6, 24);
      E("⚡", T.x + 20, T.y - 26, 16);
      E("😲", T.x, T.y - 34, 16);
    }
  }
}
/* ----- Grand Ending ----- */
let ENG = { on: 0, ph: 0, t0: 0, t1: 0, ms: 0 };
const ENGL = [
    76, 0, 79, 0, 84, 0, 79, 0, 81, 0, 84, 0, 88, 0, 84, 0, 83, 0, 79, 0, 76, 0, 79, 0, 77, 0, 81, 0, 84, 0, 0, 0,
  ],
  ENGB = [48, 55, 45, 53];
function engTick() {
  const now = AC.currentTime;
  MUG.gain.setTargetAtTime(musicOn ? 0.3 * volM : 0, now, 0.08);
  if (!musicOn) {
    mNext = 0;
    return;
  }
  if (mNext < now) mNext = now + 0.06;
  while (mNext < now + 0.25) {
    const s = ENG.ms++,
      n = ENGL[s % 32];
    if (n) {
      mN(m2f(n), mNext, 0.55, "triangle", 0.11);
      if (s % 2 == 1) mN(m2f(n + 12), mNext, 0.14, "square", 0.03);
    }
    if (s % 8 == 0) mN(m2f(ENGB[(s >> 3) % 4] - 12), mNext, 1.5, "triangle", 0.13);
    mNext += 0.34;
  }
}
const _rsE = reset;
reset = function () {
  ENG.on = 0;
  _rsE();
};
function drawEnding() {
  if (!ENG.on) {
    ENG.on = 1;
    ENG.ph = 0;
    ENG.ms = 0;
    mNext = 0;
    ENG.t0 = performance.now();
    try {
      unlock("true");
    } catch (e) {}
  }
  const now = performance.now(),
    t = (now - ENG.t0) / 1000,
    cx = W / 2,
    cy = 300,
    E = (m, x, y, z) => {
      X.font = (z || 20) + "px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#000";
      X.fillText(m, x, y);
    },
    cl01 = (v) => Math.max(0, Math.min(1, v));
  X.save();
  X.setTransform(1, 0, 0, 1, 0, 0);
  const g = X.createRadialGradient(cx, H / 2, 30, cx, H / 2, H * 0.95);
  g.addColorStop(0, "#fffbe0");
  g.addColorStop(0.45, "#ffd54f");
  g.addColorStop(1, "#a85d00");
  X.fillStyle = g;
  X.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) {
    const x = (i * 131 + Math.sin(t * 0.7 + i) * 30 + t * (6 + (i % 4) * 4)) % W,
      y = (((i * 79) % H) + t * (14 + (i % 5) * 8)) % H,
      z = 2 + (i % 3) * 2;
    X.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(t * 2 + i));
    X.fillStyle = "#fff";
    X.fillRect(x, y, z, z);
  }
  X.globalAlpha = 1;
  if (ENG.ph == 0 && t > 16) {
    ENG.ph = 1;
    ENG.t1 = now;
  }
  if (ENG.ph == 0) {
    X.globalAlpha = cl01(t / 1.2);
    txt("SUMPAHAN ROTAN 1998 TERLERAI!", cx, 80, 32, "#5d3a00");
    X.globalAlpha = 1;
    if (t < 4.4) {
      X.save();
      X.translate(cx + 70, cy);
      X.rotate(-0.35);
      X.fillStyle = "#241512";
      X.fillRect(-9, -130, 18, 260);
      X.fillStyle = "#3b2a20";
      X.fillRect(-9, -130, 6, 260);
      X.strokeStyle = "rgba(255,236,120," + (0.35 + 0.6 * Math.pow(Math.sin(t * 8), 2)) + ")";
      X.lineWidth = 3;
      X.beginPath();
      X.moveTo(-9, -80);
      X.lineTo(4, -50);
      X.lineTo(-6, -20);
      X.lineTo(6, 10);
      X.lineTo(-5, 50);
      X.stroke();
      X.restore();
      for (let i = 0; i < 6; i++) {
        X.fillStyle = "rgba(40,10,50,.2)";
        X.beginPath();
        X.arc(cx + 70 + Math.sin(t * 2 + i) * 50, cy + Math.cos(t * 1.7 + i) * 60, 30 + i * 6, 0, 7);
        X.fill();
      }
      if (t > 1.2) {
        const k = cl01((t - 1.2) / 3);
        E("💎", cx - 170 + k * (170 + 75), cy - 150 + k * 150 - Math.sin(k * 3.14) * 40, 30);
      }
    } else {
      for (let i = 0; i < 4; i++) {
        const k = ((t - 4.4) * 0.8 + i * 0.25) % 1;
        X.strokeStyle = "rgba(255,255,255," + (1 - k) + ")";
        X.lineWidth = 4;
        X.beginPath();
        X.arc(cx + 70, cy, 20 + k * 190, 0, 7);
        X.stroke();
      }
      X.save();
      X.translate(cx + 70, cy);
      X.rotate(Math.sin(t * 2) * 0.08);
      X.font = "140px sans-serif";
      X.textAlign = "center";
      X.fillText("🌼", 0, 45);
      X.restore();
      for (let i = 0; i < 8; i++)
        E("✨", cx + 70 + Math.cos(t * 1.5 + i * 0.8) * 130, cy + Math.sin(t * 1.5 + i * 0.8) * 90, 20);
    }
    E("👩‍🏫", cx - 200, cy + 90, 120);
    E(t < 4.4 ? "😟" : "😊", cx - 200, cy - 40, 40);
    if (t > 4.6)
      for (let i = 0; i < 4; i++)
        E("💖", cx - 200 + Math.sin(t * 2 + i * 1.7) * 70, cy - 90 - ((t * 40 + i * 30) % 80), 18);
    const fl = t > 4.2 && t < 5.2 ? 1 - (t - 4.2) : 0;
    if (fl > 0) {
      X.fillStyle = "rgba(255,255,255," + fl + ")";
      X.fillRect(0, 0, W, H);
    }
    if (t > 6.5) {
      X.globalAlpha = cl01((t - 6.5) / 0.8);
      rr(100, 470, 800, 150, "rgba(60,30,0,.86)");
      X.strokeStyle = "#ffd54f";
      X.lineWidth = 4;
      X.strokeRect(100, 470, 800, 150);
      txt("Cikgu Salmah (1998)", cx, 505, 18, "#ffd54f");
      X.globalAlpha = cl01((t - 7) / 1);
      txt("Terima kasih sebab sedarkan cikgu selama ni...", cx, 555, 24, "#fff");
      X.globalAlpha = cl01((t - 9.2) / 1);
      txt("Selamat bercuti, Raja Prankster! 💖🎓", cx, 595, 26, "#ffe082");
      X.globalAlpha = 1;
    }
    if (t > 11) txt("Enter / ketik: seterusnya", cx, 655, 14, "#5d3a00", "center", "normal");
  } else if (ENG.ph == 2) {
    drawClose(now);
    X.restore();
    return;
  } else {
    const u = (now - ENG.t1) / 1000,
      al = (a, b) => {
        X.globalAlpha = cl01((u - a) / b);
      };
    X.fillStyle = "rgba(60,30,0,.12)";
    X.fillRect(0, 0, W, H);
    al(0, 1);
    txt("PRANK CIKGU GARANG!", cx, 120, 54, "#5d3a00");
    al(0.8, 1);
    txt("— TAMAT...untuk masa ni? —", cx, 168, 24, "#8d5a00");
    al(1.6, 1);
    txt("🎬 KREDIT", cx, 235, 20, "#5d3a00");
    al(2.2, 1);
    txt("Created by Just_Mey & AI Co-Directors", cx, 285, 30, "#3e2723");
    al(3, 1);
    txt("Watak Utama: Raja Prankster", cx, 322, 19, "#5d3a00", "center", "normal");
    al(3.3, 1);
    txt("Pelakon Istimewa: Cikgu Salmah & Rotan Keramat 1998", cx, 348, 19, "#5d3a00", "center", "normal");
    al(3.6, 1);
    txt("🤖 AI Co-Directors: Claude (Anthropic) & Gemini (Google)", cx, 376, 20, "#4a148c");
    al(4, 1);
    txt("Terima kasih kerana bermain! 💖", cx, 410, 22, "#8d3a00");
    if (u > 5) {
      al(5, 0.8);
      rr(120, 430, 760, 120, "#3e2723");
      X.strokeStyle = "#ffd54f";
      X.lineWidth = 5;
      X.strokeRect(120, 430, 760, 120);
      txt("🏆 LENCANA TERTINGGI DIBUKA!", cx, 468, 18, "#ffd54f");
      txt("👑 LEGENDA SEJATI PRANK CIKGU SALMAH (100% TAMAT)", cx, 518, 24, "#fff");
    }
    if (u > 6.5) {
      al(6.5, 0.8);
      txt("Enter / ketik: Kembali ke Pilih Level", cx, 620, 16, "#5d3a00", "center", "normal");
    }
    X.globalAlpha = 1;
  }
  X.restore();
}

function drawClose(now) {
  const u = (now - ENG.t2) / 1000,
    cx = W / 2,
    cl = (v) => Math.max(0, Math.min(1, v)),
    fl = ENG.f | 0,
    once = (b, f) => {
      if (!(ENG.f & b) && f) {
        ENG.f |= b;
        return 1;
      }
      return 0;
    },
    al = (a, d) => {
      X.globalAlpha = cl((u - a) / d);
    };
  let sx = 0,
    sy = 0;
  if (u < 2.2) {
    const k = (1 - u / 2.2) * 10;
    sx = (Math.random() - 0.5) * k;
    sy = (Math.random() - 0.5) * k;
  }
  X.save();
  X.translate(sx, sy);
  X.fillStyle = "#000";
  X.fillRect(-20, -20, W + 40, H + 40);
  const bgA = 1 - cl(u / 1.6);
  if (bgA > 0) {
    const g = X.createRadialGradient(cx, H / 2, 30, cx, H / 2, H * 0.95);
    g.addColorStop(0, "#fffbe0");
    g.addColorStop(0.45, "#ffd54f");
    g.addColorStop(1, "#a85d00");
    X.globalAlpha = bgA * (u < 1.6 && Math.sin(u * 40) > 0.6 ? 0.6 : 1);
    X.fillStyle = g;
    X.fillRect(-20, -20, W + 40, H + 40);
    X.globalAlpha = 1;
  }
  if (once(1, u > 0.25)) {
    tone(60, 1.2, "sawtooth", 0.3, 25);
  }
  if (once(2, u > 0.9)) {
    tone(50, 1.4, "sawtooth", 0.3, 20);
  }
  const lt = (u > 0.25 && u < 0.4) || (u > 0.9 && u < 1.05) || (u > 1.5 && u < 1.58);
  if (lt) {
    X.fillStyle = "rgba(255,255,255,.85)";
    X.fillRect(-20, -20, W + 40, H + 40);
  }
  for (let i = 0; i < 90; i++) {
    const x = (i * 97) % W,
      y = (i * 53 + u * (6 + (i % 5) * 3)) % H;
    X.globalAlpha = cl((u - 1.5) / 1.5) * (0.2 + 0.6 * Math.abs(Math.sin(u * 1.7 + i)));
    X.fillStyle = i % 5 == 0 ? "#ffd54f" : "#fff";
    X.fillRect(x, y, 1 + (i % 3), 1 + (i % 3));
  }
  X.globalAlpha = 1;
  if (u > 1.8) {
    const k = cl((u - 1.8) / 2),
      gl = 0.35 + 0.3 * Math.sin(u * 2.5);
    X.save();
    X.translate(cx, 300);
    X.rotate(-0.35);
    X.shadowColor = "rgba(255,213,79," + gl * k + ")";
    X.shadowBlur = 60 * k;
    X.globalAlpha = k;
    X.fillStyle = "#241512";
    X.fillRect(-9, -130, 18, 260);
    X.fillStyle = "#3b2a20";
    X.fillRect(-9, -130, 6, 260);
    X.restore();
    X.globalAlpha = 1;
  }
  if (u > 2.6) {
    X.globalAlpha = cl((u - 2.6) / 1.2) * (1 - cl((u - 8.8) / 1));
    txt("Rotan itu akhirnya berehat...", cx, 500, 26, "#ffe082");
  }
  if (u > 4.2) {
    X.globalAlpha = cl((u - 4.2) / 1.2) * (1 - cl((u - 8.8) / 1));
    txt("Cikgu garang bukan kerana benci, tapi kerana sayang. 💖", cx, 545, 22, "#fff");
  }
  if (once(4, u > 4.2)) tone(660, 0.8, "triangle", 0.18, 880);
  if (u > 6.2) {
    X.globalAlpha = cl((u - 6.2) / 1) * (1 - cl((u - 8.6) / 0.8));
    txt("1998  →  2026", cx, 120, 40, "#ffd54f");
    X.globalAlpha = 1;
  }
  if (once(8, u > 6.2)) {
    [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 1.4, "sine", 0.16), i * 220));
  }
  if (u > 8.8) {
    const k = cl((u - 8.8) / 1.2);
    X.globalAlpha = k;
    X.fillStyle = "rgba(0,0,0,.55)";
    X.fillRect(0, 60, W, 300);
    X.globalAlpha = k;
    txt("PRANK CIKGU GARANG!", cx, 150, 52, "#ffd54f");
    txt("— TAMAT...untuk masa ni? —", cx, 200, 26, "#fff");
    txt("🤖 AI Co-Directors: Claude (Anthropic) & Gemini (Google)", cx, 262, 20, "#ce93d8");
    txt("Terima kasih kerana bermain, Raja Prankster. 👑", cx, 310, 22, "#ffe082");
    X.globalAlpha = 1;
  }
  if (once(16, u > 8.8)) {
    tone(392, 1.6, "triangle", 0.2, 523);
    setTimeout(() => tone(784, 2, "sine", 0.14), 300);
  }
  if (u > 11) {
    X.globalAlpha = 0.5 + 0.5 * Math.sin(u * 3);
    txt("Enter / ketik: Kembali ke Pilih Level", cx, 650, 16, "#b0bec5", "center", "normal");
    X.globalAlpha = 1;
  }
  const vg = X.createRadialGradient(cx, H / 2, H * 0.35, cx, H / 2, H * 0.9);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, "rgba(0,0,0,.6)");
  X.fillStyle = vg;
  X.fillRect(-20, -20, W + 40, H + 40);
  X.restore();
}
reset();
st = "menu";

/* dipindahkan ke sini kerana dipanggil semasa fail ini dimuatkan */
function tlApply() {
  pranks.forEach((p, i) => {
    if (typeof p.txt != "string" && p._o == null) return;
    if (p._o == null) p._o = p.txt;
    p.txt = ALT ? (typeof LOVE8 != "undefined" && LOVE8[i]) || LOVE[i % LOVE.length] : p._o;
  });
  mStep = 0;
  mNext = 0;
}
