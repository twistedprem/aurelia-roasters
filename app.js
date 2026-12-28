/* ==========================================================================
   AURELIA BREW — Instant Coffee Sachets & Compostable Pods Storefront
   ========================================================================== */

const PRODUCTS = [
  {
    id: 'velvet-caramel-sachets',
    name: 'Velvet Caramel Instant Sticks',
    formatLabel: '14 Sachets',
    visualType: 'sachet',
    category: 'sachets',
    roast: 'Medium',
    notes: 'Salted Caramel · Roasted Hazelnut · Creamy Crema',
    description: 'Freeze-dried 100% Arabica micro-grounds infused with natural salted caramel. Stir into hot water or ice-cold oat milk in 10 seconds.',
    basePrice: 18,
    accentColor: '#CBA258'
  },
  {
    id: 'house-green-pods',
    name: 'House Green Espresso Pods',
    formatLabel: '20 Compostable Pods',
    visualType: 'pod',
    category: 'pods',
    roast: 'Dark',
    notes: 'Dark Cocoa · Molasses · Thick Tiger Crema',
    description: 'Our signature house roast packed into 100% home-compostable plant-based capsules. Compatible with Nespresso® Original brewers.',
    basePrice: 16,
    accentColor: '#006241'
  },
  {
    id: 'matcha-espresso-sachets',
    name: 'Uji Matcha & Espresso Sticks',
    formatLabel: '12 Dual Sachets',
    visualType: 'sachet',
    category: 'sachets',
    roast: 'Medium',
    notes: 'Ceremonial Matcha · Sweet Cream · Espresso Kick',
    description: 'A café-favorite dirty matcha in one tear-and-pour stick. First-harvest Japanese matcha meets smooth Colombian instant espresso.',
    basePrice: 21,
    accentColor: '#2E7D5B'
  },
  {
    id: 'vanilla-oat-sachets',
    name: 'Madagascar Vanilla Latte Sticks',
    formatLabel: '10 Creamy Sachets',
    visualType: 'sachet',
    category: 'sachets',
    roast: 'Blonde',
    notes: 'Madagascar Vanilla · Oat Milk · Silky Foam',
    description: 'Already blended with organic oat milk powder and Blonde Roast micro-grounds. Just add hot or iced water for an instant café latte.',
    basePrice: 19,
    accentColor: '#C49A6C'
  },
  {
    id: 'iced-cold-brew-pods',
    name: 'Iced Cold Brew Liquid Pods',
    formatLabel: '12 Peel & Pour Pods',
    visualType: 'pod',
    category: 'cold-pods',
    roast: 'Medium',
    notes: 'Milk Chocolate · Brown Sugar · Zero Bitterness',
    description: 'Slow-steeped 16-hour cold brew concentrate sealed in single-serve liquid pods. Peel, pour over ice and water or milk—done.',
    basePrice: 20,
    accentColor: '#1E3932'
  },
  {
    id: 'blonde-morning-pods',
    name: 'Blonde Morning Roast Pods',
    formatLabel: '20 Compostable Pods',
    visualType: 'pod',
    category: 'pods',
    roast: 'Blonde',
    notes: 'Toasted Almond · Honeycrisp · Soft Citrus',
    description: 'Lightly roasted East African and Latin American beans for a bright, mellow espresso shot or lungo with zero harshness.',
    basePrice: 16,
    accentColor: '#B88B4A'
  },
  {
    id: 'hazelnut-mocha-sachets',
    name: 'Hazelnut Mocha Instant Sticks',
    formatLabel: '14 Sachets',
    visualType: 'sachet',
    category: 'sachets',
    roast: 'Dark',
    notes: 'Dutch Cocoa · Roasted Hazelnut · Velvety Finish',
    description: 'Rich Dutch-processed cocoa paired with dark-roast Arabica micro-crystals. Tastes like a freshly steamed café mocha.',
    basePrice: 18,
    accentColor: '#5C3D2E'
  },
  {
    id: 'decaf-calm-sachets',
    name: 'Midnight Calm Decaf Sticks',
    formatLabel: '14 Swiss Water Sticks',
    visualType: 'sachet',
    category: 'cold-pods',
    roast: 'Medium',
    notes: 'Caramelized Fig · Milk Chocolate · Smooth',
    description: '99.9% caffeine-free Swiss Water Process instant coffee. Enjoy a rich evening cup or iced decaf latte without the buzz.',
    basePrice: 17,
    accentColor: '#4E6B62'
  },
  {
    id: 'anywhere-discovery-box',
    name: 'The Anywhere Discovery Box',
    formatLabel: '30 Assorted Sachets & Pods',
    visualType: 'sachet',
    category: 'bundles',
    roast: 'Medium',
    notes: 'Caramel · Matcha · Cold Brew · House Espresso',
    description: 'Our complete tasting pantry: 18 instant sachets, 6 cold brew liquid pods, and 6 compostable espresso capsules—ideal for travel or gifting.',
    basePrice: 34,
    accentColor: '#006241'
  }
];

