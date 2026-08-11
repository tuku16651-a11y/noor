/* =============================================
   BAKU NOOR — APP.JS
   ============================================= */

'use strict';

// ─── Constants ───────────────────────────────
const WA_NUMBER = '994559406018';
const MENU_IMG = 'images/food-dish.jpg';
const PAGE_SCROLL_MAP = {};
let currentPage = 'home';
let currentModalProduct = null;
let currentVacancy = null;
let cart = [];

// ─── DATA ─────────────────────────────────────

const menuData = {
  breakfast: [
    {
      id: 'b1',
      name: '2 Nəfərlik Səhər Yeməyi Seti',
      desc: 'Zeytun, kərə yağı, Nutella (şokolad yağı), qatılaşdırılmış süd, bal, Gəncə qaymağı, meyvəli kəsmik, süzmə, əncir mürəbbəsi, çiyələk cemi, çörək, limitisiz çay. Soyuq qəlyanaltılar: Pomidor, xiyar, yaşıllıq, acı bibər. Pendir çeşidləri: Motal pendir, Holland pendir, brinza pendir, saçaq pendir. İsti qəlyanaltılar: Kəsmikli roll, yumurtalı çörək, blini. Ət məhsulları: Servelat, doktorskaya, vetçina, sosiska. 2 növ isti yemək seçiminizə görə daxildir.',
      price: 40,
      weight: '2 nəfər',
      img: MENU_IMG,
      badge: 'Populyar'
    },
    {
      id: 'b2',
      name: '4 Nəfərlik Səhər Yeməyi Seti',
      desc: 'Zeytun, kərə yağı, Nutella (şokolad yağı), qatılaşdırılmış süd, bal, Gəncə qaymağı, meyvəli kəsmik, süzmə, əncir mürəbbəsi, çiyələk cemi, çörək, limitisiz çay. Soyuq qəlyanaltılar: Pomidor, xiyar, yaşıllıq, acı bibər. Pendir çeşidləri: Motal pendir, Holland pendir, brinza pendir, saçaq pendir. İsti qəlyanaltılar: Kəsmikli roll, yumurtalı çörək, blini. Ət məhsulları: Servelat, doktorskaya, vetçina, sosiska. 3 növ isti yemək seçiminizə görə daxildir.',
      price: 60,
      weight: '4 nəfər',
      img: MENU_IMG,
      badge: 'Ən Çox Seçilən'
    }
  ],
  hot: [
    {
      id: 'h1',
      name: 'Kükü',
      desc: 'Ənənəvi Azərbaycan kükü — otlar və yumurta ilə hazırlanmış dadlı isti yemək.',
      price: 5,
      weight: '1 pors.',
      img: MENU_IMG
    },
    {
      id: 'h2',
      name: 'Göz Yumurta',
      desc: 'Klassik qızardılmış yumurta — sadə, dadlı, sürətli hazırlanan isti qəlyanaltı.',
      price: 5,
      weight: '1 pors.',
      img: MENU_IMG
    },
    {
      id: 'h3',
      name: 'Pendirli Omlet',
      desc: 'Zəngin pendir dolğunluğu ilə hazırlanmış dadlı omlet.',
      price: 6,
      weight: '1 pors.',
      img: MENU_IMG
    },
    {
      id: 'h4',
      name: 'Sadə Omlet',
      desc: 'Klassik yumurta omleti — yüngül və sərfəli seçim.',
      price: 5,
      weight: '1 pors.',
      img: MENU_IMG
    },
    {
      id: 'h5',
      name: 'Pomidor-Yumurta',
      desc: 'Təzə pomidor ilə qızardılmış yumurta — həm dadlı həm də sağlam seçim.',
      price: 6,
      weight: '1 pors.',
      img: MENU_IMG
    },
    {
      id: 'h6',
      name: 'Sucuklu Yumurta',
      desc: 'Sucuk ilə qızardılmış yumurta — ədviyyatlı və doyurucu isti qəlyanaltı.',
      price: 6,
      weight: '1 pors.',
      img: MENU_IMG
    },
    {
      id: 'h7',
      name: 'Sosisli Omlet',
      desc: 'Sosisli omlet — doyurucu və dadlı səhər yeməyi seçimi.',
      price: 5,
      weight: '1 pors.',
      img: MENU_IMG
    },
    {
      id: 'h8',
      name: 'Qaynadılmış Yumurta',
      desc: 'Qaynadılmış yumurta — 2 ədəd, sağlam və yüngül seçim.',
      price: 3,
      weight: '2 əd.',
      img: MENU_IMG
    },
    {
      id: 'h9',
      name: 'Qızardılmış Sosis',
      desc: 'Qızardılmış sosis — 2 ədəd, dadlı ət məhsulu.',
      price: 4,
      weight: '2 əd.',
      img: MENU_IMG
    }
  ],
  extras: [
    {
      id: 'e1',
      name: 'Sırnıki',
      desc: 'Gilemeyvə cemi, dondurma, qoz tozu ilə servis edilən ənənəvi süd məhsulu pancake.',
      price: 11,
      weight: '1 pors.',
      img: MENU_IMG,
      badge: 'Xüsusi'
    },
    {
      id: 'e2',
      name: 'Ballı Blinçik',
      desc: 'Bal, banan, kokos tozu, fındıq ilə hazırlanmış nazik xəmirdən blinçik.',
      price: 5,
      weight: '1 pors.',
      img: MENU_IMG
    },
    {
      id: 'e3',
      name: 'Meyvəli Pankek',
      desc: 'Pankek, banan, kivi, portağal, Nutella şokolad yağı ilə servis edilən şirin pankek.',
      price: 10,
      weight: '1 pors.',
      img: MENU_IMG
    },
    {
      id: 'e4',
      name: 'Manna Sıyığı',
      desc: 'Klassik manna sıyığı — yüngül və qidalı səhər yeməyi.',
      price: 6,
      weight: '1 pors.',
      img: MENU_IMG
    },
    {
      id: 'e5',
      name: 'Südlü Sıyıq',
      desc: 'Südlü sıyıq — isti, qidalı və doyurucu sağlam qida.',
      price: 6,
      weight: '1 pors.',
      img: MENU_IMG
    },
    {
      id: 'e6',
      name: 'Pendirli Tost',
      desc: 'İçi pendir dolu isti tost — çəhrayı, xırtıldayan, dadlı seçim.',
      price: 8,
      weight: '1 pors.',
      img: MENU_IMG
    },
    {
      id: 'e7',
      name: 'Sucuklu Tost',
      desc: 'Sucuk dolu isti tost — ədviyyatlı, doyurucu və sürətli hazırlanan tost.',
      price: 10,
      weight: '1 pors.',
      img: MENU_IMG
    }
  ]
};

