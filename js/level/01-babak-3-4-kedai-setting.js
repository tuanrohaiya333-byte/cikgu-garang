/* ===== V9: BABAK 3 — PERJALANAN PULANG YANG NGERI ===== */
const MI = (l) =>
  l >= 72
    ? BKI
    : l == 70 || l == 71 || (l >= 38 && l <= 40)
      ? 12
      : l >= 56
        ? B10I
        : l >= 51
          ? B9I
          : l >= 46
            ? B8I
            : l >= 41
              ? 13
              : l < 12
                ? 0
                : l < 15
                  ? 1
                  : l < 20
                    ? l - 13
                    : l < 25
                      ? 7
                      : l < 30
                        ? 8
                        : l < 35
                          ? 9
                          : l == 35
                            ? 11
                            : 10;
const MZ = (x, y, e, r) => ({
  t: "m",
  f: 0,
  x,
  y,
  a: -1.57,
  pth: [],
  wait: Math.random() * 2,
  ri: 0,
  r: r || 0,
  e,
  o: Math.random() * 9,
  h: ["#2b1d12", "#5d4037", "#212121", "#6d4c41"][(Math.random() * 4) | 0],
});
const GZ = (x, y, r, c, nm) => ({
  t: "g",
  f: 0,
  x,
  y,
  a: 0,
  pth: [],
  wait: 1,
  ri: 0,
  r: r || 0,
  c,
  nm,
  o: Math.random() * 9,
  al: 0,
  cd: 0,
  w: !!r,
  h: "#9e9e9e",
});
/* Reaksi Cikgu dah nak habis? Balik ronda dan menangkan level. Pulangkan true kalau ya. */
function habisReaksi() {
  if (T.st != "reaksi" || !(T.rt <= 0.25)) return false;
  T.st = "patrol";
  winG();
  return true;
}
function winG() {
  if (st != "play") return;
  st = "win";
  cdn[lv] = 1;
  recW();
  [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.3, "triangle", 0.2), i * 140));
}
pranks.push(
  T0("Kain Putih & Pembesar Suara", "👻", { wx: 605, wy: 350, txt: "MAK TOLONGGG HANTUUU!! 👻😱", em: "😱" }),
  T0("Spanar & Tali Pancing", "🔧", { wx: 660, wy: 290, txt: "SEJUKNYAAA!! 💦🥶", em: "🥶" }),
  T0("Balang Garam Kasar", "🧂", { wx: 670, wy: 410, txt: "UWEKKK MASINNYA!! 🧂🤢", em: "🤢" }),
  T0("Belon Air Warna-Warni", "🎈", { wx: 500, wy: 70, txt: "MALUNYAAA AKU!! 🎈😳", em: "😳" }),
  T0("Tikus Mainan Berkuasa Bateri", "🐭", { wx: 520, wy: 295, txt: "TIDAKKKK TIKUSSS!! 🐭😱", em: "😱" }),
);
LV.push(
  {
    no: "Babak 3: Level 11",
    n: "Lorong Pintas Gelap",
    p: 15,
    ic: "👻",
    fc: "😰",
    story:
      "Kereta pink Cikgu Salmah mati, tayar berkunci! Dia terpaksa jalan kaki pulang dengan kasut tumit sambil membebel. Dia pilih lorong pintas gelap bersemak... jom jadi hantu pokok!",
    obj: "Ambil Kain Putih & Pembesar Suara di Tong Sampah → pasang pada Dahan Pokok → sorok (Q) dalam semak & tunggu Cikgu lalu → saksikan Cikgu lari!",
    gn: "LALUAN KELUAR CIKGU",
    fn: "Lorong",
    ln: "Lorong Pintas Gelap",
    px: 100,
    py: 620,
    pa: -Math.PI / 2,
    tx: 60,
    ty: 350,
    g: { x: 900, y: 300, w: 68, h: 100 },
    ex: [952, 350],
    wp: [
      [100, 350],
      [350, 350],
      [620, 350],
      [900, 350],
      [620, 350],
      [350, 350],
    ],
    pk: [
      [300, 350],
      [400, 470],
    ],
    np: () => [],
    s: [
      {
        l: "Ambil Kain Putih & Pembesar Suara",
        at: zf(2, "Tong Sampah"),
        ic: "🗑️",
        f: () => zp("Kain Putih & Pembesar Suara", "👻"),
      },
      {
        l: "Pasang pada Dahan Pokok",
        at: zf(2, "Dahan Pokok"),
        ic: "🌳",
        f: () => {
          zr();
          place(15);
          toast("Hantu dipasang! 👻 Sorok (Q) dalam semak & tunggu Cikgu lalu!");
        },
      },
    ],
  },
  {
    no: "Babak 3: Level 12",
    n: "Taman Permainan Pekan",
    p: 16,
    ic: "💦",
    fc: "😮‍💨",
    story:
      "Cikgu Salmah keluar lorong dengan jantung berdegup, lalu singgah di taman pekan nak rehat di bangku. Air pancut taman tu nampak macam dah lama teringin menyembur orang...",
    obj: "Ambil Spanar & Tali Pancing di Pondok Taman → ubah suai Paip Air Pancut menghala ke Bangku Rehat Cikgu → sorok & tunggu Cikgu duduk → saksikan dia lari!",
    gn: "LALUAN KELUAR CIKGU",
    fn: "Taman",
    ln: "Taman Permainan Pekan",
    px: 200,
    py: 620,
    pa: -Math.PI / 2,
    tx: 760,
    ty: 620,
    g: { x: 440, y: 610, w: 120, h: 58 },
    ex: [500, 640],
    wp: [
      [750, 620],
      [500, 600],
      [250, 380],
      [400, 330],
      [600, 330],
      [800, 330],
    ],
    pk: [
      [300, 600],
      [700, 450],
    ],
    np: () => [],
    s: [
      {
        l: "Ambil Spanar & Tali Pancing",
        at: zf(3, "Pondok Taman"),
        ic: "🔧",
        f: () => zp("Spanar & Tali Pancing", "🔧"),
      },
      {
        l: "Ubah suai Paip Air Pancut",
        at: zf(3, "Paip Air Pancut"),
        ic: "🚰",
        f: () => {
          zr();
          place(16);
          toast("Paip dihalakan ke bangku! 💦 Sorok (Q) & tunggu Cikgu duduk!");
        },
      },
    ],
  },
  {
    no: "Babak 3: Level 13",
    n: "Warung Tepi Jalan",
    p: 17,
    ic: "🧂",
    fc: "🥴",
    story:
      "Basah kuyup dan lapar, perut Cikgu Salmah berbunyi macam loceng sekolah. Dia singgah di warung tepi jalan nak makan ABC. Jom bagi dia rasa ABC versi laut masin!",
    obj: "Ambil Balang Garam Kasar di Meja Dapur → tuang dalam Mangkuk ABC Cikgu di Meja Makan → sorok & tunggu Cikgu makan → saksikan dia lari!",
    gn: "LALUAN KELUAR CIKGU",
    fn: "Warung",
    ln: "Warung Tepi Jalan",
    px: 300,
    py: 600,
    pa: -Math.PI / 2,
    tx: 900,
    ty: 580,
    g: { x: 32, y: 300, w: 60, h: 100 },
    ex: [40, 350],
    wp: [
      [880, 580],
      [500, 580],
      [150, 420],
      [500, 300],
      [820, 420],
      [650, 560],
    ],
    pk: [
      [300, 420],
      [800, 560],
    ],
    np: () => [
      GZ(
        300,
        200,
        [
          [120, 200],
          [350, 200],
        ],
        "#e65100",
        "Pakcik Warung",
      ),
      MZ(180, 362, "🍜"),
      MZ(360, 362, "🍹"),
      MZ(580, 362, "🍧"),
      MZ(760, 362, "🍜"),
      MZ(300, 470, "😋"),
      MZ(500, 470, "🍨"),
      MZ(300, 570, "🚶", [
        [100, 570],
        [900, 570],
      ]),
    ],
    s: [
      { l: "Ambil Balang Garam Kasar", at: zf(4, "Meja Dapur"), ic: "🧂", f: () => zp("Balang Garam Kasar", "🧂") },
      {
        l: "Tuang garam dalam Mangkuk ABC Cikgu",
        at: zf(4, "Mangkuk ABC Cikgu"),
        ic: "🍧",
        f: () => {
          zr();
          place(17);
          toast("Garam dituang! 🧂 Sorok (Q) & tunggu Cikgu makan!");
        },
      },
    ],
  },
  {
    no: "Babak 3: Level 14",
    n: "Pasar Malam Sibuk",
    p: 18,
    ic: "🎈",
    fc: "😵",
    story:
      "Masih mengutuk ABC masin, Cikgu terus ke pasar malam! Orang ramai penuh macam cendawan lepas hujan. Dia suka ikut laluan sempit belakang gerai buah — belon air sudah menanti!",
    obj: "Ambil Belon Air Warna-Warni di Gerai Mainan → letak di laluan sempit belakang (utara) Gerai Buah → sorok di hujung laluan & tunggu → saksikan Cikgu lari malu!",
    gn: "LALUAN KELUAR CIKGU",
    fn: "Pasar Malam",
    ln: "Pasar Malam Sibuk",
    px: 500,
    py: 600,
    pa: -Math.PI / 2,
    tx: 100,
    ty: 200,
    g: { x: 900, y: 380, w: 68, h: 60 },
    ex: [952, 410],
    wp: [
      [100, 200],
      [500, 200],
      [850, 200],
      [850, 400],
      [500, 400],
      [150, 400],
    ],
    pk: [
      [500, 570],
      [250, 570],
    ],
    np: () => [
      GZ(
        150,
        595,
        [
          [150, 595],
          [850, 595],
        ],
        "#ad1457",
        "Makcik Pasar",
      ),
      MZ(150, 210, "🛍️", [
        [150, 210],
        [880, 210],
      ]),
      MZ(700, 215, "🍢", [
        [700, 215],
        [120, 215],
      ]),
      MZ(200, 400, "😋", [
        [200, 400],
        [880, 400],
      ]),
      MZ(600, 400, "🧒", [
        [600, 400],
        [100, 410],
      ]),
      MZ(400, 420, "📱", [
        [400, 420],
        [800, 420],
      ]),
      MZ(700, 600, "🍿", [
        [900, 600],
        [150, 600],
      ]),
      MZ(300, 300, "🥤"),
      MZ(650, 345, "🎶"),
    ],
    s: [
      {
        l: "Ambil Belon Air Warna-Warni",
        at: zf(5, "Gerai Mainan"),
        ic: "🎈",
        f: () => zp("Belon Air Warna-Warni", "🎈"),
      },
      {
        l: "Letak belon di laluan sempit belakang Gerai Buah",
        w: "Pergi ke belakang (utara) Gerai Buah!",
        ng: "Letak di laluan sempit di BELAKANG Gerai Buah (atas)! 🎈",
        at: zf(5, "Gerai Buah"),
        ic: "🎈",
        ok: () => pl.y < 90,
        f: () => {
          zr();
          place(18);
          toast("Belon dipasang! 🎈 Sorok di hujung laluan & tunggu Cikgu!");
        },
      },
    ],
  },
  {
    no: "Babak 3: Level 15",
    n: "Depan Pagar Rumah Cikgu",
    p: 19,
    ic: "🐭",
    fc: "😩",
    story:
      "Akhirnya rumah Cikgu Salmah kelihatan! Dia dah penat, tapi satu lagi kejutan menanti di pintu pagar. Tikus mainan berbateri dari kotak buangan jiran siap bertugas!",
    obj: "Ambil Tikus Mainan Berbateri di Kotak Buangan Jiran → letak di hadapan Pintu Pagar Rumah Cikgu → sorok & tunggu → saksikan Cikgu panjat pagar!",
    gn: "PAGAR RUMAH CIKGU",
    fn: "Taman Perumahan",
    ln: "Depan Pagar Rumah Cikgu",
    px: 450,
    py: 620,
    pa: -Math.PI / 2,
    tx: 900,
    ty: 340,
    g: { x: 440, y: 195, w: 160, h: 50 },
    ex: [500, 215],
    fly: 1,
    wp: [
      [850, 340],
      [600, 340],
      [300, 340],
      [100, 340],
      [400, 300],
      [800, 380],
    ],
    pk: [
      [300, 620],
      [800, 520],
    ],
    np: () => [
      MZ(120, 300, "📱", [
        [120, 300],
        [300, 300],
      ]),
      GZ(880, 440, 0, "#6d4c41", "Pakcik Jiran"),
    ],
    s: [
      {
        l: "Ambil Tikus Mainan Berbateri",
        at: zf(6, "Kotak Buangan Jiran"),
        ic: "🐭",
        f: () => zp("Tikus Mainan Berbateri", "🐭"),
      },
      {
        l: "Letak tikus di hadapan Pintu Pagar",
        at: zf(6, "Pintu Pagar Rumah Cikgu"),
        ic: "🚪",
        f: () => {
          zr();
          place(19);
          toast("Tikus dilepaskan! 🐭 Sorok (Q) & tunggu Cikgu sampai!");
        },
      },
    ],
  },
);

