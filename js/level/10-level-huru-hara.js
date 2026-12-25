/* ===== LEVEL KHAS: HURU-HARA DIMENSI =====
   30 misi prank (3 serentak). Dimensi bertukar setiap 20 saat; pemain kekal di kedudukan sama.
   Mekanik unik: 📻 radio umpan. */
(() => {
  /* hanya level yang petanya benar-benar lain antara satu sama lain */
  const PETA = [0, 10, 12, 15, 16, 17, 18, 20, 25, 41, 46, 51, 56],
    J = (ik, t, s, x) => ({ ik, t, s, ...x }),
    JENIS = [
      J("🎒", "Ambil barang prank", 0),
      J("🪤", "Pasang perangkap", 1.5),
      J("🖍️", "Conteng nota lawak", 2),
      J("🎈", "Belon kentut (Cikgu dekat)", 1, { dekat: 1 }),
      J("🧂", "Tabur garam dalam air", 1.2),
      J("🕷️", "Letak labah-labah getah", 0.8),
      J("🧴", "Tukar syampu dengan sos", 2),
      J("🔔", "Sorok loceng", 1.5),
      J("📝", "Tampal nota lawak (Cikgu dekat)", 0.8, { dekat: 1 }),
      J("💩", "Letak najis plastik", 0.5),
      J("🎺", "Tiup trompet (Cikgu akan datang!)", 0.3, { bising: 1 }),
      J("🎁", "Sorok hadiah kejutan (Cikgu jauh)", 1, { jauh: 1 }),
    ],
    N = 30,
    MASA = 20,
    UMPAN = 20;
  let H = null,
    asalF = [];
  const pilih = (a) => a[(Math.random() * a.length) | 0];
  const masaTeks = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  const rekod = () => {
    try {
      return +localStorage.getItem("pcg_hh_rekod") || 0;
    } catch (e) {
      return 0;
    }
  };

  /* ---------- gaya ---------- */
  const gaya = document.createElement("style");
  gaya.textContent = `
.hhs{position:fixed;inset:0;z-index:120;display:flex;overflow:auto;padding:14px;box-sizing:border-box;color:#fff;font:15px system-ui,sans-serif;text-align:center;background:radial-gradient(circle at 50% 0,#7b1fa2ee,#1a0033f7 60%,#05000dfa)}
.hhk{margin:auto;width:min(460px,100%);padding:18px;box-sizing:border-box;border-radius:26px;background:linear-gradient(160deg,#ffffff1f,#ffffff08);border:2px solid #ffffff38;box-shadow:0 18px 50px #0009,inset 0 1px 0 #fff5;animation:hhin .45s cubic-bezier(.2,1.6,.4,1)}
.hhk h1{margin:2px 0;font-size:30px;line-height:1.1;color:#ffe066;text-shadow:0 3px 0 #b3007a,0 0 22px #ff4fd8}
.hhk .ik{font-size:54px;display:inline-block;animation:hhpu 1.6s ease-in-out infinite}
.hhg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}
.hhg div{background:#0006;border-radius:14px;padding:9px 4px;border:1px solid #fff2}
.hhg b{display:block;font-size:20px;color:#69f0ae}
.hhg small{opacity:.8;font-size:11px}
.hhb{display:block;width:100%;margin-top:9px;padding:13px;border:0;border-radius:999px;font:900 17px system-ui;color:#2a0045;background:linear-gradient(90deg,#ffe066,#ff8a65);box-shadow:0 5px 0 #a83260;cursor:pointer}
.hhb:active{transform:translateY(3px);box-shadow:0 2px 0 #a83260}
.hhb.b2{background:#ffffff22;color:#fff;box-shadow:0 5px 0 #0007}
.hhst{font-size:40px;letter-spacing:6px}
.hhc{position:fixed;top:-20px;width:9px;height:15px;animation:hhj linear infinite;pointer-events:none}
#hhhud{position:fixed;top:4px;left:50%;transform:translateX(-50%);z-index:97;display:none;width:min(390px,58vw);pointer-events:none;color:#fff;font:700 12px system-ui;padding:7px 11px;border-radius:16px;background:linear-gradient(135deg,#4a148ce8,#880e4fe8);border:2px solid #ffffff55;box-shadow:0 6px 18px #0008}
#hhhud .r{display:flex;justify-content:space-between;gap:8px;white-space:nowrap}
#hhhud .n{overflow:hidden;text-overflow:ellipsis;opacity:.9}
#hhhud .bar{height:6px;border-radius:9px;background:#0007;margin-top:4px;overflow:hidden}
#hhhud .bar i{display:block;height:100%;border-radius:9px}
#hhhud.awas{border-color:#ffe066;animation:hhkelip .5s infinite}
@keyframes hhin{from{transform:scale(.7);opacity:0}}
@keyframes hhpu{50%{transform:scale(1.18) rotate(8deg)}}
@keyframes hhj{to{transform:translateY(110vh) rotate(720deg)}}
@keyframes hhkelip{50%{box-shadow:0 0 22px #ffe066}}
@media (max-height:460px){.hhk{padding:10px 16px}.hhk .ik{font-size:30px}.hhk h1{font-size:22px}.hhg{margin:6px 0}.hhb{padding:8px;margin-top:6px;font-size:15px}.hhst{font-size:26px}}
@media (prefers-reduced-motion:reduce){.hhk,.hhk .ik,.hhc,#hhhud.awas{animation:none}.hhc{display:none}}`;
  document.head.appendChild(gaya);

  function skrin(html, butang, confetti) {
    tutup();
    const d = document.createElement("div");
    d.className = "hhs";
    d.id = "hhs";
    d.innerHTML = '<div class="hhk">' + html + "</div>";
    butang.forEach(([t, f], i) => {
      const b = document.createElement("button");
      b.className = "hhb" + (i ? " b2" : "");
      b.textContent = t;
      b.onclick = (e) => {
        e.stopPropagation();
        tutup();
        f();
      };
      d.firstChild.appendChild(b);
    });
    if (confetti)
      for (let i = 0; i < 40; i++) {
        const c = document.createElement("i");
        c.className = "hhc";
        c.style.cssText = `left:${Math.random() * 100}%;background:hsl(${Math.random() * 360} 90% 62%);animation-duration:${2 + Math.random() * 3}s;animation-delay:${-Math.random() * 4}s`;
        d.appendChild(c);
      }
    ["pointerdown", "touchstart", "click"].forEach((ev) => d.addEventListener(ev, (e) => e.stopPropagation()));
    document.body.appendChild(d);
  }
  function tutup() {
    const d = document.getElementById("hhs");
    if (d) d.remove();
  }
  const petak = (a) => '<div class="hhg">' + a.map(([b, s]) => `<div><b>${b}</b><small>${s}</small></div>`).join("") + "</div>";

  function menu(mulaCb) {
    const r = rekod();
    skrin(
      '<div class="ik">🌀</div><h1>HURU-HARA DIMENSI</h1><div>Dunia Cikgu Salmah dah jadi kucar-kacir!</div>' +
        petak([[N, "misi prank"], [MASA + "s", "tukar dimensi"], [r ? masaTeks(r) : "—", "rekod terbaik"]]) +
        "<div>Pergi ke bulatan kuning → tekan <b>AKSI</b>.<br>Siapkan semua misi, lepas tu lari ke pagar!</div>",
      [
        ["▶ MULA HURU-HARA", mulaCb || mula],
        ["⬅ Kembali", () => {}],
      ],
    );
  }

  /* ---------- peta & misi ---------- */
  const pulih = () => {
    asalF.forEach(([s, f]) => (s.f = f));
    asalF = [];
  };
  const capai = () => {
    const [i, j] = shCell(pl.x, pl.y),
      r = shDij(i, j, new Float32Array(GW * GH), -1),
      a = [];
    for (let n = 0; n < GW * GH; n++) if (r.dist[n] >= 0 && r.dist[n] < 1e8) a.push({ d: r.dist[n], x: (n % GW) * 10 + 5, y: ((n / GW) | 0) * 10 + 5 });
    return a;
  };
  function peta(kekal) {
    const ox = pl.x,
      oy = pl.y;
    pulih();
    /* reset() padam Bayang, jadi simpan dulu supaya ia ikut bertukar dimensi */
    const byg = kekal && shd,
      sejuk = shCd;
    lv = H.urut[H.p % H.urut.length];
    reset();
    st = "play";
    pranks.forEach((p) => {
      p.got = true;
      p.set = p.done = false;
    });
    Z.n = 99;
    (LV[lv].s || []).forEach((s) => {
      asalF.push([s, s.f]);
      s.f = () => (toast("Fokus misi Huru-Hara! 🌀"), false);
    });
    const sel = capai();
    if (kekal && sel.length) {
      /* kekal di tempat sama: ambil petak boleh jalan yang paling hampir */
      let best = sel[0];
      sel.forEach((c) => {
        if (D(c.x - ox, c.y - oy) < D(best.x - ox, best.y - oy)) best = c;
      });
      pl.x = best.x;
      pl.y = best.y;
    }
    if (D(T.x - pl.x, T.y - pl.y) < 300) {
      const jauh = capai().filter((c) => D(c.x - pl.x, c.y - pl.y) > 340);
      if (jauh.length) {
        const c = pilih(jauh);
        T.x = c.x;
        T.y = c.y;
      }
    }
    if (kekal) shCd = sejuk;
    if (byg) shd = { ...byg, x: pl.x, y: pl.y, f: pl.fl, pth: [], rp: 0, g: null, lari: false, sorok: false, sasar: null, lT: null };
    T.pth = [];
    T.st = "patrol";
    T.wait = 2.5;
    H.ms = [];
    H.dim = MASA;
    H.tik = 0;
    isi();
    big = { t: 1.8, l: ["🌀 DIMENSI " + (H.p + 1), String(LV[lv].n || LV[lv].no || "Peta Baharu")] };
    tone(200, 0.6, "sawtooth", 0.15, 900);
  }
  function isi() {
    const perlu = Math.min(3, N - H.n);
    if (H.ms.length >= perlu) return;
    const sel = capai(),
      dekat = sel.filter((c) => c.d > 18 && c.d < 80);
    const asal = dekat.length ? dekat : sel;
    for (let cuba = 0; H.ms.length < perlu && cuba < 200 && asal.length; cuba++) {
      const c = pilih(asal);
      if (cuba < 150 && H.ms.some((m) => D(m.x - c.x, m.y - c.y) < 110)) continue;
      const bebas = JENIS.filter((j) => !H.ms.some((m) => m.ik == j.ik));
      H.ms.push({ ...pilih(bebas), x: c.x, y: c.y, f: pl.fl, k: 0 });
    }
  }
  function mula() {
    tutup();
    H = { urut: PETA.slice().sort(() => Math.random() - 0.5), p: 0, n: 0, cd: 0, ms: [], t0: 0, masa: 0, dim: MASA, kalah: false };
    peta(false);
  }
  function umpan() {
    if (!H || st != "play" || H.cd > 0) return;
    H.cd = UMPAN;
    H.radio = { x: pl.x, y: pl.y, f: pl.fl, t: 3 };
    toast("📻 Radio umpan berbunyi 3 saat lagi... blah cepat!");
  }
  const dalam = (m) => m.f == pl.fl && D(pl.x - m.x, pl.y - m.y) <= 36;
  const hampir = () => H && H.ms.find(dalam);
  function aksi() {
    const m = hampir();
    if (!m || m.on) return;
    const jarak = D(T.x - pl.x, T.y - pl.y);
    if (m.dekat && T.x > -999 && jarak > 280) return toast("Cikgu jauh lagi... tunggu dia dekat 👀");
    if (m.jauh && jarak < 280) return toast("Cikgu dekat sangat! Tunggu dia pergi 🤫");
    H.ms.forEach((x) => (x.on = x.k = 0));
    m.on = 1;
    tone(500, 0.1, "triangle", 0.15, 700);
  }
  function siap(m) {
    H.n++;
    H.ms.splice(H.ms.indexOf(m), 1);
    tone(700, 0.2, "triangle", 0.2, 1100);
    rings.push({ x: m.x, y: m.y, r: 10 });
    toast("✅ " + m.ik + " Siap! " + H.n + "/" + N);
    if (m.bising) callT(m.x, m.y, m.f);
    if (H.n >= N) {
      H.ms = [];
      big = { t: 5, l: ["SEMUA MISI SIAP!", "LARI KE PAGAR! 🏃💨"] };
      callT(pl.x, pl.y, pl.fl, 1);
    } else isi();
  }
  function upd(dt) {
    if (!H) return;
    if (lv != H.urut[H.p % H.urut.length]) return tamat();
    H.masa += dt;
    H.cd = Math.max(0, H.cd - dt);
    if (H.radio && (H.radio.t -= dt) <= 0) {
      callT(H.radio.x, H.radio.y, H.radio.f);
      rings.push({ x: H.radio.x, y: H.radio.y, r: 10 });
      tone(900, 0.5, "square", 0.15, 500);
      H.radio = null;
    }
    if (H.n >= N) {
      if (!pl.fl && pin(pl.x, pl.y, [GATE])) {
        const saat = H.masa | 0,
          dim = H.p + 1;
        tamat();
        st = "menu";
        menang(saat, dim);
      }
      return;
    }
    H.dim -= dt;
    if (H.dim <= 3 && H.tik != Math.ceil(H.dim)) {
      H.tik = Math.ceil(H.dim);
      tone(1000, 0.08, "square", 0.12);
    }
    if (H.dim <= 0) {
      H.p++;
      H.radio = null;
      return peta(true);
    }
    const m = H.ms.find((x) => x.on);
    if (!m) return;
    if (!dalam(m)) {
      m.on = m.k = 0;
      return toast("Terkeluar dari bulatan! Tekan AKSI semula 🔁");
    }
    m.k += dt;
    if (m.k >= m.s) siap(m);
  }
  function menang(saat, dim) {
    const lama = rekod(),
      baru = !lama || saat < lama,
      b = saat <= 240 ? 3 : saat <= 360 ? 2 : 1;
    if (baru)
      try {
        localStorage.setItem("pcg_hh_rekod", saat);
      } catch (e) {}
    skrin(
      '<div class="ik">🏆</div><h1>HURU-HARA SELESAI!</h1><div class="hhst">' + "⭐".repeat(b) + "☆".repeat(3 - b) + "</div><div>Cikgu Salmah: <b>AKU PENCEN LA MACAM NI!!</b> 😭</div>" +
        petak([[N, "misi siap"], [masaTeks(saat), "masa"], [dim, "dimensi dilalui"]]) +
        "<div>" + (baru ? "🎉 <b>REKOD BAHARU!</b>" : "Rekod terbaik: " + masaTeks(lama)) + "</div>",
      [
        ["🔁 Main Lagi", mula],
        ["🏠 Menu", () => {}],
      ],
      true,
    );
    tone(660, 0.5, "triangle", 0.2, 1320);
  }
  function kalah() {
    skrin(
      '<div class="ik">😡</div><h1>KANTOI!</h1><div>Cikgu Salmah dah tangkap awak merentas dimensi!</div>' +
        petak([[H.n + "/" + N, "misi siap"], [masaTeks(H.masa | 0), "masa"], [H.p + 1, "dimensi"]]) +
        "<div>Misi yang dah siap dikekalkan.</div>",
      [
        ["🔁 Sambung", () => startLevel(lv)],
        [
          "🏠 Menu",
          () => {
            tamat();
            st = "menu";
          },
        ],
      ],
    );
  }
  function tamat() {
    pulih();
    H = null;
  }

  /* ---------- sambungan ke enjin game ---------- */
  const _u = updShadow;
  updShadow = function (dt) {
    _u.apply(this, arguments);
    upd(dt);
  };
  const _d = drawShd;
  drawShd = function () {
    _d.apply(this, arguments);
    if (!H) return;
    let dekat = null;
    H.ms.forEach((m) => {
      if (m.f != pl.fl) return;
      if (!dekat || D(m.x - pl.x, m.y - pl.y) < D(dekat.x - pl.x, dekat.y - pl.y)) dekat = m;
      X.save();
      X.fillStyle = "#ffd54f33";
      X.strokeStyle = "#ffd54f";
      X.lineWidth = 3;
      X.beginPath();
      X.arc(m.x, m.y, 21 + 3 * Math.sin(fx * 6), 0, 7);
      X.fill();
      X.stroke();
      if (m.on) {
        X.lineWidth = 6;
        X.strokeStyle = "#69f0ae";
        X.beginPath();
        X.arc(m.x, m.y, 27, -1.57, -1.57 + 6.28 * Math.min(1, m.s ? m.k / m.s : 0));
        X.stroke();
      }
      txt(m.ik, m.x, m.y + 7, 20);
      X.restore();
    });
    if (dekat) {
      X.save();
      X.strokeStyle = "#ffd54f";
      X.setLineDash([4, 8]);
      X.lineWidth = 2;
      X.beginPath();
      X.moveTo(pl.x, pl.y);
      X.lineTo(dekat.x, dekat.y);
      X.stroke();
      X.restore();
    }
    if (H.radio && H.radio.f == pl.fl) txt("📻", H.radio.x, H.radio.y, 18);
  };
  /* ulang selepas kalah: misi yang siap dikekalkan */
  const _sl = startLevel;
  startLevel = function (i) {
    if (H && i == H.urut[H.p % H.urut.length] && st != "sel" && st != "menu") {
      H.radio = null;
      H.kalah = false;
      tutup();
      return peta(false);
    }
    if (H) tamat();
    return _sl.apply(this, arguments);
  };
  const _mis = mis;
  mis = function () {
    if (!H) return _mis.apply(this, arguments);
  };
  /* sasaran (anak panah & Bayang) = misi paling dekat, atau pagar bila semua siap */
  const _tg = tgt;
  tgt = function () {
    if (!H) return _tg.apply(this, arguments);
    if (H.n >= N && !pl.fl) return { x: GATE.x + GATE.w / 2, y: GATE.y + GATE.h / 2, l: "🏁 Pagar" };
    let m = null;
    H.ms.forEach((q) => {
      if (q.f == pl.fl && (!m || D(q.x - pl.x, q.y - pl.y) < D(m.x - pl.x, m.y - pl.y))) m = q;
    });
    return m ? { x: m.x, y: m.y, l: m.ik + " " + m.t } : _tg.apply(this, arguments);
  };
  const _ga = getAct;
  getAct = function () {
    const m = H && st == "play" && !pl.hid && !(trn.t > 0) && hampir();
    if (m) return { l: m.on ? "Sedang buat... " + m.ik : m.t + " " + m.ik, f: aksi };
    return _ga.apply(this, arguments);
  };
  window.HH_mula = mula;
  window.HH_menu = menu;

  const bU = document.createElement("button");
  bU.style.cssText = "position:fixed;z-index:97;display:none;border-radius:999px;border:2px solid #ffe066;background:linear-gradient(135deg,#6a1b9a,#ad1457);color:#fff;font:900 13px system-ui;padding:9px 14px;box-shadow:0 4px 0 #0008;left:calc(80px + env(safe-area-inset-left,0px));bottom:calc(153px + env(safe-area-inset-bottom,0px))";
  bU.title = "Radio umpan (])";
  bU.onclick = () => {
    bU.blur();
    umpan();
  };
  const hud = document.createElement("div");
  hud.id = "hhhud";
  hud.innerHTML = '<div class="r"><span></span><span></span></div><div class="bar"><i style="background:#69f0ae"></i></div><div class="bar"><i style="background:#ffe066"></i></div><div class="r n"></div>';
  document.body.append(bU, hud);
  setInterval(() => {
    if (H && (st == "menu" || st == "sel")) {
      tamat();
      tutup();
    }
    if (H && st == "lose" && !H.kalah) {
      H.kalah = true;
      /* game abaikan sentuhan 1.5 saat selepas kalah, jadi tunjuk skrin selepas itu */
      const h = H;
      setTimeout(() => H === h && H.kalah && st == "lose" && kalah(), 1600);
    } else if (H && st == "play" && H.kalah) {
      H.kalah = false;
      tutup();
    }
    const main = H && st == "play";
    bU.style.display = hud.style.display = main ? "block" : "none";
    if (!main) return;
    bU.textContent = H.cd > 0 ? "📻 " + Math.ceil(H.cd) + "s" : "📻 Umpan";
    const c = hud.children,
      habis = H.n >= N;
    c[0].firstChild.textContent = "🎯 Misi " + H.n + "/" + N;
    c[0].lastChild.textContent = habis ? "🏁 Pagar!" : "🌀 " + Math.ceil(H.dim) + "s";
    c[1].firstChild.style.width = (H.n / N) * 100 + "%";
    c[2].firstChild.style.width = (habis ? 0 : (H.dim / MASA) * 100) + "%";
    c[3].textContent = habis ? "Lari ke pagar sekarang! 🏃" : musicOn && window.PCG_mash ? "🎵 " + window.PCG_mash : "Pergi ke bulatan kuning & tekan AKSI";
    hud.classList.toggle("awas", !habis && H.dim <= 3);
  }, 100);
  addEventListener("keydown", (e) => {
    if (H && st == "play" && e.key == "]" && !e.repeat) umpan();
  });
  window.HH_info = () => H;
})();
