/* Lukisan ASAL Cikgu Salmah (top down) untuk cutscene — ikut setting Gaya Cikgu */
window.CIKGU = (x, y, a, sz = 1) => {
  const o = { x: T.x, y: T.y, a: T.a, st: T.st, seenT: T.seenT };
  Object.assign(T, { x: 0, y: 0, a, st: "patrol", seenT: 0 });
  X.save();
  X.translate(x, y);
  X.scale(sz, sz);
  try {
    drawT();
  } finally {
    X.restore();
    Object.assign(T, o);
  }
};
