/* ===== v21.5: KOMPUTER/TELEFON CIKGU (fail maya) ===== */
(() => {
  const KEY = "pcgPC";
  const P = (d, f, x) => `<path d="${d}" fill="${f || "none"}" ${x || ""}/>`,
    Ci = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const sheet = P("M11 4h19l9 9v31H11z", "#fff") + P("M30 4v9h9", "#cfd8e6"),
    face = Ci(24, 27, 15, "#e8b48c");
  const tong =
    P("M12 15h24l-3 29H15z", "#b9d6ea") +
    P("M9 11h30v5H9zM19 6h10v5H19z", "#8fb3cc") +
    P("M19 21v17M24 21v17M29 21v17");
  const IC = {
    dir: P("M4 10h15l5 6h20v26H4z", "#e0a526") + P("M4 20h40v22H4z", "#ffd45c"),
    bin: tong,
    binf: tong + P("M14 11l4-8 7 5 6-6 4 9z", "#fff"),
    txt: sheet + P("M16 20h17M16 27h17M16 34h11"),
    lock: sheet + P("M19 29v-5a5 5 0 0110 0v5") + P("M16 28h16v12H16z", "#f4b740"),
    cg:
      Ci(24, 10, 8, "#777") +
      face +
      P("M9 27Q8 11 24 12t15 15Q30 16 9 27z", "#777") +
      Ci(18, 28, 5, "#dff3ff") +
      Ci(30, 28, 5, "#dff3ff") +
      P("M23 28h2M19 37q5-3 10 0M13 20l8 3M35 20l-8 3"),
    guard:
      face +
      P("M10 21q1-15 14-15t14 15z", "#274b8f") +
      P("M7 21h34v4H7z", "#16294f") +
      Ci(24, 13, 3, "#ffd45c") +
      P("M18 29h2M28 29h2M19 36q5 3 10 0M17 34q7-4 14 0"),
    cat:
      P("M9 22L10 5l11 9h6l11-9 1 17q3 20-15 21T9 22z", "#f29a38") +
      Ci(18, 26, 2, "#222") +
      Ci(30, 26, 2, "#222") +
      P("M22 32h4l-2 3zM3 30l12 2M3 37l12-2M45 30l-12 2M45 37l-12-2", "#e66"),
    rotan:
      P("M8 42L38 8q5-4 7 1", "none", 'style="stroke:#b5793a;stroke-width:5"') +
      P("M11 36l5 5M15 31l5 5", "none", 'style="stroke:#d33"'),
    game: P("M4 8h40v32H4z", "#263459") + P("M4 8h40v7H4z", "#4c6ef5") + P("M18 20l16 9-16 9z", "#5ee07a"),
    logo:
      P("M5 22L24 6l19 16v21H5z", "#ffd45c") +
      P("M2 23L24 4l22 19", "none", 'style="stroke:#e0533d;stroke-width:5"') +
      P("M19 43V29h10v14z", "#7a4a2b"),
    cctv: P("M6 12l30 8-5 15-30-8z", "#dde3ea") + Ci(34, 29, 5, "#222") + P("M12 30v12H4"),
    mail: P("M4 11h40v27H4z", "#fff") + P("M4 11l20 16 20-16"),
    chat: P("M4 6h30v22H18l-9 8v-8H4z", "#5ee07a") + P("M18 31h16l8 7v-7h2V16h-7", "#fff"),
    cicak:
      P(
        "M24 12v24q0 8 10 8M24 18L12 12M24 18l12-6M24 32l-12 7M24 32l12 7",
        "none",
        'style="stroke:#7a9a4a;stroke-width:6"',
      ) +
      Ci(24, 10, 7, "#9dbb63") +
      Ci(21, 9, 1.5, "#000") +
      Ci(27, 9, 1.5, "#000"),
    warn: P("M24 5l21 37H3z", "#ffd21f") + P("M24 18v12M24 35v2", "none", 'style="stroke-width:4"'),
    msg: P("M5 8h38v27H22l-11 9v-9H5z", "#fff") + P("M13 18h22M13 26h14"),
    x: P("M12 12l24 24M36 12L12 36", "none", 'style="stroke:currentColor;stroke-width:5"'),
  };
  const svg = (k, s) =>
    `<svg width="${s || 42}" height="${s || 42}" viewBox="0 0 48 48" stroke="#1b2030" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" style="vertical-align:middle">${IC[k]}</svg>`;
  const F = {
    "baca_saya.txt": {
      i: "txt",
      t: 'LOG RAHSIA PRANKSTER\n\nYes!! Cikgu Salmah keluar pergi kantin dan lupa kunci komputer dia.\n\nRupanya dia simpan game pasal SAYA kenakan dia! Saya nak main dulu (PrankCikgu.exe).\n\nFolder "characters" tu... kalau saya padam dia dari game, agak-agak apa jadi?\n\nKena siap sebelum loceng bunyi.',
    },
    "cgsalmah.chr": {
      i: "cg",
      t: 'NAMA: Cikgu Salmah\nSTATUS: membebel\nKELEMAHAN: sos cili, gam, sabun\nNOTA: "Saya nampak awak buka fail ni."',
      del: [
        "...",
        "Eh. Apa awak buat ni?",
        "PEJABAT: Cikgu Salmah hilang. Guru ganti dihantar segera.",
        "CIKGU ZALEHA: Saya dengar kelas ni nakal. Kita tengok siapa lagi laju.",
      ],
      back: ["HAH! Saya dah balik.", "Berani awak padam cikgu sendiri?! Berdiri atas kerusi!"],
    },
    "pakguard.chr": {
      i: "guard",
      t: "NAMA: Pak Guard\nSTATUS: mengantuk\nHOBI: minum teh tarik",
      del: ['Pak Guard: "Lah, saya kena berhenti ke?"', "Pagar sekolah sekarang tak berjaga..."],
      back: ['Pak Guard: "Alhamdulillah, dapat kerja balik."'],
    },
    "oyen.chr": {
      i: "cat",
      t: "NAMA: Oyen\nSTATUS: tidur atas buku latihan",
      del: ["...meow?", "Sampai hati.", "Cikgu pun sedih. Jarang tu."],
      back: ["MEOW!", "Oyen balik, tapi dia merajuk."],
    },
    "rotan.obj": {
      i: "rotan",
      t: "Rotan keramat.\nDigunakan untuk: tunjuk papan hitam (katanya).",
      del: ["Mana rotan saya?!", "Takpe. Saya ada pembaris panjang."],
      back: ["Rotan sudah kembali. Semua murid mengeluh."],
    },
    "rahsia.txt": {
      i: "lock",
      hid: 1,
      t: 'Catatan Cikgu:\n"Sebenarnya saya garang sebab saya sayang budak-budak tu.\nJangan bagitahu sesiapa."\n\nPulangkan saya dari Tong Sampah, ya?',
    },
  };
  let on = 1;
  try {
    on = localStorage.getItem("pcgPCon") == "1" ? 1 : 0;
  } catch (e) {}
  const load = () => {
    try {
      const o = JSON.parse(localStorage.getItem(KEY));
      if (o && o.d) return o;
    } catch (e) {}
    return { d: {} };
  };
  let S = load(),
    open = 0,
    bin = 0;
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
  };
  const s = document.createElement("style");
  s.textContent = `#pcB{position:fixed;right:10px;top:calc(10px + env(safe-area-inset-top,0px));z-index:40;border:2px solid #fff8;border-radius:12px;background:#263459;color:#fff;font:700 14px system-ui;padding:8px 12px}
#pc{display:none;position:fixed;inset:0;z-index:60;color:#fff;font:13px 'Segoe UI',system-ui,sans-serif;overflow:hidden;user-select:none;background:radial-gradient(circle at 78% 22%,#ffe9a8 0 34px,#ffd27f55 60px,transparent 130px),radial-gradient(120% 60% at 15% 108%,#2f7d4a 0 55%,transparent 56%),radial-gradient(130% 55% at 90% 112%,#3f9a5a 0 55%,transparent 56%),linear-gradient(#3a78c9,#a9d8f5)}
#pc.x{background:repeating-linear-gradient(0deg,#0000 0 3px,#f001 3px 4px),radial-gradient(circle at 50% 40%,#2a0505,#000)}
#pc button{font:inherit;color:inherit;cursor:pointer;border:0;background:none}
.pcI{display:flex;flex-wrap:wrap;gap:6px;align-content:flex-start;padding:10px}
.pcI button{width:86px;padding:6px 2px;border-radius:6px;overflow-wrap:anywhere}
.pcI button:hover,.pcI button:focus{background:#4aa3ff55}
.pcI b{display:block;font-size:38px;line-height:1.2}
#pcD{position:absolute;inset:env(safe-area-inset-top,0px) 0 50px;flex-direction:column;text-shadow:0 1px 3px #000}
.pcW{position:absolute;width:min(92vw,460px);background:#f3f3f3;color:#111;border-radius:9px;box-shadow:0 14px 44px #0009;overflow:hidden}
.pcH{display:flex;align-items:center;gap:8px;background:#fff;padding-left:10px;border-bottom:1px solid #ddd;touch-action:none;cursor:move}
.pcH span{flex:1}.pcH button{padding:8px 14px}.pcH button:hover{background:#e81123;color:#fff}
.pcC{max-height:52vh;overflow:auto;touch-action:pan-y;min-height:90px}
.pcP{white-space:pre-wrap;padding:12px;font:13px Consolas,monospace;background:#fff}
.pcF{display:flex;gap:8px;justify-content:flex-end;padding:8px}
#pc .pcF button{background:#e1e1e1;border:1px solid #adadad;border-radius:4px;padding:7px 16px}
#pcBar{position:absolute;left:0;right:0;bottom:0;height:50px;display:flex;align-items:center;gap:4px;padding:0 8px env(safe-area-inset-bottom,0px);background:#101828e6}
#pcBar button{font-size:22px!important;padding:5px 11px;border-radius:6px}#pcBar button:hover{background:#fff2}
#pcM{display:none;position:absolute;left:6px;bottom:56px;width:220px;background:#1f2937f5;border-radius:10px;padding:8px}
#pcM button{display:block;width:100%;text-align:left;padding:10px}
#pcBoot{position:absolute;inset:0;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-size:18px}
.pcS{animation:pcS .7s}@keyframes pcS{20%,60%{transform:translateX(-12px)}40%,80%{transform:translateX(12px)}}
@media(max-width:600px){.pcW{left:4vw!important}.pcI button{width:80px}}
@media(prefers-reduced-motion:reduce){.pcS{animation:none}}`;
  document.head.appendChild(s);
  const el = (t, c, p, x) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (x != null) e.textContent = x;
    (p || document.body).appendChild(e);
    return e;
  };
  const btn = (x, fn, p, c) => {
    const b = el("button", c, p, x);
    b.onclick = () => {
      ia();
      tone(520, 0.05, "square", 0.06);
      fn();
    };
    return b;
  };
  const B0 = el("button"),
    pc = el("div");
  B0.id = "pcB";
  pc.id = "pc";
  const D0 = el("div", "pcI", pc),
    W0 = el("div", "", pc),
    M = el("div", "", pc),
    bar = el("div", "", pc);
  D0.id = "pcD";
  M.id = "pcM";
  bar.id = "pcBar";
  let z = 1,
    n = 0;
  function win(title, build, key, ic) {
    let w = key && [...W0.children].find((e) => e.dataset.k == key);
    if (w) w.remove();
    w = el("div", "pcW", W0);
    if (key) w.dataset.k = key;
    const o = (n++ % 4) * 22;
    w.style.cssText = `left:calc(8vw + ${o}px);top:${60 + o}px;z-index:${++z}`;
    const h = el("div", "pcH", w);
    const t = el("span", "", h, title);
    if (ic) t.insertAdjacentHTML("afterbegin", svg(ic, 18) + " ");
    btn("", () => w.remove(), h).innerHTML = svg("x", 12);
    h.onpointerdown = (e) => {
      if (e.target.closest("button")) return;
      w.style.zIndex = ++z;
      const dx = e.clientX - w.offsetLeft,
        dy = e.clientY - w.offsetTop;
      h.setPointerCapture(e.pointerId);
      h.onpointermove = (m) => {
        w.style.left = Math.max(-200, Math.min(innerWidth - 60, m.clientX - dx)) + "px";
        w.style.top = Math.max(0, Math.min(innerHeight - 100, m.clientY - dy)) + "px";
      };
      h.onpointerup = () => (h.onpointermove = null);
    };
    build(el("div", "pcC", w), el("div", "pcF", w), w);
    return w;
  }
  const ask = (title, text, acts, ic) =>
    win(
      title,
      (c, f, w) => {
        el("div", "pcP", c, text);
        if (ic) c.firstChild.insertAdjacentHTML("afterbegin", svg(ic, 40) + "\n");
        acts.forEach((a) =>
          btn(
            a[0],
            () => {
              w.remove();
              a[1] && a[1]();
            },
            f,
          ),
        );
      },
      "dlg",
      ic || "warn",
    );
  const talk = (lines, i = 0) =>
    ask(
      "Mesej",
      lines[i],
      [[i < lines.length - 1 ? "Seterusnya" : "OK", i < lines.length - 1 ? () => talk(lines, i + 1) : null]],
      "msg",
    );
  function shake() {
    pc.classList.remove("pcS");
    void pc.offsetWidth;
    pc.classList.add("pcS");
    tone(90, 0.6, "sawtooth", 0.25, 40);
  }
  const icon = (p, i, name, fn) => {
    const b = btn("", fn, p);
    el("b", "", b).innerHTML = svg(i);
    b.append(name);
  };
  const names = (bin) =>
    Object.keys(F).filter((k) =>
      bin ? S.d[k] : !S.d[k] && (!F[k].hid || S.d["cgsalmah.chr"]) && k != "baca_saya.txt",
    );
  function openFile(k) {
    const f = F[k];
    win(
      k,
      (c, a, w) => {
        el("div", "pcP", c, f.t);
        if (f.del)
          btn(
            "Padam",
            () =>
              ask("Padam Fail", "Padam " + k + " secara kekal dari game?", [
                [
                  "Ya",
                  () => {
                    S.d[k] = 1;
                    save();
                    w.remove();
                    draw();
                    shake();
                    const all = Object.keys(F).every((x) => !F[x].del || S.d[x]);
                    talk(all ? [...f.del, "Sekarang dah tak ada sesiapa.", "Tolong buka Tong Sampah."] : f.del);
                  },
                ],
                ["Tidak"],
              ]),
            a,
          );
      },
      k,
      f.i,
    );
  }
  function folder() {
    win(
      "C:\\Cikgu\\characters",
      (c) => {
        c.classList.add("pcI");
        names().forEach((k) => icon(c, F[k].i, k, () => openFile(k)));
      },
      "dir",
      "dir",
    );
  }
  function trash() {
    win(
      "Tong Sampah",
      (c) => {
        c.classList.add("pcI");
        const l = names(1);
        if (!l.length) el("span", "", c, "Tong sampah kosong.");
        l.forEach((k) =>
          icon(c, F[k].i, k, () =>
            ask("Pulihkan", k, [
              [
                "Pulihkan",
                () => {
                  delete S.d[k];
                  save();
                  draw();
                  talk(F[k].back);
                },
              ],
              ["Batal"],
            ]),
          ),
        );
      },
      "bin",
      "bin",
    );
  }
  function cctv() {
    win(
      "CCTV Sekolah",
      (c, f) => {
        const v = el("canvas", "", c);
        v.width = 320;
        v.height = 200;
        v.style.cssText = "width:100%;display:block";
        const x = v.getContext("2d");
        let cam = 0,
          t = 0;
        const N = ["Kantin", "Kelas 5B", "Bilik Guru", "Pagar"],
          R = (c, a, b, w, h) => {
            x.fillStyle = c;
            x.fillRect(a, b, w, h);
          };
        const orang = (a, b, baju, nm) => {
          R(baju, a - 9, b, 18, 30);
          x.fillStyle = "#e8b48c";
          x.beginPath();
          x.arc(a, b - 9, 10, 0, 7);
          x.fill();
          R("#fff", a - 30, b + 33, 0, 0);
          x.fillStyle = "#fff";
          x.fillText(nm, a - 24, b + 43);
        };
        N.forEach((n, i) => btn(n, () => (cam = i), f));
        const iv = setInterval(() => {
          if (!v.isConnected) return clearInterval(iv);
          t += 0.1;
          x.font = "11px monospace";
          R("#39423d", 0, 0, 320, 200);
          R("#59645c", 0, 110, 320, 90);
          for (let i = 0; i < 3; i++) {
            if (cam < 2) R("#7a5b3c", 30 + i * 100, 130, 60, 22);
            else
              R(
                cam == 2 ? "#6b4a2f" : "#999",
                20 + i * (cam == 2 ? 100 : 140),
                cam == 2 ? 50 : 40,
                cam == 2 ? 60 : 8,
                cam == 2 ? 70 : 100,
              );
          }
          const a = 160 + Math.sin(t * 0.7 + cam * 2) * 110;
          if (cam == 3) {
            if (!S.d["pakguard.chr"]) orang(a, 80, "#274b8f", "Pak Guard");
          } else if (cam == ((t / 8) | 0) % 3)
            orang(a, 80, S.d["cgsalmah.chr"] ? "#b71c1c" : "#7b1fa2", S.d["cgsalmah.chr"] ? "Zaleha" : "Salmah");
          if (cam == 1 && !S.d["oyen.chr"]) {
            R("#f29a38", 250, 172, 26, 12);
            R("#f29a38", 270, 163, 10, 10);
          }
          for (let i = 0; i < 60; i++) R("#fff2", Math.random() * 320, Math.random() * 200, 2, 1);
          x.fillStyle = "#fff";
          x.fillText("CAM " + (cam + 1) + " " + N[cam] + "  " + new Date().toLocaleTimeString(), 8, 14);
          if (t % 1 < 0.6) {
            x.fillStyle = "#f33";
            x.fillText("● REC", 270, 14);
          }
        }, 100);
      },
      "cctv",
      "cctv",
    );
  }
  function emel() {
    const z = S.d["cgsalmah.chr"];
    const L = [
      ["Guru Besar", "Cikgu Salmah, sila jangan jerit sampai tingkap bergegar lagi."],
      ["Cikgu Salmah (draf)", "Kepada diri sendiri: kunci komputer. Murid tu licik."],
      ["Kedai Runcit", "Tempahan sos cili ekstra pedas awak... eh, bukan awak ke yang order?"],
    ];
    if (z) L.unshift(["Cikgu Zaleha", "Saya tahu awak yang padam. Jumpa di kelas. Jangan lambat."]);
    win(
      "E-mel",
      (c) => {
        c.classList.add("pcP");
        L.forEach((m) => {
          const b = btn(m[0], () => ask(m[0], m[1], [["Tutup"]], "mail"), c);
          b.style.cssText = "display:block;width:100%;text-align:left;padding:10px;border-bottom:1px solid #ddd";
        });
      },
      "mail",
      "mail",
    );
  }
  function sembang() {
    const z = S.d["cgsalmah.chr"],
      nm = z ? "Zaleha" : "Salmah";
    const Q = [
      ["Siapa guna komputer saya?!", ["Kucing, cikgu", "Pak Guard"]],
      ["Jangan tipu. Kerja rumah dah siap?", ["Dah siap!", "Kerja rumah apa?"]],
      [z ? "Esok ujian kejut. Lima kertas." : "Hmph. Esok berdiri atas kerusi.", ["Alamak", "Sayang cikgu"]],
    ];
    win(
      "Sembang: Cikgu " + nm,
      (c, f) => {
        c.classList.add("pcP");
        let i = 0;
        const say = (s) => {
          el("div", "", c, s);
          c.scrollTop = 1e4;
        };
        const next = () => {
          f.textContent = "";
          if (!Q[i]) return say("(Cikgu " + nm + " sudah offline)");
          say(nm + ": " + Q[i][0]);
          Q[i][1].forEach((o) =>
            btn(
              o,
              () => {
                say("Awak: " + o);
                i++;
                next();
              },
              f,
            ),
          );
        };
        next();
      },
      "chat",
      "chat",
    );
  }
  function cicak() {
    win(
      "Tangkap Cicak",
      (c, f) => {
        c.style.cssText = "height:240px;position:relative;background:#e9e2cf";
        let s = 0,
          t = 20,
          best = 0;
        try {
          best = +localStorage.getItem("pcgCicak") || 0;
        } catch (e) {}
        const h = el("span", "", f);
        const b = btn(
          "",
          () => {
            if (t > 0) {
              s++;
              pindah();
            }
          },
          c,
        );
        b.innerHTML = svg("cicak", 56);
        b.style.position = "absolute";
        const pindah = () => {
          b.style.left = Math.random() * 80 + "%";
          b.style.top = Math.random() * 170 + "px";
          b.style.transform = `rotate(${Math.random() * 360}deg)`;
        };
        let k = 0;
        const iv = setInterval(() => {
          if (!b.isConnected) return clearInterval(iv);
          if (++k % 2 == 0) t--;
          pindah();
          h.textContent = `Skor ${s} | Masa ${t} | Rekod ${Math.max(s, best)}`;
          if (t <= 0) {
            clearInterval(iv);
            b.remove();
            try {
              localStorage.setItem("pcgCicak", Math.max(s, best));
            } catch (e) {}
          }
        }, 500);
        pindah();
      },
      "cicak",
      "cicak",
    );
  }
  function draw() {
    pc.className = S.d["cgsalmah.chr"] ? "x" : "";
    D0.textContent = "";
    icon(D0, "game", "PrankCikgu.exe", shut);
    icon(D0, "dir", "characters", folder);
    icon(D0, S.d && Object.keys(S.d).length ? "binf" : "bin", "Tong Sampah", trash);
    icon(D0, "txt", "baca_saya.txt", () => openFile("baca_saya.txt"));
    [
      ["cctv", "CCTV", cctv],
      ["mail", "E-mel", emel],
      ["chat", "Sembang", sembang],
      ["cicak", "Cicak.exe", cicak],
    ].forEach((a) => icon(D0, ...a));
    if (W0.querySelector("[data-k=dir]")) folder();
    if (W0.querySelector("[data-k=bin]")) trash();
  }
  const shut = () => {
    bunyi(0);
    open = 0;
    pc.style.display = "none";
    M.style.display = "none";
  };
  btn("", () => (M.style.display = M.style.display == "block" ? "none" : "block"), bar).innerHTML = svg("logo", 26);
  btn("", folder, bar).innerHTML = svg("dir", 26);
  btn("", trash, bar).innerHTML = svg("bin", 26);
  const clock = el("span", "", bar);
  clock.style.cssText = "margin-left:auto;text-align:right";
  [
    ["Fail Watak", folder],
    ["Tong Sampah", trash],
    ["Baca Saya", () => openFile("baca_saya.txt")],
    ["Buka Game", shut],
  ].forEach((a) =>
    btn(
      a[0],
      () => {
        M.style.display = "none";
        a[1]();
      },
      M,
    ),
  );
  let amb = null,
    tik = 0,
    hidup = 0;
  function bunyi(on) {
    if (!on) {
      clearInterval(tik);
      if (amb) {
        amb.a.forEach((o) => o.stop());
        amb.g.disconnect();
        amb = null;
      }
      return;
    }
    if (!AC || amb) return;
    const g = AC.createGain();
    g.connect(MG);
    const h = AC.createOscillator(),
      hg = AC.createGain();
    h.frequency.value = 100;
    hg.gain.value = 0.05;
    h.connect(hg);
    hg.connect(g);
    const bf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate),
      d = bf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const f = AC.createBufferSource(),
      lp = AC.createBiquadFilter(),
      fg = AC.createGain();
    f.buffer = bf;
    f.loop = true;
    lp.frequency.value = 420;
    fg.gain.value = 0.09;
    f.connect(lp);
    lp.connect(fg);
    fg.connect(g);
    h.start();
    f.start();
    amb = { g, a: [h, f] };
    tik = setInterval(() => {
      g.gain.value = muted ? 0 : 1;
      if (Math.random() < 0.35)
        for (let i = 0; i < 4; i++)
          setTimeout(() => {
            if (amb) tone(1400 + Math.random() * 900, 0.012, "square", 0.025);
          }, i * 55);
    }, 600);
  }
  function buka() {
    open = 1;
    S = load();
    W0.textContent = "";
    draw();
    pc.style.display = "block";
    if (hidup) {
      bunyi(1);
      return;
    }
    const b = el("div", "", pc);
    b.id = "pcBoot";
    b.style.zIndex = 999;
    const p = btn(
      "",
      () => {
        hidup = 1;
        p.remove();
        tone(880, 0.12, "square", 0.1);
        const t = el("span", "", b, "Memulakan CikguOS...");
        setTimeout(() => tone(523, 0.6, "sine", 0.15, 1046), 500);
        bunyi(1);
        setTimeout(() => b.remove(), 1600);
      },
      b,
    );
    p.innerHTML = svg("logo", 80) + "<br>Tekan untuk hidupkan komputer";
  }
  B0.onclick = () => {
    ia();
    buka();
  };
  /* muzik game senyap selagi di komputer */
  const _mp = mPlay;
  mPlay = function () {
    if (!open) return _mp.apply(this, arguments);
  };
  try {
    const _mn = mnPlay;
    mnPlay = function () {
      if (!open) return _mn.apply(this, arguments);
    };
  } catch (e) {}
  /* kesan pada game selagi fail dipadam */
  const gone = (k) => !!on && !!S.d[k],
    sorok = () => gone("cgsalmah.chr");
  let beri = 0;
  const _uT = updT;
  updT = function (dt) {
    return _uT(dt * (sorok() ? 1.3 : 1) * (gone("rotan.obj") ? 0.7 : 1));
  };
  const _dT = drawT;
  drawT = function () {
    if (!sorok()) return _dT();
    window.ZALEHA = true;
    try {
      _dT();
    } finally {
      window.ZALEHA = false;
    }
    X.save();
    X.font = "bold 11px system-ui";
    X.textAlign = "center";
    X.fillStyle = "#ff5252";
    X.fillText("CIKGU ZALEHA", T.x, T.y - 26);
    X.restore();
  };
  const _uK = updK;
  updK = function (dt) {
    if (gone("oyen.chr")) {
      Kt.x = Kt.y = -9999;
      return;
    }
    _uK(dt);
  };
  const _up = update;
  update = function (dt) {
    if (gone("pakguard.chr")) {
      const g = gdN();
      if (g) {
        g.al = 9;
        g.x = g.y = -9999;
      }
    }
    if (gone("oyen.chr") && Kt) Kt.x = Kt.y = -9999;
    if (sorok()) {
      if (tm < 0.1 && !beri) {
        beri = 1;
        toast("Guru ganti: Cikgu Zaleha. Dia LAGI garang!");
      } else if (tm > 1) beri = 0;
    }
    _up(dt);
  };
  setInterval(() => {
    B0.style.display = on && st == "menu" && !open && !(window.WN_open && window.WN_open()) ? "block" : "none";
    S = load();
    const q = S.d["cgsalmah.chr"] ? "???" : "PC Cikgu";
    if (B0.dataset.q != q) {
      B0.dataset.q = q;
      B0.innerHTML = svg(S.d["cgsalmah.chr"] ? "warn" : "game", 20) + " " + q;
    }
    if (open) {
      const d = new Date();
      clock.textContent =
        d.getHours() +
        ":" +
        String(d.getMinutes()).padStart(2, "0") +
        "  " +
        d.getDate() +
        "/" +
        (d.getMonth() + 1) +
        "/" +
        d.getFullYear();
    }
  }, 400);
  ["keydown", "keyup"].forEach((n) =>
    addEventListener(
      n,
      (e) => {
        if (!open) return;
        e.stopImmediatePropagation();
        if (n == "keydown" && e.key == "Escape") {
          shut();
        }
      },
      true,
    ),
  );
  /* suis dalam skrin Setting */
  const _sm = setM;
  setM = function () {
    _sm();
    rr(180, 504, 320, 32, on ? "#43a047" : "#c62828");
    txt("Mode Desktop (PC Cikgu): " + (on ? "HIDUP" : "MATI"), 338, 526, 15);
  };
  const _sc = setClick;
  setClick = function (x, y) {
    if (x > 180 && x < 500 && y >= 504 && y <= 536) {
      ia();
      on = on ? 0 : 1;
      try {
        localStorage.setItem("pcgPCon", on);
      } catch (e) {}
      tone(on ? 880 : 330, 0.12, "square", 0.1);
      return;
    }
    _sc(x, y);
  };
  if (on) buka();
  /* auto skrin penuh + landskap (telefon/tablet) */
  const penuh = () => {
    if (!matchMedia("(pointer:coarse)").matches || document.fullscreenElement || document.webkitFullscreenElement)
      return;
    const d = document.documentElement;
    const minta = d.requestFullscreen || d.webkitRequestFullscreen;
    if (!minta) return;
    try {
      Promise.resolve(minta.call(d, { navigationUI: "hide" }))
        .then(() => screen.orientation.lock("landscape"))
        .catch(() => {});
    } catch (e) {}
  };
  ["touchend", "click"].forEach((n) => addEventListener(n, penuh, true));
})();