const faqData = [
  {
    q: 'Rezervasiya üçün necə müraciət edim?',
    a: 'Saytımızdakı Rezervasiya bölməsindən formu dolduraraq WhatsApp vasitəsilə göndərə bilərsiniz. Komandamız ən qısa zamanda sizinlə əlaqə saxlayacaq.'
  },
  {
    q: 'Səhər yeməyi setlərinin içinə nə daxildir?',
    a: '2 Nəfərlik Set (40 AZN): Zeytun, kərə yağı, Nutella, bal, Gəncə qaymağı, meyvəli kəsmik, süzmə, əncir mürəbbəsi, çiyələk cemi, pendirlər, ət məhsulları, limitisiz çay + 2 növ isti yemək. 4 Nəfərlik Set (60 AZN): Eyni içindəkilər + 3 növ isti yemək.'
  },
  {
    q: 'Rezervasiya üçün depozit tələb olunurmu?',
    a: 'Xeyr, rezervasiya tamamilə pulsuzdur. Masa saxlamaq üçün heç bir ödəniş tələb edilmir. Sadəcə gəlmədiyiniz halda xəbər verməyinizi rica edirik.'
  },
  {
    q: 'Allergenləri nəzərə alırsınızmı?',
    a: 'Bəli, biz allergen məlumatlarını çox ciddi qəbul edirik. Sifarişinizi verərkən xüsusi diet tələblərinizi qeyd etdikdə aşpazımız uyğun hazırlayacaq.'
  },
  {
    q: 'Ödəniş üsulları hansılardır?',
    a: 'Nağd pul, bank kartı (Kapital Bank, ABB, PASHA Bank), ANSAN və onlayn ödəniş sistemləri qəbul edilir.'
  },
  {
    q: 'Korporativ sifarişlər mümkündürmü?',
    a: 'Bəli! Şirkətlər, tədbirlər və böyük qruplar üçün xüsusi menyu və endirim proqramlarımız mövcuddur. WhatsApp vasitəsilə bizimlə əlaqə saxlayın.'
  },
  {
    q: 'Restoranın iş saatları necədir?',
    a: 'B.E – Cümə: 08:00–22:00 | Şənbə: 08:00–23:00 | Bazar: 09:00–22:00. Səhər yeməyi xidməti: 08:00–13:00.'
  },
  {
    q: 'Instagram-da izləyə bilərəmmi?',
    a: 'Bəli! Bizi Instagram-da @baku.noor hesabından izləyə bilərsiniz. Yeni menyular, xüsusi təkliflər və endirimlər haqqında ilk xəbər alanlar arasında olun.'
  }
];

