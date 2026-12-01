/* ========================================
   Café Coco — script.js  (fixed)
   ======================================== */

// ============================================
// TRANSLATIONS
// ============================================
const siteTranslations = {
  en: {
    'nav.home':'Home','nav.events':'Events','nav.about':'About','nav.menu':'Menu','nav.shop':'Shop','nav.contact':'Contact',
    'hero.title':"Welcome to Coco's Café",
    'hero.subtitle':"Where every cup tells a story. Discover our handcrafted coffee, fresh pastries, and warm hospitality in the heart of Kaunas.",
    'hero.cta.order':'Order Desserts','hero.cta.visit':'Visit Us',
    'qa1.title':'Order ahead','qa1.text':'Pre-order cakes, bars, and seasonal desserts for pickup or delivery.','qa1.link':'Browse the shop',
    'qa2.title':'Visit us','qa2.text':'Stop by Daukšos g. 27 for coffee, pastries, and a cozy break.','qa2.link':'See opening hours',
    'qa3.title':'Follow the story','qa3.text':'Stay connected for new seasonal specials and café updates.','qa3.link':'Follow on Instagram',
    'about.heading':'Our Story','about.teaser':"Coco’s Café was born from a simple idea: a place where people could come together. The name was inspired by Colette, a grandmother who always had room at her table. Come exactly as you are, for your morning coffee, a slice of cake or a long conversation.",'about.more':'Read our story','about.subtext':'Bringing the community together through a welcoming space and a shared love of coffee.',
    'about.est':'Est. in Kaunas','about.title':'A Place to Call Home',
    'about.p1':"Coco’s Café was born from a simple idea: we wanted to create a place where people could come together.  A space that felt warm and familiar, where you could meet a friend, have a conversation, discover something new, or simply enjoy a  quiet moment with a good cup of coffee. From the beginning, the goal was never just to open another café, but to create a little community of our own. The name Coco came later, inspired by my grandmother, Colette. Her warmth, generosity and the feeling of always having a place at her table became part of the spirit we wanted to bring into the café. Coco is our small tribute to that feeling, the comfort of being welcomed, the joy of sharing food and stories, and those simple moments that somehow stay with you. It’s a feeling we hope to share with everyone who walks through our door.",
    'about.p2':"We buy our beans only from coffee experts who pay special attention to roasting. Every cup is made for you with love and care, and our menu always features seasonal dishes and pastries baked fresh every morning.",
    'about.feat1':'Fresh Roasted Beans','about.feat2':'Daily Baked Goods','about.feat3':'A variety of dietary options','about.feat4':'Made with Love',
    'menu.heading':'What you can find','menu.subtext':'Browse our drinks, discover our food, and see what makes our café moments special.',
    'menu.drinks.title':'Drinks Menu','menu.drinks.text':'From signature coffees to seasonal favourites, explore the drinks that define our café.','menu.drinks.link':'View drinks',
    'menu.food.title':'Food Menu','menu.food.text':'Discover pastries, brunch favourites, and comforting bites made for slow mornings.','menu.food.link':'Order desserts',
    'menu.events.title':'Events & Gallery','menu.events.text':'See the atmosphere of our events, guest gatherings, and special community moments.','menu.events.link':'See gallery',
    'reviews.heading':'What our guests say',
    'reviews.basedOn':'Based on {n} Google reviews','reviews.seeAll':'See all reviews on Google',
    'contact.heading':'Visit Us','contact.subtext':"We'd love to see you!",
    'contact.address.label':'Address','contact.phone.label':'Phone','contact.email.label':'Email',
    'contact.hours.label':'Opening Hours','contact.hours.value':'Tuesday to Sunday: 10:00 to 20:00','contact.follow':'Follow Us',
    'footer.tagline':'Your cozy corner in Kaunas. Crafting memorable coffee experiences since day one. Join us for a cup and stay a while.',
    'footer.links':'Quick Links','footer.social':'Social Media','footer.contact':'Contact',
    'footer.copy':"© 2025 Coco's Café. All rights reserved. | kavinecoco.com",
  },
  lt: {
    'nav.home':'Pradžia','nav.events':'Renginiai','nav.about':'Apie mus','nav.menu':'Meniu','nav.shop':'Parduotuvė','nav.contact':'Kontaktai',
    'hero.title':"Sveiki atvykę į Coco's Café",
    'hero.subtitle':"Čia kiekvienas puodelis pasakoja istoriją. Atraskite kavą, pagamintą mūsų rankomis, šviežius pyragaičius ir tikrą svetingumą Kauno širdyje.",
    'hero.cta.order':'Užsakyti desertus','hero.cta.visit':"Mus rasite",
    'qa1.title':'Užsakykite iš anksto','qa1.text':'Iš anksto užsakykite tortus, batonėlius ir sezoninius desertus atsiėmimui ar pristatymui.','qa1.link':'Naršyti parduotuvę',
    'qa2.title':"Mus rasite",'qa2.text':"Jaukiai pertraukėlei laukiame jūsų Daukšos g. 27.",'qa2.link':'Darbo laikas',
    'qa3.title':'Sekite naujienas','qa3.text':"Kasdienes mūsų akimirkas ir naujienas stebėkite Instagrame.",'qa3.link':'Sekti Instagram',
    'about.heading':"Apie mus",'about.teaser':"Coco’s Café gimė iš paprastos idėjos – sukurti vietą, kurioje žmonės galėtų susiburti. Pavadinimą įkvėpė močiutė Colette, prie kurios stalo visada atsirasdavo vietos. Ateikite tokie, kokie esate: rytinės kavos, torto gabalėlio ar ilgo pokalbio.",'about.more':'Skaitykite mūsų istoriją','about.subtext':"Mūsų bendruomenę vienija jauki erdvė ir meilė kavai.",
    'about.est':'Įkurta Kaune','about.title':'Vieta, kurią galite vadinti namais',
    'about.p1':"Coco's Café gimė iš paprastos svajonės – sukurti šiltą, svetingą erdvę, kurioje žmonės galėtų susirinkti prie išskirtinės kavos. Įsikūrusi Kauno širdyje, mūsų kavinė tapo tradiciniais kavos namais, kurie vadovaujasi moderniomis vertybėmis.",
    'about.p2':"Kavos pupeles perkame tik iš kavos ekspertų, kurie skrudinimui skiria ypatingą dėmesį. Kiekvieną kavos puodelį ruošiame jums su meile ir rūpesčiu, o į savo meniu nuolat įtraukiame sezoninius patiekalus ir pyragaičius, kuriuos gaminame šviežiai kiekvieną rytą.",
    'about.feat1':"Šviežiai skrudintos pupelės",'about.feat2':'Kasdien kepami gaminiai','about.feat3':"Įvairūs mitybos pasirinkimai",'about.feat4':'Gaminami su meile',
    'menu.heading':"Jūsų pasirinkimui",'menu.subtext':"Gėrimų ir maisto meniu bei mūsų kavinės renginiai.",
    'menu.drinks.title':'Gėrimų meniu','menu.drinks.text':"Coco's Café firminės kavos ir sezoniniai gėrimai, kuriuos rasite tik mūsų kavinėje.",'menu.drinks.link':'Žiūrėti gėrimus',
    'menu.food.title':'Maisto meniu','menu.food.text':"Pyragaičiai, ypatingi pusryčiai ir gardūs kąsneliai poilsio akimirkoms.",'menu.food.link':'Užsisakyti desertų',
    'menu.events.title':'Renginiai ir galerija','menu.events.text':"Mūsų kavinės renginių akimirkos.",'menu.events.link':'Žiūrėti galeriją',
    'reviews.heading':'Ką sako mūsų svečiai',
    'reviews.basedOn':'Pagal {n} Google atsiliepimus','reviews.seeAll':'Visi atsiliepimai Google',
    'contact.heading':"Mus rasite",'contact.subtext':"Jūs – mūsų laukiamiausi svečiai",
    'contact.address.label':'Adresas','contact.phone.label':'Telefonas','contact.email.label':'El. paštas',
    'contact.hours.label':'Darbo laikas','contact.hours.value':'Antradienis–Sekmadienis: 10:00–20:00','contact.follow':'Sekite mus',
    'footer.tagline':"Jauki kavinė Kaune, kur nuo pat pirmos pažinties kuriame įsimintinas akimirkas jums. Užsukite pasimėgauti puodeliu kavos ar arbatos.",
    'footer.links':'Greitos nuorodos','footer.social':'Socialiniai tinklai','footer.contact':'Kontaktai',
    'footer.copy':"© 2025 Coco's Café. Visos teisės saugomos. | kavinecoco.com",
  }
};