const PACK_SIZES = [
  { label: '1 Box', multiplier: 1, tag: '' },
  { label: '2-Pack (-10%)', multiplier: 1.8, tag: 'Save 10%' },
  { label: '4-Pack (-18%)', multiplier: 3.28, tag: 'Best Value' }
];

const STRENGTH_OPTIONS = ['Standard Café Strength', 'Double Shot / Bold'];

let state = {
  category: 'all',
  roast: 'all',
  search: '',
  sort: 'featured',
  promoApplied: false,
  cart: JSON.parse(localStorage.getItem('aurelia_brew_cart') || '[]'),
  quiz: { format: 'sachet', flavor: 'sweet' }
};

// Creative SVG Artwork: Sachet Box + Stick Pack OR Compostable Espresso Pod
function renderProductSVG(product, size = 175) {
  const shortTitle = product.name.split(' ').slice(0, 2).join(' ');
  if (product.visualType === 'pod') {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="154" rx="52" ry="7" fill="#1E3932" opacity="0.14"/>
        <!-- Pod Body -->
        <path d="M46 58C46 46 55 38 68 38H112C125 38 134 46 134 58L142 132C143 142 134 148 122 148H58C46 148 37 142 38 132L46 58Z" fill="#1E3932"/>
        <!-- Metallic Foil Rim & Lid -->
        <ellipse cx="90" cy="134" rx="52" ry="12" fill="${product.accentColor}"/>
        <ellipse cx="90" cy="132" rx="46" ry="9" fill="#F9F6F0" opacity="0.92"/>
        <!-- Label Band -->
        <path d="M44 74H136L138 104H42L44 74Z" fill="#F9F6F0"/>
        <circle cx="90" cy="56" r="10" fill="${product.accentColor}"/>
        <text x="90" y="59.5" text-anchor="middle" fill="#FFFFFF" font-family="Fraunces, serif" font-size="10" font-weight="700">A</text>
        <text x="90" y="88" text-anchor="middle" fill="#1E3932" font-family="Fraunces, serif" font-size="11.5" font-weight="700">${escapeHtml(shortTitle)}</text>
        <text x="90" y="99" text-anchor="middle" fill="#006241" font-family="Plus Jakarta Sans, sans-serif" font-size="6.5" font-weight="700" letter-spacing="0.8">${escapeHtml(product.formatLabel.toUpperCase())}</text>
      </svg>
    `;
  }

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="158" rx="56" ry="6.5" fill="#1E3932" opacity="0.14"/>
      <!-- Sachet Box -->
      <rect x="34" y="34" width="92" height="118" rx="8" fill="#1E3932"/>
      <rect x="42" y="46" width="76" height="94" rx="4" fill="#F9F6F0"/>
      <rect x="42" y="46" width="76" height="14" rx="3" fill="${product.accentColor}"/>
      <text x="80" y="55.5" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="6.5" font-weight="700" letter-spacing="1.2">AURELIA BREW</text>
      <text x="80" y="84" text-anchor="middle" fill="#1E3932" font-family="Fraunces, serif" font-size="12" font-weight="700">${escapeHtml(shortTitle)}</text>
      <text x="80" y="98" text-anchor="middle" fill="#006241" font-family="Plus Jakarta Sans, sans-serif" font-size="6.5" font-weight="700">${escapeHtml(product.formatLabel)}</text>
      <circle cx="80" cy="120" r="10" fill="#D4E9E2"/>
      <text x="80" y="123" text-anchor="middle" fill="#1E3932" font-family="Plus Jakarta Sans, sans-serif" font-size="6.5" font-weight="800">10s</text>
      <!-- Single-Serve Stick Pack leaning beside box -->
      <rect x="116" y="48" width="30" height="106" rx="6" transform="rotate(7 116 48)" fill="${product.accentColor}" stroke="#FFFFFF" stroke-width="2"/>
      <line x1="120" y1="60" x2="141" y2="62" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="2 2" opacity="0.8"/>
      <text x="128" y="104" text-anchor="middle" transform="rotate(97 128 104)" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="6.5" font-weight="700" letter-spacing="1">INSTANT STICK</text>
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
document.getElementById('heroBagVisual').innerHTML = renderProductSVG(PRODUCTS[0], 195);

// Render Catalog
function renderCatalog() {
  const grid = document.getElementById('productGrid');
  let list = PRODUCTS.filter(p => {
    const matchCat = state.category === 'all' || p.category === state.category;
    const matchRoast = state.roast === 'all' || p.roast === state.roast;
    const q = state.search.trim().toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.notes.toLowerCase().includes(q) || p.formatLabel.toLowerCase().includes(q);
    return matchCat && matchRoast && matchSearch;
  });

  if (state.sort === 'price-asc') list.sort((a, b) => a.basePrice - b.basePrice);
  if (state.sort === 'price-desc') list.sort((a, b) => b.basePrice - a.basePrice);

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 48px; color: var(--ink-muted);">No sachets or pods match that search.</div>`;
    return;
  }

  grid.innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-media" onclick="openProductModal('${p.id}')">
        <span class="product-format-tag">${p.formatLabel} · ${p.roast}</span>
        ${renderProductSVG(p, 165)}
      </div>
      <div class="product-body">
        <div class="product-origin">${p.visualType === 'pod' ? 'Pod Format' : 'Instant Stick Format'}</div>
        <h3 class="product-title" onclick="openProductModal('${p.id}')">${p.name}</h3>
        <p class="product-notes">${p.notes}</p>
        <div class="product-footer">
          <div class="product-price">${formatMoney(p.basePrice)} <small>/ box</small></div>
          <div class="card-actions">
            <button class="btn btn-ghost btn-sm" onclick="openProductModal('${p.id}')">Options</button>
            <button class="btn btn-primary btn-sm" onclick="quickAdd('${p.id}')">+ Bag</button>
          </div>
        </div>
      </div>
    </article>
  `).join('');
}

window.filterByFormat = cat => {
  state.category = cat;
  document.querySelectorAll('.filter-pill').forEach(b => {
    b.classList.toggle('active', b.dataset.category === cat);
  });
  renderCatalog();
  document.getElementById('categoryFilters').scrollIntoView({ behavior: 'smooth', block: 'center' });
};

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
let modalState = { productId: null, packIdx: 0, strength: STRENGTH_OPTIONS[0], subscribe: false };

function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  modalState = { productId: id, packIdx: 0, strength: STRENGTH_OPTIONS[0], subscribe: false };
  renderProductModal();
  document.getElementById('backdrop').classList.add('open');
  document.getElementById('productModal').classList.add('open');
}

function renderProductModal() {
  const p = PRODUCTS.find(x => x.id === modalState.productId);
  const packObj = PACK_SIZES[modalState.packIdx];
  const rawPrice = p.basePrice * packObj.multiplier;
  const finalPrice = modalState.subscribe ? rawPrice * 0.85 : rawPrice;

  document.getElementById('productModalContent').innerHTML = `
    <div class="modal-grid">
      <div class="modal-visual">
        ${renderProductSVG(p, 195)}
      </div>
      <div class="modal-body">
        <div style="display:flex; justify-content:space-between; align-items:start;">
          <div>
            <div class="product-origin">${p.formatLabel} · ${p.roast} Roast</div>
            <h2 style="font-family: var(--font-serif); font-size:1.75rem; color:var(--green-house); margin-bottom:6px;">${p.name}</h2>
          </div>
          <button class="close-btn" onclick="closeModals()" aria-label="Close modal">&times;</button>
        </div>
        <p style="color: var(--green-siren); font-weight:600; font-size:0.88rem; margin-bottom:10px;">${p.notes}</p>
        <p style="color: var(--ink-muted); font-size:0.88rem; margin-bottom:16px;">${p.description}</p>

        <div class="option-group">
          <span class="option-label">Pack Quantity</span>
          <div class="chip-group">
            ${PACK_SIZES.map((s, idx) => `<button class="chip ${modalState.packIdx === idx ? 'active' : ''}" onclick="setModalPack(${idx})">${s.label}</button>`).join('')}
          </div>
        </div>

        <div class="option-group">
          <span class="option-label">Intensity</span>
          <div class="chip-group">
            ${STRENGTH_OPTIONS.map(st => `<button class="chip ${modalState.strength === st ? 'active' : ''}" onclick="setModalStrength('${st}')">${st}</button>`).join('')}
          </div>
        </div>

        <div class="option-group">
          <span class="option-label">Delivery</span>
          <div class="chip-group">
            <button class="chip ${!modalState.subscribe ? 'active' : ''}" onclick="setModalSub(false)">One-Time</button>
            <button class="chip ${modalState.subscribe ? 'active' : ''}" onclick="setModalSub(true)">Auto-Ship &amp; Save 15%</button>
          </div>
        </div>

        <button class="btn btn-primary" style="width:100%; margin-top:12px;" onclick="addFromModal()">
          Add to Bag — ${formatMoney(finalPrice)}
        </button>
      </div>
    </div>
  `;
}

window.setModalPack = i => { modalState.packIdx = i; renderProductModal(); };
window.setModalStrength = s => { modalState.strength = s; renderProductModal(); };
window.setModalSub = b => { modalState.subscribe = b; renderProductModal(); };

function addFromModal() {
  const p = PRODUCTS.find(x => x.id === modalState.productId);
  const packObj = PACK_SIZES[modalState.packIdx];
  const rawPrice = p.basePrice * packObj.multiplier;
  const price = modalState.subscribe ? +(rawPrice * 0.85).toFixed(2) : +rawPrice.toFixed(2);
  addToCart({
    id: p.id,
    name: p.name,
    pack: packObj.label,
    strength: modalState.strength,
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
    pack: '1 Box',
    strength: STRENGTH_OPTIONS[0],
    subscribe: false,
    price: p.basePrice
  });
}

// Cart Logic
function addToCart(item) {
  const existing = state.cart.find(c =>
    c.id === item.id && c.pack === item.pack && c.strength === item.strength && c.subscribe === item.subscribe
  );
  if (existing) existing.qty += 1;
  else state.cart.push({ ...item, qty: 1 });
  saveAndRenderCart();
  showToast(`Added ${item.name} (${item.pack}) to bag`);
}

function updateQty(index, delta) {
  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) state.cart.splice(index, 1);
  saveAndRenderCart();
}

function saveAndRenderCart() {
  localStorage.setItem('aurelia_brew_cart', JSON.stringify(state.cart));
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = totalCount;

  const container = document.getElementById('cartItems');
  if (!state.cart.length) {
    container.innerHTML = `<div style="text-align:center; padding: 48px 16px; color: var(--ink-muted);">Your bag is empty.<br/>Pick a sachet box or pod pack to begin.</div>`;
  } else {
    container.innerHTML = state.cart.map((item, idx) => `
      <div class="cart-item">
        <div>
          <strong style="color:var(--green-house); font-size:0.96rem;">${item.name}</strong>
          <div class="cart-item-meta">
            ${item.pack} · ${item.strength} ${item.subscribe ? '· <span style="color:var(--green-siren); font-weight:700;">Auto-Ship (-15%)</span>' : ''}
          </div>
          <div class="qty-controls">
            <button onclick="updateQty(${idx}, -1)" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button onclick="updateQty(${idx}, 1)" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div style="text-align:right; font-weight:700; color:var(--green-house);">
          ${formatMoney(item.price * item.qty)}
        </div>
      </div>
    `).join('');
  }

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = state.promoApplied ? subtotal * 0.15 : 0;
  const afterDiscount = subtotal - discount;
  const shipping = subtotal === 0 ? 0 : (afterDiscount >= 50 ? 0 : 5);
  const total = afterDiscount + shipping;

  document.getElementById('cartSubtotal').textContent = formatMoney(subtotal);
  document.getElementById('discountRow').style.display = state.promoApplied && subtotal > 0 ? 'flex' : 'none';
  document.getElementById('cartDiscount').textContent = '-' + formatMoney(discount);
  document.getElementById('cartShipping').textContent = shipping === 0 ? 'FREE' : formatMoney(shipping);
  document.getElementById('cartTotal').textContent = formatMoney(total);

  const remaining = Math.max(0, 50 - afterDiscount);
  const pct = Math.min(100, (afterDiscount / 50) * 100);
  document.getElementById('shippingFill').style.width = pct + '%';
  document.getElementById('shippingMsg').textContent = remaining === 0 && subtotal > 0
    ? 'You unlocked FREE express shipping!'
    : `Add ${formatMoney(remaining)} more for free express shipping`;
}

document.getElementById('applyPromoBtn').addEventListener('click', () => {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  if (code === 'FIRSTCUP15') {
    state.promoApplied = true;
    saveAndRenderCart();
    showToast('FIRSTCUP15 applied — 15% off!');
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
      <h2 style="font-family:var(--font-serif); color:var(--green-house);">Express Checkout</h2>
      <button class="close-btn" onclick="closeModals()">&times;</button>
    </div>
    <p style="color:var(--ink-muted); font-size:0.88rem; margin-bottom:18px;">Order Total: <strong>${total}</strong> · Ships fresh within 24 hours.</p>
    <form id="orderForm" style="display:grid; gap:12px;">
      <input required placeholder="Full Name" style="padding:11px 14px; border:1px solid var(--hairline); border-radius:8px;" />
      <input required type="email" placeholder="Email for Tracking" style="padding:11px 14px; border:1px solid var(--hairline); border-radius:8px;" />
      <input required placeholder="Shipping Address" style="padding:11px 14px; border:1px solid var(--hairline); border-radius:8px;" />
      <button type="submit" class="btn btn-primary" style="margin-top:6px;">Place Order (${total})</button>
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
      <div style="text-align:center; padding: 20px 8px;">
        <div style="font-size:2.4rem; margin-bottom:10px;">🌿</div>
        <h2 style="font-family:var(--font-serif); color:var(--green-house); margin-bottom:8px;">Order Confirmed!</h2>
        <p style="color:var(--ink-muted); margin-bottom:18px;">Order <strong>#${orderId}</strong> is being packed for dispatch.</p>
        <button class="btn btn-primary" onclick="closeModals()">Continue Shopping</button>
      </div>
    `;
  });
});

