/* ===== V2: TAHAP, SKOR, SKRIN PENUH, GAMEPAD, MENU ===== */
const DF = [
    { n: "Santai", sp: 0.75, rg: 0.85, hr: 0.7, d: "Cikgu perlahan & kurang peka" },
    { n: "Garang", sp: 1, rg: 1, hr: 1, d: "Tahap standard" },
    { n: "Mimpi Ngeri", sp: 1.25, rg: 1.2, hr: 1.5, d: "Cikgu laju & pendengaran tajam!" },
  ],
  GN = { jam: "Jam Loceng Umpan ⏰", ikan: "Ikan Bilis 🐟" };
const tmf = () => Math.floor(tm / 60) + ":" + String(Math.floor(tm % 60)).padStart(2, "0");
const whistle = () => {
  tone(2200, 0.25, "sine", 0.15, 2600);
  setTimeout(() => tone(2600, 0.35, "sine", 0.15, 2300), 220);
};
const rfx = (i) => {
  if (i == 5) {
    tone(1800, 0.1, "square", 0.2, 2400);
    tone(200, 0.5, "sine", 0.25, 700);
  } else if (i == 6) {
    nz(1.2, 0.3, 2500);
    tone(120, 0.8, "sawtooth", 0.15, 300);
  } else if (i == 7) {
    nz(0.8, 0.25, 1500);
    for (let k = 0; k < 6; k++) setTimeout(() => tone(500 + Math.random() * 900, 0.08, "sine", 0.18), k * 120);
  } else if (i == 8) {
    for (let k = 0; k < 8; k++) setTimeout(() => tone(1400 + (k % 2) * 700, 0.07, "square", 0.12, 2200), k * 100);
  } else if (i == 9) {
    tone(90, 1.2, "sawtooth", 0.2, 60);
    for (let k = 0; k < 3; k++)
      setTimeout(() => {
        tone(1900, 0.09, "square", 0.22, 1200);
        tone(1500, 0.12, "triangle", 0.2, 2200);
      }, k * 320);
  }
};
const meow = () => {
  tone(750, 0.4, "sawtooth", 0.13, 1150);
  setTimeout(() => tone(1100, 0.45, "triangle", 0.14, 520), 180);
};
/* Skrin penuh + kunci landskap. Pada sentuhan, pelayar hanya benarkan bila jari diangkat (pointerup). */
function fs() {
  const v = window.event;
  if (v && v.type == "pointerdown" && v.pointerType != "mouse") addEventListener("pointerup", fsGo, { once: true });
  else fsGo();
}
async function fsGo() {
  const d = document,
    o = screen.orientation,
    gagal = () => toast("Skrin penuh tidak disokong pada peranti ini");
  try {
    if (d.fullscreenElement || d.webkitFullscreenElement) {
      if (o && o.unlock) o.unlock();
      await (d.exitFullscreen || d.webkitExitFullscreen).call(d);
      return;
    }
    const e = d.documentElement;
    await (e.requestFullscreen || e.webkitRequestFullscreen).call(e);
  } catch (x) {
    gagal();
    return;
  }
  try {
    await o.lock("landscape");
  } catch (x) {
    toast("Pusing telefon ke landskap ya");
  }
}
const fsb = () => {
  const pp = st == "play" || st == "pause";
  btns();
  if (pp) {
    if (!TCH) {
      rr(W - 130, 300, 120, 30, "rgba(0,0,0,.6)");
      txt("⤢ Skrin Penuh", W - 70, 321, 14, "#fff");
    }
    rr(W - 86, 192, 76, 30, "rgba(0,0,0,.6)");
    txt("💡 Hint " + Math.max(0, hintMax() - hintN), W - 48, 213, 15, hintN >= hintMax() ? "#999" : "#ffeb3b");
    rr(W - 130, 228, 120, 30, pl.iv > 0 ? "rgba(120,80,200,.8)" : "rgba(0,0,0,.6)");
    txt(
      pl.iv > 0 ? "👻 " + Math.ceil(pl.iv) + "s" : ivCd > 0 ? "⏳ " + Math.ceil(ivCd) + "s" : "👻 Halimunan",
      W - 70,
      249,
      15,
      ivCd > 0 && !(pl.iv > 0) ? "#999" : "#ce93d8",
    );
    rr(W - 130, 264, 120, 30, shd ? "rgba(40,40,120,.85)" : "rgba(0,0,0,.6)");
    txt(
      shd ? "🫥 " + Math.ceil(shd.t) + "s" : shCd > 0 ? "⏳ " + Math.ceil(shCd) + "s" : "🫥 Bayang",
      W - 70,
      285,
      15,
      shCd > 0 && !shd ? "#999" : "#90caf9",
    );
  }
};
function drawPg() {
  const k = Pg;
  X.fillStyle = "rgba(0,0,0,.3)";
  X.beginPath();
  X.ellipse(k.x + 2, k.y + 9, 10, 5, 0, 0, 7);
  X.fill();
  X.save();
  X.translate(k.x, k.y);
  X.rotate(k.a);
  X.fillStyle = "#1565c0";
  X.beginPath();
  X.arc(0, 0, 9, 0, 7);
  X.fill();
  X.fillStyle = "#ffd2a8";
  X.beginPath();
  X.arc(1, 0, 6.5, 0, 7);
  X.fill();
  X.fillStyle = "#0d47a1";
  X.fillRect(0, -7, 7, 3);
  X.fillStyle = "#111";
  X.fillRect(5, -3, 2, 2);
  X.fillRect(5, 2, 2, 2);
  X.restore();
  txt("Pengawas", k.x, k.y - 16, 10, "#90caf9");
  if (k.al > 0) txt("📢", k.x, k.y - 30 - Math.abs(Math.sin(fx * 10)) * 5, 20);
  else if (k.dis > 0) txt("😵", k.x, k.y - 28, 16);
}
function drawX() {
  if (!pl.fl)
    pk.forEach((p) => {
      X.fillStyle = "rgba(255,255,0,.35)";
      X.beginPath();
      X.arc(p.x, p.y, 13 + Math.sin(fx * 5) * 2, 0, 7);
      X.fill();
      X.font = "20px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#000";
      X.fillText(p.t == "jam" ? "⏰" : "🐟", p.x, p.y + 7);
    });
  al.forEach((a) => {
    if (a.fl != pl.fl) return;
    X.font = "22px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    X.fillText("⏰", a.x + (a.on ? Math.sin(fx * 60) * 2 : 0), a.y + 7);
    if (a.on) {
      X.strokeStyle = "rgba(255,60,60,.8)";
      X.lineWidth = 3;
      X.beginPath();
      X.arc(a.x, a.y, (fx * 160) % 110, 0, 7);
      X.stroke();
    }
  });
  if (fish && !pl.fl) {
    X.font = "16px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    X.fillText("🐟", fish.x, fish.y + 5);
  }
  if (Pg && Pg.f == pl.fl) drawPg();
  if (pl.fl || lv < 2 || lv > 4) return;
  const k = Kt;
  if (k.dis <= 0) {
    X.setLineDash([6, 6]);
    X.strokeStyle = "rgba(255,150,200,.45)";
    X.lineWidth = 2;
    X.beginPath();
    X.arc(k.x, k.y, 95, 0, 7);
    X.stroke();
    X.setLineDash([]);
  }
  X.fillStyle = "rgba(0,0,0,.3)";
  X.beginPath();
  X.ellipse(k.x + 2, k.y + 9, 10, 5, 0, 0, 7);
  X.fill();
  X.font = "26px sans-serif";
  X.textAlign = "center";
  X.fillStyle = "#000";
  X.fillText("🐈", k.x, k.y + 8);
  if (k.al > 0) txt("!", k.x, k.y - 18 - Math.abs(Math.sin(fx * 10)) * 5, 32, "#ff1744");
  else if (k.dis > 0) txt("😻", k.x, k.y - 18, 16);
}
function pad() {
  gx = gy = 0;
  gr = false;
}
function menu() {
  X.setTransform(1, 0, 0, 1, 0, 0);
  bgFx();
  tpMenuTitle();
  txt("VERSI 23.9 • 🎄 Krismas • 🏆 Pencapaian • ♾️ Endless • 🛠️ Editor", W / 2, 180, 18, "#ff8a65");
  txt(
    "Kenakan Cikgu Salmah dengan 45 Level, 1 prank setiap level. Habis prank, LARI ke pagar! 🐱🏫",
    W / 2,
    230,
    17,
    "#fff",
    "center",
    "normal",
  );
  txt(
    "🏠 Babak 1 (L1-5) • 🏫 Babak 2 (L6-10) • 🍎 Babak 2.25 Kelas • 🚗 Babak 2.5 Luar • 🌙 Babak 3 Pulang • 🏥 Babak 4 Klinik • 🛒 Babak 5 • 🏃 B6 Sukan • ⛺ B7 Kem",
    W / 2,
    262,
    11,
    "#ffe082",
    "center",
    "normal",
  );
  txt(
    TCH
      ? "Joystik: gerak • LARI • AKSI • SOROK • GADGET • TUKAR • JEDA"
      : "WASD • Shift lari • E aksi • Q sorok • F gadget • G tukar • C kamera • Tab bersih • B muzik • P jeda • L penuh",
    W / 2,
    292,
    14,
    "#b0bec5",
    "center",
    "normal",
  );
  txt("PILIH TAHAP", W / 2, 332, 18, "#fff");
  DF.forEach((d, i) => {
    const x = 225 + i * 190;
    rr(x, 345, 170, 50, i == dif ? "#ffd54f" : "rgba(255,255,255,.15)");
    txt(d.n, x + 85, 377, 19, i == dif ? "#222" : "#fff");
  });
  txt(DF[dif].d, W / 2, 424, 15, "#ffcc80", "center", "normal");
  rr(360, 440, 280, 66, "#43a047");
  txt("▶ PILIH LEVEL", W / 2, 483, 28);
  rr(360, 516, 280, 44, "#5e35b1");
  txt("⚙ SETTING", W / 2, 546, 22);
  rr(660, 516, 300, 44, "#00897b");
  txt("🛠️ Buat Level Sendiri (Custom Mode)", 810, 544, 15);
  txt("Papan kekunci: U", 810, 628, 11, "#90a4ae", "center", "normal");
  rr(60, 516, 280, 44, "#d84315");
  txt("👵 Jadi Cikgu Salmah (Reverse Mode)", 200, 544, 13);
  rr(60, 568, 280, 44, "#5e35b1");
  txt("♾️ Mod Tanpa Henti (Endless Mode)", 200, 596, 13);
  txt("V  •  N", 200, 628, 11, "#90a4ae", "center", "normal");
  shopBtn();
  xmBtn();
  rr(20, 20, 150, 34, "#00695c");
  txt("💾 Data", 95, 43, 13);
  fsb();
  rr(60, 440, 280, 66, "#c2185b");
  txt("🏫 SEHARI HIDUP", 200, 471, 20);
  txt("Cikgu Salmah (Mod Game Lain)", 200, 494, 13);
  mnFocus();
}
/* ===== V3: TINGKAT, PAPAN TANDA, JEJAK, PAGAR ===== */
const KN = (k) => (TCH ? { E: "AKSI", Q: "SOROK", F: "GADGET", C: "TUKAR", P: "JEDA" }[k] : k);
const LB = {
  "LORONG": [560, 316],
  "BILIK TIDUR UTAMA": [300, 215],
  "BILIK AIR": [456, 170],
  "DAPUR": [660, 125],
  "RUANG TAMU": [400, 500],
  "STOR": [740, 440],
  "LORONG ATAS": [220, 316],
  "BILIK SOLEK CIKGU": [300, 185],
  "BILIK KOLEKSI PIALA": [690, 125],
  "BALKONI": [470, 470],
  "KORIDOR": [560, 316],
  "KELAS UTAMA": [236, 172],
  "BILIK GURU": [446, 170],
  "MAKMAL SAINS": [636, 112],
  "STOR": [790, 205],
  "KANTIN SEKOLAH": [300, 375],
  "LOKER KORIDOR": [610, 380],
  "TANDAS": [810, 420],
};
const GT0 = { x: 760, y: 672, w: 100, h: 28 };
let GATE = GT0;
const STR = { x: 815, y: 294, w: 48, h: 44 };
function sign(t, x, y) {
  if (t === null) return;
  X.font = "bold 13px system-ui,sans-serif";
  const w = X.measureText(t).width + 22;
  X.fillStyle = "rgba(0,0,0,.55)";
  X.fillRect(x - w / 2, y - 12, w, 24);
  X.strokeStyle = "#ffd54f";
  X.lineWidth = 2;
  X.strokeRect(x - w / 2, y - 12, w, 24);
  txt(t, x, y + 5, 13, "#ffe082");
}
function drawN() {
  if (XM()) drawXM();
  if (lv >= 10) drawZN();
  if (lv == 35) drawCU();
  else if (lv == 36) drawRV();
  else if (lv == 37) drawEN();
  else if (XM()) {
  } else if (lv >= 72) drawBK();
  else if (lv >= 51) drawB9();
  else if (lv >= 46) drawB8();
  else if (lv >= 41) drawB7();
  else if (lv >= 30) drawSP();
  else if (lv >= 25) drawMG();
  else if (lv >= 20) drawCL();
  if (SS()) {
    drawS();
    drawStr();
  }
  if (lv < 5) {
    rr(STR.x, STR.y, STR.w, STR.h, "#8d6e63");
    for (let i = 0; i < 6; i++) rr(STR.x, STR.y + 3 + i * 7, STR.w, 3, "#4e342e");
    txt(pl.fl ? "⬇" : "⬆", STR.x + 24, STR.y + 29, 22, "#fff");
    sign(pl.fl ? "⬇ TANGGA" : "⬆ TANGGA", 760, 316);
  }
  if (KL() && pl.fl == KF() && !pl.key)
    DRNC().forEach((n, i) => {
      const f = fn(n, KF());
      if (!kd[i]) {
        X.font = "13px sans-serif";
        X.textAlign = "center";
        X.fillText("🗄️", f.x + f.w / 2, f.y + f.h / 2 + 5);
      }
    });
  if (lv < 5 && pl.fl) {
    X.font = "20px sans-serif";
    X.textAlign = "center";
    X.fillText(pranks[3].set ? "💨" : "🧴", 215, 98);
    txt("Minyak Wangi Cikgu", 230, 120, 9, "#fff");
    X.font = "26px sans-serif";
    X.fillText("🎁", 555, 183);
  }
  if (hintT > 0) {
    const t = tgt(),
      r = 18 + 8 * Math.sin(fx * 10);
    X.fillStyle = "rgba(255,235,59,.25)";
    X.beginPath();
    X.arc(t.x, t.y, r + 10, 0, 7);
    X.fill();
    X.strokeStyle = "#ffeb3b";
    X.lineWidth = 3;
    X.beginPath();
    X.arc(t.x, t.y, r, 0, 7);
    X.stroke();
  }
  if (!(lv >= 72 && window.RHc && RHc.on()))
    rooms.forEach((r) => {
      const p = lv >= 10 || SS() ? [r[0] + r[2] / 2, r[1] + (r[3] < 100 ? r[3] / 2 + 10 : r[3] - 14)] : LB[r[5]];
      if (p && !(lv == 35 && String(LV[35].no).startsWith("Level Tambahan"))) sign(r[5], p[0], p[1]);
    });
}
function drawFP() {
  fp.forEach((f) => {
    if (f.fl != pl.fl) return;
    X.save();
    X.translate(f.x, f.y);
    X.rotate(f.a);
    X.globalAlpha = Math.max(0, f.t / 3) * 0.6;
    X.fillStyle = "#2b1d12";
    X.beginPath();
    X.ellipse(0, f.s * 4, 5, 2.6, 0, 0, 7);
    X.fill();
    X.restore();
  });
}
function drawGate() {
  rr(0, 686, 1000, 8, "#8d6e43");
  for (let x = 0; x < 1000; x += 26) rr(x, 676, 5, 20, "#a1887f");
  const g = GATE,
    p = esc ? 0.5 + 0.5 * Math.sin(fx * 8) : 0;
  rr(g.x, g.y, g.w, g.h, esc ? `rgba(255,235,59,${0.45 + 0.4 * p})` : "#6d4c41");
  rr(g.x + g.w / 2 - 2, g.y, 4, g.h, "#00000055");
  txt(SS() ? "PAGAR UTAMA SEKOLAH" : "PINTU PAGAR", g.x + g.w / 2, g.y - 6, 12, esc ? "#ffeb3b" : "#fff");
}
function arrow() {
  if (!(esc || pranks[LV[lv].p].set || hintT > 0) || !arr || pl.hid) return;
  const a = Math.atan2(arr.y - pl.y, arr.x - pl.x);
  X.strokeStyle = "rgba(255,235,59,.5)";
  X.lineWidth = 2;
  X.setLineDash([4, 6]);
  X.beginPath();
  X.arc(pl.x, pl.y, 34, 0, 7);
  X.stroke();
  X.setLineDash([]);
  for (let i = 0; i < 3; i++) {
    const r = 30 + ((fx * 60 + i * 14) % 42),
      al = 1 - (r - 30) / 42;
    X.save();
    X.translate(pl.x + Math.cos(a) * r, pl.y + Math.sin(a) * r);
    X.rotate(a);
    X.fillStyle = `rgba(255,235,59,${al})`;
    X.strokeStyle = `rgba(0,0,0,${al * 0.6})`;
    X.beginPath();
    X.moveTo(10, 0);
    X.lineTo(-6, -9);
    X.lineTo(-2, 0);
    X.lineTo(-6, 9);
    X.closePath();
    X.fill();
    X.stroke();
    X.restore();
  }
  {
    const t = tgt();
    txt(t.l + " " + Math.round(D(pl.x - t.x, pl.y - t.y) / 10) + "m", pl.x, pl.y + 38, 12, "#ffeb3b");
  }
}
/* ===== V4: LEVEL, BRIEFING, SLOT, HINT, HUD ===== */
const LV = [
  {
    n: "Kopi Berapi",
    p: 0,
    ic: "🌶️",
    fc: "😡",
    story:
      "Hari ni Cikgu Salmah rampas bola budak-budak dan asyik membebel dari pagi! Sekarang dia tengah tunggu kopi panas kat dapur. Jom tukar selera dia dengan Sos Cili Ekstra Pedas!",
    obj: "Ambil Sos Cili di Rak Dapur → letak dalam Cawan Kopi (Meja Makan) → sorok & tengok Cikgu kena → LARI ke Pintu Pagar!",
  },
  {
    n: "Kerusi Melekat",
    p: 1,
    ic: "🧴",
    fc: "😤",
    story:
      "Cikgu baru beli sofa mewah dan asyik menunjuk kat jiran-jiran. Jom bagi dia 'melekat' terus dengan sofa kesayangan dia tu!",
    obj: "Ambil Gam Gajah di Rak Stor → sapu pada Sofa Ruang Tamu → sorok & tengok Cikgu melekat → LARI ke Pintu Pagar!",
  },
  {
    n: "Lantai Terbang",
    p: 2,
    ic: "🧼",
    fc: "😠",
    story:
      "Lepas penat marah-marah, Cikgu nak pergi mandi tenangkan diri. Jom sediakan 'tarian balet' percuma untuk dia dalam bilik air!",
    obj: "Ambil Sabun Licin di Meja Solek (bilik tidur) → letak di lantai Bilik Air → sorok & tengok Cikgu menari → LARI ke Pintu Pagar!",
  },
  {
    n: "Wangian Syurga",
    p: 3,
    ic: "💨",
    fc: "😏",
    story:
      "Cikgu nak bersiap pergi majlis makan malam dan berlagak dengan minyak wangi mahal dia. Jom tukar jadi wangian 'istimewa'!",
    obj: "Naik tangga ke Tingkat 2 → ambil Bau Busuk di Rak Lorong → tukar minyak wangi di Meja Solek → sorok & LARI ke Pintu Pagar!",
  },
  {
    n: "Kejutan Berbisa",
    p: 4,
    ic: "🐝",
    fc: "🤬",
    story:
      "Cikgu sorokkan piala sukan sekolah dalam bilik berkunci sebab kedekut! Jom bagi dia hadiah kejutan berbisa dalam kotak hadiah tu!",
    obj: "Cari Kunci Emas 🔑 (laci/meja Tingkat 1) → ambil Sarang Tebuan di Balkoni → buka Bilik Piala → sorok dalam Kotak Hadiah → LARI ke Pintu Pagar!",
  },
];
LV.push(
  {
    n: "Kerusi Berduri",
    p: 5,
    ic: "📌",
    fc: "😤",
    story:
      'Cikgu Salmah sudah ke sekolah! Dia suka duduk atas kerusi guru yang empuk sambil membebel panjang. Hari ini kerusi itu akan beri dia "kejutan tajam" yang tak akan dia lupakan!',
    obj: "Ambil Kotak Paku Tekan di Bilik Guru (1F) → naik ke 2F → letak atas Kerusi Guru di Kelas 5 Bestari → Lari sebelum Cikgu Salmah tangkap awak!",
  },
  {
    n: "Karipap Berapi",
    p: 6,
    ic: "🥟",
    fc: "😋",
    story:
      'Waktu rehat! Cikgu Salmah ada pinggan kuih yang dia simpan khas di Kantin dan tiada siapa boleh sentuh. Jom tambah "pedas yang berapi" pada karipap kegemarannya!',
    obj: "Ambil Serbuk Cili Padi di Dapur Kantin (GF) → tabur pada Pinggan Kuih Cikgu Salmah di meja khas Kantin (GF) → Lari sebelum Cikgu Salmah tangkap awak!",
  },
  {
    n: "Papan Hitam Berbuih",
    p: 7,
    ic: "🫧",
    fc: "😠",
    story:
      "Cikgu Salmah mahu mengajar sambil mengamuk. Kalau pemadam papan hitam tiba-tiba jadi pembuat buih, kelas ini jadi paling meriah! Awas: Pengawas Sekolah mula meronda!",
    obj: "Ambil Serbuk Kimia Berbuih di Makmal Sains (2F) → sapu pada Pemadam Papan Hitam di Kelas 5 Bestari (2F) → Lari sebelum Cikgu Salmah tangkap awak!",
  },
  {
    n: "Suara Kartun",
    p: 8,
    ic: "🐿️",
    fc: "😏",
    story:
      "Setiap pagi Cikgu Salmah membuat pengumuman dengan suara tegas. Bagaimana kalau mikrofon itu bertukar jadi suara tupai yang nyaring? Seluruh sekolah akan gempar!",
    obj: "Ambil Cip Pengubah Suara di Stor Sukan (2F) → pasang pada Mikrofon Pengumuman di Bilik Guru (1F) → Lari sebelum Cikgu Salmah tangkap awak!",
  },
  {
    n: "Rotan Itik",
    p: 9,
    ic: "🦆",
    fc: "🤬",
    story:
      "Rotan keramat Cikgu Salmah ditakuti satu sekolah. Misi terakhir: tukar rotan itu dengan rotan itik mainan di dalam Bilik Disiplin yang berkunci! Awak akan jadi legenda sekolah!",
    obj: "Cari Kunci Bilik Disiplin 🔑 di Loker Koridor (1F) → ambil Rotan Mainan Itik di Stor Sukan (2F) → buka Bilik Disiplin (1F) → tukar Rotan Keramat → Lari sebelum Cikgu Salmah tangkap awak!",
  },
);
let ST = [],
  SH = { k: 0, b: 0, r: 0 },
  WAL = null;
