/* ===== LEVEL KHAS: HURU-HARA DIMENSI =====
   15 misi prank; setiap 3 misi portal tukar peta (Babak 1-10); mekanik unik: 📻 radio umpan. */
(() => {
  /* hanya level yang petanya benar-benar lain antara satu sama lain */
  const PETA = [0, 10, 12, 15, 16, 17, 18, 20, 25, 41, 46, 51, 56],
    JENIS = [
      { ik: "🎒", t: "Ambil barang prank", s: 0 },
      { ik: "🪤", t: "Pasang perangkap", s: 1.5 },
      { ik: "🖍️", t: "Conteng nota lawak", s: 2.5 },
      { ik: "🎈", t: "Letak belon kentut (Cikgu mesti dekat)", s: 1, dekat: 1 },
    ],
    N = 15,
    UMPAN = 20;
  let H = null,
    asalF = [];
  const pilih = (a) => a[(Math.random() * a.length) | 0];
  const pulih = () => {
    asalF.forEach(([s, f]) => (s.f = f));
    asalF = [];
  };
  function peta() {
    pulih();
    const g = H.urut[H.p];
    lv = g;
    reset(); /* muat peta baharu (dulu panggil start(), jadi peta tak bertukar) */
    st = "play";
    /* matikan misi asal level ini supaya ia tak boleh ditamatkan */
    pranks.forEach((p) => {
      p.got = true;
      p.set = p.done = false;
    });
    Z.n = 99;
    (LV[lv].s || []).forEach((s) => {
      asalF.push([s, s.f]);
      s.f = () => (toast("Fokus misi Huru-Hara! 🌀"), false);
    });
    H.m = null;
    big = { t: 3.5, l: ["🌀 DIMENSI " + (H.p + 1) + "/5", String(LV[lv].n || LV[lv].no || "Peta Baharu")] };
    tone(200, 0.6, "sawtooth", 0.15, 900);
  }
  function misiBaru() {
    const [si, sj] = shCell(pl.x, pl.y),
      r = shDij(si, sj, new Float32Array(GW * GH), -1),
      a = [];
    for (let n = 0; n < GW * GH; n++) if (r.dist[n] > 25 && r.dist[n] < 80) a.push(n);
    const n = a.length ? pilih(a) : sj * GW + si;
    H.m = { ...pilih(JENIS), x: (n % GW) * 10 + 5, y: ((n / GW) | 0) * 10 + 5, f: pl.fl, k: 0 };
  }
  function mula() {
    H = { urut: PETA.slice().sort(() => Math.random() - 0.5).slice(0, 5), p: 0, n: 0, cd: 0, lx: 0, ly: 0, t0: performance.now() };
    peta();
  }
  function umpan() {
    if (!H || st != "play" || H.cd > 0) return;
    H.cd = UMPAN;
    H.radio = { x: pl.x, y: pl.y, f: pl.fl, t: 3 };
    toast("📻 Radio umpan berbunyi 3 saat lagi... blah cepat!");
  }
  const dalam = (m) => m.f == pl.fl && D(pl.x - m.x, pl.y - m.y) <= 36;
  function aksi() {
    const m = H && H.m;
    if (!m || m.on) return;
    if (m.dekat && D(T.x - pl.x, T.y - pl.y) > 280) return toast("Cikgu jauh lagi... tunggu dia dekat 👀");
    m.on = 1;
    tone(500, 0.1, "triangle", 0.15, 700);
  }
  function upd(dt) {
    if (!H) return;
    if (lv != H.urut[H.p]) return tamat();
    H.cd = Math.max(0, H.cd - dt);
    if (H.radio && (H.radio.t -= dt) <= 0) {
      callT(H.radio.x, H.radio.y, H.radio.f);
      rings.push({ x: H.radio.x, y: H.radio.y, r: 10 });
      tone(900, 0.5, "square", 0.15, 500);
      H.radio = null;
    }
    if (H.n >= N) {
      if (!pl.fl && pin(pl.x, pl.y, [GATE])) {
        const saat = ((performance.now() - H.t0) / 1000) | 0;
        tamat();
        st = "menu";
        menang(saat);
      }
      return;
    }
    if (!H.m) return misiBaru();
    /* misi bermula bila AKSI ditekan; keluar dari bulatan = batal */
    const m = H.m;
    if (!m.on) return;
    if (!dalam(m)) {
      m.on = m.k = 0;
      return toast("Terkeluar dari bulatan! Tekan AKSI semula 🔁");
    }
    m.k += dt;
    if (m.k < m.s) return;
    H.n++;
    tone(700, 0.2, "triangle", 0.2, 1100);
    toast("✅ Misi " + H.n + "/" + N + " siap!");
    if (H.n >= N) {
      H.m = null;
      big = { t: 5, l: ["SEMUA MISI SIAP!", "LARI KE PAGAR! 🏃💨"] };
      callT(pl.x, pl.y, pl.fl, 1);
    } else if (H.n % 3 == 0) {
      H.p++;
      peta();
    } else H.m = null;
  }
  function menang(saat) {
    const d = document.createElement("div");
    d.id = "hhwin";
    d.style.cssText = "position:fixed;inset:0;z-index:120;background:#140028e6;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;font:16px system-ui";
    d.innerHTML = '<div style="font-size:28px;font-weight:900;color:#ffd54f">🏆 HURU-HARA SELESAI!</div><div>Cikgu Salmah: AKU PENCEN LA MACAM NI!! 😭</div><div>15 misi • 5 dimensi • ' + Math.floor(saat / 60) + ":" + String(saat % 60).padStart(2, "0") + "</div>";
    [["🔁 Main lagi", mula], ["🏠 Menu", () => {}]].forEach(([t, f]) => {
      const b = document.createElement("button");
      b.textContent = t;
      b.style.cssText = "font:bold 16px system-ui;border-radius:999px;border:2px solid #ffd54f;background:#4a148c;color:#fff;padding:10px 26px";
      b.onclick = () => (d.remove(), f());
      d.appendChild(b);
    });
    document.body.appendChild(d);
    tone(660, 0.5, "triangle", 0.2, 1320);
  }
  function tamat() {
    pulih();
    H = null;
  }
  const _u = updShadow;
  updShadow = function (dt) {
    _u.apply(this, arguments);
    upd(dt);
  };
  const _d = drawShd;
  drawShd = function () {
    _d.apply(this, arguments);
    const m = H && H.m;
    if (m && m.f == pl.fl) {
      X.save();
      X.strokeStyle = "#ffd54f";
      X.lineWidth = 3;
      X.beginPath();
      X.arc(m.x, m.y, 20 + 3 * Math.sin(fx * 6), 0, 7);
      X.stroke();
      X.lineWidth = 6;
      X.strokeStyle = "#69f0ae";
      X.beginPath();
      X.arc(m.x, m.y, 26, -1.57, -1.57 + 6.28 * Math.min(1, m.s ? m.k / m.s : 0));
      X.stroke();
      X.setLineDash([4, 8]);
      X.lineWidth = 2;
      X.beginPath();
      X.moveTo(pl.x, pl.y);
      X.lineTo(m.x, m.y);
      X.stroke();
      txt(m.ik, m.x, m.y + 7, 20);
      X.restore();
    }
    if (H && H.radio && H.radio.f == pl.fl) txt("📻", H.radio.x, H.radio.y, 18);
  };
  const buat = (css, fn) => {
    const e = document.createElement("button");
    e.style.cssText = "position:fixed;z-index:97;display:none;border-radius:20px;border:2px solid #ffd54f;background:rgba(40,0,70,.85);color:#fff;font:bold 13px system-ui;padding:8px 12px;" + css;
    e.onclick = () => {
      e.blur();
      fn && fn();
    };
    document.body.appendChild(e);
    return e;
  };
  /* ulang selepas kalah: sambung dari permulaan dimensi semasa */
  const _sl = startLevel;
  startLevel = function (i) {
    if (H && i == H.urut[H.p] && st != "sel" && st != "menu") {
      H.n = H.p * 3;
      H.radio = null;
      return peta();
    }
    if (H) tamat();
    return _sl.apply(this, arguments);
  };
  /* sembunyikan senarai misi level asal (misi Huru-Hara ada di atas skrin) */
  const _mis = mis;
  mis = function () {
    if (!H) return _mis.apply(this, arguments);
  };
  /* butang AKSI / E untuk buat misi Huru-Hara */
  const _ga = getAct;
  getAct = function () {
    const m = H && H.m;
    if (m && st == "play" && !pl.hid && !(trn.t > 0) && dalam(m)) return { l: m.on ? "Sedang buat... " + m.ik : m.t + " " + m.ik, f: aksi };
    return _ga.apply(this, arguments);
  };
  window.HH_mula = mula;
  const bU = buat("left:calc(80px + env(safe-area-inset-left,0px));bottom:calc(153px + env(safe-area-inset-bottom,0px))", umpan),
    hud = buat("left:50%;transform:translateX(-50%);top:4px;pointer-events:none;max-width:70vw");
  setInterval(() => {
    if (H && (st == "menu" || st == "sel")) tamat();
    const main = H && st == "play";
    bU.style.display = hud.style.display = main ? "block" : "none";
    if (!main) return;
    bU.textContent = H.cd > 0 ? "📻 " + Math.ceil(H.cd) + "s" : "📻 Umpan";
    hud.textContent = H.n >= N ? "🏁 Lari ke pagar!" : "Misi " + (H.n + 1) + "/" + N + (H.m ? " • " + H.m.ik + " " + H.m.t : "") + (musicOn && window.PCG_mash ? " • 🎵 " + window.PCG_mash : "");
  }, 250);
  addEventListener("keydown", (e) => {
    if (H && st == "play" && e.key == "]" && !e.repeat) umpan();
  });
  bU.title = "Radio umpan (])";
  window.HH_info = () => H;
})();
