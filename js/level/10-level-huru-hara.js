/* ===== LEVEL KHAS: HURU-HARA DIMENSI =====
   15 misi prank; setiap 3 misi portal tukar peta (Babak 1-10); mekanik unik: 📻 radio umpan. */
(() => {
  const BABAK = [[0, 4], [5, 9], [10, 14], [15, 19], [20, 24], [25, 29], [30, 34], [41, 45], [46, 50], [51, 55], [56, 60]],
    JENIS = [
      { ik: "🎒", t: "Ambil barang prank", s: 0 },
      { ik: "🪤", t: "Diam di sini & pasang perangkap", s: 1.5 },
      { ik: "🖍️", t: "Diam di sini & conteng nota lawak", s: 2.5 },
      { ik: "🎈", t: "Letak belon kentut (tunggu Cikgu dekat!)", s: 1, dekat: 1 },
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
    start();
    st = "play";
    setF(pl.fl);
    /* matikan misi asal level ini supaya ia tak boleh ditamatkan */
    const q = pranks[LV[lv].p];
    if (q) {
      q.got = true;
      q.set = q.done = false;
    }
    (LV[lv].s || []).forEach((s) => {
      asalF.push([s, s.f]);
      s.f = () => (toast("Fokus misi Huru-Hara! 🌀"), false);
    });
    H.m = null;
    big = { t: 3.5, l: ["🌀 DIMENSI " + (H.p + 1) + "/5", String(LV[lv].no || "Babak " + (lv < 5 ? 1 : 2))] };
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
    H = { urut: BABAK.map(([a, b]) => a + ((Math.random() * (b - a + 1)) | 0)).sort(() => Math.random() - 0.5).slice(0, 5), p: 0, n: 0, cd: 0, lx: 0, ly: 0 };
    peta();
  }
  function umpan() {
    if (!H || st != "play" || H.cd > 0) return;
    H.cd = UMPAN;
    H.radio = { x: pl.x, y: pl.y, f: pl.fl, t: 3 };
    toast("📻 Radio umpan berbunyi 3 saat lagi... blah cepat!");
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
    const diam = D(pl.x - H.lx, pl.y - H.ly) < 0.5;
    H.lx = pl.x;
    H.ly = pl.y;
    if (H.n >= N) {
      if (!pl.fl && pin(pl.x, pl.y, [GATE])) {
        big = { t: 6, l: ["🏆 HURU-HARA SELESAI!", "Cikgu Salmah: AKU PENCEN LA MACAM NI!! 😭"] };
        tamat();
        st = "menu";
      }
      return;
    }
    if (!H.m) return misiBaru();
    const m = H.m;
    if (m.f != pl.fl || D(pl.x - m.x, pl.y - m.y) > 26 || (m.s && !diam) || (m.dekat && D(T.x - pl.x, T.y - pl.y) > 280)) {
      m.k = Math.max(0, m.k - dt);
      return;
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
  const bM = buat("left:6px;bottom:6px", mula),
    bU = buat("left:6px;top:calc(35% + 96px)", umpan),
    hud = buat("left:50%;transform:translateX(-50%);top:4px;pointer-events:none;max-width:70vw");
  bM.textContent = "🌀 Level Khas: Huru-Hara";
  setInterval(() => {
    if (H && (st == "menu" || st == "sel")) tamat();
    const main = H && st == "play";
    bM.style.display = st == "menu" && !window.WNOPEN ? "block" : "none";
    bU.style.display = hud.style.display = main ? "block" : "none";
    if (!main) return;
    bU.textContent = H.cd > 0 ? "📻 " + Math.ceil(H.cd) : "📻 ]";
    hud.textContent = H.n >= N ? "🏁 Lari ke pagar!" : "Misi " + (H.n + 1) + "/" + N + (H.m ? " • " + H.m.ik + " " + H.m.t : "") + (musicOn && window.PCG_mash ? " • 🎵 " + window.PCG_mash : "");
  }, 250);
  addEventListener("keydown", (e) => {
    if (H && st == "play" && e.key == "]" && !e.repeat) umpan();
  });
  bU.title = "Radio umpan (])";
  window.HH_info = () => H;
})();
