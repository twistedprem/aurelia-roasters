/* ==========================================================================
   AURELIA ROASTERS — Storefront Data, State & Interactions
   ========================================================================== */

const PRODUCTS = [
  {
    id: 'ethiopia-yirgacheffe',
    name: 'Ethiopia Yirgacheffe Kochere',
    origin: 'Gedeb, Ethiopia · 2,050m',
    category: 'single-origin',
    roast: 'Light',
    process: 'Washed',
    notes: 'Jasmine Blossom · Bergamot · White Peach',
    description: 'Grown at 2,050 meters in the Kochere micro-region, this heirloom lot delivers sparkling tea-like clarity, fragrant bergamot citrus, and a silky white peach finish.',
    basePrice: 22,
    bagColor: '#9A7148'
  },
  {
    id: 'colombia-pink-bourbon',
    name: 'Colombia Huila Pink Bourbon',
    origin: 'Pitalito, Colombia · 1,850m',
    category: 'single-origin',
    roast: 'Light',
    process: 'Honey Process',
    notes: 'Blood Orange · Cane Sugar · Hibiscus',
    description: 'A rare Pink Bourbon cultivar from Finca El Mirador. Honey-processed for lush caramel sweetness balanced by vibrant blood orange acidity.',
    basePrice: 24,
    bagColor: '#8C5245'
  },
  {
    id: 'guatemala-antigua',
    name: 'Guatemala Antigua Reserve',
    origin: 'Sacatepéquez, Guatemala · 1,650m',
    category: 'single-origin',
    roast: 'Medium',
    process: 'Washed',
    notes: 'Dark Chocolate · Toasted Almond · Caramel',
    description: 'Cultivated in mineral-rich volcanic pumice soil. Balanced, comforting, and velvety—ideal for daily pour-over, drip, or sweet espresso.',
    basePrice: 20,
    bagColor: '#5B463B'
  },
  {
    id: 'kenya-aa-nyeri',
    name: 'Kenya AA Nyeri Peaberry',
    origin: 'Nyeri County, Kenya · 1,900m',
    category: 'single-origin',
    roast: 'Light',
    process: 'Double Washed',
    notes: 'Blackcurrant · Ruby Grapefruit · Spice',
    description: 'Hand-sorted peaberries from the foothills of Mount Kenya. Juicy, wine-like body with unmistakable blackcurrant and bright citrus.',
    basePrice: 25,
    bagColor: '#6E3B46'
  },
  {
    id: 'velvet-espresso',
    name: 'Aurelia Velvet Espresso',
    origin: 'Brazil & Colombia Blend',
    category: 'espresso',
    roast: 'Medium',
    process: 'Natural & Washed',
    notes: 'Hazelnut Praline · Dark Cherry · Crema',
    description: 'Engineered for syrupy 1:2 espresso extractions and milk drinks. Rich hazelnut praline sweetness cuts cleanly through oat or dairy milk.',
    basePrice: 19,
    bagColor: '#241D19'
  },
  {
    id: 'sumatra-mandheling',
    name: 'Sumatra Mandheling Estate',
    origin: 'Aceh, Indonesia · 1,500m',
    category: 'espresso',
    roast: 'Dark',
    process: 'Wet-Hulled',
    notes: 'Cacao Nib · Cedarwood · Molasses',
    description: 'Deep, low-acid, and earthy with lingering dark cacao and warm spice. Exceptional in French Press, Moka Pot, or bold espresso.',
    basePrice: 20,
    bagColor: '#362D29'
  },
  {
    id: 'kyoto-cold-brew',
    name: 'Kyoto Slow-Steep Cold Brew',
    origin: 'Peru & Brazil Blend',
    category: 'cold-brew',
    roast: 'Medium',
    process: 'Natural',
    notes: 'Milk Chocolate · Vanilla Bean · Smooth',
    description: 'Specially roasted and extra-coarsely ground for clean 14-hour cold extraction with zero bitterness and natural cocoa sweetness.',
    basePrice: 19,
    bagColor: '#4B5842'
  },
  {
    id: 'swiss-water-decaf',
    name: 'Swiss Water Decaf Colombia',
    origin: 'Cauca, Colombia · 1,750m',
    category: 'cold-brew',
    roast: 'Medium',
    process: 'Swiss Water',
    notes: 'Caramelized Fig · Cacao · Almond',
    description: '99.9% caffeine-free using pure mountain water—no solvents. Retains full specialty sweetness for late-evening cups.',
    basePrice: 21,
    bagColor: '#56616B'
  },
  {
    id: 'world-tasting-flight',
    name: "Roaster's World Tasting Flight",
    origin: '4 × 150g Curated Origins',
    category: 'tasting',
    roast: 'Medium',
    process: 'Assorted Micro-Lots',
    notes: 'Ethiopia · Colombia · Guatemala · Espresso',
    description: 'Experience our four signature roasts side-by-side. Includes tasting cards and brew recipes—ideal for gifting or dialing in your palate.',
    basePrice: 36,
    bagColor: '#7D6044'
  }
];

