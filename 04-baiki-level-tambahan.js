/* betulkan crash level tambahan + sentuhan terlalu sensitif */
(() => {
  const tamb = () => lv == 35 && String(LV[35].no).startsWith("Level Tambahan");
  const balik = () => {
    st = "sel";
    tab = 13;
  };
  const ef = edFrame;
  edFrame = function () {
    if (tamb()) return balik();
    ef.apply(this, arguments);
  };
  const eo = edOpen;
  edOpen = function () {
    LV[35].no = "Level Buatan Sendiri";
    eo.apply(this, arguments);
  };
  const ea = endAct;
  endAct = function () {
    if (tamb() && st == "win") {
      balik();
      return;
    }
    ea.apply(this, arguments);
  };
  const b = document.createElement("button");
  b.id = "xk";
  b.textContent = "KELUAR";
  b.style.cssText =
    "display:none;position:fixed;top:10px;right:10px;z-index:98;padding:14px 22px;border:3px solid #fff;border-radius:14px;background:#c62828;color:#fff;font:900 16px system-ui";
  document.body.append(b);
  let lama = st + "|" + tab,
    masa = 0,
    tunggu = 0;
  function cek() {
    const kini = st + "|" + tab;
    if (kini != lama) {
      lama = kini;
      if (st != "play") {
        jid = null;
        jx = jy = 0;
        kn.style.transform = "";
        tcRun = false;
        tL = tR = 0;
      }
      masa = performance.now();
      tunggu = st == "win" || st == "lose" ? 1500 : ["sel", "brief", "menu"].includes(st) ? 500 : 0;
    }
  }
  ["pointerdown", "click"].forEach((n) =>
    addEventListener(
      n,
      (e) => {
        cek();
        if (performance.now() - masa < tunggu) {
          e.stopImmediatePropagation();
          e.preventDefault();
        }
      },
      { capture: true, passive: false },
    ),
  );
  b.onclick = () => {
    if (tamb()) balik();
    else st = lv >= 36 && lv <= 40 ? "menu" : "sel";
  };
  (function jaga() {
    cek();
    b.style.display = st == "win" || st == "lose" ? "block" : "none";
    requestAnimationFrame(jaga);
  })();
})();
