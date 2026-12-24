/* ===== MUZIK LATAR BABAK KHAS: PIANO BERHANTU (masa intip sahaja) ===== */
(() => {
  const LVL = 72,
    VOL = 0.22,
    B64 = window.AUDIO_PIANO;
  let buf = null,
    loading = false,
    src = null,
    g = null,
    t0 = 0,
    off = 0;
  /* sama logik dengan mTick: intip = bukan kejar / lari / esc */
  const intip = () => {
    try {
      return (
        (st === "play" || st === "cs") && lv >= LVL && musicOn && !(T && (T.st === "kejar" || T.st === "lari")) && !esc
      );
    } catch (e) {
      return false;
    }
  };
  window.PCG_PBGM = () => !!buf && intip();
  function muat() {
    if (loading || buf || !AC) return;
    loading = true;
    try {
      const bin = atob(B64),
        u = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      const ok = (b) => {
          buf = b;
          loading = false;
        },
        gagal = () => {
          loading = false;
        };
      const p = AC.decodeAudioData(u.buffer, ok, gagal);
      if (p && p.catch) p.catch(gagal);
    } catch (e) {
      loading = false;
    }
  }
  function henti() {
    if (!src) return;
    const s = src,
      gg = g;
    src = null;
    g = null;
    try {
      off = (((AC.currentTime - t0) % buf.duration) + buf.duration) % buf.duration;
      gg.gain.cancelScheduledValues(AC.currentTime);
      gg.gain.setTargetAtTime(0, AC.currentTime, 0.06);
      setTimeout(() => {
        try {
          s.stop();
          s.disconnect();
          gg.disconnect();
        } catch (e) {}
      }, 400);
    } catch (e) {}
  }
  function main() {
    g = AC.createGain();
    g.gain.value = 0;
    g.connect(MS || AC.destination);
    src = AC.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.connect(g);
    src.start(0, off % buf.duration);
    t0 = AC.currentTime - (off % buf.duration);
    g.gain.setTargetAtTime(VOL * volM, AC.currentTime, 0.15);
  }
  /* paksa lagu mula dari 0:00 setiap kali level bermula/diulang */
  window.PCG_PBGM0 = () => {
    off = 0;
    if (src) {
      const s = src,
        gg = g;
      src = null;
      g = null;
      try {
        gg.gain.cancelScheduledValues(AC.currentTime);
        gg.gain.setTargetAtTime(0, AC.currentTime, 0.02);
        setTimeout(() => {
          try {
            s.stop();
            s.disconnect();
            gg.disconnect();
          } catch (e) {}
        }, 150);
      } catch (e) {}
    }
  };
  setInterval(() => {
    try {
      if (!AC) return;
      if (lv >= LVL && (st === "play" || st === "cs") && !buf) muat();
      const a = window.PCG_PBGM();
      if (a && !src) main();
      else if (!a && src) henti();
      else if (a && g) g.gain.setTargetAtTime(VOL * volM, AC.currentTime, 0.1);
    } catch (e) {}
  }, 100);
  /* senyapkan muzik asal game bila lagu piano sedang berbunyi */
  const _p = window.mPlay;
  window.mPlay = function () {
    if (window.PCG_PBGM()) return;
    return _p.apply(this, arguments);
  };
})();