let currentLang = localStorage.getItem('coco_lang') || 'en';

function st(key) {
  return siteTranslations[currentLang][key] || siteTranslations['en'][key] || key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = st(key);
    if (!val) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = val;
    else el.textContent = val;
  });
  document.documentElement.lang = currentLang;
  // Button shows what language you'll SWITCH TO
  document.querySelectorAll('#languageToggle, #languageToggleMobile').forEach(btn => {
    if (btn) btn.textContent = currentLang === 'en' ? 'LT' : 'EN';
  });
}

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'lt' : 'en';
  localStorage.setItem('coco_lang', currentLang);
  applyTranslations();
  if (reviewsData) renderReviews();
}

// ============================================
// REVIEWS — live from Google via /api/reviews
// ============================================
let reviewsData = null;

function escapeHtml(str = '') {
  return String(str).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
}

const stars = n => {
  const full = Math.round(n);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
};

function renderReviews() {
  const summaryEl = document.getElementById('reviews-summary');
  const gridEl    = document.getElementById('reviews-grid');
  const section   = document.getElementById('reviews');
  if (!summaryEl || !gridEl) return;

  const data = reviewsData;
  if (!data || !data.summary || !data.reviews || data.reviews.length === 0) {
    // No real data available — hide the section rather than show made-up numbers
    if (section) section.style.display = 'none';
    return;
  }
  if (section) section.style.display = '';

  const { average, total, url } = data.summary;
  const avgText = Number(average).toFixed(1).replace('.', currentLang === 'lt' ? ',' : '.');
  const totalText = Number(total).toLocaleString(currentLang === 'lt' ? 'lt-LT' : 'en-GB');

  summaryEl.innerHTML = `
    <div class="reviews-average">
      <span class="reviews-rating-number">${avgText}</span>
      <div class="reviews-stars" aria-label="${avgText} / 5">${stars(average)}</div>
      <span class="reviews-total">${st('reviews.basedOn').replace('{n}', totalText)}</span>
    </div>`;

  gridEl.innerHTML = data.reviews.slice(0, 3).map(r => `
    <div class="review-card">
      <div class="review-header">
        <span class="review-author">${escapeHtml(r.author)}</span>
        <span class="review-rating">${stars(r.rating)}</span>
      </div>
      <p class="review-text">${escapeHtml(r.text)}</p>
      <span class="review-date">${escapeHtml(r.date)}</span>
    </div>`).join('') + (url ? `
    <div class="reviews-more"><a class="text-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${st('reviews.seeAll')} <i class="fas fa-arrow-right"></i></a></div>` : '');
}

