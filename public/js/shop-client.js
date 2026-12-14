// ============================================
// TRANSLATIONS
// ============================================
const translations = {
  en: {
    orderTitle: "Order Our Desserts",
    orderSubtitle: "Fresh handmade desserts to pick up at our café in Kaunas",
    chooseSize: "Choose a size", chooseSizePrice: "Choose a size to see the price",
    pickupOnly: "Pick-up at Daukšos g. 27, Kaunas",
    advanceOrder: "Minimum 3 days advance order",
    deliveryAvailable: "Delivery available in Kaunas area",
    backHome: "Back home",
    filterAll: "All",
    filterCakes: "Cakes",
    filterBars: "Bars & Cookies",
    filterVegan: "Vegan Options",
    yourOrder: "Your Order",
    cartEmpty: "Your cart is empty",
    subtotal: "Subtotal:",
    deliveryFeeNote: "Delivery fee calculated at checkout",
    clearCart: "Clear cart",
    proceedCheckout: "Proceed to Checkout",
    completeOrder: "Complete Your Order",
    minAdvance: "Minimum 3 days advance notice required",
    customerInfo: "Customer Information",
    fullName: "Full Name *",
    email: "Email *",
    phone: "Phone *",
    orderType: "Order Type",
    pickup: "Pick-up",
    delivery: "Delivery",
    pickupDetails: "Pick-up Details",
    pickupDate: "Pick-up Date *",
    preferredTime: "Preferred Time *",
    selectTime: "Select time",
    deliveryDetails: "Delivery Details",
    deliveryAddress: "Delivery Address *",
    deliveryDate: "Delivery Date *",
    specialRequests: "Special Requests",
    customOrderLine: "Need something custom?",
    customOrderLink: "Email us",
    customCardTitle: "Can't find what you're looking for?",
    customCardText: "We also bake to order. Tell us what you have in mind and we'll get back to you.",
    customCardBtn: "Email us",
    pickDateFirst: "Choose a date first",
    customSize: "Custom size",
    customSizeOption: "Custom size – price on request",
    priceOnRequest: "Price on request",
    customSizeNote: "We'll contact you about the size and price.",
    decoFor: "for",
    decoAdd: "Add",
    decoSmall: "small cake",
    decoLarge: "large cake",
    orderSummary: "Order Summary",
    deliveryLabel: "Delivery:",
    total: "Total:",
    placeOrder: "Place Order",
    orderSuccess: "Order Placed Successfully!",
    orderThankYou: "Thank you for your order! We'll confirm it shortly via email.",
    confirmationSent: "A confirmation has been sent to",
    continueShopping: "Continue Shopping",
    placingOrder: "Placing your order...",
    addToCart: "Add",
    contains: "Contains:",
    selectSize: "Select size:",
    addToCartBtn: "Add to Cart",
    closeModal: "Close",
  },
  lt: {
    orderTitle: "Mūsų desertų pasirinkimai",
    orderSubtitle: "Šviežiai pagamintus desertus galite atsiimti mūsų kavinėje Kaune",
    chooseSize: "Pasirinkite dydį", chooseSizePrice: "Pasirinkite dydį ir pamatysite kainą",
    pickupOnly: "Atsiėmimas Daukšos g. 27, Kaune",
    advanceOrder: "Išankstinį užsakymą pateikti mažiausiai prieš tris dienas",
    deliveryAvailable: "Pristatymas Kauno mieste",
    backHome: "Į pradžią",
    filterAll: "Visi",
    filterCakes: "Tortai",
    filterBars: "Batonėliai & Sausainiai",
    filterVegan: "Veganiški",
    yourOrder: "Jūsų užsakymas",
    cartEmpty: "Krepšelis tuščias",
    subtotal: "Tarpinė suma:",
    deliveryFeeNote: "Pristatymo mokestis skaičiuojamas atsiskaitymo metu",
    clearCart: "Išvalyti krepšelį",
    proceedCheckout: "Pereiti prie apmokėjimo",
    completeOrder: "Užbaikite užsakymą",
    minAdvance: "Išankstinį užsakymą pateikti mažiausiai prieš tris dienas",
    customerInfo: "Kliento informacija",
    fullName: "Vardas Pavardė *",
    email: "El. paštas *",
    phone: "Telefonas *",
    orderType: "Užsakymo tipas",
    pickup: "Atsiėmimas",
    delivery: "Pristatymas",
    pickupDetails: "Atsiėmimo informacija",
    pickupDate: "Atsiėmimo data *",
    preferredTime: "Pageidaujamas laikas *",
    selectTime: "Pasirinkite laiką",
    deliveryDetails: "Pristatymo informacija",
    deliveryAddress: "Pristatymo adresas *",
    deliveryDate: "Pristatymo data *",
    specialRequests: "Ypatingi pageidavimai",
    customOrderLine: "Reikia kažko ypatingo?",
    customOrderLink: "Parašykite mums",
    customCardTitle: "Neradote, ko ieškojote?",
    customCardText: "Kepame ir pagal užsakymą. Parašykite, ko norėtumėte, ir mes su jumis susisieksime.",
    customCardBtn: "Parašykite mums",
    pickDateFirst: "Pirmiausia pasirinkite datą",
    customSize: "Individualus dydis",
    customSizeOption: "Individualus dydis – kaina sutartinė",
    priceOnRequest: "Kaina sutartinė",
    customSizeNote: "Susisieksime su jumis dėl dydžio ir kainos.",
    decoFor: "Tortui:",
    decoAdd: "Pridėti",
    decoSmall: "mažam tortui",
    decoLarge: "dideliam tortui",
    orderSummary: "Užsakymo suvestinė",
    deliveryLabel: "Pristatymas:",
    total: "Viso:",
    placeOrder: "Pateikti užsakymą",
    orderSuccess: "Užsakymas pateiktas sėkmingai!",
    orderThankYou: "Ačiū už jūsų užsakymą! Netrukus patvirtinsime jį el. paštu.",
    confirmationSent: "Patvirtinimas išsiųstas",
    continueShopping: "Tęsti apsipirkimą",
    placingOrder: "Pateikiamas užsakymas...",
    addToCart: "Pridėti",
    contains: "Sudėtyje alergenai:",
    selectSize: "Pasirinkite dydį:",
    addToCartBtn: "Į krepšelį",
    closeModal: "Uždaryti",
  }
};

let currentLang = localStorage.getItem('coco_lang') || 'en';

function t(key) {
  return translations[currentLang][key] || translations['en'][key] || key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = t(key);
    } else {
      el.textContent = t(key);
    }
  });
  renderProducts(activeFilter || 'all');
  updateCartUI();
  renderPickupTimes();
  renderClosedHint();
  updateCustomLinks();
  if (typeof updateSummary === 'function') updateSummary();
}

// ============================================
// PRODUCT DATA — loads from admin or defaults
// ============================================
const dessertPlaceholderImage = 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80';

// Each size has its own full price (older data: extra on top of the base price)
function variantPrice(p, v) {
  if (v && v.price !== undefined && v.price !== null && v.price !== '' && Number.isFinite(Number(v.price))) return Number(v.price);
  return (Number(p.price) || 0) + (Number(v && v.priceModifier) || 0);
}

