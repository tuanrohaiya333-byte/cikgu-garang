/* ===== BOT: PEREKOD & PEMAIN SEMULA (blok awal: tangkap input) ===== */
const _R = Math.random,
  B = { mode: "", live: false, q: [], mt: 0, msg: "", mem: {}, fresh: false };
["keydown", "keyup"].forEach((n) =>
  addEventListener(
    n,
    (e) => {
      if (e.__bot) return;
      const k = (e.key || "").toLowerCase();
      if (B.mode == "play") {
        if (n == "keydown" && k == "escape") {
          B.stop("Bot dihentikan");
          return;
        }
        e.stopImmediatePropagation();
        e.preventDefault();
        return;
      }
      if (n == "keydown" && st == "win" && !B.mode && !e.repeat && (k == "y" || k == "u") && lv != 61) {
        e.stopImmediatePropagation();
        e.preventDefault();
        k == "y" ? B.play(lv) : B.save(lv);
        return;
      }
      if (B.live && st == "play") B.q.push([n == "keydown" ? "kd" : "ku", e.key, e.shiftKey ? 1 : 0, e.repeat ? 1 : 0]);
    },
    true,
  ),
);
["pointerdown", "pointerup"].forEach((n) =>
  addEventListener(
    n,
    (e) => {
      if (e.__bot) return;
      const t = e.target,
        b = t && t.closest ? t.closest("#tc button") : null,
        cv = t && t.id == "c" ? t : null;
      if (B.mode == "play") {
        if (b && b.dataset.k == "FS") return;
        if (cv || b) {
          e.stopImmediatePropagation();
          e.preventDefault();
        }
        return;
      }
      if (n == "pointerdown" && cv && B.uiClick(e)) {
        e.stopImmediatePropagation();
        e.preventDefault();
        return;
      }
      if (B.live && st == "play") {
        if (cv) {
          const r = cv.getBoundingClientRect();
          B.q.push([
            n == "pointerdown" ? "cd" : "cu",
            (e.clientX - r.left) / r.width,
            (e.clientY - r.top) / r.height,
            e.button,
            e.pointerType,
          ]);
        } else if (b && b.dataset.k != "FS") B.q.push([n == "pointerdown" ? "bd" : "bu", b.dataset.k]);
      }
    },
    true,
  ),
);

const $ = (id) => document.getElementById(id),
  C = $("c"),
  W = 1000,
  H = 700;
let X = C.getContext("2d", { alpha: false }); /* let: cache lantai tukar sasaran lukisan sementara */
C.width = W;
C.height = H;
var ALT = 0;
const XM = () => (lv >= 38 && lv <= 40) || lv == 70 || lv == 71;
const D = Math.hypot,
  cl = (v, a, b) => Math.max(a, Math.min(b, v)),
  ad = (a, b) => {
    let d = a - b;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    return d;
  };
/* ===== AUDIO ===== */
let AC,
  MG,
  MUG,
  muted = false,
  musicOn = true,
  mNext = 0,
  mStep = 0,
  mMode = 0,
  mNB;