const vacanciesData = [
  {
    id: 'v1',
    icon: '🍳',
    title: 'Aşpaz',
    type: 'Tam Ştat',
    salary: '700 – 1100 AZN',
    schedule: 'Dəyişən növbə (2/2)',
    requirements: 'Ən az 1 il aşpazlıq təcrübəsi, gigiyena sertifikatı',
    desc: 'Baku Noor mütbəxinə peşəkar aşpaz axtarırıq. Kreativlik, dəqiqlik və komanda ruhu vacibdir.',
    duties: 'Menyu maddələrinin hazırlanması, freshness nəzarəti, müştəri sifarişlərinin icrası'
  },
  {
    id: 'v2',
    icon: '☕',
    title: 'Ofisiant',
    type: 'Tam / Yarım Ştat',
    salary: '500 – 800 AZN + bonus',
    schedule: 'Çevik qrafik',
    requirements: 'Ünsiyyət bacarığı, Azərbaycan dili, gülərüz xarakter',
    desc: 'Müştərilərə isti xidmət göstərəcək, mehriban ofisiant axtarırıq.',
    duties: 'Sifarişlərin qəbulu və çatdırılması, masaların nizamlanması, müştəri ilə ünsiyyət'
  },
  {
    id: 'v3',
    icon: '👩‍💼',
    title: 'Kassir / Operator',
    type: 'Tam Ştat',
    salary: '600 – 900 AZN',
    schedule: 'Dəyişən növbə',
    requirements: 'Kompüter savadlılığı, ünsiyyət bacarığı, 18+ yaş',
    desc: 'Müştəri xidmətləri üzrə kassir/operator axtarırıq. Gülərüz olmaq vacibdir.',
    duties: 'Sifarişlərin qəbulu, ödəniş əməliyyatları, müştəri məmnuniyyəti'
  },
  {
    id: 'v4',
    icon: '🧹',
    title: 'Sanitar Texnik',
    type: 'Tam Ştat',
    salary: '500 – 650 AZN',
    schedule: 'Günlük, 08:00–18:00',
    requirements: 'Gigiyena standartları bilikləri, fiziki hazırlıq',
    desc: 'Mətbəx və restoran sahəsinin gigiyena standartlarına uyğun saxlanılması üçün işçi axtarırıq.',
    duties: 'Restoran sahəsinin təmizliyi, sanitariya standartlarına riayət'
  }
];