// How a photo sits in its frame (set in admin with "Adjust"): focus point + crop or whole photo
function photoStyle(ph) {
  if (!ph) return '';
  const x = ph.pos && Number.isFinite(ph.pos.x) ? ph.pos.x : 50;
  const y = ph.pos && Number.isFinite(ph.pos.y) ? ph.pos.y : 50;
  return `object-position:${x}% ${y}%;object-fit:${ph.fit === 'contain' ? 'contain' : 'cover'};`;
}

// A product's photos: uploaded ones (images), or the older single link (image)
function productPhotos(p) {
  if (Array.isArray(p.images) && p.images.length) return p.images;
  return p.image ? [{ url: p.image, thumb: p.image }] : [];
}

const defaultProducts = [
  { id: 1, price: 2.50, category: "bars", hasVariants: false, variants: [], 
    name_en: "Banana bread", name_lt: "Bananų duona", 
    description_en: "Soft, cozy loaf with a rich banana flavour and a tender crumb.", description_lt: "Minkšta, švelnios tekstūros, su sodriu bananų skoniu.", 
    allergens_en: "Dairy, Eggs, Gluten", allergens_lt: "Pieno produktai, Kiaušiniai, Glitimas", badge_en: "Bestseller", badge_lt: "Populiariausias" },
  { id: 2, price: 1.20, category: "bars", hasVariants: false, variants: [], 
    name_en: "Choco Chips Cookies", name_lt: "Šokoladiniai sausainiai", 
    description_en: "Chunky cookies with buttery dough and melted chocolate pockets.", description_lt: "Sviestinės tešlos sausainis su šokolado gabaliukais.", 
    allergens_en: "Dairy, Eggs, Gluten", allergens_lt: "Pieno produktai, Kiaušiniai, Glitimas", badge_en: "Freshly baked", badge_lt: "Šviežiai iškepta" },
  { id: 3, price: 3.50, category: "bars", hasVariants: false, variants: [], 
    name_en: "Tinginys (Raspberry / Orange-Choco)", name_lt: "Tinginys (aviečių arba apelsinų / šokolado)", 
    description_en: "A delicate, sliceable dessert with fruit and chocolate notes.", description_lt: "Tradicinis pjaustomas desertas su vaisių ir šokolado natomis.", 
    allergens_en: "Dairy, Gluten", allergens_lt: "Pieno produktai, Glitimas", badge_en: "Seasonal", badge_lt: "Sezoninis" },
  { id: 4, price: 3.20, category: "bars", hasVariants: false, variants: [], 
    name_en: "Brownies", name_lt: "Brauniai (Brownies)", 
    description_en: "Fudgy brownies with a shiny crackled top and deep chocolate flavour.", description_lt: "Sodraus šokolado pyragaitis traškia plutele.", 
    allergens_en: "Dairy, Eggs, Gluten", allergens_lt: "Pieno produktai, Kiaušiniai, Glitimas", badge_en: "Classic", badge_lt: "Klasika" },
  { id: 5, price: 3.20, category: "bars", hasVariants: false, variants: [], 
    name_en: "Lemonies (Lemon brownies)", name_lt: "Citrininiai brauniai (Lemonies)", 
    description_en: "Bright lemony brownies with a soft, tangy finish.", description_lt: "Gaivus citrininis pyragaitis švelniu saldžiarūgščiu aromatu.", 
    allergens_en: "Dairy, Eggs, Gluten", allergens_lt: "Pieno produktai, Kiaušiniai, Glitimas", badge_en: "New", badge_lt: "Naujiena" },
  { id: 6, price: 5.00, category: "cakes", hasVariants: true, variants: [{ label: "Small (4-6 pax)", priceModifier: 0 }, { label: "Medium (8-10 pax)", priceModifier: 8 }, { label: "Large (12-14 pax)", priceModifier: 18 }], 
    name_en: "Basque Cheesecake (GF)", name_lt: "Baskų Sūrio pyragas (GF)", 
    description_en: "A creamy baked cheesecake with a caramelised top and gluten-free base.", description_lt: "Kreminis sūrio pyragas, tinkantis žmonėms, netoleruojantiems glitimo.", 
    allergens_en: "Dairy, Eggs", allergens_lt: "Pieno produktai, Kiaušiniai", badge_en: "GF", badge_lt: "Be glitimo" },
  { id: 7, price: 5.00, category: "cakes", hasVariants: true, variants: [{ label: "Small (4-6 pax)", priceModifier: 0 }, { label: "Medium (8-10 pax)", priceModifier: 8 }, { label: "Large (12-14 pax)", priceModifier: 18 }], 
    name_en: "Pistachio Cheesecake (GF)", name_lt: "Pistacijų Sūrio pyragas (GF)", 
    description_en: "Nutty, elegant, and rich with roasted pistachio flavour.", description_lt: "Skrudintų pistacijų skonio pyragas, tinkantis žmonėms, netoleruojantiems glitimo.", 
    allergens_en: "Dairy", allergens_lt: "Pieno produktai", badge_en: "GF", badge_lt: "Be glitimo" },
  { id: 8, price: 4.50, category: "cakes", hasVariants: true, variants: [{ label: "Small (4-6 pax)", priceModifier: 0 }, { label: "Medium (8-10 pax)", priceModifier: 7 }, { label: "Large (12-14 pax)", priceModifier: 15 }], 
    name_en: "Biscoff Cheesecake", name_lt: "Biscoff Sūrio pyragas", 
    description_en: "Silky cheesecake layered with caramelised biscuit notes.", description_lt: "Šilkinis sūrio pyragas su karamelizuotų sausainių natomis.", 
    allergens_en: "Dairy, Gluten", allergens_lt: "Pieno produktai, Glitimas", badge_en: "Fan favourite", badge_lt: "Mėgstamiausias" },
  { id: 9, price: 4.00, category: "cakes", hasVariants: true, variants: [{ label: "Small (4-6 pax)", priceModifier: 0 }, { label: "Medium (8-10 pax)", priceModifier: 7 }, { label: "Large (12-14 pax)", priceModifier: 15 }], 
    name_en: "Carrot Cake", name_lt: "Morkų tortas", 
    description_en: "Moist carrot cake with warming spices and cream cheese frosting.", description_lt: "Drėgnas morkų biskvitas, pagardintas šildančiais prieskoniais ir kreminio sūrio glaistu.", 
    allergens_en: "Dairy, Eggs, Gluten", allergens_lt: "Pieno produktai, Kiaušiniai, Glitimas", badge_en: "Classic", badge_lt: "Klasika" },
  { id: 10, price: 4.50, category: "cakes", hasVariants: true, variants: [{ label: "Small (4-6 pax)", priceModifier: 0 }, { label: "Medium (8-10 pax)", priceModifier: 7 }, { label: "Large (12-14 pax)", priceModifier: 15 }], 
    name_en: "Poppy Seed/Lemon Cake", name_lt: "Aguonų/citrinų tortas", 
    description_en: "A fragrant cake with citrus brightness and a tender crumb.", description_lt: "Švelnios tekstūros tortas su citrusinių vaisių gaivumu.", 
    allergens_en: "Dairy, Eggs, Gluten", allergens_lt: "Pieno produktai, Kiaušiniai, Glitimas", badge_en: "Seasonal", badge_lt: "Sezoninis" },
  { id: 11, price: 4.00, category: "cakes", hasVariants: true, variants: [{ label: "Small (4-6 pax)", priceModifier: 0 }, { label: "Medium (8-10 pax)", priceModifier: 7 }, { label: "Large (12-14 pax)", priceModifier: 15 }], 
    name_en: "Mousse Cake (Mango / Strawberry)", name_lt: "Putėsio pyragas (mango / braškių)", 
    description_en: "Light mousse layers with bold colour and layered flavour.", description_lt: "Švelnus biskvitas su aromatingu putėsio sluoksniu.", 
    allergens_en: "Dairy, Eggs, Gluten", allergens_lt: "Pieno produktai, Kiaušiniai, Glitimas", badge_en: "Limited", badge_lt: "Ribotas kiekis" },
  { id: 12, price: 5.00, category: "cakes", hasVariants: true, variants: [{ label: "Small (4-6 pax)", priceModifier: 0 }, { label: "Medium (8-10 pax)", priceModifier: 8 }, { label: "Large (12-14 pax)", priceModifier: 18 }], 
    name_en: "Chocolate Fudge", name_lt: "Šokoladinis Fudge tortas", 
    description_en: "A rich chocolate cake with smooth fudge filling and ganache finish.", description_lt: "Sodrus šokoladinis tortas su ganašo papuošimais.", 
    allergens_en: "Dairy, Eggs, Gluten", allergens_lt: "Pieno produktai, Kiaušiniai, Glitimas", badge_en: "House special", badge_lt: "Firminis" },
  { id: 13, price: 5.00, category: "vegan", hasVariants: false, variants: [], 
    name_en: "Vegan Tiramisu", name_lt: "Veganiškas Tiramisu", 
    description_en: "Creamy vegan tiramisu with espresso depth and a soft finish.", description_lt: "Kreminis veganiškas tiramisu.", 
    allergens_en: "Cashews", allergens_lt: "Anakardžiai", badge_en: "Vegan", badge_lt: "Veganiškas" },
  { id: 14, price: 4.50, category: "vegan", hasVariants: false, variants: [], 
    name_en: "Vegan Cheesecake (Blueberry/Cardamom)", name_lt: "Veganiškas Sūrio pyragas (Mėlynių/Kardamono)", 
    description_en: "Silky vegan cheesecake with berry and cardamom notes.", description_lt: "Šilkinis veganiškas sūrio pyragas su uogų ir kardamono natomis.", 
    allergens_en: "Almonds, Cashews · Sugar-free", allergens_lt: "Migdolai, Anakardžiai · Be cukraus", badge_en: "Sugar-free", badge_lt: "Be cukraus" },
  { id: 15, price: 4.50, category: "vegan", hasVariants: false, variants: [], 
    name_en: "Vegan Cheesecake (Raspberry/Mango)", name_lt: "Veganiškas Sūrio pyragas (Aviečių/Mango)", 
    description_en: "A bright, fruity dessert with tropical depth and a creamy texture.", description_lt: "Kreminės tekstūros, vaisinio skonio pyragas.", 
    allergens_en: "Almonds, Cashews · Sugar-free", allergens_lt: "Migdolai, Anakardžiai · Be cukraus", badge_en: "Vegan", badge_lt: "Veganiškas" },
];

