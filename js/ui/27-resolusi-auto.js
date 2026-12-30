/* ===== v23.9: RESOLUSI AUTO — penjimat CPU/GPU tanpa butang =====
   Kalau game sering terhenti (bawah ~40fps), resolusi lukisan diturunkan sedikit demi sedikit (100% → 60%).
   Bila sudah lancar lama, ia naik semula (tidak melepasi tahap yang pernah menyebabkan lag).
   Tidak aktif bila Mod Peranti Lemah/Chromebook hidup (ia sudah menetapkan 70%).
   Matikan dengan localStorage pcg_ares = "0". */
(() => {
  let off = false;
  try {
    const v = localStorage.getItem("pcg_cb");
    off = v !== null ? v == "1" : /CrOS/.test(navigator.userAgent);
    if (localStorage.getItem("pcg_ares") == "0") off = true;
  } catch (e) {}
  if (off) return;
  const DBG = window.__ares || {},
    STEPS = [1, 0.9, 0.8, 0.7, 0.6],
    set = X.setTransform.bind(X),
    get = X.getTransform.bind(X);
  let K = 1,
    si = 0;
  X.setTransform = function (a, b, c, d, e, f) {
    if (typeof a == "object") ({ a, b, c, d, e, f } = a);
    else if (a === undefined) [a, b, c, d, e, f] = [1, 0, 0, 1, 0, 0];
    set(a * K, b * K, c * K, d * K, e * K, f * K);
  };
  X.resetTransform = () => set(K, 0, 0, K, 0, 0);
  X.getTransform = () => {
    const m = get();
    return new DOMMatrix([m.a / K, m.b / K, m.c / K, m.d / K, m.e / K, m.f / K]);
  };
  function apply(i) {
    si = i;
    K = STEPS[i];
    /* v24.1: menukar saiz kanvas mengosongkannya (skrin hitam sekejap bila game sedang lag) -> salin gambar lama ke kanvas baru */
    let snap = null;
    try {
      snap = document.createElement("canvas");
      snap.width = C.width;
      snap.height = C.height;
      snap.getContext("2d").drawImage(C, 0, 0);
    } catch (e) {
      snap = null;
    }
    C.width = Math.round(W * K);
    C.height = Math.round(H * K);
    set(1, 0, 0, 1, 0, 0);
    if (snap) {
      try {
        X.drawImage(snap, 0, 0, C.width, C.height);
      } catch (e) {}
    }
    X.setTransform(1, 0, 0, 1, 0, 0);
    window.RES_K = K;
  }
  window.RES_K = 1;
  const bad = {} /* tahap -> masa terakhir ia menyebabkan lag */,
    WIN = DBG.win || 90,
    UP = DBG.up || 600;
  let last = 0,
    n = 0,
    slow = 0,
    fast = 0,
    stable = 0;
  const tick = (t) => {
    requestAnimationFrame(tick);
    if (!last || document.hidden) {
      last = t;
      return;
    }
    const dt = t - last;
    last = t;
    if (dt > 400) return; /* tab disembunyi / level dimuat: abaikan */
    n++;
    if (dt > 26) slow++;
    if (dt < 19) fast++;
    if (n < WIN) return;
    const sl = slow / n,
      fa = fast / n;
    n = slow = fast = 0;
    if (sl > 0.45 && si < STEPS.length - 1) {
      bad[si] = performance.now();
      stable = 0;
      apply(si + 1);
    } else if (fa > 0.95 && si > 0) {
      stable += WIN;
      const up = si - 1;
      if (stable >= UP && performance.now() - (bad[up] || -1e9) > (DBG.wait || 120000)) {
        stable = 0;
        apply(up);
      }
    } else if (sl > 0.2) stable = 0;
  };
  requestAnimationFrame(tick);
  window.RES_set = apply; /* untuk ujian */
})();

(() => {
  /* auto skrin penuh + landskap (telefon/tablet) */
  const penuh = () => {
    if (!matchMedia("(pointer:coarse)").matches || document.fullscreenElement || document.webkitFullscreenElement)
      return;
    const d = document.documentElement;
    const minta = d.requestFullscreen || d.webkitRequestFullscreen;
    if (!minta) return;
    try {
      Promise.resolve(minta.call(d, { navigationUI: "hide" }))
        .then(() => screen.orientation.lock("landscape"))
        .catch(() => {});
    } catch (e) {}
  };
  ["touchend", "click"].forEach((n) => addEventListener(n, penuh, true));
})();
