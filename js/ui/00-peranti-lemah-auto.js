/* ===== v24.1: Telefon lemah (RAM <= 2GB dilaporkan, cth Vivo Y93) -> Mod Peranti Lemah hidup sendiri, sekali sahaja =====
   Boleh ditukar dalam Setting (pilihan pemain sentiasa menang). Hanya untuk Android. */
(() => {
  try {
    if (localStorage.getItem("pcg_cb") !== null) return;
    const m = navigator.deviceMemory;
    if (/Android/i.test(navigator.userAgent) && m && m <= 2) {
      localStorage.setItem("pcg_cb", "1");
      localStorage.setItem("pcg_cb_auto", "1");
    }
  } catch (e) {}
})();
