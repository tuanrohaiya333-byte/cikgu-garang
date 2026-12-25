/* ===== LEVEL TAMBAHAN + UI JEDA ===== */
(() => {
  const W_ = 60,
    H_ = 35;
  // h/v: tembok mendatar/menegak; gap = senarai mula bukaan (lebar 5 petak)
  const h = (g, j, a, b, gp = []) => {
    for (let i = a; i <= b; i++) if (!gp.some((s) => i >= s && i < s + 5)) g[j][i] = 1;
  };
  const v = (g, i, a, b, gp = []) => {
    for (let j = a; j <= b; j++) if (!gp.some((s) => j >= s && j < s + 5)) g[j][i] = 1;
  };
  const box = (g, x, y, w, ht) => {
    for (let j = y; j < y + ht; j++) for (let i = x; i < x + w; i++) g[j][i] = 1;
  };
  // nama, warna lantai, barang, sasaran, pembina map, mula, ambil, pasang, keluar
  const L = [
    [
      "Perpustakaan Senyap",
      "#efebe9",
      "📚",
      (g) => {
        for (let i = 10; i <= 50; i += 10) v(g, i, 1, 33, i % 20 ? [3] : [26]);
      },
      [4, 30],
      [14, 4],
      [55, 4],
      [55, 30],
    ],
    [
      "Kantin Huru-hara",
      "#fff3e0",
      "🍜",
      (g) => {
        for (let y of [7, 16, 25]) for (let x of [8, 22, 36, 48]) box(g, x, y, 6, 3);
      },
      [3, 3],
      [55, 3],
      [30, 21],
      [3, 31],
    ],
    [
      "Makmal Sains",
      "#e0f7fa",
      "🧪",
      (g) => {
        h(g, 11, 1, 58, [6, 44]);
        h(g, 23, 1, 58, [24]);
        v(g, 30, 1, 11, [4]);
        v(g, 30, 23, 33, [26]);
      },
      [4, 4],
      [52, 4],
      [52, 29],
      [4, 29],
    ],
    [
      "Pasar Malam",
      "#fce4ec",
      "🍢",
      (g) => {
        for (let y = 6; y <= 28; y += 7) h(g, y, 1, 58, y % 2 ? [4, 30] : [18, 50]);
      },
      [3, 3],
      [55, 10],
      [3, 24],
      [55, 31],
    ],
    [
      "Rumah Hantu",
      "#d1c4e9",
      "👻",
      (g) => {
        h(g, 8, 8, 51, [28]);
        h(g, 26, 8, 51, [28]);
        v(g, 8, 8, 26, [15]);
        v(g, 51, 8, 26, [15]);
        h(g, 17, 18, 41, [27]);
      },
      [3, 3],
      [30, 12],
      [30, 22],
      [55, 31],
    ],
    [
      "Taman Labirin",
      "#c8e6c9",
      "🌵",
      (g) => {
        v(g, 12, 1, 27);
        v(g, 24, 7, 33);
        v(g, 36, 1, 27);
        v(g, 48, 7, 33);
      },
      [4, 4],
      [30, 4],
      [30, 30],
      [55, 30],
    ],
    [
      "Stesen Bas",
      "#eceff1",
      "🚌",
      (g) => {
        for (let x of [6, 20, 34, 48]) {
          box(g, x, 8, 4, 8);
          box(g, x, 21, 4, 8);
        }
      },
      [3, 18],
      [55, 3],
      [14, 31],
      [55, 18],
    ],
    [
      "Hotel Lima Bilik",
      "#ffe0b2",
      "🛎️",
      (g) => {
        h(g, 13, 1, 58, [4, 16, 28, 40, 51]);
        h(g, 21, 1, 58, [4, 16, 28, 40, 51]);
        for (let x of [12, 24, 36, 48]) {
          v(g, x, 1, 13);
          v(g, x, 21, 33);
        }
      },
      [3, 17],
      [54, 4],
      [6, 29],
      [55, 17],
    ],
    [
      "Gudang Kotak",
      "#d7ccc8",
      "📦",
      (g) => {
        for (let y = 5; y < 28; y += 8) for (let x = 6 + (y % 3) * 4; x < 52; x += 13) box(g, x, y, 5, 4);
      },
      [2, 2],
      [56, 31],
      [56, 2],
      [2, 31],
    ],
    [
      "Kolam Renang",
      "#b3e5fc",
      "🦆",
      (g) => {
        box(g, 18, 11, 24, 13);
        v(g, 9, 6, 28, [15]);
        v(g, 50, 6, 28, [15]);
      },
      [3, 3],
      [30, 5],
      [30, 29],
      [55, 3],
    ],
    [
      "Istana Silang",
      "#fff9c4",
      "👑",
      (g) => {
        v(g, 30, 1, 33, [6, 24]);
        h(g, 17, 1, 58, [12, 43]);
      },
      [5, 5],
      [52, 5],
      [52, 29],
      [5, 29],
    ],
    [
      "Kubu Pusaran",
      "#ffcdd2",
      "🌀",
      (g) => {
        h(g, 6, 6, 53);
        v(g, 53, 6, 28);
        h(g, 28, 6, 53);
        v(g, 6, 12, 28);
        h(g, 12, 6, 46);
        v(g, 46, 12, 22);
        h(g, 22, 13, 46);
      },
      [3, 3],
      [30, 17],
      [56, 31],
      [3, 31],
    ],
  ];
  const lama = ["Trofi Berpercikan", "Suara Ayam Rostrum", "Lampu Sorot Silau"];
  let on = false,
    idx = 0,
    done = [];
  try {
    done = JSON.parse(localStorage.getItem("pcgXT")) || [];
  } catch (e) {}
  function peta(n) {
    const [nm, c, ic, buat, a, b, t, k] = L[n],
      g = edNew().g;
    buat(g);
    const R_ = window.XT_rich ? XT_rich(n, g, [a, b, t, k]) : null;
    if (!R_) {
      const sorok = [
        [2, 8],
        [57, 24],
        [28, 2],
        [32, 32],
      ]
        .filter(([i, j]) => !g[j][i])
        .slice(0, 3);
      sorok.forEach(([i, j]) => (g[j][i] = 3));
    }
    return {
      ...edNew(),
      t: nm,
      g,
      st: a,
      it: b,
      tg: t,
      ex: k,
      wp: R_ ? R_.wp : [t, b, k],
      ct: R_ ? R_.ct : [],
      npc: R_ ? R_.npc : [],
      s: "Cikgu Salmah melawat " + nm + ". Masa untuk prank! " + ic + (R_ ? " " + R_.info : ""),
      r: "SIAPA PRANK SAYA DI " + nm.toUpperCase() + "?! " + ic,
    };
  }
  window.XT_L = L;
  window.XT_peta = peta;
  window.XT_isA = (n) => (L[n][8] !== undefined ? !!L[n][8] : n > 11);
  window.XT_num = (n) => {
    let c = 0;
    for (let i = 0; i <= n; i++) if (XT_isA(i) === XT_isA(n)) c++;
    return c;
  };
  function main(n) {
    window.XT_n = n;
    if (difAsal === null) difAsal = dif;
    dif = XT_isA(n) ? 2 : difAsal;
    const simpan = ED,
      pm = peta(n);
    ED = pm;
    edBuild();
    LV[35].np = () =>
      (pm.npc || []).map((q) => (q.k == "g" ? GZ(q.r[0][0], q.r[0][1], q.r, q.c, q.nm) : MZ(q.x, q.y, q.e, q.r)));
    ED = simpan;
    const r = FLN[11].rooms[0];
    r[4] = L[n][1];
    r[5] = L[n][0];
    LV[35].no = "Level Tambahan " + (XT_isA(n) ? "Advance " + XT_num(n) : XT_num(n));
    LV[35].ic = L[n][2];
    LV[35].fn = "";
    XT_hias(n);
    on = true;
    idx = n;
    startLevel(35);
  }
  const css = document.createElement("style");
  css.textContent =
    "body.xjeda #tc>*:not([data-k=P]):not([data-k=FS]),body.xmenu #tc>*:not([data-k=FS]){visibility:hidden}" +
    `
#xt{display:none;position:fixed;inset:0;z-index:99;overflow-y:auto;overflow-x:hidden;touch-action:pan-y;-webkit-overflow-scrolling:touch;color:#fff;font:600 14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;padding:max(14px,env(safe-area-inset-top)) 16px max(24px,env(safe-area-inset-bottom));
background:radial-gradient(900px 500px at 85% -10%,rgba(255,167,38,.16),transparent 60%),radial-gradient(800px 500px at 0% 110%,rgba(124,77,255,.20),transparent 60%),linear-gradient(180deg,#141a3a 0%,#0d1126 100%)}
#xt *{box-sizing:border-box}
#xt .xw{max-width:1180px;margin:0 auto}
#xt button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
#xt .xtop{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:14px}
#xt .xb{display:inline-flex;align-items:center;gap:6px;height:42px;padding:0 16px;border-radius:999px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);font-weight:800;transition:background .15s,transform .15s}
#xt .xb:hover{background:rgba(255,255,255,.16)}#xt .xb:active{transform:scale(.96)}
#xt .xh{flex:1;min-width:200px}
#xt .xh h1{margin:0;font-size:26px;line-height:1.15;font-weight:900;letter-spacing:.2px;color:#ffd54f;text-shadow:0 2px 14px rgba(255,160,0,.35)}
#xt .xh p{margin:3px 0 0;font-size:13px;font-weight:600;color:#b8c0e6}
#xt .xg{min-width:150px;text-align:right;font-size:12px;color:#b8c0e6}
#xt .xg b{font-size:20px;color:#fff;font-weight:900}
#xt .xg i{display:block;height:6px;margin-top:6px;border-radius:9px;background:rgba(255,255,255,.14);overflow:hidden}
#xt .xg i::after{content:'';display:block;height:100%;width:var(--p,0%);border-radius:9px;background:linear-gradient(90deg,#ffca28,#ff7043)}
#xt .xtabs{display:flex;gap:6px;padding:5px;margin:0 0 18px;border-radius:16px;background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.1);width:max-content;max-width:100%}
#xt .xtabs button{min-height:44px;padding:0 20px;border:0;border-radius:12px;background:transparent;font-weight:800;color:#c5cbee;display:inline-flex;align-items:center;gap:8px;transition:background .15s,color .15s}
#xt .xtabs button em{font-style:normal;font-size:11px;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,.14)}
#xt .xtabs button.on{background:linear-gradient(135deg,#ff9800,#ef6c00);color:#fff;box-shadow:0 4px 16px rgba(239,108,0,.4)}
#xt .xtabs button.on.xa{background:linear-gradient(135deg,#e53935,#8e0000);box-shadow:0 4px 16px rgba(198,40,40,.45)}
#xt .xtabs button.on em{background:rgba(0,0,0,.25)}
#xt h2{display:flex;align-items:center;gap:10px;margin:26px 0 12px;font-size:13px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:#9fa8da}
#xt h2::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.2),transparent)}
#xt h2:first-of-type{margin-top:4px}
#xt .xgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}
#xt .xc{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:5px;min-height:176px;padding:14px 14px 12px;text-align:left;border-radius:18px;border:1px solid hsla(var(--h),70%,70%,.28);overflow:hidden;
background:radial-gradient(130% 90% at 100% 0%,hsla(var(--h),75%,52%,.30),transparent 62%),linear-gradient(160deg,#1f2652,#151a3b);box-shadow:0 6px 18px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.08);transition:transform .16s,box-shadow .16s,border-color .16s}
#xt .xc::before{content:'';position:absolute;left:0;right:0;top:0;height:3px;background:linear-gradient(90deg,hsl(var(--h),80%,60%),hsl(calc(var(--h) + 40),80%,62%))}
#xt .xc:hover{transform:translateY(-3px);border-color:hsla(var(--h),80%,75%,.7);box-shadow:0 12px 26px rgba(0,0,0,.4),0 0 0 1px hsla(var(--h),80%,70%,.25)}
#xt .xc:active{transform:scale(.97)}
#xt .xc:focus-visible,#xt .xb:focus-visible,#xt .xtabs button:focus-visible{outline:3px solid #ffd54f;outline-offset:2px}
#xt .xc.xa{--h:352;background:radial-gradient(130% 90% at 100% 0%,rgba(229,57,53,.28),transparent 62%),linear-gradient(160deg,#2a1730,#150d22);border-color:rgba(255,120,120,.3)}
#xt .xc .xn{position:absolute;top:12px;right:12px;min-width:26px;height:26px;padding:0 8px;border-radius:99px;display:grid;place-items:center;font-size:12px;font-weight:900;background:rgba(0,0,0,.4);color:#ffe082}
#xt .xc .xe{display:grid;place-items:center;width:52px;height:52px;border-radius:16px;font-size:30px;background:hsla(var(--h),70%,60%,.2);border:1px solid hsla(var(--h),80%,75%,.3);margin-bottom:4px}
#xt .xc .xt1{font-size:16px;font-weight:900;line-height:1.2;color:#fff}
#xt .xc .xs{font-size:12px;font-weight:600;line-height:1.3;color:#cfd6ff;opacity:.9;flex:1}
#xt .xc .xp{display:flex;flex-wrap:wrap;gap:5px;margin-top:4px}
#xt .xc .xp span{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:99px;font-size:11px;font-weight:800;background:rgba(0,0,0,.34);color:#e8eaff;white-space:nowrap}
#xt .xc .xk{position:absolute;top:12px;right:46px;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:14px;font-weight:900;background:#43a047;color:#fff;box-shadow:0 0 0 2px rgba(255,255,255,.25)}
#xt .xc.xd{border-color:rgba(102,187,106,.6)}
#xt .xc.xl{min-height:96px;flex-direction:row;align-items:center;gap:12px;padding:12px 14px}
#xt .xc.xl .xe{margin:0;flex:none}
#xt .xc.xl .xm{display:flex;flex-direction:column;gap:2px;min-width:0;padding-right:28px}
#xt .xc.xl .xs{flex:none}
#xt .xc.xz{filter:grayscale(.85) brightness(.7);cursor:not-allowed}
#xt .xc.xz:hover{transform:none;box-shadow:none}
#xt .xc.xz .xk{background:#546e7a}
#xt .xfoot{margin:26px 0 4px;text-align:center;font-size:12px;color:#7986cb}
@media(max-width:520px){#xt{padding-left:10px;padding-right:10px}#xt .xgrid{grid-template-columns:repeat(2,1fr);gap:9px}#xt .xc{min-height:168px;padding:12px 11px 10px}#xt .xc .xt1{font-size:14px}#xt .xh h1{font-size:21px}#xt .xg{text-align:left;width:100%}#xt .xtabs{width:100%}#xt .xtabs button{flex:1;justify-content:center;padding:0 8px}}
@media(prefers-reduced-motion:reduce){#xt .xc,#xt .xb{transition:none}#xt .xc:hover{transform:none}}
` +
    "";
  document.head.append(css);
  const el = document.createElement("section");
  el.id = "xt";
  document.body.append(el);
  let adv = false,
    difAsal = null;
  function senarai() {
    const tt = (m, e) => (LANG === "en" ? e : m),
      idxs = [...L.keys()],
      tam = idxs.filter((i) => !XT_isA(i)),
      adx = idxs.filter((i) => XT_isA(i)),
      lst = adv ? adx : tam,
      nd = lst.filter((i) => done[i]).length,
      pc = lst.length ? Math.round((nd * 100) / lst.length) : 0;
    const chip = (ic, n, m, e) => `<span title="${tt(m, e)}">${ic} ${n} ${tt(m, e)}</span>`;
    const card = (i) => {
      const l = L[i],
        A = XT_isA(i),
        q = XT_cfg(i),
        hue = A ? 352 : (XT_num(i) * 31 + 10) % 360,
        m = String(XT_T[i][0]).match(/(\d+)\D+(\d+)/),
        chips =
          (q.g ? chip("🛡️", q.g, "Pengawal", "Guards") : "") +
          (q.c ? chip("🐱", q.c, "Kucing", "Cats") : "") +
          (q.s ? chip("🎓", q.s, "Murid", "Students") : "") +
          (q.j ? chip("⏳", q.j, "Bonus masa", "Time bonus") : ""),
        sub = A && m ? `🔑 ${m[1]} ${tt("kunci", "keys")} • ⏱ ${m[2]}${tt("s", "s")}` : tr(XT_T[i][0]);
      return `<button class="xc${A ? " xa" : ""}${done[i] ? " xd" : ""}" data-x="${i}" style="--h:${hue}" aria-label="${tr(l[0])}"><span class="xn">${XT_num(i)}</span>${done[i] ? '<span class="xk">✓</span>' : ""}<span class="xe">${A ? "💀" : l[2]}</span><span class="xt1">${tr(l[0])}</span><span class="xs">${sub}</span><span class="xp">${chips}</span></button>`;
    };
    const wide = (j, ic, nm, sub, lock, dn, hue) =>
      `<button class="xc xl${adv ? " xa" : ""}${dn ? " xd" : ""}${lock ? " xz" : ""}" data-l="${j}" style="--h:${hue}"><span class="xe">${lock ? "🔒" : ic}</span><span class="xm"><span class="xt1">${nm}</span><span class="xs">${sub}</span></span>${dn ? '<span class="xk">✓</span>' : ""}</button>`;
    const extra = adv
      ? [65, 66, 67, 68, 69]
          .map((j, k) =>
            wide(
              j,
              "🔥",
              tr("B12: ") + tr(LV[j].n),
              tt("Babak 12 • Dewan Besar", "Chapter 12 • Main Hall"),
              !OK(j),
              cdn[j],
              352,
            ),
          )
          .join("")
      : lama
          .map((n, k) =>
            wide(
              62 + k,
              "🎓",
              tr(n),
              tt("Babak 11 • Epilog", "Chapter 11 • Epilogue"),
              !OK(62 + k),
              cdn[62 + k],
              45 + k * 20,
            ),
          )
          .join("");
    el.innerHTML = `<div class="xw"><div class="xtop"><button class="xb" data-x="-1">⬅ ${tt("Kembali", "Back")}</button><div class="xh"><h1>${adv ? "💀 " + tt("Level Advance", "Advance Levels") : "➕ " + tt("Level Tambahan", "Extra Levels")}</h1><p>${adv ? tt("Cikgu lebih laju & peka. Cari semua kunci sebelum masa tamat dan elak lampu pengesan!", "The teacher is faster and sharper. Find every key before time runs out and avoid the detector lights!") : tt("Prank mini di lokasi baharu. Awas pengawal, kucing & murid yang meronda!", "Mini pranks in brand-new places. Watch out for patrolling guards, cats & students!")}</p></div><div class="xg"><b>${nd}/${lst.length}</b> ${tt("selesai", "completed")}<i style="--p:${pc}%"></i></div></div>
<nav class="xtabs"><button data-s="0" class="${adv ? "" : "on"}">➕ ${tt("Tambahan", "Extras")} <em>${tam.length}</em></button><button data-s="1" class="${adv ? "on xa" : ""}">💀 Advance <em>${adx.length}</em></button></nav>
<h2>${adv ? tt("Misi Advance", "Advance Missions") : tt("Level Tambahan", "Extra Levels")}</h2><div class="xgrid">${adv ? "" : `<button data-hh="1" style="grid-column:1/-1;padding:16px;border-radius:18px;border:2px solid #ffd54f;background:linear-gradient(90deg,#4a148c,#ad1457);text-align:left;font-weight:900;font-size:17px">🌀 ${tt("Level Khas: Huru-Hara", "Special Level: Chaos")}<br><small style="font-weight:600">${tt("30 misi • dimensi bertukar setiap 20 saat • lagu remix", "30 missions • a new dimension every 20 seconds • remix music")}</small></button>`}${lst.map(card).join("")}</div>
<h2>${adv ? tt("Babak 12 • Cabaran Dewan Besar", "Chapter 12 • Main Hall Challenge") : tt("Babak 11 • Epilog", "Chapter 11 • Epilogue")}</h2><div class="xgrid">${extra}</div>${adv ? `<h2>🏠 ${tt("Babak Khas • Rumah Cikgu Salmah", "Special Chapter • Teacher Salmah's House")}</h2><div class="xgrid">${RHO.map((j, k) => wide(j, LV[j].ic, tr(LV[j].n), k ? tt("Babak Khas • Level " + (k + 1) + " (buka selepas Level " + k + ")", "Special Chapter • Level " + (k + 1) + " (unlocks after Level " + k + ")") : tt("Tutorial • Level 1 (buka selepas Babak 12)", "Tutorial • Level 1 (unlocks after Chapter 12)"), !OK(j), cdn[j], 200)).join("")}</div>` : ""}</div>`;
  }
  el.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.s) {
      adv = b.dataset.s == "1";
      senarai();
      return;
    }
    if (b.dataset.hh) {
      window.HH_menu(() => {
        el.style.display = "none";
        on = false;
        window.HH_mula();
      });
      return;
    }
    el.style.display = "none";
    if (b.dataset.l) {
      if (!OK(+b.dataset.l)) {
        tone(120, 0.2, "square", 0.1);
        el.style.display = "";
        return;
      }
      on = false;
      startLevel(+b.dataset.l);
    } else if (+b.dataset.x < 0) {
      tab = 0;
    } else main(+b.dataset.x);
  };
  (function jaga() {
    if (st == "menu" || (on && lv != 35)) on = false;
    if (!on && difAsal !== null) {
      dif = difAsal;
      difAsal = null;
    }
    if (on && lv == 35) {
      if (st == "win" && !done[idx]) {
        done[idx] = 1;
        try {
          localStorage.setItem("pcgXT", JSON.stringify(done));
        } catch (e) {}
      }
      if (st == "edit") {
        st = "sel";
        tab = 13;
        on = false;
      }
    }
    const buka = st == "sel" && tab == 13;
    if (buka && el.style.display != "block") {
      senarai();
      el.style.display = "block";
    }
    if (!buka) el.style.display = "none";
    document.body.classList.toggle("xjeda", st == "pause");
    document.body.classList.toggle("xmenu", ["menu", "sel", "set", "shop", "dat", "ach"].includes(st));
    requestAnimationFrame(jaga);
  })();
})();