try {
  const o = JSON.parse(localStorage.getItem("pcg10"));
  if (o && o.cdn) {
    cdn = o.cdn;
    ST = o.ST || [];
    WAL = o.WAL || null;
    SH = Object.assign(SH, o.SH || {});
    if (o.dif != null) dif = o.dif;
  } else cdn = JSON.parse(localStorage.getItem("pcg4")) || cdn;
} catch (e) {}
while (cdn.length < 35) cdn.push(0);
while (ST.length < 35) ST.push(0);
cdn.forEach((c, i) => {
  if (c && !ST[i]) ST[i] = 1;
});
function sv() {
  try {
    localStorage.setItem("pcg10", JSON.stringify({ v: 10, cdn, ST, SH, dif, WAL }));
  } catch (e) {}
}
function recW() {
  ST[lv] = 1;
  sv();
}
try {
  addEventListener("pagehide", sv);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      sv();
      K = {};
      if (st == "play") st = "pause";
    }
  });
} catch (e) {}

function startLevel(i) {
  selF = 0;
  lv = i;
  tab =
    i >= 62
      ? 13
      : i >= 61
        ? 12
        : i >= 56
          ? 11
          : i >= 51
            ? 10
            : i >= 46
              ? 9
              : i >= 41
                ? 8
                : i >= 38
                  ? 7
                  : i >= 30
                    ? 6
                    : i >= 25
                      ? 5
                      : i >= 20
                        ? 4
                        : i >= 15
                          ? 3
                          : i >= 10
                            ? 2
                            : i >= 5
                              ? 1
                              : 0;
  reset();
  st = "brief";
  ia();
}
function pickL(i) {
  if (LV[i] && OK(i)) startLevel(i);
  else tone(120, 0.2, "square", 0.1);
}
function beginM() {
  ia();
  st = "play";
  tone(520, 0.15, "triangle", 0.2, 880);
}
function endAct() {
  if (st == "win" && lv == 61 && ENG.on && ENG.ph == 0) {
    ENG.ph = 1;
    ENG.t1 = performance.now();
    return;
  }
  if (st == "win" && lv == 61 && ENG.on && ENG.ph == 1) {
    ENG.ph = 2;
    ENG.t2 = performance.now();
    ENG.f = 0;
    return;
  }
  if (st == "win" && lv == 61 && ENG.on && ENG.ph == 2 && performance.now() - ENG.t2 < 11000) return;
  if (st == "win" && !LAST()) startLevel(window.RHN ? RHN(lv) : lv + 1);
  else if (st == "win") {
    ENG.on = 0;
    mNext = 0;
    mStep = 0;
    st = "sel";
  } else startLevel(lv);
}
const hintMax = () => 3 + (shOn("r") ? 2 : 0) + (shOn("i") ? 2 : 0);
function hint() {
  if (st != "play") return;
  if (hintN >= hintMax()) {
    toast("💡 Hint dah habis untuk level ini! (maks " + hintMax() + ")");
    return;
  }
  hintN++;
  hintT = shOn("r") ? 10 : 5;
  arrT = 0;
  toast("💡 " + tgt().l + " — baki hint: " + (hintMax() - hintN));
}
function tgt() {
  const p = pranks[LV[lv].p],
    G = (x, y, l) => ({ x, y, l }),
    S = (f) => {
      const q = nst(pl.x, pl.y);
      return G(
        q.x,
        q.y,
        "🪜 " +
          (f > pl.fl ? "Naik" : "Turun") +
          " ke " +
          FNm()[f] +
          (SS() ? " (" + (q.x < 400 ? "Tangga Kecemasan" : "Tangga Utama") + ")" : ""),
      );
    },
    nd = (f, x, y, l) => (f == pl.fl ? G(x, y, l) : S(f));
  if (lv >= 10) {
    const s = LV[lv].s[Z.n];
    if (lv >= 15 && !XM() && (p.set || p.done || !s)) return G(T.x, T.y, "👀 Cikgu Salmah");
    if (esc || p.set || p.done || !s) return G(GATE.x + GATE.w / 2, GATE.y + GATE.h / 2, "🏁 " + LV[lv].gn);
    return G(s.at.x + s.at.w / 2, s.at.y + s.at.h / 2, s.l);
  }
  if (esc || p.set || p.done) return pl.fl ? S(0) : G(GATE.x + 50, GATE.y + 14, "🚪 Pintu Pagar");
  if (p.set) return nd(p.fl, p.wx, p.wy, "👀 Sorok & tunggu");
  if (KL() && !pl.key) {
    let i = kd.findIndex((v) => !v);
    if (i < 0) i = 0;
    const f = fn(DRNC()[i], KF());
    return nd(KF(), f.x + f.w / 2, f.y + f.h / 2, "🗄️ Cari " + KY());
  }
  if (!p.got) return nd(p.sf, p.ix, p.iy, "🎒 Ambil " + p.item);
  if (KL() && pl.key == 1) return SS() ? nd(1, 670, 316, "🔒 Pintu Bilik Disiplin") : nd(1, 630, 316, "🔒 Pintu Piala");
  return nd(p.fl, p.tr.x + p.tr.w / 2, p.tr.y + p.tr.h / 2, "📍 Pasang di sini");
}
function slots() {
  return pl.inv
    .map((t) =>
      t == "key"
        ? { ic: "🔑", n: SS() ? "Kunci Bilik Disiplin" : "Kunci Emas" }
        : typeof t == "string"
          ? { ic: t.split("|")[1], n: t.slice(1).split("|")[0] }
          : { ic: pranks[t].ic, n: pranks[t].item },
    )
    .concat(pl.gd.map((g) => ({ ic: g == "jam" ? "⏰" : "🐟", n: GN[g], g: 1 })));
}
function selSlot(i) {
  const a = slots();
  if (i >= a.length) return;
  const q = a[i];
  pl.sel = i;
  if (q.g) {
    const j = i - pl.inv.length;
    pl.gd = pl.gd.slice(j).concat(pl.gd.slice(0, j));
    pl.sel = pl.inv.length;
  }
  toast("Slot " + (i + 1) + ": " + q.n);
}
function slotsUI() {
  const a = slots();
  for (let i = 0; i < 5; i++) {
    const x = 368 + i * 54,
      y = H - 64,
      q = a[i],
      on = q && i == pl.sel;
    rr(x, y, 48, 46, "rgba(0,0,0,.65)");
    X.strokeStyle = on ? "#ffd54f" : q && q.g && i == pl.inv.length ? "#4dd0e1" : "rgba(255,255,255,.35)";
    X.lineWidth = on ? 3 : 2;
    X.strokeRect(x, y, 48, 46);
    txt("" + (i + 1), x + 8, y + 13, 10, "#ffffffaa");
    if (q) {
      X.font = "24px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#000";
      X.fillText(q.ic, x + 24, y + 35);
    }
  }
}
function mis() {
  if (cln) return;
  const p = pranks[LV[lv].p],
    S = [];
  if (lv >= 10) {
    LV[lv].s.forEach((s, i) => S.push([s.l, Z.n > i || p.set]));
    S.push(
      window.BKX && BKX[lv]
        ? [BKX[lv].wtxt, false]
        : lv == 76
          ? ["Tunggu Cikgu buka almari 👗", false]
          : lv == 75
            ? ["Tunggu Cikgu balik tengok TV 📺", false]
            : lv == 74
              ? ["Tunggu Cikgu makan cereal 🥣", false]
              : lv == 73
                ? ["Tunggu Cikgu buka surat khabar 👀", false]
                : lv == 36
                  ? ["Hantar mereka ke Bilik Disiplin! 👮‍♀️", false]
                  : lv >= 15 && !XM()
                    ? ["Saksikan Cikgu lari ketakutan & beredar! 😱", false]
                    : ["Lari sebelum cikgu tangkap awak! 🏃‍♂️💨", false],
    );
  } else {
    if (KL()) S.push([SS() ? "Cari Kunci Bilik Disiplin 🔑" : "Cari Kunci Emas 🔑", pl.key > 0]);
    S.push(
      ["Ambil " + p.item + " " + p.ic, p.got || p.set],
      [p.place, p.set],
      ["Lari sebelum cikgu tangkap awak! 🏃‍♂️💨", false],
    );
  }
  if (hm == 2) {
    rr(10, 10, 30, 28, "rgba(0,0,0,.5)");
    txt("👁️", 25, 31, 16);
    return;
  }
  X.save();
  if (hm == 1) X.globalAlpha = 0.28;
  rr(10, 10, 290, 44 + S.length * 19, "rgba(0,0,0,.7)");
  txt("📋 " + (lv >= 10 ? LV[lv].no : "L" + (lv + 1)) + ": " + LV[lv].n, 20, 32, 13, "#ffd54f", "left");
  S.forEach((q, i) =>
    txt((q[1] ? "✅ " : "⬜ ") + q[0], 20, 54 + i * 19, 12, q[1] ? "#8f8" : "#fff", "left", "normal"),
  );
  X.restore();
  rr(270, 12, 24, 22, "rgba(0,0,0,.6)");
  txt(hm ? "🙈" : "👁️", 282, 29, 14);
}
function wrap(t, x, y, mw, lh, sz, c) {
  X.font = "normal " + sz + "px system-ui,sans-serif";
  X.textAlign = "left";
  X.fillStyle = c;
  let l = "";
  for (const w of t.split(" ")) {
    if (X.measureText(l + w).width > mw) {
      X.fillText(l, x, y);
      y += lh;
      l = "";
    }
    l += w + " ";
  }
  X.fillText(l, x, y);
}
function selM() {
  if (tab == 7) return xmSel();
  X.setTransform(1, 0, 0, 1, 0, 0);
  bgFx();
  txt("PILIH LEVEL", W / 2, 100, 46, "#ffd54f");
  [
    "B1: RUMAH",
    "B2: SEKOLAH",
    "B2.25 & 2.5",
    "B3: PULANG",
    "B4: KLINIK",
    "B5: PASAR RAYA",
    "B6: HARI SUKAN",
    "B7: KEM KADET",
    "B8: MUZIUM & ZOO",
    "B9: PEPERIKSAAN",
    "B10: ANUGERAH",
    "BONUS 51",
    "➕ TAMBAHAN",
  ].forEach((b, i) => {
    const t = [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13][i],
      on = tab == t,
      lk =
        i == 12
          ? false
          : i == 11
            ? !OK(61)
            : i == 10
              ? !cdn[55]
              : i == 9
                ? !cdn[50]
                : i == 8
                  ? !cdn[45]
                  : i == 7
                    ? !cdn[34]
                    : i == 6
                      ? !cdn[29]
                      : i == 5
                        ? !cdn[24]
                        : i == 4
                          ? !cdn[19]
                          : i == 3
                            ? !cdn[14]
                            : i > 0 && !cdn[4],
      bw = Math.floor((W - 24) / 13),
      x = 12 + i * bw;
    rr(x, 130, bw - 3, 44, on ? "#ffd54f" : "rgba(255,255,255,.14)");
    if (lk) txt("🔒", x + 10, 147, 9);
    txt(b, x + (bw - 3) / 2, lk ? 166 : 159, 8, on ? "#222" : "#fff");
  });
  txt("🪙 " + stA(), W - 70, 100, 20, "#ffd54f");
  txt(
    tab == 14
      ? "Babak 12: ADVANCE (Level 66 - 70) • Cikgu 20% lebih laju & peka • Rantaian 3-4 langkah • Tiada NPC • Buka selepas Babak 11"
      : tab == 13
        ? "Babak 11: Epilog — Majlis Perpisahan Cikgu Salmah (Level 62 - 64) • Kejutan terakhir di Dewan Besar! • Buka selepas tamat Level Bonus 51"
        : tab == 12
          ? "LEVEL BONUS 51 • Sumpahan Rotan 1998 Terlerai • Tamatkan Babak 10 & Level Rahsia 1998 untuk buka"
          : tab == 11
            ? "Babak 10: Majlis Anugerah Cemerlang (Level 46 - 50) • Grand Finale di Dewan Besar Sekolah! • Buka selepas Babak 9"
            : tab == 10
              ? "Babak 9: Minggu Peperiksaan Akhir Tahun (Level 41 - 45) • Cikgu Salmah mengawas peperiksaan — prank dia di atas pentas! • Buka selepas Babak 8"
              : tab == 9
                ? "Babak 8: Lawatan Sambil Belajar ke Muzium & Zoo Negara • Cikgu Salmah mengepalai rombongan — prank dia di antara dinosaur & monyet! • Buka selepas Babak 7"
                : tab == 8
                  ? "Babak 7: Perkhemahan Unit Beruniform • Cikgu Salmah jadi Komandan Kem — prank dia di hutan! • Awas Monyet Hutan! • Buka selepas Babak 6"
                  : tab == 6
                    ? "Babak 6: Hari Sukan Tahunan Sekolah • Cikgu Salmah jadi pegawai acara — kenakan dia di padang! • Buka selepas Babak 5"
                    : tab == 5
                      ? "Babak 5: Pasar Raya Mega • Cikgu Salmah beli barang dapur selepas insiden penimbang — prank dia! • Buka selepas Babak 4"
                      : tab == 4
                        ? "Babak 4: Klinik & Spa Kesihatan • Cikgu Salmah rawat tekanan darah — prank dia! • Buka selepas Babak 3"
                        : tab == 3
                          ? "Babak 3: Perjalanan Pulang Yang Ngeri • Cikgu penakut — lepas kena prank dia LARI! • Buka selepas Level 2.5-C"
                          : tab == 2
                            ? "Babak 2.25 (Bilik Darjah) & 2.5 (Luar Sekolah) • Buka selepas Level 5 • Pak Guard meronda!"
                            : tab
                              ? "Level 6 - 10 • Tamatkan Level 5 untuk buka Babak 2 • Pengawas meronda di L8-10"
                              : "Level 1 - 5 • 1 Prank = 1 Level • Tamatkan level untuk buka level seterusnya",
    W / 2,
    200,
    15,
    "#ffcc80",
    "center",
    "normal",
  );
  for (let j = 0; j < (tab == 12 ? 1 : tab == 13 ? 3 : 5); j++) {
    const i = TB(j),
      v = LV[i],
      x = 47 + j * 184,
      y = 225,
      ok = OK(i);
    tpCard(x, y, ok, cdn[i]);
    txt(
      i >= 10 ? LV[i].no.replace("Babak ", "B. ").toUpperCase() : "LEVEL " + (i + 1),
      x + 85,
      y + 30,
      16,
      ok ? "#ffd54f" : "#777",
    );
    tpBadge(x + 85, y + 84, ok);
    if (ok) {
      X.font = "50px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#000";
      X.fillText(v.ic, x + 85, y + 102);
    } else tpLock(x + 85, y + 84);
    txt(v.n, x + 85, y + 145, i >= 10 ? 11 : i == 7 ? 14 : 17, ok ? "#fff" : "#777");
    if (cdn[i]) {
      X.fillStyle = "#2e7d32";
      tpRR(x + 30, y + 182, 110, 30, 15);
      X.fill();
      txt("✅ TAMAT", x + 85, y + 203, 15, "#fff");
    } else {
      X.fillStyle = ok ? "#43a047" : "#333";
      tpRR(x + 30, y + 182, 110, 30, 15);
      X.fill();
      txt(ok ? "MAIN" : "Terkunci", x + 85, y + 203, 15, ok ? "#fff" : "#777");
    }
  }
  rr(40, 40, 130, 40, "rgba(255,255,255,.15)");
  txt("◀ Menu", 105, 67, 18);
  X.save();
  X.strokeStyle = "#fff";
  X.lineWidth = 3;
  X.setLineDash([8, 5]);
  X.strokeRect(43 + selF * 184, 221, 178, 238);
  X.restore();
  txt(
    "⌨ ←→ pilih • Enter main • Q/E tukar babak • 1-5 terus • Z/X/C mutator • Esc kembali",
    W / 2,
    490,
    14,
    "#90a4ae",
    "center",
    "normal",
  );
}
function brief() {
  const v = LV[lv],
    x = 130,
    y = 90,
    w = 740,
    h = 500,
    k = 1 + 0.03 * Math.sin(performance.now() / 150);
  X.setTransform(1, 0, 0, 1, 0, 0);
  bgFx();
  rr(x + 8, y + 8, w, h, "rgba(0,0,0,.5)");
  rr(x, y, w, h, "#f5e9c8");
  X.strokeStyle = "#3b2a20";
  X.lineWidth = 6;
  X.strokeRect(x, y, w, h);
  rr(x, y, w, 50, "#c62828");
  txt(
    "📁 FAIL RAHSIA — " +
      (lv >= 10 ? LV[lv].no.toUpperCase() : "LEVEL " + (lv + 1) + " / 10 • BABAK " + (SS() ? 2 : 1)),
    x + w / 2,
    y + 34,
    24,
    "#fff",
  );
  rr(x + 30, y + 75, 180, 200, "#ffe082");
  X.lineWidth = 4;
  X.strokeRect(x + 30, y + 75, 180, 200);
  X.font = "110px sans-serif";
  X.textAlign = "center";
  X.fillStyle = "#000";
  X.fillText(v.fc, x + 120, y + 200);
  txt("CIKGU SALMAH", x + 120, y + 250, 16, "#3b2a20");
  txt("(sedang berlagak...)", x + 120, y + 268, 11, "#6d4c41", "center", "normal");
  txt(v.n.toUpperCase() + " " + v.ic, x + 240, y + 108, v.n.length > 16 ? 26 : 34, "#c62828", "left");
  wrap((ALT && v.storyA) || v.story, x + 240, y + 150, 460, 27, 19, "#3b2a20");
  rr(x + 30, y + 300, w - 60, 100, "rgba(198,40,40,.12)");
  txt("🎯 OBJEKTIF", x + 45, y + 328, 16, "#c62828", "left");
  wrap(v.obj, x + 45, y + 356, w - 90, 23, 16, "#222");
  X.save();
  X.translate(W / 2, y + h - 50);
  X.scale(k, k);
  rr(-150, -28, 300, 56, "#43a047");
  X.strokeStyle = "#1b5e20";
  X.lineWidth = 4;
  X.strokeRect(-150, -28, 300, 56);
  txt("MULA MISI! 😈", 0, 9, 26, "#fff");
  if (!TCH) {
    const m = X.getTransform();
    kbB("Enter", m.e + 146 * m.a, m.f - 24 * m.a, "r");
  }
  X.restore();
  txt("atau tekan Space / Enter  •  pemasa bermula selepas ini", W / 2, y + h - 8, 12, "#6d4c41", "center", "normal");
}
/* ===== V6: SEKOLAH 3 TINGKAT, TANGGA, NPC ===== */
const STRS = [
  { x: 815, y: 294, w: 48, h: 44, n: "Tangga Utama" },
  { x: 136, y: 294, w: 48, h: 44, n: "Tangga Kecemasan" },
];
const SPL = () =>
    lv >= 72
      ? [
          [417, 345],
          [553, 345],
        ]
      : SS()
        ? [
            [838, 316],
            [160, 316],
          ]
        : [[838, 316]],
  FNm = () =>
    lv >= 72
      ? ["Tingkat 1", "Tingkat 2"]
      : lv >= 10
        ? [LV[lv].fn]
        : SS()
          ? ["GF", "1F", "2F"]
          : ["Tingkat 1", "Tingkat 2"],
  KY = () => (SS() ? "Kunci Bilik Disiplin" : "Kunci Emas");
