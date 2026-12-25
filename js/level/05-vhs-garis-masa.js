/* ===== V14: LEVEL RAHSIA "FAIL_HILANG_1998.DAT" (VHS Found Footage) ===== */
const vR = (a) => ({ x: a[0], y: a[1], w: a[2], h: a[3], c: a[4] || "#8a8a8a", n: a[5] || "" });
const VWl = [
  [20, 40, 960, 12],
  [20, 648, 960, 12],
  [20, 40, 12, 620],
  [968, 40, 12, 620],
  [314, 52, 12, 228],
  [534, 52, 12, 228],
  [794, 52, 12, 228],
  [20, 280, 130, 12],
  [210, 280, 190, 12],
  [460, 280, 180, 12],
  [700, 280, 160, 12],
  [920, 280, 60, 12],
  [20, 388, 130, 12],
  [210, 388, 270, 12],
  [540, 388, 260, 12],
  [860, 388, 120, 12],
  [354, 400, 12, 248],
  [674, 400, 12, 248],
].map(vR);
const VFu = [
  [100, 54, 120, 10, "#2f2f2f", "Papan Hitam"],
  [60, 110, 60, 24, "#6a6a6a", "Meja Lama"],
  [60, 170, 60, 24, "#6a6a6a", "Meja Lama"],
  [150, 110, 60, 24, "#6a6a6a", "Meja Lama"],
  [150, 170, 60, 24, "#6a6a6a", "Meja Lama"],
  [240, 110, 60, 24, "#6a6a6a", "Meja Lama"],
  [240, 170, 60, 24, "#6a6a6a", "Meja Lama"],
  [340, 70, 70, 50, "#5d5346", "Kotak Lama"],
  [440, 70, 80, 40, "#5d5346", "Kotak Lama"],
  [340, 180, 50, 60, "#4a4a4a", "Rak Besi"],
  [480, 190, 40, 70, "#4a4a4a", "Rak Besi"],
  [640, 60, 90, 36, "#3a3a3a", "TV & Pemain Video Lama"],
  [570, 170, 50, 20, "#555", "Kerusi"],
  [700, 170, 50, 20, "#555", "Kerusi"],
  [570, 225, 50, 20, "#555", "Kerusi"],
  [700, 225, 50, 20, "#555", "Kerusi"],
  [830, 100, 60, 24, "#6a6a6a", "Meja Lama"],
  [900, 100, 50, 24, "#6a6a6a", "Meja Lama"],
  [830, 170, 60, 24, "#6a6a6a", "Meja Lama"],
  [900, 170, 50, 24, "#6a6a6a", "Meja Lama"],
  [60, 450, 100, 40, "#5a5a5a", "Meja Guru"],
  [200, 450, 100, 40, "#5a5a5a", "Meja Guru"],
  [60, 560, 100, 40, "#5a5a5a", "Meja Guru"],
  [200, 560, 100, 40, "#5a5a5a", "Meja Guru"],
  [300, 410, 40, 90, "#444", "Almari Fail"],
  [390, 440, 60, 24, "#6a6a6a", "Meja Lama"],
  [390, 510, 60, 24, "#6a6a6a", "Meja Lama"],
  [390, 580, 60, 24, "#6a6a6a", "Meja Lama"],
  [600, 440, 60, 24, "#6a6a6a", "Meja Lama"],
  [600, 510, 60, 24, "#6a6a6a", "Meja Lama"],
  [600, 580, 60, 24, "#6a6a6a", "Meja Lama"],
  [700, 420, 80, 50, "#5d5346", "Kotak Lama"],
  [880, 420, 70, 50, "#5d5346", "Kotak Lama"],
  [700, 580, 60, 50, "#4a4a4a", "Rak Besi"],
  [900, 560, 50, 70, "#4a4a4a", "Rak Besi"],
].map(vR);
const VS = VWl.concat(VFu),
  VTV = VFu.find((f) => /TV/.test(f.n));
const VRM = [
  [32, 52, 282, 228, "KELAS LAMA A"],
  [326, 52, 208, 228, "BILIK STOR"],
  [546, 52, 248, 228, "BILIK TAYANGAN"],
  [806, 52, 162, 228, "KELAS LAMA B"],
  [32, 292, 936, 96, "KORIDOR"],
  [32, 400, 322, 248, "BILIK GURU LAMA"],
  [366, 400, 308, 248, "KELAS LAMA C"],
  [686, 400, 282, 248, "STOR BELAKANG"],
];
const VWP = [
  [100, 340],
  [300, 340],
  [500, 340],
  [700, 340],
  [900, 340],
  [180, 240],
  [430, 230],
  [670, 235],
  [180, 520],
  [520, 450],
  [800, 520],
  [430, 230],
  [900, 200],
];
const VBL = new Uint8Array(7000);
for (let j = 0; j < 70; j++)
  for (let i = 0; i < 100; i++) {
    const x = i * 10 + 5,
      y = j * 10 + 5;
    VBL[j * 100 + i] = VS.some((r) => x > r.x - 9 && x < r.x + r.w + 9 && y > r.y - 9 && y < r.y + r.h + 9) ? 1 : 0;
  }
