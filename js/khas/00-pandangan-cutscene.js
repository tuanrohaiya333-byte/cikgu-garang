/* pandangan cutscene halaman: muat selebar skrin, fokus fy kekal atas kotak dialog */
window.CSVIEW = (g, fy) => {
  const b = RHBY.bg,
    k = W / b.width,
    y = Math.min(44, Math.max(H - 150 - b.height * k, 290 - fy * k));
  g.translate(0, y);
  g.scale(k, k);
};
