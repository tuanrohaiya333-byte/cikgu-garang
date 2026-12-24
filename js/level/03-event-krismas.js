/* ===== V12.4: 🎄 EVENT KHAS — MISI MALAM KRISMAS (5 misi: level 38-40, 70-71, peta rumah ikut Babak 1) =====
   Modul tambahan: tidak mengubah enjin kamera 3-mod, Auto-Save asal atau babak sedia ada.
   Simpanan event berasingan: localStorage 'pcgXM' (ikut sistem Data & Dev). */
let XV = { d: [0, 0, 0, 0, 0], s: [0, 0, 0, 0, 0] };
function xmLoad() {
  XV = { d: [0, 0, 0, 0, 0], s: [0, 0, 0, 0, 0] };
  try {
    const o = JSON.parse(localStorage.getItem("pcgXM"));
    if (o && o.d)
      for (let i = 0; i < 5; i++) {
        XV.d[i] = o.d[i] ? 1 : 0;
        XV.s[i] = +(o.s && o.s[i]) || 0;
      }
  } catch (e) {}
}
function xmSv() {
  try {
    localStorage.setItem("pcgXM", JSON.stringify({ v: 1, d: XV.d, s: XV.s }));
  } catch (e) {}
}
function xmRec() {
  const i = lv == 70 ? 3 : lv == 71 ? 4 : lv - 38;
  if (i < 0 || i > 4) return;
  XV.d[i] = 1;
  XV.s[i] = 1;
  xmSv();
}
xmLoad();
const _xrw = recW;
recW = function () {
  if (XM()) xmRec();
  _xrw();
};
const _xdr = datReload;
datReload = function () {
  _xdr.apply(this, arguments);
  xmLoad();
};
/* --- Peta: Rumah Cikgu Salmah guna layout Rumah Babak 1 + laman bersalji (FLN[12]) --- */
const XIN = [[132, 72, 736, 516]],
  ICE = [
    [150, 600, 240, 56],
    [620, 600, 260, 56],
  ];