/* ===== V10: AUTO-SAVE, KEDAI COINS, BABAK 4 KLINIK & SPA ===== */
const SHI = [
  { k: "k", n: "Kasut Ninja", ic: "👟", c: 250, d: "Berlari (Shift) menghasilkan 50% kurang bunyi bising." },
  { k: "b", n: "Beg Ekstra Gadjet", ic: "🎒", c: 400, d: "Mulakan setiap level dengan 1 Jam Loceng tambahan percuma." },
  { k: "r", n: "Radar Super", ic: "📡", c: 500, d: "Jarak pengesanan Hint (H) tahan 2 kali ganda lebih lama." },
  { k: "f", n: "Kasut Roket", ic: "🚀", c: 350, d: "Bergerak 12% lebih laju (jalan & lari)." },
  {
    k: "d",
    n: "Pelincir Senyap",
    ic: "🛢️",
    c: 300,
    d: "Bunyi lari berkurang lagi 30%. Boleh digabung dengan Kasut Ninja.",
  },
  { k: "v", n: "Jubah Halimunan Mini", ic: "🧥", c: 450, d: "Mulakan setiap level dengan halimunan 4 saat." },
  {
    k: "i",
    n: "Buku Hint Tambahan",
    ic: "📘",
    c: 300,
    d: "Dapat 2 hint tambahan setiap level (digabung dengan Radar Super: maks 7).",
  },
  {
    k: "n",
    n: "Bekas Ikan Bilis",
    ic: "🐟",
    c: 200,
    d: "Mulakan level dengan 1 Ikan Bilis untuk umpan kucing (bila ada kucing).",
  },
  { k: "t", n: "Jejak Coins", ic: "✨", c: 150, d: "Coins berkilau mengekori langkah awak. Hiasan sahaja." },
  { k: "c", n: "Topi Kartun", ic: "🎩", c: 150, d: "Topi tinggi yang bergaya di atas kepala awak. Hiasan sahaja." },
  { k: "a", n: "Aura Bercahaya", ic: "🔆", c: 200, d: "Lingkaran cahaya lembut di sekeliling awak. Hiasan sahaja." },
  { k: "s", n: "Bunyi Syiling", ic: "🪙", c: 100, d: 'Bunyi "ting" ceria bila awak ambil barang atau gadget.' },
  {
    k: "j",
    n: "Jam Loceng Berkembar",
    ic: "⏰",
    c: 300,
    d: "Mula setiap level dengan 1 Jam Loceng percuma. Boleh gabung dengan Beg Ekstra.",
  },
  { k: "m", n: "Cermin Mata Kabur", ic: "👓", c: 500, d: "Jarak penglihatan Cikgu jadi 15% lebih pendek." },
  { k: "p", n: "Jam Pasir Ajaib", ic: "⏳", c: 450, d: "Cikgu 10% lebih perlahan bila mengejar awak." },
  {
    k: "y",
    n: "Nyawa Kedua",
    ic: "💖",
    c: 600,
    d: "Sekali setiap level, terlepas bila ditangkap. Cikgu terkaku 3 saat.",
  },
  { k: "u", n: "Tabung Ayam", ic: "🐔", c: 500, d: "Dapat +10 coins tambahan setiap kali menang." },
  { k: "h", n: "Mahkota Diraja", ic: "👑", c: 250, d: "Mahkota berkilat atas kepala. Hiasan sahaja." },
];
function shOn(k) {
  return !!SH[k] && !(SH.off && SH.off[k]);
}
/* Dompet coins: e = jumlah diperoleh, s = jumlah dibelanjakan. Data lama ditukar sekali: 50 coins bagi setiap level yang pernah ditamatkan. */
function dompet() {
  if (!WAL) {
    const J = (k, d) => {
      try {
        return JSON.parse(localStorage.getItem(k)) || d;
      } catch (e) {
        return d;
      }
    };
    const n =
      cdn.filter((x) => x).length +
      (J("pcgXM", {}).d || []).filter((x) => x).length +
      (J("pcg_konsert", []) || []).filter((x) => x > 0).length;
    WAL = { e: n * 50 + (J("pcgDaily", {}).b | 0) * 10, s: 0 };
  }
  return WAL;
}
function bayar(n) {
  dompet().e += n;
  sv();
}
window.bayar = bayar;
const stT = () => dompet().e,
  stS = () => dompet().s,
  stA = () => stT() - stS();
