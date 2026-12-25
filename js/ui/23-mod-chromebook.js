/* ===== MOD CHROMEBOOK: lukis pada resolusi 70%, had ~30fps, kesan berat dimatikan =====
   Hidup sendiri di Chromebook; boleh ditukar dengan butang di menu utama / Jeda. */
(() => {
  let on = /CrOS/.test(navigator.userAgent);
  try {
    const v = localStorage.getItem("pcg_cb");
    if (v !== null) on = v == "1";
  } catch (e) {}

  if (on) {
    const K = 0.7,
      set = X.setTransform.bind(X),
      get = X.getTransform.bind(X);
    X.setTransform = function (a, b, c, d, e, f) {
      if (typeof a == "object") ({ a, b, c, d, e, f } = a);
      else if (a === undefined) [a, b, c, d, e, f] = [1, 0, 0, 1, 0, 0];
      set(a * K, b * K, c * K, d * K, e * K, f * K);
    };
    X.resetTransform = () => set(K, 0, 0, K, 0, 0);
    /* kod lain masih nampak koordinat asal 1000x700 */
    X.getTransform = () => {
      const m = get();
      return new DOMMatrix([m.a / K, m.b / K, m.c / K, m.d / K, m.e / K, m.f / K]);
    };
    C.width = W * K;
    C.height = H * K;
    X.setTransform(1, 0, 0, 1, 0, 0);

    const raf = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (f) => setTimeout(() => raf(f), 16);
    Object.defineProperty(window, "LOWQ", { get: () => 2, set() {}, configurable: true });
    Object.defineProperty(CanvasRenderingContext2D.prototype, "shadowBlur", { get: () => 0, set() {}, configurable: true });
    const s = document.createElement("style");
    s.textContent = "*{backdrop-filter:none!important;box-shadow:none!important;animation:none!important}";
    document.head.appendChild(s);
  }

  const b = document.createElement("button");
  b.textContent = "⚡ Mod Chromebook: " + (on ? "ON" : "OFF");
  b.style.cssText =
    "position:fixed;left:6px;bottom:6px;z-index:97;display:none;padding:8px 12px;border-radius:18px;border:2px solid #69f0ae;background:rgba(0,0,0,.75);color:#fff;font:bold 13px system-ui";
  b.onclick = () => {
    try {
      localStorage.setItem("pcg_cb", on ? "0" : "1");
      location.reload();
    } catch (e) {}
  };
  document.body.appendChild(b);
  setInterval(() => (b.style.display = st == "menu" || st == "pause" ? "block" : "none"), 300);
})();
