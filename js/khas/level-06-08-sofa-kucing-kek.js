/* ===== BABAK KHAS: LEVEL 6-8 — SOFA BERPAKU, SANGKAR KUCING, KEK BUNGA API (level 77-79) ===== */
(() => {
  const F1 = (n) => () => zk(n),
    F2 = (n) => () => RH2.F.find((o) => o.n == n),
    CAGE = { x: 128, y: 292 },
    CAGER = () => ({ x: CAGE.x - 22, y: CAGE.y - 18, w: 44, h: 36 });
  const E = (t, x, y, z) => {
    X.font = z + "px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    X.fillText(t, x, y);
  };
  let A = null,
    go = false,
    eat = 0,
    cat = null,
    door = false,
    cloth = false,
    spider = false;
  const L = {
    77: {
      n: "Sofa Berpaku",
      ic: "📌",
      fc: "😌",
      txt: "ADUHHH!! PUNGGUNG CIKGU KENA PAKU!! 📌😭",
      em: "😭",
      story:
        "Cikgu Salmah nak minum teh sambil berehat atas sofa di tengah dua tangga. Jom letak paku dan tutup dengan kain!",
      obj: "Ambil PAKU (Rak Permainan) → ambil KAIN (Almari Bilik 2) → letak paku atas sofa → tutup dengan kain → sorok & tunggu!",
      steps: [
        { l: "Ambil paku", ic: "📌", fl: 0, r: F1("Rak Permainan"), f: () => zp("Kotak Paku", "📌") },
        { l: "Ambil kain", ic: "🧣", fl: 0, r: F1("Almari Bilik 2"), f: () => zp("Kain Alas", "🧣") },
        {
          l: "Letak paku atas sofa",
          ic: "📌",
          fl: 0,
          r: F1("Sofa L Ruang Tamu"),
          f: () => {
            tone(300, 0.2, "square", 0.15, 500);
            toast("Paku dah siap! Tutup dengan kain 🧣");
          },
        },
        {
          l: "Tutup paku dengan kain",
          ic: "🧣",
          fl: 0,
          r: F1("Sofa L Ruang Tamu"),
          f: () => {
            zr();
            cloth = true;
            toast("Siap! Sorok (Q), Cikgu datang minum teh 🤫");
          },
        },
      ],
      at: { x: 480, y: 115, fl: 0 },
      end: { x: 483, y: 152 },
      wait: 30,
      stand: { x: 458, y: 330 },
      need: 2.2,
      doing: "Cikgu bawa teh ke sofa... 🍵",
      wt: "Tunggu Cikgu duduk di sofa 🍵",
      win: "Cikgu Salmah dah kena paku!",
      cs: [
        { say: "Hmm, sedapnya kalau minum teh petang-petang ni. ☕" },
        { say: "Air dah masak. Masukkan uncang teh..." },
        { say: "Gula dua sudu. Kacau sikit-sikit... 🥄" },
        { say: "Jap, biar teh sejuk dulu. Lepas tu cikgu duduk kat sofa! 🛋️" },
      ],
    },
    78: {
      n: "Kucing Terlepas",
      ic: "🐱",
      fc: "😊",
      txt: "OREN!! KUCING CIKGU LARI KELUAR RUMAH!! BALIK SINI!! 🐱😱",
      em: "😱",
      story:
        "Si Oren, kucing kesayangan Cikgu Salmah, ada dalam sangkar di Bilik Seksa. Cari kunci dan buka sangkar tu!",
      obj: "Ambil KUNCI (Meja Solek, Bilik Cikgu Salmah T2) → buka sangkar di Bilik Seksa (T2) → tengok Si Oren lari keluar!",
      steps: [
        { l: "Ambil kunci sangkar", ic: "🔑", fl: 1, r: F2("Meja Solek Cikgu"), f: () => zp("Kunci Sangkar", "🔑") },
        {
          l: "Buka sangkar kucing",
          ic: "🔓",
          fl: 1,
          r: CAGER,
          f: () => {
            zr();
            cat = {
              x: CAGE.x,
              y: CAGE.y + 28,
              fl: 1,
              pth: [],
              roam: [
                [190, 290],
                [110, 330],
                [240, 300],
              ],
              i: 0,
            };
            tone(900, 0.3, "triangle", 0.2, 500);
            toast("Sangkar terbuka! Si Oren merayau... 🐱 Meow!");
          },
        },
      ],
      at: { x: 150, y: 330, fl: 1 },
      end: { x: 483, y: 152 },
      wait: 30,
      stand: { x: 480, y: 590 },
      need: 1,
      doing: "Cikgu nampak sesuatu kat pintu... 👀",
      wt: "Tunggu Si Oren keluar rumah 🐾",
      win: "Si Oren dah lari keluar rumah!",
      cs: [
        { say: "Oren sayang, meh makan. Cikgu letak ikan sikit. 🐟" },
        { say: "Kamu duduk diam dalam sangkar tu ya. Semalam dah koyak langsir cikgu!" },
        { say: "Kunci sangkar cikgu simpan kat bilik. Jangan nakal! 🔑" },
        { say: "Cikgu turun bawah dulu. Bye Oren! 👋" },
      ],
    },
    79: {
      n: "Kek Bunga Api",
      ic: "🎂",
      fc: "🥳",
      txt: "KEK HARI JADI AKU MELETUP!! SIAPA TUKAR LILIN NI?! 🎆😱",
      em: "😱",
      story: "Hari ni hari jadi Cikgu Salmah! Dia dah siapkan kek di dapur. Tukar lilin tu dengan bunga api!",
      obj: "Ambil BUNGA API (Rak Fail, Ofis Rumah T2) → tukar lilin atas kek di Meja Dapur → sorok & tunggu!",
      steps: [
        { l: "Ambil bunga api", ic: "🎆", fl: 1, r: F2("Rak Fail Ofis"), f: () => zp("Bunga Api", "🎆") },
        {
          l: "Tukar lilin dengan bunga api",
          ic: "🎂",
          fl: 0,
          r: F1("Meja Dapur"),
          f: () => {
            zr();
            cloth = true;
            tone(500, 0.2, "triangle", 0.2, 900);
            toast("Lilin dah jadi bunga api! Sorok cepat 🤫");
          },
        },
      ],
      at: { x: 480, y: 115, fl: 0 },
      end: { x: 695, y: 480 },
      wait: 40,
      stand: { x: 483, y: 152 },
      need: 3,
      doing: "Cikgu nyalakan lilin... 🔥",
      wt: "Tunggu Cikgu nyalakan lilin 🎂",
      win: "Kek Cikgu Salmah dah meletup!",
      cs: [
        { say: "Hari ni hari jadi cikgu! 🥳" },
        { say: "Kek coklat dah siap. Cantiknya! 🎂" },
        { say: "Letak lilin kat atas... siap! 🕯️" },
        { say: "Jap, cikgu nak tengok TV sekejap sebelum tiup lilin." },
      ],
    },
    80: {
      n: "Labah-Labah dalam Buku",
      ic: "🕷️",
      fc: "😌",
      txt: "AAAAARGH!! LABAH-LABAH DALAM BUKU CIKGU!! 🕷️😱📖",
      em: "😱",
      story:
        "Cikgu Salmah tengah pilih buku kegemaran di Bilik Buku. Labah-labah ada dalam Bilik Seksa, tapi ia berbisa. Pakai sarung tangan dulu!",
      obj: "Ambil SARUNG TANGAN (Meja Patung, Bilik Patung T2) → tangkap LABAH-LABAH (Kurungan Besi, Bilik Seksa T2) → letak dalam BUKU di Meja Baca (Bilik Buku) → tutup buku → sorok & tunggu!",
      steps: [
        { l: "Ambil sarung tangan", ic: "🧤", fl: 1, r: F2("Meja Patung"), f: () => zp("Sarung Tangan", "🧤") },
        {
          l: "Tangkap labah-labah",
          ic: "🕷️",
          fl: 1,
          r: F2("Kurungan Besi"),
          f: () => {
            if (!pl.inv.includes("zSarung Tangan|🧤")) {
              toast("Labah-labah berbisa! Pakai sarung tangan dulu 🧤 (Bilik Patung)");
              tone(200, 0.2, "square", 0.12);
              return false;
            }
            return zp("Labah-Labah", "🕷️");
          },
        },
        {
          l: "Letak labah-labah dalam buku",
          ic: "📖",
          fl: 0,
          r: F1("Meja Baca"),
          f: () => {
            tone(300, 0.2, "square", 0.15, 500);
            spider = true;
            toast("Labah-labah dah dalam buku! Tutup buku tu 📕");
          },
        },
        {
          l: "Tutup buku",
          ic: "📕",
          fl: 0,
          r: F1("Meja Baca"),
          f: () => {
            zr();
            cloth = true;
            toast("Siap! Sorok (Q), Cikgu nak baca buku 🤫");
          },
        },
      ],
      at: { x: 855, y: 345, fl: 0 },
      end: { x: 483, y: 152 },
      wait: 35,
      stand: { x: 900, y: 345 },
      need: 2.4,
      doing: "Cikgu buka buku kegemarannya... 📖",
      wt: "Tunggu Cikgu buka buku 📖",
      win: "Cikgu Salmah dah jumpa labah-labah dalam buku!",
      cs: [
        { say: "Haaa, Bilik Buku. Tempat paling tenang dalam rumah ni. 📚" },
        { say: "Mana buku cerita cikgu tu... Ha, jumpa pun! 📖" },
        { say: "Cikgu letak atas Meja Baca dulu. Nak ambil teh sekejap." },
        { say: "Lepas tu cikgu baca sampai habis. Jangan ada sesiapa kacau! 🤫" },
      ],
    },
  };
  for (const N in L) {
    const c = L[N];
    pranks[N] = T0(c.n, c.ic, { wx: -999, wy: -999, txt: c.txt, em: c.em, re: c.ic });
    LV[N] = {
      ...LV[72],
      no: "Babak Khas: Level " + (N - 71),
      n: c.n,
      p: +N,
      ic: c.ic,
      fc: c.fc,
      story: c.story,
      storyA: c.story,
      obj: c.obj,
      s: c.steps.map((s) => stp(s.l, { x: -999, y: -999, w: 1, h: 1 }, s.ic, () => false)),
    };
    L[N].wtxt = c.wt;
  }
  window.BKX = L;
  const cur = () => L[lv];
  const near = (s) => (pl.fl | 0) == s.fl && nearR(s.r(), 36);
  const _ga = getAct;
  getAct = function () {
    const c = cur();
    if (c && st == "play" && !pl.hid && !(trn.t > 0) && !go) {
      const s = c.steps[Z.n];
      if (s && near(s))
        return {
          l: s.l + " " + s.ic,
          f: () => {
            if (s.f() !== false) {
              Z.n++;
              if (Z.n >= c.steps.length) {
                go = true;
                eat = 0;
                T.pth = [];
              }
            }
          },
        };
    }
    return _ga.apply(this, arguments);
  };
  const _tg = tgt;
  tgt = function () {
    const c = cur(),
      s = c && c.steps[Z.n];
    if (!s || go || esc) return _tg.apply(this, arguments);
    if ((pl.fl | 0) != s.fl) {
      const q = nst(pl.x, pl.y);
      return { x: q.x, y: q.y, l: "🪜 " + (s.fl ? "Naik ke Tingkat 2" : "Turun ke Tingkat 1") };
    }
    const r = s.r();
    return { x: r.x + r.w / 2, y: r.y + r.h / 2, l: s.ic + " " + s.l };
  };
  const openD = (o) =>
    doors.forEach((d) => {
      if (!d.open && D(o.x - d.x - d.w / 2, o.y - d.y - d.h / 2) < 40) d.open = true;
    });
  /* gerak kucing / cikgu ke sasaran; pulang true bila sampai */
  function moveTo(o, x, y, sp, dt) {
    setF(o.fl);
    openD(o);
    if (D(o.x - x, o.y - y) < 14) return true;
    if (!o.pth.length) {
      o.pth = path(o.x, o.y, x, y);
      if (!o.pth.length) {
        o.x = x;
        o.y = y;
        return true;
      }
    }
    const q = o.pth[0],
      dx = q.x - o.x,
      dy = q.y - o.y,
      d = D(dx, dy);
    if (d < 4) o.pth.shift();
    else {
      const m = Math.min(d, sp * dt);
      o.x += (dx / d) * m;
      o.y += (dy / d) * m;
      o.a = Math.atan2(dy, dx);
    }
    return false;
  }
  /* kucing: merayau -> turun tangga -> keluar pintu depan */
  function updCat(dt) {
    const k = cat;
    if (!k || k.out) return;
    if (k.i < k.roam.length) {
      if (moveTo(k, k.roam[k.i][0], k.roam[k.i][1], 60, dt)) {
        k.i++;
        k.pth = [];
        tone(900, 0.2, "triangle", 0.12, 600);
      }
    } else if (k.fl) {
      const q = nst(k.x, k.y);
      if (moveTo(k, q.x, q.y, 100, dt) || D(k.x - q.x, k.y - q.y) < 24) {
        k.fl = 0;
        k.pth = [];
        toast("Si Oren turun tangga! 🐱");
      }
    } else if (moveTo(k, 500, 645, 100, dt)) {
      k.out = true;
      door = true;
      eat = 0;
      tone(1100, 0.4, "triangle", 0.2, 600);
      toast("MEOW! Si Oren dah keluar rumah! 🐾");
    }
  }
  const _ut = updT;
  updT = function (dt) {
    const c = cur();
    if (!c || st != "play") return _ut.apply(this, arguments);
    const p = pranks[lv];
    if (T.st == "reaksi" && T.rt <= 0.25) {
      T.st = "patrol";
      winG();
      return;
    }
    if (go && lv == 78) {
      updCat(dt);
      setF(pl.fl);
      if (!door) return _ut.apply(this, arguments);
    }
    if (go && !p.set) {
      T.st = "patrol";
      try {
        if (T.fl) {
          const q = nst(T.x, T.y);
          if (moveTo(T, q.x, q.y, 120, dt) || D(T.x - q.x, T.y - q.y) < 24) {
            T.fl = 0;
            T.pth = [];
          }
          return;
        }
        if (moveTo(T, c.stand.x, c.stand.y, lv == 78 ? 150 : 95, dt)) {
          if (!eat) {
            toast(c.doing);
            if (lv == 77) {
              const r = zk("Sofa L Ruang Tamu");
              T.x = r.x + r.w / 2;
              T.y = r.y + r.h / 2;
            }
          }
          T.pth = [];
          const b = eat;
          eat += dt;
          if (((eat / 0.5) | 0) != ((b / 0.5) | 0)) tone(lv == 79 ? 900 : 300, 0.08, "square", 0.1, 200);
          if (eat > c.need) {
            p.set = true;
            p.wx = T.x;
            p.wy = T.y;
            if (lv == 79) {
              nz(1, 0.5, 3000);
              shk = 16;
            }
          }
        }
      } finally {
        setF(pl.fl);
      }
      return;
    }
    return _ut.apply(this, arguments);
  };
  const _bk = drawBK;
  drawBK = function () {
    _bk.apply(this, arguments);
    const c = cur();
    if (!c) return;
    const p = pranks[lv],
      fl = pl.fl | 0,
      s = c.steps[Z.n];
    X.save();
    if (s && !go && !A && fl == s.fl) {
      const r = s.r(),
        x = r.x + r.w / 2,
        y = r.y + r.h / 2;
      X.fillStyle = "#ffd54f66";
      X.beginPath();
      X.arc(x, y, 26 + Math.sin(performance.now() / 200) * 4, 0, 7);
      X.fill();
      E(s.ic, x, y - 18, 22);
    }
    if (lv == 77 && !fl) {
      const r = zk("Sofa L Ruang Tamu");
      if (cloth) {
        X.fillStyle = "#f48fb1";
        X.fillRect(r.x - 2, r.y + 8, r.w + 4, r.h - 16);
        X.strokeStyle = "#fff";
        X.strokeRect(r.x + 2, r.y + 12, r.w - 4, r.h - 24);
      } else if (Z.n == 3) E("📌📌", r.x + r.w / 2, r.y + r.h / 2, 13);
      if (A || !go) E("🍵", 505, 131, 18);
    }
    if (lv == 78) {
      if (fl == 1) {
        const { x, y } = CAGE;
        X.fillStyle = "#0003";
        X.fillRect(x - 24, y - 20, 48, 40);
        X.strokeStyle = "#cfd8dc";
        X.lineWidth = 3;
        X.strokeRect(x - 24, y - 20, 48, 40);
        if (!cat) {
          E("🐈", x, y + 8, 26);
          for (let i = -16; i <= 16; i += 8) {
            X.beginPath();
            X.moveTo(x + i, y - 20);
            X.lineTo(x + i, y + 20);
            X.stroke();
          }
        } else E("🚪", x + 30, y + 4, 18);
      }
      if (cat && !cat.out && cat.fl == fl) E("🐈", cat.x, cat.y + 8 + Math.sin(fx * 12) * 2, 26);
    }
    if (lv == 79 && !fl) {
      const r = zk("Meja Dapur"),
        x = r.x + r.w / 2,
        y = r.y + r.h / 2;
      E("🎂", x, y + 10, 28);
      E(cloth ? "🧨" : "🕯️", x, y - 12, 14);
      if (eat)
        for (let i = 0; i < 10; i++) {
          const a = i * 0.63 + fx * 2,
            d = 12 + ((fx * 90 + i * 9) % 70);
          E(i % 2 ? "🎆" : "✨", x + Math.cos(a) * d, y + Math.sin(a) * d, 18);
        }
    }
    if (lv == 80 && !fl) {
      const r = zk("Meja Baca"),
        x = r.x + r.w / 2,
        y = r.y + r.h / 2;
      E(cloth ? "📕" : "📖", x, y + 8, 26);
      if (p.done && T.st == "reaksi")
        for (let i = 0; i < 6; i++) {
          const a = i * 1.05 + fx * 5,
            d = 14 + Math.abs(Math.sin(fx * 6 + i)) * 34;
          E("🕷️", x + Math.cos(a) * d, y + Math.sin(a) * d - 10, 18);
        }
      else if (spider && !cloth) E("🕷️", x, y - 8, 14);
    }
    if (p.done && T.st == "reaksi") E("❗", T.x, T.y - 30 - Math.abs(Math.sin(fx * 9)) * 6, 24);
    X.restore();
  };
  function begin() {
    const c = cur();
    A = { i: 0, t: 0, all: 0 };
    st = "cs";
    pl.fl = c.at.fl;
    setF(c.at.fl);
    T.fl = c.at.fl;
    T.x = c.at.x;
    T.y = c.at.y;
    T.a = -Math.PI / 2;
    T.st = "patrol";
    T.pth = [];
    TK.on = 0;
  }
  function end() {
    if (!A) return;
    const c = cur();
    A = null;
    pl.fl = 0;
    setF(0);
    T.fl = 0;
    T.x = c.end.x;
    T.y = c.end.y;
    T.pth = [];
    T.st = "patrol";
    T.wp = 0;
    T.wait = c.wait;
    st = "play";
    toast("Jom! " + c.steps[0].l + " " + c.steps[0].ic);
  }
  const _bm = beginM;
  beginM = function () {
    _bm.apply(this, arguments);
    if (cur() && st == "play") begin();
  };
  const _rs = reset;
  reset = function () {
    _rs.apply(this, arguments);
    A = null;
    go = false;
    eat = 0;
    cat = null;
    door = false;
    cloth = false;
    spider = false;
    const c = cur();
    if (c) LV[lv].ln = "Rumah Cikgu Salmah — Babak Khas " + (lv - 71);
  };
  const _dr = draw;
  draw = function () {
    if (!(st == "cs" && A && cur())) return _dr.apply(this, arguments);
    A.t += FDT;
    A.all += FDT;
    if (A.t > 3.2) {
      A.t = 0;
      if (++A.i >= cur().cs.length) {
        end();
        return _dr.apply(this, arguments);
      }
      tone(620, 0.12, "triangle", 0.14, 760);
    }
    const c0 = cam,
      h0 = cln;
    cam = 0;
    cln = true;
    _dr.apply(this, arguments);
    cam = c0;
    cln = h0;
    if (!A) return;
    X.setTransform(1, 0, 0, 1, 0, 0);
    rr(0, 0, W, 54, "#000");
    rr(0, H - 150, W, 150, "#000");
    rr(90, H - 138, W - 180, 104, "#fff8e1");
    E("👩‍🏫", 150, H - 68, 48);
    txt("Cikgu Salmah", 200, H - 108, 16, "#c62828", "left");
    wrap(cur().cs[A.i].say, 200, H - 78, W - 320, 24, 19, "#222");
    txt("Ketik / Enter untuk langkau ▶▶", W / 2, H - 12, 13, "#ccc");
  };
  const skip = (e) => {
    if (st != "cs" || !cur()) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (A && A.all > 0.6 && !e.repeat) end();
  };
  addEventListener("pointerdown", skip, true);
  addEventListener(
    "keydown",
    (e) => {
      if (["Enter", " ", "Escape"].includes(e.key)) skip(e);
    },
    true,
  );
})();
