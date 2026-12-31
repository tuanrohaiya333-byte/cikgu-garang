/* ===== LEVEL ONLINE — kongsi level Editor dengan semua orang (Supabase) =====
   Isi dua nilai di bawah. JANGAN letak "service_role" / "secret" key di sini. */
const ONLINE = { url: "https://zaindmxbczrazloqocyd.supabase.co", key: "sb_publishable_-9dj5VpHgweHaZSmVN_G3w_QB7nbP6I" };
(() => {
  let box = null,
    main_ = false;
  const t = (m, e) => (LANG == "en" ? e : m);
  const bersih = (s, n) => String(s || "").replace(/[<>&"'`\\]/g, "").slice(0, n);
  async function api(q, opt = {}) {
    if (!ONLINE.url || !ONLINE.key) throw new Error(t("Server belum disetup (isi url & key).", "Server not set up yet (fill in url & key)."));
    const h = { apikey: ONLINE.key, "Content-Type": "application/json" };
    if (ONLINE.key.startsWith("eyJ")) h.Authorization = "Bearer " + ONLINE.key;
    const r = await fetch(ONLINE.url + "/rest/v1/levels" + q, { ...opt, headers: h });
    if (!r.ok) throw new Error(t("Server tolak (", "Server refused (") + r.status + ")");
    return opt.method == "POST" ? null : r.json();
  }
  const sah = (a) => Array.isArray(a) && a[0] > 0 && a[0] < EC - 1 && a[1] > 0 && a[1] < ER - 1;
  function mainkan(data) {
    const Q = edDec(data);
    if (![Q.st, Q.it, Q.tg, Q.ex].every(sah)) throw new Error(t("Level rosak", "Broken level"));
    Q.t = bersih(Q.t, 30);
    Q.s = bersih(Q.s, 60);
    Q.r = bersih(Q.r, 60);
    delete Q.extra;
    const simpan = ED;
    ED = Q;
    edBuild();
    ED = simpan || edNew();
    LV[35].no = "Level Online";
    tutup();
    main_ = true;
    startLevel(35);
  }
  const tutup = () => {
    if (box) box.remove();
    box = null;
  };
  const el = (tag, teks, induk, css) => {
    const e = document.createElement(tag);
    e.textContent = teks;
    if (css) e.style.cssText = css;
    induk.appendChild(e);
    return e;
  };
  const CB = "display:block;width:100%;margin:6px 0 0;padding:10px;border-radius:8px;border:0;font:bold 14px sans-serif;cursor:pointer";
  async function buka() {
    tutup();
    const d = (box = el("div", "", document.body, "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(440px,92vw);max-height:86vh;overflow:auto;box-sizing:border-box;background:#1b2140;border:3px solid #ffd54f;border-radius:14px;padding:14px;z-index:99;color:#fff;font:15px sans-serif"));
    ["keydown", "pointerdown"].forEach((n) => d.addEventListener(n, (e) => e.key != "Tab" && e.stopPropagation()));
    el("b", "🌐 " + t("Level Online", "Online Levels"), d);
    el("button", "✖ " + t("Tutup", "Close"), d, CB).onclick = tutup;
    const kirim = el("button", "⬆ " + t("Kongsi level saya (dari Editor)", "Share my level (from Editor)"), d, CB),
      msg = el("p", t("Memuatkan...", "Loading..."), d),
      senarai = el("div", "", d);
    kirim.onclick = async () => {
      try {
        let Q = null;
        try {
          Q = edDec(localStorage.getItem(CLK + "d"));
        } catch (e) {}
        if (!Q || ![Q.st, Q.it, Q.tg, Q.ex].every(sah)) throw new Error(t("Buat level dalam Editor dulu, tekan Uji, baru kongsi.", "Build a level in the Editor and press Test first."));
        const nama = bersih(Q.t, 30) || "Tanpa Tajuk";
        if (!confirm(t("Semua orang boleh nampak level ni. Jangan letak nama sebenar atau maklumat peribadi. Kongsi ", "Everyone can see this level. No real names or personal info. Share ") + '"' + nama + '"?')) return;
        kirim.disabled = true;
        const data = JSON.stringify({ ...Q, extra: undefined, g: Q.g.map((r) => r.join("")) });
        await api("", { method: "POST", body: JSON.stringify({ nama, data }) });
        msg.textContent = "✅ " + t("Dah dikongsi!", "Shared!");
      } catch (e) {
        msg.textContent = "❌ " + e.message;
        kirim.disabled = false;
      }
    };
    try {
      const L = await api("?select=id,nama,data&order=id.desc&limit=30");
      msg.textContent = L.length ? "" : t("Belum ada level. Jadilah yang pertama!", "No levels yet. Be the first!");
      for (const x of L)
        el("button", "▶ " + bersih(x.nama, 30) + "  #" + x.id, senarai, CB).onclick = () => {
          try {
            mainkan(x.data);
          } catch (e) {
            msg.textContent = "❌ " + t("Level ni tak boleh dibuka", "This level can't be opened");
          }
        };
    } catch (e) {
      msg.textContent = "❌ " + e.message;
    }
  }
  const eb = edBuild;
  edBuild = function () {
    main_ = false;
    return eb.apply(this, arguments);
  };
  const ea = endAct;
  endAct = function () {
    if (main_ && lv == 35 && st == "win") {
      st = "menu";
      return;
    }
    return ea.apply(this, arguments);
  };
  /* butang menu: duduk di bawah "Cabaran Harian", saiz ikut kanvas */
  const b = el("button", "", document.body, "position:fixed;z-index:58;padding:0;margin:0;border:2px solid rgba(255,255,255,.35);background:#1565c0;color:#fff;cursor:pointer;display:none;white-space:nowrap");
  b.onclick = buka;
  const letak = () => {
    const ok = st == "menu" && !window.WNOPEN && !window.CR_open;
    b.style.display = ok ? "block" : "none";
    if (st != "menu" && st != "edit") tutup();
    if (!ok) return;
    const r = X.canvas.getBoundingClientRect(),
      k = Math.min(r.width / W, r.height / H),
      x = r.left + (r.width - W * k) / 2,
      y = r.top + (r.height - H * k) / 2;
    Object.assign(b.style, { left: x + 770 * k + "px", top: y + 64 * k + "px", width: 210 * k + "px", height: 30 * k + "px", borderRadius: 8 * k + "px", font: "bold " + 14 * k + "px sans-serif" });
    const teks = "🌐 " + t("Level Online", "Online Levels");
    if (b.textContent != teks) b.textContent = teks;
  };
  setInterval(letak, 150);
})();
