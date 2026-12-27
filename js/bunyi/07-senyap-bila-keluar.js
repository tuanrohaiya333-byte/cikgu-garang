/* ===== Senyap bila keluar daripada app/tab game; sambung bila kembali ===== */
(() => {
  let hadRun = false;
  const senyap = () => {
    /* jeda game sekali */
    try {
      if (st == "play") st = "pause";
      K = {};
    } catch (e) {}
    try {
      if (window.speechSynthesis) speechSynthesis.cancel();
    } catch (e) {}
    try {
      if (AC && AC.state === "running") {
        hadRun = true;
        AC.suspend();
      }
    } catch (e) {}
  };
  const sambung = () => {
    try {
      if (AC && hadRun && AC.state !== "running") {
        hadRun = false;
        AC.resume();
      }
    } catch (e) {}
  };
  document.addEventListener("visibilitychange", () => {
    document.hidden ? senyap() : sambung();
  });
  addEventListener("pagehide", senyap);
  addEventListener("pageshow", sambung);
  document.addEventListener("freeze", senyap);
  document.addEventListener("resume", sambung);
  addEventListener("blur", () => {
    if (!document.hasFocus()) senyap();
  });
  addEventListener("focus", () => {
    if (!document.hidden) sambung();
  });
})();