// ─── PAGE NAVIGATION ───────────────────────────

function showPage(pageId) {
  const oldPage = document.getElementById('page-' + currentPage);
  if (oldPage) {
    PAGE_SCROLL_MAP[currentPage] = window.scrollY;
    oldPage.classList.remove('active');
  }

  currentPage = pageId;

  const newPage = document.getElementById('page-' + pageId);
  if (!newPage) return;
  newPage.classList.add('active');

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });

  const savedScroll = PAGE_SCROLL_MAP[pageId] || 0;
  window.scrollTo({ top: savedScroll, behavior: 'instant' });
}

function goBack() {
  PAGE_SCROLL_MAP[currentPage] = window.scrollY;
  showPage('home');
}

// ─── MOBILE MENU ───────────────────────────────
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('mobileOverlay');
  const isOpen = menu.classList.contains('open');
  menu.classList.toggle('open', !isOpen);
  overlay.classList.toggle('visible', !isOpen);
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

// ─── CART ─────────────────────────────────────

function toggleCart() {
  const panel = document.getElementById('cartPanel');
  const backdrop = document.getElementById('cartBackdrop');
  const isOpen = panel.classList.contains('open');
  panel.classList.toggle('open', !isOpen);
  backdrop.classList.toggle('visible', !isOpen);
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

function addToCart(productId) {
  const product = findProduct(productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
  bumpCartCount();
  showToast(`${product.name} səbətə əlavə edildi!`);
}

function addToCartFromModal() {
  if (!currentModalProduct) return;
  addToCart(currentModalProduct.id);
  closeProductModalBtn();
}

function findProduct(id) {
  for (const cat of Object.values(menuData)) {
    const found = cat.find(p => p.id === id);
    if (found) return found;
  }
  return null;
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  renderCart();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else renderCart();
}

function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const emptyEl = document.getElementById('cartEmpty');
  const footerEl = document.getElementById('cartFooter');
  const countEl = document.getElementById('cartCount');
  const totalEl = document.getElementById('cartTotal');

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  countEl.textContent = totalItems;
  totalEl.textContent = totalPrice + ' AZN';

  const isEmpty = cart.length === 0;
  emptyEl.style.display = isEmpty ? 'flex' : 'none';
  footerEl.style.display = isEmpty ? 'none' : 'block';

  const existingItems = itemsEl.querySelectorAll('.cart-item');
  existingItems.forEach(el => el.remove());

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img class="cart-item-img" src="${item.img}" alt="${escHtml(item.name)}" loading="lazy" onerror="this.src='images/food-dish.jpg'" />
      <div class="cart-item-info">
        <div class="cart-item-name">${escHtml(item.name)}</div>
        <div class="cart-item-price">${item.price * item.qty} AZN</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty('${item.id}',-1)" aria-label="Azalt">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.id}',1)" aria-label="Artır">+</button>
      </div>
    `;
    itemsEl.insertBefore(div, emptyEl);
  });
}

function bumpCartCount() {
  const el = document.getElementById('cartCount');
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 300);
}

function sendOrder() {
  if (cart.length === 0) return;

  let msg = '🍽️ *YENİ SİFARİŞ — Baku Noor*\n\n';
  msg += '━━━━━━━━━━━━━━━━━━━━\n';
  cart.forEach((item, idx) => {
    msg += `${idx + 1}. ${item.name}\n   ${item.qty} × ${item.price} AZN = ${item.qty * item.price} AZN\n`;
  });
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  msg += '━━━━━━━━━━━━━━━━━━━━\n';
  msg += `💰 *CƏMİ: ${total} AZN*\n\n`;
  msg += '📍 Rezervasiya zamanı ünvanınızı bildirin.';

  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

// ─── MENU RENDERING ───────────────────────────

function renderMenuGrids() {
  Object.entries(menuData).forEach(([cat, items]) => {
    const grid = document.getElementById('grid-' + cat);
    if (!grid) return;
    grid.innerHTML = '';
    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'menu-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', item.name);

      const badgeHtml = item.badge
        ? `<div style="position:absolute;top:10px;left:10px;background:var(--accent);color:#fff;font-size:11px;font-weight:700;padding:3px 9px;border-radius:100px;z-index:1;">${escHtml(item.badge)}</div>`
        : '';

      card.innerHTML = `
        <div class="menu-card-img">
          ${badgeHtml}
          <img src="${item.img}" alt="${escHtml(item.name)}" loading="lazy" onerror="this.src='images/food-dish.jpg'" />
        </div>
        <div class="menu-card-body">
          <div class="menu-card-name">${escHtml(item.name)}</div>
          <div class="menu-card-desc">${escHtml(item.desc)}</div>
          <div class="menu-card-footer">
            <span class="menu-card-price">${item.price} AZN</span>
            <button class="add-btn" onclick="event.stopPropagation();addToCart('${item.id}')" aria-label="Səbətə əlavə et">+</button>
          </div>
        </div>
      `;

      card.addEventListener('click', () => openProductModal(item));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openProductModal(item); });
      grid.appendChild(card);
    });
  });
}

function switchTab(tabId) {
  document.querySelectorAll('.menu-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tabId);
  });
  document.querySelectorAll('.menu-section').forEach(s => {
    s.classList.toggle('active', s.id === 'tab-' + tabId);
  });
}

// ─── PRODUCT MODAL ────────────────────────────

function openProductModal(product) {
  currentModalProduct = product;
  document.getElementById('modalImg').src = product.img;
  document.getElementById('modalImg').alt = product.name;
  document.getElementById('modalName').textContent = product.name;
  document.getElementById('modalDesc').textContent = product.desc;
  document.getElementById('modalPrice').textContent = product.price + ' AZN';
  document.getElementById('modalWeight').textContent = product.weight;
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProductModal(e) {
  if (e.target === document.getElementById('productModal')) closeProductModalBtn();
}
function closeProductModalBtn() {
  document.getElementById('productModal').classList.remove('open');
  currentModalProduct = null;
  document.body.style.overflow = '';
}

// ─── FAQ RENDERING ────────────────────────────

function renderFaq() {
  const list = document.getElementById('faqList');
  faqData.forEach((item) => {
    const el = document.createElement('div');
    el.className = 'faq-item';
    el.innerHTML = `
      <div class="faq-q" onclick="toggleFaq(this)">
        <span>${escHtml(item.q)}</span>
        <span class="faq-icon">+</span>
      </div>
      <div class="faq-a">
        <div class="faq-a-inner">${escHtml(item.a)}</div>
      </div>
    `;
    list.appendChild(el);
  });
}

function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ─── VACANCIES RENDERING ──────────────────────

function renderVacancies() {
  const grid = document.getElementById('vacancyGrid');
  vacanciesData.forEach(v => {
    const card = document.createElement('div');
    card.className = 'vacancy-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.innerHTML = `
      <div class="vacancy-card-icon">${v.icon}</div>
      <div class="vacancy-card-title">${escHtml(v.title)}</div>
      <div class="vacancy-card-type">${escHtml(v.type)}</div>
      <div class="vacancy-card-desc">${escHtml(v.desc)}</div>
      <div class="vacancy-card-arrow">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </div>
    `;
    card.addEventListener('click', () => openVacancyModal(v));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openVacancyModal(v); });
    grid.appendChild(card);
  });
}

// ─── VACANCY MODAL ────────────────────────────

function openVacancyModal(v) {
  currentVacancy = v;
  document.getElementById('vacancyModalIcon').textContent = v.icon;
  document.getElementById('vacancyModalTitle').textContent = v.title;
  document.getElementById('vacancyModalType').textContent = v.type;

  const detailsEl = document.getElementById('vacancyModalDetails');
  detailsEl.innerHTML = `
    <div class="vacancy-detail-row"><span class="vacancy-detail-label">💰 Maaş:</span><span class="vacancy-detail-value">${escHtml(v.salary)}</span></div>
    <div class="vacancy-detail-row"><span class="vacancy-detail-label">⏰ Qrafik:</span><span class="vacancy-detail-value">${escHtml(v.schedule)}</span></div>
    <div class="vacancy-detail-row"><span class="vacancy-detail-label">📋 Tələblər:</span><span class="vacancy-detail-value">${escHtml(v.requirements)}</span></div>
    <div class="vacancy-detail-row"><span class="vacancy-detail-label">📝 Vəzifələr:</span><span class="vacancy-detail-value">${escHtml(v.duties)}</span></div>
  `;

  document.getElementById('vacancyModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeVacancyModal(e) {
  if (e.target === document.getElementById('vacancyModal')) closeVacancyModalBtn();
}
function closeVacancyModalBtn() {
  document.getElementById('vacancyModal').classList.remove('open');
  currentVacancy = null;
  document.body.style.overflow = '';
}

function applyVacancy() {
  if (!currentVacancy) return;
  const msg = `👋 *Vakansiyaya Müraciət — Baku Noor*\n\n🔹 *Vəzifə:* ${currentVacancy.title}\n🔹 *İş rejimi:* ${currentVacancy.type}\n\nSalam! Bu vakansiya ilə maraqlanıram. Əlaqə saxlamaq istəyirəm.`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
}

// ─── RESERVATION ─────────────────────────────

function submitReservation(e) {
  e.preventDefault();
  const name   = document.getElementById('resName').value.trim();
  const phone  = document.getElementById('resPhone').value.trim();
  const date   = document.getElementById('resDate').value;
  const time   = document.getElementById('resTime').value;
  const guests = document.getElementById('resGuests').value;
  const note   = document.getElementById('resNote').value.trim();

  if (!name || !phone || !date || !time || !guests) {
    showToast('Zəhmət olmasa bütün məcburi xanaları doldurun!');
    return;
  }

  const formattedDate = formatDate(date);
  let msg = `📅 *REZERVASIYA — Baku Noor*\n\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `👤 *Ad, Soyad:* ${name}\n`;
  msg += `📞 *Telefon:* ${phone}\n`;
  msg += `📅 *Tarix:* ${formattedDate}\n`;
  msg += `⏰ *Saat:* ${time}\n`;
  msg += `👥 *Nəfər sayı:* ${guests}\n`;
  if (note) msg += `📝 *Qeyd:* ${note}\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━`;

  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
}

// ─── GALLERY LIGHTBOX ─────────────────────────

function openLightbox(img) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightboxImg').src = img.src;
  document.getElementById('lightboxImg').alt = img.alt;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

// ─── TOAST ────────────────────────────────────

function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ─── UTILS ────────────────────────────────────

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDate(dateStr) {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('az-AZ', { day: '2-digit', month: 'long', year: 'numeric' });
  } catch {
    return dateStr;
  }
}

// ─── KEYBOARD ACCESSIBILITY ───────────────────

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    if (document.getElementById('productModal').classList.contains('open')) {
      closeProductModalBtn();
    } else if (document.getElementById('vacancyModal').classList.contains('open')) {
      closeVacancyModalBtn();
    } else if (document.getElementById('lightbox').classList.contains('open')) {
      closeLightbox();
    } else if (document.getElementById('cartPanel').classList.contains('open')) {
      toggleCart();
    } else if (document.getElementById('mobileMenu').classList.contains('open')) {
      toggleMenu();
    }
  }
});

// ─── INIT ─────────────────────────────────────

document.addEventListener('DOMContentLoaded', function() {
  renderMenuGrids();
  renderFaq();
  renderVacancies();
  renderCart();

  const today = new Date().toISOString().split('T')[0];
  const resDate = document.getElementById('resDate');
  if (resDate) resDate.min = today;
});
