/* ═══════════════════════════════════════════════════════════════════
   Udupi Rasam — South Indian Restaurant
   app.js  |  Full Application Logic
   ═══════════════════════════════════════════════════════════════════

   TABLE OF CONTENTS
   1. MENU DATA
   2. STATE
   3. PERSISTENCE
   4. TOAST
   5. CART
   6. WISHLIST
   7. RENDER HELPERS
   8. MENU RENDER
   9. CART UI
   10. WISHLIST UI
   11. NAVIGATION & SEARCH
   12. CHECKOUT
   13. THEME
   14. SCROLL & MOBILE MENU
   15. INIT
   ═══════════════════════════════════════════════════════════════════ */


/* ─────────────────────────────────────────────────────────────────
   1. MENU DATA
   ───────────────────────────────────────────────────────────────── */

const MENU = [
  /* ── South Indian Mains ── */
  {
    id: 1,
    name: "Masala Dosa",
    category: "South Indian",
    emoji: "🫓",
    desc: "Crispy golden crepe filled with spiced potato masala, served with coconut chutney & sambar.",
    price: 89,
    rating: 4.9,
    reviews: 2341,
    badge: "bestseller",
    img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80",
  },
  {
    id: 2,
    name: "Idli Sambar (4 pcs)",
    category: "South Indian",
    emoji: "🍚",
    desc: "Soft steamed rice cakes served with piping hot lentil sambar and three chutneys.",
    price: 69,
    rating: 4.8,
    reviews: 1870,
    badge: "bestseller",
    img: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=600&q=80",
  },
  {
    id: 3,
    name: "Uttapam (Onion)",
    category: "South Indian",
    emoji: "🥞",
    desc: "Thick, soft rice pancake topped with onions, tomatoes, green chillies and coriander.",
    price: 79,
    rating: 4.7,
    reviews: 980,
    badge: null,
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80",
  },
  {
    id: 4,
    name: "Medu Vada (2 pcs)",
    category: "South Indian",
    emoji: "🍩",
    desc: "Crispy fried lentil doughnuts with a soft centre, served with coconut chutney & sambar.",
    price: 59,
    rating: 4.8,
    reviews: 1540,
    badge: "bestseller",
    img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80",
  },
  {
    id: 5,
    name: "Pongal (Khara)",
    category: "South Indian",
    emoji: "🥣",
    desc: "Comforting rice-lentil porridge tempered with ghee, cumin, black pepper and cashews.",
    price: 75,
    rating: 4.6,
    reviews: 720,
    badge: null,
    img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
  },
  {
    id: 6,
    name: "Ghee Roast Dosa",
    category: "South Indian",
    emoji: "🥐",
    desc: "Extra crispy dosa roasted in generous farm-fresh ghee for that deep golden crunch.",
    price: 109,
    rating: 4.9,
    reviews: 1890,
    badge: "special",
    img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80",
  },
  {
    id: 7,
    name: "Rava Idli",
    category: "South Indian",
    emoji: "🍱",
    desc: "Fluffy semolina idlis studded with cashews and carrots — a Bengaluru classic.",
    price: 79,
    rating: 4.7,
    reviews: 640,
    badge: "new",
    img: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=600&q=80",
  },
  {
    id: 8,
    name: "Bisi Bele Bath",
    category: "South Indian",
    emoji: "🍲",
    desc: "Karnataka's beloved one-pot of rice, lentils and vegetables in a spiced tamarind broth.",
    price: 99,
    rating: 4.8,
    reviews: 1120,
    badge: "special",
    img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
  },

  /* ── Snacks ── */
  {
    id: 9,
    name: "Bread Bajji",
    category: "Snacks",
    emoji: "🍞",
    desc: "Golden-fried bread slices coated in a spiced chickpea batter — street food perfection.",
    price: 49,
    rating: 4.5,
    reviews: 860,
    badge: null,
    img: "https://images.unsplash.com/photo-1607116667981-ff4b6b461ad2?w=600&q=80",
  },
  {
    id: 10,
    name: "Murukku (100g)",
    category: "Snacks",
    emoji: "🌀",
    desc: "Crunchy spiral rice-flour snack with sesame seeds, fried to crispy perfection.",
    price: 39,
    rating: 4.6,
    reviews: 540,
    badge: null,
    img: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=600&q=80",
  },
  {
    id: 11,
    name: "Paniyaram (6 pcs)",
    category: "Snacks",
    emoji: "🫐",
    desc: "Crispy-outside, soft-inside rice dumplings with onion, ginger and mustard tempering.",
    price: 65,
    rating: 4.7,
    reviews: 790,
    badge: "new",
    img: "https://images.unsplash.com/photo-1607116667981-ff4b6b461ad2?w=600&q=80",
  },
  {
    id: 12,
    name: "Bajji Platter",
    category: "Snacks",
    emoji: "🍽️",
    desc: "Mixed platter of onion, potato and chilli bajjis with green chutney dipping sauce.",
    price: 89,
    rating: 4.8,
    reviews: 1020,
    badge: "bestseller",
    img: "https://images.unsplash.com/photo-1607116667981-ff4b6b461ad2?w=600&q=80",
  },
  {
    id: 13,
    name: "Chakli (150g)",
    category: "Snacks",
    emoji: "🌸",
    desc: "Crunchy wheel-shaped snack made from rice flour and spices — perfect with chai.",
    price: 55,
    rating: 4.5,
    reviews: 430,
    badge: null,
    img: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=600&q=80",
  },

  /* ── Tea & Coffee ── */
  {
    id: 14,
    name: "Filter Coffee",
    category: "Tea & Coffee",
    emoji: "☕",
    desc: "Authentic South Indian filter coffee brewed with chicory, topped with frothy milk.",
    price: 35,
    rating: 4.9,
    reviews: 3120,
    badge: "bestseller",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
  },
  {
    id: 15,
    name: "Masala Chai",
    category: "Tea & Coffee",
    emoji: "🍵",
    desc: "Spiced tea brewed with ginger, cardamom, cinnamon and cloves in full-cream milk.",
    price: 30,
    rating: 4.8,
    reviews: 2640,
    badge: "bestseller",
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80",
  },
  {
    id: 16,
    name: "Elaichi Tea",
    category: "Tea & Coffee",
    emoji: "🌿",
    desc: "Delicate cardamom-infused tea — light, aromatic and wonderfully calming.",
    price: 28,
    rating: 4.7,
    reviews: 880,
    badge: null,
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80",
  },
  {
    id: 17,
    name: "Cold Coffee",
    category: "Tea & Coffee",
    emoji: "🧊",
    desc: "Chilled coffee blended with milk and ice cream — thick, creamy and refreshing.",
    price: 55,
    rating: 4.7,
    reviews: 1200,
    badge: "new",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80",
  },
  {
    id: 18,
    name: "Lemon Tea",
    category: "Tea & Coffee",
    emoji: "🍋",
    desc: "Light black tea with a squeeze of lemon and a touch of honey — zesty and refreshing.",
    price: 25,
    rating: 4.5,
    reviews: 590,
    badge: null,
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80",
  },

  /* ── Sweets ── */
  {
    id: 19,
    name: "Kesari Bath",
    category: "Sweets",
    emoji: "🌟",
    desc: "Silky semolina halwa with saffron, cardamom, ghee and cashews — pure indulgence.",
    price: 55,
    rating: 4.8,
    reviews: 1340,
    badge: "bestseller",
    img: "https://images.unsplash.com/photo-1602153508851-9985a7a1c2b1?w=600&q=80",
  },
  {
    id: 20,
    name: "Payasam (Bowl)",
    category: "Sweets",
    emoji: "🥛",
    desc: "Creamy rice pudding slow-cooked with jaggery, cardamom and roasted cashews.",
    price: 65,
    rating: 4.7,
    reviews: 940,
    badge: null,
    img: "https://images.unsplash.com/photo-1602153508851-9985a7a1c2b1?w=600&q=80",
  },
  {
    id: 21,
    name: "Mysore Pak (100g)",
    category: "Sweets",
    emoji: "🟡",
    desc: "The legendary ghee-rich chickpea fudge from Mysore — melt-in-your-mouth perfection.",
    price: 80,
    rating: 4.9,
    reviews: 1760,
    badge: "special",
    img: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=600&q=80",
  },
  {
    id: 22,
    name: "Paal Kozhukattai",
    category: "Sweets",
    emoji: "🫗",
    desc: "Soft rice dumplings simmered in sweetened coconut milk — a festive Tamil classic.",
    price: 70,
    rating: 4.6,
    reviews: 520,
    badge: "new",
    img: "https://images.unsplash.com/photo-1602153508851-9985a7a1c2b1?w=600&q=80",
  },

  /* ── Rice Meals ── */
  {
    id: 23,
    name: "Full Meals (Thali)",
    category: "Rice Meals",
    emoji: "🍛",
    desc: "Full banana-leaf feast: rice, rasam, sambar, 3 curries, papad, pickle & payasam.",
    price: 149,
    rating: 4.9,
    reviews: 2870,
    badge: "bestseller",
    img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
  },
  {
    id: 24,
    name: "Curd Rice",
    category: "Rice Meals",
    emoji: "🍚",
    desc: "Tempered curd rice with mustard, curry leaves and pomegranate — soul food at its finest.",
    price: 69,
    rating: 4.7,
    reviews: 1090,
    badge: null,
    img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
  },
  {
    id: 25,
    name: "Lemon Rice",
    category: "Rice Meals",
    emoji: "🟡",
    desc: "Tangy rice tossed with turmeric, peanuts, mustard seeds and a burst of lemon.",
    price: 79,
    rating: 4.6,
    reviews: 830,
    badge: null,
    img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
  },
  {
    id: 26,
    name: "Tamarind Rice",
    category: "Rice Meals",
    emoji: "🍋",
    desc: "Puliogare — rice in a rich tamarind paste with peanuts and traditional spices.",
    price: 79,
    rating: 4.7,
    reviews: 720,
    badge: "special",
    img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
  },
];