(function () {
  const OW = [
    [10, 20, 980, 12],
    [10, 20, 12, 660],
    [978, 20, 12, 660],
    [10, 668, 980, 12],
  ];
  const hw = [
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
  ];
  const hd = [
    [230, 280, 60, 12],
    [430, 280, 40, 12],
    [650, 280, 60, 12],
    [700, 340, 60, 12],
    [400, 588, 60, 12],
  ];
  const rm = [
    [10, 20, 980, 650, "#cfe4f2", "HALAMAN DEPAN BERSALJI"],
    [132, 280, 736, 72, "#d8c2a0", "LORONG"],
    [132, 72, 248, 208, "#c9b3e0", "BILIK TIDUR UTAMA"],
    [392, 72, 128, 208, "#a8dfe8", "BILIK AIR"],
    [532, 72, 336, 208, "#f3e3a6", "DAPUR"],
    [132, 352, 468, 236, "#e2b684", "RUANG TAMU"],
    [612, 352, 256, 236, "#b9a893", "STOR"],
  ];
  const hf = [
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
  ];
  const xf = [
    [440, 420, 64, 92, "#1b5e20", "Pokok Krismas Utama"],
    [132, 430, 34, 80, "#5d4037", "Pendiang Api"],
    [170, 408, 20, 30, "#e53935", "Stokin Krismas"],
    [540, 120, 90, 26, "#8d6e63", "Rak Rempah"],
    [716, 182, 48, 22, "#ffffff", "Pinggan Biskut & Susu"],
    [800, 420, 52, 84, "#795548", "Stor Hadiah"],
    [450, 512, 44, 32, "#c62828", "Kotak Hadiah Besar Cikgu"],
    [470, 548, 86, 24, "#546e7a", "Rak Garaj"],
    [600, 616, 46, 46, "#fafafa", "Orang Salji", 1],
    [70, 600, 56, 70, "#1b5e20", "Pokok Pain"],
    [900, 600, 56, 70, "#1b5e20", "Pokok Pain"],
    [760, 610, 120, 56, "#b71c1c", "Kereta Cikgu Salmah"],
    [150, 616, 70, 44, "#b9d4c4", "Semak Bersalji", 1],
  ];
  const m = { walls: OW.concat(hw).map(R), doors: hd.map(R), rooms: rm, F: mk(hf.concat(xf)) };
  m.base = m.walls.concat(m.F.filter((o) => !/^(Orang Salji|Semak Bersalji|Kereta Cikgu Salmah)$/.test(o.n)));
  m.F.forEach((o) => (o.c0 = o.c));
  m.bl = new Uint8Array(GW * GH);
  for (let j = 0; j < GH; j++)
    for (let i = 0; i < GW; i++) {
      const x = i * 10 + 5,
        y = j * 10 + 5;
      m.bl[j * GW + i] = m.base.some((r) => x > r.x - 9 && x < r.x + r.w + 9 && y > r.y - 9 && y < r.y + r.h + 9)
        ? 1
        : 0;
    }
  FLN[12] = m;
})();
/* --- 5 Misi Khas Krismas --- */
pranks[38] = T0("Kotak Mercun Konfeti", "🧨", { wx: 450, wy: 466, txt: "POKOK AKUUU!! 🎄💥", em: "😱", re: "🎊" });
pranks[39] = T0("Serbuk Cili Naga", "🌶️", { wx: 740, wy: 140, txt: "PEDASSS MACAM API!! 🍪🔥", em: "🥵", re: "🔥" });
pranks[40] = T0("Kotak Badut Spring", "🤡", { wx: 460, wy: 528, txt: "APA BENDA TU?! 🎁🤡😱", em: "😱", re: "🤡" });
pranks[70] = T0("Gam Buih Salji", "❄️", { wx: 225, wy: 515, txt: "MELEKATNNN!! 🧊🛋️", em: "😅", re: "🛋️" });
pranks[71] = T0("Bintang Berkelip Elektrik", "⭐", {
  wx: 450,
  wy: 450,
  txt: "BERKELIP TERANGNYA!! ⭐✨",
  em: "🤩",
  re: "✨",
});
const XCM = {
  px: 430,
  py: 612,
  pa: -Math.PI / 2,
  tx: 300,
  ty: 200,
  g: { x: 420, y: 640, w: 160, h: 24 },
  ex: [500, 652],
  gn: "PINTU PAGAR",
  fn: "Rumah",
  ln: "Rumah Cikgu — Malam Krismas 🎄",
  wp: [
    [430, 316],
    [300, 200],
    [620, 180],
    [300, 460],
    [620, 460],
    [430, 620],
    [430, 316],
  ],
  pk: [],
  np: () => [],
};
LV[38] = {
  ...XCM,
  no: "Misi Krismas 1",
  n: "Disko Pokok Krismas",
  p: 38,
  ic: "🎄",
  fc: "😄",
  story:
    "Malam Krismas! Cikgu Salmah bangga dengan Pokok Krismasnya. Malam ni pokok itu jadi PENTAS DISKO! Awas jejak kaki dalam salji & ais licin. Tekan F: Bola Salji Beku — Cikgu beku 4 saat!",
  obj: "Ambil Kotak Mercun Konfeti di Garaj → pasang pada Pokok Krismas Utama di Ruang Tamu → sorok & tengok disko → LARI ke Pintu Pagar!",
  s: [
    {
      l: "Ambil Kotak Mercun Konfeti (Garaj)",
      at: zf(12, "Rak Garaj"),
      ic: "🧨",
      f: () => zp("Kotak Mercun Konfeti", "🧨"),
    },
    {
      l: "Pasang mercun pada Pokok Krismas",
      at: zf(12, "Pokok Krismas Utama"),
      r: 36,
      ic: "🎄",
      f: () => {
        zr();
        place(38);
        toast("Mercun dipasang! Cikgu menuju ke pokok — sorok & LARI ke Pintu Pagar! 🏃");
      },
    },
  ],
};
LV[39] = {
  ...XCM,
  no: "Misi Krismas 2",
  n: "Biskut Santa Berapi",
  p: 39,
  ic: "🍪",
  fc: "😋",
  story:
    "Setiap Krismas Cikgu Salmah makan Biskut Santa dengan susu di meja makan. Malam ni biskut itu akan jadi PEDAS MACAM API! Jejak kaki awak dalam salji boleh dijejaki Cikgu!",
  obj: "Ambil Serbuk Cili Naga di Rak Rempah (Dapur) → tabur atas Pinggan Biskut & Susu di Meja Makan → sorok & tengok Cikgu melompat → LARI!",
  s: [
    {
      l: "Ambil Serbuk Cili Naga (Dapur)",
      at: zf(12, "Rak Rempah"),
      r: 32,
      ic: "🌶️",
      f: () => zp("Serbuk Cili Naga", "🌶️"),
    },
    {
      l: "Tabur pada Pinggan Biskut & Susu",
      at: zf(12, "Pinggan Biskut & Susu"),
      r: 36,
      ic: "🍪",
      f: () => {
        zr();
        place(39);
        toast("Biskut ditabur cili naga! 🌶️ Sorok & tunggu Cikgu — kemudian LARI!");
      },
    },
  ],
};
LV[40] = {
  ...XCM,
  no: "Misi Krismas 3",
  n: "Kejutan Kotak Hadiah Badut",
  p: 40,
  ic: "🎁",
  fc: "😏",
  story:
    "Cikgu Salmah tak sabar buka hadiah besar di bawah pokok Krismas. Tukar dengan Kotak Badut Spring! Kunci Stor Hadiah disorok dalam stokin Krismas di pendiang api.",
  obj: "Ambil Kunci Stor Hadiah (Stokin Krismas) → buka Stor Hadiah di dapur, ambil Kotak Badut Spring → tukar Kotak Hadiah Besar di bawah pokok → LARI!",
  s: [
    {
      l: "Cari Kunci Stor Hadiah (Stokin Krismas)",
      at: zf(12, "Stokin Krismas"),
      r: 30,
      ic: "🗝️",
      f: () => zp("Kunci Stor Hadiah", "🗝️"),
    },
    {
      l: "Buka Stor Hadiah, ambil Kotak Badut",
      at: zf(12, "Stor Hadiah"),
      r: 34,
      ic: "🤡",
      f: () => {
        zr();
        tone(900, 0.15, "triangle", 0.2, 1400);
        return zp("Kotak Badut Spring", "🤡");
      },
    },
    {
      l: "Tukar Kotak Hadiah Besar dengan Badut",
      at: zf(12, "Kotak Hadiah Besar Cikgu"),
      r: 34,
      ic: "🎁",
      f: () => {
        zr();
        place(40);
        toast("Kotak ditukar! 🎁🤡 Sorok & tunggu Cikgu buka hadiah — kemudian LARI!");
      },
    },
  ],
};
LV[70] = {
  ...XCM,
  no: "Misi Krismas 4",
  n: "Sofa Salji Melekit",
  p: 70,
  ic: "🛋️",
  fc: "😅",
  story:
    "Malam kedua Krismas! Cikgu Salmah suka berehat di Sofa Kegemaran sambil membuka buku cerita. Jom sapu gam buih salji di situ — seleret sejuk dan melekit! Awas jejak kaki dalam salji & ais licin.",
  obj: "Ambil Gam Buih Salji di Rak Garaj → sapu pada Sofa Kegemaran di Ruang Tamu → sorok & tengok Cikgu terpacak di sofa → LARI ke Pintu Pagar!",
  s: [
    {
      l: "Ambil Gam Buih Salji (Rak Garaj)",
      at: zf(12, "Rak Garaj"),
      r: 30,
      ic: "❄️",
      f: () => zp("Gam Buih Salji", "❄️"),
    },
    {
      l: "Sapu pada Sofa Kegemaran",
      at: zf(12, "Sofa Kegemaran"),
      r: 32,
      ic: "🛋️",
      f: () => {
        zr();
        place(70);
        toast("Sofa disapu gam buih salji! ❄️🛋️ Sorok & LARI ke Pintu Pagar! 🏃");
      },
    },
  ],
};
LV[71] = {
  ...XCM,
  no: "Misi Krismas 5",
  n: "Bintang Pokok Berkelip Kuat",
  p: 71,
  ic: "⭐",
  fc: "🤩",
  story:
    "Misi terakhir malam Krismas! Puncak Pokok Krismas Cikgu kurang cerah. Ganti dengan bintang berkelip elektrik yang nyaring dan berkilat seluruh rumah! Pastikan Cikgu tak nampak tangan awak.",
  obj: "Ambil Bintang Berkelip Elektrik di Stor Hadiah → pasang di puncak Pokok Krismas Utama → sorok & tengok lampu berkelip → LARI ke Pintu Pagar!",
  s: [
    {
      l: "Ambil Bintang Berkelip (Stor Hadiah)",
      at: zf(12, "Stor Hadiah"),
      r: 32,
      ic: "⭐",
      f: () => zp("Bintang Berkelip Elektrik", "⭐"),
    },
    {
      l: "Pasang di puncak Pokok Krismas",
      at: zf(12, "Pokok Krismas Utama"),
      r: 38,
      ic: "🎄",
      f: () => {
        zr();
        place(71);
        toast("Bintang terpasang! ⭐✨ Sorok & LARI ke Pintu Pagar! 🏃");
      },
    },
  ],
};
/* --- Keadaan runtime event --- */
let XF = [],
  XB = [],
  XCF = [],
  XR = {};