let shMsg = { t: 0, s: "" };
function buyS(i) {
  const it = SHI[i];
  if (!it) return;
  shF = i;
  if (SH[it.k]) {
    SH.off = SH.off || {};
    SH.off[it.k] = SH.off[it.k] ? 0 : 1;
    sv();
    ia();
    tone(SH.off[it.k] ? 330 : 660, 0.09, "triangle", 0.15);
    shMsg = {
      t: 2.5,
      s: it.n + " " + it.ic + ": " + (SH.off[it.k] ? "MATI ⚪ (kesan dimatikan)" : "AKTIF 🟢 (kesan dihidupkan)"),
    };
    return;
  }
  if (stA() < it.c) {
    tone(120, 0.2, "square", 0.1);
    shMsg = { t: 2.5, s: "Coins tak cukup! Perlu " + it.c + " 🪙 (ada " + stA() + ")" };
    return;
  }
  dompet().s += it.c;
  SH[it.k] = 1;
  if (SH.off) SH.off[it.k] = 0;
  sv();
  ia();
  [523, 659, 784].forEach((f, k) => setTimeout(() => tone(f, 0.15, "triangle", 0.2), k * 90));
  shMsg = { t: 2.5, s: "Dibeli: " + it.n + " " + it.ic + " — kuasa kekal & disimpan!" };
}
function shopClick(x, y) {
  ia();
  if (x > 40 && x < 170 && y > 40 && y < 80) {
    st = "menu";
    return;
  }
  const pg = (shF / 6) | 0,
    n = Math.ceil(SHI.length / 6);
  if (y > 568 && y < 600) {
    if (x > 60 && x < 200) {
      shF = ((pg + n - 1) % n) * 6 + (shF % 6);
      tone(660, 0.04, "square", 0.06);
      return;
    }
    if (x > 800 && x < 940) {
      shF = ((pg + 1) % n) * 6 + (shF % 6);
      tone(660, 0.04, "square", 0.06);
      return;
    }
  }
  for (let j = 0; j < 6; j++) {
    const x0 = 60 + (j % 3) * 300,
      y0 = 202 + ((j / 3) | 0) * 170;
    if (x > x0 && x < x0 + 280 && y > y0 && y < y0 + 160) {
      buyS(pg * 6 + j);
      return;
    }
  }
}
function shopBtn() {
  rr(360, 568, 280, 44, "#f9a825");
  X.strokeStyle = "#fff8";
  X.lineWidth = 2;
  X.strokeRect(360, 568, 280, 44);
  txt("🛒 Kedai Coins  🪙" + stA(), W / 2, 597, 20, "#222");
}
function shopM() {
  X.setTransform(1, 0, 0, 1, 0, 0);
  bgFx();
  txt("🛒 KEDAI COINS", W / 2, 92, 44, "#ffd54f");
  rr(370, 112, 260, 40, "rgba(255,213,79,.2)");
  txt("🪙 " + stA() + " coins tersedia", W / 2, 140, 20, "#fff");
  txt(
    "Terkumpul " + stT() + " 🪙 • Dibelanjakan " + stS() + " 🪙 • Kuasa kekal, disimpan automatik",
    W / 2,
    178,
    14,
    "#ffcc80",
    "center",
    "normal",
  );
  const pg = (shF / 6) | 0,
    np = Math.ceil(SHI.length / 6);
  for (let j = 0; j < 6; j++) {
    const i = pg * 6 + j,
      it = SHI[i];
    if (!it) continue;
    const x = 60 + (j % 3) * 300,
      y = 202 + ((j / 3) | 0) * 170,
      own = SH[it.k],
      on = shOn(it.k),
      can = stA() >= it.c;
    rr(x, y, 280, 160, own ? (on ? "#1b5e3a" : "#3b3b3b") : "#2e3a59");
    X.strokeStyle = own ? (on ? "#69f0ae" : "#9e9e9e") : can ? "#ffd54f" : "#555";
    X.lineWidth = 3;
    X.strokeRect(x, y, 280, 160);
    X.font = "44px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    X.fillText(it.ic, x + 44, y + 62);
    txt(it.n, x + 175, y + 34, 15);
    wrap(it.d, x + 82, y + 54, 190, 17, 12, "#cfd8dc");
    rr(x + 20, y + 120, 240, 30, own ? (on ? "#388e3c" : "#616161") : can ? "#fbc02d" : "#555");
    txt(
      (own ? (on ? "🟢 AKTIF" : "⚪ MATI") : "BELI • " + it.c + " 🪙") + " [" + (j + 1) + "]",
      x + 140,
      y + 141,
      14,
      own || !can ? "#fff" : "#222",
    );
  }
  const fj = shF % 6;
  X.strokeStyle = "#ffeb3b";
  X.lineWidth = 4;
  X.strokeRect(57 + (fj % 3) * 300, 199 + ((fj / 3) | 0) * 170, 286, 166);
  if (shMsg.t > 0) {
    shMsg.t -= FDT;
    txt(shMsg.s, W / 2, 558, 17, "#ffeb3b");
  }
  rr(60, 568, 140, 32, "rgba(255,255,255,.15)");
  txt("◀ Halaman", 130, 590, 14);
  rr(800, 568, 140, 32, "rgba(255,255,255,.15)");
  txt("Halaman ▶", 870, 590, 14);
  txt("Halaman " + (pg + 1) + "/" + np, W / 2, 590, 15, "#fff");
  rr(40, 40, 130, 40, "rgba(255,255,255,.15)");
  txt("◀ Menu", 105, 67, 18);
  txt(
    "← → ↑ ↓ pilih • Enter / 1-6: beli atau HIDUP/MATI kesan • Q/E tukar halaman • Esc kembali",
    W / 2,
    628,
    13,
    "#90a4ae",
    "center",
    "normal",
  );
  fsb();
}

const rfc = (i) => {
  if (i == 20) {
    for (let k = 0; k < 6; k++)
      setTimeout(() => tone(1500 - k * 150 + (k % 2) * 200, 0.1, "triangle", 0.18, 800), k * 70);
    nz(0.6, 0.2, 3000);
  } else if (i == 21) {
    tone(70, 1.6, "sawtooth", 0.25, 140);
    for (let k = 0; k < 10; k++) setTimeout(() => tone(220 + (k % 2) * 60, 0.08, "square", 0.13, 200), k * 110);
  } else if (i == 22) {
    nz(1.4, 0.3, 2200);
    tone(150, 1, "sawtooth", 0.15, 500);
    setTimeout(() => tone(900, 0.4, "square", 0.15, 300), 500);
  } else if (i == 23) {
    nz(0.5, 0.4, 900);
    tone(250, 0.7, "sawtooth", 0.25, 60);
    setTimeout(() => tone(180, 0.5, "square", 0.2, 50), 300);
  } else if (i == 24) {
    [500, 420, 350, 260].forEach((f, k) => setTimeout(() => tone(f, 0.28, "sawtooth", 0.18, f * 0.9), k * 280));
    setTimeout(() => {
      tone(60, 0.6, "sine", 0.4, 35);
      nz(0.5, 0.3, 500);
    }, 1200);
  }
};

