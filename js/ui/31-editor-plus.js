/* ===== EDITOR+ : pintu panjang, objek & hiasan, teks, banyak level ===== */
/* Mod Developer dikeluarkan dari game utama */
window.devVis = () => false;
window.lvTot = () => LV.reduce((n, l, i) => n + (i < 10 || (l && !(i >= 35 && i <= 37)) ? 1 : 0), 0);
(() => {
  DEV = { on: 0, unl: 0, god: 0, dbg: 0 };
  try { localStorage.removeItem("pcgDev"); } catch (e) {}
  const di = datItems;
  datItems = function () {
    return di.apply(this, arguments).filter((q) => q.x < 440 && !q.l.startsWith("🔑") && !q.l.includes("🧑‍💻"));
  };
  datDevOn = () => {};

  /* nama, ikon, lebar, tinggi (petak), warna, padat, boleh sorok */
  const OB = [
    ["Meja", "☕", 4, 2, "#8d6e63", 1], ["Katil", "🛏️", 3, 4, "#ec407a", 1], ["Sofa", "🛋️", 4, 2, "#c62828", 1],
    ["Almari", "🚪", 3, 2, "#5d4037", 1, 1], ["Rak Buku", "📚", 4, 1, "#795548", 1], ["TV", "📺", 3, 1, "#263238", 1],
    ["Peti Sejuk", "🧊", 2, 2, "#b0bec5", 1], ["Tab Mandi", "🛁", 4, 2, "#81d4fa", 1], ["Kerusi", "🪑", 1, 1, "#a1887f", 1],
    ["Pokok", "🌳", 2, 2], ["Pasu Bunga", "🪴", 1, 1], ["Bunga", "🌸", 1, 1], ["Lampu", "💡", 1, 1],
    ["Gambar", "🖼️", 2, 1], ["Belon", "🎈", 1, 1], ["Bola", "⚽", 1, 1], ["Labu", "🎃", 1, 1],
    ["Permaidani", "", 5, 3, "#7e57c2"],
  ];
  let pilih = -1, alat = 0, menegak = 0, panel = null;
  const saiz = (o) => { const d = OB[o[0]]; return o[3] ? [d[3], d[2]] : [d[2], d[3]]; };
  const kena = (o, i, j) => { const [w, h] = saiz(o); return i >= o[1] && i < o[1] + w && j >= o[2] && j < o[2] + h; };
  const sah = () => ({
    ob: (ED.ob || []).filter((o) => OB[o[0]] && o[1] > 0 && o[2] > 0).slice(0, 150),
    tx: (ED.tx || []).filter((q) => q[0] > 0 && q[1] > 0).slice(0, 20),
  });

  /* ---- letak & padam ---- */
  const put = edPut, erase = edErase;
  edErase = function (i, j) {
    const n = (ED.ob || []).findIndex((o) => kena(o, i, j));
    if (n >= 0) return ED.ob.splice(n, 1), 1;
    const t = (ED.tx || []).findIndex((q) => q[1] == j && i >= q[0] && i < q[0] + 5);
    if (t >= 0) return ED.tx.splice(t, 1), 1;
    if (ED.g[j][i] == 2) {
      const s = [[i, j]];
      while (s.length) {
        const [a, b] = s.pop();
        if (ED.g[b][a] != 2) continue;
        ED.g[b][a] = 0;
        s.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]);
      }
      return 1;
    }
    return erase.apply(this, arguments);
  };
  edPut = function (i, j, t) {
    if (i < 1 || j < 1 || i >= EC - 1 || j >= ER - 1) return;
    if (pilih != -1 && edT != alat) pilih = -1;
    if (t != 10 && pilih >= 0) {
      const o = [pilih, i, j, menegak], [w, h] = saiz(o);
      const khas = [ED.st, ED.it, ED.tg, ED.ex, ...ED.wp].some((p) => p && kena(o, p[0], p[1]));
      const tindih = (ED.ob || []).some((q) => { const [a, b] = saiz(q); return i < q[1] + a && q[1] < i + w && j < q[2] + b && q[2] < j + h; });
      if (!khas && !tindih && i + w < EC && j + h < ER && (ED.ob || []).length < 150) (ED.ob = ED.ob || []).push(o);
      return;
    }
    if (t != 10 && pilih == -2) return teks(i, j);
    if (t == 2) {
      for (let k = 0; k < 4; k++) put(menegak ? i : i + k, menegak ? j + k : j, 2);
      return;
    }
    return put.apply(this, arguments);
  };
  const down = edDown;
  edDown = function () {
    down.apply(this, arguments);
    if (edT == 2 || pilih != -1) edDrag = edDrag === 10 ? 10 : false;
  };

  /* ---- panel ---- */
  const el = (tag, t, p, css) => { const e = document.createElement(tag); e.textContent = t; e.style.cssText = css || ""; p.appendChild(e); return e; };
  const CB = "margin:3px;padding:8px 10px;border-radius:8px;border:0;font:bold 13px sans-serif;cursor:pointer";
  const tutup = () => { if (panel) panel.remove(); panel = edBox = null; };
  const buka = (tajuk) => {
    edBoxClose(); tutup(); edDrag = false;
    const d = (panel = edBox = el("div", "", document.body, "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(520px,92vw);max-height:86vh;overflow:auto;box-sizing:border-box;background:#1b2140;border:3px solid #ffd54f;border-radius:14px;padding:12px;z-index:99;color:#fff;font:14px sans-serif"));
    ["keydown", "pointerdown"].forEach((n) => d.addEventListener(n, (e) => e.key != "Tab" && e.stopPropagation()));
    el("b", tajuk, d);
    el("button", "✖", d, CB + ";float:right").onclick = tutup;
    el("br", "", d);
    return d;
  };
  function teks(i, j) {
    const d = buka("🔤 Teks atas peta");
    const inp = el("input", "", d, "width:100%;box-sizing:border-box;padding:8px;margin:8px 0");
    inp.maxLength = 40;
    el("button", "✔ Letak", d, CB).onclick = () => {
      const s = inp.value.trim();
      if (s && (ED.tx || []).length < 20) { edSnap(); (ED.tx = ED.tx || []).push([i, j, s]); edDraft(); }
      tutup();
    };
    inp.focus();
  }
  function objek() {
    const d = buka("➕ Objek & Hiasan (pilih, lepas tu tekan peta)");
    const ambil = (n) => { pilih = n; alat = edT; tutup(); edM(n == -2 ? "🔤 Tekan peta untuk letak teks" : "Dipilih: " + OB[n][0] + " (tekan alat lain untuk berhenti)"); };
    OB.forEach((o, n) => (el("button", (o[1] || "🟪") + " " + o[0], d, CB).onclick = () => ambil(n)));
    el("button", "🔤 Teks sendiri", d, CB).onclick = () => ambil(-2);
  }
  const semak = (Q) => Q.st && Q.it && Q.tg && Q.ex;
  const tulis = (L) => localStorage.setItem(CLK, JSON.stringify(L));
  edSave = function () {
    const L = edLs();
    ED.id = ED.id || Date.now();
    let k = L.findIndex((x) => x.id == ED.id);
    if (k < 0) k = L.findIndex((x) => !x.id && x.n == ED.t);
    let n = ED.t || "Tanpa Tajuk", c = 2;
    while (L.some((x, q) => q != k && x.n == n)) n = (ED.t || "Tanpa Tajuk") + " (" + c++ + ")";
    ED.t = n;
    const e = { n, id: ED.id, d: edEnc() };
    k >= 0 ? (L[k] = e) : L.push(e);
    try { tulis(L); edDraft(); edM("💾 Level disimpan: " + n); } catch (x) { edM("Gagal simpan"); }
  };
  function senarai() {
    const d = buka("📚 Level Saya");
    el("button", "💾 Simpan level ni", d, CB).onclick = () => { edSave(); senarai(); };
    el("button", "🆕 Level baru", d, CB).onclick = () => { edSave(); ED = edNew(); ED.t = "Level " + (edLs().length + 1); edH.length = 0; edDraft(); tutup(); };
    edLs().forEach((x, k) => {
      const r = el("div", "", d, "border-top:1px solid #455;padding:4px 0");
      el("span", x.n + " ", r);
      const muat = () => { const Q = edDec(x.d); Q.id = x.id || Date.now() + k; ED = Q; edH.length = 0; edDraft(); tutup(); };
      el("button", "✏️ Edit", r, CB).onclick = muat;
      el("button", "▶ Main", r, CB).onclick = () => { muat(); semak(ED) ? edTest() : edM("Level belum lengkap: Mula, Barang, Sasaran, Keluar"); };
      el("button", "🗑️", r, CB).onclick = () => { if (confirm("Padam " + x.n + "?")) { const L = edLs(); L.splice(k, 1); tulis(L); senarai(); } };
    });
  }

  /* ---- butang atas editor ---- */
  const bar = el("div", "", document.body, "position:fixed;z-index:58;display:none;gap:4px;justify-content:flex-end");
  const btn = (t, f) => { const b = el("button", t, bar, CB + ";margin:0;padding:0 8px;background:#ffd54f;color:#222"); b.onclick = f; return b; };
  btn("➕ Objek", objek);
  const pb = btn("🔄 Mendatar", () => { menegak ^= 1; pb.textContent = menegak ? "🔄 Menegak" : "🔄 Mendatar"; });
  btn("📚 Level Saya", senarai);
  setInterval(() => {
    const ok = st == "edit";
    bar.style.display = ok ? "flex" : "none";
    if (!ok) return tutup();
    const r = X.canvas.getBoundingClientRect(), k = Math.min(r.width / W, r.height / H);
    Object.assign(bar.style, { left: r.left + (r.width - W * k) / 2 + 690 * k + "px", top: r.top + (r.height - H * k) / 2 + 4 * k + "px", width: 300 * k + "px", height: 30 * k + "px" });
    bar.querySelectorAll("button").forEach((b) => (b.style.fontSize = Math.max(9, 11 * k) + "px"));
  }, 150);

  /* ---- lukis ---- */
  const tulisan = (t, x, y, z) => { X.font = z + "px sans-serif"; X.textAlign = "center"; X.textBaseline = "middle"; X.fillStyle = "#000"; X.fillText(t, x, y); };
  const lukis = (y0, penuh) => {
    const { ob, tx } = sah();
    X.save();
    ob.forEach((o) => {
      const d = OB[o[0]], [w, h] = saiz(o), x = EX0 + o[1] * CS, y = y0 + o[2] * CS;
      if (d[4] && (penuh || !d[5])) { X.fillStyle = d[4]; X.fillRect(x, y, w * CS, h * CS); }
      if (d[1]) tulisan(d[1], x + (w * CS) / 2, y + (h * CS) / 2, Math.min(w, h) * CS * 0.85);
    });
    tx.forEach(([i, j, s]) => {
      X.font = "bold 13px sans-serif";
      const s2 = String(s).slice(0, 40), x = EX0 + i * CS, y = y0 + j * CS, w = X.measureText(s2).width + 8;
      X.fillStyle = "#fff8e1"; X.fillRect(x, y, w, CS);
      tulisan(s2, x + w / 2, y + CS / 2, 13);
    });
    X.restore();
  };
  const ef = edFrame;
  edFrame = function () { ef.apply(this, arguments); if (st == "edit" && ED) lukis(EY0, true); };
  let main = null;
  const bk = drawFurniture;
  drawFurniture = function () { bk.apply(this, arguments); if (lv == 35 && main) { const s = ED; ED = main; lukis(40, false); ED = s; } };

  /* ---- bina: pintu dua arah + perabot padat ---- */
  const build = edBuild;
  edBuild = function () {
    build.apply(this, arguments);
    main = { ob: ED.ob, tx: ED.tx };
    const f = FLN[11], g = ED.g, guna = new Set(), dr = [];
    const pintu = (i, j) => i < EC && j < ER && g[j][i] == 2 && !guna.has(i + "," + j);
    [[1, 0, 2], [0, 1, 2], [1, 0, 1]].forEach(([dx, dy, min]) => {
      for (let j = 0; j < ER; j++)
        for (let i = 0; i < EC; i++) {
          let n = 0;
          while (pintu(i + dx * n, j + dy * n)) n++;
          if (n < min) continue;
          for (let k = 0; k < n; k++) guna.add(i + dx * k + "," + (j + dy * k));
          dr.push([EX0 + i * CS, 40 + j * CS, dx ? n * CS : CS, dy ? n * CS : CS]);
        }
    });
    f.doors = dr.map(R);
    const F = mk(sah().ob.filter((o) => OB[o[0]][5]).map((o) => {
      const d = OB[o[0]], [w, h] = saiz(o), a = [EX0 + o[1] * CS, 40 + o[2] * CS, w * CS, h * CS, d[4], d[0]];
      if (d[6]) a.push(1);
      return a;
    }));
    F.forEach((o) => (o.c0 = o.c));
    f.F.push(...F);
    f.base.push(...F);
    for (let j = 0; j < GH; j++)
      for (let i = 0; i < GW; i++) {
        const x = i * 10 + 5, y = j * 10 + 5;
        if (F.some((r) => x > r.x - 9 && x < r.x + r.w + 9 && y > r.y - 9 && y < r.y + r.h + 9)) f.bl[j * GW + i] = 1;
      }
  };
})();