const GRIND_OPTIONS = [
  'Whole Bean',
  'Espresso (Fine)',
  'Pour Over / V60 (Med-Fine)',
  'Drip Brewer (Medium)',
  'French Press (Coarse)',
  'Cold Brew (Extra Coarse)'
];

const SIZE_OPTIONS = [
  { label: '250g', multiplier: 1 },
  { label: '500g', multiplier: 1.85 },
  { label: '1kg', multiplier: 3.4 }
];

let state = {
  category: 'all',
  roast: 'all',
  search: '',
  sort: 'featured',
  promoApplied: false,
  cart: JSON.parse(localStorage.getItem('aurelia_cart') || '[]'),
  quiz: { brew: 'Pour Over', flavor: 'floral' }
};

// Minimalist Architectural Coffee Pouch SVG
function renderBagSVG(color, title, origin, size = 180) {
  const shortTitle = title.split(' ').slice(0, 2).join(' ');
  const region = origin.split('·')[0].trim();
  return `
    <svg width="${size}" height="${size * 1.18}" viewBox="0 0 180 212" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="201" rx="48" ry="4.5" fill="#14100E" opacity="0.16"/>
      <rect x="28" y="16" width="124" height="178" rx="4" fill="#1A1512"/>
      <path d="M28 16H152V36H28V16Z" fill="#231D1A"/>
      <line x1="28" y1="36" x2="152" y2="36" stroke="#3A302B" stroke-width="1"/>
      <rect x="42" y="54" width="96" height="122" rx="2" fill="#F5F1EB"/>
      <rect x="42" y="54" width="96" height="5" fill="${color}"/>
      <text x="90" y="72" text-anchor="middle" fill="#8A7E76" font-family="Plus Jakarta Sans, sans-serif" font-size="6.2" font-weight="600" letter-spacing="1.6">AURELIA</text>
      <line x1="68" y1="80" x2="112" y2="80" stroke="#181310" stroke-opacity="0.14" stroke-width="0.8"/>
      <text x="90" y="106" text-anchor="middle" fill="#181310" font-family="Cormorant Garamond, Georgia, serif" font-size="14.5" font-weight="600">${escapeHtml(shortTitle)}</text>
      <text x="90" y="122" text-anchor="middle" fill="#5E534C" font-family="Plus Jakarta Sans, sans-serif" font-size="6.8" letter-spacing="0.6">${escapeHtml(region)}</text>
      <circle cx="90" cy="149" r="9" stroke="${color}" stroke-width="1" fill="none" opacity="0.55"/>
      <text x="90" y="151.5" text-anchor="middle" fill="${color}" font-family="Cormorant Garamond, Georgia, serif" font-size="8.5" font-weight="600">A</text>
    </svg>
  `;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
}

function formatMoney(num) {
  return '$' + num.toFixed(2);
}

// Render Hero Visual
document.getElementById('heroBagVisual').innerHTML = renderBagSVG('#9A7148', 'Ethiopia Yirgacheffe', 'Gedeb, Ethiopia', 195);

