/* Sentuhan pada skrin Extras/Advance (#xt) tidak boleh tembus ke butang kanvas di belakangnya.
   Mesti dimuatkan PALING AWAL supaya pendengar ini berjalan dahulu. */
addEventListener(
  "pointerdown",
  (e) => {
    if (e.target && e.target.closest && e.target.closest("#xt")) e.stopImmediatePropagation();
  },
  true,
);
