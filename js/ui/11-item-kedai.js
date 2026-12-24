/* ===== v22.9: ITEM KEDAI BAHARU (Jam Berkembar, Nyawa Kedua, Mahkota) ===== */
(() => {
  let used = 0;
  const q = reset;
  reset = function () {
    const r = q.apply(this, arguments);
    used = 0;
    if (shOn("j")) pl.gd.push("jam");
    return r;
  };
  const l = lose;
  lose = function () {
    if (st == "play" && !used && shOn("y") && D(T.x - pl.x, T.y - pl.y) < 40 && T.fl == pl.fl) {
      used = 1;
      pl.iv = 3;
      T.frz = 3;
      T.st = "patrol";
      T.seenT = 0;
      T.lostT = 0;
      T.pth = [];
      T.wait = 0.5;
      toast("💖 Nyawa Kedua! LARI sekarang!");
      tone(700, 0.3, "triangle", 0.2, 1400);
      return;
    }
    return l.apply(this, arguments);
  };
  const d = drawN;
  drawN = function () {
    d.apply(this, arguments);
    if (shOn("h") && !pl.hid) {
      X.save();
      X.font = "18px sans-serif";
      X.textAlign = "center";
      X.fillStyle = "#000";
      X.fillText("👑", pl.x, pl.y - (shOn("c") ? 30 : 13));
      X.restore();
    }
  };
})();