// Render Catalog
function renderCatalog() {
  const grid = document.getElementById('productGrid');
  let list = PRODUCTS.filter(p => {
    const matchCat = state.category === 'all' || p.category === state.category;
    const matchRoast = state.roast === 'all' || p.roast === state.roast;
    const q = state.search.trim().toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.origin.toLowerCase().includes(q) || p.notes.toLowerCase().includes(q);
    return matchCat && matchRoast && matchSearch;
  });

  if (state.sort === 'price-asc') list.sort((a, b) => a.basePrice - b.basePrice);
  if (state.sort === 'price-desc') list.sort((a, b) => b.basePrice - a.basePrice);

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 56px; color: var(--ink-secondary);">No roasts match your current filter.</div>`;
    return;
  }

  grid.innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-media" onclick="openProductModal('${p.id}')">
        <span class="product-roast-tag">${p.roast} · ${p.process}</span>
        ${renderBagSVG(p.bagColor, p.name, p.origin, 160)}
      </div>
      <div class="product-body">
        <div class="product-origin">${p.origin}</div>
        <h3 class="product-title" onclick="openProductModal('${p.id}')">${p.name}</h3>
        <p class="product-notes">${p.notes}</p>
        <div class="product-footer">
          <div class="product-price">${formatMoney(p.basePrice)} <small>/ 250g</small></div>
          <div class="card-actions">
            <button class="btn btn-ghost btn-sm" onclick="openProductModal('${p.id}')">Select</button>
            <button class="btn btn-primary btn-sm" onclick="quickAdd('${p.id}')">+ Bag</button>
          </div>
        </div>
      </div>
    </article>
  `).join('');
}

// Filter Listeners
document.getElementById('categoryFilters').addEventListener('click', e => {
  const btn = e.target.closest('.filter-pill');
  if (!btn) return;
  document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.category = btn.dataset.category;
  renderCatalog();
});

document.getElementById('searchInput').addEventListener('input', e => {
  state.search = e.target.value;
  renderCatalog();
});

document.getElementById('roastFilter').addEventListener('change', e => {
  state.roast = e.target.value;
  renderCatalog();
});

document.getElementById('sortSelect').addEventListener('change', e => {
  state.sort = e.target.value;
  renderCatalog();
});

// Product Modal
let modalState = { productId: null, grind: 'Whole Bean', sizeIdx: 0, subscribe: false };

function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  modalState = {
    productId: id,
    grind: id === 'kyoto-cold-brew' ? 'Cold Brew (Extra Coarse)' : 'Whole Bean',
    sizeIdx: 0,
    subscribe: false
  };
  renderProductModal();
  document.getElementById('backdrop').classList.add('open');
  document.getElementById('productModal').classList.add('open');
}

function renderProductModal() {
  const p = PRODUCTS.find(x => x.id === modalState.productId);
  const sizeObj = SIZE_OPTIONS[modalState.sizeIdx];
  const rawPrice = p.basePrice * sizeObj.multiplier;
  const finalPrice = modalState.subscribe ? rawPrice * 0.85 : rawPrice;

  document.getElementById('productModalContent').innerHTML = `
    <div class="modal-grid">
      <div class="modal-visual">
        ${renderBagSVG(p.bagColor, p.name, p.origin, 195)}
      </div>
      <div class="modal-body">
        <div style="display:flex; justify-content:space-between; align-items:start;">
          <div>
            <div class="product-origin">${p.origin} · ${p.process}</div>
            <h2 style="font-family: var(--font-serif); font-size:1.85rem; font-weight:500; margin-bottom:6px;">${p.name}</h2>
          </div>
          <button class="close-btn" onclick="closeModals()" aria-label="Close modal">&times;</button>
        </div>
        <p style="color: var(--bronze); font-weight:500; font-size:0.86rem; margin-bottom:10px;">${p.notes}</p>
        <p style="color: var(--ink-secondary); font-size:0.88rem; margin-bottom:18px;">${p.description}</p>

        <div class="option-group">
          <span class="option-label">Grind Profile</span>
          <div class="chip-group">
            ${GRIND_OPTIONS.map(g => `<button class="chip ${modalState.grind === g ? 'active' : ''}" onclick="setModalGrind('${g}')">${g}</button>`).join('')}
          </div>
        </div>

        <div class="option-group">
          <span class="option-label">Bag Size</span>
          <div class="chip-group">
            ${SIZE_OPTIONS.map((s, idx) => `<button class="chip ${modalState.sizeIdx === idx ? 'active' : ''}" onclick="setModalSize(${idx})">${s.label}</button>`).join('')}
          </div>
        </div>

        <div class="option-group">
          <span class="option-label">Frequency</span>
          <div class="chip-group">
            <button class="chip ${!modalState.subscribe ? 'active' : ''}" onclick="setModalSub(false)">One-Time</button>
            <button class="chip ${modalState.subscribe ? 'active' : ''}" onclick="setModalSub(true)">Subscribe &amp; Save 15%</button>
          </div>
        </div>

        <button class="btn btn-primary" style="width:100%; margin-top:12px;" onclick="addFromModal()">
          Add to Bag — ${formatMoney(finalPrice)}
        </button>
      </div>
    </div>
  `;
}

window.setModalGrind = g => { modalState.grind = g; renderProductModal(); };
window.setModalSize = i => { modalState.sizeIdx = i; renderProductModal(); };
window.setModalSub = s => { modalState.subscribe = s; renderProductModal(); };

function addFromModal() {
  const p = PRODUCTS.find(x => x.id === modalState.productId);
  const sizeObj = SIZE_OPTIONS[modalState.sizeIdx];
  const rawPrice = p.basePrice * sizeObj.multiplier;
  const price = modalState.subscribe ? +(rawPrice * 0.85).toFixed(2) : +rawPrice.toFixed(2);
  addToCart({
    id: p.id,
    name: p.name,
    grind: modalState.grind,
    size: sizeObj.label,
    subscribe: modalState.subscribe,
    price
  });
  closeModals();
}

function quickAdd(id) {
  const p = PRODUCTS.find(x => x.id === id);
  addToCart({
    id: p.id,
    name: p.name,
    grind: 'Whole Bean',
    size: '250g',
    subscribe: false,
    price: p.basePrice
  });
}

// Cart Logic
function addToCart(item) {
  const existing = state.cart.find(c =>
    c.id === item.id && c.grind === item.grind && c.size === item.size && c.subscribe === item.subscribe
  );
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...item, qty: 1 });
  }
  saveAndRenderCart();
  showToast(`Added ${item.name} (${item.grind})`);
}

function updateQty(index, delta) {
  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) state.cart.splice(index, 1);
  saveAndRenderCart();
}

function saveAndRenderCart() {
  localStorage.setItem('aurelia_cart', JSON.stringify(state.cart));
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = totalCount;

  const container = document.getElementById('cartItems');
  if (!state.cart.length) {
    container.innerHTML = `<div style="text-align:center; padding: 56px 16px; color: var(--ink-secondary); font-size:0.9rem;">Your bag is currently empty.</div>`;
  } else {
    container.innerHTML = state.cart.map((item, idx) => `
      <div class="cart-item">
        <div>
          <strong style="font-family:var(--font-serif); font-size:1.1rem; font-weight:500;">${item.name}</strong>
          <div class="cart-item-meta">
            ${item.size} · ${item.grind} ${item.subscribe ? '· <span style="color:var(--olive); font-weight:600;">Monthly (-15%)</span>' : ''}
          </div>
          <div class="qty-controls">
            <button onclick="updateQty(${idx}, -1)" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button onclick="updateQty(${idx}, 1)" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div style="text-align:right; font-weight:600; font-size:0.92rem;">
          ${formatMoney(item.price * item.qty)}
        </div>
      </div>
    `).join('');
  }

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = state.promoApplied ? subtotal * 0.15 : 0;
  const afterDiscount = subtotal - discount;
  const shipping = subtotal === 0 ? 0 : (afterDiscount >= 50 ? 0 : 6);
  const total = afterDiscount + shipping;

  document.getElementById('cartSubtotal').textContent = formatMoney(subtotal);
  document.getElementById('discountRow').style.display = state.promoApplied && subtotal > 0 ? 'flex' : 'none';
  document.getElementById('cartDiscount').textContent = '-' + formatMoney(discount);
  document.getElementById('cartShipping').textContent = shipping === 0 ? 'Complimentary' : formatMoney(shipping);
  document.getElementById('cartTotal').textContent = formatMoney(total);

  const remaining = Math.max(0, 50 - afterDiscount);
  const pct = Math.min(100, (afterDiscount / 50) * 100);
  document.getElementById('shippingFill').style.width = pct + '%';
  document.getElementById('shippingMsg').textContent = remaining === 0 && subtotal > 0
    ? 'Complimentary express shipping unlocked'
    : `Add ${formatMoney(remaining)} more for complimentary shipping`;
}

document.getElementById('applyPromoBtn').addEventListener('click', () => {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  if (code === 'FIRSTCUP15') {
    state.promoApplied = true;
    saveAndRenderCart();
    showToast('FIRSTCUP15 applied — 15% off');
  } else {
    showToast('Invalid code. Try FIRSTCUP15');
  }
});

function openCart() {
  document.getElementById('backdrop').classList.add('open');
  document.getElementById('cartDrawer').classList.add('open');
}

function closeModals() {
  document.getElementById('backdrop').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('productModal').classList.remove('open');
  document.getElementById('checkoutModal').classList.remove('open');
}

document.getElementById('openCartBtn').addEventListener('click', openCart);
document.getElementById('closeCartBtn').addEventListener('click', closeModals);
document.getElementById('backdrop').addEventListener('click', closeModals);

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (!state.cart.length) {
    showToast('Your bag is empty');
    return;
  }
  closeModals();
  const total = document.getElementById('cartTotal').textContent;
  document.getElementById('checkoutModalContent').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
      <h2 style="font-family:var(--font-serif); font-weight:500;">Express Checkout</h2>
      <button class="close-btn" onclick="closeModals()">&times;</button>
    </div>
    <p style="color:var(--ink-secondary); font-size:0.88rem; margin-bottom:20px;">Order Total: <strong>${total}</strong> · Dispatched within 24 hours of roasting.</p>
    <form id="orderForm" style="display:grid; gap:12px;">
      <input required placeholder="Full Name" style="padding:11px 14px; border:1px solid var(--hairline); background:var(--bg-bone); border-radius:4px;" />
      <input required type="email" placeholder="Email for Roast Tracking" style="padding:11px 14px; border:1px solid var(--hairline); background:var(--bg-bone); border-radius:4px;" />
      <input required placeholder="Shipping Address" style="padding:11px 14px; border:1px solid var(--hairline); background:var(--bg-bone); border-radius:4px;" />
      <button type="submit" class="btn btn-primary" style="margin-top:8px;">Complete Order (${total})</button>
    </form>
  `;
  document.getElementById('backdrop').classList.add('open');
  document.getElementById('checkoutModal').classList.add('open');

  document.getElementById('orderForm').addEventListener('submit', e => {
    e.preventDefault();
    const orderId = 'AUR-' + Math.floor(100000 + Math.random() * 900000);
    state.cart = [];
    state.promoApplied = false;
    saveAndRenderCart();
    document.getElementById('checkoutModalContent').innerHTML = `
      <div style="text-align:center; padding: 24px 8px;">
        <div class="eyebrow">Order Confirmed</div>
        <h2 style="font-family:var(--font-serif); font-size:1.9rem; font-weight:500; margin-bottom:10px;">Thank You</h2>
        <p style="color:var(--ink-secondary); font-size:0.9rem; margin-bottom:22px;">Reference <strong>#${orderId}</strong> is queued for our next roast batch.</p>
        <button class="btn btn-primary" onclick="closeModals()">Return to Collection</button>
      </div>
    `;
  });
});

