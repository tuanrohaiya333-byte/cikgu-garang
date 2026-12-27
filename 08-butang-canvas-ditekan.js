/* ===== v21.11: lukisan butang canvas semasa ditekan ===== */
(() => {
  const P = window.__bp,
    S = 0.92;
  const _rrP = rr;
  rr = function (x, y, w, h, c) {
    let m = null;
    if (w >= 40 && w <= 420 && h >= 24 && h <= 90) {
      const t = X.getTransform();
      if (!t.b && !t.c && t.a > 0 && Math.abs(t.a - t.d) < 1e-6) {
        m = { l: [x, y, w, h].join(), cx: t.a * x + t.e, cy: t.d * y + t.f, cw: t.a * w, ch: t.d * h };
        P.list.push(m);
        if (P.list.length > 120) P.list.shift();
      }
    } else if (w >= 100 && h >= 60) {
      const t = X.getTransform();
      if (!t.b && !t.c && t.a > 0 && Math.abs(t.a - t.d) < 1e-6) {
        P.list.push({ cover: 1, cx: t.a * x + t.e, cy: t.d * y + t.f, cw: t.a * w, ch: t.d * h });
        if (P.list.length > 120) P.list.shift();
      }
    }
    if (m && P.on && P.b === m.l) {
      X.save();
      const cx = x + w / 2,
        cy = y + h / 2;
      X.translate(cx, cy);
      X.scale(S, S);
      X.translate(-cx, -cy);
      const r = _rrP(x, y, w, h, c);
      X.fillStyle = "rgba(255,255,255,.2)";
      X.beginPath();
      rrp(x, y, w, h, Math.min(12, h / 3));
      X.fill();
      X.restore();
      P.cur = [x, y, w, h];
      return r;
    }
    return _rrP(x, y, w, h, c);
  };
  /* teks/ikon di dalam butang yang ditekan turut mengecil */
  ["fillText", "strokeText"].forEach((n) => {
    const o = _cp[n];
    _cp[n] = function (t, x, y) {
      const q = P.cur;
      if (P.on && q && this === X && x >= q[0] - 2 && x <= q[0] + q[2] + 2 && y >= q[1] - 2 && y <= q[1] + q[3] + 2) {
        this.save();
        const cx = q[0] + q[2] / 2,
          cy = q[1] + q[3] / 2;
        this.translate(cx, cy);
        this.scale(S, S);
        this.translate(-cx, -cy);
        const r = o.apply(this, arguments);
        this.restore();
        return r;
      }
      return arguments.length > 3 ? o.call(this, t, x, y, arguments[3]) : o.call(this, t, x, y);
    };
  });
  const _fl = frame;
  frame = function () {
    P.list.length = 0;
    P.cur = null;
    return _fl.apply(this, arguments);
  };
  const css = document.createElement("style");
  css.textContent = `
button,[role=button]{transition:scale .12s ease,filter .12s ease,transform .15s ease,background .15s,box-shadow .15s;-webkit-tap-highlight-color:transparent}
button:active:not(:disabled),[role=button]:active{scale:.93;filter:brightness(1.22)}
#xt .xc:active{transform:none;scale:.94;filter:brightness(1.2)}
#xt .xb:active{transform:none}`;
  document.head.append(css);
})();