FLN.push({
  walls: [
    [20, 40, 960, 12],
    [20, 40, 12, 640],
    [968, 40, 12, 640],
    [20, 668, 420, 12],
    [560, 668, 408, 12],
    [240, 52, 12, 178],
    [400, 52, 12, 178],
    [640, 52, 12, 178],
    [800, 52, 12, 178],
    [32, 230, 88, 12],
    [190, 230, 100, 12],
    [360, 230, 130, 12],
    [560, 230, 140, 12],
    [770, 230, 80, 12],
    [920, 230, 48, 12],
    [720, 380, 248, 12],
    [720, 392, 12, 188],
  ].map(R),
  doors: [],
  rooms: [
    [32, 52, 208, 178, "#e8f5e9", "PANTRI & DAPUR"],
    [252, 52, 148, 178, "#eceff1", "STOR KLINIK"],
    [412, 52, 228, 178, "#e3f2fd", "BILIK PEMERIKSAAN DOKTOR"],
    [652, 52, 148, 178, "#fff3e0", "BILIK SAUNA & TERAPI"],
    [812, 52, 156, 178, "#f3e5f5", "BILIK FISIOTERAPI"],
    [32, 242, 936, 426, "#f5f7f8", "LOBI KLINIK"],
    [32, 242, 468, 426, "#e0f2f1", "RUANG MENUNGGU"],
    [512, 242, 456, 138, "#e8eaf6", "KAUNTER PENDAFTARAN"],
    [732, 392, 236, 276, "#e0f7fa", "FARMASI"],
  ],
  F: mk([
    [40, 60, 50, 70, "#dfe6ea", "Peti Sejuk Pantri"],
    [100, 60, 130, 28, "#a0642d", "Kaunter Pantri"],
    [50, 160, 60, 30, "#a0642d", "Meja Pantri", 1],
    [190, 100, 40, 70, "#6d4c41", "Rak Dapur"],
    [260, 60, 130, 24, "#6d4c41", "Rak Stor Klinik"],
    [262, 140, 36, 40, "#c8a165", "Kotak Alat", 1],
    [430, 80, 110, 44, "#b3e5fc", "Katil Pemeriksaan", 1],
    [550, 66, 70, 30, "#8d5a2b", "Meja Doktor"],
    [560, 104, 22, 14, "#ff7043", "Stetoskop Doktor"],
    [660, 100, 34, 100, "#a0642d", "Bangku Sauna", 1],
    [760, 100, 34, 100, "#a0642d", "Bangku Sauna", 1],
    [705, 62, 50, 34, "#757575", "Batu Pemanas Sauna"],
    [822, 60, 140, 24, "#546e7a", "Rak Pemberat"],
    [900, 120, 60, 50, "#b3e5fc", "Katil Fisioterapi", 1],
    [60, 300, 120, 26, "#1976d2", "Bangku Menunggu", 1],
    [60, 380, 120, 26, "#1976d2", "Bangku Menunggu", 1],
    [60, 460, 120, 26, "#1976d2", "Bangku Menunggu", 1],
    [320, 380, 60, 60, "#8e24aa", "Kerusi Urut Elektrik"],
    [388, 400, 22, 18, "#455a64", "Kotak Kawalan Kerusi Urut"],
    [420, 400, 32, 32, "#2e7d32", "Pasu Besar", 1],
    [440, 300, 28, 28, "#2e7d32", "Pasu", 1],
    [520, 290, 200, 32, "#5d4037", "Kaunter Pendaftaran"],
    [740, 330, 100, 24, "#80cbc4", "Rak Spa"],
    [740, 410, 200, 30, "#a0642d", "Kaunter Farmasi"],
    [850, 432, 20, 20, "#e53935", "Botol Sirap Ubat"],
    [760, 500, 36, 44, "#cfd8dc", "Troli Ubat", 1],
    [740, 640, 220, 22, "#6d4c41", "Rak Ubat"],
    [590, 480, 80, 34, "#b0bec5", "Penimbang Berat Digital"],
    [682, 540, 34, 34, "#2e7d32", "Pasu Besar", 1],
  ]),
});
{
  const f = FLN[7];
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
  T0("Ketulan Ais Beku", "🧊", { wx: 540, wy: 150, txt: "SEJUK MACAM KUTUB UTARA!! 🧊😱", em: "🥶", re: "🧊" }),
  T0("Pemutar Skru", "🪛", { wx: 350, wy: 350, txt: "TOLONGGG HENTIKAN KERUSI NI!! 💺⚡", em: "🤪", re: "💺" }),
  T0("Arang Panas & Minyak Angin Pedas", "🔥", {
    wx: 730,
    wy: 150,
    txt: "PANASSS MATA AKU!! 🔥🥵",
    em: "🥵",
    re: "♨️",
  }),
  T0("Ekstrak Bawang Putih", "🧄", { wx: 855, wy: 475, txt: "UWEKKK RASA BAWANG MENTAH!! 🧄🤢", em: "🤢", re: "🧄" }),
  T0("Pemberat Besi", "🏋️", { wx: 630, wy: 548, txt: "MUSTAHILLL!! ⚖️🤯", em: "🤯", re: "⚖️" }),
);
const CLX = {
  gn: "PINTU UTAMA KLINIK",
  fn: "Klinik",
  ln: "Klinik & Spa Kesihatan",
  px: 500,
  py: 640,
  pa: -Math.PI / 2,
  tx: 260,
  ty: 330,
  g: { x: 440, y: 610, w: 120, h: 58 },
  ex: [500, 655],
  wp: [
    [260, 330],
    [140, 200],
    [260, 330],
    [330, 190],
    [420, 330],
    [520, 200],
    [420, 330],
    [640, 560],
    [780, 290],
    [850, 520],
    [640, 330],
    [730, 150],
  ],
  pk: [
    [300, 470],
    [480, 330],
  ],
  np: () => [
    GZ(
      620,
      270,
      [
        [560, 270],
        [700, 270],
      ],
      "#ec407a",
      "Jururawat Aini",
    ),
    MZ(110, 344, "🤒"),
    MZ(110, 424, "🤕"),
    MZ(110, 504, "😷"),
    MZ(260, 540, "🥴"),
    MZ(780, 300, "📱", [
      [780, 300],
      [900, 300],
    ]),
  ],
};
const zc = (n) => zf(7, n);
LV.push(
  {
    ...CLX,
    no: "Babak 4: Level 16",
    n: "Stetoskop Ais",
    p: 20,
    ic: "🩺",
    fc: "😰",
    story:
      'Lepas lari ketakutan dalam Babak 3, tekanan darah Cikgu Salmah naik mendadak! Dia terus ke Klinik & Spa Kesihatan untuk rawatan. Doktor akan periksa dadanya... dengan stetoskop yang sangat "menyegarkan"!',
    obj: "Ambil Ketulan Ais Beku di Peti Sejuk Pantri → letak pada Stetoskop Doktor di Bilik Pemeriksaan → sorok (Q) & tunggu Cikgu diperiksa → saksikan dia lari!",
    s: [
      {
        l: "Ambil Ketulan Ais Beku",
        at: zc("Peti Sejuk Pantri"),
        ic: "🧊",
        r: 34,
        f: () => zp("Ketulan Ais Beku", "🧊"),
      },
      {
        l: "Letak ais pada Stetoskop Doktor",
        at: zc("Stetoskop Doktor"),
        ic: "🩺",
        r: 34,
        f: () => {
          zr();
          place(20);
          toast("Stetoskop dah sejuk beku! 🩺 Sorok (Q) & tunggu Cikgu diperiksa!");
        },
      },
    ],
  },
  {
    ...CLX,
    tx: 140,
    ty: 205,
    no: "Babak 4: Level 17",
    n: "Kerusi Urut Turbo",
    p: 21,
    ic: "💺",
    fc: "😌",
    story:
      "Tekanan darah masih tinggi, jadi jururawat suruh Cikgu Salmah berehat di Ruang Menunggu. Kerusi urut elektrik itu nampak tenang... sampailah seseorang memutar skru kawalannya ke kelajuan maksimum!",
    obj: "Ambil Pemutar Skru di Stor Klinik → ubah suai Kotak Kawalan Kerusi Urut Elektrik di Ruang Menunggu → sorok & tunggu Cikgu duduk → saksikan dia lari!",
    s: [
      { l: "Ambil Pemutar Skru", at: zc("Rak Stor Klinik"), ic: "🪛", r: 34, f: () => zp("Pemutar Skru", "🪛") },
      {
        l: "Ubah suai Kotak Kawalan Kerusi Urut",
        at: zc("Kotak Kawalan Kerusi Urut"),
        ic: "🎛️",
        r: 34,
        f: () => {
          zr();
          place(21);
          toast("Kelajuan MAKSIMUM! 💺⚡ Sorok (Q) & tunggu Cikgu duduk!");
        },
      },
    ],
  },
  {
    ...CLX,
    no: "Babak 4: Level 18",
    n: "Sauna Gunung Berapi",
    p: 22,
    ic: "🔥",
    fc: "😎",
    story:
      'Doktor cadangkan terapi sauna untuk menenangkan Cikgu Salmah. Sayangnya, batu pemanas itu akan terima "tambahan istimewa" — arang panas dan minyak angin pedas. Selamat datang ke Gunung Berapi!',
    obj: "Ambil Arang Panas & Minyak Angin Pedas di Rak Spa → letak atas Batu Pemanas dalam Bilik Sauna → sorok & tunggu Cikgu masuk → saksikan dia melompat keluar!",
    s: [
      {
        l: "Ambil Arang Panas & Minyak Angin Pedas",
        at: zc("Rak Spa"),
        ic: "🔥",
        r: 34,
        f: () => zp("Arang Panas & Minyak Angin Pedas", "🔥"),
      },
      {
        l: "Letak di atas Batu Pemanas Sauna",
        at: zc("Batu Pemanas Sauna"),
        ic: "♨️",
        r: 34,
        f: () => {
          zr();
          place(22);
          toast("Batu pemanas jadi gunung berapi! 🔥 Sorok (Q) & tunggu Cikgu masuk!");
        },
      },
    ],
  },
  {
    ...CLX,
    no: "Babak 4: Level 19",
    n: "Ubat Batuk Bawang",
    p: 23,
    ic: "🧄",
    fc: "🤧",
    story:
      "Cikgu Salmah terbatuk-batuk lepas sauna lalu ke Farmasi untuk sirap ubat batuk. Kalau label botol itu ditukar dengan ekstrak bawang putih mentah... itu bukan rasa strawberi!",
    obj: "Ambil Ekstrak Bawang Putih di Rak Dapur (pantri) → tukar label Botol Sirap Ubat di Kaunter Farmasi → sorok & tunggu Cikgu minum → saksikan dia tersembur!",
    s: [
      {
        l: "Ambil Ekstrak Bawang Putih",
        at: zc("Rak Dapur"),
        ic: "🧄",
        r: 34,
        f: () => zp("Ekstrak Bawang Putih", "🧄"),
      },
      {
        l: "Tukar label Botol Sirap Ubat",
        at: zc("Botol Sirap Ubat"),
        ic: "🧴",
        r: 34,
        f: () => {
          zr();
          place(23);
          toast("Label ditukar! 🧄 Sorok (Q) & tunggu Cikgu minum sesudu!");
        },
      },
    ],
  },
  {
    ...CLX,
    no: "Babak 4: Level 20",
    n: "Penimbang Berat Rosak",
    p: 24,
    ic: "⚖️",
    fc: "😤",
    story:
      "Penutup Babak 4! Sebelum pulang, Cikgu Salmah mahu menimbang berat badan dengan bangga. Sebuah pemberat besi di bawah pelapik penimbang digital akan beri dia nombor yang langsung tak masuk akal!",
    obj: "Ambil Pemberat Besi di Rak Pemberat (Bilik Fisioterapi) → sorok bawah pelapik Penimbang Berat Digital → sorok & tunggu Cikgu menimbang → saksikan dia pengsan & lari!",
    s: [
      { l: "Ambil Pemberat Besi", at: zc("Rak Pemberat"), ic: "🏋️", r: 34, f: () => zp("Pemberat Besi", "🏋️") },
      {
        l: "Sorok bawah pelapik Penimbang",
        at: zc("Penimbang Berat Digital"),
        ic: "⚖️",
        r: 34,
        f: () => {
          zr();
          place(24);
          toast("Pemberat tersorok! ⚖️ Sorok (Q) & tunggu Cikgu menimbang!");
        },
      },
    ],
  },
);
function drawCL() {
  const E = (t, x, y, z) => {
      X.font = (z || 20) + "px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#000";
      X.fillText(t, x, y);
    },
    a = (n) => zc(n),
    P = pranks;
  let o = a("Stetoskop Doktor");
  E("🩺", o.x + o.w / 2, o.y + o.h, 16);
  o = a("Peti Sejuk Pantri");
  E("🧊", o.x + o.w / 2, o.y + o.h / 2 + 8, 22);
  o = a("Kerusi Urut Elektrik");
  E("💺", o.x + o.w / 2, o.y + o.h / 2 + 12, 36);
  if (P[21].set && !P[21].done) {
    X.fillStyle = "rgba(255,235,59,.8)";
    E("⚡", o.x + 8, o.y + 10 + Math.sin(fx * 30) * 4, 16);
    E("⚡", o.x + o.w - 8, o.y + 10 + Math.cos(fx * 30) * 4, 16);
  }
  o = a("Botol Sirap Ubat");
  E("🧴", o.x + o.w / 2, o.y + o.h, 16);
  o = a("Rak Spa");
  E("🧖", o.x + 14, o.y + 18, 18);
  E("🕯️", o.x + o.w - 14, o.y + 18, 16);
  o = a("Rak Pemberat");
  E("🏋️", o.x + o.w - 16, o.y + 20, 18);
  o = a("Penimbang Berat Digital");
  rr(o.x + 10, o.y + 5, o.w - 20, o.h - 12, "#0d2a1a");
  txt(
    P[24].done ? "999 KG!" : P[24].set ? "62.5 KG" : "62.5 KG",
    o.x + o.w / 2,
    o.y + o.h / 2 + 3,
    11,
    P[24].done ? "#ff5252" : "#69f0ae",
  );
  o = a("Batu Pemanas Sauna");
  if (P[22].set) {
    for (let i = 0; i < 5; i++) E("♨️", o.x + 8 + i * 9, o.y - 4 - ((fx * 30 + i * 9) % 34), 14);
  }
  o = a("Kaunter Pendaftaran");
  E("💻", o.x + 30, o.y + 16, 16);
  E("📋", o.x + o.w - 30, o.y + 16, 16);
  o = a("Katil Pemeriksaan");
  E("🛏️", o.x + o.w / 2, o.y + o.h - 6, 20);
}

