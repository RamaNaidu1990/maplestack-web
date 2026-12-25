function renderProducts(filter = "all") {
  const grid = document.getElementById("productGrid");
  const lang = typeof getCurrentLang === "function" ? getCurrentLang() : "en";
  const dict = (typeof MAPLESTACK_I18N !== "undefined" && MAPLESTACK_I18N[lang]) || { btn_preview: "Preview", btn_buy: "Buy Now →" };
  const filtered = filter === "all"
    ? MAPLESTACK_PRODUCTS
    : MAPLESTACK_PRODUCTS.filter((p) => p.category === filter);

  grid.innerHTML = filtered.map((p) => `
    <article class="stack-card">
      <img class="card-cover" src="${p.images[0]}" alt="${p.title}" onclick="openPreview('${p.id}')" />
      <div class="card-body">
        <div>
          <div class="stack-num">${p.badge}</div>
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <ul class="sku-list">
            ${p.items.map((item) => `<li>• ${item}</li>`).join("")}
          </ul>
        </div>
        <div>
          <div class="price-line">${p.priceLabel}</div>
          <div class="card-actions">
            <button class="btn btn-outline btn-sm" onclick="openPreview('${p.id}')">${dict.btn_preview} (${p.images.length})</button>
            <a class="btn btn-sm" href="${p.payhipUrl}" target="_blank" rel="noopener">${dict.btn_buy}</a>
          </div>
        </div>
      </div>
    </article>
  `).join("");
}

function openPreview(productId) {
  const p = productId === "all-access"
    ? ALL_ACCESS_PREVIEW
    : MAPLESTACK_PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  document.getElementById("modalBadge").textContent = p.badge;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalPrice").textContent = p.priceLabel;
  document.getElementById("modalDesc").textContent = p.description;
  document.getElementById("modalPayhipBtn").href = p.payhipUrl;
  document.getElementById("modalEtsyBtn").href = p.etsyUrl;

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
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.addEventListener("DOMContentLoaded", () => {
  // Bind global Payhip links
  document.getElementById("allAccessBuyBtn").href = MAPLESTACK_CONFIG.payhipAllAccessUrl;
  document.getElementById("studentVaultBuyBtn").href = MAPLESTACK_CONFIG.payhipStudentVaultUrl;
  document.getElementById("freebieDownloadBtn").href = MAPLESTACK_CONFIG.payhipFreeCheatSheetUrl;

  renderProducts("all");

  document.getElementById("filterBar").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.filter);
  });

  document.getElementById("modalClose").addEventListener("click", closePreview);
  document.getElementById("previewModal").addEventListener("click", (e) => {
    if (e.target.id === "previewModal") closePreview();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePreview();
  });
});
