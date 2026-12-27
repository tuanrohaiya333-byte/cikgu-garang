/* cahaya pemain & kelip-kelip untuk semua level */
(() => {
  const asal = drawP;
  drawP = function () {
    const t = performance.now() / 1000;
    X.save();
    if (window.LOWQ >= 2) {
      X.restore();
      return asal.apply(this, arguments);
    }
    X.drawImage(CHY("glow", 92, 92, 46, 46, 4, 46, "rgba(255,236,150,.45)", "rgba(255,236,150,0)"), pl.x - 46, pl.y - 46);
    if (!window.LOWQ)
      /* 22 bintang kelip: satu laluan & satu fill setiap warna (dulu 22 fill) */
      ["#fff59d", "#80d8ff", "#ff80ab"].forEach((col, c) => {
        X.fillStyle = col;
        X.beginPath();
        for (let i = c; i < 22; i += 3) {
          const x = 30 + ((i * 211 + Math.sin(t * 0.6 + i) * 30 + 1000) % 930),
            y = 55 + ((i * 97 + Math.cos(t * 0.5 + i * 2) * 24 + 540) % 530),
            z = 1.5 + 2.5 * Math.abs(Math.sin(t * 2 + i));
          X.moveTo(x, y - z * 2);
          X.lineTo(x + z * 0.5, y - z * 0.5);
          X.lineTo(x + z * 2, y);
          X.lineTo(x + z * 0.5, y + z * 0.5);
          X.lineTo(x, y + z * 2);
          X.lineTo(x - z * 0.5, y + z * 0.5);
          X.lineTo(x - z * 2, y);
          X.lineTo(x - z * 0.5, y - z * 0.5);
          X.closePath();
        }
        X.fill();
      });
    X.restore();
    asal.apply(this, arguments);
  };
})();
