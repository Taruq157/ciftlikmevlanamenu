// Çiftlik Mevlana Pide & Lahmacun Elektronik QR Menü - Dinamik Kart Stepper & Sipariş Mantığı

document.addEventListener("DOMContentLoaded", () => {
  // App State
  const state = {
    selectedCategory: null, // null = Kategori Seçim Ekranı, string = Seçilen Kategori ID'si
    searchQuery: "",
    selectedPortions: {}, // itemId -> portion index (0 or 1)
    cart: [], // { id, name, portionName, price, quantity, image }
    currentModalItem: null,
    currentModalPortionIdx: 0,
    currentModalQty: 1
  };

  // DOM Elements - Views
  const categorySelectionView = document.getElementById("category-selection-view");
  const mainCategoryCardsGrid = document.getElementById("main-category-cards-grid");
  const productsView = document.getElementById("products-view");
  const btnBackToCategories = document.getElementById("btn-back-to-categories");
  const currentCategoryTitle = document.getElementById("current-category-title");
  const currentCategoryBadge = document.getElementById("current-category-badge");
  const menuContent = document.getElementById("menu-content");

  // DOM Elements - Search
  const searchInput = document.getElementById("menu-search-input");
  const clearSearchBtn = document.getElementById("btn-clear-search");
  const searchResultsInfo = document.getElementById("search-results-info");
  const searchResultsText = document.getElementById("search-results-text");
  const btnResetFilter = document.getElementById("btn-reset-filter");

  // DOM Elements - Floating Cart & Drawer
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

  // ==================== HELPER FUNCTIONS FOR CART & PORTIONS ====================
  function getActivePortionName(item) {
    if (item.hasPortions) {
      const pIdx = state.selectedPortions[item.id] || 0;
      return item.portions[pIdx].name;
    }
    return item.unit || "Porsiyon";
  }

  function getActivePrice(item) {
    if (item.hasPortions) {
      const pIdx = state.selectedPortions[item.id] || 0;
      return item.portions[pIdx].price;
    }
    return item.price;
  }

  function getItemCartQty(itemId, portionName) {
    const found = state.cart.find(c => c.id === itemId && c.portionName === portionName);
    return found ? found.quantity : 0;
  }

  // ==================== 1. RENDER MAIN CATEGORY SELECTION CARDS ====================
  function renderCategorySelectionScreen() {
    mainCategoryCardsGrid.innerHTML = "";
    
    MENU_DATA.mainCategories.forEach(cat => {
      const card = document.createElement("div");
      card.className = "main-category-card";
      card.dataset.categoryId = cat.id;
      card.innerHTML = `
        <img src="${cat.image}" alt="${cat.name}" class="category-card-bg-img" loading="lazy">
        <div class="category-card-overlay"></div>
        <div class="category-card-content">
          <div class="category-card-left">
            <div class="category-card-icon-box">${cat.icon}</div>
            <div class="category-card-texts">
              <h3>${cat.name}</h3>
              <p>${cat.subtitle}</p>
            </div>
          </div>
          <div class="category-card-arrow-badge">
            <span class="category-badge-pill">${cat.badge}</span>
            <div class="category-arrow-circle"><i class="fa-solid fa-chevron-right"></i></div>
          </div>
        </div>
      `;

      card.addEventListener("click", () => {
        selectCategory(cat.id);
      });

      mainCategoryCardsGrid.appendChild(card);
    });
  }

  // Open Category & Show Products View
  function selectCategory(categoryId) {
    state.selectedCategory = categoryId;
    const cat = MENU_DATA.mainCategories.find(c => c.id === categoryId);

    if (cat) {
      currentCategoryTitle.innerHTML = `${cat.icon} ${cat.name}`;
      currentCategoryBadge.innerText = cat.itemCount;
    }

    categorySelectionView.style.display = "none";
    productsView.style.display = "block";
    searchResultsInfo.style.display = "none";

    renderCategoryProducts();
    window.scrollTo({ top: productsView.offsetTop - 70, behavior: "smooth" });
  }

  // Back to Main Categories
  function backToCategories() {
    state.selectedCategory = null;
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.style.display = "none";
    searchResultsInfo.style.display = "none";

    productsView.style.display = "none";
    categorySelectionView.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  btnBackToCategories.addEventListener("click", backToCategories);
  btnResetFilter.addEventListener("click", backToCategories);

  // ==================== 2. RENDER PRODUCTS ====================
  function renderCategoryProducts() {
    let itemsToRender = [];

    if (state.searchQuery.trim() !== "") {
      const query = state.searchQuery.toLowerCase().trim();
      itemsToRender = MENU_DATA.items.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.description.toLowerCase().includes(query)
      );

      currentCategoryTitle.innerText = "Arama Sonuçları";
      currentCategoryBadge.innerText = `${itemsToRender.length} Ürün`;
      searchResultsInfo.style.display = "flex";
      searchResultsText.innerText = `"${state.searchQuery}" araması için ${itemsToRender.length} lezzet bulundu`;
    } else {
      itemsToRender = MENU_DATA.items.filter(item => item.categoryId === state.selectedCategory);
    }

    if (itemsToRender.length === 0) {
      menuContent.innerHTML = `
        <div class="menu-empty-state">
          <i class="fa-solid fa-magnifying-glass" style="font-size: 2.5rem; color: var(--brand-green-vibrant); margin-bottom: 1rem;"></i>
          <h3>Aradığınız Lezzet Bulunamadı</h3>
          <p class="text-muted">Lütfen farklı bir arama terimi deneyin veya kategorilere dönün.</p>
          <button class="btn-green-action mt-3" style="max-width: 200px; margin: 1rem auto;" onclick="document.getElementById('btn-back-to-categories').click()">Kategorilere Dön</button>
        </div>
      `;
      return;
    }

    menuContent.innerHTML = `
      <div class="menu-items-grid">
        ${itemsToRender.map(item => generateItemCardHtml(item)).join("")}
      </div>
    `;

    attachCardEventListeners();
  }

  // Generate HTML for a Single Card
  function generateItemCardHtml(item) {
    let priceDisplay = "";
    let portionSelectorHtml = "";
    const activePortionName = getActivePortionName(item);
    const currentQty = getItemCartQty(item.id, activePortionName);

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
              <span class="price-unit-tag">${activePortionName}</span>
              <span class="card-price-val" id="price-display-${item.id}">${priceDisplay}</span>
            </div>
            
            <div class="card-action-container" id="card-action-${item.id}">
              ${generateActionContentHtml(item.id, currentQty)}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Helper: Generates either the '+ Ekle' button or the '[-] [qty] [+]' Stepper
  function generateActionContentHtml(itemId, qty) {
    if (qty > 0) {
      return `
        <div class="card-stepper-control" onclick="event.stopPropagation();">
          <button class="card-stepper-btn btn-card-minus" data-item-id="${itemId}" title="Azalt">
            <i class="fa-solid fa-minus"></i>
          </button>
          <span class="card-stepper-qty">${qty}</span>
          <button class="card-stepper-btn btn-card-plus" data-item-id="${itemId}" title="Artır">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      `;
    } else {
      return `
        <button class="btn-quick-add" data-item-id="${itemId}" title="Sipariş Listesine Ekle">
          <i class="fa-solid fa-plus"></i>
          <span>Ekle</span>
        </button>
      `;
    }
  }

  // Updates the action container for a specific card based on current portion & cart state
  function updateCardActionUI(itemId) {
    const actionContainer = document.getElementById(`card-action-${itemId}`);
    if (!actionContainer) return;

    const item = MENU_DATA.items.find(i => i.id === itemId);
    if (!item) return;

    const activePortion = getActivePortionName(item);
    const qty = getItemCartQty(itemId, activePortion);

    actionContainer.innerHTML = generateActionContentHtml(itemId, qty);
    attachActionListenersForCard(itemId);
  }

  // Attach event listeners to in-card action buttons (+ Ekle, +, -)
  function attachActionListenersForCard(itemId) {
    const actionContainer = document.getElementById(`card-action-${itemId}`);
    if (!actionContainer) return;

    const item = MENU_DATA.items.find(i => i.id === itemId);
    if (!item) return;

    // + Ekle button
    const btnAdd = actionContainer.querySelector(".btn-quick-add");
    if (btnAdd) {
      btnAdd.addEventListener("click", (e) => {
        e.stopPropagation();
        const portionName = getActivePortionName(item);
        const price = getActivePrice(item);
        modifyCartItem(item, portionName, price, 1);
        showToast(`"${item.name}" (${portionName}) sipariş listesine eklendi`);
      });
    }

    // Plus (+) button
    const btnPlus = actionContainer.querySelector(".btn-card-plus");
    if (btnPlus) {
      btnPlus.addEventListener("click", (e) => {
        e.stopPropagation();
        const portionName = getActivePortionName(item);
        const price = getActivePrice(item);
        modifyCartItem(item, portionName, price, 1);
      });
    }

    // Minus (-) button
    const btnMinus = actionContainer.querySelector(".btn-card-minus");
    if (btnMinus) {
      btnMinus.addEventListener("click", (e) => {
        e.stopPropagation();
        const portionName = getActivePortionName(item);
        const price = getActivePrice(item);
        modifyCartItem(item, portionName, price, -1);
      });
    }
  }

  // Attach all card event listeners
  function attachCardEventListeners() {
    // Portion toggle buttons (1 Porsiyon vs 1.5 Porsiyon)
    document.querySelectorAll(".portion-toggle-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const itemId = btn.dataset.itemId;
        const portionIdx = parseInt(btn.dataset.portionIdx, 10);
        state.selectedPortions[itemId] = portionIdx;

        const item = MENU_DATA.items.find(i => i.id === itemId);
        if (item) {
          // Update toggle active classes
          const parent = btn.closest(".portion-switch-container");
          parent.querySelectorAll(".portion-toggle-btn").forEach((b, idx) => {
            b.classList.toggle("active", idx === portionIdx);
          });

          // Update card price & unit label
          const card = btn.closest(".menu-card");
          const priceSpan = card.querySelector(`#price-display-${itemId}`);
          const unitSpan = card.querySelector(".price-unit-tag");
          const newPortion = item.portions[portionIdx];

          if (priceSpan) priceSpan.innerText = `${newPortion.price} ₺`;
          if (unitSpan) unitSpan.innerText = newPortion.name;

          // Seamlessly update action button: switches to '+ Ekle' if 0, or stepper if already in cart!
          updateCardActionUI(itemId);
        }
      });
    });

    // Attach action listeners for each card
    MENU_DATA.items.forEach(item => {
      attachActionListenersForCard(item.id);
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
          updateCardActionUI(item.id);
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

    modifyCartItem(item, portionName, singlePrice, state.currentModalQty);
    showToast(`"${item.name}" (${portionName}) sipariş listesine eklendi`);
    productModal.classList.remove("active");
  });

  btnCloseProductModal.addEventListener("click", () => {
    productModal.classList.remove("active");
  });

  // ==================== 4. CART & MASA SİPARİŞ SİSTEMİ ====================
  function modifyCartItem(item, portionName, price, delta) {
    const existing = state.cart.find(c => c.id === item.id && c.portionName === portionName);
    if (existing) {
      existing.quantity += delta;
      if (existing.quantity <= 0) {
        const index = state.cart.indexOf(existing);
        state.cart.splice(index, 1);
      }
    } else if (delta > 0) {
      state.cart.push({
        id: item.id,
        name: item.name,
        portionName: portionName,
        price: price,
        quantity: delta,
        image: item.image
      });
    }

    updateCartUI();
    updateCardActionUI(item.id);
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
    const cartItem = state.cart[index];
    const item = MENU_DATA.items.find(i => i.id === cartItem.id);

    cartItem.quantity += delta;
    if (cartItem.quantity <= 0) {
      state.cart.splice(index, 1);
    }

    updateCartUI();
    if (item) {
      updateCardActionUI(item.id);
    }
  };

  cartBarTrigger.addEventListener("click", () => {
    cartDrawer.classList.add("active");
  });

  btnCloseCartDrawer.addEventListener("click", () => {
    cartDrawer.classList.remove("active");
  });

  btnClearCart.addEventListener("click", () => {
    if (confirm("Sipariş listenizdeki tüm ürünleri temizlemek istiyor musunuz?")) {
      const affectedItemIds = state.cart.map(c => c.id);
      state.cart = [];
      updateCartUI();
      cartDrawer.classList.remove("active");
      affectedItemIds.forEach(id => updateCardActionUI(id));
      showToast("Sipariş listesi temizlendi");
    }
  });

  // Receipt Modal Elements
  const receiptModal = document.getElementById("receipt-modal");
  const btnCloseReceiptModal = document.getElementById("btn-close-receipt-modal");
  const btnDoneReceipt = document.getElementById("btn-done-receipt");
  const receiptLiveTime = document.getElementById("receipt-live-time");
  const receiptItemsList = document.getElementById("receipt-items-list");
  const receiptTotalItemsCount = document.getElementById("receipt-total-items-count");
  const receiptGrandTotalVal = document.getElementById("receipt-grand-total-val");

  // ==================== 4.1 MODERN ADİSYON KAĞIDI FONKSİYONLARI ====================
  function openReceiptModal() {
    if (state.cart.length === 0) {
      showToast("Sipariş listeniz boş. Lütfen önce menüden ürün ekleyin.");
      return;
    }

    // Live Date & Time formatting
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    receiptLiveTime.innerText = `${day}.${month}.${year} • ${hours}:${minutes}`;

    // Render Items
    receiptItemsList.innerHTML = state.cart.map(item => `
      <div class="receipt-item-row">
        <div class="receipt-item-details">
          <strong>${item.name}</strong>
          <span>${item.portionName}</span>
        </div>
        <div class="receipt-item-qty">${item.quantity}x</div>
        <div class="receipt-item-price">${item.price * item.quantity} ₺</div>
      </div>
    `).join("");

    const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    receiptTotalItemsCount.innerText = `${state.cart.length} Kalem (${totalCount} Adet)`;
    receiptGrandTotalVal.innerText = `${totalPrice} ₺`;

    // Close cart drawer if open and open receipt modal
    cartDrawer.classList.remove("active");
    receiptModal.classList.add("active", "center-align");
  }

  btnShowWaiter.addEventListener("click", openReceiptModal);

  btnCloseReceiptModal.addEventListener("click", () => {
    receiptModal.classList.remove("active", "center-align");
  });

  btnDoneReceipt.addEventListener("click", () => {
    receiptModal.classList.remove("active", "center-align");
  });

  // ==================== 5. SEARCH LOGIC ====================
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    clearSearchBtn.style.display = state.searchQuery ? "block" : "none";

    if (state.searchQuery.trim() !== "") {
      categorySelectionView.style.display = "none";
      productsView.style.display = "block";
      renderCategoryProducts();
    } else {
      if (state.selectedCategory) {
        renderCategoryProducts();
      } else {
        backToCategories();
      }
    }
  });

  clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.style.display = "none";
    if (state.selectedCategory) {
      renderCategoryProducts();
    } else {
      backToCategories();
    }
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
  [productModal, cartDrawer, wifiModal, infoModal, receiptModal].forEach(modal => {
    if (!modal) return;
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

  // Initial Run - Start with Category Selection Screen
  renderCategorySelectionScreen();
});
