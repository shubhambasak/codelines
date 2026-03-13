function getDateNDaysAgo(n = 1) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

module.exports = { getDateNDaysAgo };

