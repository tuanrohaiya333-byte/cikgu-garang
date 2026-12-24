/* ===== v24: LATIHAN (Babak 1 • Level 0) — sekali main, bukan dalam babak/tetapan/butang menu, lagu chiptune sendiri ===== */
(() => {
  const KEY = "pcg_tut",
    TUT = { on: 0, done: 0, s: 0, k: [0, 0, 0, 0, 0, 0], t0: 0, sx: 0, sy: 0, run: 0, last: 0 };
  try {
    TUT.done = localStorage.getItem(KEY) == "1";
  } catch (e) {}
  const forced = /[?&]tutorial\b/.test(location.search);
  const en = () => typeof LANG != "undefined" && LANG === "en",
    t = (m, e) => (en() ? e : m);
  const mark = () => {
    TUT.done = 1;
    try {
      localStorage.setItem(KEY, "1");
    } catch (e) {}
  };
  window.TUT_start = () => {
    if (st != "menu") return;
    TUT.on = 1;
    startLevel(0);
    beginM();
  };
  window.TUT_on = () => TUT.on;
  /* ---------- lagu chiptune sendiri ---------- */
  const MEL = [
    72, 0, 76, 0, 79, 0, 76, 0, 72, 0, 76, 79, 84, 0, 79, 0, 69, 0, 72, 0, 76, 0, 72, 0, 69, 0, 72, 76, 81, 0, 76, 0,
    65, 0, 69, 0, 72, 0, 69, 0, 65, 0, 69, 72, 77, 0, 72, 0, 67, 0, 71, 0, 74, 0, 71, 0, 67, 71, 74, 79, 77, 0, 74, 71,
  ];
  const ROOT = [48, 45, 41, 43],
    CH = [
      [0, 4, 7],
      [0, 3, 7],
      [0, 4, 7],
      [0, 4, 7],
    ];
  const _mp = mPlay;
  mPlay = function (md, s, t) {
    if (!TUT.on) return _mp.apply(this, arguments);
    const b = (s >> 4) & 3,
      q = s & 15,
      n = MEL[s & 63];
    if (n) mN(m2f(n + (md ? 0 : 0)), t, md ? 0.1 : 0.15, "square", 0.075);
    if (q % 2 == 1) {
      const c = CH[b][(q >> 1) % 3];
      mN(m2f(ROOT[b] + 24 + c), t, 0.07, "triangle", 0.18);
    }
    if (q == 0 || q == 6 || q == 8 || q == 14) mN(m2f(ROOT[b] - 12), t, 0.2, "triangle", 0.5);
    if (q % 4 == 0) mK(t);
    if (q % 2 == 1) mH(t, 0.03, md ? 0.1 : 0.05);
    if (q == 4 || q == 12) mH(t, 0.09, 0.14);
    if (md && q % 2 == 0) mN(m2f(n ? n + 12 : ROOT[b] + 24), t, 0.06, "square", 0.04);
  };
  /* ---------- aliran langkah ---------- */
  const reset0 = reset;
  reset = function () {
    reset0.apply(this, arguments);
    TUT.s = 0;
    TUT.k = [0, 0, 0, 0, 0, 0];
    TUT.t0 = performance.now();
    TUT.sx = TUT.sy = 0;
    TUT.run = 0;
    TUT.last = 0;
    TUT.hold = 0;
  };
  const kb = () => (TCH ? t("butang AKSI", "ACTION button") : "E"),
    kq = () => (TCH ? t("butang SOROK", "HIDE button") : "Q"),
    kg = () => (TCH ? t("joystik", "joystick") : "WASD / ←↑↓→"),
    kr = () => (TCH ? t("butang LARI", "RUN button") : "Shift");
  const STEPS = () => [
    [
      t("Bergerak", "Move"),
      "🚶",
      t(
        "Selamat datang, budak nakal! Gerak guna " + kg() + " — jalan sikit dalam rumah ni.",
        "Welcome, little troublemaker! Move with the " + kg() + " — walk around the house a bit.",
      ),
    ],
    [
      t("Berlari", "Run"),
      "💨",
      t(
        "Tahan " + kr() + " sambil bergerak untuk berlari. Hati-hati, berlari menghasilkan bunyi bising!",
        "Hold " + kr() + " while moving to run. Careful, running makes noise!",
      ),
    ],
    [
      t("Ambil item", "Grab item"),
      "🌶️",
      t(
        "Cikgu tengah tidur-tidur ayam (dia beku, janji!). Pergi ke Rak Dapur dan tekan " +
          kb() +
          " untuk ambil Sos Cili.",
        "Teacher is frozen for now, promise! Go to the Kitchen Shelf and press " + kb() + " to take the Chili Sauce.",
      ),
    ],
    [
      t("Letak prank", "Set prank"),
      "☕",
      t(
        "Bawa sos tu ke Meja Makan, tekan " + kb() + " untuk letak dalam Cawan Kopi.",
        "Take the sauce to the Dining Table and press " + kb() + " to put it in the Coffee Cup.",
      ),
    ],
    [
      t("Menyorok", "Hide"),
      "🫣",
      t(
        "Cikgu dah bangun dan menuju ke kopi! Cari tempat sorok (almari atau bawah katil) dan tekan " + kq() + ".",
        "Teacher woke up and is heading for the coffee! Find a hiding spot (cupboard or under a bed) and press " +
          kq() +
          ".",
      ),
    ],
    [
      t("Saksikan", "Watch"),
      "👀",
      t(
        "Diam-diam... tengok Cikgu minum kopi pedas tu! 🔥",
        "Stay quiet... and watch Teacher drink that spicy coffee! 🔥",
      ),
    ],
    [
      t("Lari!", "Escape!"),
      "🏃",
      t(
        "Sekarang keluar & LARI ke Pintu Pagar sebelum Cikgu kejar!",
        "Now sneak out and RUN to the Front Gate before Teacher chases you!",
      ),
    ],
  ];
  function upd(dt) {
    const p = pranks[0],
      k = TUT.k;
    if (!TUT.sx) {
      TUT.sx = pl.x;
      TUT.sy = pl.y;
    }
    if (!k[0] && Math.hypot(pl.x - TUT.sx, pl.y - TUT.sy) > 130) k[0] = 1;
    if (!k[1] && k[0]) {
      if (pl.noise > 0 && !(pl.iv > 0)) TUT.run += dt;
      if (TUT.run > 1.1) k[1] = 1;
    }
    if (p.got) k[2] = 1;
    if (p.set) k[3] = 1;
    if (k[3] && pl.hid) k[4] = 1;
    if (p.done) k[5] = 1;
    if (p.set || p.got) {
      k[0] = k[1] = 1;
    }
    if (p.set) k[2] = 1;
    let s = 0;
    while (s < 6 && k[s]) s++;
    if (s != TUT.s) {
      TUT.s = s;
      TUT.t0 = performance.now();
      tone(880, 0.1, "square", 0.12, 1320);
    }
    if (!k[3]) T.frz = 1;
  }
  /* ---------- HUD gaya "buku misi" ---------- */
  function hud() {
    const S = STEPS(),
      s = TUT.s,
      now = performance.now(),
      X0 = X;
    X.save();
    X.setTransform(1, 0, 0, 1, 0, 0);
    X.globalAlpha = 1;
    /* panel misi (kiri) */
    const px = 12,
      py = 150,
      pw = 196,
      ph = 34 + S.length * 30;
    X.fillStyle = "rgba(10,24,40,.86)";
    X.fillRect(px, py, pw, ph);
    X.strokeStyle = "#4dd0e1";
    X.lineWidth = 3;
    X.strokeRect(px + 1.5, py + 1.5, pw - 3, ph - 3);
    X.strokeStyle = "#ffd54f";
    X.lineWidth = 1;
    X.strokeRect(px + 6, py + 6, pw - 12, ph - 12);
    txt("🎓 " + t("LATIHAN", "TRAINING"), px + pw / 2, py + 27, 15, "#ffd54f");
    S.forEach((r, i) => {
      const y = py + 48 + i * 30,
        done = i < s,
        cur = i == s;
      if (cur) {
        X.fillStyle = "rgba(255,213,79," + (0.18 + 0.1 * Math.sin(now / 180)) + ")";
        X.fillRect(px + 10, y - 17, pw - 20, 26);
      }
      X.fillStyle = done ? "#69f0ae" : cur ? "#ffd54f" : "#37474f";
      X.fillRect(px + 16, y - 11, 14, 14);
      if (done) txt("✓", px + 23, y + 1, 13, "#06281a");
      txt(r[0], px + 38, y, 13, done ? "#7fbf9a" : cur ? "#fff" : "#78909c", "left", cur ? "bold" : "normal");
    });
    /* gelembung jurulatih (bawah) */
    const c = S[Math.min(s, S.length - 1)],
      bw = Math.min(820, W - 60),
      bx = (W - bw) / 2,
      by = H - 118,
      bh = 92;
    const n = Math.min(c[2].length, ((now - TUT.t0) / 22) | 0);
    X.fillStyle = "rgba(10,24,40,.92)";
    X.fillRect(bx, by, bw, bh);
    X.strokeStyle = "#4dd0e1";
    X.lineWidth = 3;
    X.strokeRect(bx + 1.5, by + 1.5, bw - 3, bh - 3);
    X.fillStyle = "#ffd54f";
    X.fillRect(bx + 12, by + 12, 68, 68);
    txt("🧑‍🏫", bx + 46, by + 60, 40, "#000");
    txt(
      t("Pak Latih", "Coach") + "  •  " + (s + 1) + "/" + S.length + " " + c[1],
      bx + 96,
      by + 26,
      14,
      "#4dd0e1",
      "left",
    );
    const words = c[2].slice(0, n).split(" "),
      lines = [];
    let l = "";
    for (const w of words) {
      if ((l + w).length > 66) {
        lines.push(l);
        l = "";
      }
      l += w + " ";
    }
    lines.push(l);
    lines.slice(0, 3).forEach((ln, i) => txt(ln, bx + 96, by + 50 + i * 20, 16, "#fff", "left", "normal"));
    /* butang langkau */
    const sx = W - 128,
      sy = H - 152;
    X.fillStyle = "rgba(10,24,40,.8)";
    X.fillRect(sx, sy, 116, 28);
    X.strokeStyle = "#90a4ae";
    X.lineWidth = 1;
    X.strokeRect(sx + 0.5, sy + 0.5, 115, 27);
    txt(t("Langkau ⏭", "Skip ⏭"), sx + 58, sy + 19, 13, "#cfd8dc");
    X.restore();
  }
  const SKIP = { x: W - 128, y: H - 152, w: 116, h: 28 };
  const xy = (e) => {
    const r = C.getBoundingClientRect();
    return [((e.clientX - r.left) * W) / r.width, ((e.clientY - r.top) * H) / r.height];
  };
  function tamat(menang) {
    TUT.on = 0;
    mark();
    T.frz = 0;
    if (!menang) {
      st = "menu";
      return;
    }
    try {
      unlock("tut");
    } catch (e) {}
    st = "menu";
    const d = document.createElement("div");
    d.style.cssText =
      "position:fixed;inset:0;z-index:99;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.6);font-family:system-ui,sans-serif";
    d.innerHTML =
      '<div style="background:#0a1828;border:3px solid #4dd0e1;box-shadow:0 0 0 4px #0a1828,0 0 0 6px #ffd54f;padding:22px 26px;max-width:min(440px,88vw);text-align:center;color:#fff"><div style="font-size:42px">🎓</div><h2 style="color:#ffd54f;margin:6px 0">' +
      t("Latihan Tamat!", "Training Complete!") +
      '</h2><p style="line-height:1.5;margin:8px 0 16px">' +
      t(
        "Awak dah tahu cara prank Cikgu Salmah: ambil item, letak, sorok, lari! Sekarang pilih Babak 1 dan mula sebenar-sebenarnya. 😈",
        "You now know how to prank Teacher Salmah: grab, place, hide, run! Pick Chapter 1 and start for real. 😈",
      ) +
      '</p><button style="background:#43a047;color:#fff;border:0;padding:10px 26px;font:bold 16px system-ui;cursor:pointer">' +
      t("Ke Menu ▶", "To Menu ▶") +
      "</button></div>";
    d.querySelector("button").onclick = () => d.remove();
    document.body.appendChild(d);
  }
  const _w = winG;
  winG = function () {
    if (TUT.on && st == "play") {
      st = "menu";
      tone(784, 0.2, "triangle", 0.2);
      setTimeout(() => tone(1046, 0.3, "triangle", 0.2), 160);
      tamat(1);
      return;
    }
    return _w.apply(this, arguments);
  };
  const _d = draw;
  draw = function () {
    const r = _d.apply(this, arguments);
    if (TUT.on && st == "play" && lv == 0) {
      upd(1 / 60);
      hud();
    } else if (TUT.on && lv != 0) TUT.on = 0;
    return r;
  };
  addEventListener(
    "pointerdown",
    (e) => {
      if (!TUT.on || st != "play" || e.target !== C) return;
      const [x, y] = xy(e);
      if (x >= SKIP.x && x <= SKIP.x + SKIP.w && y >= SKIP.y && y <= SKIP.y + SKIP.h) {
        e.stopImmediatePropagation();
        e.preventDefault();
        tamat(0);
      }
    },
    true,
  );
  addEventListener(
    "keydown",
    (e) => {
      if (TUT.on && st == "play" && e.key == "Backspace") {
        e.preventDefault();
        tamat(0);
      }
    },
    true,
  );
  /* mula sekali sahaja untuk pemain baru (atau paksa dengan ?tutorial) */
  const t0 = performance.now();
  const iv = setInterval(() => {
    if (TUT.on || performance.now() - t0 < 1500) return;
    if (!TUT.done || forced) {
      if (st != "menu" || window.WNOPEN) return;
      const baru = !(cdn.some(Boolean) || ST.some(Boolean));
      if (!baru && !forced) {
        mark();
        clearInterval(iv);
        return;
      }
      clearInterval(iv);
      if (forced) history.replaceState(null, "", location.pathname);
      TUT_start();
    } else clearInterval(iv);
  }, 400);
})();