const XCOL = ["#ff3b3b", "#ffd740", "#40c4ff", "#69f0ae", "#e040fb"];
const XSN = Array.from({ length: 150 }, () => ({
  x: Math.random() * W,
  y: Math.random() * H,
  r: 1 + Math.random() * 2.6,
  v: 28 + Math.random() * 50,
  p: Math.random() * 6,
  d: Math.random(),
}));
const XTW = Array.from({ length: 80 }, () => [Math.random() * W, Math.random() * H, Math.random() * 6]);
const XLT = [];
(function () {
  for (let x = 40; x <= 950; x += 44) XLT.push([x, 32]);
  for (let x = 150; x <= 850; x += 44) XLT.push([x, 656]);
  for (let y = 110; y <= 560; y += 44) {
    XLT.push([126, y]);
    XLT.push([872, y]);
  }
  for (let x = 240; x <= 760; x += 52) XLT.push([x, 286]);
})();
const xT = (n) => FLN[12].F.find((f) => f.n == n),
  XTR = xT("Pokok Krismas Utama"),
  XGF = xT("Kotak Hadiah Besar Cikgu"),
  XPL = xT("Pinggan Biskut & Susu");
const xIn = (x, y) => XIN.some((r) => x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]),
  xIce = (x, y) => ICE.some((r) => x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]);
