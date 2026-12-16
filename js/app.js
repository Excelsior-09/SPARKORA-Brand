(function () {
  'use strict';

  const DEFAULT_CONFIG = JSON.parse(JSON.stringify(window.SPARKORA_CONFIG));
  const STORAGE_KEYS = {
    CART: 'sparkora_cart_v3',
    DISCOUNT: 'sparkora_discount_v3',
    REVIEWS: 'sparkora_genuine_reviews_v2',
    ORDERS: 'sparkora_orders_v2',
    CONFIG_OVERRIDE: 'sparkora_config_override_v3'
  };

  let config = loadMergedConfig();

  const state = {
    activeImageIndex: 0,
    selectedVariantId: config.product.variants[0].id,
    selectedBundleId: config.pricing.defaultBundleId || 'buy2',
    bundleBottleShades: [],
    cart: loadJSON(STORAGE_KEYS.CART, []),
    appliedDiscountCode: loadJSON(STORAGE_KEYS.DISCOUNT, null),
    userReviews: loadJSON(STORAGE_KEYS.REVIEWS, []),
    orders: loadJSON(STORAGE_KEYS.ORDERS, []),
    reviewsPage: 1,
    reviewsPerPage: 3
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadMergedConfig() {
    const base = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    const override = loadJSON(STORAGE_KEYS.CONFIG_OVERRIDE, null);
    if (!override) return base;
    if (typeof override.doubleDiscount === 'number') {
      const b2 = base.pricing.bundles.find((b) => b.id === 'buy2');
      if (b2) b2.bundleDiscountPercent = override.doubleDiscount;
    }
    if (typeof override.tripleDiscount === 'number') {
      const b3 = base.pricing.bundles.find((b) => b.id === 'buy3');
      if (b3) b3.bundleDiscountPercent = override.tripleDiscount;
    }
    if (override.freeShippingThreshold === null || typeof override.freeShippingThreshold === 'number') {
      base.shipping.freeShippingThreshold = override.freeShippingThreshold;
    }
    if (typeof override.standardShippingCost === 'number') {
      base.shipping.standardShippingCost = override.standardShippingCost;
    }
    return base;
  }

  function formatMoney(amount) {
    const sym = config.brand.currencySymbol || '$';
    return `${sym}${Number(amount).toFixed(2)}`;
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getSelectedVariant() {
    return (
      config.product.variants.find((v) => v.id === state.selectedVariantId) ||
      config.product.variants[0]
    );
  }

  function getSelectedBundle() {
    return (
      config.pricing.bundles.find((b) => b.id === state.selectedBundleId) ||
      config.pricing.bundles[0]
    );
  }

  function computeBundlePricing(bundle) {

    const regularTotal =
      typeof bundle.originalPrice === 'number'
        ? bundle.originalPrice
        : +(config.pricing.unitPrice * bundle.quantity).toFixed(2);
    const sellingTotal =
      typeof bundle.bundlePrice === 'number' ? bundle.bundlePrice : regularTotal;
    const hasDiscount = sellingTotal < regularTotal;
    const savingsAmount =
      typeof bundle.savingsAmount === 'number'
        ? bundle.savingsAmount
        : Math.max(0, +(regularTotal - sellingTotal).toFixed(2));
    const perBottlePrice =
      typeof bundle.perBottlePrice === 'number'
        ? bundle.perBottlePrice
        : +(sellingTotal / bundle.quantity).toFixed(2);
    return {
      regularTotal,
      sellingTotal,
      compareTotal: hasDiscount ? regularTotal : null,
      savingsAmount,
      discountBadge: bundle.discountBadge || null,
      perBottlePrice
    };
  }

  function syncBundleShadesLength() {
    const bundle = getSelectedBundle();
    const qty = bundle.quantity;
    const next = [];
    for (let i = 0; i < qty; i++) {
      next.push(state.bundleBottleShades[i] || state.selectedVariantId);
    }
    state.bundleBottleShades = next;
  }

  const PAYMENT_SVGS = {
    'Visa': `<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="63" height="39" rx="5.5" fill="#FFFFFF" stroke="#E5E7EB"/><text x="32" y="25" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="900" font-style="italic" fill="#1A1F71">VISA</text></svg>`,
    'Mastercard': `<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="63" height="39" rx="5.5" fill="#FFFFFF" stroke="#E5E7EB"/><circle cx="26" cy="20" r="9.5" fill="#EB001B"/><circle cx="38" cy="20" r="9.5" fill="#F79E1B" fill-opacity="0.9"/></svg>`,
    'Maestro': `<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="63" height="39" rx="5.5" fill="#FFFFFF" stroke="#E5E7EB"/><circle cx="26" cy="20" r="9.5" fill="#EB001B"/><circle cx="38" cy="20" r="9.5" fill="#0099DF" fill-opacity="0.9"/></svg>`,
    'American Express': `<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="63" height="39" rx="5.5" fill="#FFFFFF" stroke="#E5E7EB"/><rect x="8" y="6" width="48" height="28" rx="3" fill="#006FCF"/><text x="32" y="19" text-anchor="middle" font-family="Arial,sans-serif" font-size="9.5" font-weight="800" fill="#FFFFFF">AM</text><text x="32" y="29" text-anchor="middle" font-family="Arial,sans-serif" font-size="9.5" font-weight="800" fill="#FFFFFF">EX</text></svg>`,
    'Discover': `<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="63" height="39" rx="5.5" fill="#FFFFFF" stroke="#E5E7EB"/><text x="32" y="21" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.5" font-weight="800" fill="#231F20">DISCOVER</text><path d="M20 33 Q42 33 56 24 L56 34 Z" fill="#F47216"/></svg>`,
    'JCB': `<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="63" height="39" rx="5.5" fill="#FFFFFF" stroke="#E5E7EB"/><rect x="16" y="9" width="10" height="22" rx="2" fill="#0E4C96"/><rect x="27" y="9" width="10" height="22" rx="2" fill="#D50032"/><rect x="38" y="9" width="10" height="22" rx="2" fill="#007A3D"/><text x="32" y="23" text-anchor="middle" font-family="Arial,sans-serif" font-size="9" font-weight="800" fill="#FFFFFF">JCB</text></svg>`,
    'Diners Club': `<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="63" height="39" rx="5.5" fill="#FFFFFF" stroke="#E5E7EB"/><circle cx="32" cy="20" r="10.5" fill="#0079BE"/><circle cx="32" cy="20" r="7.5" fill="#FFFFFF"/><rect x="30.5" y="12" width="3" height="16" fill="#0079BE"/></svg>`,
    'UnionPay': `<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="63" height="39" rx="5.5" fill="#FFFFFF" stroke="#E5E7EB"/><rect x="14" y="9" width="13" height="22" rx="2" fill="#E21836"/><rect x="25" y="9" width="13" height="22" rx="2" fill="#00447C"/><rect x="36" y="9" width="13" height="22" rx="2" fill="#007B84"/><text x="32" y="22" text-anchor="middle" font-family="Arial,sans-serif" font-size="7.2" font-weight="800" fill="#FFFFFF">UnionPay</text></svg>`,
    'Apple Pay': `<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="63" height="39" rx="5.5" fill="#FFFFFF" stroke="#E5E7EB"/><path d="M21.2 14.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2zm.9 1.4c-1.4-.1-2.6.8-3.3.8-.7 0-1.7-.7-2.8-.7-1.4 0-2.8.8-3.5 2.1-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.3-.9-2.3-3.5 0-2.2 1.8-3.2 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7z" fill="#171421"/><text x="39" y="25" text-anchor="middle" font-family="Arial,sans-serif" font-size="11.5" font-weight="700" fill="#171421">Pay</text></svg>`,
    'Google Pay': `<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="63" height="39" rx="5.5" fill="#FFFFFF" stroke="#E5E7EB"/><text x="32" y="24" text-anchor="middle" font-family="Arial,sans-serif" font-size="11.5" font-weight="700"><tspan fill="#4285F4">G</tspan><tspan fill="#5F6368"> Pay</tspan></text></svg>`
  };

  function renderPaymentIcon(name) {
    const svg =
      PAYMENT_SVGS[name] ||
      `<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="40" rx="6" fill="#FFFFFF" stroke="#E2DCEB"/><text x="32" y="24" text-anchor="middle" font-family="Arial,sans-serif" font-size="9.5" font-weight="700" fill="#171421">${escapeHTML(name)}</text></svg>`;
    return `<div class="sparkora-payment-icon-item" role="img" aria-label="${escapeHTML(name)}" title="${escapeHTML(name)}">${svg}</div>`;
  }

  function summarizeShades(shadesArr) {
    const counts = {};
    shadesArr.forEach((id) => {
      const v = config.product.variants.find((item) => item.id === id);
      const name = v ? v.name : id;
      counts[name] = (counts[name] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => `${count} × ${name}`)
      .join(' + ');
  }

  /* ========================================================================
     1. ANNOUNCEMENT BAR & STICKY HEADER
     ======================================================================== */
  function initAnnouncementAndHeader() {
    const bar = document.getElementById('announcement-bar');
    const textEl = document.getElementById('announcement-text');
    const ann = config.brand.announcement;

    if (!ann || !ann.enabled) {
      bar.hidden = true;
    } else {
      bar.hidden = false;
      textEl.textContent = ann.text;
    }

    const header = document.getElementById('site-header');
    window.addEventListener(
      'scroll',
      () => {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      },
      { passive: true }
    );
  }

  /* ========================================================================
     2. MOBILE NAVIGATION DRAWER
     ======================================================================== */
  function initMobileNav() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-nav-drawer');
    const backdrop = document.getElementById('mobile-nav-backdrop');

    function openMenu() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      backdrop.hidden = false;
    }

    function closeMenu() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      backdrop.hidden = true;
    }

    toggleBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', closeMenu);
    drawer.querySelectorAll('a, button[data-open-modal]').forEach((el) => {
      el.addEventListener('click', closeMenu);
    });
  }

  /* ========================================================================
     3. PRODUCT IMAGE GALLERY ONLY (3 IMAGES, NO VIDEOS)
     ======================================================================== */
  function initGallery() {
    const stage = document.getElementById('gallery-stage');
    const thumbsWrap = document.getElementById('gallery-thumbs');
    const counterEl = document.getElementById('gallery-counter');
    const zoomBtn = document.getElementById('gallery-zoom-btn');
    const mainFrame = document.getElementById('gallery-main-frame');
    const images = config.product.galleryImages;

    thumbsWrap.innerHTML = images
      .map((item, idx) => {
        const activeClass = idx === state.activeImageIndex ? 'is-active' : '';
        return `
          <button type="button" class="thumb-btn ${activeClass}" data-img-idx="${idx}" aria-label="View ${escapeHTML(item.label)}">
            <img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.alt)}" loading="lazy" />
          </button>
        `;
      })
      .join('');

    thumbsWrap.querySelectorAll('.thumb-btn').forEach((btn) => {
      btn.addEventListener('click', () => setActiveImage(Number(btn.dataset.imgIdx)));
    });

    function setActiveImage(index) {
      state.activeImageIndex = (index + images.length) % images.length;
      const item = images[state.activeImageIndex];
      counterEl.textContent = `${state.activeImageIndex + 1} / ${images.length}`;
      stage.innerHTML = `<img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.alt)}" />`;
      stage.querySelector('img').addEventListener('click', () => openLightbox(item.src, item.alt));

      thumbsWrap.querySelectorAll('.thumb-btn').forEach((btn, i) => {
        btn.classList.toggle('is-active', i === state.activeImageIndex);
      });
    }

    document.getElementById('gallery-prev').addEventListener('click', () => {
      setActiveImage(state.activeImageIndex - 1);
    });
    document.getElementById('gallery-next').addEventListener('click', () => {
      setActiveImage(state.activeImageIndex + 1);
    });
    zoomBtn.addEventListener('click', () => {
      const item = images[state.activeImageIndex];
      openLightbox(item.src, item.alt);
    });

    // Mobile touch swipe
    let touchStartX = 0;
    mainFrame.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    mainFrame.addEventListener(
      'touchend',
      (e) => {
        const diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 45) {
          setActiveImage(diff < 0 ? state.activeImageIndex + 1 : state.activeImageIndex - 1);
        }
      },
      { passive: true }
    );

    setActiveImage(0);
  }

  function openLightbox(src, alt) {
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    img.src = src;
    img.alt = alt;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
  }

  /* ========================================================================
     4. VARIANT, BUNDLE & PRICING ENGINE
     ======================================================================== */
  function renderVariants() {
    const grid = document.getElementById('variant-selector-grid');
    const selectedLabel = document.getElementById('selected-variant-label');
    const inventoryEl = document.getElementById('variant-inventory-status');
    const activeVariant = getSelectedVariant();

    selectedLabel.textContent = activeVariant.name;
    if (typeof activeVariant.stockCount === 'number') {
      inventoryEl.textContent =
        activeVariant.stockCount > 0 ? `${activeVariant.stockCount} in stock` : 'Out of stock';
    } else {
      inventoryEl.textContent = activeVariant.inStock ? 'In Stock' : 'Out of Stock';
    }

    grid.innerHTML = config.product.variants
      .map((v) => {
        const isSelected = v.id === state.selectedVariantId;
        return `
          <button
            type="button"
            class="variant-card ${isSelected ? 'is-selected' : ''}"
            data-variant-id="${escapeHTML(v.id)}"
            role="radio"
            aria-checked="${isSelected}"
          >
            <img src="${escapeHTML(v.image)}" alt="${escapeHTML(v.name)}" class="variant-thumb" />
            <div class="variant-meta">
              <div class="variant-name-row">
                <span class="variant-swatch" style="background: ${v.swatchColor};"></span>
                <span>${escapeHTML(v.name)}</span>
              </div>
              <span class="variant-desc">${escapeHTML(v.label)}</span>
            </div>
          </button>
        `;
      })
      .join('');

    grid.querySelectorAll('.variant-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedVariantId = btn.dataset.variantId;
        if (state.bundleBottleShades.length > 0) {
          state.bundleBottleShades[0] = state.selectedVariantId;
        }
        renderVariants();
        renderBundles();
        updatePurchaseUI();
      });
    });
  }

  function renderBundles() {
    syncBundleShadesLength();
    const list = document.getElementById('bundle-selector-list');
    const activeVariant = getSelectedVariant();

    list.innerHTML = config.pricing.bundles
      .map((bundle) => {
        const isSelected = bundle.id === state.selectedBundleId;
        const priceInfo = computeBundlePricing(bundle);
        const badgeHtml = bundle.badge
          ? `<span class="bundle-badge ${bundle.id === 'buy3' ? 'bundle-badge-value' : ''}">${escapeHTML(bundle.badge)}</span>`
          : '';
        const discountPillHtml = priceInfo.discountBadge
          ? `<span class="bundle-discount-pill">${escapeHTML(priceInfo.discountBadge)}</span>`
          : '';
        const compareHtml = priceInfo.compareTotal
          ? `<span class="bundle-compare">${formatMoney(priceInfo.compareTotal)}</span>`
          : '';
        const savingsHtml =
          priceInfo.savingsAmount > 0
            ? `<span class="bundle-savings">Save ${formatMoney(priceInfo.savingsAmount)} • ${formatMoney(priceInfo.perBottlePrice)}/bottle</span>`
            : `<span class="bundle-per-bottle">${formatMoney(priceInfo.perBottlePrice)}/bottle</span>`;

        let shadePickersHtml = '';
        if (isSelected && bundle.quantity > 1) {
          const rows = state.bundleBottleShades
            .map((chosenId, idx) => {
              const pills = config.product.variants
                .map((v) => {
                  const active = v.id === chosenId ? 'is-active' : '';
                  return `
                    <button
                      type="button"
                      class="shade-pill-btn ${active}"
                      data-bottle-idx="${idx}"
                      data-shade-id="${escapeHTML(v.id)}"
                    >
                      <span class="variant-swatch" style="background:${v.swatchColor}; width:10px; height:10px;"></span>
                      ${escapeHTML(v.name)}
                    </button>
                  `;
                })
                .join('');
              return `
                <div class="bottle-shade-row">
                  <span class="bottle-label">Bottle ${idx + 1}</span>
                  <div class="bottle-shade-pills">${pills}</div>
                </div>
              `;
            })
            .join('');
          shadePickersHtml = `<div class="bundle-shades-wrap">${rows}</div>`;
        }

        return `
          <div
            class="bundle-card ${isSelected ? 'is-selected' : ''}"
            data-bundle-id="${escapeHTML(bundle.id)}"
            role="radio"
            aria-checked="${isSelected}"
            tabindex="0"
          >
            ${badgeHtml}
            <div class="bundle-top-row">
              <div class="bundle-radio-wrap">
                <span class="bundle-radio-dot" aria-hidden="true"></span>
                <img src="${escapeHTML(activeVariant.image)}" alt="" class="bundle-thumb-sm" />
                <div>
                  <div class="bundle-title-row">
                    <span class="bundle-title">${escapeHTML(bundle.name)}</span>
                    ${discountPillHtml}
                  </div>
                  <div class="bundle-sub">${escapeHTML(bundle.subtitle)}</div>
                </div>
              </div>
              <div class="bundle-price-col">
                <div>
                  <span class="bundle-price">${formatMoney(priceInfo.sellingTotal)}</span>
                  ${compareHtml}
                </div>
                ${savingsHtml}
              </div>
            </div>
            ${shadePickersHtml}
          </div>
        `;
      })
      .join('');

    list.querySelectorAll('.bundle-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.shade-pill-btn')) return;
        state.selectedBundleId = card.dataset.bundleId;
        syncBundleShadesLength();
        renderBundles();
        updatePurchaseUI();
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          state.selectedBundleId = card.dataset.bundleId;
          syncBundleShadesLength();
          renderBundles();
          updatePurchaseUI();
        }
      });
    });

    list.querySelectorAll('.shade-pill-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const bottleIdx = Number(btn.dataset.bottleIdx);
        const shadeId = btn.dataset.shadeId;
        state.bundleBottleShades[bottleIdx] = shadeId;
        if (bottleIdx === 0) {
          state.selectedVariantId = shadeId;
          renderVariants();
        }
        renderBundles();
        updatePurchaseUI();
      });
    });
  }

  function updatePurchaseUI() {
    const bundle = getSelectedBundle();
    const priceInfo = computeBundlePricing(bundle);
    const variant = getSelectedVariant();

    // Fixed single-bottle price is always $34.99 USD; bundle CTA reflects selected bundle total
    document.getElementById('main-price-current').textContent = formatMoney(config.pricing.unitPrice);
    const compareEl = document.getElementById('main-price-compare');
    const badgeEl = document.getElementById('main-price-badge');
    if (config.pricing.compareAtUnitPrice && config.pricing.compareAtUnitPrice > config.pricing.unitPrice) {
      const pct = Math.round(
        ((config.pricing.compareAtUnitPrice - config.pricing.unitPrice) /
          config.pricing.compareAtUnitPrice) *
        100
      );
      compareEl.textContent = formatMoney(config.pricing.compareAtUnitPrice);
      compareEl.hidden = false;
      badgeEl.textContent = `SAVE ${pct}%`;
      badgeEl.hidden = false;
    } else {
      compareEl.hidden = true;
      badgeEl.hidden = true;
    }

    document.getElementById('atc-btn-price').textContent = formatMoney(priceInfo.sellingTotal);

    // Sticky bar sync
    const shadeCounts = summarizeShades(state.bundleBottleShades);
    document.getElementById('sticky-atc-thumb').src = variant.image;
    document.getElementById('sticky-atc-variant').textContent = `${shadeCounts}`;
    document.getElementById('sticky-atc-price').textContent = formatMoney(priceInfo.sellingTotal);

    // Shipping & Delivery Meta
    const shipNote = document.getElementById('shipping-threshold-note');
    const shipText = document.getElementById('shipping-threshold-text');
    if (typeof config.shipping.freeShippingThreshold === 'number') {
      shipNote.hidden = false;
      shipText.textContent =
        config.shipping.freeShippingThreshold === 0
          ? 'Free shipping on all orders'
          : `Free shipping on orders over ${formatMoney(config.shipping.freeShippingThreshold)}`;
    } else {
      shipNote.hidden = true;
    }

    const delNote = document.getElementById('delivery-estimate-note');
    const delText = document.getElementById('delivery-estimate-text');
    if (config.shipping.estimatedDelivery) {
      delNote.hidden = false;
      delText.textContent = `Estimated delivery: ${config.shipping.estimatedDelivery}`;
    } else {
      delNote.hidden = true;
    }

    // Payment Method SVG Icons (shown inside the Cart Drawer after Add to Cart)
    const cartBadgesEl = document.getElementById('cart-payment-badges');
    if (cartBadgesEl) {
      cartBadgesEl.innerHTML = config.paymentMethods
        .map((m) => renderPaymentIcon(m))
        .join('');
    }

    // Free Gifts Section (Hidden unless configured)
    const giftSection = document.getElementById('free-gift-section');
    const giftList = document.getElementById('free-gift-list');
    if (Array.isArray(config.gifts) && config.gifts.length > 0) {
      giftSection.hidden = false;
      giftList.innerHTML = config.gifts
        .map(
          (g) => `
        <div class="free-gift-item">
          <img src="${escapeHTML(g.image)}" alt="${escapeHTML(g.name)}" class="free-gift-img" />
          <div>
            <strong>${escapeHTML(g.name)}</strong>
            <div class="bundle-sub">${escapeHTML(g.description || '')}</div>
          </div>
          <span>${g.value ? `FREE (${formatMoney(g.value)} value)` : 'FREE'}</span>
        </div>
      `
        )
        .join('');
    } else {
      giftSection.hidden = true;
    }
  }

  /* ========================================================================
     5. SHOPPING CART & DRAWER
     ======================================================================== */
  let reservationIntervalId = null;
  let reservationSecondsLeft = 300;

  function formatTimer(secs) {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startOrderReservationTimer() {
    reservationSecondsLeft = 300; // 5:00
    const timerEl = document.getElementById('cart-reservation-timer');
    if (timerEl) timerEl.textContent = formatTimer(reservationSecondsLeft);
    if (reservationIntervalId) clearInterval(reservationIntervalId);
    reservationIntervalId = setInterval(() => {
      if (reservationSecondsLeft > 0) {
        reservationSecondsLeft -= 1;
        if (timerEl) timerEl.textContent = formatTimer(reservationSecondsLeft);
      } else {
        clearInterval(reservationIntervalId);
        reservationIntervalId = null;
      }
    }, 1000);
  }

  let isAddingToCart = false;

  function addCurrentSelectionToCart() {
    if (isAddingToCart) return;
    const bundle = getSelectedBundle();
    const variant = getSelectedVariant();
    if (!variant.inStock) {
      alert('This shade is currently out of stock.');
      return;
    }
    isAddingToCart = true;
    setTimeout(() => {
      isAddingToCart = false;
    }, 350);
    syncBundleShadesLength();
    const priceInfo = computeBundlePricing(bundle);
    // Keep exact unrounded per-bottle float so 2*32.495 === 64.99 and 3*29.99666... === 89.99
    const perBottleSelling = priceInfo.sellingTotal / bundle.quantity;
    const regularBottlePrice = config.pricing.unitPrice;

    // Group selected shades in this pack so each shade is added with its exact bottle quantity
    const shadeCounts = {};
    state.bundleBottleShades.forEach((shadeId) => {
      shadeCounts[shadeId] = (shadeCounts[shadeId] || 0) + 1;
    });

    // Replace cart with the selected bundle (only 3 fixed bundle options allowed)
    state.cart = [];
    Object.entries(shadeCounts).forEach(([shadeId, qtyToAdd]) => {
      const shadeVariant =
        config.product.variants.find((v) => v.id === shadeId) || variant;
      const itemKey = `${shadeId}__${bundle.id}`;
      state.cart.push({
        key: itemKey,
        productName: config.product.name,
        bundleId: bundle.id,
        bundleName: bundle.name,
        shadeId,
        shadeSummary: shadeVariant.name,
        image: shadeVariant.image,
        regularPrice: regularBottlePrice,
        unitPrice: perBottleSelling,
        quantity: qtyToAdd
      });
    });

    saveJSON(STORAGE_KEYS.CART, state.cart);
    startOrderReservationTimer();
    renderCart();
    openCartDrawer();
  }

  function openCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-backdrop');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.getElementById('header-cart-btn').setAttribute('aria-expanded', 'true');
    backdrop.hidden = false;
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-backdrop');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.getElementById('header-cart-btn').setAttribute('aria-expanded', 'false');
    backdrop.hidden = true;
  }

  function computeCartTotals() {
    const regularSubtotal = state.cart.reduce(
      (sum, item) => sum + (item.regularPrice || item.unitPrice) * item.quantity,
      0
    );
    const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const bundleSavings = Math.max(0, +(regularSubtotal - subtotal).toFixed(2));

    let promoDiscount = 0;
    let discountLabel = '';
    if (state.appliedDiscountCode && config.discountCodes[state.appliedDiscountCode]) {
      const rule = config.discountCodes[state.appliedDiscountCode];
      discountLabel = `Promo (${state.appliedDiscountCode} — ${rule.label})`;
      if (rule.type === 'percent') {
        promoDiscount = +(subtotal * (rule.value / 100)).toFixed(2);
      } else if (rule.type === 'fixed') {
        promoDiscount = Math.min(subtotal, rule.value);
      }
    }

    const afterDiscount = Math.max(0, +(subtotal - promoDiscount).toFixed(2));
    const threshold = config.shipping.freeShippingThreshold;
    const freeShippingUnlocked =
      typeof threshold === 'number' && afterDiscount >= threshold && state.cart.length > 0;
    const shippingCost =
      state.cart.length === 0
        ? 0
        : freeShippingUnlocked
          ? 0
          : config.shipping.standardShippingCost || 0;

    const total = +(afterDiscount + shippingCost).toFixed(2);
    return {
      regularSubtotal: +regularSubtotal.toFixed(2),
      subtotal: +subtotal.toFixed(2),
      bundleSavings,
      promoDiscount,
      discountLabel,
      freeShippingUnlocked,
      shippingCost,
      total
    };
  }

  function renderCart() {
    const totalQty = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('header-cart-count').textContent = totalQty;
    document.getElementById('cart-drawer-count').textContent = `(${totalQty})`;

    const resBar = document.getElementById('cart-reservation-bar');
    if (resBar) {
      resBar.hidden = totalQty === 0;
      if (totalQty > 0 && !reservationIntervalId && reservationSecondsLeft === 300) {
        startOrderReservationTimer();
      }
    }

    const itemsList = document.getElementById('cart-items-list');
    const checkoutBtn = document.getElementById('cart-checkout-btn');

    if (state.cart.length === 0) {
      itemsList.innerHTML = `
        <div class="cart-empty">
          <p>Your SPARKORA cart is currently empty.</p>
          <button type="button" class="btn-primary-sm" id="cart-empty-shop-btn">Shop Shimmer Glitter Spray</button>
        </div>
      `;
      const shopBtn = document.getElementById('cart-empty-shop-btn');
      if (shopBtn) shopBtn.addEventListener('click', closeCartDrawer);
      checkoutBtn.disabled = true;
    } else {
      checkoutBtn.disabled = false;
      itemsList.innerHTML = state.cart
        .map(
          (item, idx) => `
        <div class="cart-item">
          <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.productName)}" class="cart-item-img" />
          <div>
            <div class="cart-item-top">
              <h3 class="cart-item-name">${escapeHTML(item.productName)}</h3>
              <button type="button" class="cart-item-remove" data-remove-idx="${idx}">Remove</button>
            </div>
            <p class="cart-item-variant">Shade: ${escapeHTML(item.shadeSummary)} • ${escapeHTML(item.bundleName)}</p>
            <div class="cart-item-bottom">
              <span class="cart-item-qty">Qty: ${item.quantity}</span>
              <span class="cart-item-price">${formatMoney(item.unitPrice * item.quantity)}</span>
            </div>
          </div>
        </div>
      `
        )
        .join('');

      itemsList.querySelectorAll('[data-remove-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.cart.splice(Number(btn.dataset.removeIdx), 1);
          saveJSON(STORAGE_KEYS.CART, state.cart);
          renderCart();
        });
      });
    }

    // Free shipping progress bar
    const totals = computeCartTotals();
    const shipBar = document.getElementById('cart-shipping-bar');
    const shipMsg = document.getElementById('cart-shipping-message');
    const shipFill = document.getElementById('cart-shipping-fill');
    const threshold = config.shipping.freeShippingThreshold;

    if (typeof threshold === 'number' && threshold >= 0) {
      shipBar.hidden = false;
      if (threshold === 0) {
        shipFill.style.width = '100%';
        shipMsg.textContent = 'FREE SHIPPING ON ALL ORDERS ✨';
      } else {
        const netSubtotal = Math.max(0, totals.subtotal - totals.promoDiscount);
        const pct = Math.min(100, Math.round((netSubtotal / threshold) * 100));
        shipFill.style.width = `${pct}%`;
        if (totals.freeShippingUnlocked) {
          shipMsg.textContent = 'FREE SHIPPING UNLOCKED ✨';
        } else {
          const remaining = Math.max(0, threshold - netSubtotal);
          shipMsg.textContent = `ADD ${formatMoney(remaining)} MORE TO UNLOCK FREE SHIPPING`;
        }
      }
    } else {
      shipBar.hidden = true;
    }

    // Upsells (Hidden when empty)
    const upsellSec = document.getElementById('cart-upsells-section');
    upsellSec.hidden = !(Array.isArray(config.upsells) && config.upsells.length > 0);

    // Order summary
    document.getElementById('cart-subtotal-val').textContent = formatMoney(totals.regularSubtotal);

    const bundleDiscRow = document.getElementById('cart-bundle-discount-row');
    if (totals.bundleSavings > 0) {
      bundleDiscRow.hidden = false;
      document.getElementById('cart-bundle-discount-val').textContent = `-${formatMoney(totals.bundleSavings)}`;
    } else {
      bundleDiscRow.hidden = true;
    }

    const promoRow = document.getElementById('cart-discount-row');
    if (totals.promoDiscount > 0) {
      promoRow.hidden = false;
      document.getElementById('cart-discount-label').textContent = totals.discountLabel;
      document.getElementById('cart-discount-val').textContent = `-${formatMoney(totals.promoDiscount)}`;
    } else {
      promoRow.hidden = true;
    }

    document.getElementById('cart-shipping-val').textContent =
      state.cart.length === 0
        ? '—'
        : totals.shippingCost === 0
          ? 'FREE'
          : formatMoney(totals.shippingCost);
    document.getElementById('cart-total-val').textContent = formatMoney(totals.total);

    const estEl = document.getElementById('cart-delivery-estimate');
    if (config.shipping.estimatedDelivery && state.cart.length > 0) {
      estEl.hidden = false;
      estEl.textContent = `Estimated delivery: ${config.shipping.estimatedDelivery}`;
    } else {
      estEl.hidden = true;
    }
  }

  function initCartEvents() {
    document.getElementById('header-cart-btn').addEventListener('click', openCartDrawer);
    document.getElementById('cart-close-btn').addEventListener('click', closeCartDrawer);
    document.getElementById('cart-backdrop').addEventListener('click', closeCartDrawer);

    document.getElementById('main-add-to-cart-btn').addEventListener('click', addCurrentSelectionToCart);
    document.getElementById('sticky-add-to-cart-btn').addEventListener('click', addCurrentSelectionToCart);

    const discToggle = document.getElementById('discount-accordion-toggle');
    const discPanel = document.getElementById('discount-accordion-panel');
    const discArrow = document.getElementById('discount-accordion-arrow');
    discToggle.addEventListener('click', () => {
      const expanded = discToggle.getAttribute('aria-expanded') === 'true';
      discToggle.setAttribute('aria-expanded', String(!expanded));
      discPanel.hidden = expanded;
      discArrow.textContent = expanded ? '+' : '−';
    });

    document.getElementById('discount-code-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('discount-code-input');
      const feedback = document.getElementById('discount-feedback');
      const code = input.value.trim().toUpperCase();
      if (code && config.discountCodes[code]) {
        state.appliedDiscountCode = code;
        saveJSON(STORAGE_KEYS.DISCOUNT, code);
        feedback.textContent = `Applied ${code} (${config.discountCodes[code].label})`;
        feedback.style.color = 'var(--success)';
        renderCart();
      } else {
        state.appliedDiscountCode = null;
        saveJSON(STORAGE_KEYS.DISCOUNT, null);
        feedback.textContent = 'Invalid or expired discount code.';
        feedback.style.color = '#C62828';
        renderCart();
      }
    });

    document.getElementById('cart-checkout-btn').addEventListener('click', () => {
      if (state.cart.length === 0) return;
      const activeBundleId = state.cart[0].bundleId || state.selectedBundleId;
      const bundle =
        config.pricing.bundles.find((b) => b.id === activeBundleId) ||
        getSelectedBundle();
      if (bundle) {
        let silveryCount = 0;
        let pinkCount = 0;
        state.cart.forEach((item) => {
          if (item.shadeId === 'silvery') silveryCount += item.quantity;
          if (item.shadeId === 'pink') pinkCount += item.quantity;
        });
        const comboKey = `${silveryCount}-${pinkCount}`;
        const targetUrl =
          (bundle.checkoutUrls && bundle.checkoutUrls[comboKey]) ||
          bundle.checkoutUrl;
        if (targetUrl) {
          window.location.href = targetUrl;
          return;
        }
      }
      closeCartDrawer();
      openCheckoutModal();
    });
  }

  /* ========================================================================
     6. UGC VIDEO SECTION (BELOW FAQ) & SAMPLE COMMENTS
     ======================================================================== */
  function initUgcVideosAndComments() {
    const grid = document.getElementById('ugc-video-grid');
    const videos = config.product.ugcVideos;

    grid.innerHTML = videos
      .map(
        (v) => `
      <article class="ugc-card">
        <div class="ugc-media-box">
          <video src="${escapeHTML(v.src)}" poster="${escapeHTML(v.poster)}" muted preload="metadata" playsinline></video>
          <button type="button" class="ugc-play-btn" aria-label="Play ${escapeHTML(v.caption)}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          </button>
        </div>
        <div class="ugc-caption">${escapeHTML(v.caption)}</div>
      </article>
    `
      )
      .join('');

    grid.querySelectorAll('.ugc-media-box').forEach((box) => {
      const playBtn = box.querySelector('.ugc-play-btn');
      const videoEl = box.querySelector('video');
      playBtn.addEventListener('click', () => {
        playBtn.hidden = true;
        videoEl.muted = false;
        videoEl.controls = true;
        videoEl.play();
      });
    });

    // Social Proof Comments (Clearly labeled as Development Preview Sample Comments)
    const commentsBox = document.getElementById('comments-cards-list');
    const sampleComments = config.samplePreviewReviews.slice(0, 3);
    commentsBox.innerHTML = sampleComments
      .map(
        (c) => `
      <article class="comment-card">
        <div class="comment-card-head">
          <span>${escapeHTML(c.author)}</span>
          <span class="comment-card-stars">${'★'.repeat(c.rating)}${'☆'.repeat(5 - c.rating)}</span>
        </div>
        <p class="comment-card-text">"${escapeHTML(c.body)}"</p>
        <div class="comment-card-meta">Sample Preview (Unverified) • Shade: ${escapeHTML(c.shade)}</div>
      </article>
    `
      )
      .join('');
  }

  /* ========================================================================
     7. FAQ ACCORDIONS & POLICY SYNC
     ======================================================================== */
  function initAccordions() {
    document.querySelectorAll('[data-accordion-group]').forEach((group) => {
      group.querySelectorAll('.accordion-trigger').forEach((trigger) => {
        trigger.addEventListener('click', () => {
          const item = trigger.closest('.accordion-item');
          const panel = item.querySelector('.accordion-panel');
          const isOpen = trigger.getAttribute('aria-expanded') === 'true';

          trigger.setAttribute('aria-expanded', String(!isOpen));
          panel.hidden = isOpen;
          item.classList.toggle('is-open', !isOpen);
        });
      });
    });

    document.getElementById('faq-shipping-answer').textContent = config.policies.shippingSummary;
    document.getElementById('faq-return-answer').textContent = config.policies.returnSummary;
    document.getElementById('confidence-shipping-copy').textContent = config.policies.shippingSummary;
    document.getElementById('confidence-return-copy').textContent = config.policies.returnSummary;
    document.getElementById('confidence-return-title').textContent = config.policies.moneyBackGuarantee
      ? 'Money-Back Guarantee'
      : 'Return Policy';

    const email = config.brand.supportEmail;
    ['faq-support-email', 'footer-support-email', 'modal-support-email'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.href = `mailto:${email}`;
        el.textContent = email;
      }
    });
  }

  /* ========================================================================
     8. CUSTOMER REVIEWS (GENUINE LIVE RATING + LABELED SAMPLE PREVIEW + PAGINATION)
     ======================================================================== */
  function getGenuineReviews() {
    return [...(config.genuineReviews || []), ...state.userReviews];
  }

  function renderReviews() {
    const genuine = getGenuineReviews();
    const gCount = genuine.length;
    const avg = gCount
      ? (genuine.reduce((s, r) => s + Number(r.rating), 0) / gCount).toFixed(1)
      : '—';

    const fullStars = gCount ? Math.round(Number(avg)) : 0;
    const starGlyphs = gCount ? '★'.repeat(fullStars) + '☆'.repeat(5 - fullStars) : '☆☆☆☆☆';

    document.getElementById('reviews-avg-score').textContent = avg;
    document.getElementById('reviews-avg-stars').textContent = starGlyphs;
    document.getElementById('reviews-total-count').textContent =
      gCount === 1 ? '1 Genuine Review' : `${gCount} Genuine Reviews`;

    // Hero rating row: only show star rating when supported by genuine review data
    const heroStars = document.getElementById('hero-rating-stars');
    const heroText = document.getElementById('hero-rating-text');
    if (gCount > 0) {
      heroStars.textContent = starGlyphs;
      heroText.textContent = `${avg} (${gCount} ${gCount === 1 ? 'review' : 'reviews'})`;
    } else {
      heroStars.textContent = '';
      heroText.textContent = 'Be the first to review';
    }

    // Distribution bars computed from genuine reviews only
    const distEl = document.getElementById('reviews-distribution');
    distEl.innerHTML = [5, 4, 3, 2, 1]
      .map((star) => {
        const starCount = genuine.filter((r) => Number(r.rating) === star).length;
        const pct = gCount ? Math.round((starCount / gCount) * 100) : 0;
        return `
          <div class="dist-row">
            <span>${star} ★</span>
            <div class="dist-track"><div class="dist-fill" style="width:${pct}%"></div></div>
            <span>${starCount}</span>
          </div>
        `;
      })
      .join('');

    // Display genuine reviews first, followed by clearly labeled Sample Preview cards

    const displayList = [...genuine.slice().reverse(), ...config.samplePreviewReviews];
    const totalPages = Math.max(1, Math.ceil(displayList.length / state.reviewsPerPage));
    if (state.reviewsPage > totalPages) state.reviewsPage = 1;
    const start = (state.reviewsPage - 1) * state.reviewsPerPage;
    const pageItems = displayList.slice(start, start + state.reviewsPerPage);

    const listEl = document.getElementById('reviews-list');
    listEl.innerHTML = pageItems
      .map((r) => {
        const badge = r.isSample
          ? `<span class="review-sample-pill">SAMPLE REVIEW (DEV PREVIEW)</span>`
          : `<span class="review-sample-pill">${escapeHTML(r.date)}</span>`;
        return `
          <article class="review-card">
            <div class="review-card-top">
              <span class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
              ${badge}
            </div>
            <h3 class="review-card-title">${escapeHTML(r.title)}</h3>
            <p class="review-card-body">${escapeHTML(r.body)}</p>
            <div class="review-card-footer">
              <span>${escapeHTML(r.author)}</span>
              <span>Shade: ${escapeHTML(r.shade)}</span>
            </div>
          </article>
        `;
      })
      .join('');

    const pagEl = document.getElementById('reviews-pagination');
    pagEl.innerHTML = Array.from({ length: totalPages }, (_, i) => i + 1)
      .map(
        (p) =>
          `<button type="button" class="page-btn ${p === state.reviewsPage ? 'is-active' : ''}" data-page="${p}">${p}</button>`
      )
      .join('');

    pagEl.querySelectorAll('.page-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.reviewsPage = Number(btn.dataset.page);
        renderReviews();
      });
    });
  }

  function initReviews() {
    const form = document.getElementById('review-submit-form');
    document.getElementById('toggle-review-form-btn').addEventListener('click', () => {
      form.hidden = !form.hidden;
    });
    document.getElementById('cancel-review-form-btn').addEventListener('click', () => {
      form.hidden = true;
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const review = {
        author: document.getElementById('review-author').value.trim(),
        shade: document.getElementById('review-shade').value,
        rating: Number(document.getElementById('review-rating').value),
        title: document.getElementById('review-title').value.trim(),
        body: document.getElementById('review-body').value.trim(),
        date: new Date().toLocaleDateString(),
        isSample: false
      };
      state.userReviews.push(review);
      saveJSON(STORAGE_KEYS.REVIEWS, state.userReviews);
      state.reviewsPage = 1;
      form.reset();
      form.hidden = true;
      renderReviews();
    });

    renderReviews();
  }

  /* ========================================================================
     9. STICKY ADD-TO-CART BAR
     ======================================================================== */
  function initStickyBar() {
    const target = document.getElementById('main-atc-block');
    const sticky = document.getElementById('sticky-atc-bar');
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const shouldShow = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          sticky.classList.toggle('is-visible', shouldShow);
          sticky.setAttribute('aria-hidden', String(!shouldShow));
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(target);
  }

  /* ========================================================================
     10. MODALS
     ======================================================================== */
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach((m) => {
      m.hidden = true;
      m.setAttribute('aria-hidden', 'true');
    });
  }

  function openCheckoutModal() {
    const totals = computeCartTotals();
    const summaryBox = document.getElementById('checkout-summary-box');
    const paymentSelect = document.getElementById('checkout-payment');
    const form = document.getElementById('checkout-form');
    const confirmBox = document.getElementById('checkout-confirmation');

    form.hidden = false;
    confirmBox.hidden = true;

    summaryBox.innerHTML = `
      <strong>Order Summary (${state.cart.reduce((s, i) => s + i.quantity, 0)} items)</strong>
      <div style="margin-top:6px;">
        ${state.cart
        .map(
          (i) =>
            `<div>${i.quantity} × ${escapeHTML(i.bundleName)} (${escapeHTML(i.shadeSummary)}) — ${formatMoney(i.unitPrice * i.quantity)}</div>`
        )
        .join('')}
      </div>
      <div style="margin-top:8px;font-weight:800;">Total: ${formatMoney(totals.total)}</div>
    `;

    paymentSelect.innerHTML = config.paymentMethods
      .map((m) => `<option value="${escapeHTML(m)}">${escapeHTML(m)}</option>`)
      .join('');

    openModal('checkout-modal');
  }

  function initModals() {
    document.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.openModal;
        if (id === 'account-modal') renderAccountOrders();
        openModal(id);
      });
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closeAllModals);
    });

    document.getElementById('lightbox-close').addEventListener('click', closeAllModals);

    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeAllModals();
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
        closeCartDrawer();
      }
    });

    const policyTitles = {
      shipping: 'Shipping Policy',
      return: 'Returns and Refunds',
      privacy: 'Privacy Policy',
      terms: 'Terms and Conditions'
    };
    const policyKeys = {
      shipping: 'shippingFull',
      return: 'returnFull',
      privacy: 'privacyFull',
      terms: 'termsFull'
    };
    document.querySelectorAll('[data-policy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.policy;
        document.getElementById('policy-modal-title').textContent = policyTitles[key];
        document.getElementById('policy-modal-content').textContent = config.policies[policyKeys[key]];
        openModal('policy-modal');
      });
    });

    document.getElementById('checkout-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const totals = computeCartTotals();
      const orderId = `SPK-${Math.floor(10000 + Math.random() * 90000)}`;
      const order = {
        id: orderId,
        date: new Date().toLocaleDateString(),
        customer: document.getElementById('checkout-name').value.trim(),
        email: document.getElementById('checkout-email').value.trim(),
        address: document.getElementById('checkout-address').value.trim(),
        payment: document.getElementById('checkout-payment').value,
        items: [...state.cart],
        total: totals.total,
        status: 'Order Placed — Processing'
      };

      state.orders.push(order);
      saveJSON(STORAGE_KEYS.ORDERS, state.orders);

      state.cart = [];
      state.appliedDiscountCode = null;
      saveJSON(STORAGE_KEYS.CART, []);
      saveJSON(STORAGE_KEYS.DISCOUNT, null);
      renderCart();

      document.getElementById('checkout-form').hidden = true;
      const confirmBox = document.getElementById('checkout-confirmation');
      confirmBox.hidden = false;
      confirmBox.innerHTML = `
        <h3>Thank you, ${escapeHTML(order.customer)}!</h3>
        <p>Order <strong>${escapeHTML(order.id)}</strong> has been recorded.</p>
        <p>Total: <strong>${formatMoney(order.total)}</strong> via ${escapeHTML(order.payment)}.</p>
      `;
    });
  }

  function renderAccountOrders() {
    const box = document.getElementById('account-orders-list');
    if (state.orders.length === 0) {
      box.innerHTML = '<p class="modal-lead">No orders placed on this device yet.</p>';
      return;
    }
    box.innerHTML = state.orders
      .slice()
      .reverse()
      .map(
        (o) => `
      <div class="checkout-summary-box">
        <strong>${escapeHTML(o.id)}</strong> — ${escapeHTML(o.date)}<br />
        Status: ${escapeHTML(o.status)}<br />
        Total: ${formatMoney(o.total)}
      </div>
    `
      )
      .join('');
  }

  /* ========================================================================
     INIT
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('footer-year').textContent = new Date().getFullYear();
    initAnnouncementAndHeader();
    initMobileNav();
    initGallery();
    renderVariants();
    renderBundles();
    updatePurchaseUI();
    initCartEvents();
    renderCart();
    initUgcVideosAndComments();
    initAccordions();
    initReviews();
    initStickyBar();
    initModals();
  });
})();
