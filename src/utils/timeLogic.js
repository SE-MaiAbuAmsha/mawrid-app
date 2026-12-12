export function isReportStale(lastUpdated) {
  if (!lastUpdated) return false;

  const now = new Date();
  const past = new Date(lastUpdated);

  const diffInHours = (now - past) / (1000 * 60 * 60);

  return diffInHours > 6;
}
