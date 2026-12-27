/* ===== v24: pencapaian baharu (Babak Khas & lain-lain) + skrol senarai ===== */
(() => {
  const EN = {
    "sp1": ["Uninvited Guest", "Finish the first Special Chapter level"],
    "sp5": ["House Sneaker", "Finish 5 Special Chapter levels"],
    "sp10": ["Regular Resident", "Finish 10 Special Chapter levels"],
    "sp15": ["King of Teacher Salmah's House", "Finish all 15 Special Chapter levels"],
    "spghost": ["Shadow Without a Trace", "Finish a Special Chapter level without being detected"],
    "sprush": ["House Prank Blitz", "Finish a Special Chapter level in under 60 seconds"],
    "sppiano": ["Ghost Musician", "Finish the Haunted Piano"],
    "sphalo": ["Halloween Ghost", "Finish the Halloween Costume level"],
    "spspider": ["Spider Lover", "Finish Spider in the Book"],
    "tut": ["New Student", "Complete the Training"],
    "lv25": ["Busy Prankster", "Finish 25 levels"],
    "lv50": ["Prank Veteran", "Finish 50 levels"],
    "rich5k": ["Prank Millionaire", "Collect 5000 Coins 🪙"],
  };
  const NEW = [
    ["sp1", "🏠", "Tetamu Tak Diundang", "Tamat level pertama Babak Khas"],
    ["sp5", "🔑", "Penyelinap Rumah", "Tamat 5 level Babak Khas"],
    ["sp10", "🗝️", "Penghuni Tetap", "Tamat 10 level Babak Khas"],
    ["sp15", "👑", "Raja Rumah Cikgu Salmah", "Tamat semua 15 level Babak Khas"],
    ["spghost", "🥷", "Bayang Tanpa Jejak", "Tamat level Babak Khas tanpa dikesan Cikgu"],
    ["sprush", "⏱️", "Prank Kilat Rumah", "Tamat level Babak Khas dalam masa bawah 60 saat"],
    ["sppiano", "🎹", "Pemuzik Hantu", "Tamat Piano Berhantu"],
    ["sphalo", "🎃", "Hantu Halowin", "Tamat Kostum Halowin"],
    ["spspider", "🕷️", "Pencinta Labah-Labah", "Tamat Labah-Labah dalam Buku"],
    ["tut", "🎓", "Murid Baru", "Habiskan Latihan"],
    ["lv25", "🏅", "Rajin Prank", "Tamat 25 level"],
    ["lv50", "🥇", "Veteran Prank", "Tamat 50 level"],
    ["rich5k", "💰", "Jutawan Prank", "Kumpul 5000 Coins 🪙"],
  ];
  NEW.forEach((a) => {
    if (!ACH.some((x) => x[0] == a[0])) ACH.push([a[0], a[1], a[2], a[3]]);
  });
  try {
    const o = {};
    NEW.forEach((a) => {
      o[a[2]] = EN[a[0]][0];
      o[a[3]] = EN[a[0]][1];
    });
    Object.assign(TRD, o);
    trC.clear();
    if (window.__trc) window.__trc.clear();
  } catch (e) {}
  const nL = () => ST.filter(Boolean).length,
    spN = () => {
      let n = 0;
      for (let i = 72; i <= 86; i++) if (ST[i]) n++;
      return n;
    };
  function cek() {
    if (ST[73]) unlock("sp1");
    const n = spN();
    if (n >= 5) unlock("sp5");
    if (n >= 10) unlock("sp10");
    if (n >= 15) unlock("sp15");
    if (ST[72]) unlock("sppiano");
    if (ST[86]) unlock("sphalo");
    if (ST[80]) unlock("spspider");
    if (nL() >= 25) unlock("lv25");
    if (nL() >= 50) unlock("lv50");
    if (stT() >= 5000) unlock("rich5k");
  }
  const _rw = recW;
  recW = function () {
    _rw.apply(this, arguments);
    try {
      if (lv >= 72 && lv <= 86) {
        if (det == 0) unlock("spghost");
        if (tm < 60) unlock("sprush");
      }
      cek();
    } catch (e) {}
  };
  const _as = achSync;
  achSync = function () {
    _as.apply(this, arguments);
    try {
      cek();
    } catch (e) {}
  };
  /* skrol senarai pencapaian */
  let AO = 0;
  const ROW = 88 * 0.78,
    TOP = 128;
  const maxO = () => Math.max(0, Math.ceil(ACH.length / 2) * ROW + 30 - (H - TOP - 10));
  achM = function () {
    X.fillStyle = "#10142b";
    X.fillRect(0, 0, W, H);
    const n = ACH.filter((a) => AG[a[0]]).length;
    AO = Math.max(0, Math.min(maxO(), AO));
    X.save();
    X.beginPath();
    X.rect(0, TOP, W, H - TOP);
    X.clip();
    X.translate(112, 19 - AO);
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
    X.fillStyle = "#10142b";
    X.fillRect(0, 0, W, TOP);
    txt("🏆 PENCAPAIAN", W / 2, 86, 44, "#ffd54f");
    txt(n + " / " + ACH.length + " dibuka  •  🪙 " + stT() + " / 2500", W / 2, 118, 16, "#ffcc80", "center", "normal");
    rr(40, 40, 130, 40, "rgba(255,255,255,.15)");
    txt("◀ Menu", 105, 67, 18);
    const mo = maxO();
    if (mo > 0) {
      X.fillStyle = "rgba(255,255,255,.25)";
      const bh = Math.max(30, ((H - TOP) * (H - TOP)) / (H - TOP + mo));
      X.fillRect(W - 10, TOP + ((H - TOP - bh) * AO) / mo, 5, bh);
      txt("⇕ " + (LANG === "en" ? "scroll" : "skrol"), W - 60, H - 12, 12, "#90a4ae", "center", "normal");
    }
  };
  addEventListener(
    "wheel",
    (e) => {
      if (st == "ach") {
        AO += e.deltaY;
        e.preventDefault();
      }
    },
    { passive: false },
  );
  addEventListener(
    "keydown",
    (e) => {
      if (st != "ach") return;
      const k = e.key;
      if (k == "ArrowDown" || k == "s") {
        AO += 60;
      } else if (k == "ArrowUp" || k == "w") {
        AO -= 60;
      } else if (k == "PageDown") {
        AO += 300;
      } else if (k == "PageUp") {
        AO -= 300;
      } else return;
      e.stopImmediatePropagation();
      e.preventDefault();
    },
    true,
  );
  let dy = null;
  addEventListener(
    "pointerdown",
    (e) => {
      if (st == "ach" && e.pointerType != "touch") dy = e.clientY;
    },
    true,
  );
  addEventListener(
    "pointermove",
    (e) => {
      if (st == "ach" && dy != null && e.pointerType != "touch" && e.buttons !== 0) {
        const r = C.getBoundingClientRect();
        AO -= ((e.clientY - dy) * H) / r.height;
        dy = e.clientY;
      }
    },
    true,
  );
  addEventListener(
    "pointerup",
    () => {
      dy = null;
    },
    true,
  );
  /* telefon: seret jari untuk skrol (touch-action:none pada kanvas menghalang skrol biasa) */
  let ty = null,
    tv = 0,
    tm0 = 0;
  addEventListener(
    "touchstart",
    (e) => {
      if (st == "ach" && e.touches.length == 1) {
        ty = e.touches[0].clientY;
        tv = 0;
        tm0 = 0;
      }
    },
    { passive: true, capture: true },
  );
  addEventListener(
    "touchmove",
    (e) => {
      if (st == "ach" && ty != null && e.touches.length == 1) {
        const r = C.getBoundingClientRect(),
          y = e.touches[0].clientY,
          d = ((ty - y) * H) / r.height;
        AO += d;
        tv = d;
        ty = y;
        tm0 += Math.abs(d);
        e.preventDefault();
      }
    },
    { passive: false, capture: true },
  );
  addEventListener(
    "touchend",
    () => {
      ty = null;
    },
    { passive: true, capture: true },
  );
  /* tolak ketik selepas seret supaya tidak tertekan butang Menu secara tak sengaja */
  addEventListener(
    "pointerdown",
    (e) => {
      tm0 = 0;
    },
    true,
  );
  addEventListener(
    "pointerup",
    (e) => {
      if (st == "ach" && e.pointerType == "touch" && tm0 > 12) {
        e.stopImmediatePropagation();
        e.preventDefault();
      }
      tm0 = 0;
    },
    true,
  );
  addEventListener(
    "keydown",
    (e) => {
      if (st == "menu" && e.key.toLowerCase() == "a") AO = 0;
    },
    true,
  );
})();
