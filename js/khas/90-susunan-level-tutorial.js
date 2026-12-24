/* ===== v24: susunan Babak Khas (perangkap tikus = tutorial Level 1, piano = level terakhir) ===== */
(() => {
  window.RHO = [73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 72];
  window.RHN = (i) => {
    const k = RHO.indexOf(i);
    return k >= 0 && k < RHO.length - 1 ? RHO[k + 1] : i + 1;
  };
  RHO.forEach((i, k) => {
    LV[i].no = "Babak Khas: Level " + (k + 1);
    TRD[LV[i].no] = "Special Chapter: Level " + (k + 1);
  });
  const lama = LV[72].story,
    baru = "Misi terakhir Babak Khas! " + lama.replace(/^Babak Khas! /, "");
  TRD[baru] = "Final Special Chapter mission! " + String(TRD[lama] || "").replace(/^Special Chapter! /, "");
  LV[72].story = baru;
  const rs = reset;
  reset = function () {
    rs.apply(this, arguments);
    const k = RHO.indexOf(lv);
    if (k >= 0) LV[lv].ln = "Rumah Cikgu Salmah — " + (k ? "Babak Khas " + (k + 1) : "Tutorial");
  };
  /* ---- panduan tutorial ---- */
  const d = document.createElement("div");
  d.style.cssText =
    "position:fixed;left:50%;bottom:28%;transform:translateX(-50%);z-index:65;display:none;pointer-events:none;width:max-content;max-width:86vw;box-sizing:border-box;padding:10px 14px;border-radius:12px;border:2px solid #ffd54f;background:rgba(20,16,40,.9);color:#fff;font:bold 14px/1.45 system-ui,sans-serif;text-align:center";
  document.body.appendChild(d);
  const teks = () => {
    const en = LANG === "en",
      t = (m, e) => (en ? e : m),
      luar = window.RH_OUT && RH_OUT(),
      aksi = TCH ? t("butang AKSI", "the ACTION button") : t("kekunci E", "the E key"),
      sorok = TCH ? t("butang SOROK", "the HIDE button") : t("kekunci Q", "the Q key"),
      gerak = TCH ? t("joystik", "the joystick") : "WASD / ←↑↓→";
    if (pranks[73].set)
      return t(
        "5/5 Cari tempat sorok & tekan " + sorok + ". Tunggu Cikgu buka surat khabar.",
        "5/5 Find a hiding spot and press " + sorok + ". Wait for Teacher to open the newspaper.",
      );
    if (Z.n == 0)
      return luar
        ? t(
            "1/5 Gerak guna " + gerak + ". Pergi ke pasu bunga di kanan pintu untuk ambil perangkap.",
            "1/5 Move with " + gerak + ". Walk to the flower pot right of the door to take the trap.",
          )
        : t(
            "1/5 Perangkap ada di luar. Keluar ikut pintu depan.",
            "1/5 The trap is outside. Go out through the front door.",
          );
    if (luar)
      return t("2/5 Dah dapat! Masuk semula ikut pintu depan.", "2/5 Got it! Go back in through the front door.");
    if (Z.n == 1)
      return t(
        "3/5 Ikut anak panah ke meja antara dua tangga, tekan " + aksi + ". Jangan sampai Cikgu nampak!",
        "3/5 Follow the arrow to the table between the stairs and press " + aksi + ". Don't let Teacher see you!",
      );
    return t(
      "4/5 Tekan " + aksi + " sekali lagi untuk tutup dengan surat khabar.",
      "4/5 Press " + aksi + " again to cover it with the newspaper.",
    );
  };
  setInterval(() => {
    const on = lv == 73 && st == "play";
    d.style.display = on ? "block" : "none";
    if (on) {
      const s = teks();
      if (d.textContent !== s) d.textContent = s;
    }
  }, 200);
})();
