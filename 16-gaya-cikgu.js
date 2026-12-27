/* ===== MOD GAYA CIKGU SALMAH: hijab (default) / sanggul, dalam ⚙ SETTING ===== */
(() => {
  const KEY = "pcg_gaya";
  try {
    window.SANGGUL = localStorage.getItem(KEY) == "sanggul";
  } catch (e) {
    window.SANGGUL = false;
  }
  const _m = setM;
  setM = function () {
    _m();
    const en = LANG === "en";
    rr(180, 542, 640, 40, "rgba(255,255,255,.1)");
    txt(en ? "🧑‍🏫 Teacher style" : "🧑‍🏫 Gaya Cikgu", 210, 569, 20, "#fff", "left", "normal");
    rr(600, 545, 200, 34, window.SANGGUL ? "#6d4c41" : "#8e24aa");
    txt(window.SANGGUL ? (en ? "👩‍🏫 Bun" : "👩‍🏫 Sanggul") : "🧕 Hijab", 700, 568, 18);
  };
  const _c = setClick;
  setClick = function (x, y) {
    if (x >= 600 && x <= 800 && y >= 542 && y <= 582) {
      ia();
      window.SANGGUL = !window.SANGGUL;
      try {
        localStorage.setItem(KEY, window.SANGGUL ? "sanggul" : "hijab");
      } catch (e) {}
      return;
    }
    _c(x, y);
  };
})();
