// No Comment — Updated Storefront Prototype Logic
const PRODUCTS = [
  {
    id: 'black-set',
    name: 'Black Full Matching Pinstripe Set',
    arName: 'طقم مقلم أسود كامل متطابق',
    category: 'sets',
    price: 1900,
    compareAt: null,
    rating: 4.9,
    reviews: 38,
    badge: 'BESTSELLER',
    badgeType: 'default',
    stockText: 'In stock · Ships in 3–7 business days across Egypt',
    colors: [{ name: 'Black', hex: '#141414' }],
    sizes: ['XS', 'S', 'M', 'L'],
    splitGroups: ['Blazer Size', 'Trousers Size'],
    img: 'assets/prod-black-set.jpg',
    upsellId: 'ruched-top',
    fabric: [
      'Composition: 68% Viscose, 28% Tailored Polyester, 4% Elastane',
      'Lining: Breathable full satin lining for structured drape',
      'Care: Dry clean recommended or cold gentle wash; steam inside-out',
      'Fit: Asymmetric wrap blazer paired with high-waisted wide-leg trousers'
    ]
  },
  {
    id: 'gray-set',
    name: 'Gray Full Matching Pinstripe Set',
    arName: 'طقم مقلم رمادي كامل متطابق',
    category: 'sets',
    price: 1900,
    compareAt: null,
    rating: 4.9,
    reviews: 27,
    badge: 'ONLY 2 LEFT',
    badgeType: 'low',
    stockText: 'Low stock · Only 2 pieces left in Size S & M',
    colors: [{ name: 'Gray', hex: '#7A7D82' }],
    sizes: ['XS', 'S', 'M', 'L'],
    splitGroups: ['Blazer Size', 'Trousers Size'],
    img: 'assets/prod-gray-set.jpg',
    upsellId: 'ruched-top',
    fabric: [
      'Composition: 68% Viscose, 28% Tailored Polyester, 4% Elastane',
      'Lining: Full matte satin interior lining',
      'Care: Dry clean or cold delicate cycle; do not tumble dry',
      'Fit: Sculpted waist tie blazer + fluid wide-leg trousers'
    ]
  },
  {
    id: 'bundle',
    name: 'Ruched Top X Tailored Pants',
    arName: 'توب درابيه × بنطلون مفصّل (عرض نهاية العام)',
    category: 'sets',
    price: 1600,
    compareAt: 1900,
    rating: 5.0,
    reviews: 41,
    badge: 'END OF YEAR BUNDLE · SAVE 16%',
    badgeType: 'low',
    stockText: 'Bundle Deal · Save LE 300.00 EGP automatically',
    colors: [
      { name: 'Black', hex: '#141414' },
      { name: 'Navy', hex: '#162447' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    splitGroups: ['Top Size', 'Pants Size'],
    img: 'assets/prod-bundle.jpg',
    upsellId: 'blazer', // FIXED: Smart cross-sell suggests Blazer instead of duplicate pants!
    fabric: [
      'Top: 94% Soft Modal Jersey, 6% Elastane for fluid waist ruching',
      'Pants: 72% Tailored Crepe, 24% Viscose, 4% Elastane (crease-resistant)',
      'Care: Cold gentle wash; hang dry and light steam',
      'Model Info: 172 cm wearing Top XS and Pants S in Black'
    ]
  },
  {
    id: 'blazer',
    name: 'Long Sleeves Pinstripe Blazer',
    arName: 'بليزر مقلم بأكمام طويلة',
    category: 'tops',
    price: 900,
    compareAt: null,
    rating: 4.9,
    reviews: 19,
    badge: 'FW 001 ICON',
    badgeType: 'default',
    stockText: 'In stock · Pairs seamlessly with tailored & pleated pants',
    colors: [
      { name: 'Black', hex: '#141414' },
      { name: 'Gray', hex: '#7A7D82' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    splitGroups: ['Size'],
    img: 'assets/prod-blazer.jpg',
    upsellId: 'pinstripe-pants',
    fabric: [
      'Composition: 68% Viscose, 28% Tailored Polyester, 4% Elastane',
      'Details: Wide statement lapel, concealed inner button & wrap closure',
      'Care: Dry clean or steam refresh after wear',
      'Model Info: 174 cm wearing Size S in Black'
    ]
  },
  {
    id: 'pinstripe-pants',
    name: 'High Waisted Pinstripe Pants',
    arName: 'بنطلون مقلم بخصر عالٍ',
    category: 'bottoms',
    price: 1200,
    compareAt: null,
    rating: 4.8,
    reviews: 16,
    badge: null,
    badgeType: 'default',
    stockText: 'In stock · Ships across Egypt in 3–7 days',
    colors: [
      { name: 'Black', hex: '#141414' },
      { name: 'Gray', hex: '#7A7D82' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    splitGroups: ['Size'],
    img: 'assets/prod-pinstripe-pants.jpg',
    upsellId: 'blazer',
    fabric: [
      'Composition: 68% Viscose, 28% Tailored Polyester, 4% Elastane',
      'Details: Deep front pockets, high waist elongating cut, 77 cm inseam',
      'Care: Cold gentle wash; hang to preserve crease line'
    ]
  },
  {
    id: 'ruched-top',
    name: 'Long Sleeves Ruched Waisted Top',
    arName: 'توب درابيه بخصر مزموم',
    category: 'tops',
    price: 800,
    compareAt: null,
    rating: 4.9,
    reviews: 22,
    badge: 'ONLY 3 LEFT',
    badgeType: 'low',
    stockText: 'Popular piece · Only 3 left in Ivory',
    colors: [{ name: 'Ivory', hex: '#F7F3EA' }],
    sizes: ['XS', 'S', 'M', 'L'],
    splitGroups: ['Size'],
    img: 'assets/prod-ruched-top.jpg',
    upsellId: 'pleated-pants',
    fabric: [
      'Composition: 94% Premium Modal, 6% Elastane',
      'Details: Asymmetric sculpted hem with soft side ruching',
      'Care: Cold machine wash inside laundry bag'
    ]
  },
  {
    id: 'pleated-pants',
    name: 'Low Waisted Pleated Pants',
    arName: 'بنطلون بليسيه مفصّل',
    category: 'bottoms',
    price: 1100,
    compareAt: null,
    rating: 4.8,
    reviews: 14,
    badge: null,
    badgeType: 'default',
    stockText: 'In stock · Available in Black & Navy',
    colors: [
      { name: 'Black', hex: '#141414' },
      { name: 'Navy', hex: '#162447' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    splitGroups: ['Size'],
    img: 'assets/prod-pleated-pants.jpg',
    upsellId: 'ruched-top',
    fabric: [
      'Composition: 72% Tailored Crepe, 24% Viscose, 4% Elastane',
      'Details: Double front pleats, relaxed wide-leg silhouette',
      'Care: Gentle cold wash; light steam'
    ]
  }
];

const I18N = {
  en: {
    promoBadge: 'END OF YEAR',
    promoText: 'Bundle & Save LE 300 on Ruched Top X Tailored Pants · Free Egypt Delivery on Orders Over LE 2,000 · 3–7 Business Days',
    navShop: 'Shop',
    navSets: 'Collections',
    navTrack: 'Track Order',
    navReturn: 'Return & Exchange',
    navReviews: 'Reviews',
    heroEyebrow: 'FW 001 COLLECTION · CAIRO',
    heroTitle: 'Quiet Confidence.<br />Tailored for Every Room.',
    heroSub: 'Contemporary Egyptian formal-casual silhouettes crafted from refined fibers — effortless from workplace to evening.',
    heroCta1: 'Shop FW 001',
    heroCta2: 'Shop End of Year Bundle — LE 1,600',
    trust1: '✓ 3–7 Day Delivery Across Egypt',
    trust2: '✓ 7-Day Easy Exchange',
    trust3: '✓ COD, Cards & InstaPay',
    marquee: "A contemporary women's fashion brand creating elegant, versatile formal-casual wear with a minimalist style and timeless quality.",
    catKicker: 'CURATED SILHOUETTES',
    catTitle: 'Shop by Category',
    viewAll: 'View all 7 pieces →',
    catSets: 'Matching Sets',
    catSetsSub: 'Split top & trouser sizing · Save up to LE 300',
    catTops: 'Blazers & Tops',
    catTopsSub: 'Structured pinstripes & draped ruched silhouettes',
    catBottoms: 'Tailored Trousers',
    catBottomsSub: 'High-waisted wide-leg & pleated cuts',
    prodKicker: 'FW 001 · FULL CATALOG',
    prodTitle: 'All Products',
    filterCat: 'Category:',
    filterSize: 'Size:',
    filterColor: 'Color:',
    filterSort: 'Sort:',
    fAll: 'All',
    fSets: 'Sets',
    fTops: 'Tops',
    fBottoms: 'Bottoms',
    revKicker: 'VERIFIED EGYPTIAN BUYERS',
    revTitle: 'Loved for Tailoring & Fit',
    revMeta: 'Based on 124 verified orders across Egypt',
    fitConsensus: 'Customer Fit Consensus · 92% True to Size',
    footerAbout: 'Minimalist formal-casual womenswear crafted in Egypt with quiet confidence and timeless silhouettes. El Obour City · Delivering nationwide in 3–7 business days.',
    newsTitle: 'Get 10% Off Your First Order',
    newsSub: 'Early access to FW drops, private bundles & Cairo pop-ups.',
    waLabel: 'WhatsApp Styling'
  },
  ar: {
    promoBadge: 'عرض نهاية العام',
    promoText: 'وفّري 300 جنيه على عرض التوب × البنطلون · شحن مجاني داخل مصر للطلبات فوق 2,000 جنيه · توصيل خلال 3–7 أيام عمل',
    navShop: 'تسوقي الآن',
    navSets: 'المجموعات',
    navTrack: 'تتبّع الطلب',
    navReturn: 'الاستبدال والاسترجاع',
    navReviews: 'آراء العملاء',
    heroEyebrow: 'مجموعة FW 001 · القاهرة',
    heroTitle: 'ثقة هادئة.<br />تفصيل يليق بكل حضور.',
    heroSub: 'أزياء مصرية معاصرة تجمع بين الرسمي والكاجوال بخامات مختارة بعناية — من العمل إلى السهرة بأناقة بسيطة.',
    heroCta1: 'تسوقي مجموعة FW 001',
    heroCta2: 'عرض نهاية العام — 1,600 ج.م',
    trust1: '✓ توصيل لجميع محافظات مصر خلال 3–7 أيام',
    trust2: '✓ استبدال سهل خلال 7 أيام',
    trust3: '✓ الدفع عند الاستلام، البطاقات وإنستاباي',
    marquee: 'علامة أزياء نسائية مصرية معاصرة تقدم قطعاً أنيقة وعملية بأسلوب بسيط وجودة تدوم.',
    catKicker: 'اختيارات مختارة بعناية',
    catTitle: 'تسوقي حسب الفئة',
    viewAll: 'عرض جميع القطع (7) ←',
    catSets: 'الأطقم المتكاملة',
    catSetsSub: 'مقاسات منفصلة للجاكيت والبنطلون · وفّري حتى 300 ج.م',
    catTops: 'البليزرات والتوبات',
    catTopsSub: 'قصّات مقلمة متقنة وتوبات درابيه ناعمة',
    catBottoms: 'البناطيل المفصّلة',
    catBottomsSub: 'قصّات واسعة بخصر عالٍ وثنيات أنيقة',
    prodKicker: 'FW 001 · جميع المنتجات',
    prodTitle: 'كل القطع',
    filterCat: 'الفئة:',
    filterSize: 'المقاس:',
    filterColor: 'اللون:',
    filterSort: 'الترتيب:',
    fAll: 'الكل',
    fSets: 'أطقم',
    fTops: 'توبات',
    fBottoms: 'بناطيل',
    revKicker: 'تقييمات موثّقة من مصر',
    revTitle: 'ثقة في الخامة والمقاس',
    revMeta: 'بناءً على 124 طلباً موثّقاً في القاهرة والإسكندرية',
    fitConsensus: 'إجماع المقاسات · 92% مقاس مضبوط تماماً',
    footerAbout: 'علامة أزياء نسائية مصرية تقدم قطعاً رسمية وعملية بأسلوب بسيط وخامات فاخرة. مدينة العبور · توصيل خلال 3–7 أيام عمل.',
    newsTitle: 'احصلي على خصم 10% على أول طلب',
    newsSub: 'أولوية الوصول للمجموعات الجديدة والعروض الخاصة في القاهرة.',
    waLabel: 'مساعدة واتساب'
  }
};

const state = {
  lang: 'en',
  cat: 'all',
  size: 'all',
  color: 'all',
  sort: 'featured',
  search: '',
  wishlist: ['blazer'], // pre-seeded so Move to Cart unlocks Free Shipping (LE 1,600 + LE 900 = LE 2,500)!
  cart: [],
  promoApplied: false,
  qvProductId: null,
  qvSelections: {},
  qvQty: 1
};

const FREE_SHIPPING_THRESHOLD = 2000;

function formatEGP(num) {
  return `LE ${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} EGP`;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2400);
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langLabel').textContent = state.lang === 'en' ? 'العربية' : 'English';
  const dict = I18N[state.lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.innerHTML = dict[k];
  });
  renderProducts();
}

function renderProducts() {
  let list = PRODUCTS.filter(p => {
    if (state.cat !== 'all' && p.category !== state.cat) return false;
    if (state.size !== 'all' && !p.sizes.includes(state.size)) return false;
    if (state.color !== 'all' && !p.colors.some(c => c.name === state.color)) return false;
    if (state.search && !(p.name.toLowerCase().includes(state.search) || p.arName.includes(state.search))) return false;
    return true;
  });

  if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);

  document.getElementById('catalogCount').textContent =
    state.lang === 'ar' ? `عرض ${list.length} قطع` : `Showing ${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`;

  const grid = document.getElementById('productGrid');
  grid.innerHTML = list.map(p => {
    const saved = state.wishlist.includes(p.id);
    const title = state.lang === 'ar' ? p.arName : p.name;
    return `
      <article class="prod-card" data-product-id="${p.id}">
        <div class="prod-img-box">
          <img src="${p.img}" alt="${title}" />
          ${p.badge ? `<span class="prod-badge ${p.badgeType === 'low' ? 'low' : ''}">${p.badge}</span>` : ''}
          <button class="card-wish ${saved ? 'saved' : ''}" data-wish-toggle="${p.id}" aria-label="Wishlist">${saved ? '♥' : '♡'}</button>
        </div>
        <div class="prod-info">
          <div class="prod-rating-row">
            <span>★ ${p.rating.toFixed(1)} (${p.reviews})</span>
            <span>${p.sizes.join(' · ')}</span>
          </div>
          <h3 class="prod-name">${title}</h3>
          <div class="prod-price-row">
            <span>${formatEGP(p.price)}</span>
            ${p.compareAt ? `<span class="prod-compare">${formatEGP(p.compareAt)}</span>` : ''}
          </div>
          <div class="prod-swatches">
            ${p.colors.map(c => `<span class="mini-swatch" style="background:${c.hex}" title="${c.name}"></span>`).join('')}
          </div>
          <button class="choose-btn" data-open-qv="${p.id}">${state.lang === 'ar' ? 'اختاري المقاس' : 'Choose'}</button>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-open-qv]').forEach(btn => {
    btn.addEventListener('click', () => openQuickView(btn.getAttribute('data-open-qv')));
  });
  grid.querySelectorAll('[data-wish-toggle]').forEach(btn => {
    btn.addEventListener('click', () => toggleWishlist(btn.getAttribute('data-wish-toggle')));
  });
}

function toggleWishlist(id) {
  const idx = state.wishlist.indexOf(id);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast('Removed from Wishlist');
  } else {
    state.wishlist.push(id);
    showToast('Saved to Wishlist ♥');
  }
  updateCounters();
  renderProducts();
  renderWishlist();
  if (state.qvProductId === id) {
    const wb = document.getElementById('qvWishBtn');
    const saved = state.wishlist.includes(id);
    wb.classList.toggle('saved', saved);
    wb.textContent = saved ? '♥' : '♡';
  }
}

function updateCounters() {
  document.getElementById('wishlistCount').textContent = state.wishlist.length;
  document.getElementById('drawerWishCount').textContent = state.wishlist.length;
  const totalQty = state.cart.reduce((s, item) => s + item.qty, 0);
  document.getElementById('cartCount').textContent = totalQty;
  document.getElementById('drawerCartCount').textContent = totalQty;
}

// QUICK VIEW MODAL (FIXED HIGH CONTRAST + SIZE GUIDE + SMART UPSELL)
function openQuickView(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  closeAllOverlays();
  state.qvProductId = id;
  state.qvQty = 1;
  state.qvSelections = {};
  p.splitGroups.forEach(g => (state.qvSelections[g] = 'S'));
  state.qvSelections.Color = p.colors[0].name;

  document.getElementById('qvImg').src = p.img;
  const badgeEl = document.getElementById('qvBadge');
  if (p.badge) {
    badgeEl.textContent = p.badge;
    badgeEl.classList.remove('hidden');
  } else {
    badgeEl.classList.add('hidden');
  }
  document.getElementById('qvRating').textContent = `★★★★★ ${p.rating.toFixed(1)} (${p.reviews} verified reviews)`;
  document.getElementById('qvTitle').textContent = state.lang === 'ar' ? p.arName : p.name;
  document.getElementById('qvPrice').textContent = formatEGP(p.price);
  const compEl = document.getElementById('qvCompare');
  if (p.compareAt) {
    compEl.textContent = formatEGP(p.compareAt);
    compEl.classList.remove('hidden');
  } else {
    compEl.classList.add('hidden');
  }
  document.getElementById('qvStock').textContent = `● ${p.stockText}`;
  document.getElementById('qvQtyVal').textContent = '1';

  const wb = document.getElementById('qvWishBtn');
  const saved = state.wishlist.includes(id);
  wb.classList.toggle('saved', saved);
  wb.textContent = saved ? '♥' : '♡';

  // Render high-contrast variant groups
  const vg = document.getElementById('qvVariantGroups');
  vg.innerHTML = p.splitGroups.map(group => `
    <div>
      <div class="var-label">
        <span>${group}</span>
        <span data-selected-for="${group}">S</span>
      </div>
      <div class="size-pills">
        ${p.sizes.map(sz => `<button class="size-pill ${sz === 'S' ? 'active' : ''}" data-group="${group}" data-val="${sz}">${sz}</button>`).join('')}
      </div>
    </div>
  `).join('');

  vg.querySelectorAll('.size-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = btn.getAttribute('data-group');
      const v = btn.getAttribute('data-val');
      state.qvSelections[g] = v;
      vg.querySelectorAll(`.size-pill[data-group="${g}"]`).forEach(b => b.classList.toggle('active', b === btn));
      const lbl = vg.querySelector(`[data-selected-for="${g}"]`);
      if (lbl) lbl.textContent = v;
    });
  });

  // Smart Complete the Look upsell
  const upsell = PRODUCTS.find(x => x.id === p.upsellId) || PRODUCTS[3];
  document.getElementById('upsellImg').src = upsell.img;
  document.getElementById('upsellName').textContent = upsell.name;
  document.getElementById('upsellPrice').textContent = formatEGP(upsell.price);
  document.getElementById('upsellAddBtn').onclick = () => {
    addToCart(upsell.id, 'Size S', 1);
    showToast(`Added ${upsell.name} to cart`);
  };

  // Fabric & care list
  document.getElementById('qvFabricList').innerHTML = p.fabric.map(f => `<li>${f}</li>`).join('');

  switchQvTab('options');
  document.getElementById('quickViewBackdrop').classList.remove('hidden');
  lockBodyScroll();
  const qvEl = document.querySelector('.quick-view-modal');
  if (qvEl) qvEl.scrollTop = 0;
  const qvBody = document.querySelector('.qv-body');
  if (qvBody) qvBody.scrollTop = 0;
}

function switchQvTab(tab) {
  document.querySelectorAll('.qv-tab').forEach(b => b.classList.toggle('active', b.getAttribute('data-qv-tab') === tab));
  document.getElementById('qvPanelOptions').classList.toggle('hidden', tab !== 'options');
  document.getElementById('qvPanelSizeguide').classList.toggle('hidden', tab !== 'sizeguide');
  document.getElementById('qvPanelFabric').classList.toggle('hidden', tab !== 'fabric');
}

function addToCart(productId, variantSummary, qty = 1) {
  const existing = state.cart.find(c => c.productId === productId && c.variant === variantSummary);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ productId, variant: variantSummary, qty });
  }
  updateCounters();
  renderCart();
}

// FIXED WISHLIST DRAWER
function renderWishlist() {
  const box = document.getElementById('wishlistItems');
  const moveAll = document.getElementById('moveAllWishBtn');
  if (state.wishlist.length === 0) {
    box.innerHTML = `<p style="opacity:0.75;padding:12px 0">Your wishlist is empty. Tap ♡ on any piece to save it here.</p>`;
    moveAll.classList.add('hidden');
    return;
  }
  moveAll.classList.remove('hidden');
  // FIXED: Never renders phantom "Your wishlist is empty" when populated!
  box.innerHTML = state.wishlist.map(id => {
    const p = PRODUCTS.find(x => x.id === id);
    return `
      <div class="drawer-item">
        <img src="${p.img}" alt="${p.name}" />
        <div class="drawer-item-info">
          <div class="drawer-item-title">${p.name}</div>
          <div class="drawer-item-price">${formatEGP(p.price)}</div>
          <div class="drawer-item-actions">
            <button class="btn-mini-cream" data-move-cart="${p.id}">Move to Cart</button>
            <button class="remove-link" data-remove-wish="${p.id}">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  box.querySelectorAll('[data-move-cart]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-move-cart');
      addToCart(id, 'Size S', 1);
      state.wishlist = state.wishlist.filter(x => x !== id);
      updateCounters();
      renderWishlist();
      renderProducts();
      openCartDrawer();
      showToast('Moved item to Cart ✓');
    });
  });
  box.querySelectorAll('[data-remove-wish]').forEach(btn => {
    btn.addEventListener('click', () => toggleWishlist(btn.getAttribute('data-remove-wish')));
  });
}

// UPGRADED CART DRAWER WITH FREE SHIPPING PROGRESS BAR
function renderCart() {
  const box = document.getElementById('cartItems');
  let subtotal = 0;

  if (state.cart.length === 0) {
    box.innerHTML = `<p style="opacity:0.75;padding:12px 0">Your cart is empty. Explore FW 001 to add pieces.</p>`;
  } else {
    box.innerHTML = state.cart.map((item, idx) => {
      const p = PRODUCTS.find(x => x.id === item.productId);
      subtotal += p.price * item.qty;
      return `
        <div class="drawer-item">
          <img src="${p.img}" alt="${p.name}" />
          <div class="drawer-item-info">
            <div class="drawer-item-title">${p.name}</div>
            <div class="drawer-item-meta">${item.variant}</div>
            <div class="drawer-item-price">${formatEGP(p.price * item.qty)}</div>
            <div class="drawer-item-actions">
              <div class="mini-qty">
                <button data-cart-dec="${idx}">−</button>
                <span>${item.qty}</span>
                <button data-cart-inc="${idx}">+</button>
              </div>
              <button class="remove-link" data-cart-rm="${idx}">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    box.querySelectorAll('[data-cart-inc]').forEach(b => b.addEventListener('click', () => {
      state.cart[+b.getAttribute('data-cart-inc')].qty++;
      updateCounters(); renderCart();
    }));
    box.querySelectorAll('[data-cart-dec]').forEach(b => b.addEventListener('click', () => {
      const i = +b.getAttribute('data-cart-dec');
      if (state.cart[i].qty > 1) state.cart[i].qty--;
      else state.cart.splice(i, 1);
      updateCounters(); renderCart();
    }));
    box.querySelectorAll('[data-cart-rm]').forEach(b => b.addEventListener('click', () => {
      state.cart.splice(+b.getAttribute('data-cart-rm'), 1);
      updateCounters(); renderCart();
    }));
  }

  // Free shipping progress meter
  const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  document.getElementById('shippingFill').style.width = `${pct}%`;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  document.getElementById('shippingMsg').textContent =
    remaining === 0 && subtotal > 0
      ? '🎉 You unlocked FREE delivery across Egypt!'
      : `Add ${formatEGP(remaining)} more for FREE delivery across Egypt`;

  const discount = state.promoApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 85;
  const total = Math.max(0, subtotal - discount + shipping);

  document.getElementById('cartShipping').textContent =
    subtotal === 0 ? '—' : shipping === 0 ? 'FREE' : formatEGP(shipping);
  document.getElementById('cartTotal').textContent = formatEGP(total);
}

let savedScrollY = 0;

function lockBodyScroll() {
  if (document.body.classList.contains('overlay-open')) return;
  savedScrollY = window.scrollY || document.documentElement.scrollTop || 0;
  document.body.style.top = `-${savedScrollY}px`;
  document.documentElement.classList.add('overlay-open');
  document.body.classList.add('overlay-open');
}

function unlockBodyScroll() {
  if (!document.body.classList.contains('overlay-open')) return;
  document.documentElement.classList.remove('overlay-open');
  document.body.classList.remove('overlay-open');
  document.body.style.top = '';
  const prevBehavior = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = 'auto';
  window.scrollTo(0, savedScrollY);
  document.documentElement.style.scrollBehavior = prevBehavior;
}

function closeAllOverlays() {
  document.getElementById('quickViewBackdrop').classList.add('hidden');
  document.getElementById('wishlistBackdrop').classList.add('hidden');
  document.getElementById('cartBackdrop').classList.add('hidden');
  document.getElementById('portalBackdrop').classList.add('hidden');
  unlockBodyScroll();
}

function openWishlistDrawer() {
  closeAllOverlays();
  renderWishlist();
  document.getElementById('wishlistBackdrop').classList.remove('hidden');
  lockBodyScroll();
}

function openCartDrawer() {
  closeAllOverlays();
  renderCart();
  document.getElementById('cartBackdrop').classList.remove('hidden');
  lockBodyScroll();
}

function openPortal(tab) {
  closeAllOverlays();
  document.querySelectorAll('.portal-tab').forEach(b => b.classList.toggle('active', b.getAttribute('data-portal') === tab));
  document.getElementById('portalTrack').classList.toggle('hidden', tab !== 'track');
  document.getElementById('portalReturn').classList.toggle('hidden', tab !== 'return');
  document.getElementById('portalBackdrop').classList.remove('hidden');
  lockBodyScroll();
  const portalEl = document.querySelector('.portal-modal');
  if (portalEl) portalEl.scrollTop = 0;
}

// WIRE UP EVENTS
document.addEventListener('DOMContentLoaded', () => {
  if (new URLSearchParams(window.location.search).get('demo') === '1') {
    document.documentElement.classList.add('demo-mode');
    document.body.classList.add('demo-mode');
  }
  updateCounters();
  renderProducts();
  renderWishlist();
  renderCart();

  // Language toggle
  document.getElementById('langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'ar' : 'en';
    applyLanguage();
  });

  // Search toggle
  document.getElementById('searchToggle').addEventListener('click', () => {
    document.getElementById('searchBar').classList.toggle('hidden');
    document.getElementById('searchInput').focus();
  });
  document.getElementById('closeSearch').addEventListener('click', () => {
    document.getElementById('searchBar').classList.add('hidden');
    state.search = '';
    document.getElementById('searchInput').value = '';
    renderProducts();
  });
  document.getElementById('searchInput').addEventListener('input', e => {
    state.search = e.target.value.trim().toLowerCase();
    renderProducts();
  });

  // Hero Bundle button
  document.getElementById('heroBundleBtn').addEventListener('click', () => openQuickView('bundle'));

  // Category cards -> filter catalog
  document.querySelectorAll('.cat-card').forEach(card => {
    card.addEventListener('click', () => {
      state.cat = card.getAttribute('data-filter-cat');
      document.querySelectorAll('#catChips .chip').forEach(c => c.classList.toggle('active', c.getAttribute('data-cat') === state.cat));
      renderProducts();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Filter chips
  document.querySelectorAll('#catChips .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.cat = btn.getAttribute('data-cat');
      document.querySelectorAll('#catChips .chip').forEach(c => c.classList.toggle('active', c === btn));
      renderProducts();
    });
  });
  document.querySelectorAll('#sizeChips .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.size = btn.getAttribute('data-size');
      document.querySelectorAll('#sizeChips .chip').forEach(c => c.classList.toggle('active', c === btn));
      renderProducts();
    });
  });
  document.querySelectorAll('#colorChips button').forEach(btn => {
    btn.addEventListener('click', () => {
      state.color = btn.getAttribute('data-color');
      document.querySelectorAll('#colorChips button').forEach(c => c.classList.toggle('active', c === btn));
      renderProducts();
    });
  });
  document.getElementById('sortSelect').addEventListener('change', e => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Quick View controls
  document.getElementById('closeQuickView').addEventListener('click', closeAllOverlays);
  ['quickViewBackdrop', 'wishlistBackdrop', 'cartBackdrop', 'portalBackdrop'].forEach(id => {
    document.getElementById(id).addEventListener('click', e => {
      if (e.target.id === id) closeAllOverlays();
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAllOverlays();
  });
  document.querySelectorAll('.qv-tab').forEach(t => t.addEventListener('click', () => switchQvTab(t.getAttribute('data-qv-tab'))));
  document.getElementById('qvQtyMinus').addEventListener('click', () => {
    state.qvQty = Math.max(1, state.qvQty - 1);
    document.getElementById('qvQtyVal').textContent = state.qvQty;
  });
  document.getElementById('qvQtyPlus').addEventListener('click', () => {
    state.qvQty++;
    document.getElementById('qvQtyVal').textContent = state.qvQty;
  });
  document.getElementById('qvAddCart').addEventListener('click', () => {
    const p = PRODUCTS.find(x => x.id === state.qvProductId);
    const summary = p.splitGroups.map(g => `${g}: ${state.qvSelections[g]}`).join(' · ');
    addToCart(p.id, summary, state.qvQty);
    openCartDrawer();
    showToast('Added to Cart ✓');
  });
  document.getElementById('qvWishBtn').addEventListener('click', () => toggleWishlist(state.qvProductId));

  // Fit Finder calculator
  document.getElementById('ffCalcBtn').addEventListener('click', () => {
    const w = parseFloat(document.getElementById('ffWeight').value) || 62;
    let sz = 'S';
    if (w < 54) sz = 'XS';
    else if (w <= 64) sz = 'S';
    else if (w <= 74) sz = 'M';
    else sz = 'L';
    document.getElementById('ffResult').innerHTML = `Recommended size: <strong>Size ${sz}</strong> (tailored fit · 92% match)`;
  });

  // Lookbook quick opens
  document.querySelectorAll('.look-card').forEach(card => {
    card.addEventListener('click', () => openQuickView(card.getAttribute('data-open-product')));
  });

  // Drawers & Portals
  document.getElementById('wishlistBtn').addEventListener('click', openWishlistDrawer);
  document.getElementById('closeWishlist').addEventListener('click', closeAllOverlays);
  document.getElementById('moveAllWishBtn').addEventListener('click', () => {
    state.wishlist.forEach(id => addToCart(id, 'Size S', 1));
    state.wishlist = [];
    updateCounters();
    renderWishlist();
    renderProducts();
    openCartDrawer();
    showToast('All saved items moved to Cart ✓');
  });

  document.getElementById('cartBtn').addEventListener('click', openCartDrawer);
  document.getElementById('closeCart').addEventListener('click', closeAllOverlays);
  document.getElementById('applyPromoBtn').addEventListener('click', () => {
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    if (code === 'WELCOME10') {
      state.promoApplied = true;
      document.getElementById('promoApplied').classList.remove('hidden');
      renderCart();
      showToast('10% discount applied!');
    } else {
      showToast('Try code WELCOME10 for 10% off');
    }
  });
  document.getElementById('checkoutBtn').addEventListener('click', () => showToast('Proceeding to Shopify Checkout…'));

  document.getElementById('openTrackBtn').addEventListener('click', () => openPortal('track'));
  document.getElementById('footerTrackBtn').addEventListener('click', () => openPortal('track'));
  document.getElementById('openReturnBtn').addEventListener('click', () => openPortal('return'));
  document.getElementById('footerReturnBtn').addEventListener('click', () => openPortal('return'));
  document.getElementById('closePortal').addEventListener('click', closeAllOverlays);
  document.querySelectorAll('.portal-tab').forEach(t => t.addEventListener('click', () => openPortal(t.getAttribute('data-portal'))));

  document.getElementById('returnForm').addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('returnSuccess').classList.remove('hidden');
  });

  // Newsletter
  document.getElementById('newsletterForm').addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('newsletterMsg').classList.remove('hidden');
    document.getElementById('newsletterEmail').value = '';
  });

  // WhatsApp Concierge
  document.getElementById('waToggle').addEventListener('click', () => {
    document.getElementById('waPopup').classList.toggle('hidden');
  });
  document.getElementById('closeWa').addEventListener('click', () => {
    document.getElementById('waPopup').classList.add('hidden');
  });
  document.querySelectorAll('.wa-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const r = document.getElementById('waReply');
      r.textContent = `Opening WhatsApp (+20 155 855 4735): "${chip.getAttribute('data-wa-msg')}"`;
      r.classList.remove('hidden');
    });
  });

  // Expose helper API for smooth Demo Video recording (?demo=1)
  window.__demo = {
    setCallout(tag, text, isFix = false) {
      const box = document.getElementById('demoCallout');
      const tagEl = document.getElementById('demoCalloutTag');
      const textEl = document.getElementById('demoCalloutText');
      if (!text) {
        box.classList.add('hidden');
        return;
      }
      tagEl.textContent = tag;
      tagEl.classList.toggle('fix', isFix);
      textEl.textContent = text;
      box.classList.remove('hidden');
    },
    moveCursor(x, y, clicking = false) {
      const c = document.getElementById('demoCursor');
      c.classList.remove('hidden');
      c.style.left = `${x}px`;
      c.style.top = `${y}px`;
      c.classList.toggle('clicking', clicking);
    },
    hideCursor() {
      document.getElementById('demoCursor').classList.add('hidden');
    },
    openQuickView,
    switchQvTab,
    openWishlistDrawer,
    openCartDrawer,
    openPortal,
    closeAllOverlays
  };
});
