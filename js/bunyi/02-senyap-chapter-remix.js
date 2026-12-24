/* senyapkan muzik game bila Chapter Remix dibuka */
(() => {
  const a = mPlay;
  mPlay = function (m, s, t) {
    if (!window.CR_open) a.apply(this, arguments);
  };
  try {
    const b = mnPlay;
    mnPlay = function (s, t) {
      if (!window.CR_open) b(s, t);
    };
  } catch (e) {}
})();
