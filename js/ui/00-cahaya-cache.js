/* ===== PRESTASI: kesan cahaya (gradien radial) dilukis SEKALI ke kanvas kecil, kemudian hanya ditampal.
   Dulu setiap frame mengira gradien satu skrin penuh beberapa kali (paling berat untuk GPU/CPU). ===== */
(() => {
  const M = new Map();
  window.CHY = function (key, w, h, cx, cy, r0, r1, c0, c1) {
    let s = M.get(key);
    if (!s) {
      s = document.createElement("canvas");
      s.width = w;
      s.height = h;
      const q = s.getContext("2d"),
        g = q.createRadialGradient(cx, cy, r0, cx, cy, r1);
      g.addColorStop(0, c0);
      g.addColorStop(1, c1);
      q.fillStyle = g;
      q.fillRect(0, 0, w, h);
      M.set(key, s);
    }
    return s;
  };
  /* vignet satu skrin (pusat tetap), disimpan pada suku resolusi */
  window.CHY_V = (key, r0, r1, c0, c1) =>
    CHY(key, W / 4, H / 4, W / 8, H / 8, r0 / 4, r1 / 4, c0, c1);
})();
