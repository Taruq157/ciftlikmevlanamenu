// Çiftlik Mevlana Pide & Lahmacun Elektronik QR Menü - Uygulama Mantığı

document.addEventListener("DOMContentLoaded", () => {
  // App State
  const state = {
    activeCategory: "all",
    searchQuery: "",
    selectedPortions: {}, // itemId -> portion index (0 or 1)
    currentModalItem: null,
    currentModalPortionIdx: 0
  };

  // DOM Elements
  const categoriesBar = document.getElementById("categories-bar");
  const menuContent = document.getElementById("menu-content");
  const searchInput = document.getElementById("menu-search-input");
  const clearSearchBtn = document.getElementById("btn-clear-search");
  const searchResultsInfo = document.getElementById("search-results-info");
  const searchResultsText = document.getElementById("search-results-text");
  const btnResetFilter = document.getElementById("btn-reset-filter");

  // Modals
  const productModal = document.getElementById("product-modal");
  const btnCloseProductModal = document.getElementById("btn-close-product-modal");
  const btnModalCloseBottom = document.getElementById("btn-modal-close-bottom");
  const modalItemImage = document.getElementById("modal-item-image");
  const modalItemBadge = document.getElementById("modal-item-badge");
  const modalItemName = document.getElementById("modal-item-name");
  const modalItemPrice = document.getElementById("modal-item-price");
  const modalItemDesc = document.getElementById("modal-item-desc");
  const modalPortionSection = document.getElementById("modal-portion-section");
  const modalPortionOptions = document.getElementById("modal-portion-options");

  const wifiModal = document.getElementById("wifi-modal");
  const btnOpenWifi = document.getElementById("btn-open-wifi");
  const btnWifiChip = document.getElementById("btn-wifi-chip");
  const btnCloseWifiModal = document.getElementById("btn-close-wifi-modal");
  const btnCopyWifi = document.getElementById("btn-copy-wifi");

  const infoModal = document.getElementById("info-modal");
  const btnOpenInfo = document.getElementById("btn-open-info");
  const btnHoursChip = document.getElementById("btn-hours-chip");
  const btnCloseInfoModal = document.getElementById("btn-close-info-modal");

  const btnFooterShare = document.getElementById("btn-footer-share");

  // Initialize portions default
  MENU_DATA.items.forEach(item => {
    if (item.hasPortions) {
      state.selectedPortions[item.id] = 0; // Default to 1 Porsiyon
    }
  });

  // ==================== 1. RENDER CATEGORIES ====================
  function renderCategories() {
    categoriesBar.innerHTML = "";
    MENU_DATA.categories.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = `category-tab ${state.activeCategory === cat.id ? "active" : ""}`;
      btn.dataset.category = cat.id;
      btn.innerHTML = `<span>${cat.icon}</span> <span>${cat.name}</span>`;
      btn.addEventListener("click", () => {
        state.activeCategory = cat.id;
        state.searchQuery = "";
        searchInput.value = "";
        clearSearchBtn.style.display = "none";
        renderCategories();
        renderMenuItems();
      });
      categoriesBar.appendChild(btn);
    });
  }

  // ==================== 2. RENDER MENU ITEMS ====================
  function renderMenuItems() {
    let filteredItems = MENU_DATA.items;

    // Search filtering
    if (state.searchQuery.trim() !== "") {
      const query = state.searchQuery.toLowerCase().trim();
      filteredItems = filteredItems.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.description.toLowerCase().includes(query)
      );

      searchResultsInfo.style.display = "flex";
      searchResultsText.innerText = `"${state.searchQuery}" için ${filteredItems.length} lezzet bulundu`;
    } else {
      searchResultsInfo.style.display = "none";
      // Category filtering
      if (state.activeCategory !== "all") {
        filteredItems = filteredItems.filter(item => item.categoryId === state.activeCategory);
      }
    }

    if (filteredItems.length === 0) {
      menuContent.innerHTML = `
        <div class="menu-empty-state">
          <i class="fa-solid fa-magnifying-glass" style="font-size: 2.5rem; color: var(--brand-green-vibrant); margin-bottom: 1rem;"></i>
          <h3>Aradığınız Lezzet Bulunamadı</h3>
          <p class="text-muted">Lütfen farklı bir arama terimi deneyin veya tüm menüyü inceleyin.</p>
          <button class="btn-green-action mt-3" style="max-width: 200px; margin: 1rem auto;" onclick="document.getElementById('btn-reset-filter').click()">Tüm Menüyü Göster</button>
        </div>
      `;
      return;
    }

    // Group items by category if showing all and no search query
    if (state.activeCategory === "all" && !state.searchQuery) {
      let html = "";
      const categoriesWithItems = MENU_DATA.categories.filter(c => c.id !== "all");

      categoriesWithItems.forEach(cat => {
        const catItems = filteredItems.filter(item => item.categoryId === cat.id);
        if (catItems.length > 0) {
          html += `
            <div class="category-block" id="cat-section-${cat.id}">
              <div class="category-block-header">
                <span style="font-size: 1.3rem;">${cat.icon}</span>
                <h2 class="category-block-title">${cat.name}</h2>
                <span class="category-block-count">${catItems.length} ürün</span>
              </div>
              <div class="menu-items-grid">
                ${catItems.map(item => generateItemCardHtml(item)).join("")}
              </div>
            </div>
          `;
        }
      });
      menuContent.innerHTML = html;
    } else {
      menuContent.innerHTML = `
        <div class="menu-items-grid">
          ${filteredItems.map(item => generateItemCardHtml(item)).join("")}
        </div>
      `;
    }

    attachCardEventListeners();
  }

  // Generate HTML for a Single Card
  function generateItemCardHtml(item) {
    let priceDisplay = "";
    let portionSelectorHtml = "";

    if (item.hasPortions) {
      const selectedIdx = state.selectedPortions[item.id] || 0;
      const currentPortion = item.portions[selectedIdx];
      priceDisplay = `${currentPortion.price} ₺`;

      portionSelectorHtml = `
        <div class="portion-switch-container" onclick="event.stopPropagation();">
          ${item.portions.map((p, idx) => `
            <button class="portion-toggle-btn ${idx === selectedIdx ? "active" : ""}" 
                    data-item-id="${item.id}" 
                    data-portion-idx="${idx}">
              ${p.name}
            </button>
          `).join("")}
        </div>
      `;
    } else {
      priceDisplay = `${item.price} ₺`;
    }

    return `
      <div class="menu-card" data-item-id="${item.id}">
        <div class="card-media" onclick="window.openProductDetail('${item.id}')">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          ${item.badge ? `<div class="card-badge">${item.badge}</div>` : ""}
        </div>
        <div class="card-details">
          <div class="card-head" onclick="window.openProductDetail('${item.id}')">
            <h3 class="card-title">${item.name}</h3>
            <p class="card-desc">${item.description}</p>
          </div>
          
          ${portionSelectorHtml}

          <div class="card-bottom-row">
            <div class="card-price-box">
              <span class="price-unit-tag">${item.hasPortions ? item.portions[state.selectedPortions[item.id] || 0].name : (item.unit || "Porsiyon")}</span>
              <span class="card-price-val" id="price-display-${item.id}">${priceDisplay}</span>
            </div>
            <button class="card-details-link-btn" onclick="window.openProductDetail('${item.id}')" title="İçeriği Gör">
              <span>İncele</span>
              <i class="fa-solid fa-chevron-right" style="font-size: 0.7rem;"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Card Event Listeners
  function attachCardEventListeners() {
    // Portion toggle buttons
    document.querySelectorAll(".portion-toggle-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const itemId = btn.dataset.itemId;
        const portionIdx = parseInt(btn.dataset.portionIdx, 10);
        state.selectedPortions[itemId] = portionIdx;

        // Update UI
        const item = MENU_DATA.items.find(i => i.id === itemId);
        if (item) {
          const parent = btn.closest(".portion-switch-container");
          parent.querySelectorAll(".portion-toggle-btn").forEach((b, idx) => {
            b.classList.toggle("active", idx === portionIdx);
          });
          const card = btn.closest(".menu-card");
          const priceSpan = card.querySelector(`#price-display-${itemId}`);
          const unitSpan = card.querySelector(".price-unit-tag");
          if (priceSpan) priceSpan.innerText = `${item.portions[portionIdx].price} ₺`;
          if (unitSpan) unitSpan.innerText = item.portions[portionIdx].name;
        }
      });
    });
  }

  // ==================== 3. PRODUCT DETAIL MODAL ====================
  window.openProductDetail = function(itemId) {
    const item = MENU_DATA.items.find(i => i.id === itemId);
    if (!item) return;

    state.currentModalItem = item;
    state.currentModalPortionIdx = state.selectedPortions[item.id] || 0;

    modalItemImage.src = item.image;
    modalItemName.innerText = item.name;
    modalItemDesc.innerText = item.description;

    if (item.badge) {
      modalItemBadge.innerText = item.badge;
      modalItemBadge.style.display = "block";
    } else {
      modalItemBadge.style.display = "none";
    }

    if (item.hasPortions) {
      modalPortionSection.style.display = "block";
      modalPortionOptions.innerHTML = item.portions.map((p, idx) => `
        <div class="portion-radio-card ${idx === state.currentModalPortionIdx ? "selected" : ""}" data-idx="${idx}">
          <span class="portion-radio-name">${p.name}</span>
          <span class="portion-radio-price">${p.price} ₺</span>
        </div>
      `).join("");

      modalPortionOptions.querySelectorAll(".portion-radio-card").forEach(card => {
        card.addEventListener("click", () => {
          const idx = parseInt(card.dataset.idx, 10);
          state.currentModalPortionIdx = idx;
          state.selectedPortions[item.id] = idx;
          modalPortionOptions.querySelectorAll(".portion-radio-card").forEach((c, i) => {
            c.classList.toggle("selected", i === idx);
          });
          modalItemPrice.innerText = `${item.portions[idx].price} ₺`;
          renderMenuItems();
        });
      });
      modalItemPrice.innerText = `${item.portions[state.currentModalPortionIdx].price} ₺`;
    } else {
      modalPortionSection.style.display = "none";
      modalItemPrice.innerText = `${item.price} ₺`;
    }

    productModal.classList.add("active");
  };

  btnCloseProductModal.addEventListener("click", () => {
    productModal.classList.remove("active");
  });

  btnModalCloseBottom.addEventListener("click", () => {
    productModal.classList.remove("active");
  });

  // ==================== 4. SEARCH & FILTERS ====================
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    clearSearchBtn.style.display = state.searchQuery ? "block" : "none";
    renderMenuItems();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.style.display = "none";
    renderMenuItems();
  });

  btnResetFilter.addEventListener("click", () => {
    state.searchQuery = "";
    state.activeCategory = "all";
    searchInput.value = "";
    clearSearchBtn.style.display = "none";
    renderCategories();
    renderMenuItems();
  });

  // ==================== 5. DIALOGS & MODALS ====================
  // Wi-Fi
  function openWifi() {
    wifiModal.classList.add("active", "center-align");
  }
  btnOpenWifi.addEventListener("click", openWifi);
  btnWifiChip.addEventListener("click", openWifi);
  btnCloseWifiModal.addEventListener("click", () => {
    wifiModal.classList.remove("active", "center-align");
  });

  btnCopyWifi.addEventListener("click", () => {
    navigator.clipboard.writeText("mevlana42").then(() => {
      showToast("Wi-Fi şifresi panoya kopyalandı! (mevlana42)");
    }).catch(() => {
      showToast("Wi-Fi Şifresi: mevlana42");
    });
  });

  // Info
  function openInfo() {
    infoModal.classList.add("active", "center-align");
  }
  btnOpenInfo.addEventListener("click", openInfo);
  btnHoursChip.addEventListener("click", openInfo);
  btnCloseInfoModal.addEventListener("click", () => {
    infoModal.classList.remove("active", "center-align");
  });

  // Share button
  btnFooterShare.addEventListener("click", () => {
    if (navigator.share) {
      navigator.share({
        title: "Çiftlik Mevlana Pide & Lahmacun QR Menü",
        text: "Çiftlik Mevlana Pide & Lahmacun güncel lezzet menüsü",
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast("Menü linki panoya kopyalandı!");
    }
  });

  // Close modals when clicking overlay
  [productModal, wifiModal, infoModal].forEach(modal => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active", "center-align");
      }
    });
  });

  // Toast Notification Helper
  function showToast(message) {
    const toastContainer = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = "opacity 0.3s ease, transform 0.3s ease";
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-15px)";
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  // Initial Run
  renderCategories();
  renderMenuItems();
});
