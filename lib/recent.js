// Recently viewed — browser-local only (like favourites and points).
// Tahnur Nuraiz shows "Recently Viewed" on the home page; here the same
// list is kept in localStorage under 'dbp-recent' (max 6 items).
export const RECENT_KEY = 'dbp-recent';

export function recordRecent(item) {
  try {
    const raw = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    const next = [item, ...raw.filter((r) => r.href !== item.href)].slice(0, 6);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch { /* ignore */ }
}

export function readRecent() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
  } catch {
    return [];
  }
}