// Products come from /api/products (shared by every device).
// defaultProducts is only a fallback if the server can't be reached.
let productsCache = defaultProducts;
let productsLoaded = false;   // until the real products arrive, show loading cards (not the sample desserts)
let activeFilter = 'all';

function getProducts() {
  return productsCache;
}

// Earliest allowed pick-up date (today + 3 days), as YYYY-MM-DD in local time
const ADVANCE_DAYS = 3;
function earliestOrderDate() {
  const d = new Date();
  d.setDate(d.getDate() + ADVANCE_DAYS);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Opening hours for pick-up (set in admin). Loaded with the products.
let closedDays = { weekdays: [1], hours: {}, dates: [] };
const DEFAULT_HOURS = { open: '10:00', close: '18:00' };
const SLOT_MINUTES = 120;   // pick-up windows of 2 hours
const WEEKDAY_NAMES = {
  en: ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'],
  lt: ['sekmadieniais', 'pirmadieniais', 'antradieniais', 'trečiadieniais', 'ketvirtadieniais', 'penktadieniais', 'šeštadieniais']
};
const isYmd = v => /^\d{4}-\d{2}-\d{2}$/.test(v || '');
const toMin = hm => Number(hm.slice(0, 2)) * 60 + Number(hm.slice(3, 5));
const toHm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

// { open, close } for a date, or null when closed. Special days win over the weekly plan.
function hoursFor(ymd) {
  if (!isYmd(ymd)) return null;
  const special = (closedDays.dates || []).find(d => ymd >= d.from && ymd <= (d.to || d.from));
  if (special) return special.open && special.close ? { open: special.open, close: special.close } : null;
  const day = new Date(ymd + 'T00:00:00Z').getUTCDay();
  if ((closedDays.weekdays || []).includes(day)) return null;
  return (closedDays.hours && closedDays.hours[day]) || DEFAULT_HOURS;
}

function isClosedDate(ymd) {
  return isYmd(ymd) && !hoursFor(ymd);
}

// "10:00 - 12:00", "12:00 - 14:00", … ending at closing time
function pickupSlots(ymd) {
  const h = hoursFor(ymd);
  if (!h) return [];
  const slots = [];
  const end = toMin(h.close);
  for (let a = toMin(h.open); a < end; a += SLOT_MINUTES) {
    const b = Math.min(a + SLOT_MINUTES, end);
    if (b - a >= 30) slots.push(`${toHm(a)} - ${toHm(b)}`);
  }
  return slots;
}

function renderPickupTimes() {
  const sel = document.getElementById('pickupTime');
  const date = document.getElementById('pickupDate');
  if (!sel) return;
  const prev = sel.value;
  const slots = date && date.value ? pickupSlots(date.value) : [];
  sel.innerHTML = '';
  const first = document.createElement('option');
  first.value = '';
  first.textContent = slots.length ? t('selectTime') : t('pickDateFirst');
  sel.appendChild(first);
  slots.forEach(s => {
    const o = document.createElement('option');
    o.value = s;
    o.textContent = s;
    sel.appendChild(o);
  });
  if (slots.includes(prev)) sel.value = prev;
}

function formatShortDate(ymd) {
  const d = new Date(ymd + 'T12:00:00Z');
  return d.toLocaleDateString(currentLang === 'lt' ? 'lt-LT' : 'en-GB', { day: 'numeric', month: currentLang === 'lt' ? 'long' : 'short', timeZone: 'UTC' });
}

function formatRange(d) {
  return d.to && d.to !== d.from ? `${formatShortDate(d.from)} – ${formatShortDate(d.to)}` : formatShortDate(d.from);
}

// "Closed on Mondays and on 25 Dec. Special hours: 24 Dec 10:00–15:00": only days still to come
function renderClosedHint() {
  const box = document.getElementById('closedHint');
  if (!box) return;
  const lang = currentLang === 'lt' ? 'lt' : 'en';
  const days = [1, 2, 3, 4, 5, 6, 0].filter(n => (closedDays.weekdays || []).includes(n)).map(n => WEEKDAY_NAMES[lang][n]);
  const earliest = earliestOrderDate();
  const upcoming = (closedDays.dates || []).filter(d => (d.to || d.from) >= earliest);
  const closedDates = upcoming.filter(d => !(d.open && d.close)).slice(0, 8).map(formatRange);
  const special = upcoming.filter(d => d.open && d.close).slice(0, 6).map(d => `${formatRange(d)} ${d.open}–${d.close}`);
  const closedParts = [];
  if (days.length) closedParts.push(days.join(', '));
  if (closedDates.length) closedParts.push(closedDates.join(', '));
  const sentences = [];
  if (closedParts.length) {
    sentences.push(lang === 'lt'
      ? `Nedirbame ${closedParts.join(' ir ').replace(/\.$/, '')}.`
      : `We're closed on ${closedParts.join(' and on ')}.`);
  }
  if (special.length) {
    sentences.push(lang === 'lt' ? `Kitokios darbo valandos: ${special.join(', ')}.` : `Special hours: ${special.join(', ')}.`);
  }
  if (!sentences.length) { box.hidden = true; return; }
  box.innerHTML = '<i class="fas fa-calendar-xmark"></i>';
  box.appendChild(document.createTextNode(sentences.join(' ')));
  box.hidden = false;
}

function checkPickupDate() {
  const input = document.getElementById('pickupDate');
  const err = document.getElementById('pickupDateError');
  if (!input) return true;
  const closed = isClosedDate(input.value);
  if (err) {
    err.textContent = currentLang === 'lt' ? 'Tą dieną nedirbame. Pasirinkite kitą datą.' : "We're closed that day. Please pick another date.";
    err.hidden = !closed;
  }
  if (closed) input.value = '';
  renderPickupTimes();
  return !closed;
}

// ============================================
// SIZE NAMES — English label, Lithuanian label (from admin, or translated)
// ============================================
const CUSTOM_SIZE = 'Custom size';

function autoLt(label) {
  return String(label || '')
    .replace(/\bExtra large\b/gi, 'Labai didelis')
    .replace(/\bSmall\b/gi, 'Mažas')
    .replace(/\bMedium\b/gi, 'Vidutinis')
    .replace(/\bLarge\b/gi, 'Didelis')
    .replace(/\bSlice\b/gi, 'Gabalėlis')
    .replace(/\bWhole\b/gi, 'Visas')
    .replace(/\bpax\b/gi, 'asm.');
}

function sizeName(v, lang = currentLang) {
  if (!v) return '';
  if (lang === 'lt') return (v.label_lt && v.label_lt.trim()) || autoLt(v.label);
  return v.label || '';
}

// The size shown for a cart line, in the current language
function sizeText(item, lang = currentLang) {
  if (!item.size || item.size === 'Standard') return '';
  if (item.custom) return translations[lang].customSize;
  const p = productOf(item);
  const v = p && p.variants && p.variants.find(x => x.label === item.size);
  return v ? sizeName(v, lang) : (lang === 'lt' ? autoLt(item.size) : item.size);
}

// ============================================
// CAKE DECORATION — suggested in the cart under each cake without one (set in admin)
// ============================================
let decoration = { enabled: false, name: { en: '', lt: '' }, priceSmall: 0, priceLarge: 0 };
const money = v => Number(v).toFixed(2).replace('.', ',') + ' €';

function productOf(item) {
  return getProducts().find(p => p.id == item.id);
}

function isCakeLine(item) {
  if (item.deco || item.custom) return false;
  const p = productOf(item);
  return !!(p && p.hasVariants && p.variants && p.variants.length);
}

// The first size counts as a small cake, any bigger size as large
function cakeSize(item) {
  const p = productOf(item);
  if (!p || !p.variants || p.variants.length < 2) return 'small';
  return p.variants.findIndex(v => v.label === item.size) > 0 ? 'large' : 'small';
}

function decoPrice(size) {
  return Number(size === 'large' ? decoration.priceLarge : decoration.priceSmall) || 0;
}

function decoName(lang) {
  return (decoration.name && (decoration.name[lang] || decoration.name.en || decoration.name.lt)) || '';
}

function decoActive() {
  return decoration.enabled && decoPrice('small') > 0 && decoPrice('large') > 0 && decoName('en');
}

function itemName(item, lang = currentLang) {
  if (item.deco) {
    return `${decoName(lang) || item.name} (${translations[lang][item.decoSize === 'large' ? 'decoLarge' : 'decoSmall']})`;
  }
  const p = productOf(item);
  return (p && (p[`name_${lang}`] || p.name_en || p.name)) || item.name || ('#' + item.id);
}

function addDecoration(cakeKey) {
  const cake = cart.find(i => i.key === cakeKey);
  if (!cake || !decoActive() || cart.some(i => i.deco && i.forKey === cakeKey)) return;
  const size = cakeSize(cake);
  cart.splice(cart.indexOf(cake) + 1, 0, {
    key: 'deco_' + cakeKey, deco: true, forKey: cakeKey, decoSize: size,
    id: 'deco', name: decoName('en'), price: decoPrice(size), size: 'Standard', quantity: 1
  });
  saveCart();
  updateCartUI();
}

// Drop decorations whose cake is gone, or all of them when the decoration is switched off
function tidyDecorations() {
  const before = cart.length;
  cart = cart.filter(i => !i.deco || (decoActive() && cart.some(c => c.key === i.forKey)));
  if (cart.length !== before) saveCart();
}

// ============================================
// CUSTOM ORDERS — "Can't find it?" card and checkout line
// ============================================
function customOrderMailto() {
  const subject = currentLang === 'lt' ? 'Pyrago užsakymo užklausa' : 'Custom order request';
  return `mailto:info@kavinecoco.com?subject=${encodeURIComponent(subject)}`;
}

function updateCustomLinks() {
  document.querySelectorAll('.custom-order-mail').forEach(a => { a.href = customOrderMailto(); });
}

function customOrderCard() {
  const card = document.createElement('div');
  card.className = 'menu-item custom-order-card';
  card.innerHTML = `
    <div class="custom-order-inner">
      <i class="fas fa-cake-candles" aria-hidden="true"></i>
      <span class="item-name"></span>
      <p class="product-description"></p>
      <a class="add-btn custom-order-mail"></a>
    </div>`;
  card.querySelector('.item-name').textContent = t('customCardTitle');
  card.querySelector('.product-description').textContent = t('customCardText');
  const link = card.querySelector('a');
  link.textContent = t('customCardBtn');
  link.href = customOrderMailto();
  return card;
}

// Shop sections (filter buttons). Managed in admin; these are the starting ones.
let shopCategories = [
  { id: 'cakes', name: { en: 'Cakes', lt: 'Tortai' } },
  { id: 'bars', name: { en: 'Bars & Cookies', lt: 'Batonėliai & Sausainiai' } },
  { id: 'vegan', name: { en: 'Vegan Options', lt: 'Veganiški' } }
];

function renderFilters(active) {
  const box = document.getElementById('shopFilters');
  if (!box) return;
  const products = getProducts();
  // only show sections that have something in them
  const used = shopCategories.filter(c => products.some(p => p.category === c.id));
  if (active !== 'all' && !used.some(c => c.id === active)) active = 'all';
  const esc = v => String(v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  box.innerHTML = [{ id: 'all', name: { en: t('filterAll'), lt: t('filterAll') } }, ...used].map(c =>
    `<button class="filter-btn ${c.id === active ? 'active' : ''}" data-category="${esc(c.id)}">${esc(c.name[currentLang] || c.name.en)}</button>`
  ).join('');
  return active;
}

async function fetchProducts() {
  try {
    const res = await fetch('/api/products', { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if (Array.isArray(data.products)) productsCache = data.products;
    if (Array.isArray(data.categories) && data.categories.length) shopCategories = data.categories;
    if (data.closed && typeof data.closed === 'object') closedDays = { weekdays: data.closed.weekdays || [], hours: data.closed.hours || {}, dates: data.closed.dates || [] };
    if (data.decoration && typeof data.decoration === 'object') decoration = data.decoration;
  } catch (e) {
    console.error('Could not load products, showing defaults', e);
  }
  productsLoaded = true;
  tidyDecorations();
  renderClosedHint();
  checkPickupDate();
  renderProducts(activeFilter);
  updateCartUI();
  updateSummary();
}

// ============================================
// RENDER PRODUCTS
// ============================================
function renderProducts(filter = 'all') {
  activeFilter = filter;
  const productGrid = document.getElementById('productGrid');
  if (!productGrid) return;

  if (!productsLoaded) {
    // placeholders in the shape of product cards while the real menu loads
    productGrid.setAttribute('aria-busy', 'true');
    productGrid.innerHTML = Array.from({ length: 6 }, () => `
      <div class="menu-item menu-item--loading" aria-hidden="true">
        <div class="product-image skeleton"></div>
        <div class="item-info"><span class="skeleton skeleton-line" style="width:35%"></span><span class="skeleton skeleton-line skeleton-line--title"></span><span class="skeleton skeleton-line"></span><span class="skeleton skeleton-line" style="width:70%"></span></div>
      </div>`).join('');
    return;
  }
  productGrid.removeAttribute('aria-busy');
  filter = renderFilters(filter);
  activeFilter = filter;

  productGrid.innerHTML = '';
  const products = getProducts();
  const filtered = products.filter(p => filter === 'all' || p.category === filter);

  if (filtered.length === 0) {
    productGrid.innerHTML = `<div class="empty-products">${currentLang === 'lt' ? 'Šiame skyriuje kol kas nieko nėra.' : 'Nothing in this section yet.'}</div>`;
    productGrid.appendChild(customOrderCard());
    return;
  }

  filtered.forEach(p => {
    const pName = p[`name_${currentLang}`] || p.name || '';
    const pDesc = p[`description_${currentLang}`] || p.description || '';
    const pBadge = p[`badge_${currentLang}`] || p.badge || '';
    const pAllergens = p[`allergens_${currentLang}`] || p.allergens || '';

    const card = document.createElement('div');
    card.className = 'menu-item';
    card.dataset.id = p.id;
    card.innerHTML = `
      ${cardPhotosHtml(p, pName)}
      <div class="item-content">
        <div class="item-info">
          <div class="product-meta">
            ${pBadge ? `<span class="product-badge">${pBadge}</span>` : ''}
          </div>
          <span class="item-name">${pName}</span>
          <p class="product-description">${pDesc}</p>
          <span class="item-allergens">${t('contains')} ${pAllergens}</span>
        </div>
        <div class="item-actions">
          <button class="add-btn view-btn">${t('addToCart')}</button>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });
  productGrid.appendChild(customOrderCard());   // always last, under every filter
}

// Product card photos: one picture, or a swipeable strip when there are several
function cardPhotosHtml(p, pName) {
  const photos = productPhotos(p);
  if (photos.length < 2) {
    return `<div class="product-image"><img src="${(photos[0] || {}).thumb || dessertPlaceholderImage}" style="${photoStyle(photos[0])}" alt="${pName}" loading="lazy"></div>`;
  }
  return `
    <div class="product-image product-image--multi">
      <div class="card-photos">
        ${photos.map((ph, k) => `<img src="${ph.thumb || ph.url}" style="${photoStyle(ph)}" alt="${k === 0 ? pName : ''}" loading="lazy" draggable="false">`).join('')}
      </div>
      <button type="button" class="card-photo-nav card-photo-nav--prev" data-dir="-1" aria-label="Previous photo">&#8249;</button>
      <button type="button" class="card-photo-nav card-photo-nav--next" data-dir="1" aria-label="Next photo">&#8250;</button>
      <div class="card-photo-dots" aria-hidden="true">${photos.map((_, k) => `<span class="${k === 0 ? 'active' : ''}"></span>`).join('')}</div>
    </div>`;
}

function updateCardDots(strip) {
  const i = Math.round(strip.scrollLeft / strip.clientWidth);
  strip.parentElement.querySelectorAll('.card-photo-dots span').forEach((d, k) => d.classList.toggle('active', k === i));
}

// ============================================
// PRODUCT MODAL
// ============================================
let modalPhotos = [];
let modalPhotoIndex = 0;

function showModalPhoto(i) {
  const img = document.getElementById('modalImg');
  const many = modalPhotos.length > 1;
  modalPhotoIndex = modalPhotos.length ? (i + modalPhotos.length) % modalPhotos.length : 0;
  img.src = modalPhotos.length ? modalPhotos[modalPhotoIndex].url : dessertPlaceholderImage;
  img.style.cssText = modalPhotos.length ? photoStyle(modalPhotos[modalPhotoIndex]) : '';
  document.getElementById('modalPhotoPrev').hidden = !many;
  document.getElementById('modalPhotoNext').hidden = !many;
  const dots = document.getElementById('modalPhotoDots');
  dots.hidden = !many;
  dots.innerHTML = many ? modalPhotos.map((_, k) =>
    `<button type="button" class="${k === modalPhotoIndex ? 'active' : ''}" data-k="${k}" aria-label="Photo ${k + 1}"></button>`).join('') : '';
  // load the next photo early so swiping feels instant
  if (many) new Image().src = modalPhotos[(modalPhotoIndex + 1) % modalPhotos.length].url;
}

(function setupModalPhotos() {
  const box = document.getElementById('modalImageBox');
  if (!box) return;
  document.getElementById('modalPhotoPrev').addEventListener('click', e => { e.stopPropagation(); showModalPhoto(modalPhotoIndex - 1); });
  document.getElementById('modalPhotoNext').addEventListener('click', e => { e.stopPropagation(); showModalPhoto(modalPhotoIndex + 1); });
  document.getElementById('modalPhotoDots').addEventListener('click', e => {
    const b = e.target.closest('button[data-k]');
    if (b) showModalPhoto(+b.dataset.k);
  });
  let x0 = null, y0 = null;
  box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (x0 === null || modalPhotos.length < 2) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) showModalPhoto(modalPhotoIndex + (dx < 0 ? 1 : -1));
  });
  document.addEventListener('keydown', e => {
    if (!document.getElementById('productModal').classList.contains('open') || modalPhotos.length < 2) return;
    if (e.key === 'ArrowRight') showModalPhoto(modalPhotoIndex + 1);
    if (e.key === 'ArrowLeft') showModalPhoto(modalPhotoIndex - 1);
  });
})();
function openProductModal(productId) {
  const products = getProducts();
  const p = products.find(x => x.id == productId);
  if (!p) return;

  const modal = document.getElementById('productModal');
  const img = document.getElementById('modalImg');
  const badge = document.getElementById('modalBadge');
  const name = document.getElementById('modalName');
  const desc = document.getElementById('modalDesc');
  const allergens = document.getElementById('modalAllergens');
  const priceEl = document.getElementById('modalPrice');
  const variantSection = document.getElementById('modalVariantSection');
  const variantSelect = document.getElementById('modalVariantSelect');
  const variantLabel = document.getElementById('modalVariantLabel');

  modalPhotos = productPhotos(p);
  img.alt = p[`name_${currentLang}`] || p.name;
  showModalPhoto(0);
  badge.textContent = p[`badge_${currentLang}`] || p.badge || '';
  name.textContent = p[`name_${currentLang}`] || p.name;
  desc.textContent = p[`description_${currentLang}`] || p.description;
  allergens.textContent = `${t('contains')} ${p[`allergens_${currentLang}`] || p.allergens}`;
  const addBtn = document.getElementById('modalAddBtn');
  const euro = v => `${v.toFixed(2).replace('.', ',')} €`;
  priceEl.dataset.basePrice = p.price;

  if (p.hasVariants && p.variants && p.variants.length > 0) {
    // sizes: no price until a size is picked
    variantSection.style.display = 'block';
    variantLabel.textContent = t('selectSize');
    variantSelect.innerHTML = `<option value="" disabled selected>${t('chooseSize')}</option>` +
      p.variants.map((v, i) => `<option value="${i}">${sizeName(v)} – ${euro(variantPrice(p, v))}</option>`).join('') +
      `<option value="custom">${t('customSizeOption')}</option>`;
    priceEl.textContent = t('chooseSizePrice');
    priceEl.classList.add('price-pending');
    addBtn.disabled = true;
    variantSelect.onchange = () => {
      if (variantSelect.value === 'custom') {
        priceEl.textContent = t('priceOnRequest');
        priceEl.classList.remove('price-pending');
        addBtn.disabled = false;
        return;
      }
      const v = p.variants[parseInt(variantSelect.value, 10)];
      if (!v) return;
      priceEl.textContent = euro(variantPrice(p, v));
      priceEl.classList.remove('price-pending');
      addBtn.disabled = false;
    };
  } else {
    variantSection.style.display = 'none';
    variantSelect.innerHTML = '';
    priceEl.textContent = euro(p.price);
    priceEl.classList.remove('price-pending');
    addBtn.disabled = false;
  }

  document.getElementById('modalAddBtn').dataset.productId = p.id;
  document.getElementById('modalAddBtn').textContent = t('addToCartBtn');
  document.getElementById('modalCloseBtn').textContent = t('closeModal');

  modal.classList.add('open');
  document.body.classList.add('modal-open');
}

function closeProductModal() {
  document.getElementById('productModal').classList.remove('open');
  document.body.classList.remove('modal-open');
}

// ============================================
// SHOP STATE
// ============================================
let cart = [];
let orderType = 'pickup';   // delivery is switched off: pick-up only

function loadCart() {
  const saved = localStorage.getItem('cafe_cart');
  if (saved) { try { cart = JSON.parse(saved); } catch(e) {} }
}

function saveCart() {
  localStorage.setItem('cafe_cart', JSON.stringify(cart));
}

function addToCart(productId, variantIndex) {
  const products = getProducts();
  const p = products.find(x => x.id == productId);
  if (!p) return;

  let finalPrice = p.price;
  let sizeLabel = 'Standard';
  const custom = variantIndex === 'custom';

  if (custom) {
    finalPrice = 0;              // price agreed later by email/phone
    sizeLabel = CUSTOM_SIZE;
  } else if (p.hasVariants && p.variants && p.variants.length > 0) {
    const vi = variantIndex !== undefined ? variantIndex : 0;
    const variant = p.variants[vi];
    if (variant) {
      finalPrice = variantPrice(p, variant);
      sizeLabel = variant.label;
    }
  }

  const key = `${p.id}_${sizeLabel}`;
  const existing = cart.find(item => item.key === key);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ key, id: p.id, name: p.name_en || p.name || p.name_lt, price: finalPrice, size: sizeLabel, quantity: 1, ...(custom ? { custom: true } : {}) });
  }

  saveCart();
  updateCartUI();
  
  const translatedName = p[`name_${currentLang}`] || p.name;
  showCartNotification(translatedName);
}

function removeFromCart(index) {
  const [removed] = cart.splice(index, 1);
  if (removed && !removed.deco) cart = cart.filter(i => !(i.deco && i.forKey === removed.key));
  saveCart();
  updateCartUI();
}

function updateCartQuantity(index, newQty) {
  if (newQty <= 0) { removeFromCart(index); }
  else { cart[index].quantity = newQty; saveCart(); updateCartUI(); }
}

function getCartTotal() {
  return cart.reduce((t, item) => t + (item.price * item.quantity), 0);
}

function getCartItemCount() {
  return cart.reduce((t, item) => t + item.quantity, 0);
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
}

// Small suggestion line right under a cake that has no decoration yet
function decorationNudge(cake) {
  if (!decoActive() || !isCakeLine(cake) || cart.some(d => d.deco && d.forKey === cake.key)) return '';
  const size = cakeSize(cake);
  return `
    <div class="cart-addon cart-addon--nudge">
      <span class="cart-addon-text">+ ${decoName(currentLang)} <span class="deco-price">${money(decoPrice(size))}</span></span>
      <button class="deco-add-btn" data-action="add-deco" data-key="${String(cake.key).replace(/"/g, '&quot;')}">${t('decoAdd')}</button>
    </div>`;
}

// A decoration already in the cart: a small line attached to its cake
function decorationLine(item, index) {
  return `
    <div class="cart-addon">
      <span class="cart-addon-text">↳ ${decoName(currentLang) || item.name} <span class="deco-price">${money(item.price * item.quantity)}</span></span>
      <button class="remove-item" data-action="remove" data-index="${index}" aria-label="Remove">✕</button>
    </div>`;
}

function updateCartUI() {
  const cartContainer = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const cartTotal = document.getElementById('cartTotal');
  const emptyMessage = document.getElementById('emptyCartMessage');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const clearCartBtn = document.getElementById('clearCartBtn');
  if (!cartContainer || !cartCount || !cartTotal) return;

  const itemCount = getCartItemCount();
  cartCount.textContent = itemCount > 99 ? '99+' : itemCount;

  if (cart.length === 0) {
    cartContainer.innerHTML = '';
    if (emptyMessage) emptyMessage.style.display = 'block';
    cartTotal.textContent = '0,00 €';
    if (checkoutBtn) checkoutBtn.disabled = true;
    if (clearCartBtn) clearCartBtn.style.display = 'none';
    return;
  }

  if (emptyMessage) emptyMessage.style.display = 'none';
  if (checkoutBtn) checkoutBtn.disabled = false;
  if (clearCartBtn) clearCartBtn.style.display = 'block';

  // each cake, then its decoration (or the suggestion to add one) attached underneath
  cartContainer.innerHTML = cart.map((item, index) => {
    if (item.deco) return '';
    const size = sizeText(item);
    const deco = cart.findIndex(d => d.deco && d.forKey === item.key);
    const extra = deco >= 0 ? decorationLine(cart[deco], deco) : decorationNudge(item);
    const each = item.custom ? t('priceOnRequest') : `${money(item.price)} ${currentLang === 'lt' ? 'vnt.' : 'each'}`;
    const line = item.custom ? t('customSizeNote') : money(item.price * item.quantity);

    return `
    <div class="cart-group">
    <div class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-name">${itemName(item)}</div>
        <div class="cart-item-meta">${size ? size + ' • ' : ''}${each}</div>
        <div class="cart-item-price${item.custom ? ' cart-item-price--note' : ''}">${line}</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn minus" data-action="decrease" data-index="${index}" aria-label="Decrease">−</button>
        <span class="qty-display">${item.quantity}</span>
        <button class="qty-btn plus" data-action="increase" data-index="${index}" aria-label="Increase">+</button>
        <button class="remove-item" data-action="remove" data-index="${index}" aria-label="Remove">✕</button>
      </div>
    </div>${extra}
    </div>
  `}).join('');

  cartTotal.textContent = getCartTotal().toFixed(2).replace('.', ',') + ' €';
}

function showCartNotification(name) {
  const n = document.createElement('div');
  n.className = 'cart-notification';
  n.textContent = `✓ ${name} added!`;
  document.body.appendChild(n);
  setTimeout(() => n.classList.add('show'), 10);
  setTimeout(() => { n.classList.remove('show'); setTimeout(() => n.remove(), 300); }, 2000);
}

function updateSummary() {
  const subtotal = getCartTotal();
  const el = id => document.getElementById(id);
  if (el('summarySubtotal')) el('summarySubtotal').textContent = subtotal.toFixed(2).replace('.', ',') + ' €';

  let deliveryFee = 0;
  if (orderType === 'delivery') {
    const feeEl = el('totalDeliveryFee');
    if (feeEl) deliveryFee = parseFloat(feeEl.textContent.replace(',', '.')) || 0;
    if (el('summaryDeliveryRow')) el('summaryDeliveryRow').style.display = 'flex';
    if (el('summaryDelivery')) el('summaryDelivery').textContent = deliveryFee.toFixed(2).replace('.', ',') + ' €';
  } else {
    if (el('summaryDeliveryRow')) el('summaryDeliveryRow').style.display = 'none';
    if (el('summaryDelivery')) el('summaryDelivery').textContent = '0,00 €';
  }

  if (el('summaryTotal')) el('summaryTotal').textContent = (subtotal + deliveryFee).toFixed(2).replace('.', ',') + ' €';

  const summaryItems = el('summaryItems');
  if (summaryItems) {
    summaryItems.innerHTML = cart.map(item => {
      const displayName = item.deco ? '↳ ' + itemName(item) : itemName(item);
      const size = sizeText(item);

      return `
      <div class="summary-item${item.deco ? ' summary-item--addon' : ''}">
        <span>${displayName}${size ? ' (' + size + ')' : ''} ×${item.quantity}</span>
        <span>${item.custom ? t('priceOnRequest') : money(item.price * item.quantity)}</span>
      </div>
    `}).join('');
  }
}

function validateOrder(formData) {
  if (!formData.customerName) { alert('Please enter your name.'); return false; }
  if (!formData.customerEmail || !formData.customerEmail.includes('@')) { alert('Please enter a valid email.'); return false; }
  if (!formData.customerPhone || formData.customerPhone.length < 8) { alert('Please enter a valid phone number.'); return false; }
  if (formData.items.length === 0) { alert('Your cart is empty.'); return false; }
  if (orderType === 'pickup') {
    if (!formData.pickupDate) { alert('Please select a pickup date.'); return false; }
    if (formData.pickupDate < earliestOrderDate()) {
      alert(currentLang === 'lt'
        ? `Užsakymus reikia pateikti mažiausiai prieš 3 dienas. Anksčiausia data: ${earliestOrderDate()}.`
        : `Orders need at least 3 days' notice. The earliest pick-up date is ${earliestOrderDate()}.`);
      return false;
    }
    if (isClosedDate(formData.pickupDate)) {
      alert(currentLang === 'lt' ? 'Tą dieną nedirbame. Pasirinkite kitą datą.' : "We're closed that day. Please pick another date.");
      return false;
    }
    if (!formData.pickupTime || !pickupSlots(formData.pickupDate).includes(formData.pickupTime)) {
      alert(currentLang === 'lt' ? 'Pasirinkite atsiėmimo laiką.' : 'Please select a pickup time.');
      return false;
    }
  } else {
    if (!formData.deliveryDate) { alert('Please select a delivery date.'); return false; }
    if (!formData.deliveryTime) { alert('Please select a delivery time.'); return false; }
    if (!formData.deliveryAddress) { alert('Please enter a delivery address.'); return false; }
  }
  return true;
}

function calculateDeliveryFee() {
  const addressInput = document.getElementById('deliveryAddress');
  if (!addressInput || !addressInput.value) return;
  const base = 10, perKm = 1;
  const dist = Math.floor(Math.random() * 20) + 1;
  const cost = dist * perKm;
  const total = base + cost;
  const el = id => document.getElementById(id);
  if (el('distanceKm')) el('distanceKm').textContent = dist.toFixed(1);
  if (el('distanceCost')) el('distanceCost').textContent = cost.toFixed(2).replace('.', ',') + ' €';
  if (el('totalDeliveryFee')) el('totalDeliveryFee').textContent = total.toFixed(2).replace('.', ',') + ' €';
  updateSummary();
}

async function handleCheckoutSubmit(e) {
  e.preventDefault();
  const loadingOverlay = document.getElementById('loadingOverlay');
  const el = id => document.getElementById(id);

  const formData = {
    customerName: el('customerName').value.trim(),
    customerEmail: el('customerEmail').value.trim(),
    customerPhone: el('customerPhone').value.trim(),
    orderType,
    items: cart.map(i => {
      // Email always uses English names, looked up live so older carts work too
      if (i.deco) {
        const cake = cart.find(c => c.key === i.forKey);
        const forCake = cake ? ` for ${itemName(cake, 'en')}${cake.size && cake.size !== 'Standard' ? ' (' + cake.size + ')' : ''}` : '';
        return { id: i.id, name: itemName(i, 'en') + forCake, size: 'Standard', price: i.price, quantity: i.quantity };
      }
      return { id: i.id, name: itemName(i, 'en'), size: i.size, price: i.price, quantity: i.quantity, ...(i.custom ? { custom: true } : {}) };
    }),
    subtotal: getCartTotal()
  };

  if (orderType === 'pickup') {
    formData.pickupDate = el('pickupDate').value;
    formData.pickupTime = el('pickupTime').value;
  } else {
    formData.deliveryDate = el('deliveryDate').value;
    formData.deliveryTime = el('deliveryTime').value;
    formData.deliveryAddress = el('deliveryAddress').value.trim();
    const feeEl = el('totalDeliveryFee');
    formData.deliveryFee = feeEl ? parseFloat(feeEl.textContent.replace(',', '.')) : 10;
  }

  formData.specialRequests = el('specialRequests').value.trim();
  formData.total = formData.subtotal + (formData.deliveryFee || 0);

  if (!validateOrder(formData)) return;
  if (loadingOverlay) loadingOverlay.classList.add('active');

  try {
    const response = await fetch('/api/shop', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const result = await response.json();
    if (loadingOverlay) loadingOverlay.classList.remove('active');
    if (result.success) {
      if (el('confirmEmail')) el('confirmEmail').textContent = formData.customerEmail;
      if (el('successModal')) el('successModal').classList.add('open');
      if (el('checkoutModal')) el('checkoutModal').classList.remove('open');
      cart = []; saveCart(); updateCartUI();
    } else {
      alert('Error placing order: ' + (result.message || 'Please try again.'));
    }
  } catch (err) {
    if (loadingOverlay) loadingOverlay.classList.remove('active');
    alert('Error placing order. Please try again or contact us directly.');
  }
}

// ============================================
// INIT
// ============================================
function initializeShop() {
  loadCart();
  updateCartUI();
  renderProducts();
  applyTranslations();
  fetchProducts();

  const el = id => document.getElementById(id);

  const langBtn = document.getElementById('shopLangToggle');
  if (langBtn) {
    const otherLang = () => (currentLang === 'en' ? 'LT' : 'EN');   // shows the language you'll switch to
    langBtn.textContent = otherLang();
    langBtn.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'lt' : 'en';
      localStorage.setItem('coco_lang', currentLang);
      langBtn.textContent = otherLang();
      applyTranslations();
      renderClosedHint();
    });
  }

  const productGrid = el('productGrid');
  if (productGrid) {
    // keep the dots in step while a card's photos are swiped
    productGrid.addEventListener('scroll', e => {
      if (e.target.classList && e.target.classList.contains('card-photos')) updateCardDots(e.target);
    }, true);

    productGrid.addEventListener('click', e => {
      const nav = e.target.closest('.card-photo-nav');
      if (nav) {
        const strip = nav.parentElement.querySelector('.card-photos');
        const count = strip.children.length;
        const i = Math.round(strip.scrollLeft / strip.clientWidth);
        const next = (i + Number(nav.dataset.dir) + count) % count;     // wraps around at the ends
        strip.scrollTo({ left: next * strip.clientWidth, behavior: 'smooth' });
        return;
      }
      const custom = e.target.closest('.custom-order-card');
      if (custom) {
        if (!e.target.closest('a')) window.location.href = customOrderMailto();
        return;
      }
      const card = e.target.closest('.menu-item');
      if (card) {
        openProductModal(card.dataset.id);
      }
    });
  }

  const modalAddBtn = el('modalAddBtn');
  if (modalAddBtn) {
    modalAddBtn.addEventListener('click', () => {
      const productId = modalAddBtn.dataset.productId;
      const variantSelect = el('modalVariantSelect');
      const hasSizes = variantSelect && variantSelect.options.length > 0;
      const vi = hasSizes ? (variantSelect.value === 'custom' ? 'custom' : parseInt(variantSelect.value, 10)) : 0;
      if (hasSizes && vi !== 'custom' && isNaN(vi)) { variantSelect.focus(); return; }   // a size must be chosen first
      addToCart(productId, vi);
      closeProductModal();
    });
  }

  const modalCloseBtn = el('modalCloseBtn');
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProductModal);
  const modalOverlay = el('productModalOverlay');
  if (modalOverlay) modalOverlay.addEventListener('click', closeProductModal);

  const typeBtns = document.querySelectorAll('.type-btn');
  const pickupSection = el('pickupSection');
  const deliverySection = el('deliverySection');

  if (pickupSection) pickupSection.classList.add('active');
  if (deliverySection) deliverySection.classList.remove('active');

  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      typeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      orderType = btn.dataset.type;

      const fields = {
        deliveryAddress: el('deliveryAddress'),
        deliveryDate: el('deliveryDate'),
        deliveryTime: el('deliveryTime'),
        pickupDate: el('pickupDate'),
        pickupTime: el('pickupTime'),
      };

      if (orderType === 'pickup') {
        if (pickupSection) pickupSection.classList.add('active');
        if (deliverySection) deliverySection.classList.remove('active');
        if (fields.deliveryAddress) fields.deliveryAddress.required = false;
        if (fields.deliveryDate) fields.deliveryDate.required = false;
        if (fields.deliveryTime) fields.deliveryTime.required = false;
        if (fields.pickupDate) fields.pickupDate.required = true;
        if (fields.pickupTime) fields.pickupTime.required = true;
      } else {
        if (deliverySection) deliverySection.classList.add('active');
        if (pickupSection) pickupSection.classList.remove('active');
        if (fields.pickupDate) fields.pickupDate.required = false;
        if (fields.pickupTime) fields.pickupTime.required = false;
        if (fields.deliveryAddress) fields.deliveryAddress.required = true;
        if (fields.deliveryDate) fields.deliveryDate.required = true;
        if (fields.deliveryTime) fields.deliveryTime.required = true;
      }
      updateSummary();
    });
  });

  const filtersBox = el('shopFilters');
  if (filtersBox) filtersBox.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (btn) renderProducts(btn.dataset.category);
  });

  const cartToggle = el('cartToggle');
  const cartSidebar = el('cartSidebar');
  const cartOverlay = el('cartOverlay');
  const closeCartBtn = el('closeCart');

  function openCart() { cartSidebar.classList.add('open'); cartOverlay.classList.add('open'); document.body.classList.add('cart-open'); }
  function closeCartFn() { cartSidebar.classList.remove('open'); cartOverlay.classList.remove('open'); document.body.classList.remove('cart-open'); }

  if (cartToggle) cartToggle.addEventListener('click', openCart);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartFn);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCartFn);

  const checkoutBtn = el('checkoutBtn');
  const clearCartBtn = el('clearCartBtn');
  const checkoutModal = el('checkoutModal');
  const closeModal = el('closeModal');

  if (checkoutBtn) checkoutBtn.addEventListener('click', () => { updateSummary(); checkoutModal.classList.add('open'); closeCartFn(); });
  if (clearCartBtn) clearCartBtn.addEventListener('click', clearCart);
  if (closeModal) closeModal.addEventListener('click', () => checkoutModal.classList.remove('open'));

  const cartItemsEl = el('cartItems');
  if (cartItemsEl) {
    cartItemsEl.addEventListener('click', e => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      if (action === 'add-deco') { addDecoration(btn.dataset.key); return; }
      const index = Number(btn.dataset.index);
      if (action === 'increase') updateCartQuantity(index, cart[index].quantity + 1);
      else if (action === 'decrease') updateCartQuantity(index, cart[index].quantity - 1);
      else if (action === 'remove') removeFromCart(index);
    });
  }

  const checkoutForm = el('checkoutForm');
  if (checkoutForm) checkoutForm.addEventListener('submit', handleCheckoutSubmit);

  const deliveryAddressInput = el('deliveryAddress');
  if (deliveryAddressInput) deliveryAddressInput.addEventListener('blur', calculateDeliveryFee);

  const closeSuccessBtn = el('closeSuccessBtn');
  if (closeSuccessBtn) closeSuccessBtn.addEventListener('click', () => el('successModal').classList.remove('open'));

  // Orders need 3 days' notice: the earliest date you can pick is 3 days from today
  const earliest = earliestOrderDate();
  if (el('pickupDate')) {
    el('pickupDate').min = earliest;
    el('pickupDate').addEventListener('change', checkPickupDate);
  }
  if (el('deliveryDate')) el('deliveryDate').min = earliest;

  renderClosedHint();
  renderPickupTimes();
  updateCustomLinks();
  updateSummary();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeShop);
} else {
  initializeShop();
}