function xmReset() {
  XF = [];
  XB = [];
  XCF = [];
  XR = { disco: 0, thr: 0, tip: 0, cd: 0, fn: 0, lx: -999, ly: -999, fs: 1, cf: 0, wasIce: 0, vx: 0, vy: 0 };
}
xmReset();
/* --- Licin: momentum di atas ais --- */
const _xuP = updP;
updP = function (dt) {
  if (!XM()) return _xuP(dt);
  const ox = pl.x,
    oy = pl.y;
  _xuP(dt);
  if (dt <= 0 || pl.hid) return;
  const nx = pl.x,
    ny = pl.y,
    ix = (nx - ox) / dt,
    iy = (ny - oy) / dt;
  if (xIce(ox, oy) || xIce(nx, ny)) {
    pl.x = ox;
    pl.y = oy;
    const k = Math.min(1, dt * 1.3);
    XR.vx += (ix - XR.vx) * k;
    XR.vy += (iy - XR.vy) * k;
    const sx = ox + XR.vx * dt,
      sy = oy + XR.vy * dt;
    if (!hit(sx, oy, 9)) pl.x = cl(sx, 8, W - 8);
    else XR.vx *= -0.25;
    if (!hit(pl.x, sy, 9)) pl.y = cl(sy, 8, H - 8);
    else XR.vy *= -0.25;
    if (D(XR.vx, XR.vy) > 30) pl.noise = 0;
  } else {
    XR.vx = ix;
    XR.vy = iy;
  }
};
/* --- Kemas kini event --- */
function xmFreeze() {
  T.frz = 4;
  XR.thr = Math.max(XR.thr, 6);
  T.pth = T.pth || [];
  toast("🧊 Cikgu Salmah MEMBEKU dalam kiub ais 4 saat! Cepat!");
  tone(1800, 0.3, "triangle", 0.18, 2600);
  nz(0.25, 0.2, 3500);
  setTimeout(() => tone(2400, 0.2, "sine", 0.12, 1500), 120);
  for (let i = 0; i < 14; i++)
    XCF.push({
      x: T.x,
      y: T.y,
      vx: (Math.random() - 0.5) * 140,
      vy: (Math.random() - 0.5) * 140,
      t: 0.8,
      c: "#d7f2ff",
      r: 3,
      s: 1,
    });
}
function xmThrow() {
  if (st != "play" || pl.hid) return;
  if (XR.thr > 0) {
    toast("❄️ Sedang membuat bola salji... " + Math.ceil(XR.thr) + "s");
    return;
  }
  let a = pl.dir || 0;
  const dT = D(T.x - pl.x, T.y - pl.y),
    aa = Math.atan2(T.y - pl.y, T.x - pl.x);
  if (dT < 300 && Math.abs(ad(aa, a)) < 0.4) a = aa;
  XB.push({
    x: pl.x + Math.cos(a) * 14,
    y: pl.y + Math.sin(a) * 14,
    vx: Math.cos(a) * 400,
    vy: Math.sin(a) * 400,
    t: 1.1,
  });
  XR.thr = 2.6;
  tone(500, 0.12, "sine", 0.15, 900);
  nz(0.08, 0.1, 2500);
}
function xmUpd(dt) {
  const P = pl;
  fp.length = 0;
  XR.disco = Math.max(0, XR.disco - dt);
  XR.thr = Math.max(0, XR.thr - dt);
  XR.tip = Math.max(0, XR.tip - dt);
  XR.cd = Math.max(0, XR.cd - dt);
  XF.forEach((f) => (f.t -= dt));
  XF = XF.filter((f) => f.t > 0);
  const ic = xIce(P.x, P.y);
  if (ic && !XR.wasIce && XR.tip <= 0) {
    toast("🧊 Laluan Ais Licin! Awak meluncur — susah berhenti!");
    XR.tip = 8;
    tone(1500, 0.25, "sine", 0.1, 900);
  }
  XR.wasIce = ic;
  if (!P.hid && !xIn(P.x, P.y)) {
    if (D(P.x - XR.lx, P.y - XR.ly) >= 22) {
      XF.push({
        x: P.x,
        y: P.y,
        a: XR.lx > -900 ? Math.atan2(P.y - XR.ly, P.x - XR.lx) : P.dir || 0,
        s: (XR.fs = -XR.fs),
        t: 6,
        n: XR.fn++,
      });
      XR.lx = P.x;
      XR.ly = P.y;
    }
  } else {
    XR.lx = P.x;
    XR.ly = P.y;
  }
  /* bola salji */
  XB = XB.filter((b) => {
    b.t -= dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    if (b.t <= 0 || hit(b.x, b.y, 3)) {
      for (let i = 0; i < 6; i++)
        XCF.push({
          x: b.x,
          y: b.y,
          vx: (Math.random() - 0.5) * 90,
          vy: (Math.random() - 0.5) * 90,
          t: 0.4,
          c: "#fff",
          r: 2,
          s: 1,
        });
      return false;
    }
    if (T.st != "reaksi" && T.st != "lari" && !(T.frz > 0) && D(b.x - T.x, b.y - T.y) < 17) {
      xmFreeze();
      return false;
    }
    return true;
  });
  /* konfeti & zarah */
  XCF.forEach((c) => {
    c.t -= dt;
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    if (!c.s) c.vy += 120 * dt;
    c.vx *= 0.992;
    c.rot = (c.rot || 0) + dt * 9;
  });
  XCF = XCF.filter((c) => c.t > 0);
  if (T.st == "reaksi" && T.ri == 38 && !XR.cf) {
    XR.cf = 1;
    XR.disco = 3.6;
    const cx = XTR.x + XTR.w / 2,
      cy = XTR.y + XTR.h / 2;
    for (let i = 0; i < 190; i++) {
      const a = Math.random() * 6.283,
        v = 60 + Math.random() * 260;
      XCF.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 80,
        t: 2.6 + Math.random() * 1.4,
        c: XCOL[i % 5],
        r: 2 + Math.random() * 3,
      });
    }
    nz(0.6, 0.4, 3000);
    tone(160, 0.5, "sawtooth", 0.25, 60);
  }
  /* Cikgu menjejaki tapak kaki */
  if (T.frz > 0) return;
  if (T.st != "curiga") T.trail = [];
  if (T.st == "patrol" && !XR.cd && XF.length) {
    const f = XF.find(
      (f) =>
        f.t > 0.8 &&
        D(T.x - f.x, T.y - f.y) < 135 &&
        Math.abs(ad(Math.atan2(f.y - T.y, f.x - T.x), T.a)) < 0.75 &&
        los(T.x, T.y, f.x, f.y),
    );
    if (f) {
      T.st = "curiga";
      T.look = 0;
      T.trail = XF.filter((q) => q.n >= f.n && q.t > 0.8).map((q) => ({ x: q.x, y: q.y, n: q.n }));
      T.pth = [];
      XR.cd = 6;
      toast("❓ Cikgu nampak JEJAK KAKI dalam salji! Dia menjejakinya...");
      tone(520, 0.2, "sine", 0.15, 720);
      setTimeout(() => tone(700, 0.2, "sine", 0.15, 500), 180);
    }
  }
  if (T.st == "curiga" && T.trail && T.trail.length && !T.pth.length) {
    let q;
    while (T.trail.length && (q = T.trail[0]) && (D(T.x - q.x, T.y - q.y) < 20 || !XF.some((f) => f.n == q.n)))
      T.trail.shift();
    if (T.trail.length) {
      const q2 = T.trail.shift();
      T.look = 0;
      T.pth = path(T.x, T.y, q2.x, q2.y);
    }
  }
}
/* --- Kesan reaksi (pergerakan Cikgu) --- */
function xmRe(dt, e) {
  if (!T.xi) {
    T.xi = 1;
    T.xs = 0;
    if (T.ri == 39) T.pth = path(T.x, T.y, 740, 193);
    else T.xdir = Math.atan2(T.y - 516, T.x - 284);
  }
  if (T.ri == 39) {
    if (T.pth.length) walk(225, dt);
    else {
      T.x += Math.sin(fx * 30) * 1.2;
    }
  } else if (T.ri == 40 && e > 0.35) {
    const a = T.xdir + Math.sin(fx * 9) * 0.9,
      nx = T.x + Math.cos(a) * 200 * dt,
      ny = T.y + Math.sin(a) * 200 * dt;
    T.a = a;
    if (!hit(nx, T.y, 9)) T.x = nx;
    else T.xdir = Math.PI - T.xdir;
    if (!hit(T.x, ny, 9)) T.y = ny;
    else T.xdir = -T.xdir;
  } else {
    T.x += Math.sin(fx * 30) * 1.2;
  }
}
function xmSfx(i) {
  if (i == 38) {
    for (let k = 0; k < 10; k++) setTimeout(() => tone(500 + Math.random() * 1200, 0.07, "square", 0.12, 2200), k * 70);
    nz(0.7, 0.35, 3200);
  } else if (i == 39) {
    tone(300, 0.9, "sawtooth", 0.25, 1100);
    nz(1, 0.3, 2000);
    for (let k = 0; k < 4; k++) setTimeout(() => tone(1400 - k * 150, 0.2, "square", 0.14, 500), 400 + k * 180);
  } else if (i == 70) {
    tone(500, 0.25, "triangle", 0.2, 900);
    nz(0.5, 0.2, 1600);
    setTimeout(() => tone(700, 0.25, "triangle", 0.2, 1200), 200);
    setTimeout(() => tone(900, 0.2, "square", 0.14, 1500), 420);
  } else if (i == 71) {
    for (let k = 0; k < 6; k++) setTimeout(() => tone(1000 + (k % 2) * 500, 0.12, "square", 0.13, 2200), k * 90);
    nz(0.4, 0.15, 2600);
  } else {
    tone(180, 0.4, "sine", 0.3, 700);
    setTimeout(() => {
      tone(900, 0.15, "square", 0.2, 1600);
      tone(1400, 0.3, "triangle", 0.18, 300);
    }, 150);
    for (let k = 0; k < 4; k++) setTimeout(() => tone(1500 + (k % 2) * 400, 0.1, "square", 0.12, 900), 500 + k * 160);
  }
}
/* --- Lukisan peta (di bawah watak) --- */
function drawXM() {
  const t = fx;
  X.fillStyle = "#fff";
  XTW.forEach((q) => {
    const a = 0.25 + 0.35 * Math.sin(t * 2 + q[2]);
    if (a > 0) {
      X.globalAlpha = a;
      X.fillRect(q[0], q[1], 2, 2);
    }
  });
  X.globalAlpha = 1;
  ICE.forEach((r) => {
    const g = X.createLinearGradient(r[0], r[1], r[0] + r[2], r[1] + r[3]);
    g.addColorStop(0, "#9fdcff");
    g.addColorStop(0.5, "#e6f8ff");
    g.addColorStop(1, "#86c9f2");
    X.fillStyle = g;
    X.fillRect(r[0], r[1], r[2], r[3]);
    X.save();
    X.beginPath();
    X.rect(r[0], r[1], r[2], r[3]);
    X.clip();
    X.strokeStyle = "rgba(255,255,255,.6)";
    X.lineWidth = 3;
    for (let i = -r[3]; i < r[2]; i += 46) {
      X.beginPath();
      X.moveTo(r[0] + i, r[1] + r[3]);
      X.lineTo(r[0] + i + r[3], r[1]);
      X.stroke();
    }
    X.restore();
    X.strokeStyle = "rgba(255,255,255,.9)";
    X.lineWidth = 2;
    X.strokeRect(r[0], r[1], r[2], r[3]);
    txt("🧊 AIS LICIN!", r[0] + r[2] / 2, r[1] + r[3] / 2 + 5, 15, "#1565c0");
  });
  XF.forEach((f) => {
    const al = Math.min(1, f.t / 1.5);
    X.save();
    X.translate(f.x, f.y);
    X.rotate(f.a);
    X.globalAlpha = 0.9 * al;
    X.fillStyle = "#4aa8ee";
    X.strokeStyle = "rgba(255,255,255,.95)";
    X.lineWidth = 1;
    X.beginPath();
    X.ellipse(0, f.s * 4, 5.5, 3, 0, 0, 7);
    X.fill();
    X.stroke();
    X.restore();
  });
}
/* --- Lukisan atas (lampu, pokok, kesan) --- */
function xmTop() {
  const t = fx,
    dc = XR.disco > 0;
  X.save();
  XLT.forEach((b, i) => {
    const on = dc ? ((t * 14 + i) % 3 < 1.6 ? 1 : 0.2) : 0.55 + 0.45 * Math.sin(t * 3 + i * 0.9),
      c = XCOL[(i + (dc ? (t * 10) | 0 : t | 0)) % 5];
    X.fillStyle = c;
    X.globalAlpha = 0.28 * on;
    X.beginPath();
    X.arc(b[0], b[1], 7, 0, 7);
    X.fill();
    X.globalAlpha = 0.4 + 0.6 * on;
    X.beginPath();
    X.arc(b[0], b[1], 2.6, 0, 7);
    X.fill();
  });
  X.restore();
  /* pendiang api & stokin */
  const pa = xT("Pendiang Api");
  X.font = "20px sans-serif";
  X.textAlign = "center";
  X.fillStyle = "#000";
  X.fillText("🔥", pa.x + pa.w / 2, pa.y + pa.h / 2 + 6);
  const sk = xT("Stokin Krismas");
  X.fillStyle = "#e53935";
  X.fillRect(sk.x + 6, sk.y, 12, 20);
  X.fillRect(sk.x + 6, sk.y + 14, 18, 8);
  X.fillStyle = "#fff";
  X.fillRect(sk.x + 4, sk.y - 2, 16, 5);
  /* pokok */
  const tx = XTR.x + XTR.w / 2,
    ty = XTR.y + XTR.h / 2,
    pu = 0.6 + 0.4 * Math.sin(t * (dc ? 22 : 2.4));
  X.fillStyle = "#d32f2f";
  X.beginPath();
  X.ellipse(tx, ty + 36, 40, 12, 0, 0, 7);
  X.fill();
  X.strokeStyle = "#fff";
  X.lineWidth = 3;
  X.stroke();
  const gl = X.createRadialGradient(tx, ty, 6, tx, ty, dc ? 130 : 92);
  gl.addColorStop(0, dc ? "rgba(255,120,255,.5)" : `rgba(255,235,130,${0.3 * pu})`);
  gl.addColorStop(1, "rgba(255,255,255,0)");
  X.fillStyle = gl;
  X.fillRect(tx - 140, ty - 140, 280, 280);
  X.fillStyle = "#5d4037";
  X.fillRect(tx - 5, ty + 30, 10, 12);
  [
    ["#1b7a2e", -44, -10, 26, 8],
    ["#23983a", -28, -6, 32, 14],
    ["#2eb84a", -8, -4, 37, 38],
  ].forEach(([c, a, b, w, h]) => {
    X.fillStyle = c;
    X.beginPath();
    X.moveTo(tx, ty + a);
    X.lineTo(tx - w, ty + h + b);
    X.lineTo(tx + w, ty + h + b);
    X.closePath();
    X.fill();
  });
  for (let i = 0; i < 9; i++) {
    const ox = [-8, 10, -20, 22, 0, -30, 32, -12, 14][i],
      oy = [-24, -14, 2, 6, 14, 24, 26, 32, 34][i];
    X.fillStyle = XCOL[(i + (dc ? (t * 12) | 0 : (t * 2) | 0)) % 5];
    X.globalAlpha = dc ? ((t * 16 + i) % 2 < 1 ? 1 : 0.25) : 0.6 + 0.4 * Math.sin(t * 3 + i);
    X.beginPath();
    X.arc(tx + ox, ty + oy, 3.4, 0, 7);
    X.fill();
  }
  X.globalAlpha = 1;
  X.fillStyle = "#ffd600";
  X.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 4 : 9,
      a = (i * Math.PI) / 5 - Math.PI / 2;
    X.lineTo(tx + Math.cos(a) * r, ty - 48 + Math.sin(a) * r);
  }
  X.closePath();
  X.fill();
  if (lv == 38 && pranks[38].set) txt("🧨", tx, ty + 26, 16);
  /* hadiah */
  [
    [166, 204, 20, 16, "#42a5f5"],
    [192, 207, 24, 14, "#ab47bc"],
  ].forEach(([x, y, w, h, c]) => {
    X.fillStyle = c;
    X.fillRect(x, y, w, h);
    X.fillStyle = "#ffeb3b";
    X.fillRect(x + w / 2 - 2, y, 4, h);
  });
  const g = XGF,
    clown = pranks[40].set || pranks[40].done;
  X.fillStyle = clown ? "#7b1fa2" : "#c62828";
  X.fillRect(g.x, g.y, g.w, g.h);
  X.fillStyle = clown ? "#ffee58" : "#ffd54f";
  X.fillRect(g.x + g.w / 2 - 3, g.y, 6, g.h);
  X.fillRect(g.x, g.y + g.h / 2 - 3, g.w, 6);
  if (clown) {
    txt("★", g.x + 10, g.y + 14, 11, "#ffee58");
    txt("★", g.x + g.w - 10, g.y + g.h - 6, 11, "#ffee58");
  } else {
    X.beginPath();
    X.arc(g.x + g.w / 2, g.y - 3, 6, 0, 7);
    X.fill();
  }
  /* pinggan biskut */
  const pl2 = XPL;
  X.fillStyle = "#fff";
  X.beginPath();
  X.ellipse(pl2.x + 14, pl2.y + 11, 12, 8, 0, 0, 7);
  X.fill();
  X.fillStyle = pranks[39].set ? "#d32f2f" : "#c68642";
  X.beginPath();
  X.arc(pl2.x + 10, pl2.y + 10, 4, 0, 7);
  X.arc(pl2.x + 18, pl2.y + 12, 4, 0, 7);
  X.fill();
  X.fillStyle = "#fffde7";
  X.fillRect(pl2.x + 28, pl2.y + 4, 9, 13);
  if (pranks[39].set) {
    X.fillStyle = "#ff5252";
    for (let i = 0; i < 6; i++) X.fillRect(pl2.x + 6 + i * 3, pl2.y + 6 + (i % 3) * 3, 2, 2);
  }
  /* orang salji */
  const os = xT("Orang Salji"),
    ox = os.x + os.w / 2,
    oy = os.y + os.h / 2;
  X.fillStyle = "#fff";
  X.strokeStyle = "#b0bec5";
  X.lineWidth = 2;
  X.beginPath();
  X.arc(ox, oy + 6, 16, 0, 7);
  X.fill();
  X.stroke();
  X.beginPath();
  X.arc(ox, oy - 8, 11, 0, 7);
  X.fill();
  X.stroke();
  X.fillStyle = "#ff7043";
  X.fillRect(ox, oy - 9, 13, 3);
  X.fillStyle = "#111";
  X.fillRect(ox - 5, oy - 12, 2, 2);
  X.fillRect(ox + 3, oy - 12, 2, 2);
  X.fillStyle = "#d32f2f";
  X.fillRect(ox - 10, oy - 1, 20, 3);
  /* kereta bersalji */
  const kc = xT("Kereta Cikgu Salmah");
  X.fillStyle = "#fff";
  X.fillRect(kc.x + 34, kc.y + 3, 52, 8);
  /* bola salji */
  XB.forEach((b) => {
    X.fillStyle = "rgba(120,200,255,.35)";
    X.beginPath();
    X.arc(b.x, b.y, 8, 0, 7);
    X.fill();
    X.fillStyle = "#fff";
    X.strokeStyle = "#90caf9";
    X.lineWidth = 1.5;
    X.beginPath();
    X.arc(b.x, b.y, 4.5, 0, 7);
    X.fill();
    X.stroke();
  });
  /* kiub ais */
  if (T.frz > 0) {
    const k = Math.min(1, T.frz / 0.3),
      s = 27;
    X.save();
    X.translate(T.x, T.y);
    X.globalAlpha = 0.85 * k;
    X.fillStyle = "rgba(165,225,255,.45)";
    X.strokeStyle = "rgba(235,250,255,.98)";
    X.lineWidth = 3;
    X.fillRect(-s, -s, s * 2, s * 2);
    X.strokeRect(-s, -s, s * 2, s * 2);
    X.strokeStyle = "rgba(255,255,255,.75)";
    X.lineWidth = 2;
    X.beginPath();
    X.moveTo(-s + 4, -s + 16);
    X.lineTo(-s + 16, -s + 4);
    X.moveTo(s - 18, s - 4);
    X.lineTo(s - 4, s - 18);
    X.stroke();
    X.fillStyle = "rgba(255,255,255,.5)";
    X.fillRect(-s + 3, -s + 3, 10, 4);
    X.restore();
    txt("❄️ " + Math.ceil(T.frz), T.x, T.y - s - 6, 16, "#e1f5fe");
  }
  /* kesan reaksi */
  if (T.st == "reaksi" && T.ri == 39) {
    X.font = "20px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    for (let i = 0; i < 4; i++)
      X.fillText(
        "🔥",
        T.x + Math.cos(T.a) * 14 + Math.sin(fx * 12 + i * 1.6) * 10,
        T.y - 8 - i * 9 - ((fx * 50 + i * 7) % 14),
      );
    if (!T.pth.length)
      for (let i = 0; i < 3; i++)
        X.fillText("❄️", T.x + Math.sin(fx * 6 + i * 2.1) * 20, T.y + 14 + Math.cos(fx * 6 + i * 2.1) * 8);
  }
  if (pranks[40].done) {
    const e = T.st == "reaksi" && T.ri == 40 ? 3.4 - T.rt : 9,
      k = Math.min(1, e * 3),
      bx = g.x + g.w / 2,
      by = g.y + 2,
      len = 60 * k;
    X.strokeStyle = "#bdbdbd";
    X.lineWidth = 3;
    X.beginPath();
    X.moveTo(bx, by);
    for (let i = 1; i <= 10; i++) X.lineTo(bx + (i % 2 ? -8 : 8), by - (len * i) / 10);
    X.stroke();
    X.font = "26px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    X.fillText("🤡", bx, by - len - 4 + Math.sin(fx * 14) * (e < 3 ? 4 : 0));
  }
  /* konfeti & zarah */
  XCF.forEach((c) => {
    X.save();
    X.translate(c.x, c.y);
    X.rotate(c.rot || 0);
    X.globalAlpha = Math.min(1, c.t * 2);
    X.fillStyle = c.c;
    X.fillRect(-c.r, -c.r / 2, c.r * 2, c.r);
    X.restore();
  });
}
/* --- Hiasan skrin (salji, tona malam) — kena semua 3 mod kamera --- */
function xmSnow() {
  if (!(st == "play" || st == "pause" || st == "lose" || st == "win")) return;
  const dt = st == "play" ? Math.min(0.05, FDT || 0.016) : 0;
  X.fillStyle = "rgba(18,38,92,.2)";
  X.fillRect(0, 0, W, H);
  if (XR.disco > 0) {
    X.fillStyle = "hsla(" + (((fx * 700) % 360) | 0) + ",100%,60%,.12)";
    X.fillRect(0, 0, W, H);
    if (cam == 2)
      for (let i = 0; i < 70; i++) {
        X.fillStyle = XCOL[i % 5];
        X.fillRect((i * 137 + fx * 60 * (1 + (i % 3))) % W, (fx * 220 * (1 + (i % 4)) + i * 53) % H, 6, 4);
      }
  }
  if (T.frz > 0) {
    X.fillStyle = "rgba(140,215,255,.09)";
    X.fillRect(0, 0, W, H);
  }
  X.fillStyle = "#fff";
  XSN.forEach((s) => {
    if (dt) {
      s.y += s.v * dt;
      s.x += (Math.sin(fx * 0.9 + s.p) * 18 + 10) * dt;
      if (s.y > H + 4) {
        s.y = -4;
        s.x = Math.random() * W;
      }
      if (s.x > W + 4) s.x = -4;
    }
    X.globalAlpha = 0.4 + 0.45 * s.d;
    X.beginPath();
    X.arc(s.x, s.y, s.r, 0, 7);
    X.fill();
  });
  X.globalAlpha = 1;
  const r = XR.thr,
    rdy = r <= 0,
    fz = T.frz > 0;
  rr(W / 2 - 100, 106, 200, 28, "rgba(0,0,0,.6)");
  X.strokeStyle = fz ? "#80d8ff" : rdy ? "#b3e5fc" : "#607d8b";
  X.lineWidth = 2;
  X.strokeRect(W / 2 - 100, 106, 200, 28);
  txt(
    fz
      ? "🧊 CIKGU BEKU " + Math.ceil(T.frz) + "s"
      : "❄️ " + KN("F") + ": Bola Salji " + (rdy ? "✓" : Math.ceil(r) + "s"),
    W / 2,
    125,
    13,
    fz ? "#80d8ff" : rdy ? "#e1f5fe" : "#90a4ae",
  );
}
/* --- Sprite orang pertama (dipanggil dari fpRender, tanpa ubah enjin) --- */
function xmSpr(addS) {
  const c = (r) => r.x + r.w / 2,
    m = (r) => r.y + r.h / 2;
  addS(c(XTR), m(XTR), emImg("🎄"), 90, 0);
  addS(c(XTR), m(XTR), emImg(XR.disco > 0 ? "💥" : "🌟"), 22, 88);
  addS(c(XGF), m(XGF), emImg(pranks[40].set || pranks[40].done ? "🎁" : "🎁"), 26, 0);
  FLN[12].F.forEach((f) => {
    if (f.n == "Orang Salji") addS(c(f), m(f), emImg("⛄"), 52, 0);
    if (f.n == "Pendiang Api") addS(c(f), m(f), emImg("🔥"), 28, 0);
  });
  if (T.frz > 0) addS(T.x, T.y, emImg("🧊"), 78, 0);
  XB.forEach((b) => addS(b.x, b.y, emImg("⚪"), 9, 28));
  XF.slice(-14).forEach((f) => addS(f.x, f.y, emImg("👣"), 7, 0));
  if (pranks[40].done) addS(c(XGF), m(XGF), emImg("🤡"), 46, 26);
}
/* --- Topi Santa Cikgu (2D) --- */
function xmHat() {
  X.fillStyle = "#d32f2f";
  X.beginPath();
  X.ellipse(-2, 0, 8.5, 9.5, 0, 0, 7);
  X.fill();
  X.strokeStyle = "#fff";
  X.lineWidth = 3.2;
  X.beginPath();
  X.arc(1, 0, 9.6, -1.9, 1.9);
  X.stroke();
  X.fillStyle = "#fff";
  X.beginPath();
  X.arc(-10, 4, 3.6, 0, 7);
  X.fill();
}
/* --- Muzik: Jingle Bells + We Wish You A Merry Christmas (chiptune) --- */
const XSG = [];
(function () {
  let s = 0;
  const A = (n, l) => {
      XSG[s] = [n + 12, l];
      s += l;
    },
    E = 64,
    G = 67,
    Cn = 60,
    Dn = 62,
    Fn = 65,
    Bn = 71,
    An = 69;
  [
    [E, 4],
    [E, 4],
    [E, 8],
    [E, 4],
    [E, 4],
    [E, 8],
    [E, 4],
    [G, 4],
    [Cn, 6],
    [Dn, 2],
    [E, 16],
    [Fn, 4],
    [Fn, 4],
    [Fn, 6],
    [Fn, 2],
    [Fn, 4],
    [E, 4],
    [E, 4],
    [E, 2],
    [E, 2],
    [E, 4],
    [Dn, 4],
    [Dn, 4],
    [E, 4],
    [Dn, 8],
    [G, 8],
  ].forEach((a) => A(a[0], a[1]));
  const B = s;
  [
    [G, 4],
    [72, 4],
    [72, 2],
    [74, 2],
    [72, 2],
    [Bn, 2],
    [An, 4],
    [An, 4],
    [An, 4],
    [74, 4],
    [74, 2],
    [76, 2],
    [74, 2],
    [72, 2],
    [Bn, 4],
    [G, 4],
    [G, 4],
    [76, 4],
    [76, 2],
    [77, 2],
    [76, 2],
    [74, 2],
    [72, 4],
    [An, 4],
    [G, 2],
    [G, 2],
    [An, 4],
    [74, 4],
    [Bn, 4],
    [72, 12],
  ].forEach((a, i) => {
    XSG[s] = [a[0], a[1]];
    s += a[1];
  });
  XSG.len = Math.max(s, B) + 4;
})();
const XBS = [48, 48, 48, 48, 53, 48, 55, 55],
  XBW = [48, 53, 55, 48];
