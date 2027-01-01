/* ==========================================================================
   A&F Mart — Wishlist Module (localStorage + UI Rendering)
   ========================================================================== */

(function (window) {
  'use strict';

  const WISHLIST_STORAGE_KEY = 'afmart_wishlist_v1';

  function readWishlist() {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeWishlist(ids) {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Ignore storage errors
    }
    updateWishlistBadges();
    syncWishlistButtons();
    window.dispatchEvent(new CustomEvent('afmart:wishlist-updated', { detail: { ids } }));
  }

  function isInWishlist(productId) {
    return readWishlist().includes(productId);
  }

  function updateWishlistBadges() {
    const count = readWishlist().length;
    document.querySelectorAll('[data-wishlist-count]').forEach((badge) => {
      badge.textContent = String(count);
      badge.classList.toggle('empty', count === 0);
    });
  }

  function syncWishlistButtons() {
    const ids = readWishlist();
    document.querySelectorAll('[data-wishlist-btn]').forEach((btn) => {
      const active = ids.includes(btn.dataset.wishlistBtn);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.setAttribute('title', active ? 'Remove from Wishlist' : 'Add to Wishlist');
    });
  }

  function toggleWishlist(productId) {
    const product = (window.AF_PRODUCTS || []).find((p) => p.id === productId);
    const list = readWishlist();
    const idx = list.indexOf(productId);

    if (idx > -1) {
      list.splice(idx, 1);
      writeWishlist(list);
      if (typeof window.showToast === 'function' && product) {
        window.showToast(`${product.name} removed from wishlist.`);
      }
      renderWishlistPage();
      return false;
    }

    list.push(productId);
    writeWishlist(list);
    if (typeof window.showToast === 'function' && product) {
      window.showToast(`${product.name} saved to your wishlist.`);
    }
    renderWishlistPage();
    return true;
  }

  function removeFromWishlist(productId) {
    const list = readWishlist().filter((id) => id !== productId);
    writeWishlist(list);
    renderWishlistPage();
  }

  function renderWishlistPage() {
    const container = document.getElementById('wishlist-page-content');
    if (!container) return;

    const ids = readWishlist();
    const products = (window.AF_PRODUCTS || []).filter((p) => ids.includes(p.id));

    if (products.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <span class="eyebrow">Curated Favorites</span>
          <h2>Your Wishlist Is Empty</h2>
          <p>Save your favorite garments and luxury accessories to revisit them anytime or move them directly into your shopping bag.</p>
          <a href="shop.html" class="btn btn-primary">Explore Collections</a>
        </div>
      `;
      return;
    }

    const cardsHtml = products
      .map(
        (product) => `
      <article class="product-card">
        <div class="product-media">
          <a href="product.html?id=${encodeURIComponent(product.id)}">
            <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
          </a>
          <div class="product-badges">
            ${product.discount > 0 ? `<span class="badge badge-discount">-${product.discount}%</span>` : ''}
          </div>
          <button type="button" class="product-wishlist-btn active" data-remove-wish="${product.id}" aria-label="Remove ${product.name} from wishlist">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
        <div class="product-info">
          <span class="product-category-label">${product.category}</span>
          <h3 class="product-title">
            <a href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a>
          </h3>
          <div class="product-price-row">
            <span class="price-current">${window.AFCart.formatPKR(product.price)}</span>
            ${product.previousPrice > product.price ? `<span class="price-old">${window.AFCart.formatPKR(product.previousPrice)}</span>` : ''}
          </div>
          <div style="display:flex; gap:0.5rem; margin-top:1rem;">
            <button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-wish-to-cart="${product.id}">
              Add to Bag
            </button>
            <button type="button" class="btn btn-outline btn-sm" data-remove-wish="${product.id}">
              Remove
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:2rem;">
        <div>
          <span class="eyebrow">Saved Pieces</span>
          <h2 class="section-title" style="font-size:2rem;">Your Curated Wishlist (${products.length})</h2>
        </div>
        <a href="shop.html" class="link-arrow">Continue Shopping</a>
      </div>
      <div class="product-grid">${cardsHtml}</div>
    `;

    container.querySelectorAll('[data-remove-wish]').forEach((btn) => {
      btn.addEventListener('click', () => {
        removeFromWishlist(btn.dataset.removeWish);
        if (typeof window.showToast === 'function') {
          window.showToast('Item removed from wishlist.');
        }
      });
    });

    container.querySelectorAll('[data-wish-to-cart]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.AFCart.addToCart(btn.dataset.wishToCart);
      });
    });
  }

  window.AFWishlist = {
    readWishlist,
    isInWishlist,
    updateWishlistBadges,
    syncWishlistButtons,
    toggleWishlist,
    removeFromWishlist,
    renderWishlistPage
  };
})(window);
