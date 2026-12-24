/* ===== v22.9: bingkai butang pilihan keyboard (kanvas) ===== */
(() => {
  let last = "";
  const f = frame;
  frame = function (t) {
    f.apply(this, arguments);
    const KB = window.__kb;
    if (!KB) return;
    const k = st + "|" + tab;
    if (k != last) {
      last = k;
      KB.clear();
    }
    if (!KB.key || st == "play") return;
    const b = KB.list().find((q) => q.l === KB.key);
    if (!b) return;
    X.save();
    X.setTransform(1, 0, 0, 1, 0, 0);
    X.strokeStyle = "#000";
    X.lineWidth = 7;
    X.strokeRect(b.cx - 3, b.cy - 3, b.cw + 6, b.ch + 6);
    X.strokeStyle = "#ffeb3b";
    X.lineWidth = 4;
    X.strokeRect(b.cx - 3, b.cy - 3, b.cw + 6, b.ch + 6);
    X.restore();
  };
  const fr = X.fillRect;
  X.fillRect = function (x, y, w, h) {
    if (window.__bp && x <= 0 && y <= 0 && w >= W && h >= H && !String(this.fillStyle).startsWith("rgba(255, 182")) {
      const t = this.getTransform();
      if (t.a >= 1 && t.e <= 0) __bp.list.length = 0;
      __bp.from = 0;
    }
    return fr.apply(this, arguments);
  };
  const sm = setM;
  setM = function () {
    if (window.__bp) __bp.from = __bp.list.length;
    return sm.apply(this, arguments);
  };
  const m = mnFocus;
  mnFocus = function () {
    if (window.__kb.key) return;
    m.apply(this, arguments);
    txt("Tab pilih butang • Enter tekan", W / 2, 697, 12, "#ffeb3b", "center", "normal");
  };
})();