function xmPlay(md, s, t) {
  const i = s % XSG.len,
    sd = md ? 0.089 : 0.144,
    e = XSG[i];
  if (e) {
    const dur = Math.min(0.6, e[1] * sd * 0.92);
    mN(m2f(e[0]), t, dur, "square", md ? 0.11 : 0.09);
    if (md) mN(m2f(e[0] - 12), t, dur * 0.8, "sawtooth", 0.07);
  }
  const bar = ((i / 16) | 0) % 8,
    q = i % 16;
  if (i < 128) {
    if (q == 0 || q == 8) mN(m2f(XBS[bar] - 12), t, 0.3, "triangle", 0.45);
    if (md && q % 4 == 0) mK(t);
  } else {
    const k = i - 132;
    if (k >= 0) {
      const j = k % 12,
        ch = XBW[((k / 12) | 0) % 4];
      if (j == 0) mN(m2f(ch - 12), t, 0.45, "triangle", 0.45);
      if (j == 4 || j == 8) mN(m2f(ch), t, 0.12, "square", 0.04);
      if (md && j % 4 == 0) mK(t);
    }
  }
  if (i % 4 == 0) {
    mH(t, 0.05, md ? 0.09 : 0.05);
    mN(m2f(100 + (i % 8 ? 2 : 0)), t, 0.07, "sine", 0.03);
  } else if (md && i % 2 == 0) mH(t, 0.03, 0.06);
}

