/* ===== IMPORT LEVEL (Mod Developer) — muat level daripada fail .json berasingan =====
   Format sama macam "Eksport JSON" editor level, ditambah medan pilihan "extra":
   { ic, obj, barang:{l,ic}, sasaran:{l,ic}, kumpul:[{l,ic,sel:[lajur,baris],msg}] } */
(() => {
  let IMP = null,
    box = null;
  const sah = (a) => Array.isArray(a) && a[0] > 0 && a[0] < EC - 1 && a[1] > 0 && a[1] < ER - 1;
  /* level lain dibina (editor / Level Tambahan) → buang status import */
  const eb = edBuild;
  edBuild = function () {
    IMP = null;
    return eb.apply(this, arguments);
  };
  /* nyanyian Cikgu Salmah: ikut volume & senyap game */
  function nyanyiSumbang() {
    if (!AC || muted) return;
    // nada asal merdu, hujung-hujung sumbang lari key
    [261.6, 261.6, 392.0, 392.0, 440.0, 466.2, 370.0, 293.7, 510.0, 220.0].forEach((f, i) => {
      const t = AC.currentTime + 0.05 + i * 0.28,
        pecah = i > 4,
        o = AC.createOscillator(),
        g = AC.createGain(),
        lfo = AC.createOscillator(),
        dalam = AC.createGain();
      o.type = pecah ? "sawtooth" : "triangle";
      o.frequency.setValueAtTime(f, t);
      o.frequency.linearRampToValueAtTime(f * (pecah ? 1.18 : 1.02), t + 0.22);
      // suara terketar-ketar
      lfo.frequency.value = pecah ? 11 : 6;
      dalam.gain.value = f * (pecah ? 0.035 : 0.008);
      lfo.connect(dalam);
      dalam.connect(o.frequency);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(pecah ? 0.11 : 0.18, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.27);
      o.connect(g);
      g.connect(MG);
      o.start(t);
      lfo.start(t);
      o.stop(t + 0.28);
      lfo.stop(t + 0.28);
    });
  }
  /* format "clue / item / target" → format editor level */
  function tukar(o) {
    const en = LANG == "en",
      k = (x, n) => (en && x[n + "_en"]) || x[n],
      g = Array.from({ length: ER }, (_, j) =>
        Array.from({ length: EC }, (_, i) =>
          i == 0 || j == 0 || i == EC - 1 || j == ER - 1 || i == 19 || i == 37 || j == 17 ? 1 : 0,
        ),
      );
    [7, 8, 9, 24, 25, 26].forEach((j) => (g[j][19] = g[j][37] = 2));
    [8, 9, 10, 27, 28, 29, 47, 48, 49].forEach((i) => (g[17][i] = 2));
    o.hide.forEach(([i, j]) => (g[j][i] = 3));
    const it = o.item[0],
      tg = o.target;
    return {
      t: k(o, "name"),
      s: k(o, "act"),
      r: k(o, "scream"),
      g: g.map((r) => r.join("")),
      st: o.p,
      ex: o.p,
      wp: [o.t, ...o.patrol],
      ct: [],
      it: [it.x, it.y],
      tg: [tg.x, tg.y],
      extra: {
        ic: it.i,
        lagu: o.lagu,
        obj: en
          ? "Find all clues → take the tape → play it → hide (Q) → go back to where you started."
          : "Cari semua petunjuk → ambil kaset → tayangkan → sorok (Q) → balik ke tempat mula.",
        barang: { l: k(it, "n"), ic: it.i },
        sasaran: { l: k(tg, "n"), ic: tg.i },
        kumpul: o.clue.map((c) => ({ l: k(c, "n"), ic: c.i, sel: [c.x, c.y], msg: k(c, "m") })),
      },
    };
  }
  function muat(teks) {
    const O = JSON.parse(teks),
      Q = edDec(O.clue ? JSON.stringify(tukar(O)) : teks),
      X2 = Q.extra || {},
      K2 = X2.kumpul || [];
    if (![Q.st, Q.it, Q.tg, Q.ex].every(sah) || !K2.every((k) => sah(k.sel))) throw 0;
    const simpan = ED;
    ED = Q;
    edBuild();
    ED = simpan || edNew();
    const L = LV[35],
      [ambil, pasang] = L.s;
    L.no = "Level Import";
    if (X2.ic) L.ic = X2.ic;
    if (X2.obj) L.obj = X2.obj;
    if (X2.barang) {
      const { l, ic } = X2.barang;
      Object.assign(ambil, { l: "Ambil " + l, ic, f: () => zp(l, ic) });
      zf(11, "Barang Prank").n = l;
    }
    if (X2.sasaran) {
      pasang.l = X2.sasaran.l;
      pasang.ic = X2.sasaran.ic;
      pasang.f = () => {
        zr();
        place(35);
        toast("Dah siap! Sorok (Q) & tunggu Cikgu!");
        if (X2.lagu) nyanyiSumbang();
      };
      zf(11, "Sasaran Prank").n = X2.sasaran.l;
    }
    L.s = K2.map((k) => ({
      l: "Ambil " + k.l,
      at: { x: 20 + k.sel[0] * CS, y: 40 + k.sel[1] * CS, w: CS, h: CS },
      ic: k.ic,
      r: 34,
      f: () => {
        tone(700, 0.15, "triangle", 0.2, 1100);
        toast(k.msg || "Dapat: " + k.l + " " + k.ic);
      },
    })).concat(L.s);
    IMP = { kumpul: K2 };
    startLevel(35);
  }
  const dc = drawCU;
  drawCU = function () {
    dc.apply(this, arguments);
    if (!IMP) return;
    IMP.kumpul.forEach((k, n) => {
      if (n < Z.n) return;
      X.font = "20px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#000";
      X.fillText(k.ic, 20 + k.sel[0] * CS + 8, 40 + k.sel[1] * CS + 15);
    });
  };
  /* menang → balik menu, bukan ke editor */
  const ea = endAct;
  endAct = function () {
    if (IMP && lv == 35 && st == "win") {
      st = "menu";
      return;
    }
    return ea.apply(this, arguments);
  };
  const tutup = () => {
    if (box) box.remove();
    box = null;
  };
  window.XLV_buka = () => {
    tutup();
    const d = (box = document.createElement("div"));
    d.style.cssText =
      "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(420px,90vw);box-sizing:border-box;background:#1b2140;border:3px solid #ffd54f;border-radius:14px;padding:14px;z-index:99;color:#fff;font:15px sans-serif;box-shadow:0 8px 40px #000a;text-align:center";
    const b = 'style="display:block;width:100%;margin:8px 0 0;padding:10px;border-radius:8px;border:0;font:bold 14px sans-serif"';
    d.innerHTML =
      "<b>📥 Import Level</b><button id=xl1 " + b + ">📼 Main: Episod Yang Hilang</button><button id=xl4 " + b +
      ">🧴 Main: Iklan Syampu 1996</button><button id=xl2 " + b +
      ">📂 Pilih fail .json</button><button id=xl3 " + b + ">✖ Tutup</button><input id=xlf type=file accept=.json,application/json hidden><p id=xlm></p>";
    document.body.appendChild(d);
    ["keydown", "pointerdown"].forEach((n) => d.addEventListener(n, (e) => e.stopPropagation()));
    const g = (i) => d.querySelector("#" + i),
      cuba = async (baca) => {
        try {
          muat(await baca());
          tutup();
        } catch (e) {
          g("xlm").textContent = "❌ Gagal: fail tiada atau format tidak sah";
        }
      };
    const ambil = (nama) => () =>
      cuba(async () => {
        const r = await fetch("levels/" + nama + ".json");
        if (!r.ok) throw 0;
        return r.text();
      });
    g("xl1").onclick = ambil("episod-hilang");
    g("xl4").onclick = ambil("iklan-syampu");
    g("xl2").onclick = () => g("xlf").click();
    g("xlf").onchange = (e) => {
      const f = e.target.files[0];
      if (f) cuba(() => f.text());
    };
    g("xl3").onclick = tutup;
  };
  setInterval(() => {
    if (box && st != "dat") tutup();
  }, 300);
})();