const CATEGORIES = [
  { name: "All",           emoji: "🍽️" },
  { name: "South Indian",  emoji: "🫓" },
  { name: "Snacks",        emoji: "🍟" },
  { name: "Tea & Coffee",  emoji: "☕" },
  { name: "Sweets",        emoji: "🍮" },
  { name: "Rice Meals",    emoji: "🍛" },
];


/* ─────────────────────────────────────────────────────────────────
   2. STATE
   ───────────────────────────────────────────────────────────────── */

let state = {
  cart:            JSON.parse(localStorage.getItem("ur-cart")     || "[]"),
  wishlist:        JSON.parse(localStorage.getItem("ur-wishlist") || "[]"),
  activeCategory:  "All",
  searchQuery:     "",
  theme:           localStorage.getItem("ur-theme") || "light",
  cartOpen:        false,
  wishOpen:        false,
  searchOpen:      false,
  mobileMenuOpen:  false,
};


/* ─────────────────────────────────────────────────────────────────
   3. PERSISTENCE
   ───────────────────────────────────────────────────────────────── */

function save() {
  localStorage.setItem("ur-cart",     JSON.stringify(state.cart));
  localStorage.setItem("ur-wishlist", JSON.stringify(state.wishlist));
  localStorage.setItem("ur-theme",    state.theme);
}


