/* ===== KEMAS KINI ===== */
function updP(dt) {
  if (pl.hid) {
    pl.noise = 0;
    return;
  }
  let dx = (K.d || K.arrowright ? 1 : 0) - (K.a || K.arrowleft ? 1 : 0) + (Math.abs(jx) > 0.2 ? jx : 0) + gx,
    dy = (K.s || K.arrowdown ? 1 : 0) - (K.w || K.arrowup ? 1 : 0) + (Math.abs(jy) > 0.2 ? jy : 0) + gy;
  if (cam == 2) {
    const q = FPc(dt);
    dx = q[0];
    dy = q[1];
  }
  const m = D(dx, dy);
  if (m > 1) {
    dx /= m;
    dy /= m;
  }
  const mv = m > 0.05,
    run = mv && (K.shift || tcRun || gr),
    sp = (run ? 160 : 95) * (shOn("f") ? 1.12 : 1);
  pl.noise = run && !(pl.iv > 0) ? (shOn("k") ? 88 : 175) * (shOn("d") ? 0.7 : 1) : 0;
  if (mv) {
    const nx = pl.x + dx * sp * dt,
      ny = pl.y + dy * sp * dt;
    if (!hit(nx, pl.y, 9)) pl.x = cl(nx, 8, W - 8);
    if (!hit(pl.x, ny, 9)) pl.y = cl(ny, 8, H - 8);
    pl.st -= dt;
    if (pl.st <= 0) {
      pl.st = run ? 0.26 : 0.42;
      nz(0.05, run ? 0.25 : 0.1, run ? 900 : 500);
    }
  }
  if (run) {
    pl.rg -= dt;
    if (pl.rg <= 0) {
      pl.rg = 0.35;
      rings.push({ x: pl.x, y: pl.y, r: 0 });
    }
  }
  if (run) {
    pl.fpT = (pl.fpT || 0) - dt;
    if (pl.fpT <= 0) {
      pl.fpT = 0.13;
      pl.fs = -(pl.fs || 1);
      fp.push({ x: pl.x, y: pl.y, a: Math.atan2(dy, dx), s: pl.fs, t: 3, fl: pl.fl });
      if (fp.length > 45) fp.shift();
    }
  }
  pl.dir = cam == 2 ? pl.va : mv ? (pl.va = Math.atan2(dy, dx)) : pl.dir || 0;
}
function unstick(dt) {
  const P = pl;
  if (P.hid || trn.t > 0) return;
  if (
    !chV("pw") &&
    hit(P.x, P.y, 7) &&
    !doors.some((o) => !o.open && D(P.x - cl(P.x, o.x, o.x + o.w), P.y - cl(P.y, o.y, o.y + o.h)) < 9.5)
  ) {
    for (let r = 4; r <= 90; r += 4)
      for (let k = 0; k < 16; k++) {
        const x = P.x + Math.cos((k * Math.PI) / 8) * r,
          y = P.y + Math.sin((k * Math.PI) / 8) * r;
        if (x > 8 && x < W - 8 && y > 8 && y < H - 8 && !hit(x, y, 9)) {
          P.x = x;
          P.y = y;
          return;
        }
      }
  }
  for (const o of doors) {
    if (o.open) continue;
    const cx = cl(P.x, o.x, o.x + o.w),
      cy = cl(P.y, o.y, o.y + o.h);
    if (D(P.x - cx, P.y - cy) >= 9.5) continue;
    const stp = Math.max(1, 170 * dt);
    if (o.w >= o.h) {
      let sd = P.y < o.y + o.h / 2 ? -1 : 1,
        ty = sd < 0 ? o.y - 10.5 : o.y + o.h + 10.5;
      if (hit(P.x, ty, 8.5)) {
        sd = -sd;
        ty = sd < 0 ? o.y - 10.5 : o.y + o.h + 10.5;
        if (hit(P.x, ty, 8.5)) continue;
      }
      const dy = ty - P.y;
      P.y += Math.abs(dy) <= stp ? dy : Math.sign(dy) * stp;
    } else {
      let sd = P.x < o.x + o.w / 2 ? -1 : 1,
        tx = sd < 0 ? o.x - 10.5 : o.x + o.w + 10.5;
      if (hit(tx, P.y, 8.5)) {
        sd = -sd;
        tx = sd < 0 ? o.x - 10.5 : o.x + o.w + 10.5;
        if (hit(tx, P.y, 8.5)) continue;
      }
      const dx = tx - P.x;
      P.x += Math.abs(dx) <= stp ? dx : Math.sign(dx) * stp;
    }
  }
}
function walk(sp, dt) {
  if (!T.pth.length) return;
  const n = T.pth[0],
    dx = n.x - T.x,
    dy = n.y - T.y,
    dd = D(dx, dy);
  if (dd < 4) T.pth.shift();
  else {
    const m = Math.min(dd, sp * dt);
    T.x += (dx / dd) * m;
    T.y += (dy / dd) * m;
    T.a += ad(Math.atan2(dy, dx), T.a) * Math.min(1, dt * 7);
  }
}
function updT(dt) {
  const P = pl,
    d = D(P.x - T.x, P.y - T.y);
  if (T.frz > 0) {
    T.frz -= dt;
    return;
  }
  doors.forEach((o) => {
    if (!o.open && !o.lk && D(T.x - o.x - o.w / 2, T.y - o.y - o.h / 2) < 36) {
      o.open = true;
      tone(180, 0.15, "square", 0.1, 90);
    }
  });
  if (T.st == "reaksi") {
    T.rt -= dt;
    const e = 3.4 - T.rt;
    if (T.ri == 0 && e < 1.8) walk(200, dt);
    else if (T.ri == 38 || T.ri == 39 || T.ri == 40 || T.ri == 70 || T.ri == 71) {
      xmRe(dt, e);
    } else if (T.ri == 1 || T.ri == 3 || T.ri >= 6) {
      const q = T.ri == 9 ? 2 : 1;
      T.x += Math.sin(fx * 30) * 1.2 * q;
      T.y += Math.cos(fx * 26) * 1.2 * q;
    } else if (T.ri == 4) {
      T.oa += dt * 3.2;
      T.x = 690 + Math.cos(T.oa) * 125;
      T.y = 220 + Math.sin(T.oa) * 38;
      T.a = T.oa + Math.PI / 2;
    } else if (T.ri == 2 && e < 0.8) {
      const nx = T.x + Math.cos(T.a) * 90 * dt,
        ny = T.y + Math.sin(T.a) * 90 * dt;
      if (!hit(nx, ny, 9)) {
        T.x = nx;
        T.y = ny;
      }
    }
    if (T.rt <= 0) {
      if (lv >= 15 && lv != 36 && !XM()) {
        T.st = "lari";
        T.sf = 0;
        T.pth = path(T.x, T.y, LV[lv].ex[0], LV[lv].ex[1]);
        toast("Cikgu lari lintang-pukang! Saksikan dia beredar! 😱");
      } else {
        T.st = "patrol";
        T.wait = 0.8;
        gw();
      }
    }
    return;
  }
  if (T.st == "lari") {
    const v = LV[lv];
    T.sf -= dt;
    if (T.sf <= 0) {
      T.sf = 0.7;
      tone(1000 + Math.random() * 600, 0.3, "sawtooth", 0.12, 450);
    }
    if (v.fly) {
      const dx = v.ex[0] - T.x,
        dy = v.ex[1] - T.y,
        dd = D(dx, dy);
      if (dd > 5) {
        const m = Math.min(dd, 210 * dt);
        T.x += (dx / dd) * m;
        T.y += (dy / dd) * m;
        T.a = Math.atan2(dy, dx);
      }
    } else walk(210, dt);
    if (D(T.x - v.ex[0], T.y - v.ex[1]) < 24 || (!v.fly && !T.pth.length)) winG();
    return;
  }
  pranks.forEach((p, i) => {
    if (
      p.set &&
      !p.done &&
      T.fl == p.fl &&
      (D(T.x - p.wx, T.y - p.wy) < 42 || (T.pr && !T.pth.length && D(T.x - p.wx, T.y - p.wy) < 80))
    ) {
      p.done = true;
      T.pr = null;
      T.oa = Math.PI;
      T.st = "reaksi";
      T.rt = 3.4;
      T.ri = i;
      T.seenT = 0;
      T.pth = i == 0 ? path(T.x, T.y, 570, 205) : [];
      shk = 16;
      scream();
      rfx(i);
      rfz(i);
      toast("Prank " + (i + 1) + " berjaya! 🤣");
    }
  });
  if (T.st == "reaksi") return;
  const rng =
      (T.st == "kejar" ? 260 : 200) * (shOn("m") ? 0.85 : 1) * DF[dif].rg * (esc ? 1.5 : 1) * (crowd() ? 0.45 : 1),
    see =
      lv != 61 &&
      T.fl == P.fl &&
      !P.hid &&
      !(P.iv > 0) &&
      d < rng &&
      (Math.abs(ad(Math.atan2(P.y - T.y, P.x - T.x), T.a)) < 0.62 || d < 45) &&
      los(T.x, T.y, P.x, P.y) &&
      !(lv >= 10 && cov(T.x, T.y, P.x, P.y));
  if (see) {
    T.seenT += dt * (d < 110 ? 2.5 : 1.2);
    T.last = { x: P.x, y: P.y };
    T.lostT = 0;
  } else {
    T.seenT = Math.max(0, T.seenT - dt * 0.7);
    T.lostT += dt;
  }
  if (see && T.seenT > 0.9 && T.st != "kejar") {
    T.st = "kejar";
    T.rp = 0;
    det++;
    shk = Math.max(shk, 8);
    tone(700, 0.3, "square", 0.15, 1100);
  } else if (see && T.st == "patrol" && T.seenT > 0.2) {
    T.st = "curiga";
    T.look = 0;
    gt(P.x, P.y);
    tone(500, 0.2, "sine", 0.15, 700);
  }
  T.hearT -= dt;
  if (
    T.fl == P.fl &&
    T.st != "kejar" &&
    !P.hid &&
    P.noise > 0 &&
    d < P.noise * DF[dif].hr &&
    (T.st != "curiga" || T.hearT <= 0)
  ) {
    T.st = "curiga";
    T.look = 0;
    T.hearT = 1.5;
    gt(P.x, P.y);
    tone(500, 0.2, "sine", 0.15, 700);
  }
  let sp = 0;
  if (esc) {
    T.st = "kejar";
    T.fw = 99;
    T.lostT = 0;
    if (T.fl == P.fl) T.last = { x: P.x, y: P.y };
  }
  if (T.st == "kejar") {
    sp = esc ? (lv == 9 ? 155 : 140) : 125;
    T.rp -= dt;
    if (T.rp <= 0) {
      if (T.fl != P.fl) {
        const q = nst(T.x, T.y);
        gt(q.x, q.y);
        if (T.fw > 0) {
          T.fw -= 0.25;
          T.lostT = 0;
        }
      } else gt(T.last.x, T.last.y);
      T.rp = 0.25;
    }
    if (T.lostT > 3.5) {
      T.st = "curiga";
      T.look = 0;
      toast("Cikgu hilang jejak... 😮‍💨");
    }
  } else if (T.st == "curiga") {
    sp = 85;
    if (!T.pth.length) {
      T.look += dt;
      T.a += Math.sin(T.look * 3) * dt * 2.4;
      if (T.look > 2.2) {
        T.st = "patrol";
        T.wait = 0.3;
        gw();
      }
    }
  } else if (T.pr) {
    sp = 80;
    T.pt = (T.pt || 0) - dt;
    if (T.fl != T.pr.f && nst(T.x, T.y).d < 24) {
      tHop(T.pr.f);
      T.pt = 0;
    } else if (T.pt <= 0) {
      T.pt = 0.4;
      if (T.fl != T.pr.f) {
        const q = nst(T.x, T.y);
        gt(q.x, q.y);
      } else gt(T.pr.x, T.pr.y);
    }
  } else {
    sp = 60;
    if (!T.pth.length) {
      T.wait -= dt;
      if (T.wait <= 0) {
        T.wp = (T.wp + 1) % WP.length;
        T.fl = WP[T.wp].f;
        gw();
        T.wait = 1 + Math.random();
      }
    }
  }
  sp *= DF[dif].sp * (shOn("p") && T.st == "kejar" ? 0.9 : 1);
  T.hp -= dt;
  if (T.pth.length && T.hp <= 0) {
    const n = T.pth[0],
      dx = n.x - T.x,
      dy = n.y - T.y,
      dd = D(dx, dy);
    if (dd < 4) T.pth.shift();
    else {
      const m = Math.min(dd, sp * dt);
      T.x += (dx / dd) * m;
      T.y += (dy / dd) * m;
      T.a += ad(Math.atan2(dy, dx), T.a) * Math.min(1, dt * 7);
    }
    T.sf -= dt;
    if (T.sf <= 0) {
      T.sf = T.st == "kejar" ? 0.3 : 0.5;
      if (d < 320) nz(0.06, 0.12 * (1 - d / 320), 300);
    }
  }
  if (T.st == "kejar" && T.fl != P.fl && nst(T.x, T.y).d < 24) tHop(P.fl);
  if (T.st == "kejar" && T.fl == P.fl && d < 45) shk = Math.max(shk, 5);
  if (T.fl == P.fl && !P.hid && d < 20 && (T.st == "kejar" || see) && (!(P.iv > 0) || esc)) lose();
  if (T.st == "kejar") {
    hb -= dt;
    if (hb <= 0) {
      hb = 0.55;
      tone(55, 0.14, "sine", 0.6);
      setTimeout(() => tone(48, 0.14, "sine", 0.5), 170);
    }
  }
}
function updK(dt) {
  const k = Kt,
    P = pl,
    d = D(P.x - k.x, P.y - k.y);
  doors.forEach((o) => {
    if (!o.open && D(k.x - o.x - o.w / 2, k.y - o.y - o.h / 2) < 30) o.open = true;
  });
  k.cd -= dt;
  if (k.al > 0) {
    k.al -= dt;
    return;
  }
  if (k.dis > 0) k.dis -= dt;
  else {
    if (k.cd <= 0 && !P.fl && !P.hid && !(P.iv > 0) && d < 95 && los(k.x, k.y, P.x, P.y)) {
      k.al = 2.2;
      k.cd = 7;
      k.pth = [];
      meow();
      shk = Math.max(shk, 7);
      toast("Si Comel mengiau! Cikgu dengar! 🙀");
      if (T.st != "kejar" && T.st != "reaksi" && T.st != "lari" && !T.fl && !esc) {
        T.st = "curiga";
        T.look = 0;
        T.pth = path(T.x, T.y, P.x, P.y);
      }
      return;
    }
    if (!k.pth.length) {
      k.wait -= dt;
      if (k.wait <= 0) {
        const w = WP0[(Math.random() * WP0.length) | 0];
        k.pth = path(k.x, k.y, w.x, w.y);
        k.wait = 1 + Math.random() * 2;
      }
    }
  }
  if (k.pth.length) {
    const n = k.pth[0],
      dx = n.x - k.x,
      dy = n.y - k.y,
      dd = D(dx, dy);
    if (dd < 3) k.pth.shift();
    else {
      const m = Math.min(dd, (k.dis > 0 ? 75 : 50) * dt);
      k.x += (dx / dd) * m;
      k.y += (dy / dd) * m;
    }
  }
}
function updPg(dt) {
  const k = Pg,
    P = pl,
    d = D(P.x - k.x, P.y - k.y);
  doors.forEach((o) => {
    if (!o.open && !o.lk && D(k.x - o.x - o.w / 2, k.y - o.y - o.h / 2) < 30) o.open = true;
  });
  k.cd -= dt;
  if (k.al > 0) {
    k.al -= dt;
    return;
  }
  if (k.dis > 0) k.dis -= dt;
  else if (
    k.cd <= 0 &&
    !P.hid &&
    !(P.iv > 0) &&
    trn.t <= 0 &&
    P.fl == k.f &&
    ((P.ps > 0 &&
      d < 210 &&
      (Math.abs(ad(Math.atan2(P.y - k.y, P.x - k.x), k.a)) < 0.9 || d < 40) &&
      los(k.x, k.y, P.x, P.y)) ||
      (P.noise > 0 && d < 115 && los(k.x, k.y, P.x, P.y)))
  ) {
    k.al = 2.2;
    k.cd = 9;
    k.pth = [];
    k.a = Math.atan2(P.y - k.y, P.x - k.x);
    whistle();
    shk = Math.max(shk, 8);
    toast("📢 Pengawas: Eh! Buat apa tu?! — Cikgu Salmah dipanggil!");
    callT(P.x, P.y, P.fl, 1);
    return;
  }
  if (!k.pth.length && k.dis <= 0) {
    k.wait -= dt;
    if (k.wait <= 0) {
      const w = PWP[(Math.random() * PWP.length) | 0];
      k.pth = path(k.x, k.y, w.x, w.y);
      k.wait = 1 + Math.random() * 1.5;
    }
  }
  if (k.pth.length) {
    const n = k.pth[0],
      dx = n.x - k.x,
      dy = n.y - k.y,
      dd = D(dx, dy);
    if (dd < 3) k.pth.shift();
    else {
      const m = Math.min(dd, (k.dis > 0 ? 75 : 55) * dt);
      k.x += (dx / dd) * m;
      k.y += (dy / dd) * m;
      k.a += ad(Math.atan2(dy, dx), k.a) * Math.min(1, dt * 7);
    }
  }
}
function updI(dt) {
  pk = pk.filter((p) => {
    if (!pl.fl && !pl.hid && pl.inv.length + pl.gd.length < 5 && D(p.x - pl.x, p.y - pl.y) < 18) {
      pl.gd.push(p.t);
      tone(800, 0.1, "triangle", 0.2, 1200);
      toast("Dapat " + GN[p.t] + " — tekan " + KN("F") + " untuk guna");
      return false;
    }
    return true;
  });
  al.forEach((a) => {
    a.t -= dt;
    if (a.t > 0) return;
    if (!a.on) {
      a.on = true;
      a.rt = 4;
      a.b = 0;
      if (Pg && Pg.al <= 0 && a.fl == Pg.f) {
        Pg.pth = path(Pg.x, Pg.y, a.x, a.y);
        Pg.dis = 7;
        Pg.wait = 0;
        toast("Pengawas terpedaya dengan Jam Loceng! ⏰");
      }
      if (T.st != "kejar" && T.st != "reaksi" && T.st != "lari" && !esc && T.fl == a.fl && a.fl == pl.fl) {
        T.st = "curiga";
        T.look = 0;
        T.pth = path(T.x, T.y, a.x, a.y);
      }
    }
    a.rt -= dt;
    a.b -= dt;
    if (a.b <= 0) {
      a.b = 0.22;
      tone(1500, 0.12, "square", 0.18);
      tone(1900, 0.12, "square", 0.1);
      shk = Math.max(shk, 2);
    }
  });
  al = al.filter((a) => !a.on || a.rt > 0);
  if (fish && Kt.dis <= 0) fish = null;
}
function useG() {
  if (XM() && !pl.gd.length) return xmThrow();
  if (st != "play" || pl.hid || !pl.gd.length) return;
  if (pl.gd[0] == "ikan" && pl.fl) {
    toast("Si Comel di tingkat bawah — ikan bilis tak sampai! 🐟");
    return;
  }
  const g = pl.gd.shift(),
    a = pl.dir || 0;
  let x = pl.x + Math.cos(a) * 55,
    y = pl.y + Math.sin(a) * 55;
  if (hit(x, y, 6) || !los(pl.x, pl.y, x, y)) {
    x = pl.x;
    y = pl.y;
  }
  if (g == "jam") {
    al.push({ x, y, t: 2, fl: pl.fl });
    tone(300, 0.15, "triangle", 0.15, 200);
    toast("Jam loceng dibaling! Berdering 2 saat... ⏰");
  } else {
    fish = { x, y };
    Kt.dis = 10;
    Kt.al = 0;
    Kt.pth = path(Kt.x, Kt.y, x, y);
    tone(900, 0.1, "sine", 0.15, 500);
    toast("Ikan bilis dicampak! Si Comel leka 10 saat 🐟");
  }
}
function update(dt) {
  tm += dt;
  fx += dt;
  pl.iv = Math.max(0, (pl.iv || 0) - dt);
  ivCd = Math.max(0, ivCd - dt);
  if (trn.t > 0) {
    trn.t -= dt;
    if (!trn.d && trn.t < 0.3) {
      trn.d = 1;
      pl.fl = trn.to;
      pl.x = trn.x;
      pl.y = trn.y;
      pl.noise = 0;
      fp = [];
    }
  }
  FL.forEach((f) =>
    f.doors.forEach((d) => {
      if (d.cd > 0) d.cd -= dt;
    }),
  );
  setF(pl.fl);
  if (trn.t <= 0) {
    updP(dt);
    unstick(dt);
  }
  setF(T.fl);
  updT(dt);
  if (lv >= 2 && lv < 5) {
    setF(0);
    updK(dt);
  }
  if (Pg) {
    setF(Pg.f);
    updPg(dt);
  }
  updNP(dt);
  if (XM()) xmUpd(dt);
  if (lv >= 12 && lv < 15) updZ(dt);
  setF(pl.fl);
  updI(dt);
  updShadow(dt);
  rings.forEach((r) => (r.r += 230 * dt));
  rings = rings.filter((r) => r.r < 175);
  msg.t -= dt;
  big.t -= dt;
  fp.forEach((f) => (f.t -= dt));
  fp = fp.filter((f) => f.t > 0);
  if ((lv < 15 || XM()) && !esc && pranks[LV[lv].p].done && T.st != "reaksi") {
    winT += dt;
    if (winT > 0.6) {
      if (pl.hid) hide();
      esc = true;
      T.st = "kejar";
      T.fw = 99;
      big = { t: 5, l: ["PRANK BERJAYA!", "LARI KE PINTU PAGAR SEKARANG! 🏃‍♂️💨"] };
      shk = 14;
      scream();
    }
  }
  hintT -= dt;
  if (esc || pranks[LV[lv].p].set || hintT > 0) {
    arrT -= dt;
    if (arrT <= 0) {
      arrT = 0.35;
      const t = tgt(),
        q = path(pl.x, pl.y, t.x, t.y);
      arr = q.length ? q[Math.min(8, q.length - 1)] : { x: t.x, y: t.y };
    }
  }
  if (esc) {
    if (!pl.fl && pin(pl.x, pl.y, [GATE])) {
      st = "win";
      cdn[lv] = 1;
      recW();
      [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.3, "triangle", 0.2), i * 140));
    }
  }
}
/* ===== LUKIS ===== */
let RSP = 0,
  RB = [0, 0, 0, 0],
  BPD = null;
