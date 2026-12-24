/* ===== v21.12: KOD CHEAT di Data & Dev ===== */
(() => {
  const CH = {
    "bukasemua": [
      "🔓 Semua level dibuka",
      () => {
        DEV.on = 1;
        DEV.unl = 1;
      },
    ],
    "unlock": "bukasemua",
    "tuhan": [
      "🛡 Mod Tuhan HIDUP (tangkapan diabaikan)",
      () => {
        DEV.on = 1;
        DEV.god = 1;
      },
    ],
    "god": "tuhan",
    "bintang": [
      "🪙 Semua level 10000 🪙 & item kedai dibuka",
      () => {
        datStars();
      },
    ],
    "stars": "bintang",
    "cikgugarang": [
      "👑 CHEAT PENUH: buka semua level + Mod Tuhan + semua coins",
      () => {
        DEV.on = 1;
        DEV.unl = 1;
        DEV.god = 1;
        datStars();
      },
    ],
    "normal": [
      "♻ Cheat dimatikan (buka semua level & Mod Tuhan MATI)",
      () => {
        DEV.unl = 0;
        DEV.god = 0;
      },
    ],
    "halimunan": [
      "👻 Halimunan 60 saat",
      () => {
        pl.iv = 60;
      },
      1,
    ],
    "menang": [
      "✅ Menang segera",
      () => {
        st = "play";
        winG();
      },
      1,
    ],
    "jam": [
      "⏰ +3 Jam Loceng",
      () => {
        pl.gd.push("jam", "jam", "jam");
      },
      1,
    ],
  };
  const res = (k) => {
    let v = CH[k];
    if (typeof v === "string") v = CH[v];
    return v;
  };
  const bantuan = () => {
    DV = {
      t: "🔑 Senarai Kod Cheat",
      l: dwr([
        'Tekan "🔑 Kod Cheat" lalu tampal kod. Boleh letak beberapa kod sekali gus (asingkan dengan ruang atau koma).',
        "",
        "  bukasemua / unlock   → buka semua level",
        "  tuhan / god          → Mod Tuhan (tangkapan diabaikan)",
        "  bintang / stars      → semua level 10000 🪙 & semua item kedai",
        "  cikgugarang          → semua cheat di atas sekali gus",
        "  normal               → matikan buka-semua-level & Mod Tuhan",
        "",
        "Hanya semasa bermain (buka Setting dari menu Jeda):",
        "  halimunan            → halimunan 60 saat",
        "  menang               → menang segera",
        "  jam                  → +3 Jam Loceng",
        "",
        "  senarai              → papar senarai ini",
      ]),
      o: 0,
    };
  };
  function cheatKod() {
    const t = prompt('Tampal kod cheat di sini:\n(taip "senarai" untuk lihat semua kod)');
    if (t == null) return;
    const ks = t
      .toLowerCase()
      .split(/[\s,;]+/)
      .filter(Boolean);
    if (!ks.length) return;
    if (ks.includes("senarai") || ks.includes("help")) {
      bantuan();
      return;
    }
    let ok = 0,
      bad = [],
      msg = "";
    ks.forEach((k) => {
      const c = res(k);
      if (!c) {
        bad.push(k);
        return;
      }
      if (c[2] && !datCtx()) {
        msg = '🔒 Kod "' + k + '" hanya boleh semasa bermain';
        return;
      }
      c[1]();
      ok++;
      msg = c[0];
    });
    dsv();
    try {
      sv();
    } catch (e) {}
    if (ok > 1) msg = "✅ " + ok + " kod cheat berjaya digunakan";
    if (ok) {
      tone(880, 0.15, "triangle", 0.2);
      dm(msg + (bad.length ? "  (kod salah: " + bad.join(", ") + ")" : ""));
    } else {
      tone(120, 0.15, "square", 0.1);
      dm(msg || "⚠ Kod cheat tidak sah: " + bad.join(", "));
    }
  }
  const _di = datItems;
  datItems = function () {
    const a = _di();
    a.push({ l: "🔑 Kod Cheat (tampal kod)", fn: cheatKod, x: 262, y: 617, w: 330, h: 36, en: 1, c: "#b8860b" });
    return a;
  };
  Object.assign(TRD, {
    "🔑 Kod Cheat (tampal kod)": "🔑 Cheat Code (paste code)",
    "⚠ Kod cheat tidak sah: ": "⚠ Invalid cheat code: ",
    "🔓 Semua level dibuka": "🔓 All levels unlocked",
    "🛡 Mod Tuhan HIDUP (tangkapan diabaikan)": "🛡 God Mode ON (catches ignored)",
    "👑 CHEAT PENUH: buka semua level + Mod Tuhan + semua coins":
      "👑 FULL CHEAT: all levels unlocked + God Mode + all coins",
    "♻ Cheat dimatikan (buka semua level & Mod Tuhan MATI)": "♻ Cheats turned off (unlock-all & God Mode OFF)",
    "🧑‍💻 Mod Developer DIHIDUPKAN": "🧑‍💻 Developer Mode ON",
    "👻 Halimunan 60 saat": "👻 Invisible for 60 sec",
    "✅ Menang segera": "✅ Instant win",
    "⏰ +3 Jam Loceng": "⏰ +3 Alarm Clocks",
    "🔑 Senarai Kod Cheat": "🔑 Cheat Code List",
    'Tekan "🔑 Kod Cheat" lalu tampal kod. Boleh letak beberapa kod sekali gus (asingkan dengan ruang atau koma).':
      'Press "🔑 Cheat Code" and paste a code. You can enter several codes at once (separate with spaces or commas).',
    "  bukasemua / unlock   → buka semua level": "  bukasemua / unlock   → unlock all levels",
    "  tuhan / god          → Mod Tuhan (tangkapan diabaikan)": "  tuhan / god          → God Mode (catches ignored)",
    "  bintang / stars      → semua level 10000 🪙 & semua item kedai":
      "  bintang / stars      → 10000 🪙 on every level & all shop items",
    "  cikgugarang          → semua cheat di atas sekali gus": "  cikgugarang          → all cheats above at once",
    "  normal               → matikan buka-semua-level & Mod Tuhan":
      "  normal               → turn off unlock-all & God Mode",
    "  pcgdev               → hidupkan Mod Developer": "  pcgdev               → turn on Developer Mode",
    "Hanya semasa bermain (buka Setting dari menu Jeda):": "Only while playing (open Settings from the Pause menu):",
    "  halimunan            → halimunan 60 saat": "  halimunan            → invisible for 60 sec",
    "  menang               → menang segera": "  menang               → instant win",
    "  jam                  → +3 Jam Loceng": "  jam                  → +3 Alarm Clocks",
    "  senarai              → papar senarai ini": "  senarai              → show this list",
  });
  Object.keys(TRD).forEach((k) => {
    if (/\s/.test(k.trim()) && trFrag.indexOf(k) < 0) trFrag.push(k);
  });
  trFrag.sort((a, b) => b.length - a.length);
  trL.clear();
  trC.clear();
})();