/* ─────────────────────────────────────────────────────────────────
   4. TOAST
   ───────────────────────────────────────────────────────────────── */

function toast(msg, type = "info") {
  const container = document.getElementById("toasts");
  if (!container) return;
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = msg;
  container.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("show")));
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 400);
  }, 2800);
}


/* ─────────────────────────────────────────────────────────────────
   5. CART
   ───────────────────────────────────────────────────────────────── */

function addToCart(id) {
  const item  = MENU.find(m => m.id === id);
  if (!item) return;
  const exist = state.cart.find(c => c.id === id);
  if (exist) {
    exist.qty++;
    toast(`+1 ${item.name}`, "success");
  } else {
    state.cart.push({ id, qty: 1 });
    toast(`🛒 ${item.name} added to cart`, "success");
  }
  save();
  renderCartBadge();
  renderCartItems();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(c => c.id !== id);
  save();
  renderCartBadge();
  renderCartItems();
}

function updateQty(id, delta) {
  const item = state.cart.find(c => c.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  save();
  renderCartBadge();
  renderCartItems();
}

function cartCount() {
  return state.cart.reduce((s, c) => s + c.qty, 0);
}

function cartSubtotal() {
  return state.cart.reduce((s, c) => {
    const m = MENU.find(x => x.id === c.id);
    return s + (m ? m.price * c.qty : 0);
  }, 0);
}

function renderCartBadge() {
  const count = cartCount();
  const badge = document.getElementById("cartBadge");
  const count2 = document.getElementById("cartCount");
  if (badge)  { badge.textContent = count; badge.style.display = count > 0 ? "flex" : "none"; }
  if (count2) count2.textContent = count;
}

function renderCartItems() {
  const body    = document.getElementById("cartItems");
  const empty   = document.getElementById("cartEmpty");
  const footer  = document.getElementById("cartFooter");
  const sub     = document.getElementById("cartSubtotal");
  const taxEl   = document.getElementById("cartTax");
  const totalEl = document.getElementById("cartTotal");
  if (!body) return;

  if (state.cart.length === 0) {
    body.innerHTML = "";
    if (empty)  empty.style.display  = "flex";
    if (footer) footer.style.display = "none";
    return;
  }

  if (empty)  empty.style.display  = "none";
  if (footer) footer.style.display = "block";

  const subtotal = cartSubtotal();
  const tax      = Math.round(subtotal * 0.05);
  const total    = subtotal + tax;
  if (sub)     sub.textContent   = `₹${subtotal}`;
  if (taxEl)   taxEl.textContent = `₹${tax}`;
  if (totalEl) totalEl.textContent = `₹${total}`;

  body.innerHTML = state.cart.map(c => {
    const m = MENU.find(x => x.id === c.id);
    if (!m) return "";
    return `
      <div class="cart-item fade-in">
        <img class="cart-item-img" src="${m.img}" alt="${m.name}" />
        <div class="cart-item-info">
          <div class="cart-item-name">${m.name}</div>
          <div class="cart-item-cat">${m.category}</div>
          <div class="cart-item-price">₹${m.price * c.qty}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateQty(${m.id}, -1)">−</button>
            <span class="qty-val">${c.qty}</span>
            <button class="qty-btn" onclick="updateQty(${m.id}, 1)">+</button>
          </div>
        </div>
        <button class="cart-remove" onclick="removeFromCart(${m.id})" title="Remove">×</button>
      </div>`;
  }).join("");
}


/* ─────────────────────────────────────────────────────────────────
   6. WISHLIST
   ───────────────────────────────────────────────────────────────── */

function toggleWishlist(id) {
  const item  = MENU.find(m => m.id === id);
  if (!item) return;
  const idx   = state.wishlist.indexOf(id);
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    toast(`💔 Removed from favourites`, "warn");
  } else {
    state.wishlist.push(id);
    toast(`❤️ ${item.name} saved to favourites`, "success");
  }
  save();
  renderWishBadge();
  renderWishItems();
  // Refresh heart icon on menu card if visible
  const btn = document.querySelector(`.wish-btn[data-id="${id}"]`);
  if (btn) {
    const wished = state.wishlist.includes(id);
    btn.textContent  = wished ? "❤️" : "🤍";
    btn.classList.toggle("active", wished);
  }
}