/* ===== V9.1: SETTING & MENU UTAMA ===== */
let setRet = "menu",
  setSel = 0;
function setAct(i) {
  const f = [
    togM,
    () => {
      muted = !muted;
    },
    () => {
      dif = (dif + 1) % 3;
    },
    () => {
      cam = (cam + 1) % 2;
    },
    togC,
    fs,
    () => {
      st = setRet;
    },
    () => {
      st = "menu";
    },
  ][i];
  if (f) f();
}
function setM() {
  X.setTransform(1, 0, 0, 1, 0, 0);
  bgFx();
  txt("⚙ SETTING", W / 2, 90, 44, "#ffd54f");
  const Rw = [
    ["🎵 Muzik latar", musicOn ? "HIDUP" : "MATI", musicOn],
    ["🔊 Kesan bunyi (SFX)", muted ? "MATI" : "HIDUP", !muted],
    ["😈 Tahap kesukaran", DF[dif].n, 1],
    ["🎥 Kamera", ["Pandangan Penuh", "Ikut Pemain", "Orang Pertama"][cam], 1],
    ["👁️ Skrin bersih", cln ? "HIDUP" : "MATI", cln],
    ["⤢ Skrin penuh", "TUKAR", 1],
  ];
  Rw.forEach((r, i) => {
    const y = 130 + i * 64;
    rr(180, y, 640, 52, i == setSel ? "rgba(255,213,79,.35)" : "rgba(255,255,255,.1)");
    txt(r[0], 210, y + 34, 20, "#fff", "left", "normal");
    rr(600, y + 6, 200, 40, r[2] ? "#43a047" : "#c62828");
    txt(r[1], 700, y + 34, 18);
  });
  rr(250, 540, 230, 54, "#1565c0");
  txt("◀ KEMBALI", 365, 575, 22);
  rr(520, 540, 230, 54, "#6a1b9a");
  txt("🏠 MENU UTAMA", 635, 575, 22);
  rr(770, 540, 200, 54, "#00695c");
  txt("💾 DATA", 870, 575, 20);
  txt(
    "↑↓ pilih • Enter/←→ tukar • Esc atau O: kembali • Backspace: Menu • D: Data",
    W / 2,
    640,
    14,
    "#90a4ae",
    "center",
    "normal",
  );
}
function setClick(x, y) {
  ia();
  for (let i = 0; i < 6; i++) {
    const ry = 130 + i * 64;
    if (x > 600 && x < 800 && y > ry + 6 && y < ry + 46) {
      setSel = i;
      setAct(i);
      return;
    }
  }
  if (y > 540 && y < 594) {
    if (x > 250 && x < 480) st = setRet;
    else if (x > 520 && x < 750) st = "menu";
    else if (x > 770 && x < 970) {
      datRet = "set";
      st = "dat";
    }
  }
}
function pauseUI() {
  [
    ["▶ SAMBUNG (P / Esc)", 80, "#43a047"],
    ["🔄 ULANG (R)", 290, "#ef6c00"],
    ["⚙ SETTING (O)", 500, "#5e35b1"],
    ["🏠 MENU (Backspace)", 710, "#c62828"],
  ].forEach((b) => {
    rr(b[1], 400, 200, 54, b[2]);
    txt(b[0], b[1] + 100, 434, 18);
  });
  txt(
    "Enter / Esc / P: sambung • O: Setting • Backspace: Menu • R: ulang level • 🖱️ klik: sambung",
    W / 2,
    492,
    14,
    "#b0bec5",
    "center",
    "normal",
  );
}
function pauseClick(x, y) {
  if (y < 400 || y > 454) return false;
  if (x > 80 && x < 280) {
    st = "play";
    return true;
  }
  if (x > 290 && x < 490) {
    startLevel(lv);
    return true;
  }
  if (x > 500 && x < 700) {
    setRet = "pause";
    st = "set";
    return true;
  }
  if (x > 710 && x < 910) {
    st = "menu";
    return true;
  }
  return false;
}

/* ===== V9.3: HALIMUNAN ===== */
let ivCd = 0;
function inv() {
  if (st != "play" || pl.hid || pl.iv > 0) return;
  if (ivCd > 0) {
    toast("Halimunan sedang sejuk " + Math.ceil(ivCd) + "s ⏳");
    return;
  }
  pl.iv = 12;
  ivCd = 40;
  tone(400, 0.5, "sine", 0.2, 1200);
  toast("👻 HALIMUNAN 12 saat! Cikgu & NPC tak nampak dan tak dengar awak!");
}
/* ===== V9.4: BAYANG PANDUAN → v23.5: BAYANG PINTAR (3 minit + lari sorok) =====
   Bayang tahu di mana Cikgu Salmah berada (kon penglihatan + jarak), cari jalan lain yang
   tidak melalui kawasan bahaya (dinding tetap tak boleh ditembusi), sorok bila Cikgu mengejar,
   dan di level Advance ia tahu kunci dan lampu pengesan. */
let shd = null,
  shCd = 0;
const SH_DUR = 180,
  SH_CD = 210;
