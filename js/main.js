/* ==========================================================================
   A&F Mart — Core Interactive Engine (Navigation, Search, Shop, Product, UI)
   ========================================================================== */

(function (window, document) {
  'use strict';

  const ACCOUNT_STORAGE_KEY = 'afmart_account_v1';
  const NEWSLETTER_STORAGE_KEY = 'afmart_newsletter_v1';

  /* ---------- Toast Notifications ---------- */
  function ensureToastContainer() {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    return container;
  }

  window.showToast = function showToast(message, isError = false) {
    const container = ensureToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast${isError ? ' toast-error' : ''}`;
    toast.innerHTML = `
      <span>${message}</span>
      <button type="button" aria-label="Dismiss notification" style="color:var(--color-gold-light); font-size:1.1rem; line-height:1;">&times;</button>
    `;
    toast.querySelector('button').addEventListener('click', () => toast.remove());
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(16px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  };

  /* ---------- Shared Modals & Overlays ---------- */
  function injectGlobalOverlays() {
    if (!document.getElementById('search-overlay')) {
      const searchOverlay = document.createElement('div');
      searchOverlay.id = 'search-overlay';
      searchOverlay.className = 'search-overlay';
      searchOverlay.setAttribute('aria-hidden', 'true');
      searchOverlay.innerHTML = `
        <div class="search-panel">
          <div class="container">
            <form id="global-search-form" class="search-bar-wrap">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input type="search" id="global-search-input" class="search-input" placeholder="Search hoodies, shirts, caps..." autocomplete="off">
              <button type="submit" class="btn btn-primary btn-sm">Search</button>
              <button type="button" id="close-search-btn" class="icon-btn" aria-label="Close search">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </form>
            <div id="global-search-results" class="search-results-grid"></div>
          </div>
        </div>
      `;
      document.body.appendChild(searchOverlay);
    }

    if (!document.getElementById('account-modal')) {
      const accountModal = document.createElement('div');
      accountModal.id = 'account-modal';
      accountModal.className = 'modal-backdrop';
      accountModal.setAttribute('aria-hidden', 'true');
      accountModal.innerHTML = `
        <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="account-modal-title">
          <button type="button" class="modal-close" data-close-modal="account-modal" aria-label="Close account modal">&times;</button>
          <div id="account-modal-body"></div>
        </div>
      `;
      document.body.appendChild(accountModal);
    }

    if (!document.getElementById('quick-view-modal')) {
      const qvModal = document.createElement('div');
      qvModal.id = 'quick-view-modal';
      qvModal.className = 'modal-backdrop';
      qvModal.setAttribute('aria-hidden', 'true');
      qvModal.innerHTML = `
        <div class="modal-dialog" style="width:min(100%, 760px);" role="dialog" aria-modal="true" aria-label="Product Quick View">
          <button type="button" class="modal-close" data-close-modal="quick-view-modal" aria-label="Close quick view">&times;</button>
          <div id="quick-view-body"></div>
        </div>
      `;
      document.body.appendChild(qvModal);
    }

    if (!document.getElementById('scroll-top-btn')) {
      const topBtn = document.createElement('button');
      topBtn.id = 'scroll-top-btn';
      topBtn.className = 'scroll-top-btn';
      topBtn.setAttribute('aria-label', 'Scroll back to top');
      topBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="18 15 12 9 6 15"/>
        </svg>
      `;
      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      document.body.appendChild(topBtn);
    }
  }

  /* ---------- Header, Mobile Drawer & Search ---------- */
  function initHeaderAndNavigation() {
    const header = document.querySelector('.site-header');
    const scrollBtn = document.getElementById('scroll-top-btn');

    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        if (header) header.classList.toggle('scrolled', y > 24);
        if (scrollBtn) scrollBtn.classList.toggle('visible', y > 420);
      },
      { passive: true }
    );

    // Mobile drawer
    const drawer = document.getElementById('mobile-drawer');
    const openMenuBtn = document.getElementById('mobile-menu-open');
    const closeMenuBtn = document.getElementById('mobile-menu-close');
    const drawerBackdrop = document.getElementById('mobile-drawer-backdrop');

    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (openMenuBtn) openMenuBtn.addEventListener('click', () => setDrawer(true));
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', () => setDrawer(false));
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => setDrawer(false));

    // Search overlay
    const searchOverlay = document.getElementById('search-overlay');
    const searchInput = document.getElementById('global-search-input');
    const searchResults = document.getElementById('global-search-results');
    const searchForm = document.getElementById('global-search-form');
    const closeSearchBtn = document.getElementById('close-search-btn');

    function renderLiveSearch(query) {
      if (!searchResults || !Array.isArray(window.AF_PRODUCTS)) return;
      const q = String(query || '').trim().toLowerCase();
      const matches = q
        ? window.AF_PRODUCTS.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q) ||
              p.description.toLowerCase().includes(q)
          ).slice(0, 6)
        : window.AF_PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

      if (matches.length === 0) {
        searchResults.innerHTML = `<p style="color:var(--color-muted); grid-column:1/-1;">No pieces found matching "${query}". Try "Hoodie", "Shirt", or "Cap".</p>`;
        return;
      }

      searchResults.innerHTML = matches
        .map(
          (p) => `
        <a href="product.html?id=${encodeURIComponent(p.id)}" class="search-result-card">
          <img src="${p.images[0]}" alt="${p.name}">
          <div class="search-result-meta">
            <h4>${p.name}</h4>
            <span>${p.category}</span>
            <strong>${window.AFCart.formatPKR(p.price)}</strong>
          </div>
        </a>
      `
        )
        .join('');
    }

    function setSearchOpen(open) {
      if (!searchOverlay) return;
      searchOverlay.classList.toggle('open', open);
      searchOverlay.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (open) {
        renderLiveSearch(searchInput ? searchInput.value : '');
        setTimeout(() => searchInput && searchInput.focus(), 100);
      }
    }

    document.querySelectorAll('[data-open-search]').forEach((btn) => {
      btn.addEventListener('click', () => setSearchOpen(true));
    });
    if (closeSearchBtn) closeSearchBtn.addEventListener('click', () => setSearchOpen(false));
    if (searchOverlay) {
      searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) setSearchOpen(false);
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', (e) => renderLiveSearch(e.target.value));
    }
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = searchInput ? searchInput.value.trim() : '';
        window.location.href = `shop.html${q ? `?q=${encodeURIComponent(q)}` : ''}`;
      });
    }

    // Account modal
    document.querySelectorAll('[data-open-account]').forEach((btn) => {
      btn.addEventListener('click', openAccountModal);
    });

    // Global modal close handlers
    document.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
      } else if (e.target.classList.contains('modal-backdrop')) {
        e.target.classList.remove('open');
        e.target.setAttribute('aria-hidden', 'true');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setDrawer(false);
        setSearchOpen(false);
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => {
          m.classList.remove('open');
          m.setAttribute('aria-hidden', 'true');
        });
      }
    });
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  /* ---------- Account Modal (Demo Profile & Local Orders) ---------- */
  function readAccount() {
    try {
      const raw = localStorage.getItem(ACCOUNT_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function openAccountModal() {
    const body = document.getElementById('account-modal-body');
    if (!body) return;

    const user = readAccount();
    const orders = window.AFCheckout ? window.AFCheckout.readOrders() : [];

    if (!user) {
      body.innerHTML = `
        <span class="eyebrow">A&amp;F Priv&eacute; Member</span>
        <h2 id="account-modal-title" style="font-family:var(--font-display); font-size:2rem; margin-top:0.4rem;">
          Clientele Sign In (Demo)
        </h2>
        <p style="font-size:0.88rem; color:var(--color-muted); margin-top:0.4rem;">
          Sign in locally to preview your A&amp;F Mart profile and recent demonstration orders.
        </p>
        <form id="demo-account-form" style="display:grid; gap:1rem; margin-top:1.35rem;">
          <div class="form-group">
            <label class="form-label" for="acc-name">Full Name</label>
            <input type="text" id="acc-name" class="form-control" placeholder="e.g. Ayesha Khan" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="acc-email">Email Address</label>
            <input type="email" id="acc-email" class="form-control" placeholder="ayesha@example.com" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="acc-city">City (Pakistan)</label>
            <input type="text" id="acc-city" class="form-control" placeholder="Lahore" required>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Continue as Demo Member</button>
        </form>
      `;

      document.getElementById('demo-account-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const profile = {
          name: document.getElementById('acc-name').value.trim(),
          email: document.getElementById('acc-email').value.trim(),
          city: document.getElementById('acc-city').value.trim()
        };
        if (!profile.name || !profile.email.includes('@')) {
          window.showToast('Please enter a valid name and email.', true);
          return;
        }
        try {
          localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(profile));
        } catch {
          // Ignore storage issues
        }
        window.showToast(`Welcome to A&F Mart, ${profile.name}.`);
        openAccountModal();
      });
    } else {
      const ordersHtml =
        orders.length > 0
          ? orders
              .slice(0, 3)
              .map(
                (o) => `
              <div style="padding:0.75rem; border:1px solid var(--border-subtle); background:var(--color-white); display:flex; justify-content:space-between; align-items:center; font-size:0.84rem;">
                <div>
                  <strong>${o.orderId}</strong>
                  <span style="display:block; color:var(--color-muted);">${o.customer.city} &middot; ${o.status}</span>
                </div>
                <a href="track-order.html?order=${encodeURIComponent(o.orderId)}" class="link-arrow">Track</a>
              </div>
            `
              )
              .join('')
          : `<p style="font-size:0.85rem; color:var(--color-muted);">No demo orders placed in this browser yet.</p>`;

      body.innerHTML = `
        <span class="eyebrow">A&amp;F Priv&eacute; Profile (Demo)</span>
        <h2 id="account-modal-title" style="font-family:var(--font-display); font-size:2rem; margin-top:0.35rem;">
          ${user.name}
        </h2>
        <p style="font-size:0.88rem; color:var(--color-muted);">${user.email} &middot; ${user.city}, Pakistan</p>
        <div style="display:grid; gap:0.6rem; margin-top:1.35rem;">
          <strong style="font-size:0.76rem; letter-spacing:0.14em; text-transform:uppercase;">Recent Demo Orders</strong>
          ${ordersHtml}
        </div>
        <div style="display:flex; gap:0.75rem; margin-top:1.5rem;">
          <a href="wishlist.html" class="btn btn-outline btn-sm" style="flex:1;">View Wishlist</a>
          <button type="button" id="demo-logout-btn" class="btn btn-primary btn-sm" style="flex:1;">Sign Out</button>
        </div>
      `;

      document.getElementById('demo-logout-btn').addEventListener('click', () => {
        localStorage.removeItem(ACCOUNT_STORAGE_KEY);
        window.showToast('Signed out of demo profile.');
        openAccountModal();
      });
    }

    openModal('account-modal');
  }

  /* ---------- Product Card & Quick View ---------- */
  function createProductCardHtml(product) {
    const inWish = window.AFWishlist && window.AFWishlist.isInWishlist(product.id);
    const swatchesHtml = (product.colors || [])
      .map(
        (c) =>
          `<span class="swatch-dot" style="background-color:${c.hex};" title="${c.name}"></span>`
      )
      .join('');

    return `
      <article class="product-card">
        <div class="product-media">
          <a href="product.html?id=${encodeURIComponent(product.id)}">
            <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
          </a>
          <div class="product-badges">
            ${product.discount > 0 ? `<span class="badge badge-discount">-${product.discount}%</span>` : ''}
            ${product.isNew ? `<span class="badge badge-new">New</span>` : ''}
            ${!product.isNew && product.isBestSeller ? `<span class="badge badge-best">Best Seller</span>` : ''}
          </div>
          <button type="button" class="product-wishlist-btn${inWish ? ' active' : ''}" data-wishlist-btn="${product.id}" aria-label="Toggle wishlist for ${product.name}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
          <div class="product-quick-actions">
            <button type="button" class="btn btn-primary" data-quick-add="${product.id}">Add to Bag</button>
            <button type="button" class="btn btn-gold" data-quick-view="${product.id}">Quick View</button>
          </div>
        </div>
        <div class="product-info">
          <span class="product-category-label">${product.category}</span>
          <h3 class="product-title">
            <a href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a>
          </h3>
          <div class="product-swatches">${swatchesHtml}</div>
          <div class="product-price-row">
            <span class="price-current">${window.AFCart.formatPKR(product.price)}</span>
            ${
              product.previousPrice > product.price
                ? `<span class="price-old">${window.AFCart.formatPKR(product.previousPrice)}</span>`
                : ''
            }
          </div>
        </div>
      </article>
    `;
  }

  function bindProductGridEvents(container) {
    if (!container) return;
    container.querySelectorAll('[data-wishlist-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.AFWishlist.toggleWishlist(btn.dataset.wishlistBtn);
      });
    });
    container.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.AFCart.addToCart(btn.dataset.quickAdd);
      });
    });
    container.querySelectorAll('[data-quick-view]').forEach((btn) => {
      btn.addEventListener('click', () => openQuickView(btn.dataset.quickView));
    });
  }

  function openQuickView(productId) {
    const product = (window.AF_PRODUCTS || []).find((p) => p.id === productId);
    const body = document.getElementById('quick-view-body');
    if (!product || !body) return;

    let selectedSize = product.sizes[0];
    let selectedColor = product.colors[0].name;

    body.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:1.5rem; align-items:start;">
        <img src="${product.images[0]}" alt="${product.name}" style="width:100%; aspect-ratio:3/4; object-fit:cover; background:var(--color-ivory);">
        <div>
          <span class="product-category-label">${product.category}</span>
          <h2 style="font-family:var(--font-display); font-size:1.85rem; margin-top:0.25rem;">${product.name}</h2>
          <div style="display:flex; align-items:center; gap:0.75rem; margin-top:0.65rem;">
            <strong style="font-size:1.25rem;">${window.AFCart.formatPKR(product.price)}</strong>
            <span class="price-old">${window.AFCart.formatPKR(product.previousPrice)}</span>
            <span class="badge badge-discount">-${product.discount}%</span>
          </div>
          <p style="font-size:0.88rem; color:var(--color-muted); margin-top:0.9rem;">${product.description}</p>
          <div class="pd-option-group">
            <div class="pd-option-label"><span>Size</span></div>
            <div class="size-grid" id="qv-sizes">
              ${product.sizes
                .map(
                  (s, idx) =>
                    `<button type="button" class="size-btn${idx === 0 ? ' active' : ''}" data-qv-size="${s}">${s}</button>`
                )
                .join('')}
            </div>
          </div>
          <div class="pd-option-group">
            <div class="pd-option-label"><span>Color</span></div>
            <div class="color-grid" id="qv-colors">
              ${product.colors
                .map(
                  (c, idx) =>
                    `<button type="button" class="color-btn${idx === 0 ? ' active' : ''}" data-qv-color="${c.name}">
                      <span class="swatch-dot" style="background:${c.hex};"></span>${c.name}
                    </button>`
                )
                .join('')}
            </div>
          </div>
          <div style="display:grid; gap:0.65rem; margin-top:1.4rem;">
            <button type="button" id="qv-add-btn" class="btn btn-primary btn-block">Add to Shopping Bag</button>
            <a href="product.html?id=${encodeURIComponent(product.id)}" class="btn btn-outline btn-block">View Full Details</a>
          </div>
        </div>
      </div>
    `;

    body.querySelectorAll('[data-qv-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.qvSize;
        body.querySelectorAll('[data-qv-size]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    body.querySelectorAll('[data-qv-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedColor = btn.dataset.qvColor;
        body.querySelectorAll('[data-qv-color]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    document.getElementById('qv-add-btn').addEventListener('click', () => {
      window.AFCart.addToCart(product.id, { size: selectedSize, color: selectedColor });
      closeModal('quick-view-modal');
    });

    openModal('quick-view-modal');
  }

  /* ---------- Homepage Renderers ---------- */
  function initHomepage() {
    if (!Array.isArray(window.AF_PRODUCTS)) return;

    const sections = [
      { id: 'home-new-arrivals', items: window.AF_PRODUCTS.filter((p) => p.isNew).slice(0, 8) },
      { id: 'home-best-sellers', items: window.AF_PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8) },
      { id: 'home-trending', items: window.AF_PRODUCTS.filter((p) => p.isTrending).slice(0, 8) }
    ];

    sections.forEach(({ id, items }) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = items.map(createProductCardHtml).join('');
      bindProductGridEvents(el);
    });
  }

  /* ---------- Shop Page (Filtering, Search, Sorting) ---------- */
  function initShopPage() {
    const grid = document.getElementById('shop-product-grid');
    if (!grid || !Array.isArray(window.AF_PRODUCTS)) return;

    const params = new URLSearchParams(window.location.search);
    const state = {
      category: (params.get('category') || 'all').toLowerCase(),
      productType: (params.get('type') || '').toLowerCase(),
      collection: (params.get('collection') || '').toLowerCase(),
      query: params.get('q') || '',
      priceRange: 'all',
      sort: params.get('sort') || 'newest'
    };

    const searchInput = document.getElementById('shop-search-input');
    const sortSelect = document.getElementById('shop-sort-select');
    const priceSelect = document.getElementById('shop-price-select');
    const countLabel = document.getElementById('shop-result-count');
    const bannerTitle = document.getElementById('shop-banner-title');
    const bannerDesc = document.getElementById('shop-banner-desc');
    const crumbActive = document.getElementById('shop-crumb-active');

    const titleMap = {
      hoodies: ['Luxury Hoodies', 'Heavyweight 460 GSM French-terry pullovers and zip hoodies tailored for refined comfort.'],
      shirts: ['Tailored Shirts & Tees', 'Crisp Egyptian cotton poplin dress shirts, airy linen tunics, chambray, and Supima essentials.'],
      caps: ['Signature Caps & Beanies', 'Structured cotton twill, wool baker, monogram caps, and knit beanies.'],
      outerwear: ['Tailoring & Outerwear', 'Structured wool blazers, double-breasted suiting, overcoats, and junior mandarin jackets.'],
      dresses: ['Evening & Silk Dresses', 'Bias-cut champagne liquid silk gowns and wrapped midi ensembles.'],
      knitwear: ['Cashmere & Knitwear', 'Plush fisherman-ribbed cashmere and fine-knit sweaters.'],
      bags: ['Luxury Leather Bags', 'Structured pebbled leather totes and gold-clasp top-handle handbags.'],
      watches: ['Signature Timepieces', 'Minimalist brushed gold and obsidian leather-strap watches.'],
      eyewear: ['Luxury Eyewear', 'Hand-finished Havana tortoiseshell sunglasses with UV400 protection.'],
      men: ['Men’s Collection', 'Tailored blazers, wool overcoats, heavyweight hoodies, and crisp poplin & linen shirts.'],
      women: ['Women’s Collection', 'Liquid-silk evening gowns, cashmere knits, studio lounge hoodies, and wool baker caps.'],
      kids: ['Kids Collection', 'Tailored mandarin jackets, zip-up fleece hoodies, and structured two-tone caps.'],
      accessories: ['Luxury Accessories', 'Structured leather handbags, brushed gold watches, tortoiseshell eyewear, and signature caps.'],
      'new-arrivals': ['New Arrivals', 'Freshly landed tailoring, hoodies, shirts, silk dresses, and luxury accessories.'],
      'best-sellers': ['Best Sellers', 'Our most coveted pieces across Karachi, Lahore, and Islamabad.'],
      all: ['Shop All Collections', 'Explore all A&F Mart apparel, tailoring, headwear, and luxury accessories priced transparently in PKR.']
    };

    function updateBannerMeta() {
      const key = state.productType || state.collection || state.category || 'all';
      const [heading, subtitle] = titleMap[key] || titleMap.all;
      if (bannerTitle) bannerTitle.textContent = heading;
      if (bannerDesc) bannerDesc.textContent = subtitle;
      if (crumbActive) crumbActive.textContent = heading;
      document.title = `${heading} | A&F Mart`;
    }

    function updateActivePills() {
      document.querySelectorAll('[data-filter-category]').forEach((btn) => {
        const val = btn.dataset.filterCategory;
        const active = !state.collection && !state.productType && state.category === val;
        btn.classList.toggle('active', active);
      });
      document.querySelectorAll('[data-filter-type]').forEach((btn) => {
        btn.classList.toggle('active', state.productType === btn.dataset.filterType);
      });
      document.querySelectorAll('[data-filter-collection]').forEach((btn) => {
        btn.classList.toggle('active', state.collection === btn.dataset.filterCollection);
      });
    }

    function renderShop() {
      let list = [...window.AF_PRODUCTS];

      if (state.productType) {
        list = list.filter((p) => p.productType === state.productType);
      }

      if (state.category && state.category !== 'all') {
        list = list.filter((p) => p.categorySlug === state.category);
      }

      if (state.collection === 'new-arrivals') {
        list = list.filter((p) => p.isNew);
      } else if (state.collection === 'best-sellers') {
        list = list.filter((p) => p.isBestSeller);
      }

      if (state.query.trim()) {
        const q = state.query.trim().toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            (p.productTypeLabel || '').toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );
      }

      if (state.priceRange === 'under-10k') {
        list = list.filter((p) => p.price < 10000);
      } else if (state.priceRange === '10k-20k') {
        list = list.filter((p) => p.price >= 10000 && p.price <= 20000);
      } else if (state.priceRange === 'above-20k') {
        list = list.filter((p) => p.price > 20000);
      }

      if (state.sort === 'price-asc') {
        list.sort((a, b) => a.price - b.price);
      } else if (state.sort === 'price-desc') {
        list.sort((a, b) => b.price - a.price);
      } else if (state.sort === 'bestselling') {
        list.sort((a, b) => b.salesRank - a.salesRank);
      } else {
        list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }

      if (countLabel) {
        countLabel.textContent = `Showing ${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`;
      }

      updateBannerMeta();
      updateActivePills();

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1/-1;">
            <h3>No Pieces Match Your Selection</h3>
            <p>Adjust your search keyword, category filter, or price tier to explore the full collection.</p>
            <button type="button" id="reset-shop-filters" class="btn btn-primary">Reset All Filters</button>
          </div>
        `;
        document.getElementById('reset-shop-filters').addEventListener('click', () => {
          state.category = 'all';
          state.productType = '';
          state.collection = '';
          state.query = '';
          state.priceRange = 'all';
          state.sort = 'newest';
          if (searchInput) searchInput.value = '';
          if (priceSelect) priceSelect.value = 'all';
          if (sortSelect) sortSelect.value = 'newest';
          renderShop();
        });
        return;
      }

      grid.innerHTML = list.map(createProductCardHtml).join('');
      bindProductGridEvents(grid);
    }

    if (searchInput) {
      searchInput.value = state.query;
      searchInput.addEventListener('input', (e) => {
        state.query = e.target.value;
        renderShop();
      });
    }
    if (sortSelect) {
      sortSelect.value = state.sort;
      sortSelect.addEventListener('change', (e) => {
        state.sort = e.target.value;
        renderShop();
      });
    }
    if (priceSelect) {
      priceSelect.addEventListener('change', (e) => {
        state.priceRange = e.target.value;
        renderShop();
      });
    }

    document.querySelectorAll('[data-filter-category]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.filterCategory;
        state.collection = '';
        state.productType = '';
        renderShop();
      });
    });

    document.querySelectorAll('[data-filter-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.productType = btn.dataset.filterType;
        state.category = 'all';
        state.collection = '';
        renderShop();
      });
    });

    document.querySelectorAll('[data-filter-collection]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.collection = btn.dataset.filterCollection;
        state.category = 'all';
        state.productType = '';
        renderShop();
      });
    });

    renderShop();
  }

  /* ---------- Product Details Page ---------- */
  function initProductPage() {
    const root = document.getElementById('product-detail-root');
    if (!root || !Array.isArray(window.AF_PRODUCTS)) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const product = window.AF_PRODUCTS.find((p) => p.id === id) || window.AF_PRODUCTS[0];

    document.title = `${product.name} | A&F Mart`;
    const crumb = document.getElementById('pd-crumb-name');
    if (crumb) crumb.textContent = product.name;

    let selectedSize = product.sizes[0];
    let selectedColor = product.colors[0].name;
    let quantity = 1;

    const thumbsHtml = product.images
      .map(
        (img, idx) => `
        <button type="button" class="gallery-thumb${idx === 0 ? ' active' : ''}" data-gallery-thumb="${img}" aria-label="View image ${idx + 1} of ${product.name}">
          <img src="${img}" alt="${product.name} view ${idx + 1}">
        </button>
      `
      )
      .join('');

    const inWish = window.AFWishlist && window.AFWishlist.isInWishlist(product.id);

    root.innerHTML = `
      <div class="product-detail-layout">
        <div class="gallery-wrap">
          <div class="gallery-thumbs">${thumbsHtml}</div>
          <div class="gallery-main">
            <img id="pd-main-image" src="${product.images[0]}" alt="${product.name}">
          </div>
        </div>

        <div>
          <span class="eyebrow">${product.category}</span>
          <h1 class="pd-title">${product.name}</h1>

          <div class="pd-price-block">
            <span class="pd-price">${window.AFCart.formatPKR(product.price)}</span>
            ${
              product.previousPrice > product.price
                ? `<span class="price-old" style="font-size:1.05rem;">${window.AFCart.formatPKR(product.previousPrice)}</span>`
                : ''
            }
            ${
              product.discount > 0
                ? `<span class="badge badge-discount">Save ${product.discount}%</span>`
                : ''
            }
          </div>

          <p style="margin-top:1.15rem; color:var(--color-muted); font-size:0.98rem;">
            ${product.description}
          </p>

          <div class="pd-option-group">
            <div class="pd-option-label">
              <span>Select Size</span>
              <span id="pd-selected-size" style="color:var(--color-gold-dark);">${selectedSize}</span>
            </div>
            <div class="size-grid">
              ${product.sizes
                .map(
                  (s, idx) =>
                    `<button type="button" class="size-btn${idx === 0 ? ' active' : ''}" data-pd-size="${s}">${s}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="pd-option-group">
            <div class="pd-option-label">
              <span>Select Color</span>
              <span id="pd-selected-color" style="color:var(--color-gold-dark);">${selectedColor}</span>
            </div>
            <div class="color-grid">
              ${product.colors
                .map(
                  (c, idx) =>
                    `<button type="button" class="color-btn${idx === 0 ? ' active' : ''}" data-pd-color="${c.name}">
                      <span class="swatch-dot" style="background:${c.hex};"></span>${c.name}
                    </button>`
                )
                .join('')}
            </div>
          </div>

          <div class="pd-option-group">
            <div class="pd-option-label"><span>Quantity</span></div>
            <div class="qty-control">
              <button type="button" class="qty-btn" id="pd-qty-dec" aria-label="Decrease quantity">&minus;</button>
              <span class="qty-value" id="pd-qty-val">1</span>
              <button type="button" class="qty-btn" id="pd-qty-inc" aria-label="Increase quantity">+</button>
            </div>
          </div>

          <div class="pd-cta-row">
            <button type="button" id="pd-add-to-cart" class="btn btn-primary">Add to Cart</button>
            <button type="button" id="pd-buy-now" class="btn btn-gold">Buy Now</button>
            <button type="button" id="pd-wishlist-toggle" class="btn btn-outline${inWish ? ' active' : ''}" data-wishlist-btn="${product.id}" aria-label="Add to Wishlist">
              ${inWish ? 'Saved' : 'Wishlist'}
            </button>
          </div>

          <div class="pd-meta-list">
            <div><strong>Dispatch:</strong> Ships within 24–48 hours across Pakistan</div>
            <div><strong>Payment:</strong> Cash on Delivery (PKR) available nationwide</div>
            <div><strong>Returns:</strong> 14-day unworn exchange &amp; refund policy</div>
            <div><strong>SKU:</strong> ${product.id.toUpperCase()}</div>
          </div>
        </div>
      </div>
    `;

    // Gallery interactions
    const mainImg = document.getElementById('pd-main-image');
    root.querySelectorAll('[data-gallery-thumb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mainImg.src = btn.dataset.galleryThumb;
        root.querySelectorAll('[data-gallery-thumb]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Size & color
    root.querySelectorAll('[data-pd-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.pdSize;
        document.getElementById('pd-selected-size').textContent = selectedSize;
        root.querySelectorAll('[data-pd-size]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    root.querySelectorAll('[data-pd-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedColor = btn.dataset.pdColor;
        document.getElementById('pd-selected-color').textContent = selectedColor;
        root.querySelectorAll('[data-pd-color]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Quantity
    const qtyEl = document.getElementById('pd-qty-val');
    document.getElementById('pd-qty-dec').addEventListener('click', () => {
      quantity = Math.max(1, quantity - 1);
      qtyEl.textContent = String(quantity);
    });
    document.getElementById('pd-qty-inc').addEventListener('click', () => {
      quantity = Math.min(10, quantity + 1);
      qtyEl.textContent = String(quantity);
    });

    // Cart & Wishlist Actions
    document.getElementById('pd-add-to-cart').addEventListener('click', () => {
      window.AFCart.addToCart(product.id, { size: selectedSize, color: selectedColor, qty: quantity });
    });
    document.getElementById('pd-buy-now').addEventListener('click', () => {
      window.AFCart.addToCart(product.id, {
        size: selectedSize,
        color: selectedColor,
        qty: quantity,
        silent: true
      });
      window.location.href = 'checkout.html';
    });
    const wishBtn = document.getElementById('pd-wishlist-toggle');
    wishBtn.addEventListener('click', () => {
      const saved = window.AFWishlist.toggleWishlist(product.id);
      wishBtn.textContent = saved ? 'Saved' : 'Wishlist';
    });

    // Related Products
    const relatedEl = document.getElementById('related-products-grid');
    if (relatedEl) {
      const sameCat = window.AF_PRODUCTS.filter(
        (p) => p.id !== product.id && p.categorySlug === product.categorySlug
      );
      const others = window.AF_PRODUCTS.filter(
        (p) => p.id !== product.id && p.categorySlug !== product.categorySlug
      );
      const related = [...sameCat, ...others].slice(0, 4);
      relatedEl.innerHTML = related.map(createProductCardHtml).join('');
      bindProductGridEvents(relatedEl);
    }
  }

  /* ---------- Newsletter, Contact, Track Order & FAQ ---------- */
  function initNewsletterForms() {
    document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const email = input ? input.value.trim() : '';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          window.showToast('Please enter a valid email address.', true);
          return;
        }
        try {
          const list = JSON.parse(localStorage.getItem(NEWSLETTER_STORAGE_KEY) || '[]');
          if (!list.includes(email)) list.push(email);
          localStorage.setItem(NEWSLETTER_STORAGE_KEY, JSON.stringify(list));
        } catch {
          // Ignore storage issues
        }
        if (input) input.value = '';
        window.showToast('Subscribed to A&F Mart Privé updates (Demo).');
      });
    });
  }

  function initContactPage() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ct-name').value.trim();
      const email = document.getElementById('ct-email').value.trim();
      const phone = document.getElementById('ct-phone').value.trim();
      const message = document.getElementById('ct-message').value.trim();

      const errs = {
        name: name.length < 2 ? 'Please enter your name.' : '',
        email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Enter a valid email address.' : '',
        phone: !/^(\+92|0)?3\d{9}$/.test(phone.replace(/[\s\-()]/g, ''))
          ? 'Enter a valid Pakistani phone number (e.g. 0300-1234567).'
          : '',
        message: message.length < 10 ? 'Please enter at least 10 characters.' : ''
      };

      document.getElementById('err-ct-name').textContent = errs.name;
      document.getElementById('err-ct-email').textContent = errs.email;
      document.getElementById('err-ct-phone').textContent = errs.phone;
      document.getElementById('err-ct-message').textContent = errs.message;

      if (Object.values(errs).some(Boolean)) {
        window.showToast('Please correct the highlighted contact fields.', true);
        return;
      }

      form.reset();
      const feedback = document.getElementById('contact-success-box');
      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = `Thank you, ${name}. Your inquiry has been recorded in this front-end demo. Once connected to a live backend, our Lahore concierge team will reply within 24 hours.`;
      }
      window.showToast('Demo inquiry submitted successfully.');
    });
  }

  function initTrackOrderPage() {
    const form = document.getElementById('track-order-form');
    const resultBox = document.getElementById('track-order-result');
    if (!form || !resultBox) return;

    const sampleOrders = {
      'AF-PK-10482': {
        orderId: 'AF-PK-10482',
        city: 'Lahore',
        status: 'Out for Delivery',
        eta: 'Expected Today before 7:00 PM',
        payment: 'Cash on Delivery (₨ 16,500)',
        step: 3
      },
      'AF-PK-20915': {
        orderId: 'AF-PK-20915',
        city: 'Karachi',
        status: 'Dispatched from Hub',
        eta: '2 Business Days',
        payment: 'Cash on Delivery (₨ 12,800)',
        step: 2
      }
    };

    function renderTracking(rawId) {
      const id = String(rawId || '').trim().toUpperCase();
      if (!id) return;

      const localOrders = window.AFCheckout ? window.AFCheckout.readOrders() : [];
      const localMatch = localOrders.find((o) => o.orderId.toUpperCase() === id);
      const sampleMatch = sampleOrders[id];

      if (!localMatch && !sampleMatch) {
        resultBox.innerHTML = `
          <div class="panel-card" style="text-align:center;">
            <h3>Order Not Found</h3>
            <p style="color:var(--color-muted); margin-top:0.5rem;">
              No demo order matched <strong>${id}</strong>. Try placing a demo order at checkout or test sample tracking ID <strong>AF-PK-10482</strong> or <strong>AF-PK-20915</strong>.
            </p>
          </div>
        `;
        return;
      }

      const rawStatus = localMatch ? localMatch.status : sampleMatch.status;
      const lowerStatus = String(rawStatus || '').toLowerCase();
      const computedStep = lowerStatus.includes('arrived') || lowerStatus.includes('delivered')
        ? 3
        : lowerStatus.includes('packed')
          ? 1
          : localMatch
            ? 0
            : sampleMatch.step;

      const info = localMatch
        ? {
            orderId: localMatch.orderId,
            city: `${localMatch.customer.city}, Pakistan`,
            status: localMatch.status,
            eta: localMatch.estimatedDelivery,
            payment: `Cash on Delivery (${window.AFCart.formatPKR(localMatch.totals.total)})`,
            step: computedStep
          }
        : {
            ...sampleMatch,
            step: computedStep
          };

      const steps = ['Order Confirmed', 'Packed at Hub', 'In Transit', 'Arrived'];
      const timelineHtml = steps
        .map((label, idx) => {
          const done = idx <= info.step;
          return `
            <div style="flex:1; min-width:120px; padding:0.9rem; border:1px solid ${done ? 'var(--color-gold)' : 'var(--border-subtle)'}; background:${done ? 'var(--color-ivory)' : 'var(--color-white)'};">
              <span style="font-size:0.68rem; letter-spacing:0.14em; text-transform:uppercase; color:${done ? 'var(--color-gold-dark)' : 'var(--color-muted)'};">Step 0${idx + 1}</span>
              <strong style="display:block; margin-top:0.25rem; font-size:0.9rem;">${label}</strong>
            </div>
          `;
        })
        .join('');

      resultBox.innerHTML = `
        <div class="panel-card">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:1rem; padding-bottom:1rem; border-bottom:1px solid var(--border-subtle);">
            <div>
              <span class="eyebrow">Demo Tracking Result</span>
              <h2 style="font-family:var(--font-display); font-size:1.9rem; margin-top:0.3rem;">Order ${info.orderId}</h2>
            </div>
            <div style="text-align:right;">
              <span class="badge badge-new">${info.status}</span>
              <p style="font-size:0.84rem; color:var(--color-muted); margin-top:0.4rem;">${info.city}</p>
            </div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:0.75rem; margin-top:1.35rem;">${timelineHtml}</div>
          <div style="display:flex; flex-wrap:wrap; gap:2rem; margin-top:1.35rem; font-size:0.9rem; color:var(--color-muted);">
            <div><strong>Estimated Window:</strong> ${info.eta}</div>
            <div><strong>Payment Mode:</strong> ${info.payment}</div>
          </div>
        </div>
      `;
    }

    const urlOrder = new URLSearchParams(window.location.search).get('order');
    if (urlOrder) {
      document.getElementById('track-order-input').value = urlOrder;
      renderTracking(urlOrder);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      renderTracking(document.getElementById('track-order-input').value);
    });
  }

  function initFaqAccordion() {
    document.querySelectorAll('.faq-question').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach((openItem) => {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ---------- Route Guard (#/admin-pannel support) ---------- */
  function checkHashAdminRoute() {
    if (
      window.location.hash === '#/admin-pannel' ||
      window.location.search.includes('/admin-pannel')
    ) {
      window.location.href = 'admin-pannel/index.html';
      return true;
    }
    return false;
  }

  /* ---------- Bootstrap ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    if (checkHashAdminRoute()) return;

    injectGlobalOverlays();
    initHeaderAndNavigation();
    initNewsletterForms();

    if (window.AFCart) window.AFCart.updateCartBadges();
    if (window.AFWishlist) window.AFWishlist.updateWishlistBadges();

    initHomepage();
    initShopPage();
    initProductPage();

    if (window.AFCart) window.AFCart.renderCartPage();
    if (window.AFWishlist) window.AFWishlist.renderWishlistPage();
    if (window.AFCheckout) window.AFCheckout.initCheckoutPage();

    initContactPage();
    initTrackOrderPage();
    initFaqAccordion();
  });
})(window, document);
