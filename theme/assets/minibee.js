/* ============================================================
   MINIBEE SHOPIFY THEME — Main JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ─── CART STATE ─────────────────────────────────────────── */
  const Cart = {
    async getCart() {
      const res = await fetch(window.routes.cart_url + '.js');
      return res.json();
    },

    async addItem(variantId, quantity = 1, properties = {}) {
      const res = await fetch(window.routes.cart_add_url + '.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
        body: JSON.stringify({ id: variantId, quantity, properties }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.description || 'Could not add to cart');
      }
      return res.json();
    },

    async changeItem(key, quantity) {
      const res = await fetch(window.routes.cart_change_url + '.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
        body: JSON.stringify({ id: key, quantity }),
      });
      return res.json();
    },

    async removeItem(key) {
      return this.changeItem(key, 0);
    },
  };

  /* ─── CART DRAWER ────────────────────────────────────────── */
  const CartDrawer = {
    drawer: null,
    overlay: null,
    body: null,
    subtotalEl: null,
    countEl: null,

    init() {
      this.drawer = document.getElementById('cart-drawer');
      this.overlay = document.getElementById('cart-drawer-overlay');
      this.body = document.getElementById('cart-drawer-body');
      this.subtotalEl = document.getElementById('cart-drawer-subtotal');
      this.countEl = document.getElementById('cart-count');
      if (!this.drawer) return;

      // Toggle buttons
      document.querySelectorAll('.cart-toggle').forEach(btn => {
        btn.addEventListener('click', () => this.open());
      });

      // Close
      document.getElementById('cart-drawer-close')?.addEventListener('click', () => this.close());
      this.overlay.addEventListener('click', () => this.close());

      // Escape key
      document.addEventListener('keydown', e => { if (e.key === 'Escape') this.close(); });

      // Qty changes in drawer
      this.body.addEventListener('click', async (e) => {
        const ctrl = e.target.closest('[data-cart-qty]');
        if (!ctrl) return;
        const key = ctrl.dataset.cartQty;
        const qtyEl = ctrl.querySelector('[data-qty-display]');
        if (!qtyEl) return;
        let qty = parseInt(qtyEl.textContent, 10);
        if (e.target.closest('[data-decrease]')) qty = Math.max(0, qty - 1);
        if (e.target.closest('[data-increase]')) qty += 1;
        const cart = await Cart.changeItem(key, qty);
        this.renderItems(cart);
        this.updateBadge(cart.item_count);
      });

      // Remove in drawer
      this.body.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-remove]');
        if (!btn) return;
        const cart = await Cart.removeItem(btn.dataset.remove);
        this.renderItems(cart);
        this.updateBadge(cart.item_count);
      });
    },

    open() {
      this.drawer.classList.add('open');
      this.overlay.classList.add('open');
      this.drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      this.refresh();
    },

    close() {
      this.drawer.classList.remove('open');
      this.overlay.classList.remove('open');
      this.drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    },

    async refresh() {
      const cart = await Cart.getCart();
      this.renderItems(cart);
      this.updateBadge(cart.item_count);
    },

    renderItems(cart) {
      if (!this.body) return;
      if (cart.item_count === 0) {
        this.body.innerHTML = `
          <div class="cart-drawer__empty">
            <div class="cart-drawer__empty-icon"><svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
            <p class="cart-drawer__empty-title">Your bag is empty</p>
            <p class="cart-drawer__empty-sub">Add something lovely to get started.</p>
          </div>`;
        if (this.subtotalEl) this.subtotalEl.textContent = this.formatMoney(0);
        return;
      }

      const items = cart.items.map(item => `
        <li class="cart-drawer__item" data-key="${item.key}">
          <a href="${item.url}" class="cart-drawer__item-img-link">
            ${item.image
              ? `<img src="${item.image}" class="cart-drawer__item-img" alt="${item.title}" loading="lazy" width="80" height="80">`
              : `<div class="cart-drawer__item-img"></div>`}
          </a>
          <div class="cart-drawer__item-details">
            <a href="${item.url}" class="cart-drawer__item-name">${item.product_title}</a>
            ${item.variant_title && item.variant_title !== 'Default Title' ? `<p class="cart-drawer__item-variant">${item.variant_title}</p>` : ''}
            <div class="cart-drawer__item-footer">
              <div class="qty-ctrl qty-ctrl--sm" data-cart-qty="${item.key}">
                <button type="button" class="qty-btn" data-decrease aria-label="Decrease">−</button>
                <span class="qty-val" data-qty-display>${item.quantity}</span>
                <button type="button" class="qty-btn" data-increase aria-label="Increase">+</button>
              </div>
              <span class="cart-drawer__item-price">${this.formatMoney(item.final_line_price)}</span>
            </div>
          </div>
          <button class="cart-drawer__item-remove" data-remove="${item.key}" aria-label="Remove ${item.title}">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </li>
      `).join('');

      this.body.innerHTML = `<ul class="cart-drawer__items" role="list">${items}</ul>`;
      if (this.subtotalEl) this.subtotalEl.textContent = this.formatMoney(cart.total_price);
    },

    updateBadge(count) {
      if (this.countEl) {
        this.countEl.textContent = count;
        this.countEl.classList.toggle('hidden', count === 0);
      }
    },

    formatMoney(cents) {
      return '$' + (cents / 100).toFixed(2);
    },
  };

  /* ─── ADD TO CART ────────────────────────────────────────── */
  function initAddToCart() {
    // Quick-add forms on product cards
    document.querySelectorAll('[data-quick-add]').forEach(form => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const variantId = form.querySelector('[name="id"]').value;
        btn.textContent = 'Adding…';
        btn.disabled = true;
        try {
          await Cart.addItem(variantId, 1);
          CartDrawer.open();
          Toast.show('Added to bag!');
        } catch (err) {
          Toast.show(err.message);
        } finally {
          btn.textContent = btn.dataset.originalText || 'Add to Bag';
          btn.disabled = false;
        }
      });
    });

    // Main PDP form
    const pdpForm = document.querySelector('[data-type="add-to-cart-form"]');
    if (pdpForm) {
      pdpForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('add-to-cart');
        const variantId = pdpForm.querySelector('[name="id"]').value;
        const qty = parseInt(document.getElementById('qty-input')?.value || 1, 10);
        const originalText = btn.textContent;
        btn.textContent = 'Adding…';
        btn.disabled = true;
        try {
          await Cart.addItem(variantId, qty);
          CartDrawer.open();
          Toast.show('Added to bag!');
        } catch (err) {
          Toast.show(err.message);
        } finally {
          btn.textContent = originalText;
          btn.disabled = false;
        }
      });
    }
  }

  /* ─── VARIANT SELECTOR ───────────────────────────────────── */
  function initVariantSelector() {
    const form = document.querySelector('[data-type="add-to-cart-form"]');
    if (!form) return;

    form.querySelectorAll('.product-form__option-input').forEach(input => {
      input.addEventListener('change', () => {
        const selected = {};
        form.querySelectorAll('.product-form__option-input:checked').forEach(i => {
          selected[i.name] = i.value;
        });
        // Find matching variant from Shopify's product JSON
        const productJson = document.querySelector('[data-product-json]');
        if (!productJson) return;
        const product = JSON.parse(productJson.textContent);
        const variant = product.variants.find(v =>
          v.options.every((opt, i) => opt === selected[product.options[i]])
        );
        if (!variant) return;
        form.querySelector('[name="id"]').value = variant.id;
        const priceEl = document.getElementById('product-price');
        if (priceEl) {
          const price = '$' + (variant.price / 100).toFixed(2);
          const comparePrice = variant.compare_at_price ? '$' + (variant.compare_at_price / 100).toFixed(2) : '';
          priceEl.innerHTML = comparePrice
            ? `<span class="product-info__price-sale">${price}</span><span class="product-info__price-orig">${comparePrice}</span>`
            : price;
        }
        const addBtn = document.getElementById('add-to-cart');
        if (addBtn) {
          if (variant.available) {
            addBtn.disabled = false;
            addBtn.classList.remove('btn-disabled');
            addBtn.textContent = 'Add to Cart';
          } else {
            addBtn.disabled = true;
            addBtn.classList.add('btn-disabled');
            addBtn.textContent = 'Sold Out';
          }
        }
        // Update gallery if variant has image
        if (variant.featured_image) {
          const mainImg = document.getElementById('gallery-main-img');
          if (mainImg) mainImg.src = variant.featured_image.src;
        }
      });
    });
  }

  /* ─── GALLERY ────────────────────────────────────────────── */
  function initGallery() {
    const gallery = document.getElementById('product-gallery');
    if (!gallery) return;
    const mainImg = document.getElementById('gallery-main-img');
    gallery.querySelectorAll('.product-gallery__thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        if (!mainImg) return;
        mainImg.src = thumb.dataset.src;
        gallery.querySelectorAll('.product-gallery__thumb').forEach(t => t.classList.remove('product-gallery__thumb--active'));
        thumb.classList.add('product-gallery__thumb--active');
      });
    });
  }

  /* ─── QUANTITY CONTROL (PDP) ─────────────────────────────── */
  function initQtyControl() {
    const dec = document.getElementById('qty-dec');
    const inc = document.getElementById('qty-inc');
    const input = document.getElementById('qty-input');
    if (!dec || !inc || !input) return;
    dec.addEventListener('click', () => {
      const v = parseInt(input.value, 10);
      if (v > 1) input.value = v - 1;
    });
    inc.addEventListener('click', () => {
      const v = parseInt(input.value, 10);
      input.value = v + 1;
    });
  }

  /* ─── CART PAGE QTY CONTROLS ─────────────────────────────── */
  function initCartQty() {
    document.querySelectorAll('[data-cart-qty]').forEach(ctrl => {
      const key = ctrl.dataset.cartQty;
      const input = ctrl.querySelector('[data-cart-qty-input]') || ctrl.querySelector('[data-qty-display]');
      ctrl.querySelector('[data-decrease]')?.addEventListener('click', async () => {
        const v = parseInt(input.value ?? input.textContent, 10);
        const newQty = Math.max(0, v - 1);
        if (input.tagName === 'INPUT') input.value = newQty;
        else input.textContent = newQty;
        await Cart.changeItem(key, newQty);
        if (newQty === 0) location.reload();
      });
      ctrl.querySelector('[data-increase]')?.addEventListener('click', async () => {
        const v = parseInt(input.value ?? input.textContent, 10);
        const newQty = v + 1;
        if (input.tagName === 'INPUT') input.value = newQty;
        else input.textContent = newQty;
        await Cart.changeItem(key, newQty);
      });
    });
  }

  /* ─── HEADER / MOBILE NAV / SEARCH ──────────────────────── */
  function initHeader() {
    // Mobile hamburger
    const hamburger = document.getElementById('mobile-menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    if (hamburger && mobileNav) {
      hamburger.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
        mobileNav.setAttribute('aria-hidden', !isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });
    }

    // Search toggle
    const searchToggle = document.getElementById('search-toggle');
    const searchBar = document.getElementById('search-bar');
    const searchClose = document.getElementById('search-close');
    const searchInput = searchBar?.querySelector('.search-input');
    if (searchToggle && searchBar) {
      searchToggle.addEventListener('click', () => {
        const hidden = searchBar.hidden;
        searchBar.hidden = !hidden;
        searchToggle.setAttribute('aria-expanded', hidden);
        if (hidden) searchInput?.focus();
      });
      searchClose?.addEventListener('click', () => {
        searchBar.hidden = true;
        searchToggle.setAttribute('aria-expanded', 'false');
      });
    }
  }

  /* ─── FILTERS (COLLECTION) ───────────────────────────────── */
  function initFilters() {
    const toggle = document.getElementById('filters-toggle');
    const sidebar = document.getElementById('filters-sidebar');
    const close = document.getElementById('filters-close');
    if (toggle && sidebar) {
      toggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        toggle.setAttribute('aria-expanded', sidebar.classList.contains('open'));
      });
      close?.addEventListener('click', () => sidebar.classList.remove('open'));
    }

    // Filter group toggles
    document.querySelectorAll('.filter-group__toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', !expanded);
        const body = document.getElementById(btn.getAttribute('aria-controls'));
        if (body) body.hidden = expanded;
      });
    });

    // Sort select
    const sortSelect = document.querySelector('[data-sort]');
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        const url = new URL(window.location.href);
        url.searchParams.set('sort_by', sortSelect.value);
        window.location = url.toString();
      });
    }

    // Filter checkboxes — submit form on change
    const filterApply = document.getElementById('filter-apply');
    if (filterApply) {
      filterApply.addEventListener('click', () => {
        const url = new URL(window.location.href);
        document.querySelectorAll('.filter-pill__input:checked').forEach(input => {
          url.searchParams.append(input.name, input.value);
        });
        window.location = url.toString();
      });
    }
  }

  /* ─── WISHLIST (localStorage) ────────────────────────────── */
  function initWishlist() {
    const key = 'minibee_wishlist';
    const saved = JSON.parse(localStorage.getItem(key) || '[]');

    document.querySelectorAll('[data-wishlist]').forEach(btn => {
      const id = btn.dataset.wishlist;
      if (saved.includes(id)) btn.classList.add('active');
      btn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        btn.classList.toggle('active');
        const list = JSON.parse(localStorage.getItem(key) || '[]');
        if (btn.classList.contains('active')) {
          list.push(id);
          Toast.show('Added to Wishlist');
        } else {
          const idx = list.indexOf(id);
          if (idx > -1) list.splice(idx, 1);
        }
        localStorage.setItem(key, JSON.stringify(list));
      });
    });

    // PDP wishlist button
    const pdpWishlist = document.getElementById('wishlist-btn');
    if (pdpWishlist) {
      pdpWishlist.addEventListener('click', () => {
        pdpWishlist.classList.toggle('active');
        Toast.show(pdpWishlist.classList.contains('active') ? 'Added to Wishlist' : 'Removed from Wishlist');
      });
    }
  }

  /* ─── TOAST ──────────────────────────────────────────────── */
  const Toast = {
    el: null,
    timer: null,
    init() { this.el = document.getElementById('toast'); },
    show(msg, duration = 2800) {
      if (!this.el) return;
      this.el.textContent = msg;
      this.el.classList.add('show');
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.el.classList.remove('show'), duration);
    },
  };

  /* ─── NEWSLETTER ─────────────────────────────────────────── */
  function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    const success = document.getElementById('newsletter-success');
    if (success) {
      success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  /* ─── INIT ───────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    Toast.init();
    CartDrawer.init();
    initHeader();
    initAddToCart();
    initVariantSelector();
    initGallery();
    initQtyControl();
    initCartQty();
    initFilters();
    initWishlist();
    initNewsletter();
  });

})();