function shadowOn() {
  if (st != "play" || pl.hid) return;
  if (shd) {
    shd = null;
    toast("🫥 Bayang dimatikan");
    return;
  }
  if (shCd > 0) {
    toast("Bayang sedang sejuk " + Math.ceil(shCd) + "s ⏳");
    return;
  }
  shd = { x: pl.x, y: pl.y, f: pl.fl, t: SH_DUR, pth: [], rp: 0, a: pl.dir || 0, m: "", g: null, ign: 0, hold: 0, w: "" };
  shCd = SH_CD;
  tone(300, 0.5, "sine", 0.15, 700);
  toast("🫥 BAYANG PINTAR 3 minit! Ia mengelak Cikgu & tahu jalan lain. Ikut bayang itu!");
}
/* semua yang boleh nampak/dengar bayang di tingkat semasa: Cikgu dan pengawal (kucing diabaikan) */
function shThreats() {
  const o = [];
  if (T.fl == pl.fl && T.st != "lari") {
    const ch = T.st == "kejar" || esc;
    o.push({ x: T.x, y: T.y, a: T.a, R: ch ? 270 : 210, fov: 1.5, near: 55, k: "T" });
  }
  /* pengawas/cikgu/penjaga diabaikan, kecuali pemain berlari (bising) atau baru pasang prank */
  if (typeof NP != "undefined" && (pl.noise > 0 || pl.ps > 0))
    NP.forEach((n) => {
      if (n.t == "g" && n.f == pl.fl) o.push({ x: n.x, y: n.y, a: n.a, R: gR(n) + 10, fov: 2, near: 45, k: "g" });
    });
  /* kucing diabaikan: bayang tak peduli Si Comel */
  return o;
}
function shSeen(t, x, y) {
  const d = D(x - t.x, y - t.y);
  if (d < t.near) return true;
  if (d > t.R) return false;
  if (t.fov < 6 && Math.abs(ad(Math.atan2(y - t.y, x - t.x), t.a)) > t.fov / 2) return false;
  return los(t.x, t.y, x, y);
}
/* medan bahaya (kos tambahan setiap petak) untuk tingkat semasa */
function shDanger() {
  const c = new Float32Array(GW * GH),
    add = (x, y, R, k) => {
      const i0 = Math.max(0, ((x - R) / 10) | 0),
        i1 = Math.min(GW - 1, ((x + R) / 10) | 0),
        j0 = Math.max(0, ((y - R) / 10) | 0),
        j1 = Math.min(GH - 1, ((y + R) / 10) | 0);
      for (let j = j0; j <= j1; j++)
        for (let i = i0; i <= i1; i++) {
          const d = D(i * 10 + 5 - x, j * 10 + 5 - y);
          if (d < R) {
            const q = 1 - d / R;
            c[j * GW + i] += k * q * q;
          }
        }
    };
  if (T.fl == pl.fl && T.st != "lari") {
    const ch = T.st == "kejar" || esc;
    add(T.x, T.y, ch ? 300 : 210, ch ? 110 : 60);
    if (T.st != "reaksi") {
      /* kon penglihatan: tanda petak sepanjang sinar sehingga kena dinding */
      const rg = ch ? 270 : 210,
        fov = 1.5;
      for (let k = 0; k <= 20; k++) {
        const a = T.a - fov / 2 + (k * fov) / 20,
          d = ray(T.x, T.y, a, rg);
        for (let r = 12; r <= d; r += 8) {
          const i = ((T.x + Math.cos(a) * r) / 10) | 0,
            j = ((T.y + Math.sin(a) * r) / 10) | 0;
          if (i >= 0 && j >= 0 && i < GW && j < GH) c[j * GW + i] += 14;
        }
      }
      /* bayangkan ke mana Cikgu menuju (arah muka + pergerakan sebenar) */
      add(T.x + Math.cos(T.a) * 90, T.y + Math.sin(T.a) * 90, 70, 40);
      if (shd && shd.vT) add(T.x + shd.vT.x, T.y + shd.vT.y, 110, 45);
    }
    /* laluan sebenar Cikgu (waypoint ronda / menuju bunyi): elak bersilang di depannya */
    if (T.pth && T.pth.length) {
      let px = T.x,
        py = T.y,
        len = 0;
      for (let q = 0; q < T.pth.length && len < 260; q++) {
        const n = T.pth[q],
          seg = D(n.x - px, n.y - py);
        for (let u = 0; u < seg; u += 30) add(px + ((n.x - px) * u) / seg, py + ((n.y - py) * u) / seg, 55, 30 * (1 - len / 300));
        len += seg;
        px = n.x;
        py = n.y;
      }
    }
  }
  shThreats().forEach((t) => {
    if (t.k == "T") return;
    if (t.fov > 6) {
      add(t.x, t.y, t.R + 25, 70);
      return;
    }
    add(t.x, t.y, 60, 50);
    for (let k = 0; k <= 16; k++) {
      const a = t.a - t.fov / 2 + (k * t.fov) / 16,
        d = ray(t.x, t.y, a, t.R);
      for (let r = 12; r <= d; r += 8) {
        const i = ((t.x + Math.cos(a) * r) / 10) | 0,
          j = ((t.y + Math.sin(a) * r) / 10) | 0;
        if (i >= 0 && j >= 0 && i < GW && j < GH) c[j * GW + i] += 14;
      }
    }
  });
  const XA = window.XA_info && lv == 35 ? XA_info() : null;
  if (XA)
    XA.A.lampu.forEach((o) => {
      const q = XA.pos(o);
      add(q.x, q.y, 65, 250);
    });
  return c;
}
/* Dijkstra dengan kos bahaya; berhenti awal jika ada sasaran */
function shDij(si, sj, cost, goal) {
  const N = GW * GH,
    dist = new Float64Array(N).fill(1e9),
    par = new Int32Array(N).fill(-2),
    hp = [],
    push = (n, d) => {
      hp.push([d, n]);
      let i = hp.length - 1;
      while (i > 0) {
        const pa = (i - 1) >> 1;
        if (hp[pa][0] <= hp[i][0]) break;
        [hp[pa], hp[i]] = [hp[i], hp[pa]];
        i = pa;
      }
    },
    pop = () => {
      const t = hp[0],
        l = hp.pop();
      if (hp.length) {
        hp[0] = l;
        let i = 0;
        for (;;) {
          let m = i;
          const a = 2 * i + 1,
            b = a + 1;
          if (a < hp.length && hp[a][0] < hp[m][0]) m = a;
          if (b < hp.length && hp[b][0] < hp[m][0]) m = b;
          if (m == i) break;
          [hp[m], hp[i]] = [hp[i], hp[m]];
          i = m;
        }
      }
      return t;
    },
    s0 = sj * GW + si;
  dist[s0] = 0;
  par[s0] = -1;
  push(s0, 0);
  while (hp.length) {
    const [d, c] = pop();
    if (d > dist[c]) continue;
    if (c == goal) break;
    const ci = c % GW,
      cj = (c / GW) | 0;
    for (let k = 0; k < 8; k++) {
      const a = ci + DX[k],
        b = cj + DY[k];
      if (a < 0 || b < 0 || a >= GW || b >= GH) continue;
      const n = b * GW + a;
      if (bl[n]) continue;
      if (k > 3 && (bl[cj * GW + a] || bl[b * GW + ci])) continue;
      const nd = d + (k > 3 ? 1.414 : 1) + cost[n];
      if (nd < dist[n]) {
        dist[n] = nd;
        par[n] = c;
        push(n, nd);
      }
    }
  }
  return { dist, par };
}
/* licinkan laluan grid (string-pulling): potong zigzag asalkan petak bebas dan tidak lebih bahaya */
function shLicin(o, cost) {
  if (o.length < 3) return o;
  const bebas = (a, b) => {
    const d = D(b.x - a.x, b.y - a.y);
    let kos = 0;
    for (let u = 0; u <= d; u += 4) {
      const x = a.x + ((b.x - a.x) * u) / (d || 1),
        y = a.y + ((b.y - a.y) * u) / (d || 1),
        n = cl((y / 10) | 0, 0, GH - 1) * GW + cl((x / 10) | 0, 0, GW - 1);
      if (bl[n]) return -1;
      kos += cost[n];
    }
    return kos / (d / 4 + 1);
  };
  const r = [o[0]];
  let i = 0;
  while (i < o.length - 1) {
    let j = Math.min(o.length - 1, i + 14),
      ok = i + 1;
    for (; j > i + 1; j--) {
      const k = bebas(o[i], o[j]);
      let base = 0;
      for (let q = i; q <= j; q++) base += cost[cl((o[q].y / 10) | 0, 0, GH - 1) * GW + cl((o[q].x / 10) | 0, 0, GW - 1)];
      if (k >= 0 && k <= base / (j - i + 1) + 1) {
        ok = j;
        break;
      }
    }
    r.push(o[ok]);
    i = ok;
  }
  return r;
}
function shCell(x, y) {
  return nf(cl((x / 10) | 0, 0, GW - 1), cl((y / 10) | 0, 0, GH - 1));
}
function shTrace(par, goal, sx, sy) {
  const o = [];
  let c = goal;
  if (par[c] == -2) return o;
  while (c != -1) {
    o.push({ x: (c % GW) * 10 + 5, y: ((c / GW) | 0) * 10 + 5 });
    c = par[c];
  }
  o.reverse();
  while (o.length > 1 && D(o[0].x - sx, o[0].y - sy) < 13) o.shift();
  return o;
}
/* tempat sorok terbaik: dekat dengan bayang tetapi jauh daripada Cikgu */
function shHideSpot(h, cost) {
  const [si, sj] = shCell(h.x, h.y),
    r = shDij(si, sj, cost, -1);
  let best = null,
    bs = 1e9;
  F.forEach((f) => {
    if (!f.hide) return;
    const cx = f.x + f.w / 2,
      cy = f.y + f.h / 2,
      [i, j] = shCell(cx, cy),
      d = r.dist[j * GW + i];
    if (d > 9e8) return;
    const dt = T.fl == pl.fl ? D(cx - T.x, cy - T.y) : 999;
    if (dt < 120 || dt < D(cx - h.x, cy - h.y) * 0.8) return;
    const sc = d - Math.min(dt, 400) * 0.25;
    if (sc < bs) {
      bs = sc;
      best = { f, x: cx, y: cy, i, j };
    }
  });
  return best ? { ...best, r } : null;
}
/* adakah Cikgu boleh nampak titik ini? (kon dilebihkan sedikit supaya bayang bertindak awal) */
function shCikguNampak(x, y) {
  if (T.fl != pl.fl || T.st == "lari" || T.st == "reaksi") return false;
  const ch = T.st == "kejar" || esc;
  return shSeen({ x: T.x, y: T.y, a: T.a, R: (ch ? 270 : 210) + 30, fov: 1.85, near: 60 }, x, y);
}
/* tempat lari: tidak nampak oleh Cikgu, dekat, jauh daripada Cikgu; utamakan perabot sorok */
function shLari(h, cost) {
  const [si, sj] = shCell(h.x, h.y),
    r = shDij(si, sj, cost, -1);
  let best = -1,
    bs = 1e9;
  const nilai = (i, j, bonus) => {
    const n = j * GW + i,
      x = i * 10 + 5,
      y = j * 10 + 5,
      dt = D(x - T.x, y - T.y);
    if (bl[n] || r.dist[n] > 9e8 || dt < 100 || shCikguNampak(x, y)) return;
    const sc = r.dist[n] - Math.min(dt, 350) * 0.15 - bonus;
    if (sc < bs) {
      bs = sc;
      best = n;
    }
  };
  F.forEach((f) => {
    if (f.hide) nilai(...shCell(f.x + f.w / 2, f.y + f.h / 2), 25);
  });
  for (let j = 1; j < GH; j += 3) for (let i = 1; i < GW; i += 3) nilai(i, j, 0);
  return best < 0 ? null : { n: best, pth: shTrace(r.par, best, h.x, h.y) };
}
/* pilih jam/kunci ikut jarak JALAN (bukan garis lurus tembus dinding), dan kekalkan sasaran itu
   sampai ia diambil, supaya bayang tak ulang-alik antara dua benda */
