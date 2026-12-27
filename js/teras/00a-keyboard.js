/* ===== Phone / browser lama: roundRect tiada -> game freeze. Mesti paling awal ===== */
(() => {
  const rr = function (x, y, w, h, r) {
    let a = [].concat(r || 0).map((v) => (typeof v == "number" ? v : v.x || 0));
    const [tl, tr = tl, br = tl, bl = tr] = a;
    const k = Math.min(1, Math.abs(w) / (Math.max(tl + tr, bl + br) || 1), Math.abs(h) / (Math.max(tl + bl, tr + br) || 1));
    this.moveTo(x + tl * k, y);
    this.arcTo(x + w, y, x + w, y + h, tr * k);
    this.arcTo(x + w, y + h, x, y + h, br * k);
    this.arcTo(x, y + h, x, y, bl * k);
    this.arcTo(x, y, x + w, y, tl * k);
    this.closePath();
  };
  [window.CanvasRenderingContext2D, window.Path2D, window.OffscreenCanvasRenderingContext2D].forEach((c) => {
    if (c && !c.prototype.roundRect) c.prototype.roundRect = rr;
  });
})();
/* ===== v22.9: KEYBOARD SAHAJA — Tab / Shift+Tab pilih butang, Enter tekan (didaftar paling awal) ===== */
(() => {
  const KB = (window.__kb = { key: null, el: null });
  const inp = () => {
    const a = document.activeElement;
    return a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName);
  };
  /* butang HTML yang betul-betul kelihatan (tidak terlindung) */
  const domList = () =>
    [...document.querySelectorAll("button,a[href]")].filter((b) => {
      if (b.closest("#tc") || b.disabled) return false;
      const r = b.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return false;
      const cs = getComputedStyle(b);
      if (cs.visibility == "hidden" || cs.display == "none") return false;
      const x = r.left + r.width / 2,
        y = r.top + r.height / 2;
      if (x < 0 || x > innerWidth || y < 0 || y > innerHeight) return true;
      const t = document.elementFromPoint(x, y);
      return !!t && (t === b || b.contains(t));
    });
  /* butang dilukis pada kanvas */
  const cvList = () => {
    const all = (window.__bp && __bp.list) || [],
      L = all.slice(typeof st != "undefined" && st == "set" ? __bp.from || 0 : 0),
      seen = new Set(),
      out = [];
    for (const b of L) {
      if (
        b.cover ||
        seen.has(b.l) ||
        out.some((q) => Math.abs(q.cx - b.cx) < 7 && Math.abs(q.cy - b.cy) < 7 && Math.abs(q.cw - b.cw) < 7)
      )
        continue;
      const x = b.cx + b.cw / 2,
        y = b.cy + b.ch / 2;
      let top = null;
      for (let i = L.length - 1; i >= 0; i--) {
        const q = L[i];
        if (x >= q.cx && x <= q.cx + q.cw && y >= q.cy && y <= q.cy + q.ch) {
          top = q;
          break;
        }
      }
      if (top && !top.cover) {
        seen.add(b.l);
        out.push(b);
      }
    }
    return out.sort((a, b) => a.cy - b.cy || a.cx - b.cx);
  };
  const modal = () => {
    const t = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    return !!t && t.id != "c" && t !== document.body && t !== document.documentElement && !t.closest("#tc");
  };
  const clear = () => {
    if (KB.el) {
      KB.el.style.outline = KB.el.__ol || "";
      KB.el = null;
    }
    KB.key = null;
  };
  KB.clear = clear;
  const pilih = (b) => {
    clear();
    KB.el = b;
    b.__ol = b.style.outline;
    b.style.outline = "4px solid #ffeb3b";
    b.scrollIntoView({ block: "nearest" });
  };
  /* anak panah ikut arah sebenar (grid kad), bukan turutan */
  const arah = (dl, k) => {
    const c = (b) => {
        const r = b.getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height / 2];
      },
      [x, y] = c(KB.el),
      h = k == "ArrowLeft" || k == "ArrowRight",
      d = k == "ArrowRight" || k == "ArrowDown" ? 1 : -1;
    let best = null,
      m = 1e9;
    for (const b of dl) {
      if (b === KB.el) continue;
      const [a, z] = c(b),
        maju = (h ? a - x : z - y) * d;
      if (maju < 8) continue;
      const v = maju + Math.abs(h ? z - y : a - x) * (h ? 4 : 2);
      if (v < m) {
        m = v;
        best = b;
      }
    }
    return best || dl[(dl.indexOf(KB.el) + d + dl.length) % dl.length];
  };
  /* lepas menu dilukis semula (cth tab Advance), fokus kekal pada butang sama */
  const tekan = (b) => {
    const t = b.textContent,
      ds = JSON.stringify(b.dataset);
    clear();
    b.click();
    setTimeout(() => {
      if (b.isConnected) return;
      const n =
        domList().find((q) => q.textContent === t && JSON.stringify(q.dataset) === ds) ||
        domList().find((q) => JSON.stringify(q.dataset) === ds && ds != "{}");
      if (n) pilih(n);
    }, 60);
  };
  /* PC Cikgu: Shift+anak panah = seret tetingkap, Esc = tutup tetingkap; PageUp/Down = skrol menu */
  const pcKeys = (e) => {
    const pc = document.getElementById("pc");
    if (!pc || pc.style.display != "block") return false;
    const w = [...document.querySelectorAll(".pcW")].sort((a, b) => (+b.style.zIndex || 0) - (+a.style.zIndex || 0))[0];
    if (!w) return false;
    if (e.key == "Escape") {
      w.remove();
      return true;
    }
    const m = e.shiftKey && { ArrowLeft: [-30, 0], ArrowRight: [30, 0], ArrowUp: [0, -30], ArrowDown: [0, 30] }[e.key];
    if (!m) return false;
    w.style.left = Math.max(-200, Math.min(innerWidth - 60, w.offsetLeft + m[0])) + "px";
    w.style.top = Math.max(0, Math.min(innerHeight - 100, w.offsetTop + m[1])) + "px";
    return true;
  };
  const skrol = (k) => {
    const d = { PageDown: 0.8, PageUp: -0.8, End: 99, Home: -99 }[k];
    if (!d) return false;
    let t = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    while (t && !(t.scrollHeight > t.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(t).overflowY)))
      t = t.parentElement;
    if (!t) return false;
    t.scrollBy(0, d * t.clientHeight);
    return true;
  };
  const tapC = (x, y) => {
    const C = document.getElementById("c"),
      r = C.getBoundingClientRect(),
      o = {
        clientX: r.left + (x * r.width) / W,
        clientY: r.top + (y * r.height) / H,
        button: 0,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: true,
        bubbles: true,
        cancelable: true,
      },
      d = new PointerEvent("pointerdown", o),
      u = new PointerEvent("pointerup", o);
    d.__rp = u.__rp = 1;
    C.dispatchEvent(d);
    C.dispatchEvent(u);
  };
  addEventListener(
    "keydown",
    (e) => {
      if (e.__bot || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key,
        eat = () => {
          e.preventDefault();
          e.stopImmediatePropagation();
        };
      if (inp()) return;
      if (pcKeys(e) || (modal() && skrol(k))) return eat();
      const dl = domList(),
        isModal = modal(),
        playing = typeof st != "undefined" && st == "play" && !isModal && !(window.RH_OUT && window.RH_OUT());
      if (KB.el && !dl.includes(KB.el)) clear();
      const arrow = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[k];
      if (playing) return clear();
      /* menu HTML (Konsert, Lagu, Level Tambahan, PC Cikgu): Tab atau anak panah */
      if (isModal && window.CR_playing && window.CR_playing()) return;
      if (dl.length && (k == "Tab" || (isModal && arrow))) {
        eat();
        const d = k == "Tab" ? (e.shiftKey ? -1 : 1) : arrow;
        let i = dl.indexOf(KB.el);
        pilih(
          k != "Tab" && i >= 0
            ? arah(dl, k)
            : dl[i < 0 ? (d > 0 ? 0 : dl.length - 1) : (i + d + dl.length) % dl.length],
        );
        return;
      }
      if (KB.el && (k == "Enter" || k == " ")) {
        eat();
        if (!e.repeat) tekan(KB.el);
        return;
      }
      if (isModal) {
        if (k == "Enter" || k == " ") return;
        return;
      }
      /* skrin kanvas */
      if (k == "Tab") {
        const L = cvList();
        if (!L.length) return;
        eat();
        let i = L.findIndex((b) => b.l === KB.key);
        const d = e.shiftKey ? -1 : 1;
        i = i < 0 ? (d > 0 ? 0 : L.length - 1) : (i + d + L.length) % L.length;
        KB.key = L[i].l;
        return;
      }
      if (KB.key && (k == "Enter" || k == " ")) {
        const b = cvList().find((q) => q.l === KB.key);
        if (b) {
          eat();
          if (!e.repeat) {
            clear();
            tapC(b.cx + b.cw / 2, b.cy + b.ch / 2);
          }
          return;
        }
      }
      if (k != "Shift") clear();
    },
    true,
  );
  addEventListener(
    "pointerdown",
    (e) => {
      if (!e.__rp) clear();
    },
    true,
  );
  KB.list = cvList;
})();
