import crypto from 'node:crypto';
import defaultProducts from './_default-products.js';
import { CLOSED_KEY, DEFAULT_CLOSED, cleanClosed, loadClosed } from './_closed-days.js';

// Products are stored in Upstash Redis (Vercel → Storage → Upstash for Redis).
// Connecting the database to the project adds these env vars automatically.
const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const KEY = 'coco:products';

async function redis(command) {
  const res = await fetch(REDIS_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command)
  });
  const data = await res.json();
  if (!res.ok || data.error) throw new Error(data.error || `Redis error ${res.status}`);
  return data.result;
}

function passwordOk(given) {
  if (!ADMIN_PASSWORD || typeof given !== 'string') return false;
  const a = crypto.createHash('sha256').update(given).digest();
  const b = crypto.createHash('sha256').update(ADMIN_PASSWORD).digest();
  return crypto.timingSafeEqual(a, b);
}

// Keep a product's photo list tidy: at most 12, each with an https link
function cleanImages(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter(im => im && typeof im.url === 'string' && /^https?:\/\//.test(im.url))
    .slice(0, 12)
    .map(im => ({
      url: im.url.slice(0, 500),
      thumb: typeof im.thumb === 'string' && /^https?:\/\//.test(im.thumb) ? im.thumb.slice(0, 500) : im.url.slice(0, 500),
      w: Math.max(1, parseInt(im.w, 10) || 1),
      h: Math.max(1, parseInt(im.h, 10) || 1),
      // where the photo is centred in its frame, and whether to show it whole
      pos: {
        x: Math.min(100, Math.max(0, Number(im.pos && im.pos.x) || (im.pos && im.pos.x === 0 ? 0 : 50))),
        y: Math.min(100, Math.max(0, Number(im.pos && im.pos.y) || (im.pos && im.pos.y === 0 ? 0 : 50)))
      },
      fit: im.fit === 'contain' ? 'contain' : 'cover'
    }));
}

// Optional cake decoration offered in the cart (one per cake, price by cake size)
const DECO_KEY = 'coco:shop:decoration';
const DEFAULT_DECORATION = { enabled: false, name: { en: 'Fruit decoration', lt: 'Vaisių dekoracija' }, priceSmall: 0, priceLarge: 0 };

function cleanDecoration(d) {
  if (!d || typeof d !== 'object') return null;
  const str = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
  const price = v => Math.max(0, Math.min(999, Math.round((Number(v) || 0) * 100) / 100));
  const en = str(d.name && d.name.en, 60), lt = str(d.name && d.name.lt, 60);
  return { enabled: !!d.enabled, name: { en: en || lt || 'Decoration', lt: lt || en || 'Dekoracija' }, priceSmall: price(d.priceSmall), priceLarge: price(d.priceLarge) };
}

async function loadDecoration() {
  const stored = await redis(['GET', DECO_KEY]);
  return stored ? (cleanDecoration(JSON.parse(stored)) || DEFAULT_DECORATION) : DEFAULT_DECORATION;
}

const CATS_KEY = 'coco:shop:categories';
const DEFAULT_CATEGORIES = [
  { id: 'cakes', name: { en: 'Cakes', lt: 'Tortai' } },
  { id: 'bars', name: { en: 'Bars & Cookies', lt: 'Batonėliai & Sausainiai' } },
  { id: 'vegan', name: { en: 'Vegan Options', lt: 'Veganiški' } }
];

// Shop sections (filter buttons): id + name in both languages, in display order
function cleanCategories(list) {
  if (!Array.isArray(list) || !list.length || list.length > 30) return null;
  const seen = new Set();
  const out = [];
  for (const c of list) {
    let id = String(c && c.id || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40);
    const en = typeof (c && c.name && c.name.en) === 'string' ? c.name.en.trim().slice(0, 60) : '';
    const lt = typeof (c && c.name && c.name.lt) === 'string' ? c.name.lt.trim().slice(0, 60) : '';
    if (!id) id = (en || lt).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'section';
    while (seen.has(id)) id += '-2';
    seen.add(id);
    out.push({ id, name: { en: en || lt || id, lt: lt || en || id } });
  }
  return out;
}

async function loadCategories() {
  const stored = await redis(['GET', CATS_KEY]);
  return stored ? JSON.parse(stored) : DEFAULT_CATEGORIES;
}

function isValidProduct(p) {
  return p && typeof p === 'object'
    && Number.isFinite(Number(p.id))
    && Number.isFinite(Number(p.price))
    && typeof p.category === 'string';
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (!REDIS_URL || !REDIS_TOKEN) {
    if (req.method === 'GET') {
      return res.status(200).json({ products: defaultProducts, categories: DEFAULT_CATEGORIES, closed: DEFAULT_CLOSED, decoration: DEFAULT_DECORATION, source: 'default', storage: false });
    }
    return res.status(500).json({ success: false, message: 'Database is not connected. Add Upstash Redis in Vercel → Storage.' });
  }

  try {
    if (req.method === 'GET') {
      const [stored, categories, closed, decoration] = await Promise.all([redis(['GET', KEY]), loadCategories(), loadClosed(), loadDecoration()]);
      if (stored) {
        return res.status(200).json({ products: JSON.parse(stored), categories, closed, decoration, source: 'saved', storage: true });
      }
      return res.status(200).json({ products: defaultProducts, categories, closed, decoration, source: 'default', storage: true });
    }

    if (!ADMIN_PASSWORD) {
      return res.status(500).json({ success: false, message: 'ADMIN_PASSWORD is not set in Vercel environment variables.' });
    }

    const password = req.headers['x-admin-password'];
    if (!passwordOk(password)) {
      return res.status(401).json({ success: false, message: 'Wrong password.' });
    }

    // POST = just check the password (used by the login screen)
    if (req.method === 'POST') {
      return res.status(200).json({ success: true });
    }

    if (req.method === 'PUT') {
      const products = req.body && req.body.products;
      if (!Array.isArray(products) || !products.every(isValidProduct)) {
        return res.status(400).json({ success: false, message: 'Invalid product list.' });
      }
      const tidy = products.map(p => {
        const images = cleanImages(p.images);
        return { ...p, images, image: images.length ? images[0].url : (typeof p.image === 'string' ? p.image : '') };
      });
      if (req.body.categories !== undefined) {
        const categories = cleanCategories(req.body.categories);
        if (!categories) return res.status(400).json({ success: false, message: 'Keep at least one shop section.' });
        await redis(['SET', CATS_KEY, JSON.stringify(categories)]);
      }
      if (req.body.closed !== undefined) {
        const closed = cleanClosed(req.body.closed);
        if (!closed) return res.status(400).json({ success: false, message: 'Invalid closed days.' });
        await redis(['SET', CLOSED_KEY, JSON.stringify(closed)]);
      }
      if (req.body.decoration !== undefined) {
        const decoration = cleanDecoration(req.body.decoration);
        if (!decoration) return res.status(400).json({ success: false, message: 'Invalid decoration settings.' });
        await redis(['SET', DECO_KEY, JSON.stringify(decoration)]);
      }
      await redis(['SET', KEY, JSON.stringify(tidy)]);
      return res.status(200).json({ success: true, count: products.length });
    }

    return res.status(405).json({ success: false, message: 'Method not allowed' });
  } catch (error) {
    console.error('Products API error:', error);
    return res.status(500).json({ success: false, message: 'Could not reach the database. Try again.' });
  }
}
