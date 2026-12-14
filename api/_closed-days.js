// Opening hours for pick-up: regular hours per weekday (0 = Sunday … 6 = Saturday),
// weekdays the café is closed, and special days (closed, or open with other hours).
// Edited in admin (Shop desserts → Opening hours & closed days).
const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
export const CLOSED_KEY = 'coco:shop:closed';

export const DEFAULT_OPEN = '10:00';
export const DEFAULT_CLOSE = '18:00';
const allWeek = () => Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(n => [n, { open: DEFAULT_OPEN, close: DEFAULT_CLOSE }]));

// Used until hours are saved in admin for the first time
export const DEFAULT_CLOSED = {
  weekdays: [1],
  hours: allWeek(),
  dates: [
    { from: '2026-12-25', to: '2026-12-25', note: 'Christmas', open: '', close: '' },
    { from: '2027-01-01', to: '2027-01-01', note: 'New Year', open: '', close: '' }
  ]
};

const YMD = /^\d{4}-\d{2}-\d{2}$/;
const HM = /^([01]\d|2[0-3]):[0-5]\d$/;
export const toMin = hm => Number(hm.slice(0, 2)) * 60 + Number(hm.slice(3, 5));

// A valid open/close pair, or null
function cleanPair(open, close) {
  if (!HM.test(open || '') || !HM.test(close || '')) return null;
  return toMin(close) > toMin(open) ? { open, close } : null;
}

export function cleanClosed(c) {
  if (!c || typeof c !== 'object') return null;
  const weekdays = [...new Set((Array.isArray(c.weekdays) ? c.weekdays : [])
    .map(Number).filter(n => Number.isInteger(n) && n >= 0 && n <= 6))].sort();
  const hours = allWeek();
  for (const n of Object.keys(hours)) {
    const h = c.hours && c.hours[n];
    const pair = h && cleanPair(h.open, h.close);
    if (pair) hours[n] = pair;
  }
  const dates = (Array.isArray(c.dates) ? c.dates : [])
    .filter(d => d && YMD.test(d.from))
    .slice(0, 200)
    .map(d => {
      let from = d.from, to = YMD.test(d.to) ? d.to : d.from;
      if (to < from) [from, to] = [to, from];
      const pair = cleanPair(d.open, d.close);   // no hours = closed that day
      return { from, to, note: typeof d.note === 'string' ? d.note.trim().slice(0, 60) : '', open: pair ? pair.open : '', close: pair ? pair.close : '' };
    })
    .sort((a, b) => a.from.localeCompare(b.from));
  return { weekdays, hours, dates };
}

// Hours for one date: { open, close }, or null when closed. Special days win over the weekly plan.
export function hoursFor(closed, ymd) {
  if (!closed || !YMD.test(ymd)) return null;
  const special = (closed.dates || []).find(d => ymd >= d.from && ymd <= d.to);
  if (special) return special.open && special.close ? { open: special.open, close: special.close } : null;
  const day = new Date(ymd + 'T00:00:00Z').getUTCDay();
  if ((closed.weekdays || []).includes(day)) return null;
  return (closed.hours && closed.hours[day]) || { open: DEFAULT_OPEN, close: DEFAULT_CLOSE };
}

export function isClosedDate(closed, ymd) {
  return YMD.test(ymd || '') && !hoursFor(closed, ymd);
}

// Is a pick-up window like "10:00 - 12:00" inside that day's hours?
export function slotFits(closed, ymd, slot) {
  const h = hoursFor(closed, ymd);
  const m = /^(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})$/.exec(String(slot || '').trim());
  if (!h || !m) return false;
  return toMin(m[1]) >= toMin(h.open) && toMin(m[2]) <= toMin(h.close);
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