function renderWishBadge() {
  const count = state.wishlist.length;
  const badge = document.getElementById("wishBadge");
  const cnt   = document.getElementById("wishCount");
  if (badge) { badge.textContent = count; badge.style.display = count > 0 ? "flex" : "none"; }
  if (cnt)   cnt.textContent = count;
}

function renderWishItems() {
  const body  = document.getElementById("wishItems");
  const empty = document.getElementById("wishEmpty");
  if (!body) return;
  if (state.wishlist.length === 0) {
    body.innerHTML = "";
    if (empty) empty.style.display = "flex";
    return;
  }
  if (empty) empty.style.display = "none";
  body.innerHTML = state.wishlist.map(id => {
    const m = MENU.find(x => x.id === id);
    if (!m) return "";
    return `
      <div class="wish-item fade-in">
        <img class="wish-item-img" src="${m.img}" alt="${m.name}" />
        <div class="wish-item-info">
          <div class="wish-item-name">${m.name}</div>
          <div class="wish-item-price">₹${m.price}</div>
        </div>
        <button class="wish-add-btn" onclick="addToCart(${m.id}); toast('🛒 Added to cart', 'success')">+ Cart</button>
        <button class="wish-remove-btn" onclick="toggleWishlist(${m.id})" title="Remove">×</button>
      </div>`;
  }).join("");
}


