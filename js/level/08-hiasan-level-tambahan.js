/* ===== HIASAN LEVEL TAMBAHAN ===== */
(() => {
  // slogan, hiasan, 3 papan tanda, jeritan cikgu
  const T = [
    [
      "Syyy... jangan ketawa kuat!",
      "📚📖🔖🕯️🌍",
      "SENYAP! 🤫|BUKU LAMBAT = DENDA|SUDUT BACA ✨",
      "SIAPA LETAK KEJUTAN DALAM BUKU SAYA?!",
    ],
    [
      "Lapar? Prank dulu, makan kemudian!",
      "🍛🍜🍡🧋🍉",
      "NASI LEMAK RM2 🍛|BERATUR, JANGAN POTONG!|TEH AIS KAW 🧋",
      "MEE SAYA HIDUP?!",
    ],
    [
      "Eksperimen paling nakal tahun ini",
      "🧪🔬⚗️🧫💥",
      "AWAS LETUPAN 💥|PAKAI GOGAL 🥽|JANGAN HIDU!",
      "KENAPA MAKMAL BERBUIH NI?!",
    ],
    [
      "Lampu kelip-kelip, Cikgu pun terkelip",
      "🍢🎈🏮🍭🎪",
      "JOM BORONG! 🛍️|SATAY PANAS 🍢|MURAH MERIAH 🏮",
      "SATAY SAYA LARI MANA?!",
    ],
    [
      "Booo! Siapa takut siapa?",
      "👻🎃🕸️🦇🕯️",
      "JANGAN PANDANG BELAKANG 👀|BILIK BERHANTU|HIHIHI... 👻",
      "HANTUUUU! TOLONG!!",
    ],
    [
      "Sesat? Ikut bunyi Cikgu marah",
      "🌷🌻🦋🌳🍄",
      "AWAS DURI 🌵|JALAN PINTAS?|JANGAN PIJAK BUNGA 🌷",
      "PASU BUNGA SAYA BERCAKAP?!",
    ],
    [
      "Bas lambat, prank cepat!",
      "🚌🧳🎫🚏🛵",
      "BAS KE KAMPUNG 🚌|TIKET HABIS!|TUNGGU SINI 🚏",
      "BAS SAYA BUNYI KAMBING?!",
    ],
    [
      "Selamat datang, Cikgu VIP!",
      "🛎️🛏️🧸🪴🧳",
      "BILIK VIP ⭐|JANGAN KACAU 💤|SARAPAN PERCUMA 🍳",
      "TILAM NI BERBUNYI PRETTT!",
    ],
    [
      "Kotak misteri di mana-mana",
      "📦🎁🧰🪜🏷️",
      "BARANG PECAH BELAH ⚠️|STOK RAHSIA 🤐|SUSUN ELOK!",
      "KOTAK TU MELOMPAT!!",
    ],
    [
      "Cebur! Jangan sampai basah",
      "🦆🏖️🍹⛱️🐠",
      "DILARANG TERJUN 🚫|ITIK BERTUGAS 🦆|AIR SEJUK!",
      "SERIBU ITIK SERANG SAYA!",
    ],
    [
      "Takhta Cikgu jadi sasaran",
      "👑💎🏰🕯️🌹",
      "TAKHTA DIRAJA 👑|HARTA KARUN 💎|HORMAT CIKGU!",
      "MAHKOTA SAYA MELEKAT!!",
    ],
    [
      "Pusing-pusing, pening Cikgu!",
      "🌀🏮⚔️🛡️🚩",
      "KUBU TERAKHIR 🚩|PUSING LAGI! 🌀|BOSS DI TENGAH",
      "KEPALA SAYA PUSINGGG!",
    ],
  ];
  const WARNA = ["#ff1744", "#ffea00", "#00e676", "#00b0ff", "#d500f9", "#ff9100"];
  let lapis = null;
  window.XT_T = T;
  /* lukisan hiasan (tanpa emoji) */
  const O_ = (x) => {
    x.fillStyle = "rgba(0,0,0,.2)";
    x.beginPath();
    x.ellipse(2, 11, 10, 4, 0, 0, 7);
    x.fill();
  };
  function XT_art(x, n, k) {
    const R = (a, b, w, h, c) => {
      x.fillStyle = c;
      x.fillRect(a, b, w, h);
    };
    const C = (a, b, r, c) => {
      x.fillStyle = c;
      x.beginPath();
      x.arc(a, b, r, 0, 7);
      x.fill();
    };
    const O = (a, b, rx, ry, c) => {
      x.fillStyle = c;
      x.beginPath();
      x.ellipse(a, b, rx, ry, 0, 0, 7);
      x.fill();
    };
    const P = (c, ...v) => {
      x.fillStyle = c;
      x.beginPath();
      x.moveTo(v[0], v[1]);
      for (let i = 2; i < v.length; i += 2) x.lineTo(v[i], v[i + 1]);
      x.closePath();
      x.fill();
    };
    const L = (c, w, ...v) => {
      x.strokeStyle = c;
      x.lineWidth = w;
      x.beginPath();
      x.moveTo(v[0], v[1]);
      for (let i = 2; i < v.length; i += 2) x.lineTo(v[i], v[i + 1]);
      x.stroke();
    };
    const lilin = () => {
      R(-3, -2, 6, 13, "#fff3e0");
      P("#ff9100", 0, -12, 4, -5, 0, -2, -4, -5);
      C(0, -5, 2, "#ffea00");
    };
    const pasu = (c) => {
      P("#8d5524", -7, 2, 7, 2, 5, 11, -5, 11);
      C(-5, -2, 5, "#2e7d32");
      C(5, -2, 5, "#388e3c");
      C(0, -6, 6, c);
    };
    const buku = () => {
      [
        ["#e53935", -10, 4],
        ["#1e88e5", -8, -1],
        ["#43a047", -9, -6],
      ].forEach(([c, a, b]) => {
        R(a, b, 18, 5, c);
        R(a + 13, b + 1, 5, 3, "#fffde7");
      });
    };
    const mangkuk = () => {
      P("#d32f2f", -11, 0, 11, 0, 6, 10, -6, 10);
      O(0, 0, 11, 4, "#ffe082");
      L("#fff", 1.5, -4, -4, -2, -8, -4, -11);
      L("#5d4037", 2, 2, 0, 11, -10);
    };
    const air = (c) => {
      P(c, -6, -6, 6, -6, 4, 10, -4, 10);
      R(-7, -8, 14, 3, "#fff");
      L("#e53935", 2, 1, -6, 5, -13);
    };
    const sate = () => {
      [-5, 4].forEach((a) => {
        L("#8d6e63", 1.5, a, 11, a, -11);
        [-8, -2, 4].forEach((b) => R(a - 3, b, 6, 5, "#a1451c"));
      });
    };
    const kelalang = (c) => {
      P("#e0f7fa", -3, -11, 3, -11, 3, -3, 10, 10, -10, 10, -3, -3);
      P(c, -6, 3, 6, 3, 10, 10, -10, 10);
      C(2, -14, 2, c);
      C(-2, 0, 1.5, c);
    };
    const lampion = () => {
      L("#555", 1, 0, -13, 0, -8);
      O(0, 0, 9, 8, "#e53935");
      R(-5, -9, 10, 3, "#ffd54f");
      R(-5, 6, 10, 3, "#ffd54f");
      L("#ffd54f", 1.5, 0, 9, 0, 14);
    };
    const belon = (c) => {
      O(0, -4, 8, 10, c);
      P(c, -2, 6, 2, 6, 0, 4);
      L("#666", 1, 0, 6, 3, 14);
      O(-3, -8, 2, 3, "#fff8");
    };
    const hantu = () => {
      x.fillStyle = "#fff";
      x.beginPath();
      x.arc(0, -2, 9, Math.PI, 0);
      x.lineTo(9, 11);
      x.lineTo(5, 7);
      x.lineTo(0, 11);
      x.lineTo(-5, 7);
      x.lineTo(-9, 11);
      x.fill();
      C(-3, -3, 2, "#111");
      C(3, -3, 2, "#111");
      O(0, 3, 2, 3, "#111");
    };
    const labu = () => {
      O(0, 2, 11, 9, "#ef6c00");
      O(0, 2, 5, 9, "#fb8c00");
      R(-1, -11, 3, 5, "#33691e");
      P("#ffea00", -6, 0, -2, 0, -4, -4);
      P("#ffea00", 6, 0, 2, 0, 4, -4);
      P("#ffea00", -5, 4, 5, 4, 0, 8);
    };
    const labah = () => {
      for (let a = 0; a < 6; a++) {
        const c = Math.cos(a * 1.047),
          d = Math.sin(a * 1.047);
        L("#fff9", 1, 0, 0, c * 13, d * 13);
      }
      [5, 10].forEach((r) => {
        x.beginPath();
        x.arc(0, 0, r, 0, 7);
        x.stroke();
      });
      C(3, 3, 3, "#212121");
    };
    const bunga = (c) => {
      L("#2e7d32", 2, 0, 0, 0, 11);
      for (let a = 0; a < 5; a++) C(Math.cos(a * 1.257) * 6, Math.sin(a * 1.257) * 6 - 3, 4, c);
      C(0, -3, 3, "#ffeb3b");
    };
    const rama = () => {
      O(-6, -3, 6, 7, "#ab47bc");
      O(6, -3, 6, 7, "#ab47bc");
      O(-4, 5, 4, 4, "#ffb300");
      O(4, 5, 4, 4, "#ffb300");
      R(-1, -7, 2, 15, "#222");
    };
    const pokok = () => {
      R(-2, 2, 5, 10, "#6d4c41");
      C(-5, 0, 6, "#2e7d32");
      C(6, 0, 6, "#2e7d32");
      C(0, -6, 8, "#43a047");
    };
    const bas = () => {
      R(-13, -8, 26, 15, "#fbc02d");
      [-10, -2, 6].forEach((a) => R(a, -5, 6, 5, "#81d4fa"));
      C(-7, 8, 3, "#222");
      C(7, 8, 3, "#222");
    };
    const beg = (c) => {
      x.strokeStyle = "#333";
      x.lineWidth = 2;
      x.strokeRect(-4, -10, 8, 5);
      R(-9, -6, 18, 16, c);
      R(-9, 0, 18, 2, "#0004");
    };
    const tiang = () => {
      R(-1, -4, 3, 16, "#546e7a");
      C(0, -7, 7, "#1565c0");
      R(-4, -8, 8, 3, "#fff");
    };
    const loceng = () => {
      P("#ffca28", -10, 6, -7, -4, 0, -9, 7, -4, 10, 6);
      R(-11, 6, 22, 3, "#ff8f00");
      C(0, -10, 2, "#ff8f00");
    };
    const katil = () => {
      R(-13, -6, 26, 14, "#5c6bc0");
      R(-11, -4, 8, 10, "#fff");
      R(-13, -9, 3, 20, "#4e342e");
    };
    const beruang = () => {
      C(-6, -8, 4, "#a1662f");
      C(6, -8, 4, "#a1662f");
      C(0, -2, 9, "#b97a3d");
      O(0, 1, 4, 3, "#ffe0b2");
      C(-3, -4, 1.5, "#111");
      C(3, -4, 1.5, "#111");
      C(0, 0, 1.5, "#111");
    };
    const kotak = () => {
      R(-10, -8, 20, 18, "#c68c53");
      R(-2, -8, 4, 18, "#ffe0a3");
      x.strokeStyle = "#6d4c41";
      x.lineWidth = 2;
      x.strokeRect(-10, -8, 20, 18);
    };
    const hadiah = () => {
      R(-9, -4, 18, 14, "#e91e63");
      R(-2, -4, 4, 14, "#ffeb3b");
      O(-4, -7, 4, 3, "#ffeb3b");
      O(4, -7, 4, 3, "#ffeb3b");
    };
    const tangga = () => {
      L("#8d6e63", 3, -6, 12, -4, -12);
      L("#8d6e63", 3, 6, 12, 4, -12);
      [-7, 0, 7].forEach((b) => L("#8d6e63", 2, -5, b, 5, b));
    };
    const itik = () => {
      O(0, 3, 10, 7, "#ffeb3b");
      C(5, -5, 6, "#ffeb3b");
      P("#ff6d00", 10, -6, 15, -3, 10, -2);
      C(6, -7, 1.5, "#111");
    };
    const payung = () => {
      L("#6d4c41", 2, 0, -6, 0, 13);
      x.fillStyle = "#e53935";
      x.beginPath();
      x.arc(0, -3, 12, Math.PI, 0);
      x.fill();
      P("#fff", 0, -15, 5, -3, -5, -3);
    };
    const ikan = () => {
      O(-2, 0, 9, 6, "#ff7043");
      P("#ff7043", 6, 0, 13, -6, 13, 6);
      C(-6, -2, 1.5, "#111");
    };
    const mahkota = () => {
      P("#ffd600", -11, 8, -11, -7, -5, 0, 0, -10, 5, 0, 11, -7, 11, 8);
      [-6, 0, 6].forEach((a) => C(a, 4, 2, "#e91e63"));
    };
    const permata = () => {
      P("#00e5ff", -9, -3, -4, -9, 4, -9, 9, -3, 0, 10);
      P("#b2ebf2", -4, -9, 4, -9, 0, -3);
    };
    const istana = () => {
      R(-11, -2, 22, 13, "#b0bec5");
      [-11, -3, 5].forEach((a) => R(a, -9, 6, 8, "#90a4ae"));
      R(-3, 3, 6, 8, "#4e342e");
    };
    const pusar = () => {
      x.strokeStyle = "#7c4dff";
      x.lineWidth = 2.5;
      x.beginPath();
      for (let a = 0; a < 14; a += 0.3) x.lineTo(Math.cos(a) * a * 0.85, Math.sin(a) * a * 0.85);
      x.stroke();
    };
    const pedang = () => {
      [-1, 1].forEach((d) => {
        L("#eceff1", 3, -9 * d, 9, 9 * d, -10);
        L("#ffb300", 3, -9 * d, 3, -3 * d, 9);
      });
    };
    const perisai = () => {
      P("#1e88e5", -9, -9, 9, -9, 8, 3, 0, 11, -8, 3);
      P("#ffd54f", 0, -6, 4, 0, 0, 6, -4, 0);
    };
    const bendera = () => {
      L("#6d4c41", 2, -7, 12, -7, -12);
      P("#ff1744", -6, -12, 11, -7, -6, -1);
    };
    [
      [buku, lilin, () => pasu("#43a047")],
      [mangkuk, () => air("#8d6e63"), sate],
      [() => kelalang("#00e676"), () => kelalang("#e040fb"), () => kelalang("#ff9100")],
      [lampion, sate, () => belon("#00b0ff")],
      [hantu, labu, labah],
      [() => bunga("#ff4081"), rama, pokok],
      [bas, () => beg("#8e24aa"), tiang],
      [loceng, katil, beruang],
      [kotak, hadiah, tangga],
      [itik, payung, ikan],
      [mahkota, permata, istana],
      [pusar, pedang, perisai, bendera],
    ][n].forEach((f, i, a) => {
      if (i == k % a.length) f();
    });
  }
  window.XT_hias = (n) => {
    const [s, ic, tanda, jerit] = T[n],
      m = XT_peta(n),
      g = m.g,
      c = document.createElement("canvas");
    c.width = 1000;
    c.height = 620;
    const x = c.getContext("2d");
    let r = n * 97 + 13;
    const rnd = (k) => (r = (r * 75 + 74) % 65537) % k;
    const jauh = (i, j) => [m.st, m.it, m.tg, m.ex].every((a) => Math.abs(a[0] - i) > 3 || Math.abs(a[1] - j) > 2);
    g.forEach((row, j) =>
      row.forEach((v, i) => {
        const px = 20 + i * 16,
          py = 40 + j * 16;
        if (v == 1) {
          x.fillStyle = `hsl(${n * 30},60%,${(i + j) % 2 ? 32 : 40}%)`;
          x.fillRect(px, py, 16, 16);
          x.fillStyle = WARNA[n % 6];
          x.fillRect(px, py, 16, 3);
        } else if (!v && (i + j) % 2) {
          x.fillStyle = `hsla(${n * 30},80%,55%,.13)`;
          x.fillRect(px, py, 16, 16);
        }
      }),
    );
    x.textAlign = "center";
    x.textBaseline = "middle";
    for (let k = 0, d = 0; k < 600 && d < 38; k++) {
      const i = 2 + rnd(56),
        j = 2 + rnd(31);
      if (g[j][i] || !jauh(i, j)) continue;
      const z = 0.8 + rnd(5) / 10;
      x.save();
      x.translate(28 + i * 16, 48 + j * 16);
      x.scale(z, z);
      O_(x);
      XT_art(x, XT_L[n][9] != null ? XT_L[n][9] : n % 12, d);
      x.restore();
      d++;
    }
    tanda.split("|").forEach((t, k) => {
      t = tr(t)
        .replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "")
        .trim();
      const cx = [190, 500, 810][k],
        cy = [128, 306, 492][k];
      x.save();
      x.translate(cx, cy);
      x.rotate((k - 1) * 0.06);
      x.font = "900 16px system-ui";
      const w = x.measureText(t).width + 22;
      x.globalAlpha = 0.5;
      x.fillStyle = WARNA[(n + k * 2) % 6];
      x.fillRect(-w / 2, -15, w, 30);
      x.strokeStyle = "#fff";
      x.lineWidth = 3;
      x.strokeRect(-w / 2, -15, w, 30);
      x.lineWidth = 4;
      x.strokeStyle = "#111";
      x.strokeText(t, 0, 1);
      x.fillStyle = "#fff";
      x.fillText(t, 0, 1);
      x.restore();
    });
    lapis = c;
    LV[35].story = s + " " + m.s;
    pranks[35].txt = jerit + " " + m.r.slice(-2);
  };
  const asal = drawP;
  drawP = function () {
    if (lv == 35 && lapis && String(LV[35].no).startsWith("Level Tambahan")) {
      const t = performance.now() / 1000;
      X.save();
      X.drawImage(lapis, 0, 0);
      // bendera, lampu kelip & konfeti
      for (let i = 0; i < 30; i++) {
        const bx = 36 + i * 32;
        X.fillStyle = WARNA[i % 6];
        X.beginPath();
        X.moveTo(bx, 56);
        X.lineTo(bx + 22, 56);
        X.lineTo(bx + 11, 74 + Math.sin(t * 3 + i) * 3);
        X.fill();
        X.globalAlpha = 0.5 + 0.5 * Math.sin(t * 5 + i * 1.7);
        X.beginPath();
        X.arc(bx + 10, 592, 5, 0, 7);
        X.fill();
        X.globalAlpha = 1;
      }
      for (let i = 0; i < 34; i++) {
        X.fillStyle = WARNA[i % 6];
        X.fillRect(30 + ((i * 137 + Math.sin(t + i) * 25) % 940), 50 + ((i * 53 + t * (18 + (i % 4) * 7)) % 540), 5, 3);
      }
      X.restore();
    }
    asal.apply(this, arguments);
  };
})();
