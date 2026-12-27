/* ===== PRESTASI: had 60fps. Telefon 90/120/144Hz tidak perlu melukis 2x ganda (panas -> CPU/GPU diperlahankan -> lag). =====
   Matikan dengan localStorage pcg_fps = "0". */
(() => {
  try {
    if (localStorage.getItem("pcg_fps") == "0") return;
  } catch (e) {}
  const asal = frame,
    JARAK = 1000 / 60;
  let seterusnya = 0;
  frame = function (t) {
    if (t < seterusnya - 4) {
      requestAnimationFrame(frame);
      return;
    }
    seterusnya = Math.max(seterusnya + JARAK, t);
    asal(t);
  };
})();