/* ─────────────────────────────────────────────────────────────────
   7. RENDER HELPERS
   ───────────────────────────────────────────────────────────────── */

function starsHTML(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

function badgeHTML(badge) {
  if (!badge) return "";
  const classes = { bestseller: "badge-bestseller", new: "badge-new", special: "badge-special" };
  const labels  = { bestseller: "🔥 Bestseller", new: "✨ New", special: "⭐ Special" };
  return `<span class="food-badge ${classes[badge] || ""}">${labels[badge] || badge}</span>`;
}


/* ─────────────────────────────────────────────────────────────────
   8. MENU RENDER
   ───────────────────────────────────────────────────────────────── */

function getFilteredMenu() {
  let items = [...MENU];
  if (state.activeCategory !== "All") {
    items = items.filter(m => m.category === state.activeCategory);
  }
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase();
    items = items.filter(m =>
      m.name.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q) ||
      m.desc.toLowerCase().includes(q)
    );
  }
  return items;
}

function renderMenu() {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;
  const items = getFilteredMenu();

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <p>No dishes found for "<strong>${state.searchQuery || state.activeCategory}</strong>"</p>
      </div>`;
    return;
  }

  grid.innerHTML = items.map((m, i) => {
    const wished = state.wishlist.includes(m.id);
    return `
      <div class="food-card fade-in" style="animation-delay:${i * 0.04}s">
        <div class="food-img-wrap">
          <img src="${m.img}" alt="${m.name}" loading="lazy" />
          ${badgeHTML(m.badge)}
          <div class="veg-dot" title="Pure Veg"></div>
          <button class="wish-btn ${wished ? "active" : ""}" data-id="${m.id}"
            onclick="toggleWishlist(${m.id})"
            title="${wished ? "Remove from favourites" : "Add to favourites"}">
            ${wished ? "❤️" : "🤍"}
          </button>
        </div>
        <div class="food-info">
          <div class="food-cat">${m.emoji} ${m.category}</div>
          <div class="food-name">${m.name}</div>
          <div class="food-desc">${m.desc}</div>
          <div class="food-rating">
            <span class="stars">${starsHTML(m.rating)}</span>
            <span class="rating-val">${m.rating}</span>
            <span class="rating-cnt">(${m.reviews.toLocaleString()})</span>
          </div>
          <div class="food-footer">
            <div class="food-price">₹${m.price} <span>/ serving</span></div>
            <div class="card-btns">
              <button class="btn-cart-sm" onclick="addToCart(${m.id})">🛒 Cart</button>
              <button class="btn-buy-sm"  onclick="buyNow(${m.id})">Buy Now</button>
            </div>
          </div>
        </div>
      </div>`;
  }).join("");
}

function renderCategoryPills() {
  const pills = document.getElementById("categoryPills");
  if (!pills) return;
  pills.innerHTML = CATEGORIES.map(c => `
    <button class="cat-pill ${state.activeCategory === c.name ? "active" : ""}"
      onclick="filterCategory('${c.name}')">
      <span class="cat-pill-emoji">${c.emoji}</span>
      ${c.name}
    </button>`).join("");
}

window.filterCategory = function(cat) {
  state.activeCategory = cat;
  state.searchQuery    = "";
  const inp = document.getElementById("searchInput");
  if (inp) inp.value = "";
  renderCategoryPills();
  renderMenu();
  document.getElementById("menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
};


/* ─────────────────────────────────────────────────────────────────
   9. CART UI
   ───────────────────────────────────────────────────────────────── */

window.openCart  = function() {
  state.cartOpen = true;
  document.getElementById("cartSidebar")?.classList.add("open");
  document.getElementById("overlay")?.classList.add("open");
  document.body.style.overflow = "hidden";
};

window.closeCart = function() {
  state.cartOpen = false;
  document.getElementById("cartSidebar")?.classList.remove("open");
  document.getElementById("overlay")?.classList.remove("open");
  document.body.style.overflow = "";
};

window.updateQty      = updateQty;
window.removeFromCart = removeFromCart;
window.addToCart      = addToCart;


/* ─────────────────────────────────────────────────────────────────
   10. WISHLIST UI
   ───────────────────────────────────────────────────────────────── */

window.openWishlist  = function() {
  state.wishOpen = true;
  document.getElementById("wishSidebar")?.classList.add("open");
  document.getElementById("wishOverlay")?.classList.add("open");
  document.body.style.overflow = "hidden";
};

window.closeWishlist = function() {
  state.wishOpen = false;
  document.getElementById("wishSidebar")?.classList.remove("open");
  document.getElementById("wishOverlay")?.classList.remove("open");
  document.body.style.overflow = "";
};

window.toggleWishlist = toggleWishlist;


/* ─────────────────────────────────────────────────────────────────
   11. NAVIGATION & SEARCH
   ───────────────────────────────────────────────────────────────── */

window.handleSearch = function(val) {
  state.searchQuery    = val;
  state.activeCategory = "All";
  renderCategoryPills();
  renderMenu();
};

window.toggleSearch = function() {
  const inp = document.getElementById("searchInput");
  if (!inp) return;
  state.searchOpen = !state.searchOpen;
  inp.classList.toggle("open", state.searchOpen);
  if (state.searchOpen) inp.focus();
  else { inp.value = ""; handleSearch(""); }
};

window.toggleMobileMenu = function() {
  state.mobileMenuOpen = !state.mobileMenuOpen;
  const menu = document.getElementById("mobileNav");
  const ham  = document.getElementById("hamburger");
  if (menu) menu.classList.toggle("open", state.mobileMenuOpen);
  if (ham)  ham.classList.toggle("open", state.mobileMenuOpen);
};

window.closeMobileMenu = function() {
  state.mobileMenuOpen = false;
  document.getElementById("mobileNav")?.classList.remove("open");
  document.getElementById("hamburger")?.classList.remove("open");
};


/* ─────────────────────────────────────────────────────────────────
   12. CHECKOUT
   ───────────────────────────────────────────────────────────────── */

window.checkout = function() {
  if (state.cart.length === 0) { toast("Your cart is empty!", "warn"); return; }
  const orderId = "UR" + Date.now().toString().slice(-8);
  const total   = cartSubtotal() + Math.round(cartSubtotal() * 0.05);

  // Clear cart
  state.cart = [];
  save();
  renderCartBadge();
  renderCartItems();
  closeCart();

  // Show success modal
  const modal     = document.getElementById("successModal");
  const orderEl   = document.getElementById("successOrderId");
  if (orderEl) orderEl.textContent = `Order #${orderId}  ·  ₹${total}`;
  if (modal)   modal.style.display = "flex";

  toast("🎉 Order placed successfully!", "success");
};

