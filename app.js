// Çiftlik Mevlana Pide & Lahmacun Elektronik QR Menü - Masa Sipariş Listesi Mantığı

document.addEventListener("DOMContentLoaded", () => {
  // App State
  const state = {
    activeCategory: "all",
    searchQuery: "",
    selectedPortions: {}, // itemId -> portion index (0 or 1)
    cart: [], // { id, name, portionName, price, quantity, image }
    currentModalItem: null,
    currentModalPortionIdx: 0,
    currentModalQty: 1
  };

  // DOM Elements
  const categoriesBar = document.getElementById("categories-bar");
  const menuContent = document.getElementById("menu-content");
  const searchInput = document.getElementById("menu-search-input");
  const clearSearchBtn = document.getElementById("btn-clear-search");
  const searchResultsInfo = document.getElementById("search-results-info");
  const searchResultsText = document.getElementById("search-results-text");
  const btnResetFilter = document.getElementById("btn-reset-filter");

  // Floating Cart & Drawer Elements
  const floatingCartBar = document.getElementById("floating-cart-bar");
  const cartBarTrigger = document.getElementById("cart-bar-trigger");
  const cartTotalQty = document.getElementById("cart-total-qty");
  const cartItemsSummary = document.getElementById("cart-items-summary");
  const cartTotalPrice = document.getElementById("cart-total-price");

  const cartDrawer = document.getElementById("cart-drawer");
  const btnCloseCartDrawer = document.getElementById("btn-close-cart-drawer");
  const cartDrawerItemsList = document.getElementById("cart-drawer-items-list");
  const drawerGrandTotal = document.getElementById("drawer-grand-total");
  const btnClearCart = document.getElementById("btn-clear-cart");
  const btnShowWaiter = document.getElementById("btn-show-waiter");

  // Detail Modal Elements
  const productModal = document.getElementById("product-modal");
  const btnCloseProductModal = document.getElementById("btn-close-product-modal");
  const modalItemImage = document.getElementById("modal-item-image");
  const modalItemBadge = document.getElementById("modal-item-badge");
  const modalItemName = document.getElementById("modal-item-name");
  const modalItemPrice = document.getElementById("modal-item-price");
  const modalItemDesc = document.getElementById("modal-item-desc");
  const modalPortionSection = document.getElementById("modal-portion-section");
  const modalPortionOptions = document.getElementById("modal-portion-options");
  const modalQtyVal = document.getElementById("modal-qty-val");
  const btnModalQtyMinus = document.getElementById("btn-modal-qty-minus");
  const btnModalQtyPlus = document.getElementById("btn-modal-qty-plus");
  const btnModalAddCart = document.getElementById("btn-modal-add-cart");
  const btnModalAddText = document.getElementById("btn-modal-add-text");

  // Quick Action Dialogs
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
            <button class="btn-quick-add" data-item-id="${item.id}" title="Sipariş Listesine Ekle">
              <i class="fa-solid fa-plus"></i>
              <span>Ekle</span>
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

    // Quick Add Button (+ Ekle)
    document.querySelectorAll(".btn-quick-add").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const itemId = btn.dataset.itemId;
        const item = MENU_DATA.items.find(i => i.id === itemId);
        if (!item) return;

        let portionName = "";
        let price = 0;
        if (item.hasPortions) {
          const pIdx = state.selectedPortions[item.id] || 0;
          portionName = item.portions[pIdx].name;
          price = item.portions[pIdx].price;
        } else {
          portionName = item.unit || "Porsiyon";
          price = item.price;
        }

        addToCart(item, portionName, price, 1);
        showToast(`"${item.name}" (${portionName}) sipariş listesine eklendi`);
      });
    });
  }

  // ==================== 3. PRODUCT DETAIL MODAL ====================
  window.openProductDetail = function(itemId) {
    const item = MENU_DATA.items.find(i => i.id === itemId);
    if (!item) return;

    state.currentModalItem = item;
    state.currentModalQty = 1;
    state.currentModalPortionIdx = state.selectedPortions[item.id] || 0;

    modalItemImage.src = item.image;
    modalItemName.innerText = item.name;
    modalItemDesc.innerText = item.description;
    modalQtyVal.innerText = "1";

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
          updateModalPriceDisplay();
        });
      });
    } else {
      modalPortionSection.style.display = "none";
    }

    updateModalPriceDisplay();
    productModal.classList.add("active");
  };

  function updateModalPriceDisplay() {
    const item = state.currentModalItem;
    if (!item) return;

    let singlePrice = item.hasPortions ? item.portions[state.currentModalPortionIdx].price : item.price;
    let total = singlePrice * state.currentModalQty;

    modalItemPrice.innerText = `${singlePrice} ₺`;
    btnModalAddText.innerText = `Listeye Ekle (${total} ₺)`;
  }

  btnModalQtyMinus.addEventListener("click", () => {
    if (state.currentModalQty > 1) {
      state.currentModalQty--;
      modalQtyVal.innerText = state.currentModalQty;
      updateModalPriceDisplay();
    }
  });

  btnModalQtyPlus.addEventListener("click", () => {
    state.currentModalQty++;
    modalQtyVal.innerText = state.currentModalQty;
    updateModalPriceDisplay();
  });

  btnModalAddCart.addEventListener("click", () => {
    const item = state.currentModalItem;
    if (!item) return;

    let portionName = item.hasPortions ? item.portions[state.currentModalPortionIdx].name : (item.unit || "Porsiyon");
    let singlePrice = item.hasPortions ? item.portions[state.currentModalPortionIdx].price : item.price;

    addToCart(item, portionName, singlePrice, state.currentModalQty);
    showToast(`"${item.name}" (${portionName}) sipariş listesine eklendi`);
    productModal.classList.remove("active");
    renderMenuItems();
  });

  btnCloseProductModal.addEventListener("click", () => {
    productModal.classList.remove("active");
  });

  // ==================== 4. CART & MASA SİPARİŞ SİSTEMİ ====================
  function addToCart(item, portionName, price, quantity) {
    const existing = state.cart.find(c => c.id === item.id && c.portionName === portionName);
    if (existing) {
      existing.quantity += quantity;
    } else {
      state.cart.push({
        id: item.id,
        name: item.name,
        portionName: portionName,
        price: price,
        quantity: quantity,
        image: item.image
      });
    }
    updateCartUI();
  }

  function updateCartUI() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (totalCount > 0) {
      floatingCartBar.style.display = "block";
      cartTotalQty.innerText = totalCount;
      cartItemsSummary.innerText = `${totalCount} Adet lezzet seçildi`;
      cartTotalPrice.innerText = `${totalPrice} ₺`;
      drawerGrandTotal.innerText = `${totalPrice} ₺`;
    } else {
      floatingCartBar.style.display = "none";
      drawerGrandTotal.innerText = "0 ₺";
    }

    renderCartDrawerItems();
  }

  function renderCartDrawerItems() {
    if (state.cart.length === 0) {
      cartDrawerItemsList.innerHTML = `
        <div class="menu-empty-state" style="padding: 2.5rem 1rem;">
          <i class="fa-solid fa-receipt" style="font-size: 2.2rem; color: var(--brand-green-vibrant); margin-bottom: 0.75rem;"></i>
          <h4 style="font-size: 1.1rem; color: #fff; margin-bottom: 4px;">Sipariş Listeniz Boş</h4>
          <p class="text-muted">Menüdeki lezzetlerin yanındaki <strong>'+ Ekle'</strong> butonuna basarak listenizi oluşturabilirsiniz.</p>
        </div>
      `;
      return;
    }

    cartDrawerItemsList.innerHTML = state.cart.map((item, idx) => `
      <div class="cart-item-row">
        <div class="cart-item-name-info">
          <strong>${item.name}</strong>
          <span>${item.portionName} • ${item.price} ₺</span>
        </div>
        <div class="cart-item-controls">
          <div class="quantity-controller" style="padding: 2px;">
            <button class="qty-btn" style="width: 28px; height: 28px;" onclick="window.changeCartQty(${idx}, -1)">
              <i class="fa-solid fa-minus" style="font-size: 0.75rem;"></i>
            </button>
            <span class="qty-display" style="min-width: 24px; font-size: 0.95rem;">${item.quantity}</span>
            <button class="qty-btn" style="width: 28px; height: 28px;" onclick="window.changeCartQty(${idx}, 1)">
              <i class="fa-solid fa-plus" style="font-size: 0.75rem;"></i>
            </button>
          </div>
          <div class="cart-item-subtotal">${item.price * item.quantity} ₺</div>
        </div>
      </div>
    `).join("");
  }

  window.changeCartQty = function(index, delta) {
    if (!state.cart[index]) return;
    state.cart[index].quantity += delta;
    if (state.cart[index].quantity <= 0) {
      state.cart.splice(index, 1);
    }
    updateCartUI();
  };

  cartBarTrigger.addEventListener("click", () => {
    cartDrawer.classList.add("active");
  });

  btnCloseCartDrawer.addEventListener("click", () => {
    cartDrawer.classList.remove("active");
  });

  btnClearCart.addEventListener("click", () => {
    if (confirm("Sipariş listenizdeki tüm ürünleri temizlemek istiyor musunuz?")) {
      state.cart = [];
      updateCartUI();
      cartDrawer.classList.remove("active");
      showToast("Sipariş listesi temizlendi");
    }
  });

  btnShowWaiter.addEventListener("click", () => {
    alert("Sipariş listeniz hazır!\n\nGarsonumuz masanıza geldiğinde bu ekranı göstererek siparişinizi saniyeler içinde verebilirsiniz.\n\nAfiyet olsun!");
  });

  // ==================== 5. SEARCH & FILTERS ====================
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

  // ==================== 6. DIALOGS & MODALS ====================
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
  [productModal, cartDrawer, wifiModal, infoModal].forEach(modal => {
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
