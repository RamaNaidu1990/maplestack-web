let currentView = "bundle"; // "bundle" (6 clean Stack Bundles) or "single" (6 Hero Singles)
let currentCategory = "all";
let searchQuery = "";
let cart = JSON.parse(localStorage.getItem("maplestack_cart") || "[]");
let appliedPromo = localStorage.getItem("maplestack_promo") === "STACK20";
let selectedProvince = localStorage.getItem("maplestack_prov") || "ON";

function formatCAD(amount) {
  return `$${Number(amount).toFixed(2)} CAD`;
}

function getAllCatalogItems() {
  return [...MAPLESTACK_PRODUCTS, ALL_ACCESS_PRODUCT];
}

function findProduct(id) {
  return getAllCatalogItems().find((p) => p.id === id);
}

function saveCart() {
  localStorage.setItem("maplestack_cart", JSON.stringify(cart));
  updateCartBadge();
  renderCartDrawer();
}

function addToCart(productId, openDrawer = true) {
  const prod = findProduct(productId);
  if (!prod) return;
  const existing = cart.find((item) => item.id === productId);
  if (!existing) {
    cart.push({ id: prod.id, qty: 1 });
  }
  saveCart();
  if (openDrawer) openCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
}

function updateCartBadge() {
  const badge = document.getElementById("cartCount");
  if (!badge) return;
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = total;
  badge.style.display = total > 0 ? "inline-flex" : "none";
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  const lang = typeof getCurrentLang === "function" ? getCurrentLang() : "en";
  const isFr = lang === "fr";
  const dict = (typeof MAPLESTACK_I18N !== "undefined" && MAPLESTACK_I18N[lang]) || {};

  const filtered = MAPLESTACK_PRODUCTS.filter((p) => {
    const matchType = currentView === "all" ? true : p.type === currentView;
    const matchCat = currentCategory === "all" || p.category === currentCategory;
    const hay = `${p.title} ${p.title_fr || ""} ${p.description} ${p.items.join(" ")} ${p.formats.join(" ")}`.toLowerCase();
    const matchSearch = !searchQuery || hay.includes(searchQuery.toLowerCase());
    return matchType && matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">${isFr ? "Aucun produit trouvé pour cette recherche." : "No products match your search—try clearing the filter."}</div>`;
    return;
  }

  grid.innerHTML = filtered.map((p) => {
    const title = isFr && p.title_fr ? p.title_fr : p.title;
    const desc = isFr && p.description_fr ? p.description_fr : p.description;
    const badge = isFr && p.badge_fr ? p.badge_fr : p.badge;
    const inCart = cart.some((c) => c.id === p.id);
    const savePct = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;

    return `
      <article class="stack-card">
        <div class="cover-wrap" onclick="openPreview('${p.id}')">
          <img class="card-cover" src="${p.images[0]}" alt="${title}" loading="lazy" />
          ${savePct > 0 ? `<span class="save-ribbon">${isFr ? `-${savePct} %` : `SAVE ${savePct}%`}</span>` : ""}
          <span class="slide-count">${p.images.length} ${isFr ? "aperçus" : "previews"}</span>
        </div>
        <div class="card-body">
          <div>
            <div class="stack-num">${badge}</div>
            <h3>${title}</h3>
            <p>${desc}</p>
            <div class="format-chips">
              ${p.formats.map((f) => `<span class="fchip">${f}</span>`).join("")}
            </div>
            <ul class="sku-list">
              ${p.items.map((item) => `<li>✓ ${item}</li>`).join("")}
            </ul>
          </div>
          <div>
            <div class="price-row">
              <span class="price-now">$${p.price} CAD</span>
              ${p.compareAt ? `<span class="price-was">$${p.compareAt} CAD</span>` : ""}
            </div>
            <div class="card-actions">
              <button class="btn btn-outline btn-sm" onclick="openPreview('${p.id}')">${dict.btn_preview || "Preview"}</button>
              <button class="btn btn-sm ${inCart ? "btn-added" : ""}" onclick="addToCart('${p.id}')">
                ${inCart ? (isFr ? "Dans le panier ✓" : "In Cart ✓") : (isFr ? "Ajouter au panier" : "Add to Cart")}
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function openPreview(productId) {
  const p = findProduct(productId);
  if (!p) return;
  const isFr = (typeof getCurrentLang === "function" ? getCurrentLang() : "en") === "fr";

  document.getElementById("modalBadge").textContent = isFr && p.badge_fr ? p.badge_fr : p.badge;
  document.getElementById("modalTitle").textContent = isFr && p.title_fr ? p.title_fr : p.title;
  document.getElementById("modalPrice").textContent = `$${p.price} CAD`;
  document.getElementById("modalDesc").textContent = isFr && p.description_fr ? p.description_fr : p.description;
  document.getElementById("modalPayhipBtn").href = p.payhipUrl;
  document.getElementById("modalEtsyBtn").href = p.etsyUrl;
  document.getElementById("modalAddCartBtn").onclick = () => {
    closePreview();
    addToCart(p.id, true);
  };

  const mainImg = document.getElementById("modalMainImg");
  mainImg.src = p.images[0];

  const thumbs = document.getElementById("modalThumbs");
  thumbs.innerHTML = p.images.map((src, idx) => `
    <img src="${src}" class="${idx === 0 ? "active" : ""}" alt="Slide ${idx + 1}" onclick="selectSlide(this, '${src}')" />
  `).join("");

  const modal = document.getElementById("previewModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function selectSlide(el, src) {
  document.getElementById("modalMainImg").src = src;
  document.querySelectorAll("#modalThumbs img").forEach((img) => img.classList.remove("active"));
  el.classList.add("active");
}

function closePreview() {
  const modal = document.getElementById("previewModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function openCart() {
  renderCartDrawer();
  const drawer = document.getElementById("cartDrawer");
  if (!drawer) return;
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  const drawer = document.getElementById("cartDrawer");
  if (!drawer) return;
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

function applyPromoFromInput() {
  const input = document.getElementById("promoInput");
  const msg = document.getElementById("promoMsg");
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (code === MAPLESTACK_CONFIG.promoCode) {
    appliedPromo = true;
    localStorage.setItem("maplestack_promo", "STACK20");
    msg.textContent = "✓ STACK20 applied — 20% off!";
    msg.style.color = "#1B4332";
  } else {
    appliedPromo = false;
    localStorage.removeItem("maplestack_promo");
    msg.textContent = "Try code STACK20 for 20% off!";
    msg.style.color = "#C81E2B";
  }
  renderCartDrawer();
}

function renderCartDrawer() {
  const list = document.getElementById("cartItems");
  const summary = document.getElementById("cartSummary");
  if (!list || !summary) return;
  const isFr = (typeof getCurrentLang === "function" ? getCurrentLang() : "en") === "fr";

  if (cart.length === 0) {
    list.innerHTML = `
      <div class="cart-empty">
        <p>${isFr ? "Votre panier est vide." : "Your MapleStack cart is empty."}</p>
        <button class="btn btn-sm" onclick="closeCart()">${isFr ? "Explorer les Stacks" : "Browse Canadian Stacks"}</button>
      </div>`;
    summary.style.display = "none";
    return;
  }

  summary.style.display = "block";
  let subtotal = 0;

  list.innerHTML = cart.map((entry) => {
    const p = findProduct(entry.id);
    if (!p) return "";
    subtotal += p.price * entry.qty;
    const title = isFr && p.title_fr ? p.title_fr : p.title;
    return `
      <div class="cart-row">
        <img src="${p.images[0]}" alt="${title}" />
        <div class="cart-info">
          <strong>${title}</strong>
          <span>$${p.price} CAD • Instant Download</span>
        </div>
        <button class="cart-rm" onclick="removeFromCart('${p.id}')" aria-label="Remove">✕</button>
      </div>
    `;
  }).join("");

  const discount = appliedPromo ? subtotal * MAPLESTACK_CONFIG.promoDiscount : 0;
  const afterDisc = subtotal - discount;
  const prov = MAPLESTACK_CONFIG.provinceTaxRates[selectedProvince] || MAPLESTACK_CONFIG.provinceTaxRates.ON;
  const estTax = afterDisc * prov.rate;
  const total = afterDisc + estTax;

  document.getElementById("cartSubtotal").textContent = formatCAD(subtotal);
  document.getElementById("cartDiscountRow").style.display = discount > 0 ? "flex" : "none";
  document.getElementById("cartDiscount").textContent = `-${formatCAD(discount)}`;
  document.getElementById("cartTaxLabel").textContent = prov.label;
  document.getElementById("cartTax").textContent = formatCAD(estTax);
  document.getElementById("cartTotal").textContent = formatCAD(total);

  // If 1 item in cart, link straight to that item's Payhip URL; if multiple, link to Payhip store
  const firstProd = findProduct(cart[0].id);
  const checkoutBtn = document.getElementById("cartCheckoutBtn");
  if (checkoutBtn) {
    checkoutBtn.href = cart.length === 1 && firstProd ? firstProd.payhipUrl : MAPLESTACK_CONFIG.payhipStoreUrl;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  renderProducts();

  // Bind Vault & Freebie links
  const freeBtn = document.getElementById("freebieDownloadBtn");
  if (freeBtn) freeBtn.href = MAPLESTACK_CONFIG.payhipStoreUrl;

  // View Switcher (6 Stack Bundles vs 6 Single Products)
  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".view-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentView = btn.dataset.view;
      renderProducts();
    });
  });

  // Category Filter
  const filterBar = document.getElementById("filterBar");
  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      document.querySelectorAll("#filterBar .filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.filter;
      renderProducts();
    });
  }

  // Live Search
  const searchInput = document.getElementById("catalogSearch");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      renderProducts();
    });
  }

  // Province Tax Selector inside Cart
  const provSelect = document.getElementById("cartProvince");
  if (provSelect) {
    provSelect.value = selectedProvince;
    provSelect.addEventListener("change", (e) => {
      selectedProvince = e.target.value;
      localStorage.setItem("maplestack_prov", selectedProvince);
      renderCartDrawer();
    });
  }

  // Modal & Cart controls
  const modalClose = document.getElementById("modalClose");
  if (modalClose) modalClose.addEventListener("click", closePreview);
  const modal = document.getElementById("previewModal");
  if (modal) modal.addEventListener("click", (e) => { if (e.target.id === "previewModal") closePreview(); });

  const cartOpenBtn = document.getElementById("cartOpenBtn");
  if (cartOpenBtn) cartOpenBtn.addEventListener("click", openCart);
  const cartCloseBtn = document.getElementById("cartCloseBtn");
  if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCart);
  const cartDrawer = document.getElementById("cartDrawer");
  if (cartDrawer) cartDrawer.addEventListener("click", (e) => { if (e.target.id === "cartDrawer") closeCart(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closePreview(); closeCart(); }
  });
});