window.closeSuccess = function() {
  const modal = document.getElementById("successModal");
  if (modal) modal.style.display = "none";
};

window.buyNow = function(id) {
  addToCart(id);
  openCart();
  toast("✅ Ready to order? Tap Place Order!", "info");
};


/* ─────────────────────────────────────────────────────────────────
   13. THEME
   ───────────────────────────────────────────────────────────────── */

window.toggleTheme = function() {
  state.theme = state.theme === "light" ? "dark" : "light";
  applyTheme();
  save();
};

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const btn = document.getElementById("themeBtn");
  if (btn) btn.textContent = state.theme === "light" ? "🌙" : "☀️";
}


/* ─────────────────────────────────────────────────────────────────
   14. SCROLL & MOBILE NAV INJECT
   ───────────────────────────────────────────────────────────────── */

function setupScrollListener() {
  const nav = document.getElementById("mainNav");
  if (!nav) return;
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 30);
  }, { passive: true });
}

function injectMobileNav() {
  const existing = document.getElementById("mobileNav");
  if (existing) return;
  const nav = document.createElement("div");
  nav.className = "mobile-nav";
  nav.id = "mobileNav";
  nav.innerHTML = `
    <a href="#home"    onclick="closeMobileMenu()">Home</a>
    <a href="#menu"    onclick="closeMobileMenu()">Menu</a>
    <a href="#about"   onclick="closeMobileMenu()">About</a>
    <a href="#contact" onclick="closeMobileMenu()">Contact</a>
  `;
  document.getElementById("mainNav")?.after(nav);
}


/* ─────────────────────────────────────────────────────────────────
   15. INIT
   ───────────────────────────────────────────────────────────────── */

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  renderCategoryPills();
  renderMenu();
  renderCartBadge();
  renderWishBadge();
  renderCartItems();
  renderWishItems();
  setupScrollListener();
  injectMobileNav();
});