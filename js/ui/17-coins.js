/* ===== v22.9: COINS — setiap kemenangan 50 coins, +5 jika tanpa dikesan ===== */
(() => {
  const r = recW;
  recW = function () {
    dompet();
    const uji = lv == 35 && !String(LV[35].no).startsWith("Level Tambahan"),
      g = uji ? 0 : 50 + (det == 0 ? 5 : 0) + (shOn("u") ? 10 : 0);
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