/* --- Menu & skrin Event --- */
function xmOpen() {
  ia();
  tab = 7;
  st = "sel";
  tone(784, 0.12, "triangle", 0.18);
  setTimeout(() => tone(988, 0.12, "triangle", 0.18), 110);
  setTimeout(() => tone(1175, 0.2, "triangle", 0.18), 220);
}
function xmBtn() {
  const x = 660,
    y = 440,
    w = 300,
    h = 66,
    t = performance.now() / 1000;
  X.save();
  X.beginPath();
  X.rect(x, y, w, h);
  X.clip();
  X.fillStyle = "#b71c1c";
  X.fillRect(x, y, w, h);
  X.fillStyle = "#1b7a2e";
  for (let i = -h; i < w; i += 40) {
    X.beginPath();
    X.moveTo(x + i, y + h);
    X.lineTo(x + i + 20, y + h);
    X.lineTo(x + i + 20 + h, y);
    X.lineTo(x + i + h, y);
    X.closePath();
    X.fill();
  }
  X.fillStyle = "rgba(0,0,0,.28)";
  X.fillRect(x, y, w, h);
  X.restore();
  X.strokeStyle = "#ffd54f";
  X.lineWidth = 3;
  X.strokeRect(x, y, w, h);
  for (let i = 0; i < 14; i++) {
    X.fillStyle = XCOL[(i + ((t * 3) | 0)) % 5];
    X.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4 + i);
    X.beginPath();
    X.arc(x + 10 + (i * (w - 20)) / 13, y, 3, 0, 7);
    X.fill();
  }
  X.globalAlpha = 1;
  txt("🎄 Event Krismas (5 Misi Khas)", x + w / 2, y + 31, 17, "#fff");
  txt("Jejak kaki • ais licin • bola salji ❄️ • kekunci X", x + w / 2, y + 53, 10, "#ffe082", "center", "normal");
}
function xmSel() {
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.fillStyle = "rgba(8,16,40,.93)";
  X.fillRect(0, 0, W, H);
  const t = performance.now() / 1000;
  XSN.forEach((s) => {
    X.globalAlpha = 0.5;
    X.fillStyle = "#fff";
    X.beginPath();
    X.arc((s.x + Math.sin(t * 0.6 + s.p) * 14) % W, (s.y + t * s.v * 0.6) % H, s.r, 0, 7);
    X.fill();
  });
  X.globalAlpha = 1;
  txt("🎄 EVENT KHAS: MISI MALAM KRISMAS", W / 2, 100, 38, "#ffd54f");
  txt(
    "Cikgu Salmah pakai topi Santa • Jejak kaki dalam salji (6s) • Laluan Ais Licin • F: Bola Salji Beku ❄️",
    W / 2,
    140,
    15,
    "#b3e5fc",
    "center",
    "normal",
  );
  txt(
    "Kemajuan Event: " +
      XV.d.filter(Boolean).length +
      "/5 misi  •  Disimpan automatik" +
      (XV.d.every(Boolean) ? "  •  🎅 SANTA LEGENDA!" : ""),
    W / 2,
    168,
    15,
    "#ffcc80",
    "center",
    "normal",
  );
  const XIDS = [38, 39, 40, 70, 71];
  for (let j = 0; j < 5; j++) {
    const i = XIDS[j],
      v = LV[i],
      x = 48 + j * 184,
      y = 210,
      d = XV.d[j];
    rr(x, y, 170, 240, "#1c2b4a");
    X.strokeStyle = d ? "#69f0ae" : "#ff5252";
    X.lineWidth = 3;
    X.strokeRect(x, y, 170, 240);
    X.fillStyle = XCOL[(j + ((t * 2) | 0)) % 5];
    for (let k = 0; k < 8; k++) {
      X.beginPath();
      X.arc(x + 10 + k * 21, y, 3, 0, 7);
      X.fill();
    }
    txt("MISI " + (j + 1), x + 85, y + 32, 17, "#ffd54f");
    X.font = "56px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    X.fillText(v.ic, x + 85, y + 105);
    txt(v.n, x + 85, y + 146, v.n.length > 18 ? 12 : 15, "#fff");
    txt(d ? "✅ TAMAT" : "▶ MAIN", x + 85, y + 205, 15, d ? "#69f0ae" : "#fff");
  }
  rr(40, 40, 130, 40, "rgba(255,255,255,.15)");
  txt("◀ Menu", 105, 67, 18);
  txt("Tekan 1-5 untuk pilih misi • Esc: kembali", W / 2, 490, 15, "#90a4ae", "center", "normal");
}
function xmSelClick(x, y) {
  if (x > 40 && x < 170 && y > 40 && y < 80) {
    st = "menu";
    return;
  }
  const XIDS = [38, 39, 40, 70, 71];
  for (let j = 0; j < 5; j++)
    if (x > 48 + j * 184 && x < 218 + j * 184 && y > 210 && y < 450) {
      startLevel(XIDS[j]);
      return;
    }
}
function xmSelKey(k) {
  const XIDS = [38, 39, 40, 70, 71];
  if (k >= "1" && k <= "5") startLevel(XIDS[k - 1]);
}
