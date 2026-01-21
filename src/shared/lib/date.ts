export function formatRelativeTime(isoDate: string) {
  const now = Date.now();
  const target = new Date(isoDate).getTime();
  const diffMinutes = Math.max(1, Math.round((now - target) / 1000 / 60));

  if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes === 1 ? '' : 's'} ago`;

  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;

  const diffDays = Math.round(diffHours / 24);
  return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
}
