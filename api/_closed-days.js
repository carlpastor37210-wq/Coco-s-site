// Days the café is closed for pick-up: weekdays (0 = Sunday … 6 = Saturday)
// and date ranges. Edited in admin (Shop desserts → Closed days).
const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
export const CLOSED_KEY = 'coco:shop:closed';

// Used until closed days are saved in admin for the first time
export const DEFAULT_CLOSED = {
  weekdays: [1],
  dates: [
    { from: '2026-12-25', to: '2026-12-25', note: 'Christmas' },
    { from: '2027-01-01', to: '2027-01-01', note: 'New Year' }
  ]
};

const YMD = /^\d{4}-\d{2}-\d{2}$/;

export function cleanClosed(c) {
  if (!c || typeof c !== 'object') return null;
  const weekdays = [...new Set((Array.isArray(c.weekdays) ? c.weekdays : [])
    .map(Number).filter(n => Number.isInteger(n) && n >= 0 && n <= 6))].sort();
  const dates = (Array.isArray(c.dates) ? c.dates : [])
    .filter(d => d && YMD.test(d.from))
    .slice(0, 200)
    .map(d => {
      let from = d.from, to = YMD.test(d.to) ? d.to : d.from;
      if (to < from) [from, to] = [to, from];
      return { from, to, note: typeof d.note === 'string' ? d.note.trim().slice(0, 60) : '' };
    })
    .sort((a, b) => a.from.localeCompare(b.from));
  return { weekdays, dates };
}

export function isClosedDate(closed, ymd) {
  if (!closed || !YMD.test(ymd)) return false;
  const day = new Date(ymd + 'T00:00:00Z').getUTCDay();
  if ((closed.weekdays || []).includes(day)) return true;
  return (closed.dates || []).some(d => ymd >= d.from && ymd <= d.to);
}

export async function loadClosed() {
  if (!REDIS_URL || !REDIS_TOKEN) return DEFAULT_CLOSED;
  const res = await fetch(REDIS_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(['GET', CLOSED_KEY])
  });
  const data = await res.json();
  if (!res.ok || data.error) throw new Error(data.error || `Redis error ${res.status}`);
  return data.result ? (cleanClosed(JSON.parse(data.result)) || DEFAULT_CLOSED) : DEFAULT_CLOSED;
}
