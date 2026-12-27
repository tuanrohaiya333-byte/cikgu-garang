/* ===== MULTIPLAYER (Mod Developer) — perlukan `node server.js`. Host = pemain pertama di level itu;
   Cikgu & NPC dikira di peranti host, peranti lain ikut. ===== */
(() => {
  const id = Math.random().toString(36).slice(2, 8);
  let on = false, data = null, masa = 0, sibuk = false, sasar = null, tukar = false, kena = [], cdNP = 0;
  const segar = () => on && data && performance.now() - masa < 2000;
  const tetamu = () => segar() && data.host != id && data.dunia;
  const lain = () => (segar() ? data.lain.filter((p) => p.st == "play") : []);
  setInterval(() => {
    if (!on || !DEV.on || (st != "play" && st != "lose" && st != "pause") || sibuk) return;
    sibuk = true;
    const badan = { id, lv, p: { x: pl.x | 0, y: pl.y | 0, fl: pl.fl, hid: !!pl.hid, noise: pl.noise > 0, st } };
    if (!data || data.host == id) {
      badan.dunia = { T: { x: T.x, y: T.y, a: T.a, fl: T.fl, st: T.st, rt: T.rt, ri: T.ri }, NP: NP.map((n) => [n.x, n.y, n.a, n.al]), sasar, kena };
      kena = [];
    }
    fetch("/mp", { method: "POST", body: JSON.stringify(badan) })
      .then((r) => r.json())
      .then((d) => {
        data = d;
        masa = performance.now();
        if (d.kena && st == "play") {
          lose();
          toast("Cikgu dapat tangkap awak!");
        }
      })
      .catch(() => {})
      .finally(() => (sibuk = false));
  }, 100);

  const _lose = lose;
  lose = function () {
    if (tukar) {
      /* yang ditangkap ialah kawan, bukan host */
      kena.push(sasar);
      T.st = "patrol";
      T.pth = [];
      T.seenT = 0;
      T.wait = 1;
      return;
    }
    return _lose.apply(this, arguments);
  };

  const nampak = (p) => !p.hid && p.fl == T.fl && shSeen({ x: T.x, y: T.y, a: T.a, R: T.st == "kejar" ? 270 : 210, fov: 1.5, near: 40 }, p.x, p.y);
  const _updT = updT;
  updT = function (dt) {
    if (tetamu()) {
      const w = data.dunia.T, k = D(w.x - T.x, w.y - T.y) > 80 ? 1 : Math.min(1, dt * 12);
      Object.assign(T, { a: w.a, fl: w.fl, st: w.st, rt: w.rt, ri: w.ri, pth: [] });
      T.x += (w.x - T.x) * k;
      T.y += (w.y - T.y) * k;
      return;
    }
    /* pilih sasaran: kekalkan yang sedang dikejar, kalau tak, pemain terdekat yang Cikgu nampak */
    const L = lain();
    let t = T.st == "kejar" ? L.find((p) => p.id == sasar && p.fl == T.fl) : null;
    if (!t && !(T.st == "kejar" && nampak(pl))) {
      let j = nampak(pl) ? D(pl.x - T.x, pl.y - T.y) : 1e9;
      for (const p of L) if (nampak(p) && D(p.x - T.x, p.y - T.y) < j) (j = D(p.x - T.x, p.y - T.y)), (t = p);
    }
    sasar = t ? t.id : null;
    if (!t) return _updT.apply(this, arguments);
    const asal = { x: pl.x, y: pl.y, fl: pl.fl, hid: pl.hid, noise: pl.noise, iv: pl.iv };
    Object.assign(pl, { x: t.x, y: t.y, fl: t.fl, hid: t.hid ? asal.hid || true : null, noise: t.noise ? 0.3 : 0, iv: 0 });
    tukar = true;
    try {
      _updT.apply(this, arguments);
    } finally {
      tukar = false;
      Object.assign(pl, asal);
    }
  };
  const _updNP = updNP;
  updNP = function (dt) {
    if (tetamu()) {
      data.dunia.NP.forEach((w, i) => NP[i] && ([NP[i].x, NP[i].y, NP[i].a, NP[i].al] = w));
      return;
    }
    _updNP.apply(this, arguments);
    cdNP -= dt;
    if (cdNP > 0) return;
    for (const p of lain()) {
      const n = p.noise && NP.find((n) => n.f == p.fl && D(n.x - p.x, n.y - p.y) < 115);
      if (n) {
        cdNP = 9;
        toast("📢 " + n.nm + " nampak kawan awak!");
        callT(p.x, p.y, p.fl, 1);
        break;
      }
    }
  };

  const _d = drawShd;
  drawShd = function () {
    _d.apply(this, arguments);
    for (const p of lain()) {
      if (p.fl != pl.fl) continue;
      const dikejar = data.dunia && (data.host == id ? sasar : data.dunia.sasar) == p.id && data.dunia.T.st == "kejar";
      X.save();
      X.globalAlpha = p.hid ? 0.4 : 1;
      X.fillStyle = dikejar ? "#e53935" : "#43a047";
      X.beginPath();
      X.arc(p.x, p.y, 10, 0, 7);
      X.fill();
      txt((dikejar ? "😱 " : "") + "Kawan " + p.id.slice(0, 3), p.x, p.y - 16, 11, "#fff");
      X.restore();
    }
  };

  /* butang di skrin Data, sebelah "Lompat ke Level" (Mod Developer sahaja) */
  const _di = datItems;
  datItems = function () {
    const a = _di.apply(this, arguments), q = DEV.on && a.find((q) => String(q.l).indexOf("Lompat ke Level") >= 0);
    if (q)
      a.push({
        l: "🌐 Multi: " + (on ? "ON" : "OFF"),
        x: q.x + q.w + 10, y: q.y, w: 120, h: q.h, en: 1, c: on ? "#2e7d32" : "#2e3a59",
        fn: () => {
          on = !on;
          data = null;
          toast(on ? "Multiplayer ON. Masuk level yang sama dengan kawan." : "Multiplayer OFF");
        },
      });
    return a;
  };
  window.MP_info = () => ({ id, on, data, sasar });
})();
