/* ===== MOD CHROMEBOOK: lukis pada resolusi 70%, had ~30fps, kesan berat dimatikan =====
   Hidup sendiri di Chromebook; boleh ditukar dengan butang dalam Setting. */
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

  /* butang dalam skrin Setting, sebaris dengan "Gaya Cikgu" */
  const B = { x: 390, y: 546, w: 195, h: 32 };
  const _setM = setM;
  setM = function () {
    _setM.apply(this, arguments);
    rr(B.x, B.y, B.w, B.h, on ? "#2e7d32" : "#546e7a");
    txt("⚡ Chromebook: " + (on ? "ON" : "OFF"), B.x + B.w / 2, B.y + 21, 14, "#fff");
  };
  addEventListener(
    "pointerdown",
    (e) => {
      if (st != "set" || e.target !== C) return;
      const r = C.getBoundingClientRect(),
        x = ((e.clientX - r.left) * W) / r.width,
        y = ((e.clientY - r.top) * H) / r.height;
      if (x < B.x || x > B.x + B.w || y < B.y || y > B.y + B.h) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      try {
        localStorage.setItem("pcg_cb", on ? "0" : "1");
        location.reload();
      } catch (er) {}
    },
    true,
  );
})();