/* ===== Butang rahsia (phone sahaja): tekan & tahan emoji setan di kiri tajuk menu utama selama 3 saat ===== */
(() => {
  if (!matchMedia("(pointer:coarse)").matches) return;
  let tm = 0,
    id = null,
    x0 = 0,
    y0 = 0;
  const batal = () => {
    clearTimeout(tm);
    id = null;
  };
  addEventListener(
    "pointerdown",
    (e) => {
      batal();
      if (e.__rp || e.target !== C || st != "menu" || window.WNOPEN) return;
      const r = C.getBoundingClientRect(),
        x = ((e.clientX - r.left) * W) / r.width,
        y = ((e.clientY - r.top) * H) / r.height;
      if (Math.hypot(x - 126, y - 125) > 38) return;
      id = e.pointerId;
      x0 = e.clientX;
      y0 = e.clientY;
      tm = setTimeout(() => {
        id = null;
        if (st != "menu" || window.WNOPEN) return;
        if (navigator.vibrate) navigator.vibrate(80);
        TUT_start();
      }, 3000);
    },
    true,
  );
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerId === id && Math.hypot(e.clientX - x0, e.clientY - y0) > 25) batal();
    },
    true,
  );
  addEventListener("pointerup", batal, true);
  addEventListener("pointercancel", batal, true);
  C.addEventListener("contextmenu", (e) => e.preventDefault());
})();
