/* ===== v23.7: PADAM PAKSA CIKGU SALMAH (Mod Developer) — untuk map semasa sahaja =====
   Bukan halimunan: dia dikeluarkan terus dari map (tak bergerak, tak nampak, tak dengar). */
(() => {
  let peta = null,
    asal = null;
  const aktif = () => DEV.on && peta !== null && peta === lv;
  const buang = () => {
    if (T.x != -9999) asal = { obj: T, x: T.x, y: T.y };
    T.x = T.y = -9999;
    /* diletak jauh di luar map, jadi semua semakan jarak gagal */
    T.st = "jalan";
    T.pth = [];
  };
  const pulang = () => {
    if (asal && asal.obj === T && T.x == -9999) Object.assign(T, { x: asal.x, y: asal.y, pth: [] });
    asal = null;
  };
  const _update = update;
  update = function () {
    if (aktif()) buang();
    else {
      if (peta !== null && (peta !== lv || !DEV.on)) peta = null;
      pulang();
    }
    return _update.apply(this, arguments);
  };
  const tapis = (f) =>
    function () {
      if (!aktif()) return f.apply(this, arguments);
    };
  updT = tapis(updT);
  drawT = tapis(drawT);
  callT = tapis(callT);
  const _di = datItems;
  datItems = function () {
    const a = _di.apply(this, arguments),
      m = DEV.on && a.find((q) => q.w == 490 && String(q.l).indexOf("Mod Developer:") >= 0);
    if (!m) return a;
    m.w = 240;
    const on = aktif();
    a.push({
      l: on ? "↩️ Pulangkan Cikgu" : "🗑️ Padam Cikgu Salmah",
      fn: () => {
        if (on) {
          peta = null;
          pulang();
        } else {
          peta = lv;
          buang();
        }
      },
      x: m.x + 250,
      y: m.y,
      w: 240,
      h: m.h,
      en: datCtx() ? 1 : 0,
      c: on ? "#2e7d32" : "#8e2430",
    });
    return a;
  };
})();