function updateQuizResult() {
  const { brew, flavor } = state.quiz;
  let recId = 'ethiopia-yirgacheffe';
  let grind = 'Pour Over / V60 (Med-Fine)';

  if (brew === 'Espresso') grind = 'Espresso (Fine)';
  else if (brew === 'French Press') grind = 'French Press (Coarse)';
  else if (brew === 'Cold Brew') grind = 'Cold Brew (Extra Coarse)';

  if (brew === 'Cold Brew') recId = 'kyoto-cold-brew';
  else if (flavor === 'chocolate') recId = brew === 'Espresso' ? 'velvet-espresso' : 'guatemala-antigua';
  else if (flavor === 'bold') recId = 'sumatra-mandheling';
  else recId = brew === 'Espresso' ? 'colombia-pink-bourbon' : 'ethiopia-yirgacheffe';

  const p = PRODUCTS.find(x => x.id === recId);
  document.getElementById('quizResultBox').innerHTML = `
    <div class="eyebrow" style="margin-bottom:8px;">Recommended Pairing · ${grind}</div>
    <h3 style="font-family:var(--font-serif); font-size:1.8rem; font-weight:500; margin-bottom:6px;">${p.name}</h3>
    <p style="color:#d6b692; font-size:0.86rem; margin-bottom:14px;">${p.notes}</p>
    <p style="color:var(--ink-light-muted); font-size:0.88rem; margin-bottom:24px;">${p.description}</p>
    <div style="display:flex; gap:10px; flex-wrap:wrap;">
      <button class="btn btn-bronze btn-sm" onclick="addToCart({ id:'${p.id}', name:'${p.name}', grind:'${grind}', size:'250g', subscribe:false, price:${p.basePrice} })">
        Add to Bag — ${formatMoney(p.basePrice)}
      </button>
      <button class="btn btn-outline-light btn-sm" onclick="openProductModal('${p.id}')">Customize Size</button>
    </div>
  `;
}

document.querySelectorAll('.quiz-options').forEach(group => {
  group.addEventListener('click', e => {
    const btn = e.target.closest('.quiz-opt');
    if (!btn) return;
    group.querySelectorAll('.quiz-opt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.quiz[group.dataset.quizGroup] = btn.dataset.val;
    updateQuizResult();
  });
});

document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  e.target.reset();
  showToast('Subscribed. Check your inbox for FIRSTCUP15.');
});

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

renderCatalog();
saveAndRenderCart();
updateQuizResult();
