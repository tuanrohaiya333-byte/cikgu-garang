/* ===== v23.6: CACHE BUTANG + AUTO-PRESTASI SEBENAR =====
   Butang bergaya (rr0) dilukis sekali ke sprite kecil lalu ditampal dengan drawImage, kerana laluan
   (path) bulat + gradien setiap frame berat pada GPU/CPU Chromebook.
   window.LOWQ (0/1/2) dihidupkan oleh Auto-prestasi bila game perlahan: butang rata, tiada kelip-kelip. */
(() => {
  const asal = rr0,
    M = new Map(),
    P = 6;
  window.LOWQ = 0;
  rr0 = function (x, y, w, h, c) {
    const bergaya =
      (w >= 60 && w <= 420 && h >= 30 && h <= 80 && typeof c == "string" && c[0] == "#") || (RQ && w > 16 && h > 12);
    if (!bergaya || w > 430 || h > 100 || typeof c != "string") return asal(x, y, w, h, c);
    if (window.LOWQ) {
      X.fillStyle = c;
      X.fillRect(x, y, w, h);
      return;
    }
    const sw = Math.round(w * 2) / 2,
      sh = Math.round(h * 2) / 2,
      k = (RQ ? 1 : 0) + "|" + sw + "|" + sh + "|" + c;
    let s = M.get(k);
    if (!s) {
      if (M.size > 220) M.clear();
      s = document.createElement("canvas");
      s.width = Math.ceil(sw) + P * 2;
      s.height = Math.ceil(sh) + P * 2 + 4;
      const sx = X;
      X = s.getContext("2d");
      try {
        asal(P, P, sw, sh, c);
      } finally {
        X = sx;
      }
      M.set(k, s);
    }
    X.drawImage(s, Math.round(x) - P, Math.round(y) - P);
    X.fillStyle = c;
  };
})();