const txt = (t, x, y, s, c = "#fff", a = "center", w = "bold") => {
  if (RSP && (x < RB[0] - 4 || x > RB[0] + RB[2] + 4 || y < RB[1] - 4 || y > RB[1] + RB[3] + 14)) {
    X.restore();
    RSP = 0;
  }
  X.font = w + " " + s + "px system-ui,sans-serif";
  X.textAlign = a;
  X.fillStyle = c;
  X.fillText(t, x, y);
};
let RQ = false;
const rrp = (x, y, w, h, r) => {
  X.moveTo(x + r, y);
  X.arcTo(x + w, y, x + w, y + h, r);
  X.arcTo(x + w, y + h, x, y + h, r);
  X.arcTo(x, y + h, x, y, r);
  X.arcTo(x, y, x + w, y, r);
  X.closePath();
};
let rr0 = (x, y, w, h, c) => {
  X.fillStyle = c;
  if (w >= 60 && w <= 420 && h >= 30 && h <= 80 && typeof c == "string" && c[0] == "#") {
    X.save();
    /* bayang murah (tanpa shadowBlur yang berat pada CPU/Chromebook) */
    X.fillStyle = "rgba(0,0,0,.13)";
    X.beginPath();
    rrp(x - 1.5, y + 1.5, w + 3, h + 4.5, 13);
    X.fill();
    X.fillStyle = "rgba(0,0,0,.2)";
    X.beginPath();
    rrp(x, y + 3, w, h, 12);
    X.fill();
    X.fillStyle = c;
    X.beginPath();
    rrp(x, y, w, h, 12);
    X.fill();
    const g = X.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, "rgba(255,255,255,.28)");
    g.addColorStop(0.5, "rgba(255,255,255,.04)");
    g.addColorStop(1, "rgba(0,0,0,.18)");
    X.fillStyle = g;
    X.fill();
    X.strokeStyle = "rgba(255,255,255,.35)";
    X.lineWidth = 1.5;
    X.stroke();
    X.restore();
  } else if (RQ && w > 16 && h > 12) {
    X.save();
    X.beginPath();
    rrp(x, y, w, h, Math.min(9, h / 3));
    X.fill();
    X.strokeStyle = "rgba(255,255,255,.25)";
    X.lineWidth = 1;
    X.stroke();
    X.restore();
  } else X.fillRect(x, y, w, h);
};
let rr = (x, y, w, h, c) => {
  if (RSP) {
    X.restore();
    RSP = 0;
  }
  const hit =
    BPD &&
    st != "play" &&
    BPD.s == st &&
    w >= 50 &&
    w <= 460 &&
    h >= 28 &&
    h <= 92 &&
    BPD.x >= x &&
    BPD.x <= x + w &&
    BPD.y >= y &&
    BPD.y <= y + h;
  if (!hit) {
    rr0(x, y, w, h, c);
    return;
  }
  X.save();
  RSP = 1;
  RB = [x, y, w, h];
  const cx = x + w / 2,
    cy = y + h / 2,
    k = 0.94;
  X.translate(cx, cy);
  X.scale(k, k);
  X.translate(-cx, -cy);
  rr0(x, y, w, h, c);
  X.save();
  X.fillStyle = "rgba(255,255,255,.26)";
  X.beginPath();
  rrp(x, y, w, h, Math.min(12, h / 3));
  X.fill();
  X.restore();
};
addEventListener(
  "pointerdown",
  (e) => {
    if (e.target !== C) return;
    const r = C.getBoundingClientRect();
    BPD = { x: ((e.clientX - r.left) * W) / r.width, y: ((e.clientY - r.top) * H) / r.height, s: st };
  },
  true,
);
const _pdEnd = () => {
  setTimeout(() => {
    BPD = null;
  }, 110);
};
addEventListener("pointerup", _pdEnd, true);
addEventListener("pointercancel", _pdEnd, true);

