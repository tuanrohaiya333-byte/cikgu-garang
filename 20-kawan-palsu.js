/* ===== v23.6: KAWAN PALSU (multiplayer olok-olok) — Mod Developer sahaja =====
   DEV.kw: 0 = mati, 1 = 🪰 otak lalat (mainan, diinspirasikan lalat buah), 2 = 🫥 otak bayang.
   Kawan cuma hiasan: Cikgu tak nampak dia dan dia tak boleh pasang prank. */
(() => {
  const NAMA = ["", "🪰 Lalat_Buah07", "🫥 BayangKawan"];
  const AYAT = {
    ikut: ["jom!", "tunggu aku la", "kau jalan dulu", "bzz... eh hai"],
    takut: ["CIKGU!!", "lari weh!!", "aku tak kenal kau 🏃"],
    pagar: ["pagar pagar!!", "cepat!! 💨"],
    prank: ["HAHAHA kena 🤣", "padu la kau"],
  };
  let k = null,
    mod = "";
  const rawak = (a) => a[(Math.random() * a.length) | 0];
  const sekat = (x, y) => x < 5 || y < 5 || x >= GW * 10 - 5 || y >= GH * 10 - 5 || bl[((y / 10) | 0) * GW + ((x / 10) | 0)];
  function cakap(m) {
    if (mod == m && k.ct > 0) return;
    if (mod != m || Math.random() < 0.4) {
      k.c = rawak(AYAT[m]);
      k.ct = 2.5;
    } else k.ct = 2;
    mod = m;
  }
  function gerak(tx, ty, v, dt) {
    const d = D(tx - k.x, ty - k.y);
    if (!d) return;
    const m = Math.min(d, v * dt);
    k.a = Math.atan2(ty - k.y, tx - k.x);
    k.x += ((tx - k.x) / d) * m;
    k.y += ((ty - k.y) / d) * m;
  }
  /* 🪰 dua "antena" hidu pemain (tarikan) dan Cikgu (ancaman), belok ke arah yang lebih sedap */
  function lalat(dt, ancam) {
    const rasa = (a) => {
      const x = k.x + Math.cos(a) * 24,
        y = k.y + Math.sin(a) * 24;
      if (sekat(x, y)) return -10;
      let s = 200 / (40 + D(x - pl.x, y - pl.y));
      if (T.fl == pl.fl) s -= (ancam ? 900 : 120) / (30 + D(x - T.x, y - T.y));
      return s;
    };
    k.a += (rasa(k.a + 0.7) - rasa(k.a - 0.7)) * 6 * dt + (Math.random() - 0.5) * 5 * dt;
    if (Math.random() < 0.8 * dt) k.a += (Math.random() - 0.5) * 3; /* pusing mengejut macam lalat */
    const v = ancam ? 150 : D(k.x - pl.x, k.y - pl.y) < 35 ? 25 : 85,
      x = k.x + Math.cos(k.a) * v * dt,
      y = k.y + Math.sin(k.a) * v * dt;
    if (sekat(x, y)) k.a += 1.6 + Math.random() * 2;
    else {
      k.x = x;
      k.y = y;
    }
  }
  /* kerja menolong: kunci Level Advance, atau item prank (level 1-10) */
  function kerja() {
    const XA = window.XA_info && lv == 35 ? XA_info() : null;
    if (XA) {
      const o = XA.A.kunci.find((q) => q.ada);
      if (o) return { x: o.x, y: o.y, buat: () => ((o.ada = false), "dapat kunci! 🗝️") };
    }
    const i = LV[lv].p,
      p = pranks[i];
    if (lv < 10 && p && !p.got && !p.set && (p.sf | 0) == pl.fl && pl.inv.length + pl.gd.length < 5)
      return { x: p.ix, y: p.iy, buat: () => (pick(i), "nah, aku ambilkan! " + p.ic) };
    return null;
  }
  /* Cikgu dekat dengan awak: buat bunyi di belah sana supaya dia pergi periksa */
  function alih(dt) {
    k.cd = Math.max(0, (k.cd || 0) - dt);
    if (k.cd > 0 || pl.hid || esc || T.fl != pl.fl || T.st == "kejar" || T.st == "reaksi" || T.st == "lari") return;
    const d = D(T.x - pl.x, T.y - pl.y);
    if (d > 170 || d < 1 || pranks[LV[lv].p].set) return;
    const x = cl(T.x + ((T.x - pl.x) / d) * 220, 20, GW * 10 - 20),
      y = cl(T.y + ((T.y - pl.y) / d) * 220, 20, GH * 10 - 20);
    callT(x, y, pl.fl);
    rings.push({ x, y, r: 10 });
    k.cd = 25;
    k.c = "aku alih perhatian dia! 📢";
    k.ct = 3;
  }
  function bayang(dt, ancam, pagar) {
    const j = !ancam && !pagar ? kerja() : null;
    k.rp -= dt;
    if (k.rp <= 0) {
      k.rp = 0.4;
      const lari = ancam && !pagar ? shLari(k, shDanger()) : null,
        g = pagar ? tgt() : j || pl;
      k.pth = lari ? lari.pth : path(k.x, k.y, g.x, g.y);
    }
    if (j && D(k.x - j.x, k.y - j.y) < 55 && los(k.x, k.y, j.x, j.y)) {
      k.c = j.buat();
      k.ct = 3;
      k.pth = [];
      k.rp = 0;
      return;
    }
    if (!j && !pagar && !ancam && D(k.x - pl.x, k.y - pl.y) < 40) return;
    const n = k.pth[0];
    if (!n) return;
    gerak(n.x, n.y, ancam || pagar ? 140 : 90, dt);
    if (D(k.x - n.x, k.y - n.y) < 3) k.pth.shift();
  }
  function upd(dt) {
    if (!DEV.on || !DEV.kw) {
      k = null;
      return;
    }
    /* "sambung semula" kalau baru masuk, tukar level/tingkat, atau tertinggal jauh */
    if (!k || k.lv != lv || k.f != pl.fl || (DEV.kw == 1 && D(k.x - pl.x, k.y - pl.y) > 450)) {
      k = { x: pl.x, y: pl.y, a: 0, f: pl.fl, lv, pth: [], rp: 0, c: "dah join!", ct: 3, ping: 30 };
      mod = "";
    }
    k.ct -= dt;
    if (Math.random() < dt) k.ping = 20 + ((Math.random() * 90) | 0);
    const ancam = shCikguNampak(k.x, k.y),
      pagar = lv < 15 && esc && T.st == "kejar";
    cakap(pagar ? "pagar" : ancam ? "takut" : T.st == "reaksi" ? "prank" : "ikut");
    if (DEV.kw == 2) alih(dt);
    if (DEV.kw == 2 || pagar) bayang(dt, ancam, pagar);
    else lalat(dt, ancam);
  }
  function lukis() {
    if (!DEV.on || !DEV.kw || !k || k.f != pl.fl) return;
    X.save();
    X.fillStyle = "rgba(0,0,0,.3)";
    X.beginPath();
    X.ellipse(k.x + 2, k.y + 4, 9, 7, 0, 0, 7);
    X.fill();
    X.fillStyle = DEV.kw == 1 ? "#8d6e63" : "#3949ab";
    X.beginPath();
    X.arc(k.x, k.y, 9, 0, 7);
    X.fill();
    txt(DEV.kw == 1 ? "🪰" : "🫥", k.x, k.y + 4, 11);
    txt(NAMA[DEV.kw] + " (BOT) • " + k.ping + "ms", k.x, k.y - 15, 9, "#69f0ae");
    if (k.ct > 0) {
      if (window.LUKIS) LUKIS.biasa++;
      txt(k.c, k.x, k.y - 27, 11, "#fff");
      if (window.LUKIS) LUKIS.biasa--;
    }
    X.restore();
  }
  const _u = updShadow;
  updShadow = function (dt) {
    _u.apply(this, arguments);
    upd(dt);
  };
  const _d = drawShd;
  drawShd = function () {
    _d.apply(this, arguments);
    lukis();
  };
  /* butang di Mod Developer, Halaman 3, sebelah "Apa Baru" */
  const _di = datItems;
  datItems = function () {
    const a = _di.apply(this, arguments);
    if (!DEV.on || !a.some((q) => q.l == "◀ Halaman 2: Alat Lanjutan" && q.w == 490)) return a;
    const w = a.find((q) => String(q.l).indexOf("🆕") == 0);
    if (w) w.w = 240;
    a.push({
      l: "👥 Kawan Palsu: " + ["MATI", "LALAT", "BAYANG"][DEV.kw | 0],
      fn: () => {
        DEV.kw = ((DEV.kw | 0) + 1) % 3;
        dsv();
      },
      x: 730,
      y: 418,
      w: 240,
      h: 30,
      en: 1,
      c: DEV.kw ? "#2e7d32" : "#2e3a59",
    });
    return a;
  };
})();
/* ===== pintasan Mod Developer: butang 🛠 (atau kekunci \) terus ke skrin Data semasa bermain ===== */
(() => {
  const buka = () => {
    if (!DEV.on || (st != "play" && st != "pause")) return;
    setRet = "pause";
    datRet = "set";
    datSel = 0;
    st = "dat";
  };
  const b = document.createElement("button");
  b.textContent = "🛠";
  b.title = "Mod Developer (\\)";
  b.style.cssText =
    "position:fixed;left:calc(24px + env(safe-area-inset-left,0px));bottom:calc(206px + env(safe-area-inset-bottom,0px));z-index:98;width:40px;height:40px;border-radius:50%;border:2px solid #69f0ae;background:rgba(0,0,0,.6);font-size:20px;display:none";
  b.onclick = () => {
    b.blur();
    buka();
  };
  document.body.appendChild(b);
  setInterval(() => (b.style.display = DEV.on && st == "play" ? "block" : "none"), 300);
  addEventListener("keydown", (e) => {
    if (e.key == "\\" && !e.repeat) buka();
  });
})();
/* ===== tanya kawan: kat mana ambil barang prank & kat mana pasang (butang 💬 atau kekunci /) ===== */
(() => {
  let tanda = [],
    tamat = 0,
    tl = -1;
  const arah = (x, y, f) => {
    if (f != pl.fl) return "di " + FNm()[f] + " (ikut tangga)";
    const dx = x - pl.x,
      dy = y - pl.y,
      a = [];
    if (Math.abs(dy) > 60) a.push(dy < 0 ? "atas" : "bawah");
    if (Math.abs(dx) > 60) a.push(dx < 0 ? "kiri" : "kanan");
    return a.length ? "arah " + a.join("-") : "dekat je dengan awak";
  };
  const tanya = () => {
    if (!DEV.on || !DEV.kw || st != "play") return;
    const p = pranks[LV[lv].p],
      s = lv >= 10 && LV[lv].s ? LV[lv].s[Z.n] : null;
    tanda = [];
    let m;
    const t = (ik, x, y, f) => {
      tanda.push({ ik, x, y, f });
      return arah(x, y, f);
    };
    if (esc) m = "Lari ke pagar, " + t("🚪", GATE.x + GATE.w / 2, GATE.y + GATE.h / 2, 0) + "!!";
    else if (p.set || p.done) m = "Dah pasang! Sorok & tunggu dia 🤫";
    else if (s) m = s.l + " — " + t("📍", s.at.x + s.at.w / 2, s.at.y + s.at.h / 2, pl.fl);
    else if (lv >= 10) m = "Ikut anak panah kuning tu 👆";
    else {
      const pasang = "Pasang " + t("②", p.tr.x + p.tr.w / 2, p.tr.y + p.tr.h / 2, p.fl | 0);
      m = p.got ? "Barang dah ada! " + pasang : "Ambil " + p.ic + " " + p.item + " " + t("①", p.ix, p.iy, p.sf | 0) + ". " + pasang;
      if (KL() && !pl.key) m = "Cari " + KY() + " dulu. " + m;
    }
    tamat = performance.now() + 8000;
    tl = lv;
    toast("💬 Kawan: " + m);
    msg.t = 7;
  };
  const _d = drawShd;
  drawShd = function () {
    _d.apply(this, arguments);
    if (tl != lv || performance.now() > tamat) return;
    for (const q of tanda) {
      if (q.f != pl.fl) continue;
      X.save();
      X.strokeStyle = "#69f0ae";
      X.lineWidth = 3;
      X.setLineDash([6, 6]);
      X.beginPath();
      X.moveTo(pl.x, pl.y);
      X.lineTo(q.x, q.y);
      X.stroke();
      X.setLineDash([]);
      X.beginPath();
      X.arc(q.x, q.y, 18 + 3 * Math.sin(fx * 6), 0, 7);
      X.stroke();
      txt(q.ik, q.x, q.y + 6, 18, "#fff");
      X.restore();
    }
  };
  const b = document.createElement("button");
  b.textContent = "💬";
  b.title = "Tanya kawan (/)";
  b.style.cssText =
    "position:fixed;left:6px;top:calc(35% + 48px);z-index:98;width:40px;height:40px;border-radius:50%;border:2px solid #90caf9;background:rgba(0,0,0,.6);font-size:20px;display:none";
  b.onclick = () => {
    b.blur();
    tanya();
  };
  document.body.appendChild(b);
  setInterval(() => (b.style.display = DEV.on && DEV.kw && st == "play" ? "block" : "none"), 300);
  addEventListener("keydown", (e) => {
    if (e.key == "/" && !e.repeat) tanya();
  });
})();
