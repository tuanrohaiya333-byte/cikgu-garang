/* ===== v21.11: BUTANG CANVAS — mengecil + cerah bila ditekan, aktif hanya bila dilepas ===== */
(() => {
  const P = (window.__bp = { list: [], b: null, on: false, pend: null });
  const OK = ["menu", "sel", "win", "lose", "pause", "set", "shop", "ach", "daily", "brief", "new"];
  const pos = (e) => {
    const r = C.getBoundingClientRect();
    return [((e.clientX - r.left) * C.width) / r.width, ((e.clientY - r.top) * C.height) / r.height];
  };
  const hit = (x, y) => {
    for (let i = P.list.length - 1; i >= 0; i--) {
      const b = P.list[i];
      if (x >= b.cx && x <= b.cx + b.cw && y >= b.cy && y <= b.cy + b.ch) return b.cover ? null : b;
    }
    return null;
  };
  const mk = (t, s) => {
    const e = new PointerEvent(t, {
      clientX: s.clientX,
      clientY: s.clientY,
      button: 0,
      buttons: t == "pointerdown" ? 1 : 0,
      pointerId: s.pointerId,
      pointerType: s.pointerType,
      isPrimary: true,
      bubbles: true,
      cancelable: true,
      composed: true,
    });
    e.__rp = 1;
    return e;
  };
  const clear = () => {
    P.b = null;
    P.on = false;
    P.pend = null;
  };
  addEventListener(
    "pointerdown",
    (e) => {
      try {
        if (
          e.__rp ||
          e.__bot ||
          e.button !== 0 ||
          !e.isPrimary ||
          typeof C === "undefined" ||
          e.target !== C ||
          OK.indexOf(st) < 0
        )
          return;
        const [x, y] = pos(e),
          b = hit(x, y);
        if (!b) return;
        P.b = b.l;
        P.on = true;
        P.pend = e;
        P.st = st;
        e.stopImmediatePropagation();
        e.preventDefault();
      } catch (_) {}
    },
    true,
  );
  addEventListener(
    "pointermove",
    (e) => {
      if (!P.pend || e.pointerId !== P.pend.pointerId) return;
      try {
        const [x, y] = pos(e),
          b = P.b && P.list.find((q) => q.l === P.b);
        P.on = !!b && x >= b.cx && x <= b.cx + b.cw && y >= b.cy && y <= b.cy + b.ch;
      } catch (_) {}
    },
    true,
  );
  addEventListener(
    "pointerup",
    (e) => {
      const d = P.pend;
      if (!d || e.__rp || e.pointerId !== d.pointerId) return;
      const go = P.on && st === P.st;
      clear();
      if (go) {
        e.stopImmediatePropagation();
        C.dispatchEvent(mk("pointerdown", d));
        C.dispatchEvent(mk("pointerup", e));
      } else e.stopImmediatePropagation();
    },
    true,
  );
  addEventListener(
    "pointercancel",
    (e) => {
      if (P.pend && e.pointerId === P.pend.pointerId) clear();
    },
    true,
  );
  addEventListener("blur", clear);
})();