function drawT() {
  const s = T.st == "reaksi",
    p = s ? T.rt : 0;
  X.save();
  X.translate(T.x, T.y);
  if (s) X.translate(Math.sin(fx * 45) * 2, 0);
  if (T.st == "lari") X.translate(0, -Math.abs(Math.sin(fx * 14)) * 9);
  if (s && T.ri == 5) X.translate(0, -Math.abs(Math.sin(fx * 8)) * 38 * Math.min(1, T.rt));
  if (s && (T.ri == 21 || T.ri == 22))
    X.translate(0, -Math.abs(Math.sin(fx * (T.ri == 21 ? 14 : 9))) * (T.ri == 21 ? 30 : 24) * Math.min(1, T.rt));
  if (s && T.ri == 39) X.translate(0, -Math.abs(Math.sin(fx * 9)) * 26 * Math.min(1, T.rt));
  X.fillStyle = "rgba(0,0,0,.3)";
  X.beginPath();
  X.ellipse(3, 5, 14, 11, 0, 0, 7);
  X.fill();
  let rot = T.a;
  if (s && (T.ri == 2 || T.ri == 24)) rot += p > 2.2 ? (3.4 - p) * 14 : Math.PI / 2;
  X.rotate(rot);
  if (window.ZALEHA) {
    lukisZaleha(s);
    if (XM()) xmHat();
    X.restore();
    drawTAtas(s, p);
    return;
  }
  tpTeachBody();
  X.strokeStyle = "#5d4037";
  X.lineWidth = 3;
  X.beginPath();
  X.moveTo(6, 10);
  X.lineTo(24, 16);
  X.stroke();
  if (window.SANGGUL) {
    X.fillStyle = s ? "#ff6b6b" : "#f5cba7";
    X.beginPath();
    X.arc(1, 0, 9, 0, 7);
    X.fill();
    X.fillStyle = "#3b2a20";
    X.beginPath();
    X.arc(-3, 0, 9, Math.PI / 2, Math.PI * 1.5);
    X.fill();
    X.beginPath();
    X.arc(-9, 0, 5, 0, 7);
    X.fill();
  } else {
    X.fillStyle = "#e1bee7";
    X.strokeStyle = "#8e24aa";
    X.lineWidth = 1.3;
    X.beginPath();
    X.ellipse(-2, 0, 12.5, 12, 0, 0, 7);
    X.fill();
    X.stroke();
    X.fillStyle = "#ce93d8";
    X.beginPath();
    X.ellipse(-6, 0, 7, 9.5, 0, 0, 7);
    X.fill();
    X.strokeStyle = "rgba(142,36,170,.55)";
    X.lineWidth = 1;
    X.beginPath();
    X.moveTo(-12, -3);
    X.quadraticCurveTo(-5, 0, -12, 3);
    X.stroke();
    X.fillStyle = s ? "#ff6b6b" : "#f5cba7";
    X.beginPath();
    X.ellipse(4, 0, 6.8, 7, 0, 0, 7);
    X.fill();
    X.strokeStyle = "#8e24aa";
    X.lineWidth = 1.3;
    X.beginPath();
    X.arc(4, 0, 7.2, -1.9, 1.9);
    X.stroke();
  }
  X.strokeStyle = "#111";
  X.lineWidth = 1.5;
  X.beginPath();
  X.arc(5, -3.5, 2.6, 0, 7);
  X.stroke();
  X.beginPath();
  X.arc(5, 3.5, 2.6, 0, 7);
  X.stroke();
  X.beginPath();
  X.moveTo(3, -7);
  X.lineTo(8, -4);
  X.moveTo(3, 7);
  X.lineTo(8, 4);
  X.stroke();
  if (XM()) xmHat();
  X.restore();
  drawTAtas(s, p);
}
/* Cikgu Zaleha: tudung hijau zamrud, baju merah hati bersulam emas, cermin mata "mata kucing", wisel & pembesar suara */
function lukisZaleha(s) {
  const bulat = (x, y, rx, ry, c, g) => {
    X.fillStyle = c;
    X.beginPath();
    X.ellipse(x, y, rx, ry, 0, 0, 7);
    X.fill();
    if (g) {
      X.strokeStyle = g;
      X.lineWidth = 1.5;
      X.stroke();
    }
  };
  const garis = (pts, c, w) => {
    X.strokeStyle = c;
    X.lineWidth = w;
    X.beginPath();
    pts.forEach((q, i) => (i ? X.lineTo(...q) : X.moveTo(...q)));
    X.stroke();
  };
  const kulit = s ? "#ff6b6b" : "#d9a066";
  bulat(-1, 0, 9, 15, "#880e2f", "#ffca28"); /* badan & bahu */
  bulat(7, 13, 3, 3, kulit); /* tangan */
  bulat(7, -13, 3, 3, kulit);
  X.fillStyle = "#eceff1"; /* pembesar suara */
  X.beginPath();
  X.moveTo(9, 12);
  X.lineTo(21, 7);
  X.lineTo(21, 21);
  X.lineTo(9, 16);
  X.fill();
  garis([[21, 7], [21, 21]], "#d32f2f", 3);
  if (window.SANGGUL) {
    bulat(1, 0, 9, 9, kulit);
    bulat(-4, 0, 7, 10, "#212121");
    bulat(-11, 0, 7, 7, "#212121", "#616161");
    garis([[-17, -7], [-5, 7]], "#ffca28", 2); /* cucuk sanggul */
  } else {
    X.fillStyle = "#00695c"; /* tudung berjurai ke belakang */
    X.strokeStyle = "#ffca28";
    X.lineWidth = 1.2;
    X.beginPath();
    X.moveTo(11, 0);
    X.quadraticCurveTo(8, -14, -5, -11);
    X.lineTo(-18, 0);
    X.lineTo(-5, 11);
    X.quadraticCurveTo(8, 14, 11, 0);
    X.fill();
    X.stroke();
    garis([[-16, 0], [-4, 0]], "#004d40", 2);
    bulat(4, 0, 6.5, 6.8, kulit);
    bulat(0, 8, 2.2, 2.2, "#ffca28"); /* kerongsang */
  }
  for (const k of [-1, 1]) {
    garis([[4, k * 1], [8, k * 2.5], [6, k * 8], [3, k * 5], [4, k * 1]], "#000", 1.6); /* cermin mata */
    garis([[9, k * 1.5], [7, k * 6]], "#3e2723", 1.4); /* kening marah */
  }
  garis([[10, -1.5], [10, 1.5]], "#d50000", 2); /* bibir */
  bulat(13, 0, 2, 2, "#cfd8dc", "#455a64"); /* wisel */
}
function drawTAtas(s, p) {
  if (s && (T.ri == 3 || T.ri == 11))
    for (let i = 0; i < 10; i++) {
      X.fillStyle = "rgba(90,200,60,.32)";
      X.beginPath();
      X.arc(
        T.x + Math.sin(i * 1.7 + fx * 2) * (10 + i * 3),
        T.y - 8 - ((fx * 40 + i * 13) % 64),
        8 + (i % 4) * 2,
        0,
        7,
      );
      X.fill();
    }
  if (s && T.ri == 4) {
    X.font = "16px sans-serif";
    X.textAlign = "center";
    for (let i = 0; i < 6; i++)
      X.fillText(
        "🐝",
        T.x + Math.cos(fx * 14 + i * 1.05) * (24 + i * 2),
        T.y + Math.sin(fx * 17 + i * 1.05) * (20 + i * 2),
      );
  }
  if (s && T.ri == 6) {
    for (let i = 0; i < 8; i++) {
      X.fillStyle = `rgba(90,90,90,${0.35 - (i % 4) * 0.06})`;
      X.beginPath();
      X.arc(
        T.x + Math.sin(i * 2.1 + fx * 3) * (8 + i * 2),
        T.y - 14 - ((fx * 45 + i * 11) % 60),
        6 + (i % 3) * 2,
        0,
        7,
      );
      X.fill();
    }
    X.font = "18px sans-serif";
    X.textAlign = "center";
    X.fillText("🔥", T.x + Math.sin(fx * 12) * 10, T.y - 10);
  }
  if (s && T.ri == 7) {
    for (let i = 0; i < 14; i++) {
      X.fillStyle = "rgba(255,255,255,.55)";
      X.strokeStyle = "rgba(120,190,255,.8)";
      X.beginPath();
      X.arc(
        T.x + Math.sin(i * 1.9 + fx * 2) * (10 + i * 2.2),
        T.y + Math.cos(i * 2.3 + fx * 1.7) * (8 + i * 1.6),
        5 + (i % 4) * 3,
        0,
        7,
      );
      X.fill();
      X.stroke();
    }
  }
  if (s && T.ri == 8) {
    X.font = "18px sans-serif";
    X.textAlign = "center";
    for (let i = 0; i < 4; i++)
      X.fillText(i % 2 ? "🐿️" : "📢", T.x + Math.cos(fx * 6 + i * 1.57) * 34, T.y + Math.sin(fx * 6 + i * 1.57) * 26);
  }
  if (s && T.ri == 9) {
    X.font = "20px sans-serif";
    X.textAlign = "center";
    X.fillText("🦆", T.x + 26, T.y + 4);
    txt("SQUEAK!", T.x + 38, T.y - 30 - Math.abs(Math.sin(fx * 14)) * 8, 16, "#ffeb3b");
  }
  if (s && T.ri == 10) {
    const k = Math.sin(fx * 8) * 26,
      bx = T.x + 46 + k,
      by = T.y - 8;
    X.strokeStyle = "#76d84a";
    X.lineWidth = 4;
    X.beginPath();
    X.moveTo(T.x + 12, T.y);
    X.quadraticCurveTo((T.x + bx) / 2, T.y + 10 + k * 0.4, bx, by);
    X.stroke();
    X.font = "26px sans-serif";
    X.textAlign = "center";
    X.fillText("📗", bx + 8, by + 8);
    X.fillText("🟢", T.x + 10, T.y + 10 + Math.abs(k) * 0.2);
  }
  if (s && T.ri == 11) {
    X.font = "18px sans-serif";
    X.textAlign = "center";
    for (let i = 0; i < 4; i++) X.fillText("💨", T.x - 20 + i * 14, T.y + 22 + Math.sin(fx * 9 + i) * 5);
  }
  if (s && T.ri == 12) {
    X.font = "18px sans-serif";
    X.textAlign = "center";
    for (let i = 0; i < 5; i++)
      X.fillText(i % 2 ? "💖" : "🚗", T.x + Math.cos(fx * 5 + i * 1.25) * 36, T.y + Math.sin(fx * 5 + i * 1.25) * 28);
  }
  if (s && T.ri == 13) {
    X.font = "20px sans-serif";
    X.textAlign = "center";
    X.fillText("🔒", T.x + 30, T.y + 12);
    X.fillText("💢", T.x - 22, T.y - 18);
  }
  if (s && T.ri >= 15) {
    const e = pranks[T.ri].re || ["👻", "💦", "🧂", "🎈", "🐭"][T.ri - 15] || "✨";
    X.font = "20px sans-serif";
    X.textAlign = "center";
    for (let i = 0; i < 5; i++)
      X.fillText(e, T.x + Math.cos(fx * 6 + i * 1.26) * (26 + i * 2), T.y + Math.sin(fx * 6 + i * 1.26) * (20 + i * 2));
  }
  if (s && T.ri == 14) {
    X.font = "18px sans-serif";
    X.textAlign = "center";
    for (let i = 0; i < 8; i++)
      X.fillText(
        i % 2 ? "🏃‍♂️" : "🎒",
        T.x + Math.cos(fx * 4 + i * 0.8) * (38 + (i % 3) * 8),
        T.y + Math.sin(fx * 4 + i * 0.8) * (30 + (i % 2) * 8),
      );
  }
  if (s && T.ri == 20) {
    for (let i = 0; i < 8; i++) {
      X.fillStyle = "rgba(150,220,255,.5)";
      X.beginPath();
      X.arc(
        T.x + Math.cos(i * 0.8 + fx * 3) * (20 + i * 2),
        T.y + Math.sin(i * 0.8 + fx * 3) * (16 + i * 2),
        3 + (i % 3),
        0,
        7,
      );
      X.fill();
    }
  }
  if (s && T.ri == 21) {
    X.font = "20px sans-serif";
    X.textAlign = "center";
    X.fillText("💺", T.x, T.y + 26 + Math.sin(fx * 40) * 3);
    for (let i = 0; i < 3; i++) X.fillText("⚡", T.x - 26 + i * 26, T.y - 6 + Math.sin(fx * 30 + i) * 6);
  }
  if (s && T.ri == 22) {
    for (let i = 0; i < 9; i++) {
      X.fillStyle = `rgba(120,120,120,${0.4 - (i % 5) * 0.06})`;
      X.beginPath();
      X.arc(
        T.x + Math.sin(i * 2.3 + fx * 4) * (10 + i * 2),
        T.y - 12 - ((fx * 55 + i * 13) % 64),
        7 + (i % 3) * 2,
        0,
        7,
      );
      X.fill();
    }
    X.font = "18px sans-serif";
    X.textAlign = "center";
    X.fillText("🔥", T.x + Math.sin(fx * 13) * 10, T.y - 4);
  }
  if (s && T.ri == 23) {
    X.font = "18px sans-serif";
    X.textAlign = "center";
    for (let i = 0; i < 7; i++) {
      const d = 14 + ((fx * 70 + i * 12) % 46);
      X.fillText(i % 2 ? "💦" : "🧄", T.x + Math.cos(T.a) * d, T.y + Math.sin(T.a) * d + ((i % 3) - 1) * 5);
    }
  }
  if (s) {
    const q = pranks[T.ri];
    X.font = "30px sans-serif";
    X.textAlign = "center";
    X.fillText(q.em, T.x, T.y - 24 - Math.abs(Math.sin(fx * 8)) * 8);
    const k = Math.min(1, p < 3.4 ? (3.4 - p) * 6 : 0) * (1 + 0.08 * Math.sin(fx * 20));
    XT_jerit(q.txt);
  } else if (T.st == "lari") {
    txt("😱 AAAAA!", T.x, T.y - 26 - Math.abs(Math.sin(fx * 14)) * 6, 20, "#fff");
  } else if (T.st != "patrol" || T.seenT > 0.2) {
    const k = T.st == "kejar";
    if (ALT && k) tlBub();
    else txt(k ? "!" : "?", T.x, T.y - 22 - Math.abs(Math.sin(fx * 8)) * 5, k ? 34 : 28, k ? "#ff1744" : "#ffd600");
  }
}
function drawP() {
  if (pl.hid) {
    X.font = "16px sans-serif";
    X.textAlign = "center";
    X.fillText("👀", pl.hid.x + pl.hid.w / 2, pl.hid.y + pl.hid.h / 2 + 5);
    return;
  }
  X.fillStyle = "rgba(0,0,0,.3)";
  X.beginPath();
  X.ellipse(3, 4, 10, 8, 0, 0, 7);
  X.save();
  X.translate(pl.x, pl.y);
  X.fillStyle = "rgba(0,0,0,.3)";
  X.beginPath();
  X.ellipse(3, 4, 10, 8, 0, 0, 7);
  X.fill();
  X.rotate(pl.dir || 0);
  X.fillStyle = "rgba(120,200,255,.22)";
  X.beginPath();
  X.moveTo(0, 0);
  X.arc(0, 0, 46, -0.5, 0.5);
  X.closePath();
  X.fill();
  tpPlBody();
  X.restore();
  if (pl.item != null) {
    X.font = "20px sans-serif";
    X.textAlign = "center";
    X.fillText(pranks[pl.item].ic, pl.x, pl.y - 16);
  }
}
function draw() {
  draw0();
  if (
    DEV.on &&
    (DEV.dbg || DEV.hb || DEV.fps) &&
    st != "menu" &&
    st != "sel" &&
    st != "brief" &&
    st != "shop" &&
    st != "edit" &&
    st != "set" &&
    st != "dat"
  )
    datOv();
}
function draw0() {
  if (cam == 2 && st != "menu" && st != "sel" && st != "brief" && st != "shop") return drawV();
  drawTop();
}
/* lantai, rumput, bilik (cache jika ada) */
function drawFloor() {
  if (window.RHc && RHc.on()) RHc.blit();
  else if (window.FLg && FLg.on()) FLg.blitA();
  else {
    rr(-20, -20, W + 40, H + 40, pl.fl ? "#39424f" : "#4e9a4a");
    if (!pl.fl) {
      X.fillStyle = "#3f8a3d";
      tufts.forEach((t) => X.fillRect(t[0], t[1], 3, 6));
    }
    if (!pl.fl && lv < 10)
      [
        [60, 140],
        [60, 520],
        [950, 200],
        [950, 560],
        [80, 660],
      ].forEach(([x, y]) => {
        X.fillStyle = "rgba(0,0,0,.25)";
        X.beginPath();
        X.arc(x + 8, y + 8, 34, 0, 7);
        X.fill();
        X.fillStyle = "#2f7d32";
        X.beginPath();
        X.arc(x, y, 34, 0, 7);
        X.fill();
        X.fillStyle = "#43a047";
        X.beginPath();
        X.arc(x - 8, y - 8, 20, 0, 7);
        X.fill();
      });
    if (!pl.fl && lv < 10) {
      rr(400, 600, 60, 100, "#cfc4b0");
      txt(SS() ? "LAMAN SEKOLAH" : "LAMAN LUAR", 600, 640, 14, "#ffffffaa");
      drawGate();
    }
    if (lv < 10) rr(130, 70, 760, 540, "rgba(0,0,0,.28)");
    rooms.forEach((r) => {
      rr(r[0], r[1], r[2], r[3], r[4]);
      X.fillStyle = "rgba(0,0,0,.07)";
      for (let y = r[1]; y < r[1] + r[3]; y += 20) X.fillRect(r[0], y, r[2], 1);
      const G = X.createLinearGradient(r[0], r[1], r[0] + r[2], r[1] + r[3]);
      G.addColorStop(0, "rgba(255,255,255,.2)");
      G.addColorStop(0.5, "rgba(255,255,255,0)");
      G.addColorStop(1, "rgba(60,0,90,.16)");
      X.fillStyle = G;
      X.fillRect(r[0], r[1], r[2], r[3]);
      X.strokeStyle = "rgba(255,255,255,.35)";
      X.lineWidth = 3;
      X.strokeRect(r[0] + 4, r[1] + 4, r[2] - 8, r[3] - 8);
    });
  }
}
/* permaidani, tapak kaki dan perabot */
function drawFurniture() {
  if (!pl.fl && lv < 5) rr(140, 410, 200, 80, "rgba(192,57,43,.35)");
  drawFP();
  if (window.RHcarp) RHcarp();
  if (!(window.RHc && RHc.on()) && window.FLg && FLg.ok()) FLg.blitB();
  else if (!(window.RHc && RHc.on()))
    F.forEach((f) => {
      rr(f.x + 4, f.y + 4, f.w, f.h, "rgba(0,0,0,.3)");
      rr(f.x, f.y, f.w, f.h, f.c);
      rr(f.x, f.y, f.w, 3, "rgba(255,255,255,.35)");
      rr(f.x, f.y + f.h - 3, f.w, 3, "rgba(0,0,0,.2)");
      if (f.w > 45 && f.n != "Tab Mandi") txt(f.n, f.x + f.w / 2, f.y + f.h / 2 + 4, 10, "#fffd");
    });
  if (!pl.fl && lv < 5) {
    rr(150, 530, 150, 12, "#a52a3d");
    rr(140, 80, 90, 26, "#fff");
  }
}
/* cawan, ikon prank dan nota */
function drawMarkers() {
  // cawan
  if (!pl.fl && lv < 5) {
    X.fillStyle = "#fff";
    X.beginPath();
    X.arc(735, 185, 9, 0, 7);
    X.fill();
    X.fillStyle = pranks[0].set ? "#d32f2f" : "#5d4037";
    X.beginPath();
    X.arc(735, 185, 6, 0, 7);
    X.fill();
    txt("Cawan Kopi Cikgu", 735, 206, 9, "#fff");
    if (pranks[1].set) {
      X.fillStyle = "rgba(255,255,255,.55)";
      X.beginPath();
      X.ellipse(225, 555, 55, 16, 0, 0, 7);
      X.fill();
    }
    if (pranks[2].set) {
      X.fillStyle = "rgba(255,235,59,.8)";
      X.beginPath();
      X.ellipse(450, 190, 20, 11, 0, 0, 7);
      X.fill();
      txt("✨", 455, 185, 12);
    }
  }
  pranks.forEach((p) => {
    if (p == pranks[LV[lv].p] && !p.got && !p.set && p.sf == pl.fl) {
      X.font = "20px sans-serif";
      X.textAlign = "center";
      X.fillText(p.ic, p.ix, p.iy);
    }
  });
  drawN();
}
/* dinding dan pintu */
function drawWallsDoors() {
  if (window.RHc && RHc.on()) RHc.blitW();
  else {
    walls.forEach((w) => {
      rr(w.x + 3, w.y + 3, w.w, w.h, "rgba(0,0,0,.35)");
    });
    walls.forEach((w) => rr(w.x, w.y, w.w, w.h, "#f4efe6"));
  }
  doors.forEach((d) => {
    rr(d.x, d.y, d.w, d.h, d.open ? "#c8a56e" : d.lk ? "#b71c1c" : "#8a5a2b");
    if (d.lk) txt("🔒", d.x + d.w / 2, d.y + 14, 14);
    if (d.open) rr(d.x, d.y - d.w * 0.8, 5, d.w * 0.8, "#8a5a2b");
  });
}
/* kon penglihatan cikgu dan gelombang bunyi */
function drawVision() {
  // kon penglihatan
  if (T.fl == pl.fl) {
    const fov = 1.24,
      rg = T.st == "kejar" ? 260 : 200;
    X.beginPath();
    X.moveTo(T.x, T.y);
    for (let k = 0; k <= 32; k++) {
      const a = T.a - fov / 2 + (k * fov) / 32,
        d = ray(T.x, T.y, a, rg);
      X.lineTo(T.x + Math.cos(a) * d, T.y + Math.sin(a) * d);
    }
    X.closePath();
    X.fillStyle =
      T.st == "kejar" ? "rgba(255,40,40,.32)" : T.st == "curiga" ? "rgba(255,170,30,.3)" : "rgba(255,230,60,.24)";
    X.fill();
  }
  rings.forEach((r) => {
    X.strokeStyle = `rgba(255,255,255,${1 - r.r / 175})`;
    X.lineWidth = 3;
    X.beginPath();
    X.arc(r.x, r.y, r.r, 0, 7);
    X.stroke();
  });
}
/* efek, cikgu, pemain dan bayang */
function drawActors() {
  drawX();
  drawNP();
  if (T.fl == pl.fl) drawT();
  if (XM()) xmTop();
  if (DEV.on && DEV.hb) drawHB();
  X.globalAlpha = pl.iv > 0 ? 0.35 + 0.15 * Math.sin(fx * 10) : 1;
  drawP();
  X.globalAlpha = 1;
  drawShd();
  arrow();
}
/* pencahayaan, warna amaran dan skrin gelap */
function drawLighting() {
  // pencahayaan
  const g = X.createRadialGradient(pl.x, pl.y, 160, pl.x, pl.y, 560);
  g.addColorStop(0, "rgba(5,5,30,0)");
  g.addColorStop(1, "rgba(20,10,60,.3)");
  X.fillStyle = g;
  X.fillRect(0, 0, W, H);
  if (T.st == "kejar") {
    X.fillStyle = `rgba(255,0,0,${(esc ? 0.2 : 0.1) + 0.08 * Math.sin(fx * 11)})`;
    X.fillRect(0, 0, W, H);
  }
  if (pl.iv > 0) {
    X.fillStyle = "rgba(150,80,255,.16)";
    X.fillRect(0, 0, W, H);
  }
  if (lv >= 15 && lv < 20) {
    X.fillStyle = "rgba(15,5,50,.3)";
    X.fillRect(0, 0, W, H);
  }
  if (T.st == "reaksi" && T.ri == 9) {
    X.fillStyle = `rgba(255,0,0,${0.12 + 0.08 * Math.sin(fx * 14)})`;
    X.fillRect(0, 0, W, H);
  }
  darkOv(0);
}
function drawTop() {
  setF(pl.fl);
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.clearRect(0, 0, W, H);
  if (window.FLg) FLg.prep();
  X.save();
  X.translate((Math.random() - 0.5) * shk * 2, (Math.random() - 0.5) * shk * 2);
  camB();
  drawFloor();
  drawFurniture();
  drawMarkers();
  drawWallsDoors();
  drawVision();
  drawActors();
  drawLighting();
  camE();
  hud();
  if (trn.t > 0) {
    X.fillStyle = `rgba(0,0,0,${Math.sin(Math.PI * Math.min(1, trn.t / 0.6))})`;
    X.fillRect(0, 0, W, H);
  }
  X.restore();
}
/* minimap kamera CCTV (kanan atas) */
function drawMinimap() {
  const s = 0.19,
    x0 = 800,
    y0 = 10;
  if (!cln && rm == 2) {
    rr(934, 10, 56, 20, "rgba(0,0,0,.6)");
    txt("📹 🙈", 962, 25, 12);
  }
  if (!cln && rm < 2) {
    X.save();
    if (rm == 1) X.globalAlpha = 0.3;
    rr(x0, y0, 190, 133, "#071a0f");
    X.strokeStyle = "#3f3";
    X.lineWidth = 2;
    X.strokeRect(x0, y0, 190, 133);
    rr(x0, y0, 190, 16, "rgba(0,80,0,.8)");
    rr(x0 + 3, y0 + 1, 56, 14, "rgba(255,255,255,.18)");
    txt("📹 " + (rm ? "🫥" : "👁️"), x0 + 31, y0 + 12, 10, "#7f7");
    FNm().forEach((nm, f) => {
      const w = SS() ? 38 : 56,
        bx = x0 + (SS() ? 64 : 68) + f * (w + 4);
      rr(bx, y0 + 2, w, 13, T.fl == f ? (esc ? "#e53935" : "#fbc02d") : "rgba(255,255,255,.12)");
      txt((SS() ? "" : "CIKGU ") + nm.replace("Tingkat ", "T"), bx + w / 2, y0 + 12, 9, T.fl == f ? "#000" : "#9a9");
    });
    X.save();
    X.beginPath();
    X.rect(x0, y0 + 16, 190, 117);
    X.clip();
    X.translate(x0, y0 + 16 - 10);
    rr(0, 0, 0, 0, "");
    FL[T.fl].walls.forEach((w) => rr(w.x * s, w.y * s - 8, w.w * s + 1, w.h * s + 1, "#2a6a3a"));
    const bk = Math.sin(fx * 8) > 0;
    X.fillStyle = T.st == "kejar" ? "#f33" : "#fc3";
    X.beginPath();
    X.arc(T.x * s, T.y * s - 8, bk ? 5 : 4, 0, 7);
    X.fill();
    X.strokeStyle = X.fillStyle;
    X.beginPath();
    X.moveTo(T.x * s, T.y * s - 8);
    X.lineTo(T.x * s + Math.cos(T.a) * 14, T.y * s - 8 + Math.sin(T.a) * 14);
    X.stroke();
    if (pl.fl == T.fl) {
      {
        const da = pl.dir || pl.va || 0;
        X.fillStyle = "rgba(120,200,255,.5)";
        X.beginPath();
        X.moveTo(pl.x * s, pl.y * s - 8);
        X.arc(pl.x * s, pl.y * s - 8, 15, da - 0.45, da + 0.45);
        X.closePath();
        X.fill();
      }
      X.fillStyle = "#4af";
      X.beginPath();
      X.arc(pl.x * s, pl.y * s - 8, 3, 0, 7);
      X.fill();
    } else
      txt(
        "Anda: " +
          (lv >= 72 ? FNm()[pl.fl].replace("Tingkat ", "T") : FNm()[pl.fl]) +
          (T.fl > pl.fl ? "  (Cikgu di atas ⬆)" : "  (Cikgu di bawah ⬇)"),
        95,
        100,
        lv >= 72 ? 10 : 12,
        "#4af",
      );
    X.restore();
    X.restore();
  }
}
function hud() {
  if (XM()) xmSnow();
  const A = cam == 2 ? { x: W / 2, y: H - 130 } : pl,
    a = getAct();
  if (a && !pl.hid) {
    const q =
        LANG === "en"
          ? "Press " + KN("E") + " to " + ((t) => t[0].toLowerCase() + t.slice(1))(tr(a.l))
          : "Tekan " + KN("E") + " untuk " + a.l[0].toLowerCase() + a.l.slice(1),
      w = q.length * 7 + 20;
    rr(A.x - w / 2, A.y - 52, w, 22, "rgba(0,0,0,.7)");
    txt(q, A.x, A.y - 36, 12, "#ffd54f");
  } else if (!pl.hid && !esc && F.some((f) => f.hide && nearR(f, 30))) {
    const q = "Tekan " + KN("Q") + " untuk sorok",
      w = q.length * 7 + 20;
    rr(A.x - w / 2, A.y - 48, w, 20, "rgba(0,0,0,.6)");
    txt(q, A.x, A.y - 34, 12, "#9ff");
  }
  if (pl.hid) txt("Menyorok... tekan " + KN("Q") + " untuk keluar", W / 2, H - 30, 16, "#9ff");
  mis();
  slotsUI();
  fsb();
  drawMinimap();
  const sn = esc
    ? "AMUK MAKSIMUM! 🔥"
    : {
        patrol: "SANTAI 😌",
        curiga: "CURIGA 🤔",
        kejar: "MENGEJAR! 😡",
        reaksi: "KENA PRANK! 🤪",
        lari: "LARI KETAKUTAN! 😱",
      }[T.st];
  rr(W / 2 - 150, 8, 300, 30, "rgba(0,0,0,.65)");
  txt("Cikgu Salmah: " + sn, W / 2, 29, 15, T.st == "kejar" ? "#ff5252" : T.st == "curiga" ? "#ffb74d" : "#fff");
  txt(Math.floor(tm / 60) + ":" + String(Math.floor(tm % 60)).padStart(2, "0"), W / 2, 60, 14, "#fff");

  if (msg.t > 0) {
    rr(W / 2 - 230, H - 120, 460, 30, "rgba(0,0,0,.7)");
    txt(msg.txt, W / 2, H - 99, 15, "#fff");
  }
  txt(
    "📍 " +
      (lv >= 10
        ? LV[lv].ln
        : SS()
          ? ["Tingkat Bawah (GF)", "Tingkat 1 (1F)", "Tingkat 2 (2F)"][pl.fl]
          : "Tingkat " + (pl.fl + 1)),
    W / 2,
    78,
    13,
    "#9fe",
  );
  if (esc || pranks[LV[lv].p].set)
    txt(
      lv >= 73
        ? "👀 TUNGGU CIKGU..."
        : lv >= 15 && !XM()
          ? "👀 SOROK (Q) & SAKSIKAN CIKGU LARI KETAKUTAN!"
          : "🚪 LARI KE " + (lv >= 10 ? LV[lv].gn : "PINTU PAGAR") + "!",
      W / 2,
      98,
      15,
      "#ffeb3b",
    );
  if (big.t > 0) {
    const k = 1 + 0.06 * Math.sin(fx * 14);
    X.save();
    X.translate(W / 2, H / 2 - 90);
    X.scale(k, k);
    X.globalAlpha = 0.6;
    rr(-420, -62, 840, 124, "rgba(0,0,0,.4)");
    big.l.forEach((q, i) => {
      X.font = "900 " + (i ? 30 : 44) + "px Impact,system-ui,sans-serif";
      X.textAlign = "center";
      X.lineWidth = 6;
      X.strokeStyle = "#000";
      X.strokeText(q, 0, i ? 42 : -10);
      X.fillStyle = i ? "#fff" : "#ffeb3b";
      X.fillText(q, 0, i ? 42 : -10);
    });
    X.restore();
  }
}
function loseQ() {
  const q =
    lv < 5
      ? "Balik sekarang! Cikgu nak jumpa mak ayah awak!"
      : lv < 10
        ? "Mari jumpa saya di bilik disiplin!"
        : lv < 15
          ? "Pergi ke bilik kaunselor sekarang! Cikgu nak bincang tentang sikap awak!"
          : lv < 20
            ? "Kamu ni hantu ke budak?! Esok pagi jumpa Cikgu di pejabat!"
            : lv < 25
              ? "Tekanan darah Cikgu naik lagi! Kita jumpa di bilik guru besar!"
              : lv < 30
                ? "Panggil pengawal keselamatan! Budak ni kena bawa jumpa pengetua!"
                : lv < 35
                  ? "Lari keliling padang sepuluh pusingan! Sekarang!"
                  : lv < 41
                    ? "Mari jumpa saya di bilik disiplin!"
                    : lv < 46
                      ? "Kadet! Tolak tubi lima puluh kali, Cikgu kira satu-satu!"
                      : lv < 51
                        ? "Naik bas sekarang! Duduk depan sebelah Cikgu sampai balik sekolah!"
                        : lv < 56
                          ? "Semua kertas peperiksaan awak Cikgu semak sendiri. Satu-satu!"
                          : lv < 61
                            ? "Naik pentas depan semua ibu bapa dan minta maaf!"
                            : "Rotan ini... sudah lama menantikan awak!";
  return 'Cikgu Salmah: "' + q + '"';
}
function over(t, c, l) {
  X.fillStyle = "rgba(5,5,25,.78)";
  X.fillRect(0, 0, W, H);
  txt(t, W / 2, 230, 64, c);
  l.forEach((s, i) => txt(s, W / 2, 310 + i * 30, 19, "#fff", "center", "normal"));
}
function frame(t) {
  /* menu & skrin pilihan: 30fps sudah memadai — separuh kerja CPU/GPU/bateri di luar level */
  if (
    (st == "menu" || st == "sel" || st == "shop" || st == "ach" || st == "set" || st == "dat") &&
    frame.m &&
    t - frame.m < 28
  ) {
    requestAnimationFrame(frame);
    return;
  }
  frame.m = t;
  pad();
  fpCls();
  let dt = B.fd(Math.min(0.05, (t - (frame.l || t)) / 1000));
  frame.l = t;
  FDT = dt;
  if (
    st == "vhs" ||
    st == "vhsc" ||
    st == "vhsd" ||
    st == "vhsm" ||
    st == "vhsw" ||
    st == "vhsx" ||
    st == "vhst" ||
    st == "vhsf"
  ) {
    vFrame(dt);
    requestAnimationFrame(frame);
    return;
  }
  if (st == "edit") {
    edFrame();
  } else if (st == "menu" || st == "sel" || st == "brief" || st == "shop") {
    const s0 = st;
    if (s0 != "brief") reset();
    st = s0;
    draw();
    s0 == "menu" ? menu() : s0 == "sel" ? selM() : s0 == "shop" ? shopM() : brief();
    if (0)
      over("PRANK CIKGU GARANG!", "#ffd54f", [
        "Kenakan Cikgu Salmah dengan 3 prank tanpa kantoi!",
        "🌶️ Sos cili → Cawan Kopi  |  🧴 Gam Gajah → Sofa  |  🧼 Sabun → Lantai bilik air",
        "Lari (Shift) menghasilkan bunyi — Cikgu akan curiga!",
        "Sorok di almari / bawah meja (Q) bila Cikgu hampir.",
        "",
        "▶ Tekan ENTER / Space atau ketik skrin untuk mula",
      ]);
  } else if (st == "set") {
    draw();
    setM();
  } else if (st == "dat") {
    draw();
    datM();
  } else {
    shk = Math.max(0, shk - dt * 28);
    if (st == "play") update(dt);
    Math.random = _R;
    draw();
    if (st == "pause") {
      over("JEDA", "#fff", ["Tekan P atau ketik skrin untuk sambung", "R: Ulang semula"]);
      pauseUI();
    }
    if (st == "lose")
      over(
        lv >= 36 && lv <= 37 ? "TAMAT! ⏰" : ALT ? "TERLALU KENYANG & TERHARU! 💖" : "KANTOI! 😱",
        ALT ? "#ff80ab" : "#ff5252",
        lv >= 36 && lv <= 37
          ? [mdLoseTxt(), LN(lv) + ": " + LV[lv].n, "", "Tekan R / Enter atau ketik skrin untuk cuba lagi"]
          : [
              ALT ? 'Cikgu Salmah: "Nah, makan kuih karipap ni lagi, sayang! 🥟💖"' : loseQ(),
              LN(lv) + ": " + LV[lv].n,
              "",
              "Tekan R / Enter atau ketik skrin untuk cuba lagi",
            ],
      );
    if (st == "win" && lv == 61) drawEnding();
    else if (st == "win")
      over("TAHNIAH! 🎉", "#69f0ae", [
        ...(lv == 36
          ? [LN(lv) + ": " + LV[lv].n + " tamat!", "Semua pelajar nakal berjaya ditangkap!"]
          : [
              LN(lv) +
                ": " +
                LV[lv].n +
                " tamat! " +
                (window.BKX && BKX[lv] && BKX[lv].win
                  ? BKX[lv].win
                  : lv == 73
                    ? "Cikgu Salmah dah kena perangkap!"
                    : lv == 74
                      ? "Cikgu Salmah dah kena prank cereal!"
                      : lv == 75
                        ? "TV Cikgu Salmah dah kena!"
                        : lv == 76
                          ? "Baju party Cikgu Salmah dah kena!"
                          : lv >= 15 && !XM()
                            ? "Cikgu lari lintang-pukang!"
                            : "Kamu lolos ikut pintu pagar!") +
                " 🏃‍♂️💨",
            ]),
        "Masa: " + tmf() + "  |  Dikesan Cikgu: " + det + " kali  |  Tahap: " + DF[dif].n,
        lv == 4
          ? "   🔓 BABAK 2 & Babak 2.25/2.5 dibuka!"
          : lv == 34
            ? "   🔓 BABAK 7: Kem Kadet dibuka!"
            : lv == 45
              ? "   🏆 BABAK 7 tamat — 🔓 Babak 8: Muzium & Zoo dibuka!"
              : lv == 50
                ? "   🏆 BABAK 8 tamat — 🔓 Babak 9: Peperiksaan dibuka!"
                : lv == 55
                  ? "   🏆 BABAK 9 tamat — 🔓 Babak 10: Majlis Anugerah dibuka!"
                  : lv == 60
                    ? OK(61)
                      ? "   🏆 BABAK 10 tamat — 🔓 LEVEL BONUS 51 dibuka!"
                      : "   🏆 BABAK 10 tamat — Tamatkan Level Rahsia 1998 untuk buka Bonus 51!"
                    : !LAST()
                      ? "   🔓 " + LN(window.RHN ? RHN(lv) : lv + 1) + " dibuka!"
                      : XM()
                        ? "   🎄 Selamat Hari Krismas! Misi tamat!"
                        : lv >= 35 && lv <= 40
                          ? "   🎮 Berjaya — tahniah!"
                          : "   🏆 Semua level tamat!",
        "Enter / ketik: " + (!LAST() ? "Level Seterusnya" : "Pilih Level") + "  |  R: Ulang  |  Esc: Pilih Level",
      ]);
  }
  B.ui();
  if (B.rng) Math.random = B.rng;
  requestAnimationFrame(frame);
}
