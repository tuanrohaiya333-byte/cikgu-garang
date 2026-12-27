/* ===== v22.9: COINS — setiap kemenangan 50 coins, +5 jika tanpa dikesan ===== */
(() => {
  const r = recW;
  recW = function () {
    dompet();
    const uji = lv == 35 && !String(LV[35].no).startsWith("Level Tambahan"),
      g = uji ? 0 : 50 + (det == 0 ? 5 : 0) + (shOn("u") ? 10 : 0) + (shOn("q") ? 25 : 0);
    window.CG = g;
    if (g) WAL.e += g;
    r.apply(this, arguments);
    sv();
    try {
      achSync();
    } catch (e) {}
  };
  const q = reset;
  reset = function () {
    window.CG = null;
    return q.apply(this, arguments);
  };
})();

/* ===== Hadiah Krismas rahsia: 🎁 kat menu utama, 500 coins sekali sahaja ===== */
(() => {
  const KEY = "pcg_hadiah_2026";
  try {
    if (localStorage.getItem(KEY)) return;
  } catch (e) {
    return;
  }
  const b = document.createElement("button");
  b.textContent = "🎁";
  b.setAttribute("aria-label", "Hadiah Krismas");
  b.style.cssText =
    "position:fixed;z-index:5;display:none;transform:translate(-50%,-50%);background:none;border:0;padding:4px;cursor:pointer;line-height:1";
  document.body.appendChild(b);
  const iv = setInterval(() => {
    const r = C.getBoundingClientRect(),
      papar = st == "menu" && !window.WNOPEN && !window.CR_open && !(window.TUT_on && TUT_on());
    b.style.display = papar ? "block" : "none";
    b.style.left = r.left + (874 / W) * r.width + "px";
    b.style.top = r.top + (170 / H) * r.height + "px";
    b.style.fontSize = (34 / W) * r.width + "px";
  }, 200);
  b.onclick = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch (e) {}
    clearInterval(iv);
    b.remove();
    dompet().e += 500;
    sv();
    tone(784, 0.15, "triangle", 0.2);
    setTimeout(() => tone(1046, 0.3, "triangle", 0.2), 150);
    dm(
      typeof LANG != "undefined" && LANG === "en"
        ? "🎄 Merry Christmas! You got 500 🪙"
        : "🎄 Selamat Hari Krismas! Awak dapat 500 🪙",
    );
  };
})();
