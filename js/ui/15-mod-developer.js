/* ===== v22.2: MOD DEVELOPER LANJUTAN (tersembunyi) =====
   Buka: di skrin 💾 Data, ketik TAJUK 7 kali laju (atau taip "rahsia" dengan papan kekunci) → masukkan kod developer.
   Pintasan semasa bermain (bila Mod Developer HIDUP): ` debug • F2 tangkap skrin • F4 waypoint • F8 noclip • F9 halimunan • F10 hitbox */
(() => {
  let typed = "",
    PG = 0;
  window.devVis = () => !!DEV.on;
  window.lvTot = () => {
    let n = 0;
    for (let i = 0; i < LV.length; i++) if (i < 10 || (LV[i] && !(i >= 35 && i <= 37))) n++;
    return n;
  };
  const _dk = datKey;
  datKey = function (k, e) {
    if (typeof k == "string" && k.length == 1) {
      typed = (typed + k).slice(-6);
      if (typed == "rahsia") {
        typed = "";
        if (!DEV.on) datDevOn();
      }
    }
    return _dk.apply(this, arguments);
  };
  setInterval(() => {
    if (st != "dat") PG = 0;
  }, 400);
  /* --- senarai & lompat level --- */
  function listLv() {
    const L = ['✅=tamat  🔓=terbuka  🔒=kunci  (nombor di kiri = nombor untuk "⏭ Lompat ke Level")', ""];
    for (let i = 0; i < LV.length; i++) {
      const v = LV[i];
      if (i >= 10 && !v) continue;
      if (i >= 35 && i <= 37) continue;
      let o = false;
      try {
        o = OK(i);
      } catch (e) {}
      L.push(
        (cdn[i] ? "✅" : "▫") +
          " " +
          String(i + 1).padStart(2) +
          "  " +
          (o ? "🔓" : "🔒") +
          "  " +
          LN(i) +
          " • " +
          ((v && v.n) || "?") +
          (v && v.s ? "  langkah:" + v.s.length : "") +
          (v && v.wp ? "  wp:" + v.wp.length : ""),
      );
    }
    DV = { t: "📋 Senarai Level (" + lvTot() + ")", l: dwr(L), o: 0 };
  }
  const tg = (k, msg) => () => {
    DEV[k] = DEV[k] ? 0 : 1;
    dsv();
    dm(msg + ": " + (DEV[k] ? "HIDUP" : "MATI"));
  };
  const _di = datItems;
  datItems = function () {
    let a = _di();
    if (!DEV.on) {
      PG = 0;
      return a;
    }
    const dev = (q) => q.x >= 480 && q.y >= 168 && q.y <= 520;
    if (PG == 0) {
      a = a.filter((q) => String(q.l).indexOf("🌪") != 0);
      a.push({
        l: "▶ Halaman 2: Alat Lanjutan",
        fn: () => {
          PG = 1;
          datSel = 0;
        },
        x: 480,
        y: 482,
        w: 490,
        h: 32,
        en: 1,
        c: "#37474f",
      });
      return a;
    }
    a = a.filter((q) => !dev(q));
    const cx = !!datCtx();
    if (PG == 2) return page3(a, cx);
    const P = [
      ["📋 Senarai Level & Indeks", listLv, 1],
      ["👁 Noclip: " + (DEV.nc ? "ON" : "OFF"), tg("nc", "👁 Noclip"), 1, DEV.nc],
      ["👻 Halimunan Kekal: " + (DEV.inv ? "ON" : "OFF"), tg("inv", "👻 Halimunan kekal"), 1, DEV.inv],
      [
        "🧱 Info Zon & Perabot: " + (DEV.zi ? "ON" : "OFF"),
        () => {
          DEV.zi = DEV.zi ? 0 : 1;
          if (DEV.zi) DEV.dbg = 1;
          dsv();
          dm("🧱 Info zon: " + (DEV.zi ? "HIDUP (overlay debug dihidupkan)" : "MATI"));
        },
        1,
        DEV.zi,
      ],
      ["📍 Papar Waypoint Cikgu: " + (DEV.wp ? "ON" : "OFF"), tg("wp", "📍 Waypoint"), 1, DEV.wp],
      [
        "🔁 Mula Semula Level",
        () => {
          startLevel(lv);
        },
        cx,
      ],
      [
        "🥶 Bekukan Cikgu 10s",
        () => {
          T.frz = 10;
          st = "pause";
          dm("🥶 Cikgu dibekukan 10s");
        },
        cx,
      ],
      [
        "🎯 Teleport ke Lokasi Prank",
        () => {
          const p = pranks[LV[lv].p];
          if (p) {
            pl.x = p.wx;
            pl.y = p.wy;
            st = "pause";
            dm("🎯 Diteleport ke lokasi prank");
          }
        },
        cx,
      ],
      [
        "🌪 MOD HURU-HARA (kacau game!)",
        () => {
          st = "chaos";
        },
        1,
      ],
      ["📥 Import Level", () => XLV_buka(), 1],
    ];
    P.forEach((b, i) =>
      a.push({
        l: b[0],
        fn: b[1],
        x: 480 + (i % 2) * 255,
        y: 168 + (i >> 1) * 48,
        w: 235,
        h: 40,
        en: b[2],
        why: "🔒 Hanya tersedia semasa bermain (buka Setting dari menu Jeda)",
        c: b[3] ? "#2e7d32" : String(b[0]).indexOf("🌪") == 0 ? "#ad1457" : "#2e3a59",
      }),
    );
    wnBtn(a);
    a.push({
      l: "◀ Halaman 1: Alat Asas",
      fn: () => {
        PG = 0;
        datSel = 0;
      },
      x: 480,
      y: 482,
      w: 240,
      h: 32,
      en: 1,
      c: "#37474f",
    });
    a.push({
      l: "▶ Halaman 3: Alat Pro",
      fn: () => {
        PG = 2;
        datSel = 0;
      },
      x: 730,
      y: 482,
      w: 240,
      h: 32,
      en: 1,
      c: "#37474f",
    });
    return a;
  };
  const _dM = datM;
  datM = function () {
    _dM.apply(this, arguments);
    if (DEV.on && PG >= 1) {
      X.setTransform(1, 0, 0, 1, 0, 0);
      txt(
        "Pintasan: ` debug • F2 skrin • F4 waypoint • F8 noclip • F9 halimunan • F10 hitbox",
        480,
        460,
        11,
        "#90a4ae",
        "left",
        "normal",
      );
    }
  };
  /* --- noclip & halimunan kekal (v22.3: dibaiki — unstick() tak lagi tolak keluar, gerakan guna kamera FP/gamepad/kelajuan sebenar) --- */
  const _uP = updP;
  updP = function (dt) {
    if (DEV.on && pl) {
      if (DEV.inv) pl.iv = Math.max(pl.iv || 0, 2);
      if (DEV.nc && st == "play" && !pl.hid) {
        let dx = (K.d || K.arrowright ? 1 : 0) - (K.a || K.arrowleft ? 1 : 0) + (Math.abs(jx) > 0.2 ? jx : 0) + gx,
          dy = (K.s || K.arrowdown ? 1 : 0) - (K.w || K.arrowup ? 1 : 0) + (Math.abs(jy) > 0.2 ? jy : 0) + gy;
        if (cam == 2) {
          const q = FPc(dt);
          dx = q[0];
          dy = q[1];
        }
        const m = D(dx, dy);
        if (m > 1) {
          dx /= m;
          dy /= m;
        }
        const mv = m > 0.05,
          run = mv && (K.shift || tcRun || gr),
          sp = (run ? 220 : 130) * (shOn("f") ? 1.12 : 1);
        pl.noise = 0;
        if (mv) {
          pl.x = cl(pl.x + dx * sp * dt, 8, W - 8);
          pl.y = cl(pl.y + dy * sp * dt, 8, H - 8);
        }
        pl.dir = cam == 2 ? pl.va : mv ? (pl.va = Math.atan2(dy, dx)) : pl.dir || 0;
        return;
      }
    }
    return _uP.apply(this, arguments);
  };
  const _us = unstick;
  unstick = function () {
    if (DEV.on && DEV.nc && st == "play") return;
    return _us.apply(this, arguments);
  };
  /* --- waypoint dalam dunia --- */
  const _dn = drawN;
  drawN = function () {
    _dn.apply(this, arguments);
    if (!(DEV.on && DEV.wp && typeof WP != "undefined" && WP && (st == "play" || st == "pause"))) return;
    try {
      X.save();
      X.font = "bold 11px sans-serif";
      X.textAlign = "center";
      WP.forEach((w, i) => {
        if ((w.f | 0) != (pl.fl | 0)) return;
        const tk = LV[lv] && LV[lv].wp && LV[lv].wp[i] && LV[lv].wp[i][2];
        X.fillStyle = tk ? "rgba(255,193,7,.9)" : "rgba(255,64,129,.85)";
        X.beginPath();
        X.arc(w.x, w.y, 7, 0, 7);
        X.fill();
        X.fillStyle = "#fff";
        X.fillText(i + 1 + (tk ? " " + tk : ""), w.x, w.y - 11);
      });
      if (T && T.pth && T.pth.length) {
        X.strokeStyle = "rgba(255,255,255,.6)";
        X.beginPath();
        X.moveTo(T.x, T.y);
        T.pth.forEach((q) => X.lineTo(q[0] != null ? q[0] : q.x, q[1] != null ? q[1] : q.y));
        X.stroke();
      }
      X.restore();
    } catch (e) {
      try {
        X.restore();
      } catch (_) {}
    }
  };
  /* --- overlay debug: zon & perabot terdekat --- */
  const _ov = datOv;
  datOv = function () {
    _ov.apply(this, arguments);
    if (!(DEV.on && DEV.dbg && DEV.zi && pl && T)) return;
    try {
      const f = (FL && (FL[pl.fl | 0] || FL[0])) || {},
        rm = f.rooms || [];
      let rn = "-";
      rm.forEach((r) => {
        if (r[5] && pl.x >= r[0] && pl.x <= r[0] + r[2] && pl.y >= r[1] && pl.y <= r[1] + r[3]) rn = r[5];
      });
      let bn = "-",
        bd = 1e9;
      (f.F || []).forEach((o) => {
        const d = Math.hypot(
          pl.x - Math.max(o.x, Math.min(pl.x, o.x + o.w)),
          pl.y - Math.max(o.y, Math.min(pl.y, o.y + o.h)),
        );
        if (d < bd) {
          bd = d;
          bn = o.n;
        }
      });
      let dn = "-",
        dd = 1e9;
      (typeof doors != "undefined" ? doors : []).forEach((o) => {
        const d = Math.hypot(pl.x - (o.x + o.w / 2), pl.y - (o.y + o.h / 2));
        if (d < dd) {
          dd = d;
          dn = Math.round(o.x) + "," + Math.round(o.y) + (o.open ? " (buka)" : " (tutup)") + (o.lk ? " 🔒" : "");
        }
      });
      const l = [
        "🧱 Bilik: " + rn,
        "Perabot terdekat: " + bn + " (" + (bd | 0) + "px)",
        "Pintu terdekat: " + dn + " (" + (dd | 0) + "px)",
        "Cikgu: waypoint " +
          ((T.wp | 0) + 1) +
          "/" +
          (typeof WP != "undefined" && WP ? WP.length : 0) +
          (typeof TK != "undefined" && TK.on && TK.k ? " • tugas: " + TK.k.t : "") +
          (T.frz > 0 ? " • ❄ beku " + T.frz.toFixed(1) + "s" : ""),
        "Mod: " +
          (DEV.nc ? "noclip " : "") +
          (DEV.inv ? "halimunan " : "") +
          (DEV.god ? "tuhan " : "") +
          (DEV.wp ? "waypoint " : ""),
      ];
      X.save();
      X.setTransform(1, 0, 0, 1, 0, 0);
      rr(8, 430, 430, l.length * 16 + 12, "rgba(0,0,0,.68)");
      l.forEach((t, i) => txt(t, 14, 447 + i * 16, 11, "#80deea", "left", "normal"));
      X.restore();
    } catch (e) {
      try {
        X.restore();
      } catch (_) {}
    }
  };
  /* --- pintasan papan kekunci semasa bermain --- */
  addEventListener(
    "keydown",
    (e) => {
      if (!e.isTrusted || e.repeat || e.ctrlKey || e.metaKey || e.altKey || !DEV.on || !(st == "play" || st == "pause"))
        return;
      if (e.key == "F2") {
        e.preventDefault();
        e.stopPropagation();
        devShot();
        return;
      }
      const t = {
        "`": ["dbg", "🐞 Overlay debug"],
        F4: ["wp", "📍 Waypoint"],
        F8: ["nc", "👁 Noclip"],
        F9: ["inv", "👻 Halimunan kekal"],
        F10: ["hb", "📦 Hitbox"],
      }[e.key];
      if (!t) return;
      e.preventDefault();
      e.stopPropagation();
      DEV[t[0]] = DEV[t[0]] ? 0 : 1;
      dsv();
      try {
        toast(t[1] + ": " + (DEV[t[0]] ? "HIDUP" : "MATI"));
      } catch (x) {}
    },
    true,
  );

  /* ===== v22.3: HALAMAN 3 — ALAT PRO ===== */
  const devLog = [],
    devT0 = Date.now();
  window.devLog = devLog;
  const lg = (m) => {
    devLog.push(((Date.now() - devT0) / 1000).toFixed(1).padStart(6) + "s  " + m);
    if (devLog.length > 400) devLog.shift();
  };
  try {
    const _tt = toast;
    toast = function (m) {
      try {
        lg("💬 " + m);
      } catch (e) {}
      return _tt.apply(this, arguments);
    };
  } catch (e) {}
  let _ls = st,
    _ll = lv;
  setInterval(() => {
    if (st != _ls) {
      lg("state: " + _ls + " → " + st);
      _ls = st;
    }
    if (lv != _ll) {
      lg("level: " + (_ll + 1) + " → " + (lv + 1));
      _ll = lv;
    }
  }, 150);
  const DS = { ms: 16.7 };
  {
    const _f = frame;
    let lt = 0;
    frame = function (t) {
      if (lt) {
        const d = t - lt;
        if (d > 0 && d < 1000) DS.ms = DS.ms * 0.92 + d * 0.08;
      }
      lt = t;
      return _f.apply(this, arguments);
    };
  }
  function devShot() {
    try {
      C.toBlob((b) => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(b);
        a.download = "prank-cikgu-" + Date.now() + ".png";
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          URL.revokeObjectURL(a.href);
          a.remove();
        }, 500);
      });
      lg("📸 tangkap skrin");
      try {
        toast("📸 Skrin ditangkap (PNG)");
      } catch (e) {}
    } catch (e) {}
  }
  const sj = (o) => {
    try {
      const seen = new WeakSet();
      return JSON.stringify(
        o,
        (k, v) => {
          if (typeof v == "function") return "[fn]";
          if (v && typeof v == "object") {
            if (seen.has(v)) return "[kitar]";
            seen.add(v);
          }
          return v;
        },
        1,
      );
    } catch (e) {
      return String(o);
    }
  };
  function devCon() {
    const c = prompt(
      "Ekspresi JS (boleh akses pembolehubah game, cth: pl, T, lv, doors.length, pl.x=300):",
      DEV.js || "pl",
    );
    if (c == null) return;
    DEV.js = c;
    dsv();
    let o;
    try {
      o = (0, eval)(c);
    } catch (e) {
      o = "❌ " + e;
    }
    lg("🖥 " + c);
    const t = typeof o == "string" ? o : o === undefined ? "undefined" : sj(o),
      L = ["> " + c, ""].concat(String(t).slice(0, 6000).split("\n"));
    DV = { t: "🖥 Konsol JS", l: dwr(L), o: 0 };
  }
  function devRep() {
    const p = (typeof pranks != "undefined" && pranks) || [];
    const L = [
      "LAPORAN BUG — Prank Cikgu Garang",
      "Masa: " + new Date().toISOString(),
      "Pelayar: " + navigator.userAgent,
      "Skrin: " +
        innerWidth +
        "x" +
        innerHeight +
        " • DPR " +
        devicePixelRatio +
        " • kanvas " +
        C.width +
        "x" +
        C.height,
      "FPS ≈ " + Math.round(1000 / DS.ms) + " (" + DS.ms.toFixed(1) + "ms)",
      "",
      "st=" +
        st +
        " • level " +
        (lv + 1) +
        " • " +
        ((LV[lv] && (LV[lv].no || LV[lv].n)) || "-") +
        " • tahap " +
        DF[dif].n +
        " • kamera " +
        cam,
      "Pemain: " +
        (pl
          ? (pl.x | 0) + "," + (pl.y | 0) + " fl" + pl.fl + " iv" + (pl.iv || 0).toFixed(1) + " hid " + (pl.hid ? 1 : 0)
          : "-"),
      "Cikgu: " +
        (T ? T.st + " " + (T.x | 0) + "," + (T.y | 0) + " fl" + T.fl + " beku " + (T.frz || 0).toFixed(1) : "-"),
      "Prank: " + p.map((q, i) => (q.set ? "S" : "-") + (q.done ? "D" : "-")).join(" "),
      "Pintu: " +
        (typeof doors != "undefined" ? doors.length + " (buka " + doors.filter((o) => o.open).length + ")" : "-"),
      "DEV: " + JSON.stringify(DEV),
      "Simpanan: " +
        datKeys()
          .map((k) => k + "=" + (localStorage.getItem(k) || "").length + "B")
          .join(" "),
      "",
      "Log terakhir:",
    ].concat(devLog.slice(-25));
    DV = { t: "📋 Laporan Bug", l: dwr(L), o: 0 };
    try {
      navigator.clipboard && navigator.clipboard.writeText(L.join("\n")).catch(() => {});
      dm("📋 Laporan disalin ke papan klip");
    } catch (e) {}
  }
  function devLogV() {
    DV = {
      t: "📜 Log Peristiwa (" + devLog.length + ")",
      l: dwr(devLog.length ? devLog.slice(-150) : ["(belum ada peristiwa — mainkan dahulu)"]),
      o: 0,
    };
  }
  function devWN() {
    DV = {
      t: "🆕 Apa Baru — Mod Developer (v23.7)",
      l: dwr([
        "• 🗑️ Padam Cikgu Salmah: buang dia terus dari map semasa (buka dari menu Jeda)",
        "• 💬 Tanya kawan (butang 💬 atau /): kat mana ambil & pasang barang prank",
        "• 🛠 Pintasan: butang 🛠 atau kekunci \\ terus ke skrin Data semasa bermain",
        "• 🤝 Kawan BAYANG kini menolong: ambil item/kunci & alih perhatian Cikgu",
        "• 👥 Kawan Palsu (Halaman 3): bot 🪰 otak lalat atau 🫥 otak bayang",
        "• 🫥 Bayang: kekal 3 minit, lari menyorok, pecut ke pagar, elak lampu Advance",
        "• 👮 Bayang abaikan pengawas/penjaga kecuali awak berlari atau pasang prank",
        "• 👁 Noclip dibaiki: boleh menembusi dinding & pintu (F8)",
        "• 🥶 Bekukan Cikgu Kekal • 🧲 Panggil Cikgu • 🎯 Teleport Cikgu ke Prank",
        "• 🚪 Buka Semua Pintu",
        "• 📊 Statistik Prestasi (FPS, kedudukan, memori)",
        "• 🖥 Konsol JS • 📜 Log Peristiwa • 📋 Laporan Bug",
        "• 📸 Tangkap Skrin (F2 semasa bermain)",
        "• Halaman 3: Alat Pro (butang ▶ di bawah Halaman 2)",
      ]),
      o: 0,
    };
  }
  setInterval(() => {
    if (st == "dat" && DEV.on && DEV.wnv != "23.7" && !DV) {
      DEV.wnv = "23.7";
      dsv();
      devWN();
    }
  }, 500);
  const wnBtn = (a) =>
    a.push({ l: "🆕 Apa Baru (Mod Developer)", fn: devWN, x: 480, y: 418, w: 490, h: 30, en: 1, c: "#00695c" });
  function page3(a, cx) {
    const T3 = (k) => () => {
      DEV[k] = DEV[k] ? 0 : 1;
      dsv();
      dm("Alat: " + (DEV[k] ? "HIDUP" : "MATI"));
    };
    const P = [
      [
        "🥶 Bekukan Cikgu Kekal: " + (DEV.tf ? "ON" : "OFF"),
        () => {
          DEV.tf = DEV.tf ? 0 : 1;
          dsv();
          dm("🥶 Cikgu kekal beku: " + (DEV.tf ? "HIDUP" : "MATI"));
        },
        1,
        DEV.tf,
      ],
      [
        "🧲 Panggil Cikgu ke Saya",
        () => {
          T.fl = pl.fl;
          T.x = pl.x + 40;
          T.y = pl.y;
          T.pth = [];
          st = "pause";
          dm("🧲 Cikgu dipanggil ke kedudukan awak");
        },
        cx,
      ],
      [
        "🎯 Teleport Cikgu ke Prank",
        () => {
          const p = pranks[LV[lv].p];
          if (p) {
            T.fl = p.fl | 0;
            T.x = p.wx;
            T.y = p.wy;
            T.pth = [];
            st = "pause";
            dm("🎯 Cikgu di lokasi prank");
          }
        },
        cx,
      ],
      [
        "🚪 Buka Semua Pintu",
        () => {
          const op = (o) => {
            o.open = true;
            o.lk = 0;
          };
          doors.forEach(op);
          FL.forEach((f) => f.doors && f.doors.forEach(op));
          dm("🚪 Semua pintu dibuka & dibuka kunci");
        },
        cx,
      ],
      [
        "📊 Statistik Prestasi: " + (DEV.fps ? "ON" : "OFF"),
        () => {
          DEV.fps = DEV.fps ? 0 : 1;
          dsv();
          dm("📊 Statistik: " + (DEV.fps ? "HIDUP" : "MATI"));
        },
        1,
        DEV.fps,
      ],
      ["🖥 Konsol JS", devCon, 1],
      ["📜 Log Peristiwa", devLogV, 1],
      ["📋 Laporan Bug (salin)", devRep, 1],
      ["📸 Tangkap Skrin (F2)", devShot, 1],
      [
        "♻ Set Semula Alat Dev",
        () => {
          ["nc", "inv", "zi", "wp", "tf", "fps", "dbg", "hb"].forEach((k) => (DEV[k] = 0));
          dsv();
          dm("♻ Alat developer disetkan semula");
        },
        1,
      ],
    ];
    P.forEach((b, i) =>
      a.push({
        l: b[0],
        fn: b[1],
        x: 480 + (i % 2) * 255,
        y: 168 + (i >> 1) * 48,
        w: 235,
        h: 40,
        en: b[2],
        why: "🔒 Hanya tersedia semasa bermain (buka Setting dari menu Jeda)",
        c: b[3] ? "#2e7d32" : "#2e3a59",
      }),
    );
    wnBtn(a);
    a.push({
      l: "◀ Halaman 2: Alat Lanjutan",
      fn: () => {
        PG = 1;
        datSel = 0;
      },
      x: 480,
      y: 482,
      w: 490,
      h: 32,
      en: 1,
      c: "#37474f",
    });
    return a;
  }
  {
    const _utf = updT;
    updT = function (dt) {
      if (DEV.on && DEV.tf && T && T.st != "reaksi" && T.st != "lari") return;
      return _utf.apply(this, arguments);
    };
  }
  {
    const _ov3 = datOv;
    datOv = function () {
      _ov3.apply(this, arguments);
      if (!(DEV.on && DEV.fps && pl && T)) return;
      try {
        const pk = (typeof pranks != "undefined" && pranks) || [],
          mem =
            performance && performance.memory ? (performance.memory.usedJSHeapSize / 1048576).toFixed(0) + "MB" : "-";
        const l = [
          "📊 " + Math.round(1000 / DS.ms) + " FPS • " + DS.ms.toFixed(1) + " ms",
          "st " + st + " • lv " + (lv + 1) + " • kamera " + cam,
          "Pemain " + (pl.x | 0) + "," + (pl.y | 0) + " fl" + pl.fl,
          "Cikgu " + T.st + " " + (T.x | 0) + "," + (T.y | 0) + (T.frz > 0 ? " ❄" : "") + (DEV.tf ? " [beku]" : ""),
          "Prank " +
            pk.filter((q) => q.done).length +
            "/" +
            pk.length +
            " • pintu " +
            (typeof doors != "undefined" ? doors.filter((o) => o.open).length + "/" + doors.length : "-"),
          "NPC " + (typeof NP != "undefined" && NP ? NP.length : 0) + " • memori " + mem,
        ];
        X.save();
        X.setTransform(1, 0, 0, 1, 0, 0);
        rr(8, 138, 232, l.length * 16 + 12, "rgba(0,0,0,.68)");
        l.forEach((t, i) => txt(t, 16, 155 + i * 16, 11, "#b2ff59", "left", "normal"));
        X.restore();
      } catch (e) {
        try {
          X.restore();
        } catch (_) {}
      }
    };
  }
  Object.assign(TRD, {
    "▶ Halaman 3: Alat Pro": "▶ Page 3: Pro Tools",
    "🆕 Apa Baru (Mod Developer)": "🆕 What's New (Developer Mode)",
    "🆕 Apa Baru — Mod Developer (v23.7)": "🆕 What's New — Developer Mode (v23.7)",
    "◀ Halaman 2: Alat Lanjutan": "◀ Page 2: Advanced Tools",
    "🥶 Bekukan Cikgu Kekal: ON": "🥶 Freeze Teacher Permanently: ON",
    "🥶 Bekukan Cikgu Kekal: OFF": "🥶 Freeze Teacher Permanently: OFF",
    "🧲 Panggil Cikgu ke Saya": "🧲 Summon Teacher to Me",
    "🎯 Teleport Cikgu ke Prank": "🎯 Teleport Teacher to Prank",
    "🚪 Buka Semua Pintu": "🚪 Open All Doors",
    "📊 Statistik Prestasi: ON": "📊 Performance Stats: ON",
    "📊 Statistik Prestasi: OFF": "📊 Performance Stats: OFF",
    "🖥 Konsol JS": "🖥 JS Console",
    "📜 Log Peristiwa": "📜 Event Log",
    "📋 Laporan Bug (salin)": "📋 Bug Report (copy)",
    "📸 Tangkap Skrin (F2)": "📸 Screenshot (F2)",
    "♻ Set Semula Alat Dev": "♻ Reset Dev Tools",
    "Pintasan: ` debug • F2 skrin • F4 waypoint • F8 noclip • F9 halimunan • F10 hitbox":
      "Shortcuts: ` debug • F2 shot • F4 waypoint • F8 noclip • F9 invis. • F10 hitbox",
    "▶ Halaman 2: Alat Lanjutan": "▶ Page 2: Advanced Tools",
    "◀ Halaman 1: Alat Asas": "◀ Page 1: Basic Tools",
    "📋 Senarai Level & Indeks": "📋 Level List & Index",
    "🥶 Bekukan Cikgu 10s": "🥶 Freeze Teacher 10s",
    "🎯 Teleport ke Lokasi Prank": "🎯 Teleport to Prank Spot",
    "🔁 Mula Semula Level": "🔁 Restart Level",
    "💾 DATA PERMAINAN": "💾 GAME DATA",
  });
  try {
    trC.clear();
    trL.clear();
  } catch (e) {}
})();