const vhit = (x, y, m = 9) => VS.some((r) => x > r.x - m && x < r.x + r.w + m && y > r.y - m && y < r.y + r.h + m);
const vlos = (ax, ay, bx, by) => {
  const n = Math.ceil(D(bx - ax, by - ay) / 6);
  for (let i = 1; i < n; i++) {
    const t = i / n,
      x = ax + (bx - ax) * t,
      y = ay + (by - ay) * t;
    if (VS.some((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h)) return false;
  }
  return true;
};
const vnr = (r, m) => D(Math.max(r.x - V.x, 0, V.x - r.x - r.w), Math.max(r.y - V.y, 0, V.y - r.y - r.h)) < m;
const vh = (n) =>
  /Rak|Almari/.test(n)
    ? 60
    : /TV/.test(n)
      ? 34
      : /Kotak/.test(n)
        ? 32
        : /Papan/.test(n)
          ? 44
          : /Kerusi/.test(n)
            ? 22
            : 26;
function vPath(sx, sy, tx, ty) {
  const gi = (x, y) => cl((y / 10) | 0, 0, 69) * 100 + cl((x / 10) | 0, 0, 99),
    s = gi(sx, sy);
  let t = gi(tx, ty);
  if (VBL[t]) {
    let b = -1,
      bd = 1e9;
    for (let i = 0; i < 7000; i++)
      if (!VBL[i]) {
        const d = D((i % 100) * 10 + 5 - tx, ((i / 100) | 0) * 10 + 5 - ty);
        if (d < bd) {
          bd = d;
          b = i;
        }
      }
    t = b;
  }
  const pv = new Int16Array(7000).fill(-1),
    q = [s];
  pv[s] = s;
  let h = 0;
  while (h < q.length) {
    const c = q[h++];
    if (c == t) break;
    const cx = c % 100,
      cy = (c / 100) | 0;
    for (let dx = -1; dx <= 1; dx++)
      for (let dy = -1; dy <= 1; dy++) {
        if (!dx && !dy) continue;
        const nx = cx + dx,
          ny = cy + dy;
        if (nx < 0 || ny < 0 || nx > 99 || ny > 69) continue;
        const n = ny * 100 + nx;
        if (pv[n] >= 0 || VBL[n]) continue;
        if (dx && dy && (VBL[cy * 100 + nx] || VBL[ny * 100 + cx])) continue;
        pv[n] = c;
        q.push(n);
      }
  }
  if (pv[t] < 0) return [];
  const o = [];
  let c = t;
  while (c != s) {
    o.push({ x: (c % 100) * 10 + 5, y: ((c / 100) | 0) * 10 + 5 });
    c = pv[c];
  }
  return o.reverse();
}
let V = { cam: 1, pause: false },
  VA = null,
  CA = null,
  VNB = null,
  VSP = null,
  vdr = null,
  vC2 = null,
  ct = 0;
const VI = {};
const vt = (t, x, y, s, c, a) => {
  X.font = "bold " + s + "px monospace";
  X.textAlign = a || "left";
  X.fillStyle = c || "#fff";
  X.fillText(t, x, y);
};
const vMsg = (t) => {
  V.msg = t;
  V.mt = 3.2;
};
/* --- audio --- */
function vNB() {
  if (!VNB && AC) {
    const n = (AC.sampleRate * 2) | 0;
    VNB = AC.createBuffer(1, n, AC.sampleRate);
    const a = VNB.getChannelData(0);
    for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1;
  }
  return VNB;
}
function vAud(on) {
  ia();
  if (!AC) return;
  if (on && !VA) {
    const vg = AC.createGain(),
      o1 = AC.createOscillator(),
      o2 = AC.createOscillator(),
      bf = AC.createBiquadFilter(),
      bg = AC.createGain(),
      ns = AC.createBufferSource(),
      nf = AC.createBiquadFilter(),
      ng = AC.createGain(),
      lf = AC.createOscillator(),
      lg = AC.createGain();
    o1.type = "sawtooth";
    o1.frequency.value = 41.2;
    o2.type = "square";
    o2.frequency.value = 43.9;
    bf.type = "lowpass";
    bf.frequency.value = 150;
    bg.gain.value = 0.16;
    lf.frequency.value = 0.15;
    lg.gain.value = 0.05;
    lf.connect(lg);
    lg.connect(bg.gain);
    o1.connect(bf);
    o2.connect(bf);
    bf.connect(bg);
    bg.connect(vg);
    ns.buffer = vNB();
    ns.loop = true;
    nf.type = "lowpass";
    nf.frequency.value = 900;
    ns.connect(nf);
    nf.connect(ng);
    ng.gain.value = 0.05;
    ng.connect(vg);
    vg.gain.value = 1;
    vg.connect(AMBG || AC.destination);
    o1.start();
    o2.start();
    lf.start();
    ns.start();
    VA = {
      vg,
      ng,
      stop() {
        vg.gain.setTargetAtTime(0, AC.currentTime, 0.15);
        setTimeout(() => {
          try {
            o1.stop();
            o2.stop();
            lf.stop();
            ns.stop();
            vg.disconnect();
          } catch (e) {}
        }, 900);
      },
    };
  } else if (!on && VA) {
    VA.stop();
    VA = null;
  }
}
function cAud(on) {
  ia();
  if (!AC) return;
  if (on && !CA) {
    const g = AC.createGain(),
      ns = AC.createBufferSource(),
      bp = AC.createBiquadFilter(),
      ng = AC.createGain(),
      h = AC.createOscillator(),
      hg = AC.createGain(),
      b = AC.createOscillator(),
      bgn = AC.createGain();
    ns.buffer = vNB();
    ns.loop = true;
    bp.type = "bandpass";
    bp.frequency.value = 2500;
    ns.connect(bp);
    bp.connect(ng);
    ng.gain.value = 0.05;
    ng.connect(g);
    h.frequency.value = 60;
    hg.gain.value = 0.05;
    h.connect(hg);
    hg.connect(g);
    b.type = "sine";
    b.frequency.value = 1000;
    bgn.gain.value = 0;
    b.connect(bgn);
    bgn.connect(g);
    g.gain.value = 1;
    g.connect(AMBG || AC.destination);
    ns.start();
    h.start();
    b.start();
    CA = {
      ng,
      bgn,
      stop() {
        g.gain.setTargetAtTime(0, AC.currentTime, 0.1);
        setTimeout(() => {
          try {
            ns.stop();
            h.stop();
            b.stop();
            g.disconnect();
          } catch (e) {}
        }, 600);
      },
    };
  } else if (!on && CA) {
    CA.stop();
    CA = null;
  }
}
/* --- sprite --- */
function vEImg(a) {
  const k = a ? 1 : 0;
  if (VI[k]) return VI[k];
  const cv = document.createElement("canvas");
  cv.width = 64;
  cv.height = 128;
  const q = cv.getContext("2d");
  q.fillStyle = "rgba(0,0,0,.5)";
  q.beginPath();
  q.ellipse(32, 124, 20, 4, 0, 0, 7);
  q.fill();
  q.fillStyle = "#070707";
  q.fillRect(21, 92, 9, 32);
  q.fillRect(34, 92, 9, 32);
  q.fillRect(13, 50, 38, 50);
  q.fillRect(6, 52, 9, 38);
  q.fillRect(49, 52, 9, 38);
  q.fillStyle = "#cfcfcf";
  q.fillRect(6, 86, 9, 8);
  q.fillRect(49, 86, 9, 8);
  q.fillRect(28, 44, 8, 8);
  q.strokeStyle = "#999";
  q.lineWidth = 2;
  q.beginPath();
  q.moveTo(54, 90);
  q.lineTo(61, 28);
  q.stroke();
  q.fillStyle = "#000";
  q.beginPath();
  q.ellipse(32, 34, 19, 24, 0, 0, 7);
  q.fill();
  q.fillRect(13, 34, 8, 46);
  q.fillRect(43, 34, 8, 46);
  q.fillStyle = "#d4d4d4";
  q.beginPath();
  q.ellipse(32, 37, 13, 16, 0, 0, 7);
  q.fill();
  q.fillStyle = "#000";
  q.beginPath();
  q.ellipse(26, 36, 5, 6, 0, 0, 7);
  q.ellipse(38, 36, 5, 6, 0, 0, 7);
  q.fill();
  for (const ex of [26, 38]) {
    const g = q.createRadialGradient(ex, 36, 0, ex, 36, a ? 13 : 9);
    g.addColorStop(0, "#fff");
    g.addColorStop(0.4, "rgba(255,255,255,.7)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    q.fillStyle = g;
    q.beginPath();
    q.arc(ex, 36, a ? 13 : 9, 0, 7);
    q.fill();
  }
  q.fillStyle = "#000";
  q.beginPath();
  q.ellipse(32, 47, a ? 5 : 3, a ? 8 : 1.5, 0, 0, 7);
  q.fill();
  return (VI[k] = cv);
}
function vTImg() {
  if (VI.t) return VI.t;
  const cv = document.createElement("canvas");
  cv.width = 64;
  cv.height = 40;
  const q = cv.getContext("2d");
  const g = q.createRadialGradient(32, 20, 2, 32, 20, 32);
  g.addColorStop(0, "rgba(255,255,255,.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  q.fillStyle = g;
  q.fillRect(0, 0, 64, 40);
  q.fillStyle = "#c9c9c9";
  q.fillRect(8, 8, 48, 26);
  q.fillStyle = "#eee";
  q.fillRect(14, 10, 36, 9);
  q.fillStyle = "#333";
  q.beginPath();
  q.arc(22, 27, 4, 0, 7);
  q.arc(42, 27, 4, 0, 7);
  q.fill();
  q.fillStyle = "#e53935";
  q.fillRect(50, 10, 4, 3);
  return (VI.t = cv);
}
/* --- mula / tamat --- */
/* ===== V15: MISI VHS TAMBAHAN ===== */
const vTg = (n) => VFu.find((f) => f.n == n);
let VP = 0;
try {
  VP = Math.max(+localStorage.getItem("pcgVhsM") || 0, localStorage.getItem("pcgVhs") ? 1 : 0);
} catch (e) {}
const vProg = (n) => {
  if (n > VP) {
    VP = Math.min(5, n);
    try {
      localStorage.setItem("pcgVhsM", VP);
    } catch (e) {}
  }
};
const VM = [
  {
    n: "Pita VHS Rosak",
    d: "Kumpul 3 pita & masukkan ke TV di Bilik Tayangan",
    item: "Pita VHS Rosak",
    ic: "📼",
    cnt: 3,
    hs: "TV",
    verb: "Masukkan pita ke Pemain Video",
    tl: "Pemain Video & TV Lama",
    done: "pita dimasukkan.",
    empty: "Pemain video kosong... cari pita VHS",
    tg: VTV,
    pts: [
      [270, 232],
      [430, 162],
      [520, 542],
    ],
    sp: 1,
    tp: 1,
    sr: 1,
    ex: 900,
    i1: "Kumpul 3 Pita VHS Rosak di kelas lama & bilik stor,",
    i2: "masukkan ke TV di Bilik Tayangan. Jangan biar ENTITY_SALMAH tangkap awak!",
  },
  {
    n: "Fius Padam",
    d: "Cari 4 fius & pasang di panel Almari Fail (Bilik Guru Lama)",
    item: "Fius",
    ic: "🔌",
    cnt: 4,
    hs: "Panel",
    verb: "Pasang fius pada panel",
    tl: "Panel Fius (Almari Fail)",
    done: "fius dipasang.",
    empty: "Panel kosong... cari fius",
    tg: vTg("Almari Fail"),
    pts: [
      [110, 240],
      [430, 230],
      [900, 230],
      [520, 520],
    ],
    sp: 1.12,
    tp: 0.9,
    sr: 1,
    ex: 900,
    i1: "Bekalan elektrik sekolah terputus! Cari 4 Fius di merata tempat,",
    i2: "pasang di panel Almari Fail, Bilik Guru Lama. Entiti makin laju...",
    win: "Lampu menyala sekejap... lalu padam semula.",
  },
  {
    n: "Bateri Radio",
    d: "Cari 3 bateri & letak pada radio tua di Papan Hitam (Kelas A)",
    item: "Bateri",
    ic: "🔋",
    cnt: 3,
    hs: "Radio",
    verb: "Letak bateri pada radio",
    tl: "Radio Tua (Papan Hitam)",
    done: "bateri dipasang.",
    empty: "Radio senyap... cari bateri",
    tg: vTg("Papan Hitam"),
    pts: [
      [820, 520],
      [180, 520],
      [660, 230],
    ],
    sp: 1.2,
    tp: 0.8,
    sr: 1.1,
    ex: 300,
    i1: "Sebuah radio tua di Kelas Lama A perlukan 3 Bateri.",
    i2: "Dengar suara statik itu... ia memanggil nama awak. Entiti lebih agresif!",
    win: 'Radio berbunyi: "...dia sentiasa memerhati awak..."',
  },
  {
    n: "Foto Kelas 1998",
    d: "Kumpul 5 keping foto & letak di Album (Rak Besi, Stor Belakang)",
    item: "Foto Kelas 1998",
    ic: "🖼️",
    cnt: 5,
    hs: "Album",
    verb: "Letak foto dalam Album",
    tl: "Album Kelas (Rak Besi)",
    done: "foto disimpan.",
    empty: "Album kosong... cari foto",
    tg: vTg("Rak Besi") && VFu.find((f) => f.n == "Rak Besi" && f.x == 700),
    pts: [
      [100, 240],
      [430, 230],
      [870, 235],
      [250, 520],
      [830, 500],
    ],
    sp: 1.25,
    tp: 0.75,
    sr: 1.15,
    ex: 520,
    i1: "Lima keping Foto Kelas 1998 bertaburan di seluruh bangunan.",
    i2: "Letak semuanya dalam Album di Stor Belakang. Setiap muka dalam foto... menoleh.",
    win: "Dalam foto itu... ada satu muka tambahan di belakang awak.",
  },
  {
    n: "Larian Terakhir",
    d: "Ambil 2 Kunci & LARI ke Pintu Keluar hujung Koridor",
    item: "Kunci Pintu",
    ic: "🗝️",
    cnt: 2,
    hs: "Pintu",
    verb: "Buka Pintu Keluar",
    tl: "Pintu Keluar Sekolah",
    done: "kunci digunakan.",
    empty: "Pintu berkunci... cari 2 kunci",
    tg: { x: 918, y: 300, w: 48, h: 80, n: "" },
    pts: [
      [180, 520],
      [830, 500],
    ],
    sp: 1.4,
    tp: 0.55,
    sr: 1.3,
    ex: 520,
    i1: "Pintu keluar terkunci dari luar. Ambil 2 Kunci, kemudian LARI",
    i2: "ke pintu di hujung Koridor. ENTITY_SALMAH sudah tahu awak di sini!",
    win: "Pintu terbuka... awak berjaya lari. Buat masa ini.",
  },
];
function vWin() {
  vProg(V.m + 2);
  vAud(false);
  V.cm = V.m;
  st = "vhsc";
  ct = 0;
  cAud(true);
}
function vBack() {
  if (st == "vhsx" || st == "vhst") {
    vMenu();
    return;
  }
  if (st == "vhsf") {
    tlFinish();
    return;
  }
  if (st == "vhsc") {
    ct = Math.max(ct, 11.4);
    return;
  }
  try {
    document.exitPointerLock();
  } catch (e) {}
  vExit();
}
function vXb() {
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.fillStyle = "rgba(0,0,0,.65)";
  X.fillRect(W / 2 - 70, 12, 140, 30);
  X.strokeStyle = "#ff5252";
  X.lineWidth = 2;
  X.strokeRect(W / 2 - 70, 12, 140, 30);
  vt(st == "vhsc" ? "⏭ LANGKAU" : "✕ KELUAR", W / 2, 33, 15, "#fff", "center");
}
function vMenu() {
  vAud(false);
  cAud(false);
  V = {
    cam: 1,
    t: 0,
    fl: 0,
    gl: 0,
    pr: 0,
    mt: 0,
    intro: 0,
    have: 0,
    ins: 0,
    tapes: [],
    M: VM[0],
    m: 0,
    msg: "",
    e: { x: 0, y: 0 },
  };
  st = "vhsm";
}
function vPick(i) {
  if (i <= VP && i < VM.length) vStart(i);
}
function vMenuDraw(dt) {
  V.t += dt;
  X.fillStyle = "#050505";
  X.fillRect(0, 0, W, H);
  vt("FAIL_HILANG_1998.DAT", W / 2, 100, 34, "#ff5252", "center");
  vt("PILIH MISI REKAMAN", W / 2, 140, 18, "#ddd", "center");
  VM.forEach((m, i) => {
    const y = 170 + i * 84,
      ok = i <= VP;
    X.fillStyle = ok ? "rgba(255,255,255,.1)" : "rgba(255,255,255,.04)";
    X.fillRect(160, y, 680, 72);
    vt((ok ? "" : "🔒 ") + "MISI " + (i + 1) + ": " + m.n, 190, y + 30, 22, ok ? "#fff" : "#555");
    vt(ok ? m.d : "Tamatkan misi sebelumnya untuk buka", 190, y + 55, 13, ok ? "#aaa" : "#444");
  });
  vt("[1-5] atau klik untuk pilih  •  [Esc] Keluar", W / 2, H - 22, 13, "#888", "center");
  vFx(0);
  drawAch();
}
function vWinDraw(dt) {
  V.wt += dt;
  V.t += dt;
  X.fillStyle = "#000";
  X.fillRect(0, 0, W, H);
  vt("MISI " + (V.m + 1) + " SELESAI", W / 2, H / 2 - 30, 44, "#4caf50", "center");
  vt(V.M.win || "", W / 2, H / 2 + 20, 18, "#ddd", "center");
  vt(
    V.m < 4 ? "Misi " + (V.m + 2) + " dibuka..." : "Semua misi rekaman tamat 📼",
    W / 2,
    H / 2 + 64,
    16,
    "#ffd54f",
    "center",
  );
  vFx(0);
  drawAch();
  if (V.wt > 5) vMenu();
}

function vStart(m) {
  m = m | 0;
  const M = VM[m];
  ia();
  V = {
    cam: 1,
    pause: false,
    x: 60,
    y: 340,
    va: 0,
    have: 0,
    ins: 0,
    t: 0,
    fl: 0,
    gl: 0,
    lf: 1,
    msg: "",
    mt: 0,
    intro: 8,
    dies: 0,
    grace: 3,
    hb: 0,
    jt: 0,
    moving: false,
    M,
    m,
    tapes: M.pts.map((p) => ({ x: p[0], y: p[1], got: 0 })),
    e: { x: M.ex, y: 340, pth: [], st: "patrol", lost: 0, rp: 0, tt: 8, vis: false },
  };
  st = "vhs";
  vAud(true);
  vMsg(M.ic + " Cari " + M.cnt + " " + M.item + "...");
}
function vExit() {
  vAud(false);
  cAud(false);
  st = "menu";
  try {
    document.exitPointerLock();
  } catch (e) {}
}
function vCamNext() {
  if (V.cam) {
    V.cam = 0;
    V.zm = 0;
    vMsg("🗺️ Kamera: Atas-Bawah (peta penuh)");
  } else if (!V.zm) {
    V.zm = 1;
    vMsg("🎥 Kamera: Ikut Pemain");
  } else {
    V.cam = 0;
    V.zm = 0;
    vMsg("🗺️ Kamera: Atas-Bawah (peta penuh)");
  }
}
function vAct() {
  if (st != "vhs" || V.pause) return;
  const a = V.act;
  if (a) a.f();
}
function vCaught() {
  st = "vhsd";
  V.jt = 0;
  V.dies++;
  scream();
  nz(1.4, 0.5, 2200);
  tone(900, 1.3, "sawtooth", 0.35, 50);
  shk = 0;
}
function vResp() {
  V.x = 60;
  V.y = 340;
  V.va = 0;
  const E = V.e;
  E.x = 900;
  E.y = 340;
  E.pth = [];
  E.st = "patrol";
  E.tt = 9;
  V.grace = 3.5;
  st = "vhs";
  vMsg("Entiti itu... hilang. Teruskan mencari.");
}
/* --- logik --- */
function vMove(dt) {
  const run = K.shift || tcRun,
    sp = run ? 135 : 85;
  let mx = 0,
    my = 0;
  if (V.cam) {
    const ro =
        (K.d || K.arrowright ? 1 : 0) - (K.a || K.arrowleft ? 1 : 0) + (Math.abs(jx) > 0.2 ? jx : 0) + (tR - tL) + gx,
      f = (K.w || K.arrowup ? 1 : 0) - (K.s || K.arrowdown ? 1 : 0) - (Math.abs(jy) > 0.2 ? jy : 0) - gy,
      sf = (K.x ? 1 : 0) - (K.z ? 1 : 0);
    V.va += ro * 2.4 * dt;
    const c = Math.cos(V.va),
      s = Math.sin(V.va);
    mx = c * f - s * sf;
    my = s * f + c * sf;
  } else {
    mx = (K.d || K.arrowright ? 1 : 0) - (K.a || K.arrowleft ? 1 : 0) + (Math.abs(jx) > 0.2 ? jx : 0) + gx;
    my = (K.s || K.arrowdown ? 1 : 0) - (K.w || K.arrowup ? 1 : 0) + (Math.abs(jy) > 0.2 ? jy : 0) + gy;
    if (mx || my) V.va = Math.atan2(my, mx);
  }
  const m = D(mx, my);
  if (m > 1) {
    mx /= m;
    my /= m;
  }
  const nx = V.x + mx * sp * dt,
    ny = V.y + my * sp * dt;
  if (!vhit(nx, V.y)) V.x = nx;
  if (!vhit(V.x, ny)) V.y = ny;
  V.moving = m > 0.05;
}
function vEnt(dt) {
  const E = V.e,
    d = D(E.x - V.x, E.y - V.y),
    inV = Math.abs(ad(Math.atan2(E.y - V.y, E.x - V.x), V.va)) < FOV / 2 + 0.12 && d < 520 && vlos(V.x, V.y, E.x, E.y);
  E.vis = inV;
  if (V.grace > 0) V.grace -= dt;
  const sees = d < 240 * V.M.sr && vlos(E.x, E.y, V.x, V.y);
  if (sees && V.grace <= 0) {
    E.st = "chase";
    E.lost = 0;
  } else if (E.st == "chase") {
    E.lost += dt;
    if (E.lost > 5) E.st = "patrol";
  }
  E.rp -= dt;
  if (E.st == "chase") {
    if (E.rp <= 0) {
      E.pth = vPath(E.x, E.y, V.x, V.y);
      E.rp = 0.35;
    }
  } else if (!E.pth.length) {
    const w = VWP[(Math.random() * VWP.length) | 0];
    E.pth = vPath(E.x, E.y, w[0], w[1]);
  }
  const sp = (E.st == "chase" ? 102 : 52) * V.M.sp * (inV && d > 60 ? 0.45 : 1);
  if (E.pth.length) {
    const n = E.pth[0],
      dx = n.x - E.x,
      dy = n.y - E.y,
      dd = D(dx, dy);
    if (dd < 4) E.pth.shift();
    else {
      const m = Math.min(dd, sp * dt);
      E.x += (dx / dd) * m;
      E.y += (dy / dd) * m;
    }
  }
  E.tt -= dt;
  if (E.tt <= 0 && !inV && d > 130 && V.grace <= 0) {
    for (let k = 0; k < 40; k++) {
      const a = V.va + Math.PI + (Math.random() - 0.5) * 2.6,
        r = 95 + Math.random() * 70,
        x = V.x + Math.cos(a) * r,
        y = V.y + Math.sin(a) * r;
      if (x < 40 || x > 960 || y < 56 || y > 644 || vhit(x, y, 12)) continue;
      E.x = x;
      E.y = y;
      E.pth = [];
      E.tt = (7 + Math.random() * 7) * V.M.tp;
      V.fl = 0.5;
      V.gl = 0.5;
      tone(55, 0.5, "sawtooth", 0.3, 28);
      nz(0.35, 0.3, 700);
      break;
    }
    E.tt = Math.min(E.tt, 1.5);
  }
  if (d < 18 && V.grace <= 0) vCaught();
  const pr = cl(1 - d / 300, 0, 1);
  V.hb -= dt;
  if (pr > 0.25 && V.hb <= 0) {
    V.hb = 0.9 - pr * 0.5;
    tone(55, 0.12, "sine", 0.3);
  }
  return pr;
}
function vUpd(dt) {
  V.t += dt;
  if (V.mt > 0) V.mt -= dt;
  if (V.intro > 0) V.intro -= dt;
  V.lf = 0.82 + 0.18 * Math.sin(V.t * 3) - (Math.random() < 0.05 ? 0.4 * Math.random() : 0);
  vMove(dt);
  const pr = vEnt(dt);
  let a = null;
  const M = V.M;
  V.tapes.forEach((p, i) => {
    if (!p.got && D(p.x - V.x, p.y - V.y) < 36)
      a = {
        l: "[E] Ambil " + M.item + " " + M.ic,
        f: () => {
          p.got = 1;
          V.have++;
          tone(880, 0.15, "triangle", 0.2, 1320);
          nz(0.15, 0.2, 3000);
          vMsg(M.ic + " " + M.item + " " + V.have + "/" + M.cnt + " dijumpai!");
        },
      };
  });
  if (!a && (V.m < 4 || V.have >= M.cnt) && vnr(M.tg, 42))
    a = {
      l: V.have > V.ins ? "[E] " + M.verb + " (" + (V.have - V.ins) + ")" : M.tl + " (" + V.ins + "/" + M.cnt + ")",
      f: () => {
        if (V.have > V.ins) {
          V.ins = V.have;
          tone(300, 0.2, "square", 0.15, 200);
          nz(0.3, 0.2, 1500);
          if (V.ins >= M.cnt) {
            if (V.m == 0) {
              vAud(false);
              tlChoice();
            } else vWin();
            return;
          }
          vMsg(M.ic + " " + V.ins + "/" + M.cnt + " " + M.done + " Cari yang lain!");
        } else vMsg(M.empty + " (" + V.have + "/" + M.cnt + ")");
      },
    };
  V.act = a;
  if (VA) {
    VA.vg.gain.value = musicOn ? 1 : 0;
    VA.ng.gain.value = 0.04 + 0.14 * pr;
  }
  V.pr = pr;
}
/* --- lukis FP --- */
function vFP() {
  const px = V.x,
    py = V.y,
    va = V.va,
    hz = H / 2,
    lf = V.lf,
    En = V.e;
  let g = X.createLinearGradient(0, 0, 0, hz);
  g.addColorStop(0, "#030303");
  g.addColorStop(1, "#2a1c1c");
  X.fillStyle = g;
  X.fillRect(0, 0, W, hz);
  g = X.createLinearGradient(0, hz, 0, H);
  g.addColorStop(0, "#2a1c1c");
  g.addColorStop(1, "#4c4c4c");
  X.fillStyle = g;
  X.fillRect(0, hz, W, hz);
  X.fillStyle = "rgba(0,0,0,.2)";
  for (let d = 36; d < 700; d += 36) X.fillRect(0, hz + (EYE * PD) / d, W, 1.5);
  const L = VS.map((r) => ({ r, h: r.n ? vh(r.n) : WH })),
    SP = [],
    bob = Math.sin(V.t * 4) * 2,
    addS = (x, y, img, wh, z) => {
      const dx = x - px,
        dy = y - py,
        rel = ad(Math.atan2(dy, dx), va),
        pp = Math.cos(rel) * D(dx, dy);
      if (Math.abs(rel) > FOV / 2 + 0.5 || pp < 6) return;
      const sx = W / 2 + Math.tan(rel) * PD,
        hh = (wh * PD) / pp,
        ww = (hh * img.width) / img.height;
      SP.push({ t: pp, img, x0: sx - ww / 2, w: ww, y: hz + ((EYE - (z || 0)) * PD) / pp - hh, h: hh });
    };
  addS(En.x, En.y, vEImg(En.st == "chase"), 69, 0);
  V.tapes.forEach((p) => {
    if (!p.got) addS(p.x, p.y, vTImg(), 16, 18 + bob);
  });
  const CO = Array.from({ length: NC }, () => []);
  SP.forEach((s) => {
    const a = Math.max(0, Math.floor(s.x0 / CW)),
      b = Math.min(NC - 1, Math.floor((s.x0 + s.w) / CW));
    for (let c = a; c <= b; c++) CO[c].push({ t: s.t, s });
  });
  for (let c = 0; c < NC; c++) {
    const th = Math.atan(((c + 0.5) * CW - W / 2) / PD),
      a = va + th,
      dx = Math.cos(a),
      dy = Math.sin(a),
      ct2 = Math.cos(th),
      Ec = CO[c],
      x = c * CW;
    for (const o of L) {
      const t = rayRect(px, py, dx, dy, o.r);
      if (t > 0) Ec.push({ t: t * ct2, o, sd: RS, hx: px + dx * t, hy: py + dy * t });
    }
    Ec.sort((p, q) => q.t - p.t);
    for (const e of Ec) {
      if (e.s) {
        const s = e.s,
          u0 = Math.max(0, (x - s.x0) / s.w),
          u1 = Math.min(1, (x + CW - s.x0) / s.w);
        if (u1 > u0) {
          if (s.img === vEImg(1) || s.img === vEImg(0)) {
            if (V.fl > 0 && Math.random() < 0.3) continue;
          }
          X.drawImage(
            s.img,
            u0 * s.img.width,
            0,
            (u1 - u0) * s.img.width,
            s.img.height,
            Math.max(x, s.x0),
            s.y,
            (u1 - u0) * s.w,
            s.h,
          );
        }
        continue;
      }
      const o = e.o,
        r = o.r,
        pp = Math.max(4, e.t),
        top = hz - ((o.h - EYE) * PD) / pp,
        bot = hz + (EYE * PD) / pp,
        ht = bot - top,
        u = e.sd ? e.hx - r.x : e.hy - r.y;
      let gv = o.h == WH && !r.n ? 128 : 96;
      if (/TV/.test(r.n)) gv = 60 + Math.random() * 150;
      else gv *= ((u / 24) | 0) & 1 ? 0.93 : 1;
      const m = Math.max(0.12, 1 - e.t / 520) * lf * (e.sd ? 0.78 : 1),
        fg = Math.min(0.75, e.t / 760),
        R = gv * m * (1 - fg) + 70 * fg * lf,
        G = gv * m * (1 - fg) + 26 * fg * lf;
      X.fillStyle = `rgb(${R | 0},${G | 0},${G | 0})`;
      X.fillRect(x, top, CW + 0.7, ht);
      if (!r.n) {
        X.fillStyle = "rgba(0,0,0,.2)";
        X.fillRect(x, top + ht * 0.72, CW + 0.7, ht * 0.28);
      } else {
        X.fillStyle = "rgba(255,255,255,.18)";
        X.fillRect(x, top, CW + 0.7, Math.max(2, ht * 0.05));
      }
    }
  }
}
/* --- lukis atas-bawah --- */
function vTop() {
  X.fillStyle = "#050505";
  X.fillRect(0, 0, W, H);
  X.save();
  if (V.zm) {
    const z = 1.8,
      cx = cl(V.x, W / 2 / z, W - W / 2 / z),
      cy = cl(V.y, H / 2 / z, H - H / 2 / z);
    X.translate(W / 2, H / 2);
    X.scale(z, z);
    X.translate(-cx, -cy);
  }
  VRM.forEach((r) => {
    X.fillStyle = "#1c1c1c";
    X.fillRect(r[0], r[1], r[2], r[3]);
    vt(r[4], r[0] + r[2] / 2, r[1] + r[3] - 8, 11, "#444", "center");
  });
  VFu.forEach((r) => {
    X.fillStyle = r.c;
    X.fillRect(r.x, r.y, r.w, r.h);
  });
  VWl.forEach((r) => {
    X.fillStyle = "#8a8a8a";
    X.fillRect(r.x, r.y, r.w, r.h);
  });
  V.tapes.forEach((p) => {
    if (p.got) return;
    const g = X.createRadialGradient(p.x, p.y, 1, p.x, p.y, 22);
    g.addColorStop(0, "rgba(255,255,255,.8)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    X.fillStyle = g;
    X.fillRect(p.x - 22, p.y - 22, 44, 44);
    X.drawImage(vTImg(), p.x - 12, p.y - 8, 24, 15);
  });
  if (V.m > 0 && (V.m < 4 || V.have >= V.M.cnt)) {
    const t = V.M.tg;
    X.strokeStyle = "rgba(255,255,255," + (0.4 + 0.3 * Math.sin(V.t * 5)) + ")";
    X.lineWidth = 2;
    X.strokeRect(t.x - 4, t.y - 4, t.w + 8, t.h + 8);
  }
  const E = V.e,
    d = D(E.x - V.x, E.y - V.y);
  if (d < 230 || E.vis) {
    X.save();
    X.translate(E.x, E.y);
    X.fillStyle = "#000";
    X.strokeStyle = "#ddd";
    X.lineWidth = 2;
    X.beginPath();
    X.arc(0, 0, 11, 0, 7);
    X.fill();
    X.stroke();
    X.fillStyle = "#fff";
    X.fillRect(-6, -5, 4, 4);
    X.fillRect(2, -5, 4, 4);
    X.restore();
  }
  X.save();
  X.translate(V.x, V.y);
  X.rotate(V.va);
  X.fillStyle = "rgba(255,255,255,.12)";
  X.beginPath();
  X.moveTo(0, 0);
  X.arc(0, 0, 70, -FOV / 2, FOV / 2);
  X.fill();
  X.fillStyle = "#fff";
  X.beginPath();
  X.moveTo(11, 0);
  X.lineTo(-8, -8);
  X.lineTo(-8, 8);
  X.fill();
  X.restore();
  const g = X.createRadialGradient(V.x, V.y, 40, V.x, V.y, 230);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,.97)");
  X.fillStyle = g;
  X.fillRect(0, 0, W, H);
  X.restore();
}
/* --- kesan VHS/CRT --- */
function vFx(pr) {
  if (!VSP) {
    const c = document.createElement("canvas");
    c.width = 1;
    c.height = 4;
    const q = c.getContext("2d");
    q.fillStyle = "rgba(0,0,0,.3)";
    q.fillRect(0, 2, 1, 2);
    VSP = X.createPattern(c, "repeat");
  }
  if (V.gl > 0 || Math.random() < 0.02 + pr * 0.05) {
    const y = Math.random() * H,
      h = 8 + Math.random() * 40;
    const k = C.width / W; /* mod Chromebook: kanvas lebih kecil */
    X.drawImage(C, 0, y * k, C.width, h * k, (Math.random() - 0.5) * (V.gl > 0 ? 70 : 24), y, W, h);
  }
  X.fillStyle = VSP;
  X.fillRect(0, 0, W, H);
  X.fillStyle = "rgba(255,255,255,.12)";
  for (let i = 0; i < 70 + pr * 160; i++) X.fillRect(Math.random() * W, Math.random() * H, Math.random() * 18 + 2, 1.5);
  const ry = ((V.t * 90) % (H + 120)) - 60;
  let g = X.createLinearGradient(0, ry - 40, 0, ry + 40);
  g.addColorStop(0, "rgba(255,255,255,0)");
  g.addColorStop(0.5, "rgba(255,255,255,.07)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  X.fillStyle = g;
  X.fillRect(0, ry - 40, W, 80);
  g = X.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.85);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, `rgba(20,0,0,${0.6 + pr * 0.25})`);
  X.fillStyle = g;
  X.fillRect(0, 0, W, H);
  X.fillStyle = `rgba(120,0,0,${0.05 + pr * 0.12})`;
  X.fillRect(0, 0, W, H);
  if (V.fl > 0) {
    X.fillStyle = `rgba(255,255,255,${V.fl * 0.6})`;
    X.fillRect(0, 0, W, H);
  }
}
function vHud() {
  const on = ((V.t * 1.6) | 0) % 2 == 0;
  vt("REC ", 24, 40, 24, "#fff");
  vt("●", 24 + X.measureText("REC ").width, 40, 24, on ? "#ff1744" : "#4a0010");
  vt(" 1998-10-31", 24 + X.measureText("REC ●").width + 4, 40, 24, "#fff");
  vt("PLAY ▶  SP", 24, 66, 14, "#ddd");
  vt(
    V.M.ic + " " + V.have + "/" + V.M.cnt + "  •  " + V.M.hs + " " + V.ins + "/" + V.M.cnt,
    W - 24,
    40,
    20,
    "#fff",
    "right",
  );
  if (V.m > 0) vt("MISI " + (V.m + 1), W - 24, 66, 14, "#ff5252", "right");
  vt("[C] Kamera  [E] Aksi  [P] Jeda  [Esc] Menu Misi  [Q/X] Keluar", W / 2, H - 14, 12, "#888", "center");
  if (V.act) {
    X.fillStyle = "rgba(0,0,0,.65)";
    X.fillRect(W / 2 - 190, H - 130, 380, 34);
    vt(V.act.l, W / 2, H - 108, 16, "#fff", "center");
  }
  if (V.mt > 0) {
    vt(V.msg, W / 2, 92, 18, "#ffeb3b", "center");
  }
  if (V.intro > 0) {
    X.fillStyle = "rgba(0,0,0,.55)";
    X.fillRect(W / 2 - 330, H - 250, 660, 92);
    vt("FAIL_HILANG_1998.DAT" + (V.m > 0 ? " — MISI " + (V.m + 1) : ""), W / 2, H - 222, 20, "#ff5252", "center");
    vt(V.M.i1, W / 2, H - 196, 15, "#ddd", "center");
    vt(V.M.i2, W / 2, H - 174, 15, "#ddd", "center");
  }
  if (V.pause) {
    X.fillStyle = "rgba(0,0,0,.6)";
    X.fillRect(0, 0, W, H);
    vt("JEDA ❚❚", W / 2, H / 2, 48, "#fff", "center");
  }
}
/* --- jumpscare mini --- */
function vJump() {
  const t = V.jt,
    k = Math.min(1, t / 0.3),
    s = 0.35 + k * 1.35;
  X.fillStyle = "#000";
  X.fillRect(0, 0, W, H);
  X.save();
  X.translate(W / 2 + (Math.random() - 0.5) * 34 * k, H / 2 + (Math.random() - 0.5) * 34 * k);
  X.scale(s, s);
  X.fillStyle = "#040404";
  X.beginPath();
  X.ellipse(0, -10, 125, 170, 0, 0, 7);
  X.fill();
  X.fillStyle = "#d6d6d6";
  X.beginPath();
  X.ellipse(0, 0, 92, 128, 0, 0, 7);
  X.fill();
  X.fillStyle = "#000";
  X.beginPath();
  X.ellipse(-38, -22, 24, 32, 0, 0, 7);
  X.ellipse(38, -22, 24, 32, 0, 0, 7);
  X.fill();
  for (const ex of [-38, 38]) {
    const g = X.createRadialGradient(ex, -22, 0, ex, -22, 40);
    g.addColorStop(0, "#fff");
    g.addColorStop(0.35, "rgba(255,255,255,.8)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    X.fillStyle = g;
    X.beginPath();
    X.arc(ex, -22, 40, 0, 7);
    X.fill();
  }
  X.fillStyle = "#000";
  X.beginPath();
  X.ellipse(0, 64, 32, 24 + 30 * Math.abs(Math.sin(t * 38)), 0, 0, 7);
  X.fill();
  X.strokeStyle = "#999";
  X.lineWidth = 2;
  for (let i = -3; i <= 3; i++) {
    X.beginPath();
    X.moveTo(i * 8, 40);
    X.lineTo(i * 8, 52);
    X.stroke();
  }
  X.restore();
  X.fillStyle = "rgba(255,255,255,.25)";
  for (let i = 0; i < 220; i++) X.fillRect(Math.random() * W, Math.random() * H, Math.random() * 30 + 2, 2);
  vt("ENTITY_SALMAH", W / 2, H - 30, 28, Math.random() < 0.5 ? "#ff1744" : "#fff", "center");
  V.gl = 1;
  vFx(1);
}
/* --- cutscene TV CRT 10 saat --- */
const VSB = [
  [
    "11:58 MALAM - SEMUA PELAJAR SUDAH PULANG...",
    "[RAHSIA]: 'MEREKA SEMBUNYIKAN SESUATU DI DALAM ROTAN LAMA ITU...'",
    "REKOD DIPADAM... SELAMAT TINGGAL.",
  ],
  [
    "12:07 MALAM - LAMPU PADAM SATU PERSATU...",
    "[RAHSIA]: 'DIA SENTIASA ADA DI DALAM GELAP...'",
    "FIUS TERBAKAR... DIA SEMAKIN DEKAT.",
  ],
  [
    "12:31 MALAM - RADIO BERBUNYI SENDIRI...",
    "[RADIO]: '...AWAK... JANGAN... TOLEH...'",
    "SIARAN TERPUTUS... SELAMAT MALAM.",
  ],
  [
    "01:13 PAGI - ALBUM LAMA DIBUKA...",
    "[RAHSIA]: 'SATU MUKA TAMBAHAN DI BELAKANG AWAK...'",
    "FOTO TERBAKAR... DIA SUDAH KELUAR.",
  ],
  [
    "02:47 PAGI - PINTU KELUAR TERBUKA...",
    "[RAHSIA]: 'DIA MENGEJAR... SEHINGGA KE LUAR...'",
    "TAMAT REKAMAN... BUAT MASA INI.",
  ],
];
function vScene2(q, t, m) {
  const w = 780,
    h = 520,
    ta = t < 7 ? 0 : cl((t - 7) / 1.7, 0, 1),
    fv = cl((ta - 0.35) / 0.55, 0, 1),
    ea = t < 4 ? 0 : cl((t - 4) / 3, 0, 1),
    hx = w / 2 + (m == 4 ? 170 - ta * 170 : 0),
    sw = 1 + 0.9 * ta;
  q.fillStyle = ["", "#10161a", "#1a1410", "#14141c", "#0e1410"][m];
  q.fillRect(0, 0, w, h);
  q.fillStyle = "#0a0a0a";
  q.fillRect(0, 340, w, 180);
  if (m == 1) {
    q.fillStyle = "#3a3a3a";
    q.fillRect(560, 60, 150, 210);
    for (let i = 0; i < 4; i++) {
      q.fillStyle = "#1c1c1c";
      q.fillRect(578, 80 + i * 46, 114, 30);
      q.fillStyle = ((t * 2.5 + i) | 0) % 3 ? "#ffd54f" : "#2a2a2a";
      q.fillRect(590, 88 + i * 46, 34, 14);
    }
  }
  if (m == 2) {
    q.fillStyle = "#2e4a38";
    q.fillRect(60, 50, 300, 170);
    q.fillStyle = "#6d4c41";
    q.fillRect(60, 220, 300, 8);
    q.fillStyle = "#5d4037";
    q.fillRect(480, 320, 200, 90);
    q.fillStyle = "#8d6e63";
    q.fillRect(496, 334, 100, 60);
    q.strokeStyle = "#8f8";
    q.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      q.beginPath();
      q.arc(640, 364, 8 + i * 12 + ((t * 30) % 12), -0.9, 0.9);
      q.stroke();
    }
  }
  if (m == 3) {
    q.fillStyle = "#3a2e22";
    q.fillRect(480, 50, 260, 260);
    for (let i = 0; i < 6; i++) {
      const x = 496 + (i % 3) * 80,
        y = 70 + ((i / 3) | 0) * 110;
      q.fillStyle = "#d7ccc8";
      q.fillRect(x, y, 66, 86);
      q.fillStyle = "#555";
      for (let j = 0; j < 3; j++) {
        q.beginPath();
        q.arc(x + 14 + j * 19, y + 40, 6, 0, 7);
        q.fill();
      }
      if (t > 4 && i == 4) {
        q.fillStyle = "#000";
        q.beginPath();
        q.arc(x + 33, y + 20, 9, 0, 7);
        q.fill();
      }
    }
  }
  if (m == 4) {
    q.fillStyle = t > 5 ? "#e8f5ff" : "#3a2e1e";
    q.fillRect(60, 70, 110, 250);
    q.fillStyle = "#222";
    q.fillRect(60, 70, 110, 6);
  }
  if (t < 7 && Math.sin(t * 37) > 0.4) {
    q.fillStyle = "rgba(255,255,255,.07)";
    q.fillRect(0, 0, w, h);
  }
  q.globalAlpha = ea;
  q.fillStyle = "#050505";
  q.beginPath();
  q.ellipse(hx, 310, 55 * sw, 135 * sw, 0, 0, 7);
  q.fill();
  q.beginPath();
  q.arc(hx, 170 - ta * 10, 36 * sw, 0, 7);
  q.fill();
  q.globalAlpha = 1;
  if (fv > 0) {
    q.fillStyle = "#d6d6d6";
    q.beginPath();
    q.ellipse(hx, 170 - ta * 10, 30 * fv * sw, 36 * sw, 0, 0, 7);
    q.fill();
    for (const ex of [-11, 11]) {
      const g = q.createRadialGradient(hx + ex * fv * sw, 164, 0, hx + ex * fv * sw, 164, 8 + 30 * ta);
      g.addColorStop(0, "#fff");
      g.addColorStop(1, "rgba(255,255,255,0)");
      q.fillStyle = "#000";
      q.beginPath();
      q.ellipse(hx + ex * fv * sw, 164, 6 * fv * sw, 9 * sw, 0, 0, 7);
      q.fill();
      q.fillStyle = g;
      q.beginPath();
      q.arc(hx + ex * fv * sw, 164, 8 + 30 * ta, 0, 7);
      q.fill();
    }
  }
  q.fillStyle = "#ddd";
  q.font = "bold 18px monospace";
  q.textAlign = "left";
  q.fillText("CAM 0" + (m + 2) + "  " + ["", "LORONG", "KELAS A", "STOR", "PINTU KELUAR"][m], 16, 34);
  q.textAlign = "right";
  q.fillText("1998-11-0" + m + " " + VSB[m][0].slice(0, 5), w - 16, 34);
  q.fillStyle = "#e53935";
  q.beginPath();
  q.arc(w - 30, 60, 6, 0, 7);
  q.fill();
}
function vScene(q, t) {
  const w = 780,
    h = 520,
    ta = t < 7 ? 0 : cl((t - 7) / 1.7, 0, 1),
    fv = cl((ta - 0.35) / 0.55, 0, 1);
  q.fillStyle = "#151515";
  q.fillRect(0, 0, w, h);
  q.fillStyle = "#202020";
  q.fillRect(0, 0, w, 300);
  q.fillStyle = "#2a2a2a";
  q.fillRect(0, 300, w, 220);
  q.fillStyle = "#3a3a3a";
  q.fillRect(70, 50, 180, 160);
  q.fillStyle = "#9a9a9a";
  q.fillRect(80, 60, 160, 140);
  q.fillStyle = "#222";
  q.fillRect(158, 60, 4, 140);
  q.fillRect(80, 128, 160, 4);
  q.fillStyle = "#2d2d2d";
  q.fillRect(540, 40, 200, 240);
  for (let i = 0; i < 5; i++) {
    q.fillStyle = "#454545";
    q.fillRect(550, 64 + i * 44, 180, 6);
    q.fillStyle = "#555";
    for (let j = 0; j < 6; j++) q.fillRect(554 + j * 29, 44 + i * 44, 22, 20);
  }
  q.fillStyle = "#363636";
  q.fillRect(220, 340, 380, 110);
  q.fillStyle = "#262626";
  q.fillRect(220, 450, 380, 50);
  q.fillStyle = "#4a4a4a";
  q.fillRect(480, 320, 70, 22);
  q.fillRect(486, 306, 60, 16);
  q.fillStyle = "#777";
  q.fillRect(250, 330, 90, 10);
  const lg = q.createRadialGradient(520, 330, 5, 520, 330, 230);
  lg.addColorStop(0, "rgba(255,255,220,.35)");
  lg.addColorStop(1, "rgba(255,255,220,0)");
  q.fillStyle = lg;
  q.fillRect(250, 150, 480, 360);
  const hx = 410,
    sw = 1 - 0.22 * ta;
  q.fillStyle = "#080808";
  q.fillRect(hx - 62 * sw, 292, 124 * sw, 150);
  q.beginPath();
  q.ellipse(hx, 300, 64 * sw, 26, 0, 0, 7);
  q.fill();
  const arm = t < 7 ? Math.sin(t * 5) * 14 : 0;
  q.fillRect(hx + 40 * sw, 330, 22, 60);
  q.fillRect(hx + 52 * sw + arm * 0.4, 380, 26, 18);
  q.fillStyle = "#bbb";
  q.fillRect(hx + 60 * sw + arm, 392, 14, 5);
  q.fillStyle = "#000";
  q.beginPath();
  q.arc(hx, 262 + (t < 7 ? Math.sin(t * 2) * 3 : 0), 38, 0, 7);
  q.fill();
  q.beginPath();
  q.arc(hx, 226, 15, 0, 7);
  q.fill();
  if (fv > 0) {
    q.fillStyle = "#d6d6d6";
    q.beginPath();
    q.ellipse(hx, 266, 30 * fv, 36, 0, 0, 7);
    q.fill();
    q.fillStyle = "#000";
    q.beginPath();
    q.ellipse(hx - 11 * fv, 260, 7 * fv, 9, 0, 0, 7);
    q.ellipse(hx + 11 * fv, 260, 7 * fv, 9, 0, 0, 7);
    q.fill();
    if (ta > 0.8) {
      const e = cl((ta - 0.8) / 0.2, 0, 1);
      for (const ex of [-11, 11]) {
        const g = q.createRadialGradient(hx + ex * fv, 260, 0, hx + ex * fv, 260, 10 + 34 * e);
        g.addColorStop(0, "#fff");
        g.addColorStop(0.35, "rgba(255,255,255,.85)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        q.fillStyle = g;
        q.beginPath();
        q.arc(hx + ex * fv, 260, 10 + 34 * e, 0, 7);
        q.fill();
      }
    }
  }
  q.fillStyle = "#ddd";
  q.font = "bold 18px monospace";
  q.textAlign = "left";
  q.fillText("CAM 02  BILIK GURU", 16, 34);
  q.textAlign = "right";
  q.fillText(
    "1998-10-31 23:" +
      (58 + (t > 5 ? 1 : 0)).toString().padStart(2, "0") +
      ":" +
      String(Math.floor((t * 6) % 60)).padStart(2, "0"),
    w - 16,
    34,
  );
  q.fillStyle = "#e53935";
  q.beginPath();
  q.arc(w - 30, 60, 6, 0, 7);
  q.fill();
}
function vCine(dt) {
  ct += dt;
  const t = ct;
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.fillStyle = "#000";
  X.fillRect(0, 0, W, H);
  X.fillStyle = "#1b1b1b";
  X.beginPath();
  X.roundRect ? X.roundRect(50, 30, 900, 640, 40) : X.rect(50, 30, 900, 640);
  X.fill();
  X.fillStyle = "#0d0d0d";
  X.fillRect(90, 70, 820, 540);
  vt("FAIL_HILANG_1998.DAT", W / 2, 642, 16, "#777", "center");
  X.fillStyle = "#4caf50";
  X.beginPath();
  X.arc(840, 642, 5, 0, 7);
  X.fill();
  vt("PLAY ▶", 700, 646, 13, "#999", "center");
  X.save();
  X.beginPath();
  X.rect(110, 80, 780, 520);
  X.clip();
  if (!vC2) {
    vC2 = document.createElement("canvas");
    vC2.width = 780;
    vC2.height = 520;
  }
  const nosig = t >= 8.8;
  if (nosig) {
    X.fillStyle = "#000a3a";
    X.fillRect(110, 80, 780, 520);
    const bc = ["#c0c0c0", "#c0c000", "#00c0c0", "#00c000", "#c000c0", "#c00000", "#0000c0"];
    bc.forEach((c, i) => {
      X.fillStyle = c;
      X.fillRect(110 + i * 111.4, 80, 112, 300);
    });
    X.fillStyle = "rgba(0,0,40,.55)";
    X.fillRect(110, 80, 780, 300);
    if (((t * 3) | 0) % 2 == 0 || t > 9.6) vt("NO SIGNAL", 500, 330, 70, "#fff", "center");
    vt("AV-1", 130, 112, 22, "#fff");
  } else {
    (V.cm ? vScene2 : vScene)(vC2.getContext("2d"), t, V.cm);
    X.drawImage(vC2, 110, 80);
    const gl = t < 4 ? 0 : t < 7 ? 1 : t < 8.5 ? 0.45 : 1.6;
    if (gl > 0) {
      const n = (10 + gl * 18) | 0;
      for (let i = 0; i < n; i++) {
        const y = Math.random() * 520,
          h = 4 + Math.random() * 30 * gl;
        X.drawImage(vC2, 0, y, 780, h, 110 + (Math.random() - 0.5) * 110 * gl, 80 + y, 780, h);
      }
    }
    if (t >= 4 && t < 7) {
      X.fillStyle = `rgba(0,0,0,${Math.random() < 0.5 ? Math.random() * 0.85 : 0})`;
      X.fillRect(110, 80, 780, 520);
    }
    if (t > 8.3) {
      const cx = 500,
        cy = 340;
      X.strokeStyle = "rgba(255,255,255,.85)";
      X.lineWidth = 2;
      for (let i = 0; i < 16; i++) {
        const a = i * 0.4 + 0.2,
          r = (t - 8.3) * 700;
        X.beginPath();
        X.moveTo(cx, cy);
        X.lineTo(cx + Math.cos(a) * r * (0.5 + (i % 3) * 0.3), cy + Math.sin(a) * r * (0.5 + (i % 3) * 0.3));
        X.stroke();
      }
    }
  }
  X.fillStyle = "rgba(255,255,255," + (t >= 4 && t < 7 ? 0.22 : 0.1) + ")";
  for (let i = 0; i < (t >= 4 && t < 7 ? 500 : 140); i++)
    X.fillRect(110 + Math.random() * 780, 80 + Math.random() * 520, Math.random() * 16 + 2, 1.5);
  if (!VSP) vFx(0);
  X.fillStyle = VSP;
  X.fillRect(110, 80, 780, 520);
  const g = X.createRadialGradient(500, 340, 150, 500, 340, 500);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,.7)");
  X.fillStyle = g;
  X.fillRect(110, 80, 780, 520);
  X.fillStyle = "rgba(0,0,0,.65)";
  if (!nosig || t > 9.2) X.fillRect(110, 520, 780, 80);
  if (t < 4) vt(VSB[V.cm | 0][0].slice(0, Math.floor(t * 13) + 1), 500, 568, 22, "#fff", "center");
  else if (t < 7) vt(VSB[V.cm | 0][1], 500, 568, 19, Math.random() < 0.9 ? "#ff1744" : "#fff", "center");
  else if (t >= 9.2) vt(VSB[V.cm | 0][2], 500, 568, 26, "#fff", "center");
  X.restore();
  if (CA) {
    const ng = t < 4 ? 0.05 : t < 7 ? 0.22 + Math.random() * 0.1 : t < 8.7 ? 0.12 : t < 8.8 ? 0.5 : 0.05;
    CA.ng.gain.value = ng;
    CA.bgn.gain.value = t >= 8.8 && t < 10.4 ? 0.14 : 0;
  }
  if (t >= 10) {
    X.fillStyle = `rgba(0,0,0,${Math.min(0.9, (t - 10) * 1.5)})`;
    X.fillRect(0, 0, W, H);
    if (!V.cm) {
      vProg(1);
      if (!AG.vhs) {
        unlock("vhs");
        try {
          localStorage.setItem("pcgVhs", "1");
        } catch (e) {}
      }
    }
    cAud(false);
    drawAch();
    if (t > 10.4 && AQ.length == 0 && t > 11.5) {
      vProg(1);
      cAud(false);
      vMenu();
    }
    if (t > 10.4) {
      vt(
        V.cm
          ? "MISI " +
              (V.cm + 1) +
              " SELESAI" +
              (V.cm < 4 ? " — Misi " + (V.cm + 2) + " dibuka" : " — Semua misi tamat 📼")
          : "👁️ Penjaga Rahsia 1998",
        W / 2,
        H / 2 + 120,
        26,
        "#ffd54f",
        "center",
      );
    }
  }
}
function vFrame(dt) {
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.globalAlpha = 1;
  V.fl = Math.max(0, V.fl - dt);
  V.gl = Math.max(0, V.gl - dt);
  if (st == "vhsx") {
    tlChDraw(dt);
    vXb();
    return;
  }
  if (st == "vhst") {
    tlUpd(dt);
    tlDraw(dt);
    vXb();
    return;
  }
  if (st == "vhsf") {
    tlFlash(dt);
    return;
  }
  if (st == "vhsm") {
    vMenuDraw(dt);
    vXb();
    return;
  }
  if (st == "vhsw") {
    vWinDraw(dt);
    vXb();
    return;
  }
  if (st == "vhsc") {
    vCine(dt);
    vXb();
    return;
  }
  if (st == "vhsd") {
    V.jt += dt;
    vJump();
    vXb();
    if (V.jt > 2.6) vResp();
    return;
  }
  if (!V.pause) vUpd(dt);
  if (V.cam) vFP();
  else vTop();
  vHud();
  vFx(V.pr || 0);
  vXb();
  drawAch();
}
/* --- input --- */
function vKey(k, e) {
  if (k == "x" || k == "q") {
    vBack();
    return;
  }
  if (st == "vhsx") {
    tlChKey(k);
    return;
  }
  if (st == "vhst") {
    tlKey(k, e);
    return;
  }
  if (st == "vhsf") {
    if (TM && TM.f > 2.5) TM.f = Math.max(TM.f, 7.3);
    return;
  }
  if (st == "vhsc" || st == "vhsw") {
    if (k == "escape" || k == " " || k == "enter") vBack();
    return;
  }
  if (st == "vhsm") {
    if (k == "escape") vExit();
    else if (k >= "1" && k <= "5" && k.length == 1) vPick(+k - 1);
    return;
  }
  if (k == "escape") {
    if (st == "vhs") {
      vAud(false);
      vMenu();
    } else vExit();
    return;
  }
  if (st != "vhs") return;
  if ((k == "e" || k == " " || k == "enter") && !e.repeat) vAct();
  else if (k == "c" && !e.repeat) vCamNext();
  else if (k == "p" && !e.repeat) V.pause = !V.pause;
  else if (k == "b" && !e.repeat) togM();
}
addEventListener(
  "keydown",
  (e) => {
    const k = e.key.toLowerCase();
    if (
      st == "vhs" ||
      st == "vhsc" ||
      st == "vhsd" ||
      st == "vhsm" ||
      st == "vhsw" ||
      st == "vhsx" ||
      st == "vhst" ||
      st == "vhsf"
    ) {
      K[k] = 1;
      K.shift = e.shiftKey;
      e.preventDefault();
      e.stopImmediatePropagation();
      vKey(k, e);
      return;
    }
    if (st == "menu" && k == "9") {
      const n = performance.now();
      v9 = v9.filter((t) => n - t < 4000);
      v9.push(n);
      if (v9.length >= 5) {
        v9 = [];
        e.stopImmediatePropagation();
        vMenu();
      }
    }
  },
  true,
);
let v9 = [],
  vTaps = [];
C.addEventListener("pointerdown", (e) => {
  const r = C.getBoundingClientRect(),
    x = ((e.clientX - r.left) * W) / r.width,
    y = ((e.clientY - r.top) * H) / r.height;
  if (st.startsWith("vhs") && x > W / 2 - 70 && x < W / 2 + 70 && y > 12 && y < 42) {
    vBack();
    return;
  }
  if (st == "vhsm") {
    const i = Math.floor((y - 170) / 84);
    if (x > 160 && x < 840 && i >= 0 && i < 5 && y - 170 - i * 84 < 72) vPick(i);
    return;
  }
  if (st == "menu" && y > 90 && y < 160 && x > 140 && x < 860) {
    const n = performance.now();
    vTaps = vTaps.filter((t) => n - t < 4000);
    vTaps.push(n);
    if (vTaps.length >= 5) {
      vTaps = [];
      vMenu();
    }
  }
  if (st == "vhs" && V.cam && (e.button == 0 || e.pointerType == "touch")) vdr = e.clientX;
});
addEventListener("pointerup", () => {
  vdr = null;
});
addEventListener("pointercancel", () => {
  vdr = null;
});
addEventListener("pointermove", (e) => {
  if (st != "vhs" || !V.cam) return;
  if (document.pointerLockElement == C) V.va += (e.movementX || 0) * 0.0035;
  else if (vdr != null) {
    V.va += (e.clientX - vdr) * 0.0055;
    vdr = e.clientX;
  }
});
C.addEventListener("dblclick", () => {
  if (st == "vhs" && V.cam && C.requestPointerLock)
    try {
      C.requestPointerLock();
    } catch (x) {}
});
$("tc").addEventListener(
  "pointerdown",
  (e) => {
    if (st != "vhs" && st != "vhsc" && st != "vhsd" && st != "vhst") return;
    const b = e.target.closest && e.target.closest("button");
    if (!b) return;
    const k = b.dataset.k;
    if (k == "FS") return;
    e.stopPropagation();
    e.preventDefault();
    ia();
    if (st != "vhs" && st != "vhst") return;
    if (k == "E") {
      if (st == "vhst") tlAct();
      else vAct();
    } else if (k == "C") vCamNext();
    else if (k == "P") V.pause = !V.pause;
    else if (k == "S") tcRun = true;
    else if (k == "TL") tL = 1;
    else if (k == "TR") tR = 1;
  },
  true,
);

/* ===== V16: GARIS MASA ALTERNATIF (Alternate Timeline Mode) ===== */
var TLS = { alt: 0, un: 0 },
  TM = null,
  TC = 0,
  TCt = 0,
  tlSM = 0,
  tlA = false;
try {
  TLS = Object.assign(TLS, JSON.parse(localStorage.getItem("pcgTL")) || {});
} catch (e) {}
ALT = TLS.alt ? 1 : 0;
const tlSv = () => {
  try {
    localStorage.setItem("pcgTL", JSON.stringify(TLS));
  } catch (e) {}
};
const LOVE = [
  "MARI SINI CIKGU NAK BAGI MARKAH 100%! 📝✨",
  "AWWW SAYANG... CIKGU TERHARU! 🥹💖",
  "ALAMAK COMELNYA PRANK NI! 🤭🌸",
  "TERIMA KASIH NAK! CIKGU SUKA SANGAT! 🥰",
  "HAHAHA KELAKAR! NAH KUIH UNTUK AWAK! 🍰",
  "AIYOO CIKGU TERGELAK TERUS! 😆💕",
  "PANDAINYA AWAK NI! 100 MARKAH! 💯🌷",
  "MASYA-ALLAH KREATIFNYA ANAK CIKGU! 🥳",
];
const LOVEC = [
  "JANGAN LARI NAK, CIKGU NAK BAGI KUIH KARIPAP NI! 🥟💖",
  "TUNGGU NAK! ADA KUIH LAPIS UNTUK AWAK! 🍰🌸",
  "MARI SINI CIKGU NAK BAGI MARKAH 100%! 📝✨",
  "MAKAN DULU SAYANG, NANTI KURUS! 🍛💕",
  "NAK AIR SIRAP? CIKGU DAH BANCUH! 🧃💗",
];

function setTL(on) {
  ALT = on ? 1 : 0;
  TLS.alt = ALT;
  tlSv();
  tlApply();
  tone(ALT ? 1046 : 330, 0.2, "triangle", 0.2, ALT ? 1568 : 220);
}
function tlBub() {
  const s = LOVEC[((fx / 2.6) | 0) % LOVEC.length],
    w = Math.max(140, s.length * 7.4),
    y = T.y - 56 - Math.abs(Math.sin(fx * 8)) * 4;
  X.save();
  X.fillStyle = "rgba(255,240,246,.96)";
  X.strokeStyle = "#ec407a";
  X.lineWidth = 2;
  X.beginPath();
  rrp(T.x - w / 2, y - 16, w, 28, 10);
  X.fill();
  X.stroke();
  X.restore();
  txt(s, T.x, y + 4, 12, "#ad1457");
}
/* muzik ceria */
const MEL = [
    72, 76, 79, 76, 74, 77, 81, 77, 72, 76, 79, 84, 83, 79, 76, 74, 69, 72, 76, 72, 71, 74, 77, 74, 67, 71, 74, 79, 77,
    74, 72, 67,
  ],
  CB = [48, 53, 55, 48],
  _mP = mPlay;
function cheer(s, t, f) {
  const b = (s >> 4) & 3,
    q = s & 15,
    n = MEL[(s >> 1) & 31];
  if (q % 4 == 0) mN(m2f(CB[b] + (q == 8 ? 7 : 0)), t, 0.2, "triangle", 0.45);
  else if (q % 4 == 2) mN(m2f(CB[b] + 12), t, 0.08, "sine", 0.12);
  if (!(q & 1)) {
    mN(m2f(n + (f ? 12 : 0)), t, 0.13, "square", 0.055);
    mN(m2f(n + 12), t, 0.1, "triangle", 0.05);
  } else if (f) mN(m2f(n + 19), t, 0.05, "sine", 0.05);
  if (q == 6 || q == 14) mH(t, 0.03, 0.025);
}
mPlay = function (md, s, t) {
  ALT ? cheer(s, t, md) : _mP(md, s, t);
};
try {
  const _mn = mnPlay;
  mnPlay = function (s, t) {
    ALT ? cheer(s, t, 0) : _mn(s, t);
  };
} catch (e) {}
/* tema pastel + kitaran frame */
const _frTL = frame;
frame = function (t) {
  const a = !!ALT && !st.startsWith("vhs");
  if (a != tlA) {
    tlA = a;
    document.body.classList.toggle("alt", a);
  }
  _frTL(t);
};
const _dTL = draw;
draw = function () {
  _dTL();
  if (ALT && st != "edit") {
    X.setTransform(1, 0, 0, 1, 0, 0);
    X.globalAlpha = 1;
    X.fillStyle = "rgba(255,182,213,.13)";
    X.fillRect(0, 0, W, H);
  }
};
const _dR = datReload;
datReload = function () {
  _dR();
  try {
    const o = JSON.parse(localStorage.getItem("pcgTL")) || {};
    TLS.alt = o.alt ? 1 : 0;
    TLS.un = o.un ? 1 : 0;
    ALT = TLS.alt;
    tlApply();
  } catch (e) {}
};
/* ---- pilihan di Pemain Video Lama ---- */
function tlChoice() {
  TM = null;
  st = "vhsx";
  TC = 0;
  TCt = 0;
  cAud(false);
  vAud(false);
}
function tlChGo(i) {
  if (i == 0) {
    st = "vhsc";
    ct = 0;
    cAud(true);
  } else tlStart();
}
function tlChKey(k) {
  if (k == "1" || k == "a") tlChGo(0);
  else if (k == "2" || k == "b") tlChGo(1);
  else if (k == "arrowup" || k == "arrowdown" || k == "w" || k == "s") TC ^= 1;
  else if (k == "enter" || k == " " || k == "e") tlChGo(TC);
  else if (k == "escape") vMenu();
}
function tlChDraw(dt) {
  TCt += dt;
  X.fillStyle = "#050505";
  X.fillRect(0, 0, W, H);
  vt("FAIL_HILANG_1998.DAT", W / 2, 100, 32, "#ff5252", "center");
  vt("📼 PEMAIN VIDEO LAMA berdengung... pita 31 OKT 1998, 11:58 malam", W / 2, 142, 16, "#ddd", "center");
  vt("Apa awak mahu lakukan?", W / 2, 196, 22, "#fff", "center");
  [
    ["A", "Tonton Rakaman Sahaja", "Mainkan video VHS asal.", "#37474f"],
    [
      "B",
      "⚡ Masuk Ke Dalam Rakaman (Ubah Sejarah 1998!)",
      "Selinap & sorokkan Rotan Keramat Tua dalam 60 saat.",
      "#7a5a14",
    ],
  ].forEach((b, i) => {
    const y = 240 + i * 140,
      s = TC == i,
      p = 0.5 + 0.5 * Math.sin(TCt * 5);
    X.fillStyle = b[3];
    X.fillRect(120, y, 760, 112);
    X.strokeStyle = s ? (i ? `rgba(255,213,79,${0.6 + 0.4 * p})` : "#fff") : "#ffffff33";
    X.lineWidth = s ? 5 : 2;
    X.strokeRect(120, y, 760, 112);
    vt("Pilihan " + b[0], 150, y + 32, 15, "#ffd54f");
    vt(b[1], 150, y + 66, 24, "#fff");
    vt(b[2], 150, y + 94, 15, "#ccc");
  });
  vt("↑↓ / 1-2 pilih • Enter/Spasi sahkan • atau ketik butang", W / 2, 640, 14, "#90a4ae", "center");
}
C.addEventListener(
  "pointerdown",
  (e) => {
    if (st != "vhsx") return;
    const r = C.getBoundingClientRect(),
      x = ((e.clientX - r.left) * W) / r.width,
      y = ((e.clientY - r.top) * H) / r.height;
    if (x > 120 && x < 880) {
      if (y > 240 && y < 352) {
        tlChGo(0);
        e.stopImmediatePropagation();
      } else if (y > 380 && y < 492) {
        tlChGo(1);
        e.stopImmediatePropagation();
      }
    }
  },
  true,
);
/* ---- misi: Bilik Guru Lama 1998 ---- */
const tlRm = { x: 60, y: 100, w: 880, h: 530 },
  TOB = [
    [420, 236, 150, 72, "Meja Cikgu"],
    [120, 190, 100, 34, "Meja"],
    [250, 190, 100, 34, "Meja"],
    [650, 190, 100, 34, "Meja"],
    [780, 190, 100, 34, "Meja"],
    [120, 400, 100, 34, "Meja"],
    [250, 400, 100, 34, "Meja"],
    [650, 400, 100, 34, "Meja"],
    [780, 400, 100, 34, "Meja"],
    [380, 480, 240, 36, "Rak Buku Lama"],
    [80, 120, 60, 50, "Almari"],
    [860, 120, 60, 52, "Peti Besi Berkunci"],
  ],
  SX = 495,
  SY = 250;
const tlHit = (x, y, m) =>
  x < tlRm.x + m ||
  x > tlRm.x + tlRm.w - m ||
  y < tlRm.y + m ||
  y > tlRm.y + tlRm.h - m ||
  TOB.some((o) => x > o[0] - m && x < o[0] + o[2] + m && y > o[1] - m && y < o[1] + o[3] + m);
const tlBlk = (ax, ay, bx, by) => {
  const n = Math.ceil(D(bx - ax, by - ay) / 6);
  for (let i = 1; i < n; i++) {
    const t = i / n,
      x = ax + (bx - ax) * t,
      y = ay + (by - ay) * t;
    for (let k = 1; k < TOB.length; k++) {
      const o = TOB[k];
      if (x > o[0] && x < o[0] + o[2] && y > o[1] && y < o[1] + o[3]) return true;
    }
  }
  return false;
};
const tlRay = (a, r) => {
  for (let d = 8; d < r; d += 8) {
    const x = SX + Math.cos(a) * d,
      y = SY + Math.sin(a) * d;
    if (x < tlRm.x || x > tlRm.x + tlRm.w || y > tlRm.y + tlRm.h) return d;
    for (let k = 1; k < TOB.length; k++) {
      const o = TOB[k];
      if (x > o[0] && x < o[0] + o[2] && y > o[1] && y < o[1] + o[3]) return d;
    }
  }
  return r;
};
const tlMsg = (s) => {
  TM.msg = s;
  TM.mt = 3.4;
};
function tlStart() {
  vAud(false);
  cAud(false);
  ia();
  TM = {
    t: 60,
    x: 880,
    y: 600,
    has: 0,
    ph: "mark",
    pt: 0,
    pd: 3,
    sp: 0,
    msg: "",
    mt: 0,
    end: 0,
    mv: 0,
    sw: Math.random() < 0.5 ? 1 : 0,
    f: 0,
    face: Math.PI / 2,
    lt: 0,
  };
  st = "vhst";
  tlMsg("Selinap ke Pintu Stor Lama (kiri bawah) — ambil Rotan Keramat Tua!");
}
function tlAct() {
  if (st != "vhst" || !TM || TM.end || TM.sp > 0) return;
  if (!TM.has && D(TM.x - 100, TM.y - 590) < 65) {
    TM.has = 1;
    tone(660, 0.15, "triangle", 0.2, 990);
    tlMsg("🪄 Rotan Keramat Tua diambil! Sorokkan dalam Peti Besi (kanan atas)!");
    return;
  }
  if (TM.has && D(TM.x - 890, TM.y - 182) < 75) {
    st = "vhsf";
    TM.f = 0;
    TM.done = 0;
    tone(1046, 0.4, "triangle", 0.25);
    return;
  }
  tlMsg(TM.has ? "Peti Besi Berkunci ada di kanan atas bilik!" : "Pergi ke Pintu Stor Lama di kiri bawah!");
}
function tlKey(k, e) {
  if (k == "escape") {
    vMenu();
    return;
  }
  if ((k == "e" || k == " " || k == "enter") && !e.repeat) tlAct();
}
function tlUpd(dt) {
  const Q = TM;
  if (Q.end) {
    Q.end += dt;
    if (Q.end > 3.4) tlChoice();
    return;
  }
  if (Q.mt > 0) Q.mt -= dt;
  if (Q.sp > 0) {
    Q.sp -= dt;
    if (Q.sp <= 0) {
      Q.x = 880;
      Q.y = 600;
      Q.ph = "mark";
      Q.pt = 0;
      Q.pd = 3;
    }
    return;
  }
  Q.t -= dt;
  const sc = Math.ceil(Q.t);
  if (sc != Q.lt) {
    Q.lt = sc;
    tone(sc <= 10 ? 880 : 520, 0.05, "square", 0.06);
  }
  if (Q.t <= 0) {
    Q.t = 0;
    Q.end = 0.01;
    tone(200, 1, "sawtooth", 0.25, 60);
    tlMsg("12:00... jam berdentang. Sejarah tidak berubah.");
    return;
  }
  let mx = (K.d || K.arrowright ? 1 : 0) - (K.a || K.arrowleft ? 1 : 0) + (Math.abs(jx) > 0.2 ? jx : 0) + gx,
    my = (K.s || K.arrowdown ? 1 : 0) - (K.w || K.arrowup ? 1 : 0) + (Math.abs(jy) > 0.2 ? jy : 0) + gy;
  const m = D(mx, my);
  if (m > 1) {
    mx /= m;
    my /= m;
  }
  const nx = Q.x + mx * 135 * dt,
    ny = Q.y + my * 135 * dt;
  if (!tlHit(nx, Q.y, 9)) Q.x = nx;
  if (!tlHit(Q.x, ny, 9)) Q.y = ny;
  Q.mv = m > 0.15 ? 1 : 0;
  Q.pt += dt;
  if (Q.ph == "mark" && Q.pt >= Q.pd) {
    Q.ph = "alert";
    Q.pt = 0;
    Q.pd = 0.8;
    tone(700, 0.12, "triangle", 0.12);
  } else if (Q.ph == "alert" && Q.pt >= Q.pd) {
    Q.ph = "look";
    Q.pt = 0;
    Q.pd = 1.7;
  } else if (Q.ph == "look" && Q.pt >= Q.pd) {
    Q.ph = "mark";
    Q.pt = 0;
    Q.pd = 2.4 + Math.random() * 1.8;
    Q.sw ^= 1;
  }
  if (Q.ph != "mark") {
    const a0 = Q.sw ? 0.2 : Math.PI - 0.2,
      a1 = Q.sw ? Math.PI - 0.2 : 0.2;
    Q.face = a0 + (a1 - a0) * (Q.ph == "look" ? Q.pt / Q.pd : 0);
  }
  if (Q.ph == "look") {
    const dx = Q.x - SX,
      dy = Q.y - SY;
    if (Q.mv && D(dx, dy) < 380 && Math.abs(ad(Math.atan2(dy, dx), Q.face)) < 0.5 && !tlBlk(SX, SY, Q.x, Q.y)) {
      Q.sp = 1.6;
      Q.has = 0;
      Q.t = Math.max(1, Q.t - 6);
      tone(900, 0.5, "sawtooth", 0.2, 300);
      tlMsg("Cikgu Salmah terperasan! -6 saat. Berhenti bila dia menoleh!");
    }
  }
}
/* ===== V17: LUKISAN KASET 1998 (ganti emoji) ===== */
const tlEl = (x, y, rx, ry, c, rot) => {
  X.fillStyle = c;
  X.beginPath();
  X.ellipse(x, y, rx, ry, rot || 0, 0, 7);
  X.fill();
};
function tlPaper(x, y) {
  X.save();
  X.translate(x, y);
  X.rotate(-0.12);
  X.fillStyle = "#f4ecd6";
  X.fillRect(-9, -11, 18, 22);
  X.fillStyle = "#0003";
  X.fillRect(-9, 9, 18, 2);
  X.fillStyle = "#8a7a5a";
  for (let i = 0; i < 4; i++) X.fillRect(-6, -7 + i * 5, 12 - (i == 3 ? 5 : 0), 1.6);
  X.fillStyle = "#c62828";
  X.fillRect(2, -8, 4, 4);
  X.restore();
}
function tlPencil(x, y) {
  X.save();
  X.translate(x, y);
  X.rotate(0.7);
  X.fillStyle = "#f9a825";
  X.fillRect(-12, -2.5, 18, 5);
  X.fillStyle = "#e57373";
  X.fillRect(-15, -2.5, 4, 5);
  X.fillStyle = "#d7b98a";
  X.beginPath();
  X.moveTo(6, -2.5);
  X.lineTo(12, 0);
  X.lineTo(6, 2.5);
  X.fill();
  X.fillStyle = "#333";
  X.fillRect(10.5, -0.6, 1.6, 1.2);
  X.restore();
}
function tlCane(x, y, r, l) {
  X.save();
  X.translate(x, y);
  X.rotate(r);
  const g = X.createLinearGradient(0, -3, 0, 3);
  g.addColorStop(0, "#f0c86a");
  g.addColorStop(1, "#a8742a");
  X.fillStyle = g;
  X.beginPath();
  X.roundRect(-l / 2, -3, l, 6, 3);
  X.fill();
  X.fillStyle = "#fff6";
  X.fillRect(-l / 2 + 3, -2, l - 6, 1.2);
  X.fillStyle = "#7a4a14";
  X.fillRect(l / 2 - 9, -3, 2, 6);
  X.fillRect(-l / 2 + 7, -3, 2, 6);
  X.restore();
}
function tlChest(x, y, has) {
  X.fillStyle = "#0004";
  X.beginPath();
  X.ellipse(x, y + 24, 34, 6, 0, 0, 7);
  X.fill();
  X.fillStyle = "#4d4d57";
  X.beginPath();
  X.roundRect(x - 32, y - 8, 64, 30, 4);
  X.fill();
  const g = X.createLinearGradient(0, y - 24, 0, y - 6);
  g.addColorStop(0, "#8d8d99");
  g.addColorStop(1, "#5f5f6b");
  X.fillStyle = g;
  X.beginPath();
  X.roundRect(x - 32, y - 24, 64, 18, [8, 8, 2, 2]);
  X.fill();
  X.fillStyle = "#2f2f38";
  X.fillRect(x - 32, y - 8, 64, 3);
  X.fillStyle = "#9a9aa8";
  for (const dx of [-24, 24]) {
    X.fillRect(x + dx - 3, y - 24, 6, 46);
  }
  X.fillStyle = "#ffd54f";
  X.beginPath();
  X.roundRect(x - 8, y - 8, 16, 15, 3);
  X.fill();
  X.strokeStyle = "#ffd54f";
  X.lineWidth = 3;
  X.beginPath();
  X.arc(x, y - 9, 6, Math.PI, 0);
  X.stroke();
  X.fillStyle = "#4a3000";
  X.beginPath();
  X.arc(x, y - 1, 2.4, 0, 7);
  X.fill();
  X.fillRect(x - 1, y - 1, 2, 6);
}
function tlTeacher(x, y, ph, face) {
  const lk = ph == "look",
    al = ph == "alert",
    dx = Math.cos(face || 0) * 2.2,
    dy = Math.sin(face || 0) * 1.2;
  X.fillStyle = "#0004";
  X.beginPath();
  X.ellipse(x, y + 22, 17, 5, 0, 0, 7);
  X.fill();
  tlEl(x, y + 9, 15, 15, "#7e57a8");
  tlEl(x, y + 3, 10, 9, "#9575c2");
  X.fillStyle = "#f4f0e6";
  X.fillRect(x - 4, y - 4, 8, 5);
  tlEl(x - 14, y + 10, 4, 6, "#f0c9a0");
  tlEl(x + 14, y + 10, 4, 6, "#f0c9a0");
  tlEl(x, y - 12, 12, 13, "#f0c9a0");
  tlEl(x, y - 22, 13, 8, "#cfd3da");
  tlEl(x, y - 31, 6, 5, "#cfd3da");
  tlEl(x - 11, y - 17, 3.5, 7, "#cfd3da");
  tlEl(x + 11, y - 17, 3.5, 7, "#cfd3da");
  X.strokeStyle = "#5b3b19";
  X.lineWidth = 1.8;
  for (const ex of [-5, 5]) {
    X.beginPath();
    X.arc(x + ex, y - 12, 4.6, 0, 7);
    X.stroke();
  }
  X.beginPath();
  X.moveTo(x - 0.5, y - 12);
  X.lineTo(x + 0.5, y - 12);
  X.stroke();
  for (const ex of [-5, 5]) {
    tlEl(x + ex, y - 12, 3.2, 3.6, "#fff");
    tlEl(x + ex + dx, y - 12 + dy, 1.7, 1.7, "#222");
  }
  X.strokeStyle = "#3a2410";
  X.lineWidth = 1.8;
  X.beginPath();
  X.moveTo(x - 9, y - 18 - (al || lk ? 1 : 0));
  X.lineTo(x - 2, y - 16 - (al || lk ? 3 : 0));
  X.moveTo(x + 9, y - 18 - (al || lk ? 1 : 0));
  X.lineTo(x + 2, y - 16 - (al || lk ? 3 : 0));
  X.stroke();
  X.strokeStyle = "#8b2c2c";
  X.lineWidth = 2;
  X.beginPath();
  if (lk || al) {
    X.moveTo(x - 4, y - 3);
    X.lineTo(x + 4, y - 3);
  } else X.arc(x, y - 4, 3.5, 0.15 * Math.PI, 0.85 * Math.PI);
  X.stroke();
  tlEl(x, y - 24, 10, 3, "#0000");
}
function tlStudent(x, y, mv) {
  const b = mv ? Math.sin(performance.now() / 90) * 1.5 : 0;
  X.fillStyle = "#0004";
  X.beginPath();
  X.ellipse(x, y + 13, 10, 4, 0, 0, 7);
  X.fill();
  X.fillStyle = "#37474f";
  X.fillRect(x - 6, y + 5 + b, 5, 7);
  X.fillRect(x + 1, y + 5 - b, 5, 7);
  tlEl(x, y + 1, 8, 9, "#eceff1");
  X.fillStyle = "#1e3a8a";
  X.fillRect(x - 1, y - 6, 2, 12);
  tlEl(x, y - 9, 7, 7.5, "#e6b88a");
  tlEl(x, y - 13, 7.6, 5, "#1b1b1b");
  X.fillStyle = "#1b1b1b";
  X.fillRect(x - 7.5, y - 14, 15, 3);
  tlEl(x - 2.5, y - 8, 1.1, 1.3, "#222");
  tlEl(x + 2.5, y - 8, 1.1, 1.3, "#222");
  X.fillStyle = "#ff7043";
  X.beginPath();
  X.roundRect(x - 6, y - 5, 12, 13, 2);
  X.fill();
  X.fillStyle = "#0003";
  X.fillRect(x - 6, y + 2, 12, 1.5);
}
function tlArrow(x, y, c) {
  X.fillStyle = c || "#ffe082";
  X.strokeStyle = "#5a4300";
  X.lineWidth = 2;
  X.beginPath();
  X.moveTo(x - 8, y - 14);
  X.lineTo(x + 8, y - 14);
  X.lineTo(x + 8, y - 3);
  X.lineTo(x + 15, y - 3);
  X.lineTo(x, y + 12);
  X.lineTo(x - 15, y - 3);
  X.lineTo(x - 8, y - 3);
  X.closePath();
  X.fill();
  X.stroke();
}
function tlBang(x, y) {
  X.fillStyle = "#ff5252";
  X.strokeStyle = "#fff";
  X.lineWidth = 2.5;
  X.beginPath();
  X.arc(x, y, 13, 0, 7);
  X.fill();
  X.stroke();
  X.fillStyle = "#fff";
  X.fillRect(x - 2, y - 8, 4, 10);
  X.beginPath();
  X.arc(x, y + 6, 2.3, 0, 7);
  X.fill();
}
function tlEye(x, y, c) {
  X.strokeStyle = c;
  X.lineWidth = 2;
  X.beginPath();
  X.moveTo(x - 10, y);
  X.quadraticCurveTo(x, y - 9, x + 10, y);
  X.quadraticCurveTo(x, y + 9, x - 10, y);
  X.stroke();
  X.fillStyle = c;
  X.beginPath();
  X.arc(x, y, 3.4, 0, 7);
  X.fill();
}
function tlRew(x, y, c) {
  X.fillStyle = c;
  X.beginPath();
  X.moveTo(x, y - 7);
  X.lineTo(x - 9, y);
  X.lineTo(x, y + 7);
  X.fill();
  X.beginPath();
  X.moveTo(x + 9, y - 7);
  X.lineTo(x, y);
  X.lineTo(x + 9, y + 7);
  X.fill();
}
function tlClock(x, y, c) {
  X.strokeStyle = c;
  X.lineWidth = 2.5;
  X.beginPath();
  X.arc(x, y, 11, 0, 7);
  X.stroke();
  X.beginPath();
  X.moveTo(x, y);
  X.lineTo(x, y - 7);
  X.moveTo(x, y);
  X.lineTo(x + 5, y + 2);
  X.stroke();
}
function tlFlower(x, y, r, c1, c2, rot) {
  X.save();
  X.translate(x, y);
  X.rotate(rot || 0);
  X.fillStyle = c1;
  for (let i = 0; i < 5; i++) {
    X.rotate((Math.PI * 2) / 5);
    X.beginPath();
    X.ellipse(0, -r * 0.6, r * 0.4, r * 0.62, 0, 0, 7);
    X.fill();
  }
  X.fillStyle = c2;
  X.beginPath();
  X.arc(0, 0, r * 0.28, 0, 7);
  X.fill();
  X.restore();
}
/* ===== V17B: MENU, KAD LEVEL, WATAK, MENANG/KALAH, ZARAH ===== */
const tpRR = (x, y, w, h, r) => {
  X.beginPath();
  X.roundRect(x, y, w, h, r);
};
function tpStar(x, y, r, on, rot) {
  X.save();
  X.translate(x, y);
  X.rotate(rot || 0);
  const C = (k, c) => {
    X.fillStyle = c;
    X.beginPath();
    X.arc(0, 0, r * k, 0, 7);
    X.fill();
  };
  C(1, on ? "#b7791f" : "#3a4258");
  C(0.86, on ? "#ffd54f" : "#4a536b");
  C(0.62, on ? "#ffb300" : "#3f475d");
  X.fillStyle = on ? "#fff8e1" : "#6b748c";
  X.font = "900 " + Math.round(r * 0.85) + "px system-ui,sans-serif";
  X.textAlign = "center";
  X.textBaseline = "middle";
  X.fillText("C", 0, r * 0.04);
  X.restore();
}
function tpLock(x, y, c) {
  X.strokeStyle = c || "#90a4ae";
  X.lineWidth = 5;
  X.beginPath();
  X.arc(x, y - 8, 11, Math.PI, 0);
  X.stroke();
  X.fillStyle = c || "#78909c";
  tpRR(x - 17, y - 8, 34, 28, 5);
  X.fill();
  X.fillStyle = "#263238";
  X.beginPath();
  X.arc(x, y + 4, 4, 0, 7);
  X.fill();
  X.fillRect(x - 1.5, y + 4, 3, 9);
}
function tpCard(x, y, ok, done) {
  const g = X.createLinearGradient(x, y, x, y + 230);
  if (done) {
    g.addColorStop(0, "#2f6b53");
    g.addColorStop(1, "#1d3a46");
  } else if (ok) {
    g.addColorStop(0, "#3b4a75");
    g.addColorStop(1, "#232c49");
  } else {
    g.addColorStop(0, "#2d2d35");
    g.addColorStop(1, "#1b1b20");
  }
  X.save();
  X.shadowColor = "#0008";
  X.shadowBlur = 14;
  X.shadowOffsetY = 6;
  X.fillStyle = g;
  tpRR(x, y, 170, 230, 14);
  X.fill();
  X.restore();
  X.lineWidth = 3;
  X.strokeStyle = done ? "#69f0ae" : ok ? "#ffd54f" : "#555";
  tpRR(x, y, 170, 230, 14);
  X.stroke();
  X.fillStyle = "rgba(255,255,255,.07)";
  tpRR(x + 4, y + 4, 162, 40, [10, 10, 4, 4]);
  X.fill();
}
function tpBadge(x, y, ok) {
  const g = X.createRadialGradient(x - 8, y - 10, 4, x, y, 44);
  g.addColorStop(0, ok ? "#ffffff3a" : "#ffffff14");
  g.addColorStop(1, "#00000040");
  X.fillStyle = g;
  X.beginPath();
  X.arc(x, y, 44, 0, 7);
  X.fill();
  X.strokeStyle = ok ? "#ffffff40" : "#ffffff18";
  X.lineWidth = 2;
  X.stroke();
}
function tpDevil(x, y, r) {
  X.save();
  X.translate(x, y);
  X.fillStyle = "#b71c1c";
  for (const sx of [-1, 1]) {
    X.beginPath();
    X.moveTo(sx * r * 0.55, -r * 0.6);
    X.quadraticCurveTo(sx * r * 0.95, -r * 1.35, sx * r * 0.95, -r * 1.45);
    X.quadraticCurveTo(sx * r * 0.45, -r * 1.2, sx * r * 0.15, -r * 0.8);
    X.fill();
  }
  const g = X.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
  g.addColorStop(0, "#ff8a80");
  g.addColorStop(1, "#e53935");
  X.fillStyle = g;
  X.beginPath();
  X.arc(0, 0, r, 0, 7);
  X.fill();
  X.strokeStyle = "#7f0000";
  X.lineWidth = 2.5;
  X.stroke();
  X.fillStyle = "#fff";
  for (const sx of [-1, 1]) {
    X.beginPath();
    X.ellipse(sx * r * 0.36, -r * 0.12, r * 0.2, r * 0.26, sx * 0.2, 0, 7);
    X.fill();
    X.fillStyle = "#111";
    X.beginPath();
    X.arc(sx * r * 0.36, -r * 0.06, r * 0.1, 0, 7);
    X.fill();
    X.fillStyle = "#fff";
  }
  X.strokeStyle = "#4a0000";
  X.lineWidth = 3;
  X.beginPath();
  X.moveTo(-r * 0.6, -r * 0.42);
  X.lineTo(-r * 0.18, -r * 0.3);
  X.moveTo(r * 0.6, -r * 0.42);
  X.lineTo(r * 0.18, -r * 0.3);
  X.stroke();
  X.fillStyle = "#4a0000";
  X.beginPath();
  X.moveTo(-r * 0.5, r * 0.25);
  X.quadraticCurveTo(0, r * 0.85, r * 0.5, r * 0.25);
  X.quadraticCurveTo(0, r * 0.45, -r * 0.5, r * 0.25);
  X.fill();
  X.fillStyle = "#fff";
  for (const sx of [-0.3, 0.3]) {
    X.beginPath();
    X.moveTo(sx * r - r * 0.07, r * 0.34);
    X.lineTo(sx * r + r * 0.07, r * 0.34);
    X.lineTo(sx * r, r * 0.5);
    X.fill();
  }
  X.restore();
}
function tpMenuTitle() {
  const t = performance.now() / 1000,
    bob = Math.sin(t * 2) * 3,
    T0 = "PRANK CIKGU GARANG!";
  X.save();
  X.font = "900 54px system-ui,sans-serif";
  X.textAlign = "center";
  X.lineJoin = "round";
  X.lineWidth = 10;
  X.strokeStyle = "#2a0a45";
  X.strokeText(T0, W / 2, 140 + bob);
  X.fillStyle = "#0003";
  X.fillText(T0, W / 2 + 3, 146 + bob);
  const g = X.createLinearGradient(0, 100, 0, 150);
  g.addColorStop(0, "#fff9c4");
  g.addColorStop(1, "#ffb300");
  X.fillStyle = g;
  X.fillText(T0, W / 2, 140 + bob);
  const w = X.measureText(T0).width;
  X.restore();
  tpDevil(W / 2 - w / 2 - 46, 126 + bob, 28);
  tpDevil(W / 2 + w / 2 + 46, 126 - bob, 28);
}
function tpNPBody(n, g) {
  const st = !g;
  if (st) {
    X.fillStyle = "#ef6c00";
    tpRR(-11, -7, 6, 14, 2);
    X.fill();
  }
  X.fillStyle = g ? n.c : "#fafafa";
  X.strokeStyle = g ? "#0004" : "#90a4ae";
  X.lineWidth = 1.2;
  X.beginPath();
  X.ellipse(0, 0, 6.6, 10.5, 0, 0, 7);
  X.fill();
  X.stroke();
  if (st) {
    X.fillStyle = "#1a237e";
    X.fillRect(3, -1.2, 3.2, 2.4);
    X.fillRect(-1, -10, 2.2, 20);
  } else {
    X.fillStyle = "#fff8";
    X.fillRect(2.5, -5, 3, 10);
  }
  X.fillStyle = "#ffd2a8";
  X.beginPath();
  X.arc(3, -9.5, 2.8, 0, 7);
  X.fill();
  X.beginPath();
  X.arc(3, 9.5, 2.8, 0, 7);
  X.fill();
  X.fillStyle = "#ffd2a8";
  X.beginPath();
  X.arc(1, 0, 5.6, 0, 7);
  X.fill();
  if (g) {
    X.fillStyle = "#cfd3da";
    X.beginPath();
    X.arc(-1.5, 0, 5.4, Math.PI / 2, Math.PI * 1.5);
    X.fill();
    X.beginPath();
    X.arc(-6.4, 0, 3.2, 0, 7);
    X.fill();
    X.strokeStyle = "#4a2f12";
    X.lineWidth = 1;
    X.beginPath();
    X.arc(4.6, -2.5, 2, 0, 7);
    X.stroke();
    X.beginPath();
    X.arc(4.6, 2.5, 2, 0, 7);
    X.stroke();
    X.beginPath();
    X.moveTo(6.4, -2);
    X.lineTo(6.4, 2);
    X.stroke();
  } else {
    X.fillStyle = n.h;
    X.beginPath();
    X.arc(-1.5, 0, 5.6, Math.PI / 2, Math.PI * 1.5);
    X.fill();
    X.fillStyle = "#222";
    X.fillRect(4.4, -2.8, 1.6, 1.6);
    X.fillRect(4.4, 1.2, 1.6, 1.6);
  }
}
function tpPlBody() {
  X.fillStyle = "#e65100";
  tpRR(-13, -8, 7, 16, 3);
  X.fill();
  X.fillStyle = "#bf360c";
  X.fillRect(-11, -1, 3, 2);
  const g = X.createLinearGradient(0, -11, 0, 11);
  g.addColorStop(0, "#4f9bff");
  g.addColorStop(1, "#1e5fc7");
  X.fillStyle = g;
  X.strokeStyle = "#0d2f6e";
  X.lineWidth = 1.4;
  X.beginPath();
  X.ellipse(0, 0, 7.5, 11, 0, 0, 7);
  X.fill();
  X.stroke();
  X.fillStyle = "#fff7";
  X.fillRect(1, -1, 5, 2);
  X.fillStyle = "#ffd2a8";
  X.beginPath();
  X.arc(4, -10.5, 3, 0, 7);
  X.fill();
  X.beginPath();
  X.arc(4, 10.5, 3, 0, 7);
  X.fill();
  X.fillStyle = "#ffd2a8";
  X.beginPath();
  X.arc(1, 0, 6.8, 0, 7);
  X.fill();
  X.strokeStyle = "#c9a07a";
  X.lineWidth = 1;
  X.stroke();
  X.fillStyle = "#e63946";
  X.beginPath();
  X.arc(0, 0, 7.4, Math.PI * 0.62, Math.PI * 1.38, true);
  X.fill();
  X.fillStyle = "#b71c26";
  X.beginPath();
  X.moveTo(5, -7);
  X.quadraticCurveTo(12, -6, 12, 0);
  X.quadraticCurveTo(12, 6, 5, 7);
  X.lineTo(5, -7);
  X.fill();
  X.fillStyle = "#e63946";
  X.fillRect(2.5, -7, 5, 14);
  X.fillStyle = "#111";
  X.fillRect(5.6, -3.4, 2, 2);
  X.fillRect(5.6, 1.6, 2, 2);
}
function tpTeachBody() {
  const g = X.createLinearGradient(0, -14, 0, 14);
  g.addColorStop(0, "#9c4fd1");
  g.addColorStop(1, "#5e1b84");
  X.fillStyle = g;
  X.strokeStyle = "#3a0f55";
  X.lineWidth = 1.5;
  X.beginPath();
  X.ellipse(0, 0, 10.5, 14.5, 0, 0, 7);
  X.fill();
  X.stroke();
  X.fillStyle = "#f4f0e6";
  X.beginPath();
  X.ellipse(5, 0, 3, 6, 0, 0, 7);
  X.fill();
  X.fillStyle = "#f5cba7";
  X.beginPath();
  X.arc(7, -13, 3.2, 0, 7);
  X.fill();
  X.beginPath();
  X.arc(7, 13, 3.2, 0, 7);
  X.fill();
}
const tpParts = [];
let tpPrev = { s: "", p: 0 };
function tpBurst(x, y, n, cols, pw) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 7,
      v = (pw || 260) * (0.35 + Math.random() * 0.8);
    tpParts.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 120,
      g: 520,
      r: Math.random() * 6,
      vr: (Math.random() - 0.5) * 14,
      l: 1.1 + Math.random() * 0.9,
      z: 3 + Math.random() * 4,
      c: cols[(Math.random() * cols.length) | 0],
      k: Math.random() < 0.22 ? 1 : 0,
    });
  }
}
function tpDrawParts(dt) {
  for (let i = tpParts.length - 1; i >= 0; i--) {
    const q = tpParts[i];
    q.l -= dt;
    if (q.l <= 0) {
      tpParts.splice(i, 1);
      continue;
    }
    q.vy += q.g * dt;
    q.x += q.vx * dt;
    q.y += q.vy * dt;
    q.vx *= 0.992;
    q.r += q.vr * dt;
    X.save();
    X.translate(q.x, q.y);
    X.rotate(q.r);
    X.globalAlpha = Math.min(1, q.l * 2);
    X.fillStyle = q.c;
    if (q.k) {
      X.beginPath();
      for (let j = 0; j < 10; j++) {
        const a = -Math.PI / 2 + (j * Math.PI) / 5,
          d = j % 2 ? q.z * 0.5 : q.z * 1.3;
        X.lineTo(Math.cos(a) * d, Math.sin(a) * d);
      }
      X.fill();
    } else X.fillRect(-q.z, -q.z * 0.5, q.z * 2, q.z);
    X.restore();
  }
  X.globalAlpha = 1;
}
const TPC = ["#ff5252", "#ffd740", "#69f0ae", "#40c4ff", "#ea80fc", "#fff"];
const tpEm = (t) =>
  String(t)
    .replace(
      /[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu,
      "",
    )
    .replace(/\s+/g, " ")
    .trim();
let ovT0 = 0,
  ovLast = 0,
  ovK = "",
  ovS = [0, 0, 0];
over = function (t, c, l) {
  const now = performance.now(),
    k = st + lv;
  if (now - ovLast > 300 || k != ovK) {
    ovT0 = now;
    ovK = k;
    ovS = [0, 0, 0];
    if (st == "win") tpBurst(W / 2, 200, 60, TPC, 420);
  }
  ovLast = now;
  const e = (now - ovT0) / 1000,
    win = st == "win";
  X.save();
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.fillStyle = win ? "rgba(8,10,40,.8)" : "rgba(30,0,8,.82)";
  X.fillRect(0, 0, W, H);
  const pw = st == "pause" ? 880 : 640,
    ph = win ? 400 : st == "pause" ? 350 : 330,
    px = (W - pw) / 2,
    py = (H - ph) / 2 - 6,
    pop = Math.min(1, e * 4),
    sc = 0.85 + 0.15 * (1 - Math.pow(1 - pop, 3));
  X.translate(W / 2, H / 2);
  X.scale(sc, sc);
  if (!win && e < 0.5) X.translate(Math.sin(e * 60) * (1 - e * 2) * 10, 0);
  X.translate(-W / 2, -H / 2);
  X.globalAlpha = pop;
  X.save();
  X.shadowColor = win ? "#ffd54f55" : "#ff174455";
  X.shadowBlur = 40;
  const pg = X.createLinearGradient(0, py, 0, py + ph);
  pg.addColorStop(0, win ? "#2c3a6b" : "#4a1420");
  pg.addColorStop(1, win ? "#161c3a" : "#240a10");
  X.fillStyle = pg;
  tpRR(px, py, pw, ph, 22);
  X.fill();
  X.restore();
  X.lineWidth = 3;
  X.strokeStyle = win ? "#ffd54f" : "#ff5252";
  tpRR(px, py, pw, ph, 22);
  X.stroke();
  const ct = tpEm(t),
    tc = win ? "#ffe082" : "#ff8a80";
  X.font = "900 52px system-ui,sans-serif";
  X.textAlign = "center";
  X.lineJoin = "round";
  X.lineWidth = 8;
  X.strokeStyle = "#0008";
  X.strokeText(ct, W / 2, py + 68);
  X.fillStyle = tc;
  X.fillText(ct, W / 2, py + 68);
  let y0 = py + 100;
  if (win) {
    if (window.CG > 0) {
      if (!ovS[0]) {
        ovS[0] = 1;
        tpBurst(W / 2, y0 + 40, 24, ["#ffd740", "#fff59d", "#fff"], 220);
      }
      X.textAlign = "center";
      X.font = "900 48px system-ui,sans-serif";
      X.fillStyle = "#ffd54f";
      X.fillText("+" + window.CG + " 🪙", W / 2, y0 + 52);
      X.font = "700 16px system-ui,sans-serif";
      X.fillStyle = "#fff";
      X.fillText(
        [tr("Coins menang level"), det == 0 ? "+5 🤫" : "", shOn("u") ? "+10 🐔" : ""].filter(Boolean).join("  "),
        W / 2,
        y0 + 82,
      );
      y0 += 102;
    }
  }
  const a = l.filter((z) => !String(z).includes("🪙")).map(tpEm);
  a.forEach((z, i) => {
    X.font = (i == a.length - 1 ? "600 " : "normal ") + (i == a.length - 1 ? 17 : 19) + "px system-ui,sans-serif";
    X.fillStyle = i == a.length - 1 ? "#ffd54f" : "#e8eaf6";
    X.globalAlpha = pop * Math.min(1, Math.max(0, (e - 0.3 - i * 0.1) * 4));
    X.fillText(z, W / 2, y0 + 22 + i * 30);
  });
  X.restore();
};
function tlDraw(dt) {
  const Q = TM;
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.globalAlpha = 1;
  X.fillStyle = "#1b140d";
  X.fillRect(0, 0, W, H);
  rr(tlRm.x, tlRm.y, tlRm.w, tlRm.h, "#8a6f4d");
  for (let i = 0; i < tlRm.w; i += 44) rr(tlRm.x + i, tlRm.y, 2, tlRm.h, "#7a5f40");
  rr(tlRm.x - 10, tlRm.y - 10, tlRm.w + 20, 10, "#3a2a1a");
  rr(300, 102, 300, 8, "#2a2a22");
  vt("PAPAN HITAM", 450, 134, 10, "#cdb78f", "center");
  rr(60, 540, 26, 90, "#4a3523");
  vt("PINTU STOR LAMA", 100, 648, 10, "#e8d3a8", "center");
  TOB.forEach((o, i) => {
    rr(
      o[0],
      o[1],
      o[2],
      o[3],
      i == 0 ? "#6b5236" : i == 11 ? "#5a5a5a" : i == 9 ? "#4b3826" : i == 10 ? "#4a3a2a" : "#6e5538",
    );
    rr(o[0], o[1], o[2], 4, "#ffffff22");
    if (o[2] >= 100) vt(o[4], o[0] + o[2] / 2, o[1] + o[3] / 2 + 4, 10, "#e8d3a8", "center");
  });
  tlPaper(470, 274);
  tlPencil(520, 276);
  if (!Q.has) {
    const p = 0.5 + 0.5 * Math.sin(performance.now() / 180);
    X.fillStyle = "rgba(255,230,120," + (0.25 + 0.25 * p) + ")";
    X.beginPath();
    X.arc(100, 590, 26, 0, 7);
    X.fill();
    tlCane(100, 590, -0.6, 44);
    vt("ROTAN KERAMAT TUA", 100, 556, 10, "#ffe082", "center");
  }
  tlChest(890, 146, Q.has);
  if (Q.has) {
    const p = 0.5 + 0.5 * Math.sin(performance.now() / 160);
    X.strokeStyle = "rgba(255,230,120," + (0.5 + 0.5 * p) + ")";
    X.lineWidth = 3;
    X.strokeRect(858, 118, 64, 56);
  }
  const cr = Q.ph == "look" ? 0.38 : Q.ph == "alert" ? 0.14 : 0;
  if (cr) {
    X.beginPath();
    X.moveTo(SX, SY);
    for (let k = 0; k <= 14; k++) {
      const a = Q.face - 0.5 + k / 14,
        d = tlRay(a, 380);
      X.lineTo(SX + Math.cos(a) * d, SY + Math.sin(a) * d);
    }
    X.closePath();
    X.fillStyle = "rgba(255,245,170," + cr + ")";
    X.fill();
  }
  tlTeacher(SX, SY, Q.ph, Q.face);
  if (Q.ph == "alert") tlBang(SX, SY - 52);
  X.fillStyle = "rgba(0,0,0,.3)";
  X.beginPath();
  X.ellipse(Q.x, Q.y + 12, 10, 4, 0, 0, 7);
  X.fill();
  tlStudent(Q.x, Q.y, Q.mv);
  if (Q.has) tlCane(Q.x + 12, Q.y + 4, 0.8, 28);
  const tg = !Q.has ? [100, 520] : [890, 128];
  tlArrow(tg[0], tg[1] + Math.sin(performance.now() / 200) * 5);
  if (Q.sp > 0) {
    X.fillStyle = "rgba(180,0,0,.28)";
    X.fillRect(0, 0, W, H);
    tlBang(W / 2 - 200, H / 2 - 14);
    vt("TERPERASAN!", W / 2 + 20, H / 2, 44, "#fff", "center");
  }
  X.globalCompositeOperation = "multiply";
  X.fillStyle = "#c9a46a";
  X.fillRect(0, 0, W, H);
  X.globalCompositeOperation = "source-over";
  const g = X.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.85);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(20,10,0,.6)");
  X.fillStyle = g;
  X.fillRect(0, 0, W, H);
  X.fillStyle = "rgba(255,235,190,.1)";
  for (let i = 0; i < 110; i++) X.fillRect(Math.random() * W, Math.random() * H, Math.random() * 3 + 1, 1.5);
  if (Math.random() < 0.15) {
    X.fillStyle = "rgba(255,235,190,.18)";
    X.fillRect(Math.random() * W, 0, 1, H);
  }
  const s = 60 - Q.t,
    cs = (s >= 60 ? "00:00" : "23:59") + ":" + String(Math.floor(s) % 60).padStart(2, "0");
  tlRew(32, 29, "#e8d3a8");
  vt("31 OKT 1998", 50, 34, 14, "#e8d3a8");
  tlClock(36, 62, "#ffe082");
  vt(cs, 58, 70, 32, Q.t <= 10 && ((Q.t * 3) | 0) % 2 ? "#ff5252" : "#ffe082");
  {
    const hc = Q.ph == "look" ? "#ff8a80" : "#e8d3a8",
      ht =
        Q.ph == "mark"
          ? "Cikgu menanda kertas..."
          : Q.ph == "alert"
            ? "Cikgu nak menoleh!"
            : "BERHENTI! JANGAN BERGERAK";
    vt(ht, W - 24, 34, 15, hc, "right");
    X.font = "bold 15px monospace";
    const hw = X.measureText(ht).width;
    if (Q.ph == "mark") tlPencil(W - 24 - hw - 18, 29);
    else if (Q.ph == "alert") tlBang(W - 24 - hw - 16, 29);
    else tlEye(W - 24 - hw - 18, 29, hc);
    const rt = Q.has ? "Rotan: ada > Peti Besi" : "Rotan: belum diambil";
    vt(rt, W - 24, 62, 14, "#ffe082", "right");
    X.font = "bold 14px monospace";
    tlCane(W - 24 - X.measureText(rt).width - 22, 58, -0.5, 22);
  }
  if (Q.mt > 0 || !Q.has) {
    const t = Q.mt > 0 ? Q.msg : "Berhenti bila Cikgu menoleh! (E / AKSI untuk ambil/simpan)";
    X.fillStyle = "rgba(0,0,0,.6)";
    X.fillRect(W / 2 - 380, 658, 760, 32);
    vt(t, W / 2, 680, 14, "#fff", "center");
  }
}
function tlFinish() {
  if (TM && TM.fin) return;
  if (TM) TM.fin = 1;
  TLS.un = 1;
  setTL(1);
  vProg(1);
  if (!AG.vhs) {
    unlock("vhs");
    try {
      localStorage.setItem("pcgVhs", "1");
    } catch (e) {}
  }
  vExit();
  toast("🌸 Dunia Cikgu Baik dibuka! Tukar di ⚙ Setting → ⏳ Tetapan Garis Masa");
}
function tlFlash(dt) {
  const Q = TM;
  Q.f += dt;
  const f = Q.f;
  if (f < 1.2) {
    tlDraw(0);
    X.globalAlpha = f / 1.2;
    X.fillStyle = "#fff";
    X.fillRect(0, 0, W, H);
    X.globalAlpha = 1;
  } else {
    X.fillStyle = "#fff";
    X.fillRect(0, 0, W, H);
    const g = X.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, 520);
    g.addColorStop(0, "rgba(255,200,225,.7)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    X.fillStyle = g;
    X.fillRect(0, 0, W, H);
    X.globalAlpha = Math.min(1, (f - 1.4) / 0.8);
    if (f > 1.4) {
      X.font = "bold 54px system-ui,sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#d81b60";
      X.fillText("GARIS MASA BERUBAH!", W / 2, 270);
      X.font = "bold 24px system-ui,sans-serif";
      X.fillStyle = "#555";
      X.fillText("CIKGU SALMAH TIDAK PERNAH TERJUMPA ROTAN ITU...", W / 2, 325);
    }
    X.globalAlpha = Math.min(1, (f - 4) / 0.8);
    if (f > 4) {
      X.font = "bold 24px system-ui,sans-serif";
      X.fillStyle = "#ad1457";
      X.fillText("Dunia Cikgu Baik dibuka secara kekal", W / 2, 410);
      tlFlower(W / 2 - 250, 402, 14, "#f48fb1", "#fff176", f);
      tlFlower(W / 2 + 250, 402, 14, "#f48fb1", "#fff176", -f);
      X.font = "16px system-ui,sans-serif";
      X.fillStyle = "#777";
      X.fillText("Tukar bila-bila masa: Setting → ⏳ Tetapan Garis Masa", W / 2, 445);
    }
    X.globalAlpha = 1;
  }
  if (f > 7.2) tlFinish();
}
/* ---- Setting: ⏳ Tetapan Garis Masa ---- */
const _sA = setAct;
setAct = function (i) {
  if (i < 6) return _sA(i);
  if (!TLS.un) {
    tlSM = 2.5;
    return;
  }
  setTL(!ALT);
};
setM = function () {
  X.setTransform(1, 0, 0, 1, 0, 0);
  bgFx();
  txt("⚙ SETTING", W / 2, 84, 44, "#ffd54f");
  const Rw = [
    ["🎵 Muzik latar", musicOn ? "HIDUP" : "MATI", musicOn],
    ["🔊 Kesan bunyi (SFX)", muted ? "MATI" : "HIDUP", !muted],
    ["😈 Tahap kesukaran", DF[dif].n, 1],
    ["🎥 Kamera", ["Pandangan Penuh", "Ikut Pemain", "Orang Pertama"][cam], 1],
    ["👁️ Skrin bersih", cln ? "HIDUP" : "MATI", cln],
    ["⤢ Skrin penuh", "TUKAR", 1],
  ];
  Rw.forEach((r, i) => {
    const y = 118 + i * 56;
    rr(180, y, 640, 48, i == setSel ? "rgba(255,213,79,.35)" : "rgba(255,255,255,.1)");
    txt(r[0], 210, y + 31, 20, "#fff", "left", "normal");
    rr(600, y + 5, 200, 38, r[2] ? "#43a047" : "#c62828");
    txt(r[1], 700, y + 31, 18);
  });
  const y = 118 + 6 * 56;
  rr(180, y, 640, 48, setSel == 6 ? "rgba(255,213,79,.35)" : "rgba(255,255,255,.1)");
  txt("⏳ Tetapan Garis Masa", 200, y + 31, 18, "#fff", "left", "normal");
  if (TLS.un) {
    rr(420, y + 5, 190, 38, ALT ? "#546e7a" : "#c62828");
    txt("Mod Biasa", 515, y + 22, 13);
    txt("(Cikgu Garang 📏)", 515, y + 37, 11, "#fff", "center", "normal");
    rr(615, y + 5, 200, 38, ALT ? "#ec407a" : "#546e7a");
    txt("Mod Alternatif", 715, y + 22, 13);
    txt("(Cikgu Penyayang 🌸)", 715, y + 37, 11, "#fff", "center", "normal");
  } else {
    rr(420, y + 5, 395, 38, "#424242");
    txt("🔒 Tamatkan Level Rahsia 1998 (Pilihan B)", 617, y + 31, 14);
  }
  if (tlSM > 0) {
    tlSM -= FDT || 0.016;
    txt('Selesaikan misi "Ubah Sejarah 1998" dalam Level Rahsia dahulu!', W / 2, 526, 15, "#ffeb3b");
  } else
    txt(
      "Garis masa semasa: " + (ALT ? "Dunia Cikgu Baik 🌸" : "Cikgu Garang 📏"),
      W / 2,
      526,
      14,
      "#fff",
      "center",
      "normal",
    );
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
};
setClick = function (x, y) {
  ia();
  for (let i = 0; i < 6; i++) {
    const ry = 118 + i * 56;
    if (x > 600 && x < 800 && y > ry + 5 && y < ry + 43) {
      setSel = i;
      setAct(i);
      return;
    }
  }
  const ry = 118 + 6 * 56;
  if (y > ry + 5 && y < ry + 43 && x > 420 && x < 815) {
    setSel = 6;
    if (!TLS.un) {
      tlSM = 2.5;
      return;
    }
    if (x < 612) {
      if (ALT) setTL(0);
    } else if (!ALT) setTL(1);
    return;
  }
  if (y > 540 && y < 594) {
    if (x > 250 && x < 480) st = setRet;
    else if (x > 520 && x < 750) st = "menu";
    else if (x > 770 && x < 970) {
      datRet = "set";
      st = "dat";
    }
  }
};
/* ===== V16 POLISH + FIX ===== */
(function () {
  /* Fix: Level 35 (editor) crash kalau peta buatan sendiri belum dibina */
  const _sl = startLevel;
  startLevel = function (i) {
    if (i == 35 && !FLN[11]) {
      try {
        tone(120, 0.2, "square", 0.1);
      } catch (e) {}
      toast("Bina level di Editor dahulu!");
      return;
    }
    _sl(i);
  };
  const PT = Array.from({ length: 26 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    v: 20 + Math.random() * 30,
    w: 0.6 + Math.random() * 1.2,
    p: Math.random() * 6,
    r: Math.random() * 6,
    s: (Math.random() - 0.5) * 2,
    z: 4 + Math.random() * 5,
    a: 0.35 + Math.random() * 0.35,
    c: ["#ffc1d9", "#ff8fb8", "#fff0f6", "#ffd9e8"][(Math.random() * 4) | 0],
  }));
  /* Visual: vignette lembut + denyutan merah masa dikejar */
  const _pf = frame;
  frame = function (t) {
    _pf(t);
    const _dt = Math.min(0.05, (t - (frame.lq || t)) / 1000);
    frame.lq = t;
    if (st == "play" || st == "win") {
      X.save();
      X.setTransform(1, 0, 0, 1, 0, 0);
      try {
        if (st == "play" && T) {
          const ps = T.st == "reaksi" ? 1 : 0;
          if (ps && !tpPrev.p) tpBurst(T.x, T.y - 10, 46, TPC, 300);
          tpPrev.p = ps;
        }
      } catch (e) {}
      tpDrawParts(_dt);
      X.restore();
    } else if (tpParts.length) tpParts.length = 0;
    if (st != "play") return;
    X.save();
    X.setTransform(1, 0, 0, 1, 0, 0);
    X.globalAlpha = 1;
    X.globalCompositeOperation = "source-over";
    const al = !!ALT,
      g = X.createRadialGradient(W / 2, H / 2, H * 0.36, W / 2, H / 2, H * 0.92);
    g.addColorStop(0, al ? "rgba(255,240,248,0)" : "rgba(0,0,0,0)");
    g.addColorStop(1, al ? "rgba(255,150,190,.38)" : "rgba(6,4,22,.5)");
    X.fillStyle = g;
    X.fillRect(0, 0, W, H);
    if (al) {
      const n = performance.now() / 1000,
        dt = Math.min(0.05, n - (PT.l || n));
      PT.l = n;
      const lg = X.createLinearGradient(0, 0, 0, H);
      lg.addColorStop(0, "rgba(255,255,255,.16)");
      lg.addColorStop(1, "rgba(255,170,205,.1)");
      X.fillStyle = lg;
      X.fillRect(0, 0, W, H);
      PT.forEach((q) => {
        q.y += q.v * dt;
        q.x += Math.sin(n * q.w + q.p) * 22 * dt;
        q.r += q.s * dt;
        if (q.y > H + 12) {
          q.y = -12;
          q.x = Math.random() * W;
        }
        X.save();
        X.translate(q.x, q.y);
        X.rotate(q.r);
        X.globalAlpha = q.a;
        X.fillStyle = q.c;
        X.beginPath();
        X.ellipse(0, 0, q.z, q.z * 0.55, 0, 0, 7);
        X.fill();
        X.restore();
      });
      X.globalAlpha = 1;
    }
    if (T && (T.st == "kejar" || T.st == "chase")) {
      const p = 0.5 + 0.5 * Math.sin(performance.now() / 130),
        r = X.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, H * 0.95);
      r.addColorStop(0, "rgba(255,0,0,0)");
      r.addColorStop(1, "rgba(255,40,40," + (0.16 + 0.2 * p).toFixed(3) + ")");
      X.fillStyle = r;
      X.fillRect(0, 0, W, H);
    }
    X.restore();
  };
})();
