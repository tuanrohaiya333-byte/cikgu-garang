/* ===== Babak Khas (level 72): lagu piano = intip (sedia ada), ambien.ogg = lapisan perlahan semasa intip, kenakejar.ogg = lagu kejar ===== */
(() => {
  const LVL = 72,
    SRC = { amb: window.AUDIO_AMBIEN, chase: window.AUDIO_KEJAR },
    GN = { amb: 0.35, chase: 0.25 },
    buf = {},
    cur = { n: null, s: null, g: null };
  let loading = false;
  const chasing = () => {
    try {
      return !!(T && (T.st === "kejar" || T.st === "lari")) || !!esc;
    } catch (e) {
      return false;
    }
  };
  const own = () => {
    try {
      return lv >= LVL && (st === "play" || st === "cs");
    } catch (e) {
      return false;
    }
  };
  function load() {
    if (loading || !AC) return;
    loading = true;
    for (const k in SRC) {
      try {
        const b = atob(SRC[k].split(",")[1]),
          u = new Uint8Array(b.length);
        for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
        const p = AC.decodeAudioData(
          u.buffer,
          (d) => {
            buf[k] = d;
          },
          () => {},
        );
        if (p && p.catch) p.catch(() => {});
      } catch (e) {}
    }
  }
  function stop() {
    if (!cur.s) return;
    const s = cur.s,
      g = cur.g;
    cur.n = null;
    cur.s = null;
    cur.g = null;
    try {
      g.gain.cancelScheduledValues(AC.currentTime);
      g.gain.setTargetAtTime(0, AC.currentTime, 0.12);
      setTimeout(() => {
        try {
          s.stop();
          s.disconnect();
          g.disconnect();
        } catch (e) {}
      }, 700);
    } catch (e) {}
  }
  function play(n) {
    if (cur.n === n) {
      cur.g.gain.setTargetAtTime(GN[n] * volM, AC.currentTime, 0.1);
      return;
    }
    stop();
    if (!buf[n]) return;
    const s = AC.createBufferSource(),
      g = AC.createGain();
    s.buffer = buf[n];
    s.loop = true;
    g.gain.value = 0;
    s.connect(g);
    g.connect(MS || AC.destination);
    s.start();
    g.gain.setTargetAtTime(GN[n] * volM, AC.currentTime, 0.3);
    cur.n = n;
    cur.s = s;
    cur.g = g;
  }
  window.HM = { own, now: () => cur.n + "|" + Object.keys(buf) };
  setInterval(() => {
    try {
      if (!AC) return;
      if (!own() || !musicOn) {
        if (cur.s) stop();
        return;
      }
      load();
      play(chasing() ? "chase" : "amb");
    } catch (e) {}
  }, 100);
  /* senyapkan lagu kejar asal game dalam level ini (lagu intip sudah dikawal lagu piano) */
  const _mp = window.mPlay;
  window.mPlay = function () {
    if (own()) return;
    return _mp.apply(this, arguments);
  };
})();
