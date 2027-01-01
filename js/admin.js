/* ==========================================================================
   A&F Mart — Simple Admin Panel Controller (/admin-pannel)
   Pages:
   1. Orders (#orders) — Easy view of all orders
   2. Mark Packed / Arrived (#tagging) — One-click status tagging
   3. Customer Info (#information) — Number, Name & Address
   4. Stock & Sold (#stock) — How much Shirts, Hoodies & Caps are in stock vs sold
   ========================================================================== */

(function (window, document) {
  'use strict';

  const ORDERS_STORAGE_KEY = 'afmart_orders_v1';
  const STOCK_STORAGE_KEY = 'afmart_stock_v1';

  const DEFAULT_SEED_ORDERS = [
    {
      orderId: 'AF-PK-10482',
      mode: 'DEMO_FRONTEND',
      currency: 'PKR',
      paymentMethod: 'Cash on Delivery',
      status: 'Packed',
      packedAt: '2027-01-01T08:15:00Z',
      arrivedAt: null,
      createdAt: '2027-01-01T06:40:00Z',
      estimatedDelivery: '2–3 Business Days',
      customer: {
        name: 'Saad Malik',
        phone: '0300-4128890',
        email: 'saad.malik@example.pk',
        city: 'Lahore',
        address: 'House 42-B, Block K, Gulberg III, Lahore',
        notes: 'Call before courier arrival'
      },
      items: [
        {
          id: 'af-hoodie-01',
          name: 'Sandstone Heavyweight Fleece Hoodie',
          size: 'L',
          color: 'Warm Sand',
          qty: 2,
          unitPrice: 9500,
          lineTotal: 19000
        },
        {
          id: 'af-shirt-01',
          name: 'Savile French-Cuff Poplin Dress Shirt',
          size: 'L',
          color: 'Crisp Ivory',
          qty: 3,
          unitPrice: 7800,
          lineTotal: 23400
        },
        {
          id: 'af-cap-01',
          name: 'Camel Twill Heritage Crest Cap',
          size: 'Adjustable',
          color: 'Camel Gold',
          qty: 1,
          unitPrice: 3800,
          lineTotal: 3800
        }
      ],
      totals: {
        subtotal: 46200,
        promoDiscount: 0,
        shipping: 0,
        total: 46200
      }
    },
    {
      orderId: 'AF-PK-20915',
      mode: 'DEMO_FRONTEND',
      currency: 'PKR',
      paymentMethod: 'Cash on Delivery',
      status: 'Order Placed (Demo)',
      packedAt: null,
      arrivedAt: null,
      createdAt: '2027-01-01T09:10:00Z',
      estimatedDelivery: '2–3 Business Days',
      customer: {
        name: 'Mehreen Raza',
        phone: '0321-8891045',
        email: 'mehreen.raza@example.pk',
        city: 'Karachi',
        address: 'Apartment 504, Clifton Block 4, Near Abdullah Shah Ghazi, Karachi',
        notes: 'Leave with reception if unavailable'
      },
      items: [
        {
          id: 'af-shirt-03',
          name: 'Noir Supima Tailored Essential Tee',
          size: 'M',
          color: 'Obsidian Black',
          qty: 4,
          unitPrice: 4900,
          lineTotal: 19600
        },
        {
          id: 'af-shirt-04',
          name: 'Pure White Atelier Cotton Shirt',
          size: 'M',
          color: 'Optic White',
          qty: 2,
          unitPrice: 4500,
          lineTotal: 9000
        }
      ],
      totals: {
        subtotal: 28600,
        promoDiscount: 0,
        shipping: 0,
        total: 28600
      }
    },
    {
      orderId: 'AF-PK-31804',
      mode: 'DEMO_FRONTEND',
      currency: 'PKR',
      paymentMethod: 'Cash on Delivery',
      status: 'Arrived',
      packedAt: '2026-12-30T11:20:00Z',
      arrivedAt: '2027-01-01T05:50:00Z',
      createdAt: '2026-12-30T08:00:00Z',
      estimatedDelivery: '2–3 Business Days',
      customer: {
        name: 'Usman Qureshi',
        phone: '0333-5547120',
        email: 'usman.q@example.pk',
        city: 'Islamabad',
        address: 'House 19, Street 27, Sector F-7/2, Islamabad',
        notes: 'Evening delivery preferred'
      },
      items: [
        {
          id: 'af-shirt-02',
          name: 'Atelier Olive Linen Resort Shirt',
          size: 'L',
          color: 'Sage Olive',
          qty: 5,
          unitPrice: 6900,
          lineTotal: 34500
        },
        {
          id: 'af-cap-02',
          name: 'Monogram Midnight Structured Cap',
          size: 'Adjustable',
          color: 'Deep Emerald / Noir',
          qty: 2,
          unitPrice: 4200,
          lineTotal: 8400
        }
      ],
      totals: {
        subtotal: 42900,
        promoDiscount: 0,
        shipping: 0,
        total: 42900
      }
    }
  ];

  function readOrders() {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(DEFAULT_SEED_ORDERS));
        return [...DEFAULT_SEED_ORDERS];
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(DEFAULT_SEED_ORDERS));
        return [...DEFAULT_SEED_ORDERS];
      }
      return parsed;
    } catch {
      return [...DEFAULT_SEED_ORDERS];
    }
  }

  function saveOrders(orders) {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }

  function readStockMap() {
    const defaults = {};
    (window.AF_PRODUCTS || []).forEach((p) => {
      defaults[p.id] = Number(p.initialStock) || 25;
    });
    try {
      const raw = localStorage.getItem(STOCK_STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STOCK_STORAGE_KEY, JSON.stringify(defaults));
        return defaults;
      }
      const parsed = JSON.parse(raw);
      return { ...defaults, ...(parsed || {}) };
    } catch {
      return defaults;
    }
  }

  function saveStockMap(map) {
    try {
      localStorage.setItem(STOCK_STORAGE_KEY, JSON.stringify(map));
    } catch {
      // Ignore storage errors
    }
  }

  function getSoldCountMap(orders) {
    const sold = {};
    orders.forEach((order) => {
      (order.items || []).forEach((item) => {
        sold[item.id] = (sold[item.id] || 0) + (Number(item.qty) || 0);
      });
    });
    return sold;
  }

  function getInventoryStats() {
    const orders = readOrders();
    const stockMap = readStockMap();
    const soldMap = getSoldCountMap(orders);
    const products = window.AF_PRODUCTS || [];

    const rows = products.map((p) => {
      const totalStock = Math.max(0, Number(stockMap[p.id] ?? p.initialStock ?? 25));
      const soldQty = Math.max(0, Number(soldMap[p.id] || 0));
      const remaining = Math.max(0, totalStock - soldQty);
      return {
        product: p,
        totalStock,
        soldQty,
        remaining
      };
    });

    const summaryByType = ['shirts', 'hoodies', 'caps'].map((type) => {
      const subset = rows.filter((r) => r.product.productType === type);
      const totalStock = subset.reduce((s, r) => s + r.totalStock, 0);
      const soldQty = subset.reduce((s, r) => s + r.soldQty, 0);
      const remaining = subset.reduce((s, r) => s + r.remaining, 0);
      const soldPercent = totalStock > 0 ? Math.min(100, Math.round((soldQty / totalStock) * 100)) : 0;
      const label = type.charAt(0).toUpperCase() + type.slice(1);
      return { type, label, totalStock, soldQty, remaining, soldPercent };
    });

    const totalRemainingAll = rows.reduce((s, r) => s + r.remaining, 0);
    const totalSoldAll = rows.reduce((s, r) => s + r.soldQty, 0);

    return { rows, summaryByType, totalRemainingAll, totalSoldAll };
  }

  function formatPKR(amount) {
    return '₨ ' + Math.round(Number(amount) || 0).toLocaleString('en-PK');
  }

  function formatDate(iso) {
    if (!iso) return '—';
    try {
      return new Date(iso).toLocaleString('en-PK', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return iso;
    }
  }

  function normalizeTagStatus(status) {
    const s = String(status || '').toLowerCase();
    if (s.includes('arrived') || s.includes('delivered')) return 'Arrived';
    if (s.includes('packed')) return 'Packed';
    return 'New Order';
  }

  function getBadgeClass(status) {
    const norm = normalizeTagStatus(status);
    if (norm === 'Arrived') return 'status-pill status-arrived';
    if (norm === 'Packed') return 'status-pill status-packed';
    return 'status-pill status-pending';
  }

  function notify(msg) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg);
    }
  }

  const state = {
    activePage: 'orders', // 'orders' | 'tagging' | 'information' | 'stock'
    search: '',
    statusFilter: 'all',
    stockFilter: 'all',
    selectedOrderId: null
  };

  function getFilteredOrders() {
    const orders = readOrders();
    return orders.filter((o) => {
      const norm = normalizeTagStatus(o.status);
      const matchesStatus =
        state.statusFilter === 'all' || norm.toLowerCase() === state.statusFilter.toLowerCase();
      const q = state.search.trim().toLowerCase();
      if (!q) return matchesStatus;
      const inId = o.orderId.toLowerCase().includes(q);
      const inName = (o.customer?.name || '').toLowerCase().includes(q);
      const inPhone = (o.customer?.phone || '').toLowerCase().includes(q);
      const inCity = (o.customer?.city || '').toLowerCase().includes(q);
      const inAddr = (o.customer?.address || '').toLowerCase().includes(q);
      const inItems = (o.items || []).some((i) => i.name.toLowerCase().includes(q));
      return matchesStatus && (inId || inName || inPhone || inCity || inAddr || inItems);
    });
  }

  function updateOrderTag(orderId, newTag) {
    const orders = readOrders();
    const target = orders.find((o) => o.orderId === orderId);
    if (!target) return;

    const now = new Date().toISOString();
    if (newTag === 'Packed') {
      target.status = 'Packed';
      target.packedAt = target.packedAt || now;
    } else if (newTag === 'Arrived') {
      target.status = 'Arrived';
      target.packedAt = target.packedAt || now;
      target.arrivedAt = now;
    } else {
      target.status = 'Order Placed (Demo)';
      target.packedAt = null;
      target.arrivedAt = null;
    }

    saveOrders(orders);
    notify(`Order ${orderId} marked as "${newTag}".`);
    renderAdminApp();
  }

  function renderMetrics(orders, inventory) {
    const totalOrders = orders.length;
    const packedCount = orders.filter((o) => normalizeTagStatus(o.status) === 'Packed').length;
    const arrivedCount = orders.filter((o) => normalizeTagStatus(o.status) === 'Arrived').length;
    const pendingCount = orders.filter((o) => normalizeTagStatus(o.status) === 'New Order').length;
    const totalSales = orders.reduce((acc, o) => acc + (Number(o.totals?.total) || 0), 0);

    const metricsEl = document.getElementById('admin-metrics-row');
    if (!metricsEl) return;
    metricsEl.innerHTML = `
      <div class="admin-metric-card">
        <span>Total Orders</span>
        <strong>${totalOrders}</strong>
      </div>
      <div class="admin-metric-card">
        <span>Need Packing</span>
        <strong>${pendingCount}</strong>
      </div>
      <div class="admin-metric-card">
        <span>Packed</span>
        <strong>${packedCount}</strong>
      </div>
      <div class="admin-metric-card">
        <span>Arrived</span>
        <strong>${arrivedCount}</strong>
      </div>
      <div class="admin-metric-card">
        <span>Items Sold</span>
        <strong>${inventory.totalSoldAll}</strong>
      </div>
      <div class="admin-metric-card">
        <span>Stock Left</span>
        <strong>${inventory.totalRemainingAll}</strong>
      </div>
      <div class="admin-metric-card">
        <span>Total Sales</span>
        <strong>${formatPKR(totalSales)}</strong>
      </div>
    `;
  }

  /* ---------- Page 1: Orders ---------- */
  function renderOrdersPage(orders) {
    if (orders.length === 0) {
      return `
        <div class="empty-state">
          <h3>No Orders Found</h3>
          <p>Clear your search filter or place a test order at Checkout to see it appear here right away.</p>
        </div>
      `;
    }

    const rows = orders
      .map((o) => {
        const norm = normalizeTagStatus(o.status);
        const itemSummary = (o.items || [])
          .map((i) => `<strong>${i.qty}&times;</strong> ${i.name} <span style="color:var(--color-muted);">(${i.size})</span>`)
          .join('<br>');

        return `
          <tr>
            <td>
              <strong>${o.orderId}</strong>
              <span class="admin-subtext">${formatDate(o.createdAt)}</span>
            </td>
            <td>
              <strong>${o.customer?.name || 'Customer'}</strong>
              <span class="admin-subtext">${o.customer?.phone || ''} &middot; ${o.customer?.city || ''}</span>
            </td>
            <td style="font-size:0.86rem; line-height:1.5;">${itemSummary || '—'}</td>
            <td>
              <strong>${formatPKR(o.totals?.total || 0)}</strong>
              <span class="admin-subtext">Cash on Delivery</span>
            </td>
            <td><span class="${getBadgeClass(o.status)}">${norm}</span></td>
            <td>
              <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
                <button type="button" class="btn btn-outline btn-sm" data-jump-page="tagging" data-focus-order="${o.orderId}">Mark Packed / Arrived</button>
                <button type="button" class="btn btn-primary btn-sm" data-jump-page="information" data-focus-order="${o.orderId}">See Address</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    return `
      <div class="panel-card" style="padding:0; overflow:hidden;">
        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>What They Ordered</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Next Step</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* ---------- Page 2: Tagging (Packed / Arrived) ---------- */
  function renderTaggingPage(orders) {
    if (orders.length === 0) {
      return `
        <div class="empty-state">
          <h3>No Orders to Update</h3>
          <p>Change your filter above to see Packed, Arrived, or New orders.</p>
        </div>
      `;
    }

    const cards = orders
      .map((o) => {
        const norm = normalizeTagStatus(o.status);
        const isPacked = norm === 'Packed' || norm === 'Arrived';
        const isArrived = norm === 'Arrived';
        const focused = state.selectedOrderId === o.orderId;

        return `
          <article class="panel-card admin-tag-card${focused ? ' is-focused' : ''}">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:1rem;">
              <div>
                <h3 style="font-family:var(--font-display); font-size:1.6rem;">
                  Order ${o.orderId} &mdash; ${o.customer?.name || 'Customer'}
                </h3>
                <p style="font-size:0.88rem; color:var(--color-muted); margin-top:0.2rem;">
                  ${o.customer?.city || 'Pakistan'} &middot; ${(o.items || []).reduce((s, i) => s + i.qty, 0)} item(s) &middot; <strong>${formatPKR(o.totals?.total || 0)}</strong>
                </p>
              </div>
              <span class="${getBadgeClass(o.status)}">${norm}</span>
            </div>

            <div class="tag-progress-bar" aria-label="Order progress">
              <div class="tag-step active">1. New Order Placed</div>
              <div class="tag-step${isPacked ? ' active' : ''}">2. Packed${o.packedAt ? ` &middot; ${formatDate(o.packedAt)}` : ''}</div>
              <div class="tag-step${isArrived ? ' active' : ''}">3. Arrived${o.arrivedAt ? ` &middot; ${formatDate(o.arrivedAt)}` : ''}</div>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:0.65rem; margin-top:1.25rem;">
              <button type="button" class="btn btn-sm ${norm === 'New Order' ? 'btn-primary' : 'btn-outline'}" data-tag-order="${o.orderId}" data-tag-value="New Order">
                New Order
              </button>
              <button type="button" class="btn btn-sm ${norm === 'Packed' ? 'btn-gold' : 'btn-outline'}" data-tag-order="${o.orderId}" data-tag-value="Packed">
                &#10003; Mark as Packed
              </button>
              <button type="button" class="btn btn-sm ${norm === 'Arrived' ? 'btn-primary' : 'btn-gold'}" data-tag-order="${o.orderId}" data-tag-value="Arrived">
                &#10003; Mark as Arrived
              </button>
              <a href="../track-order.html?order=${encodeURIComponent(o.orderId)}" class="btn btn-outline btn-sm" style="margin-left:auto;">
                Check Customer Tracking &rarr;
              </a>
            </div>
          </article>
        `;
      })
      .join('');

    return `<div style="display:grid; gap:1.25rem;">${cards}</div>`;
  }

  /* ---------- Page 3: Order Information (Name, Number, Address) ---------- */
  function renderInformationPage(orders) {
    if (orders.length === 0) {
      return `
        <div class="empty-state">
          <h3>No Customer Details Found</h3>
          <p>Customer name, phone number, and delivery address will appear here for each order.</p>
        </div>
      `;
    }

    const cards = orders
      .map((o) => {
        const norm = normalizeTagStatus(o.status);
        const c = o.customer || {};
        const focused = state.selectedOrderId === o.orderId;
        const itemsText = (o.items || [])
          .map((i) => `${i.qty}× ${i.name} (${i.size}, ${i.color})`)
          .join(' • ');

        return `
          <article class="panel-card admin-info-card${focused ? ' is-focused' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; padding-bottom:0.85rem; border-bottom:1px solid var(--border-subtle);">
              <h3 style="font-family:var(--font-display); font-size:1.55rem;">Order ${o.orderId}</h3>
              <span class="${getBadgeClass(o.status)}">${norm}</span>
            </div>

            <div class="info-kv-grid">
              <div>
                <span class="info-label">Customer Name</span>
                <strong class="info-value">${c.name || '—'}</strong>
              </div>
              <div>
                <span class="info-label">Phone Number</span>
                <strong class="info-value">
                  <a href="tel:${(c.phone || '').replace(/\s+/g, '')}" style="text-decoration:underline;">${c.phone || '—'}</a>
                </strong>
              </div>
              <div>
                <span class="info-label">City</span>
                <strong class="info-value">${c.city || '—'}</strong>
              </div>
              <div>
                <span class="info-label">Email</span>
                <strong class="info-value">${c.email || '—'}</strong>
              </div>
              <div style="grid-column:1 / -1;">
                <span class="info-label">Delivery Address</span>
                <strong class="info-value">${c.address || '—'}</strong>
              </div>
              <div style="grid-column:1 / -1;">
                <span class="info-label">Items &amp; Cash on Delivery Total</span>
                <p style="font-size:0.88rem; color:var(--color-charcoal); margin-top:0.25rem;">${itemsText || '—'}</p>
                <strong style="display:inline-block; margin-top:0.35rem; color:var(--color-gold-dark);">
                  Collect on Delivery: ${formatPKR(o.totals?.total || 0)}
                </strong>
              </div>
              ${
                c.notes
                  ? `<div style="grid-column:1 / -1;">
                       <span class="info-label">Customer Note</span>
                       <p style="font-size:0.86rem; color:var(--color-muted); margin-top:0.2rem;">${c.notes}</p>
                     </div>`
                  : ''
              }
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:0.65rem; margin-top:1.25rem;">
              <button type="button" class="btn btn-outline btn-sm" data-copy-slip="${o.orderId}">Copy Phone &amp; Address</button>
              <button type="button" class="btn btn-primary btn-sm" data-jump-page="tagging" data-focus-order="${o.orderId}">Mark Packed / Arrived</button>
            </div>
          </article>
        `;
      })
      .join('');

    return `<div class="admin-info-grid">${cards}</div>`;
  }

  /* ---------- Page 4: Stock & Sold Out Tracker ---------- */
  function renderStockPage(inventory) {
    const q = state.search.trim().toLowerCase();
    const filteredRows = inventory.rows.filter((r) => {
      const matchesType = state.stockFilter === 'all' || r.product.productType === state.stockFilter;
      const matchesQuery =
        !q ||
        r.product.name.toLowerCase().includes(q) ||
        r.product.productTypeLabel.toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });

    const summaryCardsHtml = inventory.summaryByType
      .map(
        (cat) => `
        <article class="stock-summary-card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h3>${cat.label} Stock</h3>
            <span class="badge ${cat.remaining === 0 ? 'badge-discount' : 'badge-best'}">${cat.soldPercent}% Sold</span>
          </div>
          <div class="stock-stats-pair">
            <div>
              <span>Total Stock</span>
              <strong>${cat.totalStock}</strong>
            </div>
            <div>
              <span>Sold Out</span>
              <strong style="color:var(--color-gold-dark);">${cat.soldQty}</strong>
            </div>
            <div>
              <span>Left in Stock</span>
              <strong style="color:${cat.remaining === 0 ? 'var(--color-danger)' : 'var(--color-success)'};">${cat.remaining}</strong>
            </div>
          </div>
          <div class="stock-meter" aria-label="${cat.label} sold percentage">
            <div class="stock-meter-fill" style="width:${cat.soldPercent}%;"></div>
          </div>
          <p style="font-size:0.82rem; color:var(--color-muted); margin-top:0.65rem;">
            ${cat.soldQty} ${cat.label.toLowerCase()} sold out of ${cat.totalStock} total &mdash; <strong>${cat.remaining}</strong> remaining.
          </p>
        </article>
      `
      )
      .join('');

    const tableRowsHtml = filteredRows
      .map((r) => {
        const p = r.product;
        let statusClass = 'status-arrived';
        let statusLabel = 'In Stock';
        if (r.remaining === 0) {
          statusClass = 'status-soldout';
          statusLabel = 'Sold Out';
        } else if (r.remaining <= 5) {
          statusClass = 'status-packed';
          statusLabel = 'Low Stock';
        }

        return `
          <tr>
            <td>
              <div style="display:flex; align-items:center; gap:0.85rem;">
                <img src="../${p.images[0]}" alt="${p.name}" style="width:46px; height:58px; object-fit:cover; background:var(--color-ivory); flex-shrink:0;">
                <div>
                  <strong>${p.name}</strong>
                  <span class="admin-subtext">${p.productTypeLabel} &middot; ${formatPKR(p.price)}</span>
                </div>
              </div>
            </td>
            <td>
              <div style="display:flex; align-items:center; gap:0.4rem;">
                <input type="number" min="0" max="9999" class="stock-input" data-stock-input="${p.id}" value="${r.totalStock}" aria-label="Total stock for ${p.name}">
                <button type="button" class="btn btn-outline btn-sm" data-save-stock="${p.id}">Save</button>
              </div>
            </td>
            <td>
              <strong style="font-size:1.05rem; color:var(--color-gold-dark);">${r.soldQty}</strong>
              <span class="admin-subtext">sold in orders</span>
            </td>
            <td>
              <strong style="font-size:1.05rem; color:${r.remaining === 0 ? 'var(--color-danger)' : 'var(--color-success)'};">${r.remaining}</strong>
              <span class="admin-subtext">available</span>
            </td>
            <td><span class="status-pill ${statusClass}">${statusLabel}</span></td>
            <td>
              <button type="button" class="btn btn-gold btn-sm" data-restock-ten="${p.id}">+10 Restock</button>
            </td>
          </tr>
        `;
      })
      .join('');

    return `
      <div class="admin-stock-summary-grid">${summaryCardsHtml}</div>

      <div class="panel-card" style="padding:0; overflow:hidden;">
        <div style="padding:1.15rem 1.35rem; border-bottom:1px solid var(--border-subtle); display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.75rem;">
          <div>
            <h3 style="font-family:var(--font-display); font-size:1.55rem;">Per-Product Stock &amp; Sold Out Breakdown</h3>
            <p style="font-size:0.84rem; color:var(--color-muted);">Sold counts update automatically from customer orders. Edit Total Stock or click +10 Restock anytime.</p>
          </div>
          <button type="button" id="admin-reset-stock-btn" class="btn btn-outline btn-sm">Reset Default Stock</button>
        </div>
        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Total Stock (Editable)</th>
                <th>Sold Out</th>
                <th>Left in Stock</th>
                <th>Availability</th>
                <th>Quick Restock</th>
              </tr>
            </thead>
            <tbody>${tableRowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderAdminApp() {
    const allOrders = readOrders();
    const inventory = getInventoryStats();
    renderMetrics(allOrders, inventory);

    // Sync active nav tab
    document.querySelectorAll('[data-admin-tab]').forEach((tab) => {
      const isCurrent = tab.dataset.adminTab === state.activePage;
      tab.classList.toggle('active', isCurrent);
      tab.setAttribute('aria-current', isCurrent ? 'page' : 'false');
    });

    const pageCopy = {
      orders: [
        '1. All Orders',
        'Every customer order in one simple list. Check items, total PKR, and jump to packing or delivery details.',
        'Click "Mark Packed / Arrived" to update order status, or "See Address" to view the customer phone & address.'
      ],
      tagging: [
        '2. Mark Orders Packed or Arrived',
        'Use one click to tag each order when it is packed at your hub or arrived at the customer doorstep.',
        'Updates made here automatically show up on the customer Track Order page.'
      ],
      information: [
        '3. Customer Name, Number & Address',
        'All contact details and delivery addresses ready for courier riders.',
        'Tap a phone number to call directly, or click "Copy Phone & Address" for your courier rider.'
      ],
      stock: [
        '4. Stock & Sold Out Tracker',
        'See how many Shirts, Hoodies, and Caps you have in stock, how many are sold out, and what is left.',
        'Sold numbers are calculated automatically from orders. Change any product\'s stock and click Save.'
      ]
    };

    const [heading, desc, tip] = pageCopy[state.activePage] || pageCopy.orders;
    const hEl = document.getElementById('admin-page-heading');
    const dEl = document.getElementById('admin-page-desc');
    const tipEl = document.getElementById('admin-helper-tip');
    if (hEl) hEl.textContent = heading;
    if (dEl) dEl.textContent = desc;
    if (tipEl) tipEl.textContent = tip;

    // Toggle filter dropdowns depending on page
    const statusFilterEl = document.getElementById('admin-status-filter');
    const stockFilterEl = document.getElementById('admin-stock-filter');
    if (statusFilterEl) statusFilterEl.style.display = state.activePage === 'stock' ? 'none' : '';
    if (stockFilterEl) stockFilterEl.style.display = state.activePage === 'stock' ? '' : 'none';

    const filtered = getFilteredOrders();
    const content = document.getElementById('admin-page-content');
    if (!content) return;

    if (state.activePage === 'tagging') {
      content.innerHTML = renderTaggingPage(filtered);
    } else if (state.activePage === 'information') {
      content.innerHTML = renderInformationPage(filtered);
    } else if (state.activePage === 'stock') {
      content.innerHTML = renderStockPage(inventory);
    } else {
      content.innerHTML = renderOrdersPage(filtered);
    }

    // Bind order tagging actions
    content.querySelectorAll('[data-tag-order]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateOrderTag(btn.dataset.tagOrder, btn.dataset.tagValue);
      });
    });

    content.querySelectorAll('[data-jump-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activePage = btn.dataset.jumpPage;
        state.selectedOrderId = btn.dataset.focusOrder || null;
        window.location.hash = state.activePage;
        renderAdminApp();
      });
    });

    content.querySelectorAll('[data-copy-slip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const order = readOrders().find((o) => o.orderId === btn.dataset.copySlip);
        if (!order) return;
        const c = order.customer || {};
        const slip = [
          `A&F MART DELIVERY DETAILS`,
          `Order: ${order.orderId} (${normalizeTagStatus(order.status)})`,
          `Name: ${c.name || ''}`,
          `Phone: ${c.phone || ''}`,
          `City: ${c.city || ''}`,
          `Address: ${c.address || ''}`,
          `Cash to Collect: ${formatPKR(order.totals?.total || 0)}`
        ].join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(slip).then(() => notify(`Copied phone & address for ${order.orderId}.`));
        } else {
          notify(`Details ready for ${order.orderId}.`);
        }
      });
    });

    // Bind stock actions
    content.querySelectorAll('[data-save-stock]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.saveStock;
        const input = content.querySelector(`[data-stock-input="${id}"]`);
        const nextVal = Math.max(0, parseInt(input ? input.value : '0', 10) || 0);
        const map = readStockMap();
        map[id] = nextVal;
        saveStockMap(map);
        notify('Stock updated.');
        renderAdminApp();
      });
    });

    content.querySelectorAll('[data-restock-ten]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.restockTen;
        const map = readStockMap();
        map[id] = (Number(map[id]) || 0) + 10;
        saveStockMap(map);
        notify('Added +10 units to stock.');
        renderAdminApp();
      });
    });

    const resetStockBtn = document.getElementById('admin-reset-stock-btn');
    if (resetStockBtn) {
      resetStockBtn.addEventListener('click', () => {
        localStorage.removeItem(STOCK_STORAGE_KEY);
        readStockMap();
        notify('Default stock counts restored.');
        renderAdminApp();
      });
    }
  }

  function initAdminPanel() {
    const root = document.getElementById('admin-pannel-root');
    if (!root) return;

    const hashPage = window.location.hash.replace('#', '').toLowerCase();
    if (['orders', 'tagging', 'information', 'stock'].includes(hashPage)) {
      state.activePage = hashPage;
    }

    document.querySelectorAll('[data-admin-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.activePage = tab.dataset.adminTab;
        state.selectedOrderId = null;
        window.location.hash = state.activePage;
        renderAdminApp();
      });
    });

    const searchInput = document.getElementById('admin-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        renderAdminApp();
      });
    }

    const statusSelect = document.getElementById('admin-status-filter');
    if (statusSelect) {
      statusSelect.addEventListener('change', (e) => {
        state.statusFilter = e.target.value;
        renderAdminApp();
      });
    }

    const stockSelect = document.getElementById('admin-stock-filter');
    if (stockSelect) {
      stockSelect.addEventListener('change', (e) => {
        state.stockFilter = e.target.value;
        renderAdminApp();
      });
    }

    const resetSeedBtn = document.getElementById('admin-reset-demo-btn');
    if (resetSeedBtn) {
      resetSeedBtn.addEventListener('click', () => {
        saveOrders(DEFAULT_SEED_ORDERS);
        state.search = '';
        state.statusFilter = 'all';
        if (searchInput) searchInput.value = '';
        if (statusSelect) statusSelect.value = 'all';
        notify('Sample Pakistani orders loaded.');
        renderAdminApp();
      });
    }

    window.addEventListener('hashchange', () => {
      const next = window.location.hash.replace('#', '').toLowerCase();
      if (['orders', 'tagging', 'information', 'stock'].includes(next) && next !== state.activePage) {
        state.activePage = next;
        renderAdminApp();
      }
    });

    renderAdminApp();
  }

  document.addEventListener('DOMContentLoaded', initAdminPanel);
})(window, document);
