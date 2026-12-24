try {
  Object.keys(TRD).forEach((k) => {
    if (/\s/.test(k.trim()) && /[A-Za-z]/.test(k) && trFrag.indexOf(k) < 0) trFrag.push(k);
  });
  trFrag.sort((a, b) => b.length - a.length);
  trC.clear();
} catch (e) {}
