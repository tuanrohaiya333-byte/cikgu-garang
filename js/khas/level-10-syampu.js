/* ===== BABAK KHAS: LEVEL 10 — SYAMPU BERGAM (level 81) ===== */
(() => {
  const N = 81,
    SINK = () => RH2.F.find((o) => o.n == "Cermin dan Sink 2"),
    BATH = { x: 895, y: 122 };
  pranks[N] = T0("Syampu Bergam", "🧴", {
    wx: -999,
    wy: -999,
    txt: "RAMBUT CIKGU KERAS MACAM KAYU!! SIAPA LETAK GAM?! 😱🧴",
    em: "😱",
    re: "🧴",
  });
  const steps = [
    { l: "Ambil gam", ic: "🩹", r: () => RH2.F.find((o) => o.n == "Meja Laptop Ofis"), f: () => zp("Gam", "🩹") },
    {
      l: "Letak gam dalam syampu",
      ic: "🧴",
      r: SINK,
      f: () => {
        zr();
        tone(300, 0.2, "square", 0.15, 500);
        toast("Syampu dah bercampur gam! Sorok (Q) 🤫");
      },
    },
  ];
  LV[N] = {
    ...LV[72],
    no: "Babak Khas: Level 10",
    n: "Syampu Bergam",
    p: N,
    ic: "🧴",
    fc: "😌",
    story: "Cikgu Salmah nak mandi dan cuci rambut kat bilik air sebelah biliknya. Jom letak gam dalam syampu dia!",
    obj: "Ambil GAM (Meja Laptop, Ofis Rumah T2) → letak dalam SYAMPU (Bilik Air 2, sebelah bilik Cikgu) → sorok & tunggu!",
    s: steps.map((s) => stp(s.l, { x: -999, y: -999, w: 1, h: 1 }, s.ic, () => false)),
  };
  LV[N].storyA = LV[N].story;
  window.BKX = Object.assign({}, window.BKX, { [N]: { wtxt: "Tunggu Cikgu mandi 🚿" } });

  const intro = [
    { v: "botol", from: [850, 150], to: [900, 125], say: "Fuhh, panasnya hari ni. Rambut cikgu pun dah melekit." },
    { v: "botol", to: [882, 150], a: Math.PI, say: "Ni dia syampu kegemaran cikgu. Wangi bunga! 🌸" },
    { v: "botol", to: [848, 154], a: Math.PI, say: "Cikgu turun minum air dulu. Lepas tu baru mandi. 🚿" },
  ];
  const akhir = [
    { v: "pintu", say: "(Pintu bilik air ditutup. Cikgu tukar baju mandi...)" },
    { v: "robe", to: [895, 125], say: "Dah siap pakai baju mandi. Masa untuk cuci rambut! 🎵" },
    { v: "tirai", to: [920, 75], say: "La la la~ Eh, syampu ni pekat betul hari ni... 🫧" },
    { v: "keras", to: [890, 135], say: "Eh?! Kenapa rambut cikgu tak boleh sikat ni?" },
    { v: "keras", say: "KERAS!! Rambut cikgu keras macam kayu!! 😱" },
    { v: "marah", say: "Sikat pun patah! SIAPA LETAK GAM DALAM SYAMPU CIKGU?! 😡" },
  ];
  let A = null,
    go = false;
  const E = (t, x, y, z) => {
    X.font = z + "px sans-serif";
    X.textAlign = "center";
    X.fillStyle = "#000";
    X.fillText(t, x, y);
  };
  const O = (x, y, rx, ry, c) => {
    X.fillStyle = c;
    X.beginPath();
    X.ellipse(x, y, rx, ry, 0, 0, 7);
    X.fill();
  };
  const line = (a, c, w) => {
    X.strokeStyle = c;
    X.lineWidth = w;
    X.lineCap = "round";
    X.beginPath();
    a.forEach((p, i) => (i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1])));
    X.stroke();
  };

  /* Cutscene TOP DOWN: guna peta rumah sebenar (sama gaya Level 6-9) */
  let rupa = "";
  const dot = (x, y, r, c) => O(x, y, r, r, c);
  /* lukisan Cikgu dari atas bila pakai baju mandi / rambut keras */
  const _dT = drawT;
  drawT = function () {
    if (lv != N || !(rupa == "robe" || rupa == "keras")) return _dT.apply(this, arguments);
    const t = performance.now() / 1000,
      keras = rupa == "keras",
      body = tpTeachBody,
      x0 = T.x;
    tpTeachBody = () => {
      O(-2, 0, 12, 15, "#f48fb1");
      line(
        [
          [-11, 0],
          [8, 0],
        ],
        "#ec407a",
        3,
      );
      dot(6, -13, 3.5, "#f5cba7");
      dot(6, 13, 3.5, "#f5cba7");
      if (keras) {
        const h = !window.SANGGUL;
        for (let i = 0; i < 11; i++) {
          const g = Math.PI * (0.35 + i * 0.13),
            r = i % 2 ? 25 : 20;
          line(
            [
              [0, 0],
              [Math.cos(g) * r, Math.sin(g) * r],
            ],
            h && i % 3 ? "#8e24aa" : "#3b2a20",
            h ? 5 : 4,
          );
        }
      }
    };
    if (keras) T.x += Math.sin(t * 40) * 1.5;
    try {
      _dT.apply(this, arguments);
    } finally {
      tpTeachBody = body;
      T.x = x0;
    }
    if (keras && mine() && x0) {
      E("❗", T.x, T.y - 28 - Math.abs(Math.sin(t * 9)) * 6, 22);
      E("💢", T.x - 30, T.y - 10, 18);
    }
  };
  /* [x,y] = tempat Cikgu berjalan dalam bilik air */
  function pose(s, dt) {
    rupa = s.v == "keras" || s.v == "marah" ? "keras" : s.v == "robe" ? "robe" : "";
    const to = s.to || [895, 125],
      dx = to[0] - T.x,
      dy = to[1] - T.y,
      d = D(dx, dy);
    if (d > 2) {
      const m = Math.min(d, 70 * dt);
      T.x += (dx / d) * m;
      T.y += (dy / d) * m;
      T.a = Math.atan2(dy, dx);
    } else T.a = s.a != null ? s.a : Math.PI / 2;
  }
  function hiasan(s, t) {
    const k = SINK();
    E("🧴", k.x + k.w / 2, k.y + 14, 20);
    if (s.v == "pintu") {
      rr(842, 52, 126, 136, "#8d6e63");
      E("🚪", 905, 112, 40);
      txt("Tukar baju...", 905, 150, 14, "#fff");
    }
    if (s.v == "tirai") {
      for (let i = 0; i < 6; i++) rr(874 + i * 15, 50, 15, 46, i % 2 ? "#4dd0e1" : "#80deea");
      for (let i = 0; i < 9; i++)
        dot(876 + ((i * 37) % 86), 96 + ((t * 30 + i * 13) % 50), 3 + (i % 3), "rgba(255,255,255,.9)");
      E("🚿", 950, 120, 24);
      E("🎵", 858, 100 + Math.sin(t * 5) * 5, 20);
    }
    if (s.v == "marah") E("🪮", T.x + 28, T.y + 16, 20);
  }
  function begin(list, done) {
    A = { list, i: 0, t: 0, all: 0, done };
    st = "cs";
    T.fl = 1;
    T.x = list[0].from ? list[0].from[0] : 895;
    T.y = list[0].from ? list[0].from[1] : 125;
    T.pth = [];
    T.st = "patrol";
    TK.on = 0;
  }
  function end() {
    if (!A) return;
    const d = A.done;
    A = null;
    st = "play";
    d();
  }
  function next() {
    if (!A) return;
    A.t = 0;
    if (++A.i >= A.list.length) {
      A.i--;
      end();
    } else tone(A.list[A.i].v == "keras" ? 200 : 620, 0.12, "triangle", 0.14, 760);
  }
  const mine = () => st == "cs" && A && lv == N;
  const _dr = draw;
  draw = function () {
    if (!mine()) return _dr.apply(this, arguments);
    A.t += FDT;
    A.all += FDT;
    const s = A.list[A.i];
    pose(s, FDT);
    const o = { fl: pl.fl, x: pl.x, y: pl.y },
      c0 = cam,
      h0 = cln;
    cam = 0;
    cln = true;
    pl.fl = 1;
    pl.x = pl.y = -999;
    setF(1);
    try {
      _dr.apply(this, arguments);
    } finally {
      cam = c0;
      cln = h0;
      Object.assign(pl, o);
      setF(pl.fl);
    }
    X.save();
    X.setTransform(1, 0, 0, 1, 0, 0);
    X.save();
    hiasan(s, A.all);
    X.restore();
    rr(0, 0, W, 44, "#000");
    rr(0, H - 150, W, 150, "#000");
    rr(90, H - 138, W - 180, 104, "#fff8e1");
    CIKGU(148, H - 86, 0, 2.4);
    txt("Cikgu Salmah", 200, H - 108, 16, "#c62828", "left");
    wrap(s.say, 200, H - 78, W - 320, 24, 19, "#222");
    txt("Ketik / Enter untuk seterusnya ▶▶", W / 2, H - 12, 13, "#ccc");
    X.restore();
    if (A.t > 3.6) next();
  };
  const tap = (e) => {
    if (!mine()) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (A.t > 0.5 && !e.repeat) next();
  };
  addEventListener("pointerdown", tap, true);
  addEventListener(
    "keydown",
    (e) => {
      if (["Enter", " ", "Escape"].includes(e.key)) tap(e);
    },
    true,
  );

  const _bm = beginM;
  beginM = function () {
    _bm.apply(this, arguments);
    if (lv == N && st == "play")
      begin(intro, () => {
        T.fl = 0;
        setF(0);
        T.x = 483;
        T.y = 152;
        T.pth = [];
        T.st = "patrol";
        T.wp = 0;
        T.wait = 35;
        toast("Jom! Ambil gam 🩹 (Tingkat 2)");
      });
  };
  const _rs = reset;
  reset = function () {
    _rs.apply(this, arguments);
    A = null;
    go = false;
    rupa = "";
    if (lv == N) LV[N].ln = "Rumah Cikgu Salmah — Babak Khas 10";
  };
  const _ga = getAct;
  getAct = function () {
    const s = lv == N && st == "play" && !pl.hid && !(trn.t > 0) && !go && steps[Z.n];
    if (s && (pl.fl | 0) == 1 && nearR(s.r(), 36))
      return {
        l: s.l + " " + s.ic,
        f: () => {
          if (s.f() !== false && ++Z.n >= steps.length) {
            go = true;
            T.pth = [];
            T.want = null;
            toast("Cikgu naik nak mandi... 🚿");
          }
        },
      };
    return _ga.apply(this, arguments);
  };
  const _tg = tgt;
  tgt = function () {
    const s = lv == N && !go && !esc && steps[Z.n];
    if (!s) return _tg.apply(this, arguments);
    if ((pl.fl | 0) != 1) {
      const q = nst(pl.x, pl.y);
      return { x: q.x, y: q.y, l: "🪜 Naik ke Tingkat 2" };
    }
    const r = s.r();
    return { x: r.x + r.w / 2, y: r.y + r.h / 2, l: s.ic + " " + s.l };
  };
  function moveTo(x, y, sp, dt) {
    setF(T.fl);
    doors.forEach((d) => {
      if (!d.open && D(T.x - d.x - d.w / 2, T.y - d.y - d.h / 2) < 40) d.open = true;
    });
    if (D(T.x - x, T.y - y) < 14) return true;
    if (!T.pth.length) {
      T.pth = path(T.x, T.y, x, y);
      if (!T.pth.length) {
        T.x = x;
        T.y = y;
        return true;
      }
    }
    const q = T.pth[0],
      dx = q.x - T.x,
      dy = q.y - T.y,
      d = D(dx, dy);
    if (d < 4) T.pth.shift();
    else {
      const m = Math.min(d, sp * dt);
      T.x += (dx / d) * m;
      T.y += (dy / d) * m;
      T.a = Math.atan2(dy, dx);
    }
    return false;
  }
  const _ut = updT;
  updT = function (dt) {
    if (lv != N || st != "play") return _ut.apply(this, arguments);
    const p = pranks[N];
    if (T.st == "reaksi" && T.rt <= 0.25) {
      T.st = "patrol";
      winG();
      return;
    }
    if (go && !p.set) {
      T.st = "patrol";
      try {
        setF(T.fl);
        if (!T.fl) {
          const q = nst(T.x, T.y);
          if (moveTo(q.x, q.y, 150, dt) || D(T.x - q.x, T.y - q.y) < 24) {
            T.fl = 1;
            setF(1);
            const u = nst(T.x, T.y);
            T.x = u.x;
            T.y = u.y;
            T.pth = [];
            toast("Cikgu dah naik tangga! 👣");
          }
        } else if (moveTo(BATH.x, BATH.y, 150, dt))
          begin(akhir, () => {
            p.set = true;
            p.fl = T.fl = 1;
            p.wx = T.x;
            p.wy = T.y;
            T.pth = [];
            shk = 16;
          });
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
    if (lv != N || (pl.fl | 0) != 1) return;
    X.save();
    const k = SINK(),
      s = !go && steps[Z.n];
    E("🧴", k.x + k.w / 2, k.y + 14, 20);
    if (s) {
      const r = s.r(),
        x = r.x + r.w / 2,
        y = r.y + r.h / 2;
      X.fillStyle = "#ffd54f66";
      X.beginPath();
      X.arc(x, y, 26 + Math.sin(performance.now() / 200) * 4, 0, 7);
      X.fill();
      E(s.ic, x, y - 18, 22);
    }
    X.restore();
  };
})();