/* ===== Mod Developer rahsia ===== */
(() => {
  const _d = datItems;
  datItems = function () {
    const a = _d();
    if (!DEV.on) return a.filter((q) => q.x < 440 && !q.l.startsWith("🔑"));
    a.push({
      l: "⏭ Lompat ke Level",
      x: 605,
      y: 617,
      w: 250,
      h: 36,
      en: 1,
      c: "#00695c",
      fn: () => {
        if (datCtx() || setRet == "pause") {
          dm("⚠ Guna dari Menu Utama");
          return;
        }
        const n = parseInt(prompt("Nombor level (1-" + LV.length + "):"), 10);
        if (n >= 1 && n <= LV.length) {
          if (typeof startLevel == "function") startLevel(n - 1);
          else {
            lv = n - 1;
            reset();
            st = "brief";
          }
        }
      },
    });
    return a;
  };
  let n = 0,
    last = 0;
  C.addEventListener("pointerdown", (e) => {
    if (st != "dat" || DV || DEV.on) return;
    const r = C.getBoundingClientRect(),
      x = ((e.clientX - r.left) * W) / r.width,
      y = ((e.clientY - r.top) * H) / r.height;
    if (Math.abs(x - W / 2) > 200 || y < 35 || y > 90) return;
    n = e.timeStamp - last < 1500 ? n + 1 : 1;
    last = e.timeStamp;
    if (n >= 7) {
      n = 0;
      datDevOn();
    }
  });
})();