function nst(x, y) {
  let b = null,
    bd = 1e9;
  for (const s of SPL()) {
    const d = D(x - s[0], y - s[1]);
    if (d < bd) {
      bd = d;
      b = s;
    }
  }
  return { x: b[0], y: b[1], d: bd };
}
function tHop(f) {
  if (T.hp > 0) return;
  const s = nst(T.x, T.y);
  T.fl += Math.sign(f - T.fl);
  T.pth = [];
  T.x = s.x;
  T.y = s.y;
  T.hp = 0.6;
  if (T.st == "kejar") {
    T.rp = 0;
    T.last = { x: s.x, y: s.y };
  }
  tone(300, 0.2, "triangle", 0.12, 500);
}
function callT(x, y, f, hard) {
  if (T.st == "kejar" || T.st == "reaksi" || T.st == "lari" || esc) return;
  if (hard || T.fl != f) {
    T.st = "kejar";
    T.fw = 9;
    T.rp = 0;
    T.last = { x, y };
    T.lostT = 0;
    det++;
    shk = Math.max(shk, 8);
  } else {
    T.st = "curiga";
    T.look = 0;
    setF(f);
    T.pth = path(T.x, T.y, x, y);
  }
}
const crowd = () =>
  !pl.noise && !pl.hid && (pl.dg > 0 || NP.some((n) => n.t == "m" && n.f == pl.fl && D(n.x - pl.x, n.y - pl.y) < 60));