function ia() {
  if (!AC) {
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      MG = AC.createGain();
      MG.gain.value = 0.5 * volS;
      MS = AC.createDynamicsCompressor();
      MS.threshold.value = -14;
      MS.knee.value = 20;
      MS.ratio.value = 8;
      MS.attack.value = 0.003;
      MS.release.value = 0.2;
      /* penguat akhir: kuatkan semua bunyi & lagu (ubah 2 kalau nak lagi/kurang) */
      const kuat = AC.createGain();
      kuat.gain.value = 2;
      MS.connect(kuat);
      kuat.connect(AC.destination);
      AMBG = AC.createGain();
      AMBG.gain.value = volS;
      AMBG.connect(MS);
      MG.connect(MS);
      MUG = AC.createGain();
      MUG.gain.value = 0;
      MUG.connect(MS);
    } catch (e) {}
  }
  if (AC && AC.state == "suspended") AC.resume();
}
function tone(f, d, ty = "sine", v = 0.2, f2) {
  if (!AC || muted) return;
  const t = AC.currentTime,
    o = AC.createOscillator(),
    g = AC.createGain();
  o.type = ty;
  o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g);
  g.connect(MG);
  o.start(t);
  o.stop(t + d);
}
function nz(d, v, fr) {
  if (!AC || muted) return;
  const n = (AC.sampleRate * d) | 0,
    b = AC.createBuffer(1, n, AC.sampleRate),
    a = b.getChannelData(0);
  for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1;
  const s = AC.createBufferSource(),
    f = AC.createBiquadFilter(),
    g = AC.createGain();
  s.buffer = b;
  f.type = "lowpass";
  f.frequency.value = fr;
  g.gain.setValueAtTime(v, AC.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + d);
  s.connect(f);
  f.connect(g);
  g.connect(MG);
  s.start();
}
const scream = () => {
  tone(950, 0.9, "sawtooth", 0.16, 300);
  tone(1300, 0.7, "square", 0.06, 500);
  setTimeout(() => tone(200, 0.3, "triangle", 0.2, 700), 250);
};
const NOTES = [110, 130.8, 164.8, 146.8, 98, 123.5, 82.4];
let mi = 0;
setInterval(() => {
  if (st != "play" || musicOn) return;
  tone(NOTES[mi % 7], 1.3, "triangle", 0.07);
  if (mi % 3 == 2) tone(NOTES[(mi * 5) % 7] * 4, 0.4, "sine", 0.015);
  mi++;
}, 650);
/* ===== V7: MUZIK LATAR 8-BIT (Web Audio chiptune) ===== */
const m2f = (n) => 440 * Math.pow(2, (n - 69) / 12);
function mN(f, t, d, ty, v) {
  const o = AC.createOscillator(),
    g = AC.createGain();
  o.type = ty;
  o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g);
  g.connect(MUG);
  o.start(t);
  o.stop(t + d + 0.02);
}
function mH(t, d, v) {
  if (!mNB) {
    const n = (AC.sampleRate * 0.2) | 0;
    mNB = AC.createBuffer(1, n, AC.sampleRate);
    const a = mNB.getChannelData(0);
    for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1;
  }
  const s = AC.createBufferSource(),
    f = AC.createBiquadFilter(),
    g = AC.createGain();
  s.buffer = mNB;
  f.type = "highpass";
  f.frequency.value = 6000;
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + d);
  s.connect(f);
  f.connect(g);
  g.connect(MUG);
  s.start(t);
  s.stop(t + d);
}
function mK(t) {
  const o = AC.createOscillator(),
    g = AC.createGain();
  o.frequency.setValueAtTime(150, t);
  o.frequency.exponentialRampToValueAtTime(40, t + 0.12);
  g.gain.setValueAtTime(0.7, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
  o.connect(g);
  g.connect(MUG);
  o.start(t);
  o.stop(t + 0.15);
}
const BS = [0, 3, 6, 8, 11, 14],
  BO = [0, 7, 12, 0, 7, 12],
  LS = [0, 1, 2, 1, 2, 1, 0, 1],
  AR = [0, 1, 2, 1, 0, 2, 1, 2, 0, 1, 2, 1, 2, 1, 2, 1];
function mPlay(md, s, t) {
  const b = (s >> 4) & 3,
    q = s & 15;
  if (!md) {
    const r = [36, 33, 29, 31][b],
      c = b == 1 ? [0, 3, 7] : [0, 4, 7],
      i = BS.indexOf(q);
    if (i >= 0) mN(m2f(r + BO[i]), t, 0.16, "triangle", 0.5);
    if (!(q & 1)) mN(m2f(r + 24 + c[LS[q >> 1] % 3]), t, 0.09, "square", 0.07);
    if (q == 4 || q == 12) mH(t, 0.04, 0.03);
  } else {
    const r = [33, 29, 31, 28][b],
      c = b ? [0, 4, 7] : [0, 3, 7];
    if (q % 4 == 0) mK(t);
    if (q & 1) mH(t, 0.03, 0.07);
    if (q == 4 || q == 12) mH(t, 0.1, 0.18);
    mN(m2f(r + (q & 1 ? 12 : 0)), t, 0.08, "sawtooth", 0.2);
    mN(m2f(r + 36 + c[AR[q]] + (q > 7 ? 12 : 0)), t, 0.07, "square", 0.09);
  }
}
function mTick() {
  if (!AC || !MUG) return;
  try {
    if (ENG.on && st == "win" && lv == 61) {
      engTick();
      return;
    }
    const mm = MN(),
      on = musicOn && (st == "play" || mm),
      now = AC.currentTime;
    MUG.gain.setTargetAtTime(on ? 0.28 * volM : 0, now, 0.08);
    if (!on) {
      mNext = 0;
      return;
    }
    const md = mm ? 2 : T.st == "kejar" || T.st == "lari" || esc ? 1 : 0;
    if (md != mMode) {
      mMode = md;
      mStep = 0;
      mNext = 0;
    }
    if (mNext < now) mNext = now + 0.06;
    while (mNext < now + 0.25) {
      if (md == 2) {
        mnPlay(mStep, mNext);
        mNext += 0.14;
      } else {
        mPlay(mMode, mStep, mNext);
        mNext += mMode ? 0.089 : 0.144;
      }
      mStep++;
    }
  } catch (e) {}
}
setInterval(mTick, 60);
