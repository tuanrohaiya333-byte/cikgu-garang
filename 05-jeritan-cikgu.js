/* jeritan Cikgu: kotak di skrin, tak terlindung & teks panjang dibalut */
(() => {
  const d = document.createElement("div");
  d.style.cssText =
    "display:none;position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:50;pointer-events:none;box-sizing:border-box;width:max-content;max-width:min(520px,62vw);padding:8px 16px;border:3px solid rgba(229,57,53,.6);border-radius:16px;background:rgba(255,255,255,.25);color:#c62828;text-shadow:0 0 3px #fff,0 0 7px #fff,0 0 12px #fff;font:900 clamp(15px,3.2vw,24px)/1.25 system-ui;text-align:center";
  document.body.append(d);
  let akhir = 0;
  window.XT_jerit = (t) => {
    akhir = performance.now();
    if (d.textContent != t) d.textContent = t;
  };
  (function jaga() {
    d.style.display = st == "play" && performance.now() - akhir < 200 ? "block" : "none";
    requestAnimationFrame(jaga);
  })();
})();