function mkNP() {
  const hc = ["#2b1d12", "#5d4037", "#212121", "#6d4c41"],
    M = (f, x, y, r, e) => ({
      t: "m",
      f,
      x,
      y,
      a: r ? 0 : -1.57,
      pth: [],
      wait: Math.random() * 2,
      ri: 0,
      r,
      e,
      o: Math.random() * 9,
      h: hc[(Math.random() * 4) | 0],
    }),
    G = (f, x, y, a, r, c, nm) => ({
      t: "g",
      f,
      x,
      y,
      a,
      pth: [],
      wait: 1,
      ri: 0,
      r,
      c,
      nm,
      o: Math.random() * 9,
      al: 0,
      cd: 0,
      w: !!r,
      h: "#9e9e9e",
    });
  return [
    M(2, 168, 237, 0, "📖"),
    M(2, 228, 237, 0, "✏️"),
    M(2, 358, 237, 0, "📖"),
    M(0, 205, 172, 0, "🍛"),
    M(0, 455, 184, 0, "🥤"),
    M(0, 250, 320, [
      [250, 320],
      [450, 320],
      [450, 440],
      [250, 440],
    ]),
    M(1, 200, 316, [
      [200, 316],
      [480, 316],
      [700, 316],
    ]),
    M(2, 300, 316, [
      [300, 316],
      [620, 316],
    ]),
    G(1, 295, 150, lv == 8 ? -2.3 : 0, 0, "#2e7d32", "Cikgu Aminah"),
    G(1, 420, 150, lv == 8 ? -0.85 : 0, 0, "#e65100", "Cikgu Rahim"),
    G(
      2,
      200,
      316,
      0,
      [
        [200, 316],
        [420, 316],
        [640, 316],
      ],
      "#00838f",
      "Cikgu Hasnah",
    ),
  ];
}
function updNP(dt) {
  pl.ps -= dt;
  pl.dg = (pl.dg || 0) - dt;
  const P = pl;
  NP.forEach((n) => {
    setF(n.f);
    if (n.al > 0) {
      n.al -= dt;
      return;
    }
    n.cd -= dt;
    if (n.r) {
      if (!n.pth.length) {
        n.wait -= dt;
        if (n.wait <= 0) {
          n.ri = (n.ri + 1) % n.r.length;
          const q = n.r[n.ri];
          n.pth = path(n.x, n.y, q[0], q[1]);
          n.wait = 1 + Math.random() * 2.5;
        }
      }
      if (n.pth.length) {
        const q = n.pth[0],
          dx = q.x - n.x,
          dy = q.y - n.y,
          dd = D(dx, dy),
          sp = n.t == "g" ? 48 : 36;
        if (dd < 3) n.pth.shift();
        else {
          const m = Math.min(dd, sp * dt);
          n.x += (dx / dd) * m;
          n.y += (dy / dd) * m;
          n.a += ad(Math.atan2(dy, dx), n.a) * Math.min(1, dt * 7);
        }
      }
    }
    if (n.t != "g" || n.f != P.fl || P.hid || n.cd > 0) return;
    const d = D(P.x - n.x, P.y - n.y),
      up = n.w || (fx + n.o) % 7 < 2.6,
      seen =
        !(P.iv > 0) &&
        up &&
        d < gR(n) &&
        (Math.abs(ad(Math.atan2(P.y - n.y, P.x - n.x), n.a)) < 0.9 || d < 40) &&
        los(n.x, n.y, P.x, P.y);
    if ((P.ps > 0 && seen) || (P.noise > 0 && d < 115 && los(n.x, n.y, P.x, P.y))) {
      n.al = 2.2;
      n.cd = 9;
      n.pth = [];
      n.a = Math.atan2(P.y - n.y, P.x - n.x);
      shk = Math.max(shk, 8);
      whistle();
      toast("📢 " + n.nm + ": Eh! Buat apa tu?! — Cikgu Salmah dipanggil!");
      callT(P.x, P.y, P.fl, 1);
    }
  });
  setF(pl.fl);
}
function drawNP() {
  NP.forEach((n) => {
    if (n.f != pl.fl) return;
    const g = n.t != "m";
    X.save();
    X.translate(n.x + (lv == 11 && T.st == "reaksi" && T.ri == 11 && !g ? Math.sin(fx * 40 + n.o) * 1.5 : 0), n.y);
    X.fillStyle = "rgba(0,0,0,.28)";
    X.beginPath();
    X.ellipse(2, 4, 9, 7, 0, 0, 7);
    X.fill();
    X.rotate(n.a);
    tpNPBody(n, g);
    X.restore();
    {
      const em = lv == 11 && T.st == "reaksi" && T.ri == 11 && !g ? "🤣" : n.e;
      if (em) {
        X.font = "13px sans-serif";
        X.textAlign = "center";
        X.fillStyle = "#000";
        X.fillText(em, n.x + 13, n.y - 6);
      }
    }
    if (g) {
      txt(n.nm, n.x, n.y - 14, 9, "#ffe082");
      if (n.al > 0) txt("Eh! Buat apa tu?!", n.x, n.y - 28 - Math.abs(Math.sin(fx * 10)) * 4, 14, "#ff5252");
      else txt(n.w || (fx + n.o) % 7 < 2.6 ? "👀" : "📝", n.x, n.y - 26, 12);
    }
  });
  if (NP.length && crowd())
    txt(pl.dg > 0 ? "👥 Menyamar " + Math.ceil(pl.dg) + "s" : "👥 Menyamar", pl.x, pl.y + 26, 11, "#9ff");
}
function drawStr() {
  STRS.forEach((s, i) => {
    rr(s.x, s.y, s.w, s.h, "#8d6e63");
    for (let k = 0; k < 6; k++) rr(s.x, s.y + 3 + k * 7, s.w, 3, "#4e342e");
    if (pl.fl < 2) txt("⬆", s.x + 24, s.y + 19, 16, "#fff");
    if (pl.fl > 0) txt("⬇", s.x + 24, s.y + 38, 16, "#fff");
    sign(i ? "🚨 T. KECEMASAN" : "TANGGA UTAMA", s.x + 24, s.y + 58);
  });
}
function drawS() {
  const p = pranks,
    E = (t, x, y, z) => {
      X.font = (z || 20) + "px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#000";
      X.fillText(t, x, y);
    };
  if (pl.fl == 2) {
    rr(290, 86, 30, 4, "#e57373");
    txt("Pemadam", 305, 109, 8, "#fff");
    if (p[5].set) E("📌", 229, 148, 18);
    if (p[7].set) E("🫧", 305, 98, 18);
  }
  if (pl.fl == 0) {
    E("🥟", 485, 109);
    txt("Pinggan Kuih Cikgu", 485, 128, 9, "#fff");
    if (p[6].set) {
      X.fillStyle = "rgba(211,47,47,.75)";
      X.beginPath();
      X.ellipse(485, 106, 16, 7, 0, 0, 7);
      X.fill();
    }
    F.forEach((f) => {
      if (/^Kubikel/.test(f.n)) txt("WC", f.x + f.w / 2, f.y + f.h / 2 + 4, 10, "#455a64");
    });
  }
  if (pl.fl == 1) {
    E("🎙️", 527, 207, 18);
    txt("Mikrofon", 527, 224, 8, "#fff");
    if (p[8].set) rr(522, 198, 10, 6, "#43a047");
    if (p[9].set) E("🦆", 720, 113);
    else txt("Rotan Keramat", 720, 128, 8, "#fff");
  }
}
/* ===== INPUT ===== */
function start() {
  ia();
  if (tab == 7) tab = 0;
  st = "sel";
}
addEventListener("keydown", (e) => {
  ia();
  const k = e.key.toLowerCase();
  K[k] = 1;
  K.shift = e.shiftKey;
  if (k == " " || k == "tab" || k.startsWith("arrow")) e.preventDefault();
  if (st == "edit") {
    edKey(k, e);
    return;
  }
  if (st == "dat") {
    datKey(k, e);
    return;
  }
  if (k == "l") return fs();
  if (st == "set") {
    if (k == "escape" || k == "o") st = setRet;
    else if (k == "backspace") st = "menu";
    else if (k == "d") {
      datRet = "set";
      st = "dat";
    } else if (k == "arrowdown") setSel = (setSel + 1) % 8;
    else if (k == "arrowup") setSel = (setSel + 7) % 8;
    else if (k == "enter" || k == " " || k == "arrowleft" || k == "arrowright") setAct(setSel);
    return;
  }
  if (st == "shop") {
    if (k == "escape" || k == "backspace") st = "menu";
    return;
  }
  if (k == "escape" && (st == "play" || st == "pause") && lv != 35) {
    pause();
    return;
  }
  if (k == "escape" && st != "menu") {
    if (lv >= 35 && lv <= 40 && st != "sel") {
      st = lv == 35 ? "edit" : XM() ? "sel" : "menu";
      return;
    }
    st = st == "sel" ? "menu" : "sel";
    return;
  }
  if (st == "menu") {
    if (k == "x") {
      xmOpen();
      return;
    }
    if (k == "k") {
      datRet = "menu";
      st = "dat";
      return;
    }
    if (k == "v") {
      mdStart(36);
      return;
    }
    if (k == "n") {
      mdStart(37);
      return;
    }
    if (k == "u") {
      edOpen();
      return;
    }
    if (k == "b") {
      st = "shop";
      return;
    }
    if (k == "o") {
      setRet = "menu";
      st = "set";
      return;
    }
    if (k == "enter" || k == " ") {
      ia();
      MNI()[mnF].f();
      return;
    }
    if (k == "1" || k == "2" || k == "3") dif = k - 1;
    if (k == "arrowleft") mnNav(-1, 0);
    else if (k == "arrowright") mnNav(1, 0);
    else if (k == "arrowup") mnNav(0, -1);
    else if (k == "arrowdown") mnNav(0, 1);
    return;
  }
  if (st == "sel") {
    if (tab == 7) {
      xmSelKey(k);
      return;
    }
    if (k >= "1" && k <= "5") {
      if (k - 1 < (tab == 12 ? 1 : tab == 13 ? 3 : 5)) pickL(TB(k - 1));
      return;
    }
    if (k == "arrowleft") {
      if (selF > 0) selF--;
      else if (tab != 0) {
        selTab(-1);
        selF = tab == 12 ? 0 : tab == 13 ? 2 : 4;
      }
    } else if (k == "arrowright") {
      if (selF < (tab == 12 ? 0 : tab == 13 ? 2 : 4)) selF++;
      else if (tab != 13) {
        selTab(1);
        selF = 0;
      }
    } else if (k == "pageup" || k == "q" || k == "[") selTab(-1);
    else if (k == "pagedown" || k == "e" || k == "]") selTab(1);
    else if (k == "enter" || k == " ") pickL(TB(selF));
    return;
  }
  if (st == "brief") {
    if (k == "enter" || k == " ") beginM();
    return;
  }
  if (st == "lose" || st == "win") {
    if (k == "r") startLevel(lv);
    else if (k == "enter" || k == " ") endAct();
    return;
  }
  if (st == "pause" && (k == "enter" || k == " ")) {
    st = "play";
    return;
  }
  if ((k == "e" || k == " ") && !e.repeat) act();
  if (k >= "1" && k <= "5" && k.length == 1) selSlot(k - 1);
  if (k == "h") hint();
  if (k == "i" && !e.repeat) inv();
  if (k == "j" && !e.repeat) shadowOn();
  if (k == "m") hm = (hm + 1) % 3;
  if (k == "q" && !e.repeat) hide();
  if (k == "f" && !e.repeat) useG();
  if (k == "g" && !e.repeat) pl.gd.push(pl.gd.shift());
  if (k == "c" && !e.repeat) camNext();
  if (k == "tab" && !e.repeat) togC();
  if (k == "b" && !e.repeat) togM();
  if (k == "v") rm = (rm + 1) % 3;
  if (k == "p") pause();
  if (k == "r") startLevel(lv);
  if (k == "n") muted = !muted;
  if (k == "o") {
    setRet = "pause";
    st = "set";
  }
  if (k == "backspace") {
    if (st == "play" && lv != 35) pause();
    else st = lv == 35 && st != "menu" ? "edit" : "menu";
  }
});
addEventListener("keyup", (e) => {
  K[e.key.toLowerCase()] = 0;
  K.shift = e.shiftKey;
});
addEventListener("blur", () => {
  K = {};
  if (st == "play") st = "pause";
});
C.addEventListener("pointerdown", (e) => {
  ia();
  const r = C.getBoundingClientRect(),
    x = ((e.clientX - r.left) * W) / r.width,
    y = ((e.clientY - r.top) * H) / r.height;
  if (st == "edit") {
    edDown(x, y, e.button == 2);
    return;
  }
  if (st == "dat") {
    datDown(x, y);
    return;
  }
  if (st == "set") {
    setClick(x, y);
    return;
  }
  if (st == "pause" && pauseClick(x, y)) return;
  if ((st == "play" || st == "pause") && x > W - 130 && x < W - 10 && y > 300 && y < 330 && !TCH) return fs();
  if ((st == "play" || st == "pause") && y > 150 && y < 186) {
    if (x > W - 90 && x < W - 52) {
      togM();
      return;
    }
    if (st == "play" || st == "pause") {
      if (x > W - 132 && x < W - 94) {
        camNext();
        return;
      }
      if (x > W - 174 && x < W - 136) {
        togC();
        return;
      }
      if (x > W - 216 && x < W - 178) {
        setRet = "pause";
        st = "set";
        return;
      }
    }
  }
  if (st == "shop") {
    shopClick(x, y);
    return;
  }
  if (st == "sel") {
    if (tab == 7) {
      xmSelClick(x, y);
      return;
    }
    if (x > 40 && x < 170 && y > 40 && y < 80) {
      st = "menu";
      return;
    }
    if (y > 130 && y < 174) {
      const bw = Math.floor((W - 24) / 13),
        q = ((x - 12) / bw) | 0;
      if (x >= 12 && q < 13) tab = [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13][q];
      return;
    }
    for (let i = 0; i < (tab == 12 ? 1 : tab == 13 ? 3 : 5); i++)
      if (x > 47 + i * 184 && x < 217 + i * 184 && y > 225 && y < 455) pickL(TB(i));
    return;
  }
  if (st == "brief") {
    if (x > 350 && x < 650 && y > 510 && y < 566) beginM();
    return;
  }
  if (st == "play" || st == "pause") {
    if (x > W - 86 && x < W - 10 && y > 192 && y < 222) {
      hint();
      return;
    }
    if (x > W - 130 && x < W - 10 && y > 228 && y < 258) {
      inv();
      return;
    }
    if (x > W - 130 && x < W - 10 && y > 264 && y < 294) {
      shadowOn();
      return;
    }
    if (!cln && (hm == 2 ? x > 10 && x < 40 && y > 10 && y < 38 : x > 270 && x < 296 && y > 12 && y < 34)) {
      hm = (hm + 1) % 3;
      return;
    }
    if (!cln && (rm == 2 ? x > 934 && x < 990 && y > 10 && y < 30 : x > 803 && x < 859 && y > 11 && y < 25)) {
      rm = (rm + 1) % 3;
      return;
    }
    if (st == "play" && y > H - 64 && y < H - 18 && x >= 368 && x < 632) {
      selSlot(((x - 368) / 54) | 0);
      return;
    }
  }
  if (st == "menu" && x > 60 && x < 340 && y > 440 && y < 506) {
    goSehari();
    return;
  }
  if (st == "menu" && x > 660 && x < 960 && y > 440 && y < 506) {
    xmOpen();
    return;
  }
  if (st == "menu" && x > 20 && x < 170 && y > 20 && y < 54) {
    datRet = "menu";
    st = "dat";
    return;
  }
  if (st == "menu" && x > 60 && x < 340 && y > 516 && y < 560) {
    mdStart(36);
    return;
  }
  if (st == "menu" && x > 60 && x < 340 && y > 568 && y < 612) {
    mdStart(37);
    return;
  }
  if (st == "menu" && x > 660 && x < 960 && y > 516 && y < 560) {
    edOpen();
    return;
  }
  if (st == "menu") {
    for (let i = 0; i < 3; i++)
      if (x > 225 + i * 190 && x < 395 + i * 190 && y > 345 && y < 395) {
        dif = i;
        return;
      }
    if (x > 360 && x < 640 && y > 516 && y < 560) {
      setRet = "menu";
      st = "set";
      return;
    }
    if (x > 360 && x < 640 && y > 568 && y < 612) {
      st = "shop";
      return;
    }
    if (x > 360 && x < 640 && y > 440 && y < 510) start();
    return;
  }
  if (st == "lose" || st == "win") endAct();
  else if (st == "pause") st = "play";
});
const tc = $("tc"),
  js = $("js"),
  kn = $("kn");