function shSasar(senarai) {
  if (shd && senarai.includes(shd.sasar)) return shd.sasar;
  const jauh = (o) => {
    let x = pl.x,
      y = pl.y,
      t = 0;
    const laluan = path(x, y, o.x, o.y);
    if (!laluan.length) return 1e6 + D(o.x - x, o.y - y);
    for (const n of laluan) {
      t += D(n.x - x, n.y - y);
      x = n.x;
      y = n.y;
    }
    return t;
  };
  let b = null,
    bj = 1e9;
  for (const o of senarai) {
    const j = jauh(o);
    if (j < bj) {
      bj = j;
      b = o;
    }
  }
  if (shd) shd.sasar = b;
  return b;
}
/* matlamat bayang: guna tgt() tetapi lebih bijak */
function shGoal() {
  const g = tgt(),
    p = pranks[LV[lv].p],
    XA = window.XA_info && lv == 35 ? XA_info() : null;
  if (XA) {
    const k = XA.A.kunci.filter((o) => o.ada);
    if (XA.A.masa < 40 && XA.A.jam.some((o) => o.ada)) {
      const b = shSasar(XA.A.jam.filter((o) => o.ada));
      return { x: b.x, y: b.y, l: "⏳ Ambil jam (masa hampir habis!)" };
    }
    if (k.length && Z.n == 0) {
      const b = shSasar(k);
      return { x: b.x, y: b.y, l: "🗝️ Cari kunci" };
    }
  }
  const sembunyi =
    (lv >= 15 && !XM() && (p.set || p.done) && !pl.hid) || (T.st == "kejar" && T.fl == pl.fl && !esc && !p.done);
  return sembunyi ? { x: g.x, y: g.y, l: g.l, hide: 1 } : g;
}
/* lampu pengesan (Level Advance) bergerak: adakah (x,y) kena lampu pada masa sekarang+off (saat)? */
function shKenaLampu(x, y, off = 0, r = 30, sampel = [0, 0.2, 0.4]) {
  const XA = window.XA_info && lv == 35 ? XA_info() : null;
  if (!XA) return null;
  const t = XA.A.t;
  let kena = null;
  for (const s of sampel) {
    XA.A.t = t + off + s;
    for (const o of XA.A.lampu) {
      const q = XA.pos(o);
      if (D(x - q.x, y - q.y) < r) kena = q;
    }
    if (kena) break;
  }
  XA.A.t = t;
  return kena;
}
/* titik-titik ~10px sepanjang laluan bayang, sehingga jarak `jauh` */
function shDepan(h, jauh) {
  const o = [];
  let px = h.x,
    py = h.y,
    len = 0;
  for (const n of h.pth) {
    const sg = D(n.x - px, n.y - py);
    for (let u = 10; u <= sg && len + u <= jauh; u += 10) o.push({ x: px + ((n.x - px) * u) / sg, y: py + ((n.y - py) * u) / sg, d: len + u });
    len += sg;
    px = n.x;
    py = n.y;
    if (len >= jauh) break;
  }
  return o;
}
/* ada tetingkap masa (dalam 3.5 saat) bila 45px di depan bayang bebas lampu sepanjang ia melintas? -> masa tunggu, atau -1 */
function shTingkap(h) {
  const d = shDepan(h, 45);
  if (!d.length) return 0;
  for (let w = 0; w <= 3.5; w += 0.15)
    if (!shKenaLampu(h.x, h.y, w, 28, [0]) && d.every((q) => !shKenaLampu(q.x, q.y, w + q.d / 100, 28, [0]))) return w;
  return -1;
}
/* panjang laluan yang tinggal (px) */
function shBaki(h) {
  let px = h.x,
    py = h.y,
    t = 0;
  for (const n of h.pth) {
    t += D(n.x - px, n.y - py);
    px = n.x;
    py = n.y;
  }
  return t;
}
/* bayang tak akan melintas lampu: tunggu tetingkap selamat. Setiap kali ia terpaksa berpatah/menunggu kerana
   lampu dikira satu "pusingan"; selepas SH_PUSING pusingan tanpa kemajuan 40px, bayang (hantu, lampu tak
   mengesannya) terus menerobos sebentar supaya pemain tahu arah & ia tak tersekat. */
