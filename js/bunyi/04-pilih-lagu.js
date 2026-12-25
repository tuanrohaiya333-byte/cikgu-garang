/* ===== PILIH LAGU: lagu jukebox untuk menu, intip & kena kejar ===== */
(() => {
  const m2f = (n) => 440 * Math.pow(2, (n - 69) / 12);
  let KEY = 1,
    KELUAR = null,
    NB = null;
  /* enjin ini main melalui AC milik game, ke saluran sendiri (KELUAR) */
  function mN(f, t, d, ty, v) {
    const o = AC.createOscillator(),
      g = AC.createGain();
    o.type = ty;
    o.frequency.setValueAtTime(f * KEY, t);
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g);
    g.connect(KELUAR);
    o.start(t);
    o.stop(t + d + 0.02);
  }
  function mH(t, d, v) {
    if (!NB) {
      const n = (AC.sampleRate * 0.2) | 0;
      NB = AC.createBuffer(1, n, AC.sampleRate);
      const a = NB.getChannelData(0);
      for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1;
    }
    const s = AC.createBufferSource(),
      f = AC.createBiquadFilter(),
      g = AC.createGain();
    s.buffer = NB;
    f.type = "highpass";
    f.frequency.value = 6000;
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    s.connect(f);
    f.connect(g);
    g.connect(KELUAR);
    s.start(t);
    s.stop(t + d);
  }
  function mK(t) {
    const o = AC.createOscillator(),
      g = AC.createGain();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(40, t + 0.12);
    g.gain.setValueAtTime(0.7, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    o.connect(g);
    g.connect(KELUAR);
    o.start(t);
    o.stop(t + 0.15);
  }
  /* ---- lagu asal game ---- */
  const BS = [0, 3, 6, 8, 11, 14],
    BO = [0, 7, 12, 0, 7, 12],
    LS = [0, 1, 2, 1, 2, 1, 0, 1],
    AR = [0, 1, 2, 1, 0, 2, 1, 2, 0, 1, 2, 1, 2, 1, 2, 1];
  function mPlay(md, s, t) {
    const b = (s >> 4) & 3,
      q = s & 15;
    if (!md) {
      const r = [36, 33, 29, 31][b],
        c = b == 1 ? [0, 3, 7] : [0, 4, 7],
        i = BS.indexOf(q);
      if (i >= 0) mN(m2f(r + BO[i]), t, 0.16, "triangle", 0.5);
      if (!(q & 1)) mN(m2f(r + 24 + c[LS[q >> 1] % 3]), t, 0.09, "square", 0.07);
      if (q == 4 || q == 12) mH(t, 0.04, 0.03);
    } else {
      const r = [33, 29, 31, 28][b],
        c = b ? [0, 4, 7] : [0, 3, 7];
      if (q % 4 == 0) mK(t);
      if (q & 1) mH(t, 0.03, 0.07);
      if (q == 4 || q == 12) mH(t, 0.1, 0.18);
      mN(m2f(r + (q & 1 ? 12 : 0)), t, 0.08, "sawtooth", 0.2);
      mN(m2f(r + 36 + c[AR[q]] + (q > 7 ? 12 : 0)), t, 0.07, "square", 0.09);
    }
  }
  function rmxPlay(md, s, t) {
    const b = (s >> 4) & 3,
      q = s & 15,
      sec = (s >> 4) & 7,
      drop = sec >= 4,
      P = (n, d, w, v, o) => mN(m2f(n), t + (o || 0), d, w, v);
    if (!md) {
      /* INTIP: funk lo-fi, hi-hat berayun */
      const r = [36, 33, 29, 31][b],
        c = b == 1 ? [0, 3, 7] : [0, 4, 7],
        sw = q & 1 ? 0.028 : 0,
        i = BS.indexOf(q);
      if (i >= 0) {
        P(r + BO[i], 0.18, "triangle", 0.5);
        P(r + BO[i] + 12, 0.07, "sawtooth", 0.04);
      }
      if (q == 0 || q == 10 || (drop && q == 8)) mK(t);
      if (q == 4 || q == 12) {
        mH(t, 0.11, 0.13);
        P(62, 0.06, "triangle", 0.12);
      }
      mH(t + sw, 0.025, q & 1 ? 0.035 : 0.018);
      if (q == 0) c.forEach((n) => P(r + 24 + n, 1.6, "sine", 0.035));
      if (!(q & 1)) {
        const n = r + 24 + c[LS[q >> 1] % 3] + (drop ? 12 : 0);
        P(n, 0.1, "square", 0.06);
        P(n, 0.1, "square", 0.022, 0.216);
      }
      if (drop && (q == 7 || q == 15)) P(r + 48 + c[2], 0.09, "sine", 0.09);
    } else {
      /* KEJAR: EDM, bass mengepam, snare roll & riser */
      const r = [33, 29, 31, 28][b],
        c = b ? [0, 4, 7] : [0, 3, 7],
        roll = (sec == 3 || sec == 7) && q >= 8;
      if (q % 4 == 0 && !(roll && q >= 12)) mK(t);
      if (q % 4 == 2) {
        mH(t, 0.09, 0.14);
        P(r, 0.12, "sawtooth", 0.26);
        P(r + 12, 0.1, "square", 0.08);
      } else if (q % 4) P(r + (q & 1 ? 12 : 0), 0.07, "sawtooth", 0.14);
      if (q == 4 || q == 12) mH(t, 0.13, 0.2);
      if (roll) {
        mH(t, 0.05, 0.06 + (q - 8) * 0.018);
        P(60 + q, 0.06, "square", 0.05);
      }
      if (q & 1) mH(t, 0.025, 0.06);
      const n = r + 36 + c[AR[q]] + (q > 7 ? 12 : 0);
      if (drop) {
        P(n, 0.08, "square", 0.08);
        P(n + 0.12, 0.09, "sawtooth", 0.05);
        P(n, 0.06, "square", 0.03, 0.133);
      } else if (q % 3 == 0) P(n, 0.1, "square", 0.09);
      if (q == 0 && !((s >> 4) & 1)) [0, c[1], 7].forEach((k) => P(r + 24 + k, 0.3, "sawtooth", 0.06));
    }
  }
  /* ---- versi extended: susunan lagu penuh ---- */
  const SEK = [
      ["Intro", 4],
      ["Verse", 8],
      ["Build-up", 4],
      ["Chorus", 8],
      ["Breakdown", 8],
      ["Verse 2", 8],
      ["Chorus akhir ⬆", 12],
      ["Outro", 4],
    ],
    PANJANG = SEK.reduce((a, x) => a + x[1], 0);
  function bahagian(s, L, P) {
    L = L || SEK;
    P = P || PANJANG;
    let bar = (s >> 4) % P;
    for (let i = 0; i < L.length; i++) {
      if (bar < L[i][1]) return { i, bar, n: L[i][1], nama: L[i][0] };
      bar -= L[i][1];
    }
  }
  /* hook baharu: nombor = not kord (0,1,2) atau oktaf (3), -1 = rehat */
  const HOOK = [
    2, -1, 1, 2, -1, 3, -1, 2, 1, -1, 0, 1, -1, -1, -1, -1, 2, -1, 1, 2, -1, 3, -1, 4, 3, -1, 2, -1, 1, -1, 0, -1,
  ];
  function ext(rm, md, s, t) {
    const S = bahagian(s),
      q = s & 15,
      b = S.bar & 3,
      i = S.i,
      akhir = S.bar == S.n - 1;
    const r = md ? [33, 29, 31, 28][b] : [36, 33, 29, 31][b],
      c = md ? (b ? [0, 4, 7] : [0, 3, 7]) : b == 1 ? [0, 3, 7] : [0, 4, 7],
      x = b * 16 + q;
    const P = (n, d, w, v, o) => mN(m2f(n), t + (o || 0), d, w, v),
      asas = () => (rm ? rmxPlay(md, x + (i >= 5 ? 64 : 0), t) : mPlay(md, x, t));
    const nada = (k) => (k > 2 ? c[k - 3] + 12 : c[k]);
    const hook = (v) => {
      const k = HOOK[(S.bar & 1) * 16 + q];
      if (k < 0) return;
      const n = r + 36 + nada(k);
      P(n, md ? 0.1 : 0.17, rm ? "sawtooth" : "square", v);
      P(n, md ? 0.08 : 0.12, "triangle", v, md ? 0.133 : 0.216);
    };
    const pad = (v) => {
      if (q == 0) c.forEach((k) => P(r + 24 + k, md ? 1.3 : 2.1, "sine", v));
    };
    KEY = i == 6 ? Math.pow(2, 2 / 12) : 1;
    try {
      if (i == 0) {
        /* intro: bahagian masuk satu-satu */
        if (S.bar >= 1) {
          const j = BS.indexOf(q);
          if (j >= 0) P(r + BO[j], 0.15, "triangle", 0.4);
        }
        if (!(q & 1)) mH(t, 0.03, 0.02 + S.bar * 0.012);
        if (md && q % 4 == 0 && S.bar >= 2) mK(t);
        pad(0.04);
      } else if (i == 2) {
        /* build-up: roll makin rapat */
        asas();
        const rapat = S.bar < 2 ? 4 : S.bar < 3 ? 2 : 1;
        if (q % rapat == 0) mH(t, 0.06, 0.04 + S.bar * 0.03);
        if (akhir && q >= 8) P(60 + q, 0.07, "square", 0.04 + (q - 8) * 0.005);
      } else if (i == 4) {
        /* breakdown: tenang, lepas tu naik balik */
        pad(0.06);
        if (q == 0 || q == 10) P(r, 0.5, "triangle", 0.3);
        if (!(q & 1)) {
          const n = r + 36 + c[LS[q >> 1] % 3];
          P(n, 0.3, "sine", 0.09);
          P(n, 0.2, "sine", 0.035, 0.3);
        }
        if (S.bar >= 4) {
          if (q % 4 == 0) mK(t);
          if (q & 1) mH(t, 0.02, 0.03 + (S.bar - 4) * 0.012);
        }
        if (akhir && q >= 12) mH(t, 0.09, 0.15);
      } else if (i == 7) {
        /* outro: perlahan-lahan hilang */
        const v = 1 - S.bar / 4;
        if (!akhir) {
          const j = BS.indexOf(q);
          if (j >= 0) P(r + BO[j], 0.18, "triangle", 0.4 * v);
          if (q % 4 == 0) {
            P(r + 36 + c[(q / 4) % 3], 0.3, "square", 0.05 * v);
            if (md) mK(t);
          }
        } else if (q == 0) {
          mK(t);
          mH(t, 0.18, 0.12);
          [0, c[1], 7, 12].forEach((k) => P((md ? 33 : 36) + 24 + k, 2, "triangle", 0.1));
        }
      } else {
        asas();
        if (i == 3 || i == 6) {
          hook(rm ? 0.045 : 0.055);
          if (q == 0 && b == 0) {
            mK(t);
            mH(t, 0.19, 0.14);
          }
        }
        if (i == 5) {
          pad(0.03);
          if (q % 4 == 2) P(r + 48 + c[(q >> 2) % 3], 0.12, "sine", 0.06);
        }
        if (i == 6) {
          if (!md && (q == 0 || q == 8)) mK(t);
          if (q == 14) P(r + 48 + c[2], 0.12, "square", 0.04);
        }
        if (akhir && q >= 12) mH(t, 0.08, 0.1 + (q - 12) * 0.03);
      }
    } finally {
      KEY = 1;
    }
  }
  const MNL = [
      72, 0, 76, 0, 79, 0, 76, 0, 72, 0, 76, 0, 79, 81, 79, 0, 77, 0, 81, 0, 84, 0, 81, 0, 77, 0, 81, 0, 79, 77, 76, 0,
      74, 0, 77, 0, 81, 0, 77, 0, 74, 0, 77, 0, 76, 74, 72, 0, 67, 0, 71, 0, 74, 0, 71, 0, 67, 0, 72, 76, 79, 76, 72, 0,
    ],
    MNB = [48, 48, 55, 55, 53, 53, 60, 60, 50, 50, 57, 57, 43, 43, 55, 55];
  function mnPlay(s, t) {
    const i = s % 64,
      n = MNL[i];
    if (n) mN(m2f(n), t, 0.13, "square", 0.09);
    if (i % 2 == 0) mN(m2f(MNB[i >> 2] - 12), t, 0.26, "triangle", 0.12);
    if (i % 8 == 0) mN(70, t, 0.1, "triangle", 0.14);
    if (i % 2 == 1) mN(5200, t, 0.03, "square", 0.02);
  }
  const MEL = [
      72, 76, 79, 76, 74, 77, 81, 77, 72, 76, 79, 84, 83, 79, 76, 74, 69, 72, 76, 72, 71, 74, 77, 74, 67, 71, 74, 79,
      77, 74, 72, 67,
    ],
    CB = [48, 53, 55, 48];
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
  /* ---- Muzik Ceria: REMIX + EXTENDED ---- */
  function rmxCheer(md, s, t) {
    const b = (s >> 4) & 3,
      q = s & 15,
      sec = (s >> 4) & 7,
      drop = sec >= 4,
      n = MEL[(s >> 1) & 31],
      r = CB[b],
      c = [0, 4, 7],
      P = (nn, d, w, v, o) => mN(m2f(nn), t + (o || 0), d, w, v);
    if (!md) {
      /* biasa: lo-fi pastel, hi-hat berayun, loceng lembut */
      if (q == 0 || q == 10 || (drop && q == 8)) mK(t);
      if (q == 4 || q == 12) {
        mH(t, 0.11, 0.13);
        P(64, 0.05, "triangle", 0.1);
      }
      mH(t + (q & 1 ? 0.028 : 0), 0.025, q & 1 ? 0.032 : 0.016);
      if (q == 0 || q == 6 || q == 10) P(r - (q == 10 ? 5 : 0), 0.22, "triangle", 0.4);
      if (q == 0) c.forEach((k) => P(r + 12 + k, 1.8, "sine", 0.034));
      if (!(q & 1)) {
        P(n + 12, 0.13, "sine", 0.075);
        P(n + 12, 0.1, "sine", 0.026, 0.216);
        if (drop) P(n, 0.09, "triangle", 0.04);
      }
      if (drop && q % 4 == 3) P(r + 36 + c[(q >> 2) % 3], 0.08, "sine", 0.06);
    } else {
      /* kejar: EDM ceria, bass mengepam, snare roll */
      const roll = (sec == 3 || sec == 7) && q >= 8;
      if (q % 4 == 0 && !(roll && q >= 12)) mK(t);
      if (q % 4 == 2) {
        mH(t, 0.09, 0.14);
        P(r, 0.12, "sawtooth", 0.24);
        P(r + 12, 0.1, "square", 0.07);
      }
      if (q == 4 || q == 12) mH(t, 0.13, 0.2);
      if (roll) {
        mH(t, 0.05, 0.06 + (q - 8) * 0.018);
        P(60 + q, 0.06, "square", 0.05);
      }
      if (q & 1) mH(t, 0.025, 0.06);
      if (!(q & 1)) {
        P(n + 12, 0.1, "square", 0.07);
        P(n + 24, 0.06, "sine", 0.04);
      } else P(r + 36 + c[AR[q]] + (q > 7 ? 12 : 0), 0.07, "square", 0.06);
      if (drop && (q == 0 || q == 6 || q == 10)) c.forEach((k) => P(r + 24 + k, 0.14, "sawtooth", 0.04));
    }
  }
  function extC(rm, md, s, t) {
    const S = bahagian(s),
      q = s & 15,
      b = S.bar & 3,
      i = S.i,
      akhir = S.bar == S.n - 1,
      c = [0, 4, 7],
      r = CB[b],
      x = b * 16 + q,
      n = MEL[(x >> 1) & 31],
      P = (nn, d, w, v, o) => mN(m2f(nn), t + (o || 0), d, w, v),
      asas = () => (rm ? rmxCheer(md, x + (i >= 5 ? 64 : 0), t) : cheer(x, t, md)),
      pad = (v) => {
        if (q == 0) c.forEach((k) => P(r + 12 + k, md ? 1.3 : 2.1, "sine", v));
      };
    KEY = i == 6 ? Math.pow(2, 2 / 12) : 1;
    try {
      if (i == 0) {
        /* intro: masuk satu-satu */
        if (S.bar >= 1 && (q == 0 || q == 6 || q == 10)) P(r, 0.2, "triangle", 0.35);
        if (!(q & 1)) mH(t, 0.03, 0.02 + S.bar * 0.012);
        if (S.bar >= 2 && q % 4 == 0) P(n + 12, 0.2, "sine", 0.06);
        if (md && q % 4 == 0 && S.bar >= 2) mK(t);
        pad(0.04);
      } else if (i == 2) {
        /* build-up */
        asas();
        const rapat = S.bar < 2 ? 4 : S.bar < 3 ? 2 : 1;
        if (q % rapat == 0) mH(t, 0.06, 0.04 + S.bar * 0.03);
        if (akhir && q >= 8) P(60 + q, 0.07, "square", 0.04 + (q - 8) * 0.005);
      } else if (i == 4) {
        /* breakdown: tenang, naik balik */
        pad(0.06);
        if (q == 0 || q == 10) P(r, 0.5, "triangle", 0.3);
        if (!(q & 1)) {
          P(n + 12, 0.3, "sine", 0.08);
          P(n + 12, 0.2, "sine", 0.03, 0.3);
        }
        if (S.bar >= 4) {
          if (q % 4 == 0) mK(t);
          if (q & 1) mH(t, 0.02, 0.03 + (S.bar - 4) * 0.012);
        }
        if (akhir && q >= 12) mH(t, 0.09, 0.15);
      } else if (i == 7) {
        /* outro */
        const v = 1 - S.bar / 4;
        if (!akhir) {
          if (q == 0 || q == 6 || q == 10) P(r, 0.2, "triangle", 0.4 * v);
          if (!(q & 1)) P(n + 12, 0.12, "sine", 0.07 * v);
          if (q % 4 == 0 && md) mK(t);
        } else if (q == 0) {
          mK(t);
          mH(t, 0.18, 0.12);
          [0, 4, 7, 12].forEach((k) => P(60 + k, 2, "triangle", 0.1));
        }
      } else {
        asas();
        if (i == 3 || i == 6) {
          if (!(q & 1)) P(n + 12, 0.08, "triangle", rm ? 0.04 : 0.05);
          if (q % 4 == 2) P(r + 36 + c[(q >> 2) % 3], 0.12, "sine", 0.05);
          if (q == 0 && b == 0) {
            mK(t);
            mH(t, 0.19, 0.14);
          }
        }
        if (i == 5) {
          pad(0.03);
          if (q % 4 == 2) P(r + 48 + c[(q >> 2) % 3], 0.12, "sine", 0.06);
        }
        if (i == 6) {
          if (!md && (q == 0 || q == 8)) mK(t);
          if (q == 14) P(r + 48 + c[2], 0.12, "square", 0.04);
        }
        if (akhir && q >= 12) mH(t, 0.08, 0.1 + (q - 12) * 0.03);
      }
    } finally {
      KEY = 1;
    }
  }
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
    ].forEach((a) => {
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
  const _ = null,
    LAGU = {
      tambah: {
        akar: [48, 53, 55, 48],
        jenis: "triangle",
        A: [0, _, 4, 7, 9, _, 7, 4, 0, _, 2, 4, 7, _, _, _],
        B: [0, 4, 7, 4, 9, 7, 4, 7, 12, 7, 9, 7, 4, 2, 0, 2],
      },
      adv: {
        akar: [45, 45, 41, 44],
        jenis: "sawtooth",
        A: [0, _, _, 3, _, _, 7, _, 8, _, 7, _, 3, _, _, _],
        B: [0, 12, 3, 12, 7, 12, 3, 12, 8, 12, 7, 6, 3, 2, 1, 0],
      },
      xmas: {
        akar: [53, 58, 60, 53],
        jenis: "sine",
        A: [7, _, 9, 7, 4, _, 0, _, 2, 4, 5, 2, 4, _, _, _],
        B: [12, 11, 9, 7, 12, 11, 9, 7, 5, 9, 12, 9, 7, 4, 2, 4],
      },
    };
  function lagu(G, mode, step, t) {
    const q = step % 16,
      bar = (step >> 4) % 4,
      r = G.akar[bar],
      n = (mode ? G.B : G.A)[q];
    if (n !== _) {
      mN(m2f(r + 24 + n), t, mode ? 0.09 : 0.16, G.jenis, G.jenis == "sawtooth" ? 0.07 : 0.14);
      if (G == LAGU.xmas) mN(m2f(r + 36 + n), t, 0.22, "sine", 0.05);
    }
    if (mode) {
      mN(m2f(r - 12 + (q % 2 ? 12 : 0)), t, 0.07, "square", 0.09);
      if (q % 4 == 0) mN(60, t, 0.09, "sine", 0.3);
      if (q % 4 == 2) mN(1800, t, 0.02, "square", 0.04);
    } else {
      if (q % 4 == 0) mN(m2f(r - 12 + (q == 8 ? 7 : 0)), t, 0.3, "triangle", 0.18);
      if (q % 4 == 2)
        [0, 4, 7].forEach((c) => mN(m2f(r + 12 + (G == LAGU.adv && c == 4 ? 3 : c)), t, 0.1, "sine", 0.04));
    }
  }
  const ENGL = [
      76, 0, 79, 0, 84, 0, 79, 0, 81, 0, 84, 0, 88, 0, 84, 0, 83, 0, 79, 0, 76, 0, 79, 0, 77, 0, 81, 0, 84, 0, 0, 0,
    ],
    ENGB = [48, 55, 45, 53],
    NOTES = [110, 130.8, 164.8, 146.8, 98, 123.5, 82.4];
  function eng(s, t) {
    const n = ENGL[s % 32];
    if (n) {
      mN(m2f(n), t, 0.55, "triangle", 0.11);
      if (s % 2 == 1) mN(m2f(n + 12), t, 0.14, "square", 0.03);
    }
    if (s % 8 == 0) mN(m2f(ENGB[(s >> 3) % 4] - 12), t, 1.5, "triangle", 0.13);
  }
  /* ---- Level Tambahan & Level Advance: REMIX + EXTENDED (susunan baharu, lain daripada Intip & Ceria) ---- */
  const SEKT = [
      ["Hook Terus", 4],
      ["Peta Terbuka", 8],
      ["Tangga Naik", 4],
      ["Gema", 8],
      ["Hook Balik ⬆", 8],
      ["Detik Hening", 4],
      ["Pelepasan ⬆⬆", 8],
      ["Tamat Mengejut", 4],
    ],
    PJT = SEKT.reduce((a, x) => a + x[1], 0);
  const SEKA = [
      ["Denyut", 4],
      ["Amaran", 8],
      ["Letusan", 8],
      ["Rangkak", 4],
      ["Pusaran ⬆", 8],
      ["Kegelapan Penuh", 8],
      ["Henti Kaset", 4],
    ],
    PJA = SEKA.reduce((a, x) => a + x[1], 0);
  function rmxT(md, s, t) {
    const G = LAGU.tambah,
      b = (s >> 4) & 3,
      q = s & 15,
      sec = (s >> 4) & 7,
      drop = sec >= 4,
      r = G.akar[b],
      n = (md ? G.B : G.A)[q],
      P = (k, d, w, v, o) => mN(m2f(k), t + (o || 0), d, w, v);
    if (!md) {
      /* biasa: bossa lo-fi */
      if (q == 0 || q == 10) mK(t);
      if (q == 3 || q == 6 || q == 12) {
        mH(t, 0.04, 0.07);
        P(88, 0.04, "triangle", 0.07);
      }
      mH(t + (q & 1 ? 0.03 : 0), 0.02, 0.016);
      if (q == 0 || q == 8) P(r - 12, 0.25, "triangle", 0.4);
      if (q == 6 || q == 14) P(r - 5, 0.2, "triangle", 0.32);
      if (q == 0 || q == 6 || q == 11) [0, 4, 7, 11].forEach((k) => P(r + 12 + k, 0.45, "sine", 0.03));
      if (n != null) {
        P(r + 24 + n, 0.16, "sine", 0.09);
        P(r + 24 + n, 0.12, "sine", 0.03, 0.216);
        if (drop) P(r + 36 + n, 0.1, "triangle", 0.035);
      }
    } else {
      /* kejar: synthwave */
      if (q % 4 == 0) mK(t);
      if (q == 4 || q == 12) {
        mH(t, 0.14, 0.2);
        P(70, 0.1, "square", 0.07);
      }
      P(r - 12 + (q % 4 == 2 ? 12 : 0), 0.07, "sawtooth", 0.2);
      if (q & 1) mH(t, 0.02, 0.05);
      if (n != null) {
        P(r + 24 + n, 0.08, "square", 0.08);
        P(r + 24.12 + n, 0.08, "sawtooth", 0.035);
      }
      if (drop && q % 4 == 2) [0, 4, 7].forEach((k) => P(r + 24 + k, 0.12, "sawtooth", 0.04));
      if ((sec == 3 || sec == 7) && q >= 8) {
        mH(t, 0.05, 0.06 + (q - 8) * 0.018);
        P(60 + q, 0.06, "square", 0.05);
      }
    }
  }
  function extT(rm, md, s, t) {
    const G = LAGU.tambah,
      S = bahagian(s, SEKT, PJT),
      q = s & 15,
      b = S.bar & 3,
      i = S.i,
      akhir = S.bar == S.n - 1,
      r = G.akar[b],
      c = [0, 4, 7],
      x = b * 16 + q,
      n = (md ? G.B : G.A)[q],
      sd = md ? 0.089 : 0.144,
      P = (k, d, w, v, o) => mN(m2f(k), t + (o || 0), d, w, v),
      asas = () => (rm ? rmxT(md, x + (i >= 4 ? 64 : 0), t) : lagu(G, md, x, t)),
      oct = (v) => {
        if (n != null) P(r + 36 + n, 0.08, "square", v);
      },
      arp = (v) => {
        if (q % 4 == 2) P(r + 36 + c[(q >> 2) % 3], 0.1, "sine", v);
      };
    KEY = [1, 1, 1, 1, Math.pow(2, 2 / 12), 1, Math.pow(2, 4 / 12), 1][i];
    try {
      if (i == 0) {
        asas();
        if (q == 0 && S.bar == 0) mH(t, 0.22, 0.16);
        if (q % 8 == 0) mK(t);
      } /* hook terus, tanpa intro */
      else if (i == 1) {
        /* groove berjalan */
        if (q % 2 == 0) P(r - 12 + [0, 7, 12, 7][(q >> 1) & 3], 0.12, "triangle", 0.3);
        if (n != null) P(r + 12 + n, 0.12, "sine", 0.12);
        if (q % 2 == 0) mH(t, 0.03, 0.03);
        if (q == 0 || q == 8) mK(t);
        if (q == 4 || q == 12) mH(t, 0.1, 0.1);
      } else if (i == 2) {
        /* tangga naik: arpeggio memanjat */
        if (q % 2 == 0) P(r + 24 + c[(q >> 1) % 3] + 12 * (q >> 3) + (S.bar >> 1) * 12, 0.07, "square", 0.07);
        if (q % 4 == 0) mK(t);
        if (q == 0) c.forEach((k) => P(r + 12 + k, 1.2, "sine", 0.03));
        if (S.bar == 3 && q >= 8) {
          mH(t, 0.05, 0.06 + (q - 8) * 0.018);
          P(60 + q, 0.06, "square", 0.05);
        }
      } else if (i == 3) {
        /* gema: melodi bergema */
        if (n != null) {
          P(r + 24 + n, 0.1, "triangle", 0.1);
          P(r + 24 + n, 0.08, "triangle", 0.05, sd * 3);
          P(r + 24 + n, 0.06, "triangle", 0.025, sd * 6);
        }
        if (q == 0) c.forEach((k) => P(r + 12 + k, 2, "sine", 0.035));
        if (q % 4 == 2) mH(t, 0.04, 0.04);
        if (q == 0 && (S.bar & 1) == 0) mK(t);
      } else if (i == 4) {
        asas();
        oct(0.035);
        arp(0.05);
        if (q % 8 == 0 && !md) mK(t);
      } /* hook balik, naik kunci */
      else if (i == 5) {
        /* kotak muzik */
        if (n != null) {
          P(r + 36 + n, 0.35, "sine", 0.08);
          P(r + 36 + n, 0.25, "sine", 0.03, 0.3);
        }
        if (q == 0) c.forEach((k) => P(r + 24 + k, 1.6, "sine", 0.03));
        if (q == 0 && S.bar == 0) P(55, 0.35, "sine", 0.3);
        if (akhir && q >= 4 && q % 2 == 0) mH(t, 0.06, 0.03 + (q - 4) * 0.006);
      } else if (i == 6) {
        asas();
        oct(0.04);
        arp(0.06);
        if (q % 4 == 0) mK(t);
        if (q == 0 && b == 0) mH(t, 0.22, 0.18);
      } /* pelepasan, naik lagi */
      else {
        /* tamat mengejut: berhenti-henti, tiada fade */
        if (!akhir) {
          if (q == 0) {
            c.forEach((k) => P(r + 24 + k, 0.12, "square", 0.07));
            mK(t);
          }
          if (q == 8 && S.bar == 2) c.forEach((k) => P(r + 36 + k, 0.1, "square", 0.05));
        } else if (q == 0) {
          mK(t);
          mH(t, 0.3, 0.2);
          [0, 4, 7, 12].forEach((k) => P(r + 24 + k, 0.6, "square", 0.08));
        }
      }
    } finally {
      KEY = 1;
    }
  }
  function rmxA(md, s, t) {
    const G = LAGU.adv,
      b = (s >> 4) & 3,
      q = s & 15,
      sec = (s >> 4) & 7,
      drop = sec >= 4,
      r = G.akar[b],
      n = (md ? G.B : G.A)[q],
      P = (k, d, w, v, o) => mN(m2f(k), t + (o || 0), d, w, v);
    if (!md) {
      /* biasa: trip-hop separuh-masa, gelap */
      if (q == 0 || (drop && q == 10)) mK(t);
      if (q == 8) {
        mH(t, 0.16, 0.16);
        P(52, 0.12, "triangle", 0.22);
      }
      if (q % 2 == 0) mH(t + (q & 2 ? 0.03 : 0), 0.025, q % 4 ? 0.014 : 0.026);
      if (q == 0) {
        P(r - 12, 0.9, "sine", 0.45);
        [0, 3, 7].forEach((k) => P(r + 12 + k, 1.8, "sawtooth", 0.025));
      }
      if (n != null) {
        P(r + 24 + n, 0.2, "sawtooth", 0.05);
        P(r + 24 + n, 0.14, "sawtooth", 0.02, 0.3);
      }
      if ((q * 7 + s) % 11 == 0) mH(t, 0.01, 0.025);
    } else {
      /* kejar: EDM berat, bass bergoyang */
      if (q == 0 || q == 6 || (drop && q % 4 == 0)) mK(t);
      if (q == 8) {
        mH(t, 0.14, 0.22);
        P(55, 0.1, "sawtooth", 0.15);
      }
      if (q % 2 == 0) P(r - 12 + (q & 2 ? 12 : 0), 0.09, "sawtooth", 0.28);
      if (n != null) {
        P(r + 24 + n, 0.07, "square", 0.08);
        if (drop) P(r + 36 + n, 0.06, "sawtooth", 0.04);
      }
      if (q & 1) mH(t, 0.02, 0.05);
      if ((sec == 3 || sec == 7) && q >= 8) {
        mH(t, 0.05, 0.06 + (q - 8) * 0.018);
        P(60 + q, 0.06, "square", 0.05);
      }
    }
  }
  function extA(rm, md, s, t) {
    const G = LAGU.adv,
      S = bahagian(s, SEKA, PJA),
      q = s & 15,
      b = S.bar & 3,
      i = S.i,
      akhir = S.bar == S.n - 1,
      r = G.akar[b],
      c = [0, 3, 7],
      x = b * 16 + q,
      n = (md ? G.B : G.A)[q],
      sd = md ? 0.089 : 0.144,
      P = (k, d, w, v, o) => mN(m2f(k), t + (o || 0), d, w, v),
      asas = () => (rm ? rmxA(md, x + (i >= 2 ? 64 : 0), t) : lagu(G, md, x, t));
    KEY = i == 4 ? Math.pow(2, (S.bar >> 1) / 12) : i == 6 && akhir ? Math.pow(2, -q / 20) : 1;
    try {
      if (i == 0) {
        /* denyut: dram + bass sahaja */
        if (q % 4 == 0) mK(t);
        if (q == 8) mH(t, 0.14, 0.14);
        if (q & 1) mH(t, 0.02, 0.03);
        if (q % 2 == 0) P(r - 12, 0.14, "sawtooth", 0.22 + (S.bar >= 2 ? 0.04 : 0));
        if (S.bar >= 2 && q == 14) mH(t, 0.08, 0.1);
      } else if (i == 1) {
        /* amaran: stab kord, melodi menjelma separuh akhir */
        if (q == 0 || q == 6 || q == 10) c.forEach((k) => P(r + 12 + k, 0.12, "sawtooth", 0.05));
        if (q % 4 == 0) mK(t);
        if (q == 8) mH(t, 0.14, 0.16);
        if (q % 2 == 0) P(r - 12, 0.1, "sawtooth", 0.2);
        if (S.bar >= 4 && n != null) P(r + 24 + n, 0.1, "sawtooth", 0.04);
        if (akhir && q >= 12) mH(t, 0.06, 0.08 + (q - 12) * 0.03);
      } else if (i == 2) {
        asas();
        if (q == 0 && S.bar == 0) mH(t, 0.22, 0.16);
        if (S.bar >= 4 && q % 4 == 2) P(r + 36 + c[(q >> 2) % 3], 0.08, "sawtooth", 0.035);
      } else if (i == 3) {
        /* rangkak: separuh masa, jarang */
        if (q == 0) P(r - 12, 1.2, "sine", 0.45);
        if (q == 0 && b == 0) mK(t);
        if (q == 0 || q == 8) c.forEach((k) => P(r + 12 + k, 1.8, "sawtooth", 0.02));
        if (n != null && q % 4 == 0) P(r + 24 + n, 0.5, "sawtooth", 0.05);
        if (akhir && q >= 8) mH(t, 0.05, 0.03 + (q - 8) * 0.006);
      } else if (i == 4) {
        /* pusaran: arpeggio berputar, naik separuh nada tiap 2 bar */
        const a = [0, 1, 2, 1, 0, 2, 1, 2][(q >> 1) & 7];
        if (q % 2 == 0) {
          P(r + 24 + c[a] + (q > 7 ? 12 : 0), 0.07, "sawtooth", 0.07);
          P(r - 12, 0.1, "sawtooth", 0.2);
        }
        if (q % 4 == 0) mK(t);
        if (q == 6 || q == 14) mH(t, 0.06, 0.1);
        if (q == 0) c.forEach((k) => P(r + 12 + k, 0.9, "sawtooth", 0.025));
      } else if (i == 5) {
        asas();
        if (q % 4 == 0) P(r - 12, 0.12, "square", 0.1);
        if (q == 0 && b == 0) {
          mK(t);
          mH(t, 0.25, 0.2);
        }
        if (!md && n != null) P(r + 36 + n, 0.09, "sawtooth", 0.04);
      } else {
        /* henti kaset: gagap, kemudian nada jatuh */
        if (!akhir) {
          asas();
          if (n != null) P(r + 24 + n, 0.04, "square", 0.06, sd * 0.5);
        } else {
          if (q % 2 == 0 && n != null) P(r + 24 + n, 0.2, "sawtooth", 0.07 * (1 - q / 18));
          if (q == 0) {
            mK(t);
            c.forEach((k) => P(r + 12 + k, 1.2, "sawtooth", 0.03));
          }
        }
      }
    } finally {
      KEY = 1;
    }
  }
  /* ---- PHONK: Level Advance (cowbell, 808 berdistorsi, drop) ---- */
  const SEKP = [
      ["Cowbell Riff", 2],
      ["808 Masuk", 2],
      ["Drop 1", 4],
      ["Hening Gelap", 2],
      ["Riser", 2],
      ["Drop 2 ⬆", 3],
      ["Fill", 1],
    ],
    PHD = [0.115, 0.1];
  let W808 = null;
  function m808(f, t, d, v) {
    const o = AC.createOscillator(),
      g = AC.createGain(),
      w = AC.createWaveShaper();
    if (!W808) {
      W808 = new Float32Array(257);
      for (let i = 0; i < 257; i++) W808[i] = Math.tanh((i / 128 - 1) * 3);
    }
    w.curve = W808;
    o.type = "sine";
    f *= KEY;
    o.frequency.setValueAtTime(f * 1.9, t);
    o.frequency.exponentialRampToValueAtTime(f, t + 0.07);
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(w);
    w.connect(g);
    g.connect(MUG);
    o.start(t);
    o.stop(t + d + 0.02);
  }
  function phonk(md, s, t) {
    const G = LAGU.adv,
      S = bahagian(s, SEKP, 16),
      i = S.i,
      q = s & 15,
      r = G.akar[((s >> 4) % 16) & 3],
      sd = PHD[md],
      n = (md ? G.B : G.A)[q],
      akhir = S.bar == S.n - 1,
      c = [0, 3, 7],
      P = (k, d, w, v, o) => mN(m2f(k), t + (o || 0), d, w, v),
      cow = (k, v, o) => {
        P(k, 0.13, "square", v, o);
        P(k + 7.02, 0.13, "square", v * 0.85, o);
      } /* dua pengayun = bunyi cowbell */,
      hat = (v, o) => mH(t + (o || 0), 0.025, v),
      roll = (v) => {
        hat(v);
        hat(v * 0.8, sd / 2);
      },
      trip = (v) => {
        hat(v);
        hat(v * 0.85, sd / 3);
        hat(v * 0.7, (sd * 2) / 3);
      },
      snare = () => {
        mH(t, 0.14, 0.2);
        mH(t + 0.012, 0.08, 0.12);
        P(52, 0.08, "triangle", 0.25);
      },
      riff = (v, k) => {
        if (n != null) {
          cow(r + 24 + n + (k || 0), v);
          cow(r + 36 + n + (k || 0), v * 0.3, sd * 3);
        }
      },
      bass = () => {
        const f = m2f(r - 12);
        if (q == 0) m808(f, t, 0.5, 0.42);
        if (q == 7) m808(f, t, 0.18, 0.36);
        if (q == 10) m808(f * 1.498, t, 0.22, 0.34);
        if (q == 14) m808(f * 2, t, 0.1, 0.3);
        if (md && q == 3) m808(f, t, 0.12, 0.3);
      },
      drums = () => {
        if (q == 0 || q == 7 || q == 10 || (md && q == 3)) mK(t);
        if (q == 4 || q == 12) snare();
        if (q == 15) mH(t, 0.05, 0.06);
        hat(q % 4 == 0 ? 0.07 : q & 1 ? 0.03 : 0.045);
        if (q == 7 || q == 13) trip(0.05);
        if (q == 15) roll(0.06);
      };
    KEY = i == 5 ? Math.pow(2, 1 / 12) : 1;
    try {
      if (i == 0) {
        riff(0.11);
        if (q % 4 == 2) hat(0.03);
        if (q == 0) c.forEach((k) => P(r + 12 + k, 1.4, "sawtooth", 0.018));
      } else if (i == 1) {
        riff(0.11);
        bass();
        if (q == 0 || q == 7 || q == 10) mK(t);
        if (q == 4 || q == 12) snare();
        if (q % 2 == 0) hat(0.04);
      } else if (i == 2) {
        riff(0.12);
        bass();
        drums();
        if (q == 0) c.forEach((k) => P(r + 12 + k, 0.9, "sawtooth", 0.025));
        if (S.bar == 3 && q >= 8 && q % 2 == 0) hat(0.04 + (q - 8) * 0.01);
      } else if (i == 3) {
        /* hening: 808 panjang + riff lembut */
        if (n != null) cow(r + 24 + n, 0.045);
        if (q == 0) {
          m808(m2f(r - 12), t, 1.2, 0.4);
          c.forEach((k) => P(r + 12 + k, 1.8, "sawtooth", 0.02));
        }
        if (q == 0 && S.bar == 0) hat(0.06);
        if (akhir && q >= 8 && q % 2 == 0) hat(0.03 + (q - 8) * 0.008);
      } else if (i == 4) {
        /* riser: hi-hat makin rapat, snare roll naik */
        if (q == 0) m808(m2f(r - 12), t, 0.6, 0.4);
        if (q % 4 == 0) mK(t);
        const rapat = S.bar == 0 ? 4 : 2;
        if (q % rapat == 0) hat(0.04 + S.bar * 0.02);
        if (akhir && q >= 4) {
          mH(t, 0.05, 0.06 + (q - 4) * 0.018);
          P(60 + q, 0.06, "square", 0.04);
        }
        if (akhir && q == 15) mH(t, 0.2, 0.22);
      } else if (i == 5) {
        /* drop 2: naik separuh nada, cowbell oktaf, hat roll */
        riff(0.12);
        if (n != null) cow(r + 36 + n, 0.07);
        bass();
        drums();
        if (q == 0) c.forEach((k) => P(r + 12 + k, 0.9, "sawtooth", 0.028));
        if (q % 4 == 2) P(r + 48 + c[(q >> 2) % 3], 0.08, "sine", 0.04);
        if (q == 0 && S.bar == 0) mH(t, 0.25, 0.2);
      } else {
        /* fill: snare roll, riff dipenggal, jeda sebelum ulang */
        if (q < 15) {
          if (q >= 8) mH(t, 0.05, 0.07 + (q - 8) * 0.016);
          if (q % 2 == 0) snare();
          if (q == 0) m808(m2f(r - 12), t, 0.6, 0.42);
          if (q == 0 || q == 3 || q == 6) riff(0.12);
        }
      }
    } finally {
      KEY = 1;
    }
  }
  /* ---- EXTENDED PHONK: Level Advance (verse, pre-drop, drop, bridge, outro gema) ---- */
  const SEKQ = [
      ["Intro Cowbell", 4],
      ["Verse 1", 8],
      ["Pre-Drop", 4],
      ["Drop 1", 8],
      ["Bridge", 8],
      ["Drop 2 ⬆", 8],
      ["Hening", 4],
      ["Drop Akhir ⬆⬆", 8],
      ["Outro Gema", 4],
    ],
    PJQ = SEKQ.reduce((a, x) => a + x[1], 0);
  function extP(md, s, t) {
    const G = LAGU.adv,
      S = bahagian(s, SEKQ, PJQ),
      i = S.i,
      q = s & 15,
      b = S.bar & 3,
      r = G.akar[b],
      sd = PHD[md],
      n = (md ? G.B : G.A)[q],
      akhir = S.bar == S.n - 1,
      c = [0, 3, 7],
      P = (k, d, w, v, o) => mN(m2f(k), t + (o || 0), d, w, v),
      cow = (k, v, o) => {
        P(k, 0.13, "square", v, o);
        P(k + 7.02, 0.13, "square", v * 0.85, o);
      },
      hat = (v, o) => mH(t + (o || 0), 0.025, v),
      roll = (v) => {
        hat(v);
        hat(v * 0.8, sd / 2);
      },
      trip = (v) => {
        hat(v);
        hat(v * 0.85, sd / 3);
        hat(v * 0.7, (sd * 2) / 3);
      },
      snare = () => {
        mH(t, 0.14, 0.2);
        mH(t + 0.012, 0.08, 0.12);
        P(52, 0.08, "triangle", 0.25);
      },
      riff = (v, k) => {
        if (n != null) {
          cow(r + 24 + n + (k || 0), v);
          cow(r + 36 + n + (k || 0), v * 0.3, sd * 3);
        }
      },
      bass = () => {
        const f = m2f(r - 12);
        if (q == 0) m808(f, t, 0.5, 0.42);
        if (q == 7) m808(f, t, 0.18, 0.36);
        if (q == 10) m808(f * 1.498, t, 0.22, 0.34);
        if (q == 14) m808(f * 2, t, 0.1, 0.3);
        if (md && q == 3) m808(f, t, 0.12, 0.3);
      },
      drums = () => {
        if (q == 0 || q == 7 || q == 10 || (md && q == 3)) mK(t);
        if (q == 4 || q == 12) snare();
        if (q == 15) mH(t, 0.05, 0.06);
        hat(q % 4 == 0 ? 0.07 : q & 1 ? 0.03 : 0.045);
        if (q == 7 || q == 13) trip(0.05);
        if (q == 15) roll(0.06);
      },
      chop = () => {
        if (q == 0 || q == 10) {
          P(r + 31, 0.07, "sawtooth", 0.05);
          P(r + 27, 0.1, "sawtooth", 0.045, sd * 0.6);
        }
      } /* "hey-yah" gaya Memphis */,
      pad = (v) => {
        if (q == 0) c.forEach((k) => P(r + 12 + k, 1.8, "sawtooth", v));
      };
    KEY = [1, 1, 1, 1, 1, Math.pow(2, 1 / 12), 1, Math.pow(2, 2 / 12), 1][i];
    try {
      if (i == 0) {
        /* intro: cowbell sendirian, makin tebal */
        riff(0.1 + 0.01 * Math.min(S.bar, 3));
        if (q % 4 == 2) hat(0.025 + S.bar * 0.008);
        pad(0.016 + 0.004 * S.bar);
        if (S.bar >= 2 && q == 0) m808(m2f(r - 12), t, 0.45, 0.2 + 0.06 * S.bar);
        if (akhir && q >= 8 && q % 2 == 0) mH(t, 0.05, 0.03 + (q - 8) * 0.012);
      } else if (i == 1) {
        /* verse: 808 + dram, riff lembut oktaf rendah, chop */
        if (n != null) cow(r + 12 + n, 0.05);
        bass();
        if (q == 0 || q == 7 || q == 10) mK(t);
        if (q == 4 || q == 12) snare();
        if (q % 2 == 0) hat(0.035);
        if (q == 15 && S.bar & 1) roll(0.05);
        chop();
        pad(0.02);
      } else if (i == 2) {
        /* pre-drop: naik, roll, kemudian JEDA */
        if (S.bar < 2) {
          if (q == 0) m808(m2f(r - 12), t, 0.6, 0.4);
          if (q % 4 == 0) mK(t);
          if (q % (S.bar ? 2 : 4) == 0) hat(0.04 + S.bar * 0.02);
          if (q == 4 || q == 12) snare();
        } else if (S.bar == 2) {
          mH(t, 0.05, 0.05 + q * 0.012);
          P(55 + q, 0.06, "square", 0.04);
          if (q % 4 == 0) mK(t);
        } else if (q >= 10) {
          mH(t, 0.04, 0.02 + (q - 10) * 0.012);
        }
      } else if (i == 3 || i == 5 || i == 7) {
        /* drop */
        riff(0.12);
        if (i >= 5 && n != null) cow(r + 36 + n, 0.07);
        bass();
        drums();
        chop();
        pad(0.025);
        if (q % 4 == 2) P(r + 48 + c[(q >> 2) % 3], 0.08, "sine", 0.04);
        if (q == 0 && S.bar == 0) {
          mH(t, 0.25, 0.2);
        }
        if (i == 5 && (q == 3 || q == 11)) m808(m2f(r - 12) * 1.498, t, 0.15, 0.3);
        if (i == 7 && (q == 6 || q == 14)) cow(r + 48 + (n == null ? 0 : n), 0.06);
        if (akhir && q >= 12 && q % 2 == 0) mH(t, 0.05, 0.07 + (q - 12) * 0.02);
      } else if (i == 4) {
        /* bridge: loceng melodi, dram separuh-masa */
        if (n != null) {
          P(r + 36 + n, 0.3, "sine", 0.09);
          P(r + 36 + n, 0.2, "sine", 0.035, sd * 3);
        }
        pad(0.03);
        if (q == 0) {
          m808(m2f(r - 12), t, 0.9, 0.4);
        }
        if (q == 0 || (S.bar & 1 && q == 10) || (S.bar >= 6 && q % 4 == 0)) mK(t);
        if (q == 8 || (S.bar >= 6 && q == 4)) snare();
        if (q % 2 == 0) hat(0.03);
        if (S.bar == 7 && q >= 4) {
          mH(t, 0.05, 0.05 + (q - 4) * 0.014);
        }
      } else if (i == 6) {
        /* hening: 808 panjang + riff lembut */
        if (n != null) cow(r + 24 + n, 0.045);
        if (q == 0) {
          m808(m2f(r - 12), t, 1.2, 0.4);
          c.forEach((k) => P(r + 12 + k, 1.8, "sawtooth", 0.02));
        }
        if (q == 0 && S.bar == 0) hat(0.06);
        if (akhir && q >= 8 && q % 2 == 0) hat(0.03 + (q - 8) * 0.008);
      } else {
        /* outro gema: cowbell makin pudar, tamat di nada tonik A */
        const v = 1 - S.bar / 4;
        if (!akhir) {
          riff(0.1 * v);
          if (q == 0) m808(m2f(r - 12), t, 0.5, 0.3 * v);
          if (q % 4 == 2) hat(0.03 * v);
        } else if (q == 0) {
          mK(t);
          m808(m2f(33), t, 1.4, 0.42);
          cow(69, 0.12);
          cow(81, 0.06, sd * 3);
          cow(69, 0.04, sd * 6);
        }
      }
    } finally {
      KEY = 1;
    }
  }
  /* ---- PVZ2 BOOTLEG REMIX: Intip & Kejar (gaya padang pasir Mesir: skala Phrygian dominan, marimba, dram tangan) ---- */
  /* komposisi asli dalam gaya tersebut — bukan salinan melodi sebenar */
  const PV_RT = [33, 33, 34, 33, 33, 33, 34, 28],
    PV_M = [
      [0, _, 4, _, 5, _, 4, _, 1, _, 0, _, _, _, _, _],
      [0, _, 4, _, 5, _, 8, _, 7, _, 5, _, 4, _, _, _],
      [1, _, 5, _, 7, _, 5, _, 4, _, 1, _, 0, _, _, _],
      [0, _, _, 4, 5, _, 4, _, 1, _, 0, _, _, _, _, _],
      [12, _, 16, _, 17, _, 16, _, 13, _, 12, _, _, _, _, _],
      [12, _, 16, _, 17, _, 20, _, 19, _, 17, _, 16, _, _, _],
      [13, _, 17, _, 19, _, 17, _, 16, _, 13, _, 12, _, _, _],
      [7, _, 12, _, 13, _, 16, _, 19, _, 16, _, 13, _, 12, _],
    ];
  function mDr(t, f0, f1, d, v) {
    const o = AC.createOscillator(),
      g = AC.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + d * 0.8);
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g);
    g.connect(MUG);
    o.start(t);
    o.stop(t + d + 0.02);
  }
  function pvzPlay(md, s, t) {
    const B = (s >> 4) & 7,
      q = s & 15,
      r = PV_RT[B],
      n = PV_M[B][q],
      P = (k, d, w, v, o) => mN(m2f(k), t + (o || 0), d, w, v),
      mar = (k, d, v) => {
        P(k, d, "sine", v);
        P(k + 24, d * 0.45, "sine", v * 0.3);
      };
    if (!md) {
      /* INTIP: berjengket di padang pasir — marimba staccato, maqsum, bass pizzicato */
      if (q == 0 || q == 8) mDr(t, 190, 90, 0.17, 0.55);
      if (q == 2 || q == 6 || q == 12) {
        mDr(t, 430, 300, 0.05, 0.2);
        mH(t, 0.025, 0.07);
      }
      if (q == 0 || q == 8) P(r, 0.22, "triangle", 0.5);
      if (q == 3) P(r + 12, 0.08, "triangle", 0.2);
      if (q == 10) P(r + 7, 0.16, "triangle", 0.32);
      mH(t, 0.02, q & 1 ? 0.02 : 0.035);
      if (q == 5 || q == 13) mN(1300, t, 0.03, "square", 0.035);
      if (n != null) {
        mar(69 + n, 0.2, 0.14);
        if (B >= 4) P(69 + n + 12, 0.07, "triangle", 0.035);
      }
      if (q == 0 && (B & 1) == 0) [0, 7].forEach((k) => P(r + 24 + k, 1.8, "sine", 0.03));
    } else {
      /* KEJAR: serbuan zombi — bass mengepam, stab brass, snare roll */
      const roll = (B == 3 || B == 7) && q >= 8;
      if (q % 4 == 0 && !(roll && q >= 12)) mK(t);
      if (q == 2 || q == 6 || q == 10 || q == 14) {
        mDr(t, 430, 300, 0.05, 0.2);
        mH(t, 0.03, 0.1);
      }
      if (q == 4 || q == 12) mH(t, 0.12, 0.2);
      P(r + (q & 1 ? 12 : 0), 0.07, "sawtooth", q % 4 == 0 ? 0.2 : 0.13);
      if (q == 0 || q == 6 || q == 10) [0, 4, 7].forEach((k) => P(r + 24 + k, 0.11, "sawtooth", 0.045));
      if (n != null) {
        P(69 + n, 0.09, "square", 0.09);
        P(69 + n + 12, 0.07, "sawtooth", 0.04);
      } else if (q & 1) P(r + 36 + [0, 4, 7, 4][(q >> 1) & 3], 0.06, "square", 0.04);
      if (roll) {
        mH(t, 0.05, 0.06 + (q - 8) * 0.018);
        P(60 + q, 0.06, "square", 0.05);
      }
    }
  }
  /* ---- versi extended: intro piramid, chorus zombi, oasis, serbuan akhir ---- */
  const SEKV = [
      ["Pintu Piramid", 4],
      ["Intip Padang Pasir", 8],
      ["Debu Berterbangan ⬆", 4],
      ["Zombi Mara!", 8],
      ["Oasis Tenang", 8],
      ["Intip Balik", 8],
      ["Serbuan Akhir ⬆⬆", 12],
      ["Matahari Terbenam", 4],
    ],
    PJV = SEKV.reduce((a, x) => a + x[1], 0);
  function extV(md, s, t) {
    const S = bahagian(s, SEKV, PJV),
      q = s & 15,
      i = S.i,
      akhir = S.bar == S.n - 1,
      B = S.bar & 7,
      x = (B << 4) | q,
      r = PV_RT[B],
      n = PV_M[B][q],
      P = (k, d, w, v, o) => mN(m2f(k), t + (o || 0), d, w, v),
      mar = (k, d, v) => {
        P(k, d, "sine", v);
        P(k + 24, d * 0.45, "sine", v * 0.3);
      },
      asas = () => pvzPlay(md, x, t),
      stab = (v) => [0, 4, 7].forEach((k) => P(r + 24 + k, 0.1, "sawtooth", v)),
      pad = (v) => {
        if (q == 0) [0, 7, 12].forEach((k) => P(r + 12 + k, 1.9, "sine", v));
      };
    KEY = i == 6 ? Math.pow(2, 2 / 12) : 1;
    try {
      if (i == 0) {
        /* intro: lapisan masuk satu-satu */
        pad(0.035);
        if (!(q & 1)) mH(t, 0.02, 0.02 + S.bar * 0.01);
        if (S.bar >= 1 && (q == 0 || q == 8)) mDr(t, 190, 90, 0.17, 0.45);
        if (S.bar >= 2) {
          if (q == 2 || q == 6 || q == 12) {
            mDr(t, 430, 300, 0.05, 0.16);
            mH(t, 0.025, 0.06);
          }
          if (n != null) mar(69 + n, 0.2, 0.07);
        }
        if (md && S.bar >= 2 && q % 4 == 0) mK(t);
      } else if (i == 2) {
        /* build-up: roll makin rapat */
        asas();
        const rapat = S.bar < 2 ? 4 : S.bar < 3 ? 2 : 1;
        if (q % rapat == 0) mH(t, 0.06, 0.04 + S.bar * 0.03);
        if (akhir && q >= 8) P(60 + q, 0.07, "square", 0.04 + (q - 8) * 0.005);
      } else if (i == 4) {
        /* oasis: tenang, kemudian naik balik */
        pad(0.05);
        if (q == 0) P(r, 0.9, "triangle", 0.3);
        if (q % 4 == 0) mar(r + 36 + [0, 4, 7, 12][(q >> 2) & 3], 0.3, 0.08);
        if (S.bar >= 4) {
          if (q % 4 == 0 && md) mK(t);
          if (q & 1) mH(t, 0.02, 0.03 + (S.bar - 4) * 0.012);
        }
        if (akhir && q >= 12) mH(t, 0.09, 0.15);
      } else if (i == 7) {
        /* matahari terbenam: pudar, tamat di kord tonik A */
        const v = 1 - S.bar / 4;
        if (!akhir) {
          if (q == 0 || q == 8) mDr(t, 190, 90, 0.17, 0.45 * v);
          if (n != null) mar(69 + n, 0.2, 0.1 * v);
          if (md && q % 4 == 0) mK(t);
        } else if (q == 0) {
          mK(t);
          mH(t, 0.18, 0.12);
          [0, 4, 7, 12].forEach((k) => P(57 + k, 2, "triangle", 0.1));
        }
      } else {
        asas(); /* verse / chorus */
        if (i == 3 || i == 6) {
          if (n != null) P(69 + n + 12, 0.08, "triangle", 0.05);
          if (q == 0 && B % 2 == 0) stab(0.04);
          if (q == 0 && S.bar == 0) {
            mK(t);
            mH(t, 0.19, 0.14);
          }
        }
        if (i == 5 && q % 4 == 2) P(r + 48 + [0, 4, 7][(q >> 2) % 3], 0.1, "sine", 0.05);
        if (i == 6) {
          if (!md && (q == 0 || q == 8)) mK(t);
          if (q == 14) P(r + 55, 0.12, "square", 0.04);
        }
        if (akhir && q >= 12) mH(t, 0.08, 0.1 + (q - 12) * 0.03);
      }
    } finally {
      KEY = 1;
    }
  }
  /* ---- Krismas & Jingle Bells: REMIX + EXTENDED (tema malam salji) ---- */
  function luncur(t, v) {
    mH(t, 0.05, v);
    mH(t + 0.022, 0.04, v * 0.6);
    mN(4186, t, 0.05, "sine", v * 0.18);
    mN(5274, t + 0.012, 0.05, "sine", v * 0.12);
  } /* loceng kereta luncur */
  function rmxX(md, s, t) {
    const G = LAGU.xmas,
      b = (s >> 4) & 3,
      q = s & 15,
      sec = (s >> 4) & 7,
      drop = sec >= 4,
      r = G.akar[b],
      n = (md ? G.B : G.A)[q],
      sd = md ? 0.089 : 0.144,
      P = (k, d, w, v, o) => mN(m2f(k), t + (o || 0), d, w, v);
    if (!md) {
      /* biasa: lo-fi salji, berayun, loceng kaca */
      if (q == 0 || q == 10 || (drop && q == 7)) mK(t);
      if (q == 4 || q == 12) {
        mH(t, 0.1, 0.11);
        P(64, 0.05, "triangle", 0.12);
      }
      if (q % 2 == 0) luncur(t + (q % 4 == 2 ? 0.04 : 0), q % 4 ? 0.035 : 0.018);
      if (q == 0 || q == 7 || q == 10) P(r - 12 + (q == 10 ? 7 : 0), 0.3, "triangle", 0.4);
      if (q == 0 || q == 6) [0, 4, 7, 11].forEach((k) => P(r + 12 + k, q ? 0.5 : 1.4, "sine", 0.03));
      if (n !== _) {
        P(r + 24 + n, 0.3, "sine", 0.11);
        P(r + 36 + n, 0.18, "sine", 0.04);
        P(r + 24 + n, 0.2, "sine", 0.035, sd * 3);
      }
      if (drop && q == 14) P(r + 43, 0.3, "triangle", 0.05);
    } else {
      /* kejar: future bass salji, kord mengepam */
      const roll = (sec == 3 || sec == 7) && q >= 8;
      if ((q == 0 || q == 6 || q == 10 || (drop && q == 12)) && !(roll && q >= 12)) mK(t);
      if (q == 8) {
        mH(t, 0.14, 0.22);
        P(57, 0.09, "triangle", 0.2);
      }
      if (q == 0 || q == 3 || q == 6 || q == 10 || q == 13)
        [0, 4, 7, 12].forEach((k) => {
          P(r + 12 + k, 0.14, "sawtooth", 0.03);
          P(r + 12.1 + k, 0.14, "sawtooth", 0.02);
        });
      if (q % 2 == 0) P(r - 12 + (q % 4 == 2 ? 12 : 0), 0.1, "sawtooth", 0.2);
      if (n !== _) {
        P(r + 24 + n, 0.09, "square", 0.09);
        if (drop) P(r + 36 + n, 0.08, "square", 0.04, sd);
      }
      luncur(t, q % 4 == 0 ? 0.05 : 0.022);
      if (roll) {
        mH(t, 0.05, 0.06 + (q - 8) * 0.018);
        P(60 + q, 0.06, "square", 0.04);
      }
    }
  }
  /* melodi Jingle Bells (langkah 0-127) + We Wish You (128 ke atas) */
  function harm(i) {
    if (i < 128) return XBS[((i / 16) | 0) % 8];
    const k = i - 132;
    return k < 0 ? 48 : XBW[((k / 12) | 0) % 4];
  }
  function rmxJ(md, s, t) {
    const i = s % XSG.len,
      q = i % 16,
      e = XSG[i],
      r = harm(i),
      sd = md ? 0.089 : 0.144,
      w = i >= 128,
      j = w ? (i - 132 + 192) % 12 : q % 8,
      P = (k, d, ty, v, o) => mN(m2f(k), t + (o || 0), d, ty, v);
    if (!md) {
      /* biasa: swing jazz kedai koko */
      const sw = q % 4 == 2 ? 0.045 : 0;
      if (e) {
        const d = Math.min(0.6, e[1] * sd * 0.9);
        P(e[0], d, "triangle", 0.13, sw);
        P(e[0] + 12, d * 0.5, "sine", 0.035, sw);
      }
      if (w ? j % 4 == 0 : q % 4 == 0) P(r - 12 + [0, 4, 7, 9][w ? j / 4 : q / 4], 0.25, "triangle", 0.42);
      if (q % 4 == 0) mH(t, 0.06, 0.03);
      if (q % 8 == 4) {
        mH(t, 0.09, 0.08);
        mH(t + sd * 2 + 0.045, 0.03, 0.035);
      }
      if (w ? j == 4 || j == 8 : q == 6 || q == 14) [4, 7, 10].forEach((k) => P(r + 12 + k, 0.12, "sine", 0.04, sw));
      if (q == 0 && (i >> 4) % 2 == 0) luncur(t, 0.05);
    } else {
      /* kejar: eurodance pesta salji */
      if (q % 4 == 0) mK(t);
      if (q % 4 == 2) {
        mH(t, 0.09, 0.13);
        P(r - 12, 0.12, "sawtooth", 0.24);
        [0, 4, 7].forEach((k) => P(r + 12 + k, 0.09, "sawtooth", 0.035));
      }
      if (q == 4 || q == 12) mH(t, 0.12, 0.18);
      if (e) {
        const d = Math.min(0.4, e[1] * sd * 0.9);
        P(e[0], d, "square", 0.085);
        P(e[0] + 0.12, d, "sawtooth", 0.045);
        P(e[0] - 12, d, "sawtooth", 0.04);
      } else if (q & 1) P(r + 24 + [0, 4, 7, 4][(q >> 1) & 3], 0.05, "square", 0.035);
      luncur(t, q % 2 ? 0.018 : 0.035);
    }
  }
  /* susunan extended: [nama, bar, gaya, mula lagu (langkah), naik kunci] */
  const WW = Math.ceil((XSG.len - 128) / 16);
  const SEKX = [
      ["Salji Turun", 4, "intro", 0, 0],
      ["Nyanyian", 8, "main", 0, 0],
      ["Kereta Luncur ⬆", 4, "naik", 0, 0],
      ["Pesta Salji", 8, "pesta", 0, 0],
      ["Pediangan", 8, "api", 0, 0],
      ["Nyanyian Balik", 8, "main", 0, 0],
      ["Korus Akhir ⬆⬆", 8, "pesta", 0, 2],
      ["Lampu Padam", 4, "tamat", 0, 2],
    ],
    PJX = SEKX.reduce((a, x) => a + x[1], 0);
  const SEKJ = [
      ["Kotak Muzik", 4, "api", 0, 0],
      ["Jingle Bells", 8, "main", 0, 0],
      ["We Wish You", WW, "main", 128, 0],
      ["Kereta Luncur ⬆", 4, "naik", 0, 0],
      ["Pesta Jingle", 8, "pesta", 0, 2],
      ["Pediangan", 4, "api", 64, 0],
      ["We Wish Meriah ⬆⬆", WW, "pesta", 128, 4],
      ["Selamat Malam", 2, "tamat", 0, 4],
    ],
    PJJ = SEKJ.reduce((a, x) => a + x[1], 0);
  function extK(jg, rm, md, s, t) {
    const L = jg ? SEKJ : SEKX,
      S = bahagian(s, L, jg ? PJJ : PJX),
      [, , gaya, mula, naik] = L[S.i],
      q = s & 15,
      b = S.bar & 3,
      akhir = S.bar == S.n - 1,
      sd = md ? 0.089 : 0.144,
      G = LAGU.xmas,
      x = mula + S.bar * 16 + q,
      ada = x < XSG.len,
      r = jg ? harm(ada ? x : 0) : G.akar[b],
      e = jg ? (ada ? XSG[x] : 0) : (md ? G.B : G.A)[q] !== _ ? [r + 24 + (md ? G.B : G.A)[q], 2] : 0,
      P = (k, d, w, v, o) => mN(m2f(k), t + (o || 0), d, w, v),
      asas = () => {
        if (jg) {
          if (ada) (rm ? rmxJ : xmPlay)(md, x, t);
        } else if (rm) rmxX(md, b * 16 + q + (gaya == "pesta" ? 64 : 0), t);
        else lagu(G, md, b * 16 + q, t);
      };
    KEY = Math.pow(2, naik / 12);
    try {
      if (gaya == "intro") {
        /* salji turun: loceng sahaja, makin terang */
        if (q == 0) [0, 4, 7, 11].forEach((k) => P(r + 12 + k, 1.9, "sine", 0.035));
        if (q % 2 == 0) luncur(t, 0.008 + S.bar * 0.008);
        if (e && S.bar >= 2) {
          P(e[0], 0.4, "sine", 0.09);
          P(e[0], 0.3, "sine", 0.03, sd * 3);
        }
        if (S.bar >= 2 && q == 0) mK(t);
      } else if (gaya == "api") {
        /* pediangan: kotak muzik, tenang */
        if (e) {
          P(e[0] + 12, 0.45, "sine", 0.075);
          P(e[0] + 12, 0.3, "sine", 0.028, sd * 3);
        }
        if (q == 0) {
          [0, 4, 7].forEach((k) => P(r + 12 + k, 2, "sine", 0.035));
          P(r - 12, 1.2, "triangle", 0.28);
        }
        if ((q * 5 + s) % 13 == 0) mH(t, 0.012, 0.05); /* bunyi kayu api */
        if (akhir && q >= 8 && q % 2 == 0) luncur(t, 0.02 + (q - 8) * 0.006);
      } else if (gaya == "naik") {
        /* roll makin rapat, loceng memanjat */
        const rapat = S.bar < 2 ? 4 : S.bar < 3 ? 2 : 1;
        if (q % rapat == 0) {
          mH(t, 0.05, 0.04 + S.bar * 0.035);
          luncur(t, 0.03 + S.bar * 0.01);
        }
        if (q % 4 == 0) mK(t);
        if (q % 2 == 0) P(60 + [0, 4, 7, 12][(q >> 1) & 3] + S.bar * 3, 0.09, "square", 0.06);
        if (akhir && q >= 12) P(72 + q, 0.07, "square", 0.06);
      } else if (gaya == "tamat") {
        if (!akhir) {
          const v = 1 - S.bar / S.n;
          if (e) {
            P(e[0], 0.3, "sine", 0.1 * v);
            P(e[0], 0.2, "sine", 0.04 * v, sd * 3);
          }
          if (q % 4 == 0) luncur(t, 0.03 * v);
          if (q == 0) P((jg ? 48 : 53) - 12, 0.8, "triangle", 0.3 * v);
        } else if (q == 0) {
          const d = jg ? 48 : 53;
          mK(t);
          mH(t, 0.3, 0.15);
          [0, 4, 7, 12, 16].forEach((k, j) => P(d + 12 + k, 2.2, "triangle", 0.09, j * 0.07));
          luncur(t, 0.06);
        }
      } else {
        asas();
        if (gaya == "pesta") {
          if (e) P(e[0] + 12, 0.08, "triangle", 0.045);
          if (q % 4 == 2) luncur(t, 0.045);
          if (q == 0 && b == 0) {
            mK(t);
            mH(t, 0.22, 0.16);
          }
          if (q == 0) [0, 4, 7].forEach((k) => P(r + 12 + k, 1.2, "sine", 0.025));
        }
        if (akhir && q >= 12) mH(t, 0.08, 0.09 + (q - 12) * 0.03);
      }
    } finally {
      KEY = 1;
    }
  }
  /* ---- Menu Utama: REMIX + EXTENDED ---- */
  const MK = [
    [0, 4, 7],
    [0, 4, 7],
    [0, 3, 7],
    [0, 4, 7],
  ]; /* kord tiap separuh bar: C G F C / Dm Am G G */
  const mnKord = (s) => {
    const h = (s >> 3) & 7;
    return {
      r: MNB[((s >> 4) & 3) * 4 + ((s >> 3) & 1) * 2],
      c: [
        [0, 4, 7],
        [0, 4, 7],
        [0, 4, 7],
        [0, 4, 7],
        [0, 3, 7],
        [0, 3, 7],
        [0, 4, 7],
        [0, 4, 7],
      ][h],
    };
  };
  function rmxM(s, t) {
    const q = s & 15,
      i = s % 64,
      n = MNL[i],
      B = (s >> 4) & 7,
      drop = B >= 4,
      { r, c } = mnKord(s),
      P = (k, d, w, v, o) => mN(m2f(k), t + (o || 0), d, w, v); /* electro-funk gula-gula */
    if (q % 4 == 0) mK(t);
    if (q == 4 || q == 12) {
      mH(t, 0.11, 0.15);
      P(64, 0.06, "triangle", 0.12);
    }
    if (q % 4 == 2) {
      mH(t, 0.09, 0.09);
      [0, 1, 2].forEach((k) => P(r + 12 + c[k], 0.09, "sawtooth", 0.028));
    } else if (q & 1) mH(t, 0.02, 0.03);
    if (q % 2 == 0) P(r - 12 + (q % 4 == 2 ? 12 : 0), 0.12, "sawtooth", 0.15);
    if (q % 4 == 0) P(r - 12, 0.16, "triangle", 0.3);
    if (n) {
      P(n, 0.14, "square", 0.075);
      P(n, 0.11, "square", 0.026, 0.21);
      if (drop) P(n + 12, 0.09, "sine", 0.06);
    }
    if (drop && q % 2 == 1) P(r + 24 + c[(q >> 1) % 3], 0.06, "square", 0.03);
    if ((B == 3 || B == 7) && q >= 12) {
      mH(t, 0.05, 0.08 + (q - 12) * 0.035);
      P(60 + q, 0.06, "square", 0.05);
    }
  }
  const SEKM = [
      ["Pintu Dibuka", 4],
      ["Lagu Menu", 8],
      ["Arked", 8],
      ["Lampu Malam", 8],
      ["Naik Tangga", 4],
      ["Pesta Menu ⬆", 12],
      ["Jumpa Lagi", 4],
    ],
    PJM = SEKM.reduce((a, x) => a + x[1], 0);
  function extM(rm, s, t) {
    const S = bahagian(s, SEKM, PJM),
      q = s & 15,
      i = S.i,
      akhir = S.bar == S.n - 1,
      x = (S.bar << 4) | q,
      n = MNL[x % 64],
      { r, c } = mnKord(x),
      P = (k, d, w, v, o) => mN(m2f(k), t + (o || 0), d, w, v),
      asas = () => (rm ? rmxM(x, t) : mnPlay(x, t)),
      pad = (v) => {
        if (q % 8 == 0) c.forEach((k) => P(r + 12 + k, 1.1, "sine", v));
      };
    KEY = i >= 5 ? Math.pow(2, 2 / 12) : 1;
    try {
      if (i == 0) {
        pad(0.04);
        if (S.bar >= 1 && q % 4 == 0) P(r - 12, 0.25, "triangle", 0.25);
        if (S.bar >= 2) {
          if (n) P(n, 0.25, "sine", 0.07);
          if (!(q & 1)) mH(t, 0.02, 0.02 + (S.bar - 2) * 0.015);
          if (rm && q % 4 == 0) mK(t);
        }
      } else if (i == 1) {
        asas();
      } else if (i == 2) {
        asas();
        if (q % 2 == 1) P(r + 24 + c[(q >> 1) % 3] + (q > 7 ? 12 : 0), 0.06, "square", 0.035);
        if (q == 4 || q == 12) mH(t, 0.08, 0.09);
        if (!rm && q % 8 == 0) mK(t);
      } else if (i == 3) {
        pad(0.055);
        if (q % 8 == 0) P(r - 12, 0.7, "triangle", 0.3);
        if (n) {
          P(n + 12, 0.35, "sine", 0.08);
          P(n + 12, 0.25, "sine", 0.03, 0.42);
        }
        if (S.bar >= 4 && q % 4 == 0) mK(t);
        if (akhir && q >= 12) mH(t, 0.08, 0.12);
      } else if (i == 4) {
        const rapat = S.bar < 2 ? 4 : S.bar < 3 ? 2 : 1;
        asas();
        if (q % rapat == 0) mH(t, 0.06, 0.04 + S.bar * 0.03);
        if (akhir && q >= 8) P(60 + q, 0.07, "square", 0.04 + (q - 8) * 0.006);
      } else if (i == 5) {
        asas();
        if (n) P(n + 12, 0.08, "triangle", 0.05);
        if (!rm) {
          if (q % 4 == 0) mK(t);
          if (q == 4 || q == 12) mH(t, 0.1, 0.14);
        }
        if (q % 4 == 2) P(r + 24 + c[(q >> 2) % 3], 0.1, "sine", 0.055);
        if (q == 0 && S.bar % 4 == 0) mH(t, 0.24, 0.17);
        if (akhir && q >= 12) mH(t, 0.08, 0.1 + (q - 12) * 0.03);
      } else {
        const v = 1 - S.bar / 4;
        if (!akhir) {
          if (n) P(n, 0.2, "sine", 0.1 * v);
          if (q % 8 == 0) P(r - 12, 0.4, "triangle", 0.3 * v);
        } else if (q == 0) {
          mK(t);
          mH(t, 0.3, 0.15);
          [48, 60, 64, 67, 72].forEach((k, j) => P(k, 2, "triangle", 0.1, j * 0.08));
        }
      }
    } finally {
      KEY = 1;
    }
  }
  /* lapisan "kejar" untuk lagu menu: rentak laju ditambah atas lagu */
  function kejarM(s, t, adaDram) {
    const q = s & 15,
      { r } = mnKord(s),
      n = MNL[s % 64],
      roll = ((s >> 4) & 7) % 4 == 3 && q >= 8,
      P = (k, d, w, v) => mN(m2f(k), t, d, w, v);
    if (!adaDram && q % 4 == 0) mK(t);
    if (q == 4 || q == 12) mH(t, 0.11, 0.16);
    if (q & 1) mH(t, 0.025, 0.06);
    P(r - 12 + (q & 1 ? 12 : 0), 0.06, "sawtooth", q % 4 == 2 ? 0.2 : 0.11);
    if (n) P(n + 12, 0.06, "square", 0.035);
    if (roll) {
      mH(t, 0.05, 0.05 + (q - 8) * 0.016);
      P(60 + q, 0.05, "square", 0.04);
    }
  }
  const menuK = (m, s, t, f, rm, pj) => {
    f(s, t);
    if (!m) return;
    let x = s,
      tenang = false;
    if (pj) {
      const S = bahagian(s, SEKM, PJM);
      x = (S.bar << 4) | (s & 15);
      tenang = S.i == 6 || (S.i == 0 && S.bar < 2);
      if (S.i >= 5) KEY = Math.pow(2, 2 / 12);
    }
    try {
      if (!tenang) kejarM(x, t, rm);
    } finally {
      KEY = 1;
    }
  };
  const TR = [
    {
      n: "Menu Utama",
      d: "Lagu menu 8-bit",
      ic: "🏠",
      ch: 1,
      dur: [0.14, 0.09],
      f: (m, s, t) => menuK(m, s, t, mnPlay, 0),
    },
    {
      n: "REMIX: Menu Utama",
      d: "Electro-funk gula-gula",
      ic: "🍬",
      ch: 1,
      dur: [0.14, 0.09],
      f: (m, s, t) => menuK(m, s, t, rmxM, 1),
    },
    {
      n: "EXTENDED: Menu Utama",
      d: "Pintu dibuka, arked, lampu malam & pesta menu",
      ic: "🏡",
      ch: 1,
      ex: 1,
      sek: SEKM,
      pj: PJM,
      dur: [0.14, 0.09],
      f: (m, s, t) => menuK(m, s, t, (a, b) => extM(0, a, b), 0, 1),
    },
    {
      n: "EXTENDED REMIX: Menu Utama",
      d: "Versi panjang remix menu",
      ic: "🎡",
      ch: 1,
      ex: 1,
      sek: SEKM,
      pj: PJM,
      dur: [0.14, 0.09],
      f: (m, s, t) => menuK(m, s, t, (a, b) => extM(1, a, b), 1, 1),
    },
    {
      n: "Muzik Latar: Intip & Kejar",
      d: "Lagu biasa dalam level, dan versi kejar",
      ic: "🕵️",
      ch: 1,
      dur: [0.144, 0.089],
      f: mPlay,
    },
    {
      n: "REMIX: Intip & Kejar",
      d: "Funk lo-fi masa intip, EDM masa kejar",
      ic: "🎛️",
      ch: 1,
      dur: [0.144, 0.089],
      f: rmxPlay,
    },
    {
      n: "EXTENDED: Intip & Kejar",
      d: "Versi panjang lagu asal",
      ic: "📀",
      ch: 1,
      ex: 1,
      dur: [0.144, 0.089],
      f: (m, s, t) => ext(0, m, s, t),
    },
    {
      n: "EXTENDED REMIX: Intip & Kejar",
      d: "Versi panjang remix",
      ic: "💿",
      ch: 1,
      ex: 1,
      dur: [0.144, 0.089],
      f: (m, s, t) => ext(1, m, s, t),
    },
    {
      n: "PVZ2 BOOTLEG REMIX: Intip & Kejar",
      d: "Padang pasir Mesir: marimba, dram tangan & stab brass zombi",
      ic: "🌻",
      ch: 1,
      dur: [0.144, 0.089],
      f: pvzPlay,
    },
    {
      n: "EXTENDED PVZ2 BOOTLEG REMIX: Intip & Kejar",
      d: "Versi panjang: pintu piramid, chorus zombi, oasis & serbuan akhir",
      ic: "🧟",
      ch: 1,
      ex: 1,
      sek: SEKV,
      pj: PJV,
      dur: [0.144, 0.089],
      f: (m, s, t) => extV(m, s, t),
    },
    {
      n: "Muzik Ceria (tema pastel)",
      d: "Versi ceria bila tema pastel dihidupkan",
      ic: "🌸",
      ch: 1,
      dur: [0.144, 0.089],
      f: (m, s, t) => cheer(s, t, m),
    },
    {
      n: "REMIX: Muzik Ceria",
      d: "Lo-fi pastel masa biasa, EDM ceria masa kejar",
      ic: "🍭",
      ch: 1,
      dur: [0.144, 0.089],
      f: rmxCheer,
    },
    {
      n: "EXTENDED: Muzik Ceria",
      d: "Versi panjang lagu pastel",
      ic: "🌈",
      ch: 1,
      ex: 1,
      dur: [0.144, 0.089],
      f: (m, s, t) => extC(0, m, s, t),
    },
    {
      n: "EXTENDED REMIX: Muzik Ceria",
      d: "Versi panjang remix pastel",
      ic: "🦄",
      ch: 1,
      ex: 1,
      dur: [0.144, 0.089],
      f: (m, s, t) => extC(1, m, s, t),
    },
    {
      n: "Level Tambahan",
      d: "Lagu khas level tambahan",
      ic: "➕",
      ch: 1,
      dur: [0.144, 0.089],
      f: (m, s, t) => lagu(LAGU.tambah, m, s, t),
    },
    {
      n: "REMIX: Level Tambahan",
      d: "Bossa lo-fi masa biasa, synthwave masa kejar",
      ic: "🎷",
      ch: 1,
      dur: [0.144, 0.089],
      f: rmxT,
    },
    {
      n: "EXTENDED: Level Tambahan",
      d: "Susunan baharu: tema berantai, gema & naik kunci",
      ic: "🗺️",
      ch: 1,
      ex: 1,
      sek: SEKT,
      pj: PJT,
      dur: [0.144, 0.089],
      f: (m, s, t) => extT(0, m, s, t),
    },
    {
      n: "EXTENDED REMIX: Level Tambahan",
      d: "Susunan baharu dengan rentak remix",
      ic: "🧭",
      ch: 1,
      ex: 1,
      sek: SEKT,
      pj: PJT,
      dur: [0.144, 0.089],
      f: (m, s, t) => extT(1, m, s, t),
    },
    {
      n: "Level Advance",
      d: "Lagu gelap versi advance",
      ic: "🔥",
      ch: 1,
      dur: [0.144, 0.089],
      f: (m, s, t) => lagu(LAGU.adv, m, s, t),
    },
    {
      n: "REMIX: Level Advance",
      d: "Trip-hop gelap masa biasa, EDM berat masa kejar",
      ic: "🦇",
      ch: 1,
      dur: [0.144, 0.089],
      f: rmxA,
    },
    {
      n: "EXTENDED: Level Advance",
      d: "Susunan baharu: denyut, pusaran & henti kaset",
      ic: "⛓️",
      ch: 1,
      ex: 1,
      sek: SEKA,
      pj: PJA,
      dur: [0.144, 0.089],
      f: (m, s, t) => extA(0, m, s, t),
    },
    {
      n: "EXTENDED REMIX: Level Advance",
      d: "Susunan baharu dengan rentak remix",
      ic: "🕷️",
      ch: 1,
      ex: 1,
      sek: SEKA,
      pj: PJA,
      dur: [0.144, 0.089],
      f: (m, s, t) => extA(1, m, s, t),
    },
    {
      n: "PHONK: Level Advance",
      d: "Drift phonk: cowbell, 808 gelap & drop catchy",
      ic: "🏎️",
      ch: 1,
      ex: 1,
      sek: SEKP,
      pj: 16,
      dur: PHD,
      f: phonk,
    },
    {
      n: "EXTENDED PHONK: Level Advance",
      d: "Phonk penuh: verse, pre-drop, drop, bridge & outro gema",
      ic: "🚗",
      ch: 1,
      ex: 1,
      sek: SEKQ,
      pj: PJQ,
      dur: PHD,
      f: extP,
    },
    {
      n: "Krismas (lagu asal)",
      d: "Lagu event Krismas misi 38 hingga 40",
      ic: "🎄",
      ch: 1,
      dur: [0.144, 0.089],
      f: (m, s, t) => lagu(LAGU.xmas, m, s, t),
    },
    {
      n: "Jingle Bells + We Wish You…",
      d: "Gabungan dua lagu Krismas",
      ic: "🔔",
      ch: 1,
      dur: [0.144, 0.089],
      f: xmPlay,
    },
    {
      n: "REMIX: Krismas",
      d: "Lo-fi salji masa biasa, future bass masa kejar",
      ic: "❄️",
      ch: 1,
      dur: [0.144, 0.089],
      f: rmxX,
    },
    {
      n: "REMIX: Jingle Bells",
      d: "Swing jazz masa biasa, eurodance masa kejar",
      ic: "🛷",
      ch: 1,
      dur: [0.144, 0.089],
      f: rmxJ,
    },
    {
      n: "EXTENDED: Krismas",
      d: "Salji turun, pesta, pediangan & korus akhir",
      ic: "⛄",
      ch: 1,
      ex: 1,
      sek: SEKX,
      pj: PJX,
      dur: [0.144, 0.089],
      f: (m, s, t) => extK(0, 0, m, s, t),
    },
    {
      n: "EXTENDED: Jingle Bells",
      d: "Kotak muzik, Jingle Bells, We Wish You & naik kunci",
      ic: "🎅",
      ch: 1,
      ex: 1,
      sek: SEKJ,
      pj: PJJ,
      dur: [0.144, 0.089],
      f: (m, s, t) => extK(1, 0, m, s, t),
    },
    {
      n: "EXTENDED REMIX: Krismas",
      d: "Versi panjang remix malam salji",
      ic: "🌨️",
      ch: 1,
      ex: 1,
      sek: SEKX,
      pj: PJX,
      dur: [0.144, 0.089],
      f: (m, s, t) => extK(0, 1, m, s, t),
    },
    {
      n: "EXTENDED REMIX: Jingle Bells",
      d: "Versi panjang remix pesta Jingle",
      ic: "🎁",
      ch: 1,
      ex: 1,
      sek: SEKJ,
      pj: PJJ,
      dur: [0.144, 0.089],
      f: (m, s, t) => extK(1, 1, m, s, t),
    },
    { n: "Grand Ending", d: "Lagu tamat yang perlahan", ic: "🏆", ch: 0, dur: [0.34, 0.34], f: (m, s, t) => eng(s, t) },
    {
      n: "Ambien Seram",
      d: "Dron sunyi bila muzik dimatikan",
      ic: "👻",
      ch: 0,
      dur: [0.65, 0.65],
      f: (m, s, t) => {
        mN(NOTES[s % 7], t, 1.3, "triangle", 0.07);
        if (s % 3 == 2) mN(NOTES[(s * 5) % 7] * 4, t, 0.4, "sine", 0.015);
      },
    },
  ];

  const LG = TR.filter((t) => !/PVZ2|PHONK/.test(t.n));
  const KAT = ["Lagu Asal", "Remix", "Extended", "Extended Remix"],
    kat = (t) => (/^EXTENDED REMIX/.test(t.n) ? 3 : /^EXTENDED/.test(t.n) ? 2 : /^REMIX/.test(t.n) ? 1 : 0);
  const SLOT = [
    ["menu", "🏠 Menu"],
    ["intip", "🕵️ Intip"],
    ["kejar", "🏃 Kena Kejar"],
    ["xmenu", "🎄 Menu Krismas"],
    ["xintip", "🎄 Intip Krismas"],
    ["xkejar", "🎄 Kejar Krismas"],
  ];
  const KUNCI = "pcg_lagu";
  let pilih = {},
    buka = false,
    ruang = "menu",
    tapis = 0,
    cuba = null;
  const muat = () => {
    pilih = {};
    try {
      Object.assign(pilih, JSON.parse(localStorage.getItem(KUNCI)) || {});
    } catch (e) {}
  };
  const simpan = () => {
    try {
      localStorage.setItem(KUNCI, JSON.stringify(pilih));
    } catch (e) {}
  };
  muat();
  const cari = (n) => LG.find((t) => t.n === n);
  try {
    const lama = localStorage.getItem("pcg_xm"),
      n = { 1: "Jingle Bells + We Wish You…", 2: "Krismas (lagu asal)" }[lama];
    if (n && cari(n)) {
      ["xmenu", "xintip", "xkejar"].forEach((k) => {
        if (!pilih[k]) pilih[k] = n;
      });
      simpan();
    }
    localStorage.removeItem("pcg_xm");
  } catch (e) {}
  function slotKini() {
    if (window.CR_open || (window.HM && HM.own())) return null;
    const pc = document.getElementById("pc");
    if (pc && pc.style.display == "block") return null;
    if (st == "sel" && tab == 7) return "xmenu";
    if (MN()) return "menu";
    if (st == "play" && window.PCG_PBGM && window.PCG_PBGM()) return null;
    if (st == "play") return (XM() ? "x" : "") + (T && (T.st == "kejar" || T.st == "lari" || esc) ? "kejar" : "intip");
    return null;
  }
  /* lagu pilihan yang patut berbunyi sekarang, atau null (biar game main lagu asal) */
  const FAM = () => {
    if (typeof XM == "function" && XM()) return null;
    if (lv == 35) {
      const n = String(LV[35].no);
      if (n.startsWith("Level Tambahan")) return n.includes("Advance") ? "adv" : "tam";
    }
    if (lv >= 62 && lv <= 64) return "tam";
    if (lv >= 65 && lv <= 69) return "adv";
    return null;
  };
  /* lagu khas Tambahan/Advance dipaksa; versi Remix/Extended lagu yang sama masih dihormati */
  function paksa() {
    if (st != "play" || window.CR_open) return null;
    const pc = document.getElementById("pc");
    if (pc && pc.style.display == "block") return null;
    if (window.PCG_PBGM && window.PCG_PBGM()) return null;
    const f = FAM();
    if (!f) return null;
    const s = T && (T.st == "kejar" || T.st == "lari" || esc) ? "kejar" : "intip",
      re = f == "adv" ? /Level Advance/ : /Level Tambahan/;
    let tk = cari(pilih[s]);
    if (!(tk && re.test(tk.n))) tk = cari(f == "adv" ? "Level Advance" : "Level Tambahan");
    return tk ? { s, t: tk } : null;
  }
  /* lagu Level Khas Huru-Hara: semua lagu digabung jadi SATU remix berterusan.
     Tempo sama, setiap bahagian 4 bar, dentuman sama mengikat bahagian, ada "fill" sebelum bertukar. */
  const ASAL = LG.filter((t) => !/REMIX|EXTENDED|Ambien|Menu Utama|Krismas|Jingle|Grand Ending/.test(t.n));
  const MASH = {
    n: "Remix Huru-Hara",
    ch: 0,
    dur: [0.125, 0.125],
    f(md, s, t) {
      const laju = T.st == "kejar" || esc,
        bhg = s >> 6,
        q = s & 63,
        l = ASAL[bhg % ASAL.length],
        ulang = (bhg / ASAL.length) | 0;
      MASH.dur[0] = laju ? 0.108 : 0.125;
      l.f(laju && l.ch ? 1 : 0, ulang * 64 + q, t);
      if (q % 8 == 0) mK(t);
      if (q % 4 == 2) mH(t, 0.035, 0.07);
      if (q >= 56) mH(t, 0.05, 0.03 + (q - 56) * 0.022);
      if (q == 0 && bhg) mH(t, 0.5, 0.12);
    },
  };
  function aktif() {
    if (cuba && buka) return { s: cuba.s, t: cuba.t };
    if (window.HH_info && HH_info() && (st == "play" || st == "pause"))
      return ((window.PCG_mash = MASH.n), { s: "hh", t: MASH });
    const p = paksa();
    if (p) return p;
    const s = slotKini(),
      t = s && cari(pilih[s]);
    return t ? { s, t } : null;
  }
  window.PCG_lagu0 = () => {
    diam();
    langkah = 0;
    masa = 0;
  };
  let kini = "",
    langkah = 0,
    masa = 0;
  function diam() {
    if (KELUAR) {
      KELUAR.disconnect();
      KELUAR = null;
    }
    kini = "";
  }
  function jalan() {
    try {
      const a = aktif();
      if (!AC || !MS || !a || (!musicOn && !cuba)) {
        diam();
        return;
      }
      const mode = a.s.endsWith("kejar") && a.t.ch ? 1 : 0,
        id = a.s + "|" + a.t.n;
      if (id != kini) {
        diam();
        kini = id;
        KELUAR = AC.createGain();
        KELUAR.connect(MS);
        langkah = 0;
        masa = 0;
      }
      KELUAR.gain.value = 0.28 * volM;
      if (masa < AC.currentTime) masa = AC.currentTime + 0.06;
      while (masa < AC.currentTime + 0.25) {
        a.t.f(mode, langkah, masa);
        masa += a.t.dur[mode];
        langkah++;
      }
    } catch (e) {}
  }
  setInterval(jalan, 60);
  /* senyapkan lagu asal game bila slot itu ada lagu pilihan */
  const _mp = window.mPlay;
  window.mPlay = function () {
    if (!aktif()) return _mp.apply(this, arguments);
  };
  const _mn = window.mnPlay;
  window.mnPlay = function () {
    if (!aktif()) return _mn.apply(this, arguments);
  };
  /* ---- paparan ---- */
  const el = (tag, css, txt) => {
    const e = document.createElement(tag);
    e.style.cssText = css;
    if (txt != null) e.textContent = txt;
    return e;
  };
  const PIL =
    "border:2px solid #fff5;border-radius:999px;color:#fff;font:700 13px system-ui;padding:8px 12px;cursor:pointer;background:#262a4d;";
  const skrin = el(
    "div",
    "display:none;position:fixed;inset:0;z-index:60;background:#10122af5;color:#fff;font:14px system-ui;overflow:auto;user-select:none;touch-action:pan-y",
  );
  skrin.id = "lg";
  document.body.append(skrin);
  function lukis() {
    const atas = skrin.scrollTop;
    skrin.innerHTML = "";
    const w = el("div", "max-width:520px;margin:0 auto;padding:14px");
    const kepala = el("div", "display:flex;justify-content:space-between;align-items:center;gap:8px");
    const x = el("button", PIL + "background:#c62828", tr("✖ Tutup"));
    x.onclick = tutup;
    kepala.append(el("b", "font-size:20px;color:#ffd54f", tr("🎵 Pilih Lagu")), x);
    const baris = () => el("div", "display:flex;flex-wrap:wrap;gap:6px;margin-top:10px");
    const r1 = baris();
    SLOT.forEach(([k, n]) => {
      const b = el("button", PIL + (k == ruang ? "background:#ffb300;color:#201400" : ""), tr(n));
      b.onclick = () => {
        ruang = k;
        cuba = null;
        lukis();
      };
      r1.append(b);
    });
    const r2 = baris();
    KAT.forEach((n, i) => {
      const b = el(
        "button",
        PIL + "font-size:12px;padding:5px 10px;" + (i == tapis ? "background:#5e35b1" : ""),
        tr(n),
      );
      b.onclick = () => {
        tapis = i;
        lukis();
      };
      r2.append(b);
    });
    w.append(
      kepala,
      r1,
      el(
        "div",
        "margin-top:8px;color:#b8bde0",
        tr("Sekarang: ") + tr(pilih[ruang] || "Asal game") + tr(". Ketik lagu untuk pilih dan dengar."),
      ),
      r2,
    );
    const lagu = (ic, n, d, dipilih, fn) => {
      const b = el(
        "button",
        "display:flex;width:100%;gap:10px;align-items:center;margin-top:8px;padding:10px;border-radius:12px;text-align:left;color:#fff;font:14px system-ui;cursor:pointer;border:2px solid " +
          (dipilih ? "#ffd54f" : "#fff2") +
          ";background:" +
          (dipilih ? "#3b2f6b" : "#1c1f3d"),
      );
      const t = el("span", "flex:1");
      t.append(el("b", "display:block", n), el("span", "font-size:12px;color:#b8bde0", d));
      b.append(el("span", "font-size:22px", ic), t, el("span", "color:#ffd54f", dipilih ? "✔" : ""));
      b.onclick = fn;
      w.append(b);
    };
    lagu("🎮", tr("Asal game"), tr("Lagu biasa game, ikut level"), !pilih[ruang], () => {
      delete pilih[ruang];
      cuba = null;
      simpan();
      lukis();
    });
    LG.filter((t) => kat(t) == tapis).forEach((t) =>
      lagu(t.ic, tr(t.n), tr(t.d), pilih[ruang] === t.n, () => {
        pilih[ruang] = t.n;
        cuba = { s: ruang, t };
        simpan();
        ia();
        lukis();
      }),
    );
    skrin.append(w);
    skrin.scrollTop = atas;
  }
  function bukaLagu() {
    ia();
    if (st == "play") st = "pause";
    buka = true;
    cuba = null;
    const s = slotKini();
    if (s) ruang = s;
    else if (XM() && !ruang.startsWith("x")) ruang = "xintip";
    else if (!XM() && ruang.startsWith("x")) ruang = "intip";
    window.PL_tab = ruang;
    skrin.style.display = "block";
    skrin.scrollTop = 0;
    lukis();
  }
  window.PL_buka = bukaLagu;
  function tutup() {
    buka = false;
    cuba = null;
    skrin.style.display = "none";
  }
  /* butang dalam skrin Setting, sebelah Mode Desktop */
  const _sm = window.setM;
  window.setM = function () {
    _sm.apply(this, arguments);
    rr(500, 504, 320, 32, "#5e35b1");
    txt("🎵 Pilih Lagu ▸", 662, 526, 16);
  };
  const _sc = window.setClick;
  window.setClick = function (x, y) {
    if (x >= 500 && x <= 820 && y >= 504 && y <= 536) {
      ia();
      setTimeout(bukaLagu, 250);
      return;
    }
    return _sc.apply(this, arguments);
  };
  addEventListener(
    "keydown",
    (e) => {
      if (!buka) return;
      e.stopImmediatePropagation();
      if (e.key == "Escape") tutup();
    },
    true,
  );
})();
addEventListener(
  "pointerdown",
  (e) => {
    try {
      ia();
      if (e.__rp && st != "play") tone(720, 0.05, "square", 0.05, 980);
    } catch (e) {}
  },
  true,
);
{
  const _mz = menu;
  menu = function () {
    _mz.apply(this, arguments);
    if (window.WN_PEND) {
      window.WN_PEND = 0;
      window.WN_DRAW();
    }
  };
}
{
  const _fz = frame;
  frame = function (t) {
    _fz(t);
    if (RSP) {
      X.restore();
      RSP = 0;
    }
  };
}