let jid = null;
const _ptFine = () =>
  matchMedia("(pointer:fine)").matches && matchMedia("(hover:hover)").matches; /* laptop/PC (walau ada skrin sentuh) */
if (matchMedia("(pointer:coarse)").matches) tc.style.display = "block";
addEventListener(
  "touchstart",
  () => {
    if (_ptFine()) return;
    tc.style.display = "block";
    TCH = true;
  },
  { once: true },
); /* sentuhan pada laptop TIDAK lagi hidupkan kawalan telefon */
addEventListener(
  "keydown",
  (e) => {
    if (!e.isTrusted || !_ptFine()) return;
    if (
      tc.style.display == "block" &&
      /^(w|a|s|d|e|q|f|g|c|shift| |arrowup|arrowdown|arrowleft|arrowright)$/i.test(e.key)
    ) {
      tc.style.display = "none";
      TCH = false;
    }
  },
  true,
); /* guna papan kekunci = sorok kawalan telefon */
function jm(e) {
  const r = js.getBoundingClientRect(),
    mx = r.width / 2;
  let dx = e.clientX - r.left - mx,
    dy = e.clientY - r.top - mx;
  const m = D(dx, dy);
  if (m > mx) {
    dx *= mx / m;
    dy *= mx / m;
  }
  jx = dx / mx;
  jy = dy / mx;
  kn.style.transform = `translate(${dx}px,${dy}px)`;
}
js.onpointerdown = (e) => {
  jid = e.pointerId;
  js.setPointerCapture(e.pointerId);
  jm(e);
  ia();
};
js.onpointermove = (e) => {
  if (e.pointerId == jid) jm(e);
};
js.onpointerup = js.onpointercancel = () => {
  jid = null;
  jx = jy = 0;
  kn.style.transform = "";
};
document.querySelectorAll("#tc button").forEach((b) => {
  const k = b.dataset.k;
  b.onpointerdown = (e) => {
    e.preventDefault();
    ia();
    if (k == "FS") {
      fs();
      return;
    }
    if (st == "menu") {
      start();
      return;
    }
    if (st == "sel") return;
    if (st == "brief") {
      if (k == "E") beginM();
      return;
    }
    if (st == "lose" || st == "win") {
      endAct();
      return;
    }
    if (k == "TL") {
      tL = 1;
      return;
    }
    if (k == "TR") {
      tR = 1;
      return;
    }
    if (k == "E") act();
    if (k == "Q") hide();
    if (k == "P") pause();
    if (k == "F") useG();
    if (k == "C") pl.gd.push(pl.gd.shift());
    if (k == "S") tcRun = true;
  };
  b.onpointerup =
    b.onpointerleave =
    b.onpointercancel =
      () => {
        if (k == "S") tcRun = false;
        if (k == "TL") tL = 0;
        if (k == "TR") tR = 0;
      };
});
