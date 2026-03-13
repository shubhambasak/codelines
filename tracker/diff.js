function computeDailyDelta(todaySnapshot, yesterdaySnapshot) {
  if (!yesterdaySnapshot) {
    return {
      date: todaySnapshot.date,
      delta: todaySnapshot.total,
      note: "first day (no previous data)",
    };
  }

  const delta = todaySnapshot.total - yesterdaySnapshot.total;

  return {
    date: todaySnapshot.date,
    delta,
    note: "compared with yesterday",
  };
}

function computeLanguageDelta(todaySnapshot, yesterdaySnapshot) {
  const todayLangs = todaySnapshot.byLanguage || {};
  const yesterdayLangs = yesterdaySnapshot?.byLanguage || {};

  const allLanguages = new Set([
    ...Object.keys(todayLangs),
    ...Object.keys(yesterdayLangs),
  ]);

  const deltaByLanguage = {};

  for (const lang of allLanguages) {
    const todayCount = todayLangs[lang] || 0;
    const yesterdayCount = yesterdayLangs[lang] || 0;
    deltaByLanguage[lang] = todayCount - yesterdayCount;
  }

  return deltaByLanguage;
}
 
module.exports = {
  computeDailyDelta,
  computeLanguageDelta,
};

