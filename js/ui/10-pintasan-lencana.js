/* ===== v21.13: kekunci pintasan & lencana tambahan di menu utama ===== */
(() => {
  const put = (o) => {
    for (const k in o) TRD[k] = o[k];
  };
  put({
    "⚙ SETTING": "⚙ SETTINGS",
    "💾 Data & Dev": "💾 Data & Dev",
    "🏆 Pencapaian": "🏆 Achievements",
    "📅 Cabaran Harian": "📅 Daily Challenge",
    "📅 Cabaran Harian ❗": "📅 Daily Challenge ❗",
    "Cabaran Harian": "Daily Challenge",
    "Pencapaian": "Achievements",
    "VERSI 22.0 • 🎄 Krismas • 🏆 Pencapaian • ♾️ Endless • 🛠️ Editor":
      "VERSION 22.0 • 🎄 Christmas • 🏆 Achievements • ♾️ Endless • 🛠️ Editor",
    "VERSI 21.9 • 🎄 Krismas • 🏆 Pencapaian • ♾️ Endless • 🛠️ Editor":
      "VERSION 21.9 • 🎄 Christmas • 🏆 Achievements • ♾️ Endless • 🛠️ Editor",
    "🏫 SEHARI HIDUP": "🏫 A DAY IN LIFE",
    "Cikgu Salmah (Mod Game Lain)": "Teacher Salmah (Another Game Mode)",
  });
  Object.keys(TRD).forEach((k) => {
    if (trFrag.indexOf(k) < 0 && /[A-Za-z]/.test(k) && (k.trim().length >= 5 || /\s/.test(k.trim()))) trFrag.push(k);
  });
  trFrag.sort((a, b) => b.length - a.length);
  {
    const q = trFrag.indexOf("⚙ SETTING");
    if (q >= 0) trFrag.splice(q, 1);
  }
  trL.clear();
  trC.clear();
  if (window.__trc) window.__trc.clear();
  addEventListener(
    "keydown",
    (e) => {
      if (st !== "menu" || e.repeat || e.ctrlKey || e.metaKey || e.altKey || window.WNOPEN) return;
      const k = e.key.toLowerCase();
      const tap = (x, y) => {
        const r = C.getBoundingClientRect(),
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
      if (k === "s") {
        e.preventDefault();
        goSehari();
      } else if (k === "c") {
        e.preventDefault();
        tap(810, 590);
      } else if (k === "w") {
        e.preventDefault();
        tap(500, 640);
      }
    },
    true,
  );
})();
