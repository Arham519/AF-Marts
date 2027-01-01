/* ==========================================================================
   A&F Mart — Pakistan Demo Checkout & Order Persistence Module
   Structured for seamless future backend / courier API integration
   ========================================================================== */

(function (window) {
  'use strict';

  const ORDERS_STORAGE_KEY = 'afmart_orders_v1';

  const PAKISTAN_CITIES = [
    { name: 'Karachi', region: 'Sindh', fee: 300, eta: '2–3 Business Days' },
    { name: 'Lahore', region: 'Punjab', fee: 300, eta: '2–3 Business Days' },
    { name: 'Islamabad', region: 'ICT', fee: 300, eta: '2–3 Business Days' },
    { name: 'Rawalpindi', region: 'Punjab', fee: 320, eta: '2–3 Business Days' },
    { name: 'Faisalabad', region: 'Punjab', fee: 350, eta: '3–4 Business Days' },
    { name: 'Multan', region: 'Punjab', fee: 350, eta: '3–4 Business Days' },
    { name: 'Sialkot', region: 'Punjab', fee: 350, eta: '3–4 Business Days' },
    { name: 'Gujranwala', region: 'Punjab', fee: 350, eta: '3–4 Business Days' },
    { name: 'Peshawar', region: 'KPK', fee: 400, eta: '3–5 Business Days' },
    { name: 'Hyderabad', region: 'Sindh', fee: 350, eta: '3–4 Business Days' },
    { name: 'Abbottabad', region: 'KPK', fee: 400, eta: '4–5 Business Days' },
    { name: 'Bahawalpur', region: 'Punjab', fee: 380, eta: '3–5 Business Days' },
    { name: 'Quetta', region: 'Balochistan', fee: 450, eta: '4–6 Business Days' },
    { name: 'Sukkur', region: 'Sindh', fee: 400, eta: '4–5 Business Days' },
    { name: 'Sargodha', region: 'Punjab', fee: 350, eta: '3–4 Business Days' }
  ];

  function readOrders() {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveOrder(order) {
    const orders = readOrders();
    orders.unshift(order);
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders.slice(0, 25)));
    } catch {
      // Ignore storage errors
    }
  }

  function getShippingForCity(cityName, discountedSubtotal) {
    if (discountedSubtotal >= window.AFCart.FREE_SHIPPING_THRESHOLD || discountedSubtotal === 0) {
      return 0;
    }
    const cityObj = PAKISTAN_CITIES.find((c) => c.name === cityName);
    return cityObj ? cityObj.fee : window.AFCart.STANDARD_SHIPPING_FEE;
  }

  function validatePakistaniPhone(raw) {
    const cleaned = String(raw || '').replace(/[\s\-()]/g, '');
    return /^(\+92|0092|0)?3\d{9}$/.test(cleaned);
  }

  function validateEmail(raw) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(raw || '').trim());
  }

  function initCheckoutPage() {
    const root = document.getElementById('checkout-page-content');
    if (!root) return;

    const initialTotals = window.AFCart.getCartTotals();
    if (initialTotals.items.length === 0) {
      root.innerHTML = `
        <div class="empty-state">
          <span class="eyebrow">Demo Checkout</span>
          <h2>Your Shopping Bag Is Empty</h2>
          <p>Add luxury pieces to your bag before proceeding to checkout.</p>
          <a href="shop.html" class="btn btn-primary">Explore Shop All</a>
        </div>
      `;
      return;
    }

    const cityOptionsHtml = PAKISTAN_CITIES.map(
      (c) => `<option value="${c.name}">${c.name} (${c.region}) — ${c.eta}</option>`
    ).join('');

    root.innerHTML = `
      <div class="demo-notice">
        <strong>Demo Checkout Notice:</strong> This front-end checkout demonstrates order capture and validation for Pakistan Cash on Delivery. No real orders, courier bookings, or payments are processed until a backend is connected.
      </div>

      <div class="checkout-layout">
        <form id="checkout-form" class="panel-card" novalidate>
          <h2 style="font-family:var(--font-display); font-size:1.85rem; margin-bottom:1.25rem;">
            Delivery Details (Pakistan)
          </h2>

          <div class="form-grid">
            <div class="form-group full">
              <label class="form-label" for="co-name">Full Name *</label>
              <input type="text" id="co-name" class="form-control" placeholder="e.g. Hamza Tariq" required>
              <span class="form-error" id="err-co-name"></span>
            </div>

            <div class="form-group">
              <label class="form-label" for="co-phone">Mobile Number (Pakistan) *</label>
              <input type="tel" id="co-phone" class="form-control" placeholder="0300-1234567" required>
              <span class="form-error" id="err-co-phone"></span>
            </div>

            <div class="form-group">
              <label class="form-label" for="co-email">Email Address *</label>
              <input type="email" id="co-email" class="form-control" placeholder="name@example.com" required>
              <span class="form-error" id="err-co-email"></span>
            </div>

            <div class="form-group full">
              <label class="form-label" for="co-city">Delivery City *</label>
              <select id="co-city" class="form-control" required>
                <option value="">Select your city in Pakistan</option>
                ${cityOptionsHtml}
              </select>
              <span class="form-error" id="err-co-city"></span>
            </div>

            <div class="form-group full">
              <label class="form-label" for="co-address">Complete Delivery Address *</label>
              <textarea id="co-address" rows="3" class="form-control" placeholder="House / Apartment #, Street, Sector / Block, Landmark" required></textarea>
              <span class="form-error" id="err-co-address"></span>
            </div>

            <div class="form-group full">
              <label class="form-label" for="co-notes">Delivery Notes (Optional)</label>
              <input type="text" id="co-notes" class="form-control" placeholder="Preferred call time or gate instructions">
            </div>
          </div>

          <h3 style="font-family:var(--font-display); font-size:1.55rem; margin-top:2rem; margin-bottom:0.85rem;">
            Payment Method
          </h3>
          <label class="cod-box">
            <input type="radio" name="paymentMethod" value="COD" checked style="margin-top:0.25rem; accent-color:var(--color-obsidian);">
            <div>
              <strong style="display:block;">Cash on Delivery (COD — Demo Option)</strong>
              <span style="font-size:0.84rem; color:var(--color-muted);">
                Pay in Pakistani Rupees (₨) at your doorstep upon parcel inspection. No online card transaction is processed in this front-end demo.
              </span>
            </div>
          </label>

          <button type="submit" class="btn btn-primary btn-block" style="margin-top:1.75rem;">
            Place Order (Demo)
          </button>
        </form>

        <aside class="panel-card" id="checkout-summary-panel"></aside>
      </div>
    `;

    const citySelect = document.getElementById('co-city');
    function renderSummary() {
      const selectedCity = citySelect.value;
      const base = window.AFCart.getCartTotals(0);
      const discountedSubtotal = Math.max(0, base.subtotal - base.promoDiscount);
      const shipping = getShippingForCity(selectedCity, discountedSubtotal);
      const finalTotal = discountedSubtotal + shipping;

      const itemsList = base.items
        .map(
          (item) => `
          <div style="display:flex; justify-content:space-between; gap:0.85rem; padding-block:0.75rem; border-bottom:1px solid var(--border-subtle); font-size:0.88rem;">
            <div style="display:flex; gap:0.75rem; align-items:center;">
              <img src="${item.product.images[0]}" alt="${item.product.name}" style="width:48px; height:62px; object-fit:cover; background:var(--color-ivory);">
              <div>
                <strong style="display:block;">${item.product.name}</strong>
                <span style="color:var(--color-muted); font-size:0.78rem;">${item.size} &middot; ${item.color} &times; ${item.qty}</span>
              </div>
            </div>
            <strong>${window.AFCart.formatPKR(item.lineTotal)}</strong>
          </div>
        `
        )
        .join('');

      document.getElementById('checkout-summary-panel').innerHTML = `
        <h2 style="font-family:var(--font-display); font-size:1.75rem; padding-bottom:0.85rem; border-bottom:1px solid var(--border-subtle);">
          Order Summary
        </h2>
        <div style="margin-top:0.5rem;">${itemsList}</div>
        <div style="margin-top:1rem;">
          <div class="summary-row">
            <span>Subtotal (${base.itemCount} items)</span>
            <strong>${window.AFCart.formatPKR(base.subtotal)}</strong>
          </div>
          ${
            base.promoDiscount > 0
              ? `<div class="summary-row" style="color:var(--color-success);">
                   <span>Promo (${base.promoCode})</span>
                   <span>&minus; ${window.AFCart.formatPKR(base.promoDiscount)}</span>
                 </div>`
              : ''
          }
          <div class="summary-row">
            <span>Shipping Charges${selectedCity ? ` (${selectedCity})` : ''}</span>
            <strong>${shipping === 0 ? 'Complimentary' : window.AFCart.formatPKR(shipping)}</strong>
          </div>
          <div class="summary-row summary-total">
            <span>Total Payable (COD)</span>
            <span>${window.AFCart.formatPKR(finalTotal)}</span>
          </div>
        </div>
        <p style="font-size:0.76rem; color:var(--color-muted); margin-top:1rem;">
          Complimentary express courier shipping applies automatically on orders of ₨ 8,000 or more across Pakistan.
        </p>
      `;

      return { base, shipping, finalTotal };
    }

    renderSummary();
    citySelect.addEventListener('change', renderSummary);

    const form = document.getElementById('checkout-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const fields = {
        name: document.getElementById('co-name').value.trim(),
        phone: document.getElementById('co-phone').value.trim(),
        email: document.getElementById('co-email').value.trim(),
        city: document.getElementById('co-city').value.trim(),
        address: document.getElementById('co-address').value.trim(),
        notes: document.getElementById('co-notes').value.trim()
      };

      const errors = {
        name: fields.name.length < 3 ? 'Please enter your full name (at least 3 characters).' : '',
        phone: !validatePakistaniPhone(fields.phone)
          ? 'Enter a valid Pakistani mobile number (e.g. 0300-1234567 or +923001234567).'
          : '',
        email: !validateEmail(fields.email) ? 'Please enter a valid email address.' : '',
        city: !fields.city ? 'Please select your delivery city.' : '',
        address: fields.address.length < 10 ? 'Please provide your complete street and house address.' : ''
      };

      document.getElementById('err-co-name').textContent = errors.name;
      document.getElementById('err-co-phone').textContent = errors.phone;
      document.getElementById('err-co-email').textContent = errors.email;
      document.getElementById('err-co-city').textContent = errors.city;
      document.getElementById('err-co-address').textContent = errors.address;

      if (Object.values(errors).some(Boolean)) {
        if (typeof window.showToast === 'function') {
          window.showToast('Please review the highlighted delivery fields.', true);
        }
        return;
      }

      const { base, shipping, finalTotal } = renderSummary();
      const orderId = 'AF-' + Math.floor(100000 + Math.random() * 900000);
      const cityMeta = PAKISTAN_CITIES.find((c) => c.name === fields.city);

      // Structured payload ready for future REST API / Shopify / Courier integration
      const orderPayload = {
        orderId,
        mode: 'DEMO_FRONTEND',
        currency: 'PKR',
        paymentMethod: 'Cash on Delivery',
        status: 'Order Placed (Demo)',
        packedAt: null,
        arrivedAt: null,
        createdAt: new Date().toISOString(),
        estimatedDelivery: cityMeta ? cityMeta.eta : '3–5 Business Days',
        customer: fields,
        items: base.items.map((i) => ({
          id: i.product.id,
          name: i.product.name,
          size: i.size,
          color: i.color,
          qty: i.qty,
          unitPrice: i.product.price,
          lineTotal: i.lineTotal
        })),
        totals: {
          subtotal: base.subtotal,
          promoDiscount: base.promoDiscount,
          shipping,
          total: finalTotal
        }
      };

      saveOrder(orderPayload);
      window.AFCart.clearCart();

      root.innerHTML = `
        <div class="empty-state" style="max-width:720px; margin-inline:auto;">
          <span class="eyebrow">Demo Order Recorded</span>
          <h2>Thank You, ${fields.name}</h2>
          <p>
            Your demonstration order <strong>${orderId}</strong> has been saved locally in your browser.
            No real payment or shipment has been initiated.
          </p>
          <div style="text-align:left; background:var(--color-ivory); border:1px solid var(--border-subtle); padding:1.35rem; margin:1.5rem auto; max-width:520px; font-size:0.9rem;">
            <div class="summary-row"><span>Order Reference</span><strong>${orderId}</strong></div>
            <div class="summary-row"><span>Destination</span><strong>${fields.city}, Pakistan</strong></div>
            <div class="summary-row"><span>Payment Option</span><strong>Cash on Delivery (Demo)</strong></div>
            <div class="summary-row"><span>Total Amount</span><strong>${window.AFCart.formatPKR(finalTotal)}</strong></div>
            <div class="summary-row"><span>Estimated Window</span><strong>${orderPayload.estimatedDelivery}</strong></div>
          </div>
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.85rem;">
            <a href="track-order.html?order=${encodeURIComponent(orderId)}" class="btn btn-primary">Track Demo Order</a>
            <a href="shop.html" class="btn btn-outline">Continue Shopping</a>
          </div>
        </div>
      `;

      if (typeof window.showToast === 'function') {
        window.showToast(`Demo order ${orderId} confirmed!`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  window.AFCheckout = {
    PAKISTAN_CITIES,
    readOrders,
    initCheckoutPage
  };
})(window);