const SH_PUSING = 6;
function updShadow(dt) {
  const h = shd,
    lama = h && { x: h.x, y: h.y, f: h.f, pth: h.pth.slice() };
  shGerak(dt);
  if (!shd || shd !== h || h.f != lama.f) return;
  if (h.gh > 0) {
    h.gh -= dt;
    h.w = "🫥 Lampu rapat! Ikut saya, terobos!";
    h.bk = 0;
    return;
  }
  /* kemajuan: bilangan pusingan dikosongkan bila bayang maju 40px dari kedudukan terbaiknya */
  const baki = shBaki(h);
  if (h.bkL === undefined || baki < h.bkL - 40) {
    h.bkL = baki;
    h.bk = 0;
  }
  h.bkT = (h.bkT || 0) - dt;
  const pusing = () => {
    if (h.bkT > 0) return;
    h.bkT = 0.4; /* sekurang-kurangnya 0.4s antara dua pusingan */
    h.bk = (h.bk || 0) + 1;
    if (h.bk >= SH_PUSING) {
      h.gh = 2.2;
      h.bk = 0;
      h.bkL = undefined;
      h.lh = 0;
    }
  };
  const n = h.pth[0],
    dd = n ? D(n.x - h.x, n.y - h.y) : 0,
    k = dd ? Math.min(1, 12 / dd) : 0,
    L = shKenaLampu(lama.x, lama.y);
  if (L) {
    const a = Math.atan2(lama.y - L.y, lama.x - L.x);
    let ok = false;
    for (const b of [0, 0.8, -0.8, 1.6, -1.6, 2.4, -2.4, Math.PI]) {
      const x = lama.x + Math.cos(a + b) * 100 * dt,
        y = lama.y + Math.sin(a + b) * 100 * dt,
        [i, j] = [(x / 10) | 0, (y / 10) | 0];
      if (i >= 0 && j >= 0 && i < GW && j < GH && !bl[j * GW + i] && !shKenaLampu(x, y, dt, 24, [0])) {
        h.x = x;
        h.y = y;
        h.pth = [];
        h.rp = 0;
        h.w = "🔴 Elak lampu!";
        ok = true;
        break;
      }
    }
    pusing();
    if (!ok) {
      h.x = lama.x;
      h.y = lama.y;
      h.gh = 2.2;
    }
    return;
  }
  if (shKenaLampu(h.x, h.y) || (n && shKenaLampu(h.x + (n.x - h.x) * k, h.y + (n.y - h.y) * k))) {
    h.x = lama.x;
    h.y = lama.y;
    h.pth = lama.pth;
    pusing();
    const w = shTingkap(h);
    if (w < 0) {
      h.gh = 2.2;
      h.w = "🫥 Lampu rapat! Ikut saya, terobos!";
    } else h.w = "🔴 Tunggu lampu lalu" + (w > 0.3 ? " (" + w.toFixed(1) + "s)" : "") + " " + (h.bk || 0) + "/" + SH_PUSING;
  }
}
function shGerak(dt) {
  shCd = Math.max(0, shCd - dt);
  if (!shd) return;
  const h = shd;
  h.t -= dt;
  if (h.t <= 0) {
    shd = null;
    toast("Bayang hilang... 🫥");
    return;
  }
  /* anggaran kedudukan Cikgu 1.2 saat lagi */
  if (h.lT && h.lT.f == T.fl && dt > 0 && D(T.x - h.lT.x, T.y - h.lT.y) < 40)
    h.vT = { x: cl(((T.x - h.lT.x) / dt) * 1.2, -150, 150), y: cl(((T.y - h.lT.y) / dt) * 1.2, -150, 150) };
  else h.vT = null;
  h.lT = { x: T.x, y: T.y, f: T.fl };
  if (pl.fl != h.f) {
    h.lari = h.sorok = false;
    h.f = pl.fl;
    h.x = pl.x;
    h.y = pl.y;
    h.pth = [];
    h.rp = 0;
  }
  /* pemecah kebuntuan: ukur jarak laluan sebenar ke sasaran. Kalau >15 saat tak ada kemajuan 40px (berpatah
     kiri-kanan kerana Cikgu/lampu/pilihan berubah-ubah), bayang terobos terus selama 6 saat */
  h.ct = (h.ct || 0) - dt;
  if (h.ct <= 0 && !(h.bar > 0)) {
    h.ct = 0.5;
    try {
      const g = shGoal(),
        lp = path(h.x, h.y, g.x, g.y);
      let len = 0,
        qx = h.x,
        qy = h.y;
      for (const n of lp) {
        len += D(n.x - qx, n.y - qy);
        qx = n.x;
        qy = n.y;
      }
      h.sampai = !g.hide && D(h.x - g.x, h.y - g.y) < 28;
      if (!lp.length || h.bb === undefined || len < h.bb - 40) {
        h.bb = lp.length ? len : h.bb;
        h.bt = 0;
      } else if (D(pl.x - h.x, pl.y - h.y) < 150) h.bt += 0.5;
    } catch (e) {}
    if (h.bt > 15) {
      h.bar = 6;
      h.gh = 6;
      h.bt = 0;
      h.bb = undefined;
      h.lari = h.sorok = false;
      h.rp = 0;
    }
  }
  /* sudah sampai di sasaran: berhenti & tunggu pemain (tak lari-lari lagi dari Cikgu/lampu) */
  if (h.sampai && !(h.bar > 0)) {
    h.pth = [];
    h.m = "";
    h.w = "📍 Di sini!";
    h.gh = 0;
    return;
  }
  if (h.bar > 0) {
    h.bar -= dt;
    h.rp -= dt;
    if (h.rp <= 0 || !h.pth.length) {
      h.rp = 0.4;
      const g = shGoal();
      h.g = { x: g.x, y: g.y };
      h.pth = path(h.x, h.y, g.x, g.y);
    }
    let baki = 135 * dt;
    while (h.pth.length && baki > 0) {
      const n = h.pth[0],
        dd = D(n.x - h.x, n.y - h.y);
      if (dd <= baki) {
        h.x = n.x;
        h.y = n.y;
        baki -= dd;
        h.pth.shift();
      } else {
        h.a = Math.atan2(n.y - h.y, n.x - h.x);
        h.x += ((n.x - h.x) / dd) * baki;
        h.y += ((n.y - h.y) / dd) * baki;
        baki = 0;
      }
    }
    h.m = "";
    h.w = "🫥 Terobos! Ikut saya";
    if (h.bar <= 0) h.gh = 0;
    return;
  }
  /* prank siap & Cikgu mengejar (sebelum Babak 3): pecut terus ke pagar, tak tunggu pemain */
  if (lv < 15 && !XM() && esc && T.st == "kejar") {
    h.lari = h.sorok = false;
    h.rp -= dt;
    if (h.rp <= 0 || !h.pagar) {
      h.rp = 0.3;
      h.pagar = true;
      const g = tgt(),
        [si, sj] = shCell(h.x, h.y),
        [ti, tj] = shCell(g.x, g.y),
        n = tj * GW + ti;
      h.pth = shTrace(shDij(si, sj, shDanger(), n).par, n, h.x, h.y);
    }
    let baki = 170 * dt;
    while (h.pth.length && baki > 0) {
      const n = h.pth[0],
        dd = D(n.x - h.x, n.y - h.y);
      if (dd <= baki) {
        h.x = n.x;
        h.y = n.y;
        baki -= dd;
        h.pth.shift();
      } else {
        h.a = Math.atan2(n.y - h.y, n.x - h.x);
        h.x += ((n.x - h.x) / dd) * baki;
        h.y += ((n.y - h.y) / dd) * baki;
        baki = 0;
      }
    }
    h.m = "";
    h.w = h.pth.length ? "🏃💨 Ke pagar! Ikut saya!" : "🚪 Cepat ke sini!";
    return;
  }
  h.pagar = false;
  /* lari & sorok bila masuk kon penglihatan Cikgu */
  h.cd = Math.max(0, (h.cd || 0) - dt);
  if (shCikguNampak(h.x, h.y)) {
    h.aman = 0;
    if (!h.lari || h.cd <= 0) {
      h.cd = 0.3;
      const e = shLari(h, shDanger());
      if (e) {
        h.lari = true;
        h.pth = e.pth;
      }
    }
  } else if (h.lari) h.aman += dt;
  if (h.lari) {
    let baki = 135 * dt;
    while (h.pth.length && baki > 0) {
      const n = h.pth[0],
        dd = D(n.x - h.x, n.y - h.y);
      if (dd <= baki) {
        h.x = n.x;
        h.y = n.y;
        baki -= dd;
        h.pth.shift();
      } else {
        h.a = Math.atan2(n.y - h.y, n.x - h.x);
        h.x += ((n.x - h.x) / dd) * baki;
        h.y += ((n.y - h.y) / dd) * baki;
        baki = 0;
      }
    }
    h.sorok = !h.pth.length && !shCikguNampak(h.x, h.y);
    h.m = "";
    h.w = h.sorok ? "🤫 Menyorok..." : "💨 Cikgu nampak! Lari!";
    if (h.aman > 1.2) {
      h.lari = h.sorok = false;
      h.pth = [];
      h.rp = 0;
    }
    return;
  }
  h.rp -= dt;
  if (h.rp <= 0) {
    h.rp = T.st == "kejar" || esc ? 0.25 : 0.4;
    try {
      const g = shGoal(),
        cost = shDanger(),
        [si, sj] = shCell(h.x, h.y);
      let tx = g.x,
        ty = g.y,
        r = null,
        goalN = -1;
      h.m = "";
      if (g.hide) {
        const hs = shHideSpot(h, cost);
        if (hs) {
          tx = hs.x;
          ty = hs.y;
          r = hs.r;
          goalN = hs.j * GW + hs.i;
          h.m = "🙈 Sorok (Q) di sini!";
        }
      }
      if (!r) {
        const [ti, tj] = shCell(tx, ty);
        goalN = tj * GW + ti;
        r = shDij(si, sj, cost, goalN);
      }
      h.pth = shLicin(shTrace(r.par, goalN, h.x, h.y), cost);
      if (!h.pth.length && D(h.x - tx, h.y - ty) > 30) h.pth = path(h.x, h.y, tx, ty);
      h.g = { x: tx, y: ty };
      /* sasaran rapat di sudut dinding (cth. kunci): terus ke situ kalau tiada dinding di antara */
      const dg = D(h.x - tx, h.y - ty);
      if (lv == 35 && !g.hide && dg > 3 && dg < 45 && los(h.x, h.y, tx, ty) && (!h.pth.length || dg < 36))
        h.pth = [{ x: tx, y: ty }];
      if (!h.m && T.fl == pl.fl && h.pth.length) {
        const pj = (a, x0, y0) => a.reduce((t, n) => ((t += D(n.x - x0, n.y - y0)), (x0 = n.x), (y0 = n.y), t), 0),
          plain = path(h.x, h.y, tx, ty);
        if (plain.length && pj(h.pth, h.x, h.y) > pj(plain, h.x, h.y) * 1.25 + 40) h.m = "↪ Jalan lain (Cikgu di situ)";
        else if (T.st == "kejar" || esc) h.m = "🏃 Lari!";
      }
    } catch (e) {
      h.pth = path(h.x, h.y, shd.x, shd.y);
    }
  }
  h.w = "";
  if (!h.pth.length && D(h.x - (h.g ? h.g.x : h.x), h.y - (h.g ? h.g.y : h.y)) > 30) h.w = "❓ Tiada jalan";
  /* berhenti sebentar bila ada Cikgu/pengawal/kucing yang melihat petak di depan bayang */
  if (h.ign > 0) h.ign -= dt;
  if (h.pth.length && h.ign <= 0) {
    /* titik ~35px di depan sepanjang laluan (laluan dilicinkan, jadi indeks tak lagi mewakili jarak) */
    let la = h.pth[h.pth.length - 1],
      px = h.x,
      py = h.y,
      rem = 35;
    for (const n of h.pth) {
      const sg = D(n.x - px, n.y - py);
      if (sg >= rem) {
        la = { x: px + ((n.x - px) * rem) / sg, y: py + ((n.y - py) * rem) / sg };
        break;
      }
      rem -= sg;
      px = n.x;
      py = n.y;
    }
    const th = shThreats();
    if (th.some((t) => shSeen(t, la.x, la.y) && (!shSeen(t, h.x, h.y) || D(la.x - t.x, la.y - t.y) < D(h.x - t.x, h.y - t.y) - 1))) {
      h.hold = (h.hold || 0) + dt;
      if (h.hold < 8) {
        h.w = "⏸ Tunggu, ada yang lalu";
        return;
      }
      h.ign = 3;
    } else h.hold = 0;
  }
  /* Level Advance: masa tinggal bawah 80 saat → Bayang berlari */
  const XA = window.XA_info && lv == 35 ? XA_info() : null,
    suntuk = !!XA && XA.A.masa < 80;
  if (suntuk && h.pth.length && !h.w) h.w = "🏃 Masa suntuk! Lari!";
  if (h.pth.length && D(pl.x - h.x, pl.y - h.y) < (suntuk ? 240 : 150)) {
    const n = h.pth[0],
      dx = n.x - h.x,
      dy = n.y - h.y,
      dd = D(dx, dy);
    if (dd < 3) h.pth.shift();
    else {
      const m = Math.min(dd, (shd.gh > 0 || suntuk ? 170 : T.st == "kejar" || esc ? 115 : 90) * dt);
      h.x += (dx / dd) * m;
      h.y += (dy / dd) * m;
      h.a = Math.atan2(dy, dx);
    }
  } else if (h.pth.length) h.w = "⏳ Menunggu awak";
}
function drawShd() {
  const h = shd;
  if (!h || h.f != pl.fl) return;
  X.save();
  X.setLineDash([3, 7]);
  X.strokeStyle = "rgba(144,202,249,.5)";
  X.lineWidth = 2;
  X.beginPath();
  X.moveTo(h.x, h.y);
  h.pth.slice(0, 12).forEach((p) => X.lineTo(p.x, p.y));
  X.stroke();
  X.setLineDash([]);
  X.translate(h.x, h.y);
  X.globalAlpha = h.sorok ? 0.25 : 0.55 + 0.15 * Math.sin(fx * 6);
  X.fillStyle = "rgba(0,0,0,.35)";
  X.beginPath();
  X.ellipse(3, 5, 11, 8, 0, 0, 7);
  X.fill();
  X.fillStyle = "rgba(144,202,249,.25)";
  X.beginPath();
  X.arc(0, 0, 15, 0, 7);
  X.fill();
  X.rotate(h.a);
  X.fillStyle = "#1a1f3d";
  X.beginPath();
  X.arc(0, 0, 9, 0, 7);
  X.fill();
  X.beginPath();
  X.arc(1, 0, 6.5, 0, 7);
  X.fillStyle = "#303a7a";
  X.fill();
  X.restore();
  txt("🫥", h.x, h.y - 16, 16);
  if (h.w || h.m) txt(h.w || h.m, h.x, h.y + 28, 10, "#90caf9");
  if (h.pth.length) {
    let px = h.x,
      py = h.y,
      len = 0;
    for (const n of h.pth) {
      len += D(n.x - px, n.y - py);
      px = n.x;
      py = n.y;
    }
    txt("📍 " + Math.max(1, Math.round(len / 10)) + " m", h.x, h.y + (h.w || h.m ? 41 : 28), 9, "#b3e5fc");
  }
}