function updateQuizResult() {
  const { format, flavor } = state.quiz;
  let recId = 'velvet-caramel-sachets';

  if (format === 'pod') {
    recId = flavor === 'bright' ? 'blonde-morning-pods' : 'house-green-pods';
  } else if (format === 'iced') {
    recId = flavor === 'bright' ? 'matcha-espresso-sachets' : 'iced-cold-brew-pods';
  } else {
    if (flavor === 'classic') recId = 'hazelnut-mocha-sachets';
    else if (flavor === 'bright') recId = 'matcha-espresso-sachets';
    else recId = 'velvet-caramel-sachets';
  }

  const p = PRODUCTS.find(x => x.id === recId);
  document.getElementById('quizResultBox').innerHTML = `
    <div class="eyebrow" style="margin-bottom:8px;">Your Perfect Match · ${p.formatLabel}</div>
    <h3 style="font-family:var(--font-serif); font-size:1.75rem; margin-bottom:6px;">${p.name}</h3>
    <p style="color:var(--green-mint); font-size:0.88rem; margin-bottom:14px;">${p.notes}</p>
    <p style="color:var(--ink-light-muted); font-size:0.88rem; margin-bottom:22px;">${p.description}</p>
    <div style="display:flex; gap:10px; flex-wrap:wrap;">
      <button class="btn btn-primary btn-sm" onclick="quickAdd('${p.id}')">
        Add 1 Box (${formatMoney(p.basePrice)})
      </button>
      <button class="btn btn-outline-light btn-sm" onclick="openProductModal('${p.id}')">Choose Multi-Pack</button>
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
  showToast('Welcome to Green Cup Club! Use code FIRSTCUP15.');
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