async function loadReviews() {
  try {
    const res = await fetch('/api/reviews');
    reviewsData = await res.json();
  } catch (e) {
    reviewsData = null;
  }
  renderReviews();
}

// ============================================
// MAIN INIT — runs as soon as DOM is ready
// ============================================
document.addEventListener('DOMContentLoaded', function () {

  // Apply translations immediately so page renders correctly
  applyTranslations();

  // Load the latest Google reviews
  loadReviews();

  // Language toggles
  document.getElementById('languageToggle')?.addEventListener('click', toggleLanguage);
  document.getElementById('languageToggleMobile')?.addEventListener('click', toggleLanguage);

  // ---- Navbar scroll ----
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 50));
  }

  // ---- Mobile burger menu ----
  // Uses pointer events so it works on touch screens too
  const menuToggle   = document.getElementById('menuToggle');
  const dropdownLinks = document.querySelector('.dropdown-links');

  if (menuToggle && dropdownLinks) {
    menuToggle.addEventListener('pointerup', (e) => {
      e.preventDefault();
      menuToggle.classList.toggle('open');
      dropdownLinks.classList.toggle('active');
    });

    // Close when a link is tapped
    dropdownLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        dropdownLinks.classList.remove('active');
      });
    });

    // Close when viewport becomes desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        menuToggle.classList.remove('open');
        dropdownLinks.classList.remove('active');
      }
    });
  }

  // ---- Hero slider ----
  const slides = document.querySelectorAll('.hero-slide');
  let current = 0;
  if (slides.length > 1) {
    setInterval(() => {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 5000);
  }

  // ---- Back to top ----
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => backToTop.classList.toggle('visible', window.scrollY > 500));
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ---- Smooth scroll ----
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      e.preventDefault();
      const target = document.querySelector(id);
      if (target) {
        const offset = navbar ? navbar.offsetHeight : 0;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });

  // ---- Contact form ----
  document.querySelector('.contact-form')?.addEventListener('submit', async function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'Sending…'; btn.disabled = true;
    const fd = {
      name:    this.querySelector('#name')?.value    || '',
      email:   this.querySelector('#email')?.value   || '',
      phone:   this.querySelector('#phone')?.value   || '',
      message: this.querySelector('#message')?.value || '',
    };
    if (!fd.name || !fd.email || !fd.message) {
      alert('Please fill in name, email and message.');
      btn.textContent = orig; btn.disabled = false; return;
    }
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(fd) });
      const result = await r.json();
      if (result.success) {
        const msg = document.createElement('div');
        msg.style.cssText = 'background:#d4edda;color:#155724;padding:1rem;border-radius:8px;margin-top:1rem;text-align:center;font-weight:500;';
        msg.textContent = "✓ Message sent! We'll get back to you soon.";
        this.appendChild(msg); this.reset(); setTimeout(() => msg.remove(), 6000);
      } else { alert(result.message || 'Something went wrong.'); }
    } catch { alert('Could not send message. Email us at info@kavinecoco.com'); }
    finally { btn.textContent = orig; btn.disabled = false; }
  });

  // ---- Hover effects ----
  document.querySelectorAll('.contact-card').forEach(c => {
    c.addEventListener('mouseenter', () => c.style.transform = 'translateX(10px)');
    c.addEventListener('mouseleave', () => c.style.transform = '');
  });
  document.querySelectorAll('.social-link').forEach(l => {
    l.addEventListener('mouseenter', () => l.style.transform = 'translateY(-5px)');
    l.addEventListener('mouseleave', () => l.style.transform = '');
  });

  // ---- Fade-in on scroll ----
  const obs = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('fade-in'); obs.unobserve(e.target); } }),
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('section').forEach(s => obs.observe(s));

  window.addEventListener('load', () => document.body.classList.add('loaded'));
  console.log('🍪 Café Coco loaded!');
});
