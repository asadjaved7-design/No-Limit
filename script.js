
document.addEventListener("DOMContentLoaded", () => {

  // ===================================
  // PRODUCT DATABASE
  // ===================================

  const products = {
    "last-one": {
      id: "last-one",
      name: "LAST ONE",
      category: "INTENSE",
      price: 4500,
      image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
      description: "An unforgettable fragrance for the man who commands attention. A sophisticated, deep and confident scent for memorable occasions."
    },

    "after-dark": {
      id: "after-dark",
      name: "AFTER DARK",
      category: "ORIENTAL",
      price: 4800,
      image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=85",
      description: "A mysterious fragrance inspired by the elegance of the night. Rich, warm and captivating, designed for after-hours sophistication."
    },

    "no-limit": {
      id: "no-limit",
      name: "NO LIMIT",
      category: "FRESH",
      price: 4200,
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=85",
      description: "The signature expression of the brand. A confident, versatile fragrance for men who believe there are no boundaries."
    },

    "pure-instinct": {
      id: "pure-instinct",
      name: "PURE INSTINCT",
      category: "INTENSE",
      price: 4600,
      image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=900&q=85",
      description: "Bold, distinctive and expressive. A fragrance created for the man who trusts his instincts and defines his own identity."
    }
  };

  // ===================================
  // ELEMENTS
  // ===================================

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  const cartToggle = document.getElementById("cartToggle");
  const cartClose = document.getElementById("cartClose");
  const cartDrawer = document.getElementById("cartDrawer");
  const drawerOverlay = document.getElementById("drawerOverlay");

  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const drawerCount = document.getElementById("drawerCount");
  const cartSubtotal = document.getElementById("cartSubtotal");

  const productModal = document.getElementById("productModal");
  const modalContent = document.getElementById("modalContent");
  const modalClose = document.getElementById("modalClose");

  const searchToggle = document.getElementById("searchToggle");
  const searchPanel = document.getElementById("searchPanel");
  const searchInput = document.getElementById("searchInput");
  const searchClose = document.getElementById("searchClose");

  const toast = document.getElementById("toast");

  let cart = loadCart();
  let toastTimer;

  // ===================================
  // HELPERS
  // ===================================

  function formatPrice(price) {
    return "Rs. " + Number(price).toLocaleString("en-PK");
  }

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem("noLimitCart") || "[]");

      if (!Array.isArray(saved)) return [];

      return saved.filter(item =>
        products[item.id] &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 99
      );
    } catch {
      return [];
    }
  }

  function saveCart() {
    localStorage.setItem("noLimitCart", JSON.stringify(cart));
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("active");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("active");
    }, 2600);
  }

  function closeSearch() {
    searchPanel.classList.remove("active");
  }

  // ===================================
  // MOBILE NAVIGATION
  // ===================================

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // ===================================
  // SEARCH
  // ===================================

  searchToggle.addEventListener("click", () => {
    searchPanel.classList.toggle("active");

    if (searchPanel.classList.contains("active")) {
      searchInput.focus();
    }
  });

  searchClose.addEventListener("click", closeSearch);

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();

    document.querySelectorAll(".product-card").forEach(card => {
      const name = card.querySelector("h3").textContent.toLowerCase();
      const category = card.dataset.category.toLowerCase();

      card.classList.toggle(
        "hidden",
        !name.includes(query) && !category.includes(query)
      );
    });
  });

  // ===================================
  // PRODUCT FILTERS
  // ===================================

  document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      const filter = button.dataset.filter;

      searchInput.value = "";

      document.querySelectorAll(".product-card").forEach(card => {

        const category = card.dataset.category;

        const matches = filter === "all" || category === filter;

        card.classList.toggle("hidden", !matches);

      });

    });

  });

  // ===================================
  // CART DRAWER
  // ===================================

  function openCart() {
    cartDrawer.classList.add("active");
    drawerOverlay.classList.add("active");
    cartDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeCart() {
    cartDrawer.classList.remove("active");
    drawerOverlay.classList.remove("active");
    cartDrawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  cartToggle.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  drawerOverlay.addEventListener("click", closeCart);

  document.getElementById("continueShopping").addEventListener("click", () => {
    closeCart();
    document.getElementById("collection").scrollIntoView({
      behavior: "smooth"
    });
  });

  // ===================================
  // ADD TO CART
  // ===================================

  function addToCart(id) {

    const product = products[id];

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {

      if (existing.quantity >= 99) {
        showToast("Maximum quantity reached.");
        return;
      }

      existing.quantity++;

    } else {

      cart.push({
        id: id,
        quantity: 1
      });

    }

    saveCart();
    renderCart();

    showToast(product.name + " ADDED TO YOUR BAG");

  }

  document.querySelectorAll(".add-btn").forEach(button => {

    button.addEventListener("click", () => {
      addToCart(button.dataset.product);
    });

  });

  // ===================================
  // RENDER CART
  // ===================================

  function renderCart() {

    const totalQuantity = cart.reduce(
      (sum, item) => sum + item.quantity, 0
    );

    const subtotal = cart.reduce((sum, item) => {
      return sum + products[item.id].price * item.quantity;
    }, 0);

    cartCount.textContent = totalQuantity;
    drawerCount.textContent = "(" + totalQuantity + ")";
    cartSubtotal.textContent = formatPrice(subtotal);

    const checkoutBtn = document.getElementById("checkoutBtn");

    checkoutBtn.disabled = cart.length === 0;

    if (cart.length === 0) {

      cartItems.innerHTML = `
        <div class="empty-cart">
          <span>NL.</span>
          <p>Your bag is currently empty.</p>
          <button class="btn btn-gold" id="continueShopping">
            EXPLORE FRAGRANCES
          </button>
        </div>
      `;

      document.getElementById("continueShopping")
        .addEventListener("click", () => {
          closeCart();
          document.getElementById("collection").scrollIntoView({
            behavior: "smooth"
          });
        });

      return;
    }

    cartItems.innerHTML = cart.map(item => {

      const product = products[item.id];

      return `
        <div class="cart-item">

          <img src="${product.image}" alt="${product.name}">

          <div>
            <h4>${product.name}</h4>
            <p>${formatPrice(product.price)}</p>

            <div class="quantity-control">

              <button
                data-action="decrease"
                data-id="${product.id}"
                aria-label="Decrease quantity"
              >−</button>

              <span>${item.quantity}</span>

              <button
                data-action="increase"
                data-id="${product.id}"
                aria-label="Increase quantity"
              >+</button>

            </div>

            <button
              class="remove-item"
              data-action="remove"
              data-id="${product.id}"
            >REMOVE</button>

          </div>

          <strong>${formatPrice(product.price * item.quantity)}</strong>

        </div>
      `;

    }).join("");

  }

  cartItems.addEventListener("click", event => {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = button.dataset.id;
    const action = button.dataset.action;

    const item = cart.find(product => product.id === id);

    if (!item) return;

    if (action === "increase") {
      if (item.quantity < 99) {
        item.quantity++;
      } else {
        showToast("Maximum quantity reached.");
      }
    }

    if (action === "decrease") {
      item.quantity--;

      if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
      }
    }

    if (action === "remove") {
      cart = cart.filter(product => product.id !== id);
      showToast("Product removed from your bag.");
    }

    saveCart();
    renderCart();

  });

  // ===================================
  // QUICK VIEW MODAL
  // ===================================

  function openProductModal(id) {

    const product = products[id];

    if (!product) return;

    modalContent.innerHTML = `
      <div class="modal-product-layout">

        <img src="${product.image}" alt="${product.name}">

        <div>

          <p class="eyebrow">NO LIMIT EXCLUSIVE</p>

          <h2>${product.name}</h2>

          <p>${product.description}</p>

          <p class="product-type">
            EAU DE PARFUM · ${product.category}
          </p>

          <strong>${formatPrice(product.price)}</strong>

          <button
            class="btn btn-gold"
            id="modalAddToCart"
            style="width:100%"
          >
            ADD TO BAG +
          </button>

        </div>

      </div>
    `;

    productModal.classList.add("active");
    document.body.classList.add("no-scroll");

    document.getElementById("modalAddToCart")
      .addEventListener("click", () => {

        addToCart(id);
        closeModal();

      });

  }

  function closeModal() {
    productModal.classList.remove("active");

    if (!cartDrawer.classList.contains("active")) {
      document.body.classList.remove("no-scroll");
    }
  }

  document.querySelectorAll(".quick-view").forEach(button => {

    button.addEventListener("click", () => {
      openProductModal(button.dataset.product);
    });

  });

  modalClose.addEventListener("click", closeModal);

  productModal.addEventListener("click", event => {

    if (event.target === productModal) {
      closeModal();
    }

  });

  // ===================================
  // WHATSAPP CHECKOUT
  // ===================================

  document.getElementById("checkoutBtn").addEventListener("click", () => {

    if (cart.length === 0) {
      showToast("Your bag is empty.");
      return;
    }

    // REPLACE WITH YOUR OFFICIAL WHATSAPP NUMBER.
    // Include country code without + or spaces.
    const whatsappNumber = "923001234567";

    const subtotal = cart.reduce((sum, item) => {
      return sum + products[item.id].price * item.quantity;
    }, 0);

    let message = "Hello NO LIMIT! I would like to place an order.%0A%0A";

    cart.forEach(item => {

      const product = products[item.id];

      message +=
        encodeURIComponent(product.name) +
        " x " + item.quantity +
        " - " + encodeURIComponent(formatPrice(product.price * item.quantity)) +
        "%0A";

    });

    message +=
      "%0A" +
      encodeURIComponent("Total: " + formatPrice(subtotal)) +
      "%0A%0A" +
      encodeURIComponent("Please share the order confirmation and delivery details.");

    const url = "https://wa.me/" + whatsappNumber + "?text=" + message;

    window.open(url, "_blank", "noopener,noreferrer");

  });

  // ===================================
  // NEWSLETTER
  // ===================================

  document.getElementById("newsletterForm").addEventListener("submit", event => {

    event.preventDefault();

    const email = document.getElementById("newsletterEmail");
    const message = document.getElementById("newsletterMessage");

    if (!email.checkValidity()) {
      email.reportValidity();
      return;
    }

    // Demo interaction only. Connect a backend or email service
    // to save actual newsletter subscriptions.
    message.textContent = "Thank you! You are on our exclusive list.";

    email.value = "";

  });

  // ===================================
  // KEYBOARD ACCESSIBILITY
  // ===================================

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeCart();
      closeModal();
      closeSearch();

      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    }

  });

  // ===================================
  // FOOTER YEAR
  // ===================================

  document.getElementById("year").textContent =
    new Date().getFullYear();

  // ===================================
  // INITIALIZE
  // ===================================

  renderCart();

});
