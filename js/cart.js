/* ==========================================================================
   A&F Mart — Shopping Cart Module (localStorage + Live UI)
   ========================================================================== */

(function (window) {
  'use strict';

  const CART_STORAGE_KEY = 'afmart_cart_v1';
  const PROMO_STORAGE_KEY = 'afmart_promo_v1';
  const FREE_SHIPPING_THRESHOLD = 8000; // PKR 8,000
  const STANDARD_SHIPPING_FEE = 350;    // PKR 350 nationwide

  function readCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeCart(items) {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage quota exceeded or restricted mode
    }
    updateCartBadges();
    window.dispatchEvent(new CustomEvent('afmart:cart-updated', { detail: { items } }));
  }

  function readPromo() {
    try {
      return localStorage.getItem(PROMO_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  }

  function writePromo(code) {
    try {
      if (code) {
        localStorage.setItem(PROMO_STORAGE_KEY, code);
      } else {
        localStorage.removeItem(PROMO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }

  function getProductById(id) {
    if (!Array.isArray(window.AF_PRODUCTS)) return null;
    return window.AF_PRODUCTS.find((p) => p.id === id) || null;
  }

  function formatPKR(amount) {
    return '₨ ' + Math.round(Number(amount) || 0).toLocaleString('en-PK');
  }

  function getCartCount() {
    return readCart().reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
  }

  function updateCartBadges() {
    const count = getCartCount();
    document.querySelectorAll('[data-cart-count]').forEach((badge) => {
      badge.textContent = String(count);
      badge.classList.toggle('empty', count === 0);
    });
  }

  function addToCart(productId, options = {}) {
    const product = getProductById(productId);
    if (!product) return false;

    const size = options.size || (product.sizes && product.sizes[0]) || 'Standard';
    const color = options.color || (product.colors && product.colors[0] && product.colors[0].name) || 'Classic';
    const qty = Math.max(1, parseInt(options.qty, 10) || 1);

    const cart = readCart();
    const existingIndex = cart.findIndex(
      (item) => item.id === productId && item.size === size && item.color === color
    );

    if (existingIndex > -1) {
      cart[existingIndex].qty = Math.min(20, cart[existingIndex].qty + qty);
    } else {
      cart.push({
        id: product.id,
        size,
        color,
        qty: Math.min(20, qty),
        addedAt: Date.now()
      });
    }

    writeCart(cart);
    if (typeof window.showToast === 'function' && !options.silent) {
      window.showToast(`${product.name} (${size}) added to your bag.`);
    }
    return true;
  }

  function updateCartQuantity(index, deltaOrValue, isAbsolute = false) {
    const cart = readCart();
    if (!cart[index]) return;

    const nextQty = isAbsolute
      ? parseInt(deltaOrValue, 10)
      : cart[index].qty + parseInt(deltaOrValue, 10);

    if (!Number.isFinite(nextQty) || nextQty <= 0) {
      cart.splice(index, 1);
    } else {
      cart[index].qty = Math.min(20, nextQty);
    }

    writeCart(cart);
    renderCartPage();
  }

  function removeFromCart(index) {
    const cart = readCart();
    if (!cart[index]) return;
    const removed = getProductById(cart[index].id);
    cart.splice(index, 1);
    writeCart(cart);
    renderCartPage();
    if (typeof window.showToast === 'function' && removed) {
      window.showToast(`${removed.name} removed from bag.`);
    }
  }

  function clearCart() {
    writeCart([]);
    writePromo('');
    renderCartPage();
  }

  function getCartTotals(shippingOverride = null) {
    const cart = readCart();
    let subtotal = 0;
    let savings = 0;
    const enrichedItems = [];

    cart.forEach((entry, index) => {
      const product = getProductById(entry.id);
      if (!product) return;
      const qty = Math.max(1, Number(entry.qty) || 1);
      const lineTotal = product.price * qty;
      const oldLineTotal = (product.previousPrice || product.price) * qty;
      subtotal += lineTotal;
      savings += Math.max(0, oldLineTotal - lineTotal);
      enrichedItems.push({
        index,
        product,
        size: entry.size,
        color: entry.color,
        qty,
        lineTotal
      });
    });

    const promoCode = readPromo().toUpperCase();
    let promoDiscount = 0;
    if (promoCode === 'AF10' && subtotal > 0) {
      promoDiscount = Math.round(subtotal * 0.1);
    } else if (promoCode === 'AFWELCOME' && subtotal >= 10000) {
      promoDiscount = 1000;
    }

    const discountedSubtotal = Math.max(0, subtotal - promoDiscount);
    const baseShipping =
      shippingOverride !== null
        ? shippingOverride
        : discountedSubtotal >= FREE_SHIPPING_THRESHOLD || discountedSubtotal === 0
          ? 0
          : STANDARD_SHIPPING_FEE;

    const total = discountedSubtotal + baseShipping;

    return {
      items: enrichedItems,
      itemCount: enrichedItems.reduce((acc, i) => acc + i.qty, 0),
      subtotal,
      savings,
      promoCode,
      promoDiscount,
      shipping: baseShipping,
      total,
      freeShippingRemaining: Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal)
    };
  }

  function applyPromoCode(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    if (!code) {
      writePromo('');
      renderCartPage();
      return { ok: true, message: 'Promo code cleared.' };
    }
    const { subtotal } = getCartTotals(0);
    if (code === 'AF10') {
      writePromo(code);
      renderCartPage();
      return { ok: true, message: 'Promo AF10 applied: 10% off your order.' };
    }
    if (code === 'AFWELCOME') {
      if (subtotal < 10000) {
        return { ok: false, message: 'AFWELCOME requires a minimum subtotal of ₨ 10,000.' };
      }
      writePromo(code);
      renderCartPage();
      return { ok: true, message: 'Promo AFWELCOME applied: ₨ 1,000 off.' };
    }
    return { ok: false, message: 'Invalid promo code. Try AF10 or AFWELCOME.' };
  }

  function renderCartPage() {
    const container = document.getElementById('cart-page-content');
    if (!container) return;

    const totals = getCartTotals();

    if (totals.items.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <span class="eyebrow">Your Shopping Bag</span>
          <h2>Your Bag Is Currently Empty</h2>
          <p>Discover curated luxury menswear, womenswear, kids couture, and signature accessories crafted for timeless everyday elegance.</p>
          <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
        </div>
      `;
      return;
    }

    const freeShipText =
      totals.freeShippingRemaining === 0
        ? 'Complimentary Express Courier Delivery unlocked across Pakistan.'
        : `Add ${formatPKR(totals.freeShippingRemaining)} more for complimentary nationwide delivery.`;

    const itemsHtml = totals.items
      .map(
        (item) => `
      <article class="cart-item">
        <a href="product.html?id=${encodeURIComponent(item.product.id)}">
          <img class="cart-item-img" src="${item.product.images[0]}" alt="${item.product.name}" loading="lazy">
        </a>
        <div>
          <span class="product-category-label">${item.product.category}</span>
          <h3 class="product-title" style="margin-top:0.2rem;">
            <a href="product.html?id=${encodeURIComponent(item.product.id)}">${item.product.name}</a>
          </h3>
          <p style="font-size:0.84rem; color:var(--color-muted); margin-top:0.3rem;">
            Size: <strong>${item.size}</strong> &middot; Color: <strong>${item.color}</strong>
          </p>
          <p style="font-size:0.9rem; font-weight:600; margin-top:0.45rem;">
            ${formatPKR(item.product.price)} each
          </p>
        </div>
        <div class="cart-item-actions" style="display:flex; flex-direction:column; align-items:flex-end; gap:0.75rem;">
          <div class="qty-control" aria-label="Quantity selector">
            <button type="button" class="qty-btn" data-qty-dec="${item.index}" aria-label="Decrease quantity">&minus;</button>
            <span class="qty-value">${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-inc="${item.index}" aria-label="Increase quantity">+</button>
          </div>
          <div style="text-align:right;">
            <strong style="font-size:1.05rem;">${formatPKR(item.lineTotal)}</strong>
            <div>
              <button type="button" data-remove-cart="${item.index}" style="font-size:0.75rem; color:var(--color-muted); text-decoration:underline; margin-top:0.25rem;">
                Remove
              </button>
            </div>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    container.innerHTML = `
      <div class="cart-layout">
        <div class="panel-card">
          <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:1rem; border-bottom:1px solid var(--border-subtle);">
            <h2 style="font-family:var(--font-display); font-size:1.75rem;">Shopping Bag (${totals.itemCount})</h2>
            <a href="shop.html" class="link-arrow">Continue Shopping</a>
          </div>
          <div class="demo-notice" style="margin-top:1.15rem; margin-bottom:0.5rem;">
            ${freeShipText}
          </div>
          <div>${itemsHtml}</div>
        </div>

        <aside class="panel-card">
          <h2 style="font-family:var(--font-display); font-size:1.75rem; padding-bottom:1rem; border-bottom:1px solid var(--border-subtle);">
            Order Summary
          </h2>

          <div style="margin-top:1rem;">
            <div class="summary-row">
              <span>Subtotal</span>
              <strong>${formatPKR(totals.subtotal)}</strong>
            </div>
            ${
              totals.savings > 0
                ? `<div class="summary-row" style="color:var(--color-success);">
                     <span>Markdown Savings</span>
                     <span>&minus; ${formatPKR(totals.savings)}</span>
                   </div>`
                : ''
            }
            ${
              totals.promoDiscount > 0
                ? `<div class="summary-row" style="color:var(--color-success);">
                     <span>Promo (${totals.promoCode})</span>
                     <span>&minus; ${formatPKR(totals.promoDiscount)}</span>
                   </div>`
                : ''
            }
            <div class="summary-row">
              <span>Estimated Delivery (Pakistan)</span>
              <strong>${totals.shipping === 0 ? 'Complimentary' : formatPKR(totals.shipping)}</strong>
            </div>
            <div class="summary-row summary-total">
              <span>Total (PKR)</span>
              <span>${formatPKR(totals.total)}</span>
            </div>
          </div>

          <form id="cart-promo-form" style="margin-top:1.35rem; display:flex; gap:0.55rem;">
            <input type="text" id="cart-promo-input" class="form-control" style="flex:1; min-width:0;" placeholder="Promo code (e.g. AF10)" value="${totals.promoCode}">
            <button type="submit" class="btn btn-outline btn-sm">Apply</button>
          </form>
          <p id="cart-promo-msg" style="font-size:0.78rem; color:var(--color-muted); margin-top:0.45rem;">
            Use code <strong>AF10</strong> for 10% privilege discount.
          </p>

          <a href="checkout.html" class="btn btn-primary btn-block" style="margin-top:1.5rem;">
            Proceed to Checkout
          </a>
          <p style="font-size:0.76rem; color:var(--color-muted); text-align:center; margin-top:0.85rem;">
            Cash on Delivery available across Karachi, Lahore, Islamabad &amp; 120+ cities.
          </p>
        </aside>
      </div>
    `;

    container.querySelectorAll('[data-qty-dec]').forEach((btn) => {
      btn.addEventListener('click', () => updateCartQuantity(Number(btn.dataset.qtyDec), -1));
    });
    container.querySelectorAll('[data-qty-inc]').forEach((btn) => {
      btn.addEventListener('click', () => updateCartQuantity(Number(btn.dataset.qtyInc), 1));
    });
    container.querySelectorAll('[data-remove-cart]').forEach((btn) => {
      btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.removeCart)));
    });

    const promoForm = document.getElementById('cart-promo-form');
    if (promoForm) {
      promoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = document.getElementById('cart-promo-input').value;
        const result = applyPromoCode(code);
        if (typeof window.showToast === 'function') {
          window.showToast(result.message, !result.ok);
        }
      });
    }
  }

  window.AFCart = {
    FREE_SHIPPING_THRESHOLD,
    STANDARD_SHIPPING_FEE,
    readCart,
    getCartCount,
    updateCartBadges,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    getCartTotals,
    applyPromoCode,
    renderCartPage,
    formatPKR
  };
})(window);
