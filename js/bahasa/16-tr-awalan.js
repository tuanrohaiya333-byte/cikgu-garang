/* ===== v24.1: terjemahan teks bercampur ===== 
   Betulkan teks yang bercantum dengan penanda di depan ("⬜ Ambil ...", "✅ ...", "📋 ...") atau dengan pemisah
   ("Babak Khas: Level 2: Cereal Kejutan"). Dahulu jatuh ke terjemahan perkataan sahaja dan jadi separuh BM separuh English.
   Sekarang: cari padanan tepat bagi bahagian dalam teks, baru guna cara lama. */
(() => {
  if (typeof tr != "function" || typeof TRD == "undefined") return;
  /* tambahan v24.1: teks yang terlepas (TRD + serpihan untuk teks bercantum) */
  const EXTRA = {
  "⚙ Auto-prestasi: kesan visual dikurangkan (": "⚙ Auto-performance: visual effects reduced (",
  "Jom! ": "Let's go! ",
  "Ambil paku": "Take the nails",
  "Jom! Ambil paku 📌": "Let's go! Take the nails 📌",
  "Mod Khas": "Special Mode",
  "Rumah Cikgu Salmah": "Teacher Salmah's House",
  "R: Ulang  |  Esc: Pilih Level": "R: Retry  |  Esc: Select Level",
  "Guru ganti: Cikgu Zaleha. Dia LAGI garang!": "Substitute teacher: Teacher Zaleha. She's EVEN stricter!",
  "Awas: ": "Warning: ",
  " pengawal": " guards",
  " murid": " students",
  "Dibeli: ": "Bought: ",
  " dijumpai!": " found!",
  "Bunga Api": "Fireworks",
  "Perangkap Tikus": "Mousetrap",
  "Pintu Piramid": "Pyramid Door",
  "PVZ2 BOOTLEG REMIX: Intip & Kejar": "PVZ2 BOOTLEG REMIX: Sneak & Chase",
  "EXTENDED PVZ2 BOOTLEG REMIX: Intip & Kejar": "EXTENDED PVZ2 BOOTLEG REMIX: Sneak & Chase",
  "Padang pasir Mesir: marimba, dram tangan & stab brass zombi": "Egyptian desert: marimba, hand drums & zombie brass stabs",
  "Ambien Seram": "Spooky Ambience",
  "Gema": "Echo",
  "Detik Hening": "Silent Moment",
  "Denyut": "Pulse",
  "Pusaran ⬆": "Whirl ⬆",
  "Hening": "Silence",
  "Outro Gema": "Echo Outro",
  "Debu Berterbangan ⬆": "Flying Dust ⬆",
  "Zombi Mara!": "Zombies Attack!",
  "Nyanyian": "Chant",
  "Pesta Jingle": "Festival Jingle",
  "Arked": "Arcade",
  "Pesta Menu ⬆": "Festival Menu ⬆",
  "SEMPURNA!": "PERFECT!",
  "Nama:": "Name:",
  "🔒 Kod \"": "🔒 Code \"",
  "Nombor level (1-": "Level number (1-",
  "jom!": "let's go!",
  "tunggu aku la": "wait for me",
  "kau jalan dulu": "you go first",
  "bzz... eh hai": "bzz... oh hi",
  "CIKGU!!": "TEACHER!!",
  "lari weh!!": "run!!",
  "aku tak kenal kau 🏃": "I don't know you 🏃",
  "pagar pagar!!": "gate gate!!",
  "cepat!! 💨": "hurry!! 💨",
  "HAHAHA kena 🤣": "HAHAHA got you 🤣",
  "padu la kau": "nice one, you",
  "🪰 Lalat_Buah07": "🪰 FruitFly07",
  "HURU-HARA DIMENSI": "CHAOS DIMENSION",
  "Dunia Cikgu Salmah dah jadi kucar-kacir!": "Teacher Salmah's world has turned upside down!",
  "HURU-HARA SELESAI!": "CHAOS COMPLETE!",
  "KANTOI!": "BUSTED!",
  "AKU PENCEN LA MACAM NI!!": "I'M RETIRING AFTER THIS!!",
  "💾 Level tersimpan:": "💾 Level saved:",
  "🆕 Apa Baru? (v": "🆕 What's New? (v",
  "Rumah Cikgu Salmah — Babak Khas 1": "Teacher Salmah's House — Special Chapter 1",
  "Babak Khas 1": "Special Chapter 1",
  "Rumah Cikgu Salmah — Babak Khas 2": "Teacher Salmah's House — Special Chapter 2",
  "Babak Khas 2": "Special Chapter 2",
  "Rumah Cikgu Salmah — Babak Khas 3": "Teacher Salmah's House — Special Chapter 3",
  "Babak Khas 3": "Special Chapter 3",
  "Rumah Cikgu Salmah — Babak Khas 4": "Teacher Salmah's House — Special Chapter 4",
  "Babak Khas 4": "Special Chapter 4",
  "Rumah Cikgu Salmah — Babak Khas 5": "Teacher Salmah's House — Special Chapter 5",
  "Babak Khas 5": "Special Chapter 5",
  "Rumah Cikgu Salmah — Babak Khas 6": "Teacher Salmah's House — Special Chapter 6",
  "Babak Khas 6": "Special Chapter 6",
  "Rumah Cikgu Salmah — Babak Khas 7": "Teacher Salmah's House — Special Chapter 7",
  "Babak Khas 7": "Special Chapter 7",
  "Rumah Cikgu Salmah — Babak Khas 8": "Teacher Salmah's House — Special Chapter 8",
  "Babak Khas 8": "Special Chapter 8",
  "Rumah Cikgu Salmah — Babak Khas 9": "Teacher Salmah's House — Special Chapter 9",
  "Babak Khas 9": "Special Chapter 9",
  "Rumah Cikgu Salmah — Babak Khas 10": "Teacher Salmah's House — Special Chapter 10",
  "Babak Khas 10": "Special Chapter 10",
  "Rumah Cikgu Salmah — Babak Khas 11": "Teacher Salmah's House — Special Chapter 11",
  "Babak Khas 11": "Special Chapter 11",
  "Rumah Cikgu Salmah — Babak Khas 12": "Teacher Salmah's House — Special Chapter 12",
  "Babak Khas 12": "Special Chapter 12",
  "Rumah Cikgu Salmah — Babak Khas 13": "Teacher Salmah's House — Special Chapter 13",
  "Babak Khas 13": "Special Chapter 13",
  "Rumah Cikgu Salmah — Babak Khas 14": "Teacher Salmah's House — Special Chapter 14",
  "Babak Khas 14": "Special Chapter 14",
  "Rumah Cikgu Salmah — Babak Khas 15": "Teacher Salmah's House — Special Chapter 15",
  "Babak Khas 15": "Special Chapter 15",
  "Rumah Cikgu Salmah — Tutorial": "Teacher Salmah's House — Tutorial"
};
  for (let n = 1; n <= 20; n++) EXTRA["Babak Khas: Level " + n] = "Special Chapter: Level " + n;
  Object.keys(EXTRA).forEach((k) => {
    if (!(k in TRD)) TRD[k] = EXTRA[k];
    if (typeof trFrag != "undefined" && /[A-Za-z]/.test(k) && trFrag.indexOf(k) < 0 && (k.trim().length >= 5 || /\s/.test(k.trim()))) trFrag.push(k);
  });
  if (typeof trFrag != "undefined") trFrag.sort((a, b) => b.length - a.length);
  try { trC.clear(); if (window.__trc) window.__trc.clear(); } catch (e) {}
  const _tr = tr;
  const has = (s) => Object.prototype.hasOwnProperty.call(TRD, s);
  const SEP = [": ", " — ", " • ", " - "];
  const cache = new Map();
  const PRE = /^([^\p{L}\p{N}]+)(.+)$/su;
  /* X: kembalikan [teks, ok]. ok = ada bahagian yang padan tepat dengan TRD (hanya ketika itu hasilnya menggantikan cara lama) */
  function X(s, d) {
    if (has(s)) return [_tr(s), true];
    if (d > 4 || s.length < 4) return [_tr(s), false];
    const m = s.match(PRE);
    if (m && /\p{L}/u.test(m[2])) {
      if (has(m[2])) return [m[1] + _tr(m[2]), true];
      const r = X(m[2], d + 1);
      if (r[1]) return [m[1] + r[0], true];
    }
    for (const sep of SEP) {
      if (!s.includes(sep)) continue;
      const p = s.split(sep);
      for (let i = p.length; i >= 1; i--) {
        const a = p.slice(0, i).join(sep);
        if (has(a)) {
          const rest = i < p.length ? X(p.slice(i).join(sep), d + 1)[0] : "";
          return [_tr(a) + (i < p.length ? sep + rest : ""), true];
        }
      }
      if (p.some((q) => has(q))) return [p.map((q) => X(q, d + 1)[0]).join(sep), true];
    }
    return [_tr(s), false];
  }
  tr = function (s) {
    if (typeof s != "string" || typeof LANG == "undefined" || LANG !== "en") return _tr.apply(this, arguments);
    let r = cache.get(s);
    if (r === undefined) {
      const x = X(s, 0);
      r = x[1] ? x[0] : _tr(s);
      if (cache.size > 5000) cache.clear();
      cache.set(s, r);
    }
    return r;
  };
  window.__trAwalan = () => cache.clear();
})();
