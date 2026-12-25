/* ===== LEVEL ADVANCE: labirin, 3 kunci, had masa, lampu pengesan, Mimpi Ngeri ===== */
(() => {
  const L = XT_L,
    T = XT_T,
    tgh = (c, r) => [c * 6 + 3, r > 4 ? 32 : r * 6 + 3];
  const rawak = (s) => (k) => (s = (s * 75 + 74) % 65537) % k;
  function labirin(g, seed, buka) {
    const r = rawak(seed),
      W = 10,
      H = 6,
      dil = new Set([0]),
      q = [0];
    for (let j = 1; j < 34; j++) for (let i = 1; i < 59; i++) if (!(i % 6) || !(j % 6)) g[j][i] = 1;
    const pecah = (a, b) => {
      const ax = a % W,
        ay = (a / W) | 0,
        bx = b % W,
        by = (b / W) | 0;
      if (ay == by) {
        const i = Math.max(ax, bx) * 6;
        for (let j = ay * 6 + 1; j <= Math.min(33, ay * 6 + 5); j++) g[j][i] = 0;
      } else {
        const j = Math.max(ay, by) * 6;
        for (let i = ax * 6 + 1; i <= Math.min(58, ax * 6 + 5); i++) g[j][i] = 0;
      }
    };
    const jiran = (a) =>
      [a % W > 0 && a - 1, a % W < W - 1 && a + 1, a >= W && a - W, a < W * (H - 1) && a + W].filter(
        (v) => v !== false,
      );
    while (q.length) {
      const a = q[q.length - 1],
        n = jiran(a).filter((v) => !dil.has(v));
      if (!n.length) {
        q.pop();
        continue;
      }
      const b = n[r(n.length)];
      pecah(a, b);
      dil.add(b);
      q.push(b);
    }
    for (let k = 0; k < buka; k++) {
      const a = r(W * H),
        n = jiran(a);
      pecah(a, n[r(n.length)]);
    }
  }
  const N = [
    "Bilik Kebal Guru",
    "Lorong Laser",
    "Menara Peperiksaan",
    "Kilang Kapur",
    "Penjara Detensi",
    "Muzium Malam",
    "Stor Rahsia 1998",
    "Makmal Terlarang",
    "Kubah Trofi",
    "Terowong Bawah Sekolah",
    "Istana Rotan",
    "Pertarungan Terakhir",
  ];
  const sudut = [
    [0, 0],
    [9, 0],
    [9, 5],
    [0, 5],
  ];
  N.forEach((nm, k) => {
    const s = k % 4,
      P = (i) => tgh(...sudut[(s + i) % 4]);
    L.push([nm, "#cfd8dc", "💀", (g) => labirin(g, 501 + k * 977, Math.max(3, 18 - k * 2)), P(0), P(2), P(1), P(3)]);
    T.push([
      "Kunci " + (3 + Math.floor(k / 7)) + " • " + (Math.max(130, 220 - k * 7) + Math.floor(k / 7) * 10) + " saat",
      "",
      " ADVANCE " + (k + 1) + "|CARI " + (3 + Math.floor(k / 7)) + " KUNCI|JANGAN KENA LAMPU",
      "MUSTAHIL!! MACAM MANA AWAK LEPAS?!",
    ]);
  });

  /* ===== TAMBAHAN BAHARU: 8 level Tambahan + 8 level Advance (tiada NPC) ===== */
  {
    const hh = (g, j, a, b, gp = []) => {
        for (let i = a; i <= b; i++) if (!gp.some((s) => i >= s && i < s + 5)) g[j][i] = 1;
      },
      vv = (g, i, a, b, gp = []) => {
        for (let j = a; j <= b; j++) if (!gp.some((s) => j >= s && j < s + 5)) g[j][i] = 1;
      },
      bx = (g, x, y, w, ht) => {
        for (let j = y; j < y + ht; j++) for (let i = x; i < x + w; i++) g[j][i] = 1;
      };
    const TM = [
      [
        "Bilik Muzik",
        "#f3e5f5",
        "🎸",
        (g) => {
          for (let x of [10, 22, 34, 46]) for (let y of [6, 17, 26]) bx(g, x, y, 3, 3);
        },
        [3, 3],
        [55, 3],
        [30, 12],
        [3, 31],
        0,
        8,
        [
          "Bunyi apa tu? Cikgu pun menari",
          "🎸🥁🎹🎺🎻",
          "LATIHAN KORUS 🎶|JANGAN BISING!|ALAT MUZIK 🎸",
          "GITAR SAYA BERCAKAP?!",
        ],
      ],
      [
        "Bilik Seni",
        "#fffde7",
        "🎨",
        (g) => {
          hh(g, 9, 1, 50);
          hh(g, 18, 9, 58);
          hh(g, 27, 1, 50);
        },
        [3, 4],
        [55, 13],
        [4, 22],
        [55, 31],
        0,
        3,
        [
          "Warna-warni, Cikgu pun berwarna",
          "🎨🖌️🖼️🧑‍🎨✏️",
          "CAT BASAH 🎨|PAMERAN SENI|JANGAN SENTUH!",
          "CAT SAYA BERLARI?!",
        ],
      ],
      [
        "Padang Bola",
        "#c8e6c9",
        "⚽",
        (g) => {
          bx(g, 27, 13, 6, 9);
          bx(g, 8, 6, 3, 3);
          bx(g, 49, 6, 3, 3);
          bx(g, 8, 27, 3, 3);
          bx(g, 49, 27, 3, 3);
        },
        [3, 17],
        [30, 4],
        [30, 30],
        [56, 17],
        0,
        5,
        [
          "Gol! Eh, Cikgu yang kena",
          "⚽🥅🏆🚩🧤",
          "PERLAWANAN AKHIR ⚽|JANGAN OFFSIDE|PELUIT 📣",
          "BOLA NI MENGEJAR SAYA?!",
        ],
      ],
      [
        "Bilik Komputer",
        "#e0f2f1",
        "💻",
        (g) => {
          for (let y of [6, 12, 18, 24, 30]) {
            bx(g, 6, y, 20, 2);
            bx(g, 34, y, 20, 2);
          }
        },
        [3, 3],
        [56, 31],
        [30, 17],
        [3, 31],
        0,
        2,
        [
          "Eh, komputer ni hidup sendiri",
          "💻🖱️⌨️🔌💾",
          "JANGAN MAIN GAME 🎮|WIFI LEMAH 📶|SIMPAN FAIL!",
          "SKRIN SAYA BIRU?!",
        ],
      ],
      [
        "Dewan Cermin",
        "#e1f5fe",
        "🪞",
        (g) => {
          for (let k = 0; k < 9; k++) bx(g, 6 + k * 6, 4 + k * 3, 3, 3);
        },
        [3, 31],
        [55, 3],
        [20, 28],
        [56, 31],
        0,
        10,
        [
          "Mana satu Cikgu yang betul?",
          "🪞✨💎🔮🕯️",
          "LABIRIN CERMIN 🪞|JANGAN LANGGAR|TUNGGU SEBENTAR",
          "CERMIN NI MENGEJEK SAYA?!",
        ],
      ],
      [
        "Ladang Jagung",
        "#f0f4c3",
        "🌽",
        (g) => {
          for (let x = 8; x <= 48; x += 8) vv(g, x, 1, 33, [(x / 8) % 2 ? 3 : 27]);
        },
        [3, 17],
        [12, 29],
        [28, 5],
        [55, 31],
        0,
        5,
        [
          "Sesat dalam jagung, rasa lazat",
          "🌽🌾🚜🐓🌻",
          "JAGUNG MANIS 🌽|BURUNG HANTU 🦉|ORANG-ORANGAN",
          "JAGUNG NI GELAK KAT SAYA?!",
        ],
      ],
      [
        "Bilik Persalinan",
        "#f8bbd0",
        "👗",
        (g) => {
          hh(g, 17, 1, 58, [10, 46]);
          vv(g, 20, 1, 17, [6]);
          vv(g, 40, 17, 33, [22]);
        },
        [3, 3],
        [30, 6],
        [30, 28],
        [55, 31],
        0,
        7,
        [
          "Pakai apa pun, tetap kena",
          "👗👔🧥👠🎩",
          "TIDAK BOLEH TUKAR 👗|SAIZ TERHAD|CERMIN 🪞",
          "BAJU SAYA MELEKAT?!",
        ],
      ],
      [
        "Menara Jam",
        "#cfd8dc",
        "⏰",
        (g) => {
          hh(g, 5, 10, 49, [28]);
          hh(g, 29, 10, 49, [14]);
          vv(g, 10, 5, 29, [16]);
          vv(g, 49, 5, 29, [10]);
          hh(g, 11, 20, 39, [26]);
          hh(g, 23, 20, 39, [30]);
          vv(g, 20, 11, 23, [14]);
          vv(g, 39, 11, 23, [16]);
        },
        [3, 3],
        [14, 8],
        [30, 17],
        [56, 31],
        0,
        11,
        [
          "Tik-tok, masa Cikgu dah tiba",
          "⏰🕰️⚙️🔔⌛",
          "TEPAT PUKUL 12 ⏰|JANGAN LAMBAT|LONCENG 🔔",
          "JAM NI BERLARI KE BELAKANG?!",
        ],
      ],
    ];
    const NA = [
      "Pejabat Tertutup",
      "Terowong Kilat",
      "Sarang Lampu",
      "Penjara Cermin",
      "Dewan Bayang",
      "Kota Kunci",
      "Pusat Kawalan",
      "Gerbang Terakhir",
    ];
    TM.forEach((m) => {
      L.push(m.slice(0, 10));
      T.push(m[10]);
    });
    NA.forEach((nm, j) => {
      const k = 12 + j,
        s = k % 4,
        P = (i) => tgh(...sudut[(s + i) % 4]);
      L.push([nm, "#cfd8dc", "💀", (g) => labirin(g, 501 + k * 977, 3), P(0), P(2), P(1), P(3), 1, k % 12]);
      T.push([
        "Kunci " + (3 + Math.floor(k / 7)) + " • " + (Math.max(130, 220 - k * 7) + Math.floor(k / 7) * 10) + " saat",
        "",
        " ADVANCE " + (k + 1) + "|CARI " + (3 + Math.floor(k / 7)) + " KUNCI|JANGAN KENA LAMPU",
        "MUSTAHIL!! MACAM MANA AWAK LEPAS?!",
      ]);
    });
  }

  /* ===== PENGAYAAN: NPC, kucing, perabot, tempat sorok & rondaan Cikgu (semua level Tambahan & Advance) ===== */
  {
    const THT = [
      ["Pustakawan Garang", ["📖", "🤓", "🤫"]],
      ["Tukang Masak", ["🍜", "🥤", "😋"]],
      ["Penolong Makmal", ["🧪", "🥽", "🤓"]],
      ["Peniaga Garang", ["🍢", "🛍️", "😋"]],
      ["Penjaga Hantu", ["👻", "😱", "🎃"]],
      ["Tukang Kebun", ["🌷", "🦋", "🧑‍🌾"]],
      ["Konduktor Bas", ["🧳", "🎫", "😴"]],
      ["Pegawai Hotel", ["🛎️", "🧳", "😴"]],
      ["Penyelia Stor", ["📦", "🧰", "😅"]],
      ["Penjaga Kolam", ["🏊", "🦆", "😎"]],
      ["Pengawal Diraja", ["👑", "🛡️", "😇"]],
      ["Askar Kubu", ["⚔️", "🚩", "😤"]],
      ["Guru Muzik", ["🎸", "🎵", "🥁"]],
      ["Guru Seni", ["🎨", "🖌️", "🧑‍🎨"]],
      ["Pengadil Garang", ["⚽", "🏃", "🧤"]],
      ["Juruteknik IT", ["💻", "🎮", "🤓"]],
      ["Penjaga Cermin", ["🪞", "✨", "😵"]],
      ["Pak Tani", ["🌽", "🐓", "🧑‍🌾"]],
      ["Tukang Jahit", ["👗", "🧵", "😍"]],
      ["Penjaga Jam", ["⏰", "⌛", "😴"]],
    ];
    const THA = [
      "Pengawal Kebal",
      "Pengawal Laser",
      "Penyelia Menara",
      "Pekerja Kilang",
      "Warden Detensi",
      "Pengawal Muzium",
      "Penjaga Stor",
      "Penjaga Makmal",
      "Penjaga Trofi",
      "Pekerja Terowong",
      "Pengawal Rotan",
      "Pengawal Utama",
      "Setiausaha Gelap",
      "Pengawal Kilat",
      "Penjaga Lampu",
      "Penjaga Cermin",
      "Pengawal Bayang",
      "Penjaga Kunci",
      "Operator Kawalan",
      "Pengawal Gerbang",
    ];
    const GC = ["#1565c0", "#00695c", "#6a1b9a", "#ad1457", "#e65100"];
    window.XT_cfg = (n) => {
      const a = XT_isA(n),
        t = XT_num(n);
      return a
        ? { g: 1 + Math.floor((t - 1) / 5), c: Math.min(3, Math.floor(t / 5)), s: 0, j: 2 }
        : {
            g: t <= 3 ? 0 : t <= 8 ? 1 : t <= 14 ? 2 : 3,
            c: t <= 10 ? 1 : 2,
            s: 3 + Math.min(4, Math.floor(t / 4)),
            j: 0,
          };
    };
    window.XT_cnt = (n) => {
      const q = XT_cfg(n);
      return (
        (q.g ? "🛡️" + q.g + " " : "") +
        (q.c ? "🐱" + q.c + " " : "") +
        (q.s ? "🎓" + q.s + " " : "") +
        (q.j ? "⏳" + q.j : "")
      );
    };
    window.XT_rich = (n, g, P) => {
      const q = XT_cfg(n),
        A_ = XT_isA(n),
        num = XT_num(n),
        r = rawak(7000 + n * 131),
        H = g.length,
        W = g[0].length,
        fr = (i, j) => i > 0 && j > 0 && i < W - 1 && j < H - 1 && g[j][i] === 0,
        flood = () => {
          const s = new Set([P[0][0] + "," + P[0][1]]),
            qq = [P[0]];
          while (qq.length) {
            const [a, b] = qq.pop();
            for (const [dx, dy] of [
              [1, 0],
              [-1, 0],
              [0, 1],
              [0, -1],
            ]) {
              const i = a + dx,
                j = b + dy;
              if (!s.has(i + "," + j) && fr(i, j)) {
                s.add(i + "," + j);
                qq.push([i, j]);
              }
            }
          }
          return s;
        },
        ok = () => {
          const s = flood();
          return P.every((a) => s.has(a[0] + "," + a[1]));
        },
        nearP = (i, j, m) => P.some((a) => Math.abs(a[0] - i) <= m && Math.abs(a[1] - j) <= m),
        px = (c) => [20 + c[0] * 16 + 8, 40 + c[1] * 16 + 8];
      if (!A_) {
        const want = 5 + Math.min(7, num);
        let got = 0;
        for (let t = 0; t < 500 && got < want; t++) {
          const i = 4 + r(51),
            j = 4 + r(27);
          let bersih = true;
          for (let b = -2; b <= 3 && bersih; b++)
            for (let a = -2; a <= 3; a++)
              if (!fr(i + a, j + b) || nearP(i + a, j + b, 2)) {
                bersih = false;
                break;
              }
          if (!bersih) continue;
          g[j][i] = g[j][i + 1] = g[j + 1][i] = g[j + 1][i + 1] = 1;
          if (ok()) got++;
          else g[j][i] = g[j][i + 1] = g[j + 1][i] = g[j + 1][i + 1] = 0;
        }
      }
      const hs = [],
        nh = A_ ? 5 : 6;
      for (let t = 0; t < 600 && hs.length < nh; t++) {
        const i = 2 + r(56),
          j = 2 + r(31);
        if (!fr(i, j) || nearP(i, j, 3) || hs.some((a) => Math.abs(a[0] - i) < 8 && Math.abs(a[1] - j) < 8)) continue;
        if (!(g[j][i + 1] === 1 || g[j][i - 1] === 1 || g[j + 1][i] === 1 || g[j - 1][i] === 1)) continue;
        g[j][i] = 3;
        if (ok()) hs.push([i, j]);
        else g[j][i] = 0;
      }
      const fl = [...flood()]
        .map((s) => s.split(",").map(Number))
        .filter(([i, j]) => [-1, 0, 1].every((a) => [-1, 0, 1].every((b) => fr(i + a, j + b))));
      const used = [],
        pick = (min, dm) => {
          for (let t = 0; t < 500 && fl.length; t++) {
            const c = fl[r(fl.length)];
            if (nearP(c[0], c[1], min)) continue;
            if (used.some((o) => Math.abs(o[0] - c[0]) < dm && Math.abs(o[1] - c[1]) < dm)) continue;
            used.push(c);
            return c;
          }
          return null;
        };
      const ct = [];
      for (let k = 0; k < q.c; k++) {
        const c = pick(6, 9);
        if (c) ct.push(c);
      }
      const th = A_ ? null : THT[num - 1],
        gn = A_ ? THA[num - 1] : th[0],
        npc = [];
      for (let k = 0; k < q.g; k++) {
        const pts = [];
        for (let z = 0; z < 3; z++) {
          const c = pick(5, 8);
          if (c) pts.push(c);
        }
        if (pts.length >= 2)
          npc.push({ k: "g", c: GC[(n + k) % GC.length], nm: gn + (q.g > 1 ? " " + (k + 1) : ""), r: pts.map(px) });
      }
      for (let k = 0; k < q.s; k++) {
        const c = pick(3, 4);
        if (!c) continue;
        const e = th[1][k % 3],
          o = px(c);
        let rt = 0;
        if (k == 0) {
          const c2 = fl.find(
            (a) =>
              Math.abs(a[0] - c[0]) >= 5 &&
              Math.abs(a[0] - c[0]) <= 9 &&
              Math.abs(a[1] - c[1]) <= 2 &&
              !nearP(a[0], a[1], 2),
          );
          if (c2) rt = [o, px(c2)];
        }
        npc.push({ k: "m", e, x: o[0], y: o[1], r: rt });
      }
      const ex = [];
      for (let k = 0; k < (A_ ? 2 : 2 + Math.floor(num / 6)); k++) {
        const c = pick(3, 6);
        if (c) ex.push(c);
      }
      const wp = [P[2]];
      [P[1], P[3]].forEach((c, i) => {
        if (ex[i]) wp.push(ex[i]);
        wp.push(c);
      });
      ex.slice(2).forEach((c) => wp.push(c));
      {
        let bi = 0,
          bd = -1;
        wp.forEach((c, i) => {
          const d = Math.abs(c[0] - P[0][0]) + Math.abs(c[1] - P[0][1]);
          if (d > bd) {
            bd = d;
            bi = i;
          }
        });
        wp.push(...wp.splice(0, bi));
      }
      const bt = [];
      if (q.g) bt.push(q.g + " pengawal");
      if (q.c) bt.push(q.c + " kucing");
      if (q.s) bt.push(q.s + " murid");
      return { wp, ct, npc, info: bt.length ? "Awas: " + bt.join(", ") + "!" : "" };
    };
  }
  let A = null;
  const sl = startLevel;
  startLevel = function (i) {
    sl.apply(this, arguments);
    A = null;
    if (i != 35 || !String(LV[35].no).includes("Advance")) return;
    const k = XT_num(window.XT_n) - 1,
      r = rawak(91 + k * 313),
      kosong = () => tgh(1 + r(8), r(5)),
      px = (a) => ({ x: 20 + a[0] * 16 + 8, y: 40 + a[1] * 16 + 8 });
    const nk = 3 + Math.floor(k / 7),
      kunci = [];
    while (kunci.length < nk) {
      const c = kosong();
      if (!kunci.some((o) => o.c + "" == c + "")) kunci.push({ ...px(c), c, ada: true });
    }
    const lampu = Array.from({ length: Math.min(12, 4 + (k >> 1)) }, (_, n) => ({ ...px(kosong()), f: n * 1.7 }));
    const jam = [0, 1].map(() => ({ ...px(kosong()), ada: true }));
    A = {
      masa: Math.max(130, 220 - k * 7) + Math.floor(k / 7) * 10,
      nk,
      kunci,
      lampu,
      jam,
      cd: 0,
      t: 0,
      laju: Math.min(2.4, 1 + k * 0.12),
    };
    const s = LV[35].s[0],
      f = s.f;
    s.f = function () {
      const b = A ? A.kunci.filter((o) => o.ada).length : 0;
      if (b) {
        toast("Terkunci! Cari lagi " + b + " kunci");
        return false;
      }
      return f.apply(this, arguments);
    };
  };
  const pos = (o) => ({ x: o.x + Math.sin(A.t * A.laju + o.f) * 30, y: o.y + Math.cos(A.t * A.laju * 0.7 + o.f) * 18 });
  window.XA_info = () => (A ? { A, pos } : null);
  let lama = performance.now();
  (function jalan(now) {
    const dt = Math.min(0.05, (now - lama) / 1000 || 0);
    lama = now;
    if (A && lv == 35 && st == "play") {
      A.t += dt;
      A.cd -= dt;
      A.masa -= dt;
      A.kunci.forEach((o) => {
        if (o.ada && D(pl.x - o.x, pl.y - o.y) < 20) {
          o.ada = false;
          toast("Kunci dijumpai!");
        }
      });
      A.jam.forEach((o) => {
        if (o.ada && D(pl.x - o.x, pl.y - o.y) < 20) {
          o.ada = false;
          A.masa += 12;
          toast("⏳ +12 saat!");
        }
      });
      if (
        A.cd <= 0 &&
        !pl.hid &&
        A.lampu.some((o) => {
          const p = pos(o);
          return D(pl.x - p.x, pl.y - p.y) < 24;
        })
      ) {
        A.cd = 4;
        toast("Kena lampu pengesan! Cikgu datang!");
        callT(pl.x, pl.y, 0);
      }
      if (A.masa <= 0) {
        A.masa = 0;
        st = "lose";
      }
    }
    requestAnimationFrame(jalan);
  })(lama);
  const asal = drawP;
  drawP = function () {
    if (A && lv == 35) {
      X.save();
      for (const o of A.lampu) {
        const p = pos(o);
        X.fillStyle = "rgba(255,23,68,.3)";
        X.beginPath();
        X.arc(p.x, p.y, 24, 0, 7);
        X.fill();
        X.strokeStyle = "#ff1744";
        X.lineWidth = 2;
        X.stroke();
      }
      X.restore();
    }
    asal.apply(this, arguments);
    if (A && lv == 35) {
      X.save();
      const tt = performance.now() / 1000;
      for (const o of A.jam)
        if (o.ada) {
          X.font = "22px sans-serif";
          X.textAlign = "center";
          X.fillStyle = "#000";
          X.fillText("⏳", o.x, o.y + 8);
        }
      let nr = null,
        nd = 1e9;
      for (const o of A.kunci)
        if (o.ada) {
          const d = D(pl.x - o.x, pl.y - o.y);
          if (d < nd) {
            nd = d;
            nr = o;
          }
          const p = 1 + 0.18 * Math.sin(tt * 6);
          X.fillStyle = "rgba(255,235,59,.35)";
          X.beginPath();
          X.arc(o.x, o.y, 20 * p, 0, 7);
          X.fill();
          X.fillStyle = "#fff";
          X.strokeStyle = "#e65100";
          X.lineWidth = 2;
          X.beginPath();
          X.arc(o.x, o.y, 15, 0, 7);
          X.fill();
          X.stroke();
          X.font = "20px sans-serif";
          X.textAlign = "center";
          X.fillStyle = "#000";
          X.fillText("🔑", o.x, o.y + 7);
        }
      if (nr && st == "play" && nd > 40) {
        const a = Math.atan2(nr.y - pl.y, nr.x - pl.x),
          ax = pl.x + Math.cos(a) * 34,
          ay = pl.y + Math.sin(a) * 34;
        X.translate(ax, ay);
        X.rotate(a);
        X.fillStyle = "#ffd600";
        X.strokeStyle = "#e65100";
        X.lineWidth = 2;
        X.beginPath();
        X.moveTo(9, 0);
        X.lineTo(-6, -7);
        X.lineTo(-6, 7);
        X.closePath();
        X.fill();
        X.stroke();
      }
      X.restore();
    }
    if (A && lv == 35)
      txt(
        "Kunci " + (A.nk - A.kunci.filter((o) => o.ada).length) + "/" + A.nk + "  •  " + Math.ceil(A.masa) + "s",
        pl.x,
        pl.y + 34,
        13,
        A.masa < 30 ? "#ff5252" : "#fff",
      );
  };
})();
