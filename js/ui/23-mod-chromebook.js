/* ===== MOD PERANTI LEMAH: lukis pada resolusi 55%, had ~30fps, kesan berat dimatikan =====
   Hidup sendiri di Chromebook (skrin lemah); boleh ditukar dengan butang dalam Setting. */
(() => {
  let on = /CrOS/.test(navigator.userAgent);
  try {
    const v = localStorage.getItem("pcg_cb");
    if (v !== null) on = v == "1";
  } catch (e) {}

  window.PERANTI_LEMAH = on;
  if (on) {
    const K = 0.55, /* lukis ~30% daripada bilangan piksel asal */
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
    X.imageSmoothingQuality = "low";

    /* had ~30fps, juga pada skrin 90Hz/120Hz */
    const raf = window.requestAnimationFrame.bind(window),
      mula = new WeakMap();
    window.requestAnimationFrame = (f) =>
      setTimeout(() => raf((t) => { mula.set(f, performance.now()); f(t); }), Math.max(0, 24 - (performance.now() - (mula.get(f) || -99))));

    /* gradien diganti warna rata; cahaya hiasan kecil dibuang. Gelap/vignet besar dikekalkan */
    const lin = X.createLinearGradient.bind(X),
      rad = X.createRadialGradient.bind(X);
    class Rata {
      constructor(glow) { this.s = []; this.glow = glow; }
      addColorStop(o, c) { this.s.push(c); }
      warna() {
        const s = this.s;
        if (this.glow && /,\s*0(\.0*)?\)$/.test(s[s.length - 1])) return "rgba(0,0,0,0)";
        return s[s.length >> 1] || "rgba(0,0,0,0)";
      }
    }
    X.createLinearGradient = () => new Rata(false);
    X.createRadialGradient = (...a) => (a[5] <= 120 ? new Rata(true) : rad(...a));
    for (const n of ["fillStyle", "strokeStyle"]) {
      const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, n);
      Object.defineProperty(X, n, { configurable: true, get() { return d.get.call(X); }, set(v) { d.set.call(X, v instanceof Rata ? v.warna() : v); } });
    }

    /* letupan konfeti: suku sahaja */
    if (typeof tpBurst == "function") {
      const tb = tpBurst;
      tpBurst = (x, y, n, cols, pw) => tb(x, y, Math.ceil(n / 4), cols, pw);
    }
    Object.defineProperty(window, "LOWQ", { get: () => 2, set() {}, configurable: true });
    Object.defineProperty(CanvasRenderingContext2D.prototype, "shadowBlur", { get: () => 0, set() {}, configurable: true });
    const s = document.createElement("style");
    s.textContent = "*{backdrop-filter:none!important;filter:none!important;box-shadow:none!important;text-shadow:none!important;animation:none!important;transition:none!important}html,body,#tc,#tc *{background-image:none!important}";
    document.head.appendChild(s);
  }

  /* butang dalam skrin Setting, sebaris dengan "Gaya Cikgu" */
  const B = { x: 390, y: 546, w: 195, h: 32 };
  const _setM = setM;
  setM = function () {
    _setM.apply(this, arguments);
    rr(B.x, B.y, B.w, B.h, on ? "#2e7d32" : "#546e7a");
    txt(LANG === "en" ? "⚡ Weak device?: " + (on ? "Yes" : "No") : "⚡ Peranti lemah?: " + (on ? "Ya" : "Tidak"), B.x + B.w / 2, B.y + 21, 14, "#fff");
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
        localStorage.removeItem("pcg_cb_auto");
        location.reload();
      } catch (er) {}
    },
    true,
  );
})();
