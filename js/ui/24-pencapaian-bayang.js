/* ===== v23.7: pencapaian Bayang Pintar & Mod Chromebook ===== */
(() => {
  const NEW = [
    ["shfol", "🫥", "Pengikut Bayang", "Tamat level dengan bantuan Bayang Pintar", "Shadow Follower", "Finish a level with the help of the Smart Shadow"],
    ["shn10", "👣", "Sahabat Bayang", "Panggil Bayang 10 kali", "Shadow's Friend", "Summon the Shadow 10 times"],
    ["shhide", "🙈", "Sorok Bersama Bayang", "Menyorok dari Cikgu yang mengejar ketika Bayang aktif", "Hide and Seek", "Hide from a chasing teacher while the Shadow is active"],
    ["shbar", "🚧", "Bayang Nekad", "Saksikan Bayang menerobos lampu di level Advance", "Fearless Shadow", "Watch the Shadow break through the lamps in an Advance level"],
    ["cbmod", "⚡", "Pemain Jimat", "Hidupkan mod Peranti Lemah", "Power Saver", "Turn on Weak Device Mode"],
  ];
  NEW.forEach((a) => {
    if (!ACH.some((x) => x[0] == a[0])) ACH.push([a[0], a[1], a[2], a[3]]);
  });
  try {
    const o = {};
    NEW.forEach((a) => {
      o[a[2]] = a[4];
      o[a[3]] = a[5];
    });
    Object.assign(TRD, o);
    trC.clear();
    if (window.__trc) window.__trc.clear();
  } catch (e) {}
  let dipakai = false;
  const kira = () => {
    try {
      return +localStorage.getItem("pcg_shn") || 0;
    } catch (e) {
      return 0;
    }
  };
  const _on = shadowOn;
  shadowOn = function () {
    const ada = !!shd;
    _on.apply(this, arguments);
    try {
      if (!ada && shd) {
        dipakai = true;
        const n = kira() + 1;
        localStorage.setItem("pcg_shn", n);
        if (n >= 10) unlock("shn10");
      }
    } catch (e) {}
  };
  const _us = updShadow;
  updShadow = function () {
    _us.apply(this, arguments);
    try {
      if (!shd) return;
      if (pl.hid && (T.st == "kejar" || esc)) unlock("shhide");
      if (lv == 35 && shd.gh > 0 && shd.w && shd.w.indexOf("🫥") == 0) unlock("shbar");
    } catch (e) {}
  };
  const _sl = startLevel;
  startLevel = function () {
    dipakai = false;
    return _sl.apply(this, arguments);
  };
  const _rw = recW;
  recW = function () {
    _rw.apply(this, arguments);
    try {
      if (dipakai) unlock("shfol");
      if (localStorage.getItem("pcg_cb") == "1" && localStorage.getItem("pcg_cb_auto") != "1") unlock("cbmod");
    } catch (e) {}
  };
  const _as = achSync;
  achSync = function () {
    _as.apply(this, arguments);
    try {
      if (localStorage.getItem("pcg_cb") == "1" && localStorage.getItem("pcg_cb_auto") != "1") unlock("cbmod");
    } catch (e) {}
  };
})();
