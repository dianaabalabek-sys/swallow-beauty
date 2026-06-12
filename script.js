// --- ALL COMPREHENSIVE PRODUCT DATA SYSTEM ARCHITECTURE ---
const PRODUCTS_DATA = [
    {
        id: "p1",
        name: "PRECISION INK EYELINER",
        category: "eyes",
        price: 32.00,
        primaryImg: "photo/product21.jpeg",
        secondaryImg: "photo/product1.jpeg",
        description: "An ultra-fine liquid eyeliner pen designed for professional artistry. Delivers a dramatic, rich-matte line with unmatched precision and up to 24 hours of waterproof smudge-resistant wear.",
        shades: ["01 NUDE BEIGE", "02 SOFT PINK", "03 DUSTY ROSE", "04 MAUVE PINK", "05 WARM CORAL", "06 CLASSIC RED", "07 DEEP BERRY", "08 CHOCOLATE"],
        isBestSeller: true,
        isNewArrival: false
    },
    {
        id: "p2",
        name: "LES CILS ALLONGÉS MASCARA",
        category: "eyes",
        price: 39.00,
        primaryImg: "photo/product22.jpeg",
        secondaryImg: "photo/product2.jpeg",
        description: "An exquisite lengthening mascara that acts as architecture for lashes. Separate, define, and extend every fiber smoothly without clumping for a beautifully elevated gaze.",
        shades: ["01 ULTRA BLACK"],
        isBestSeller: true,
        isNewArrival: false
    },
    {
        id: "p3",
        name: "BROW SCULPT GEL",
        category: "eyes",
        price: 30.00,
        primaryImg: "photo/product23.jpeg",
        secondaryImg: "photo/product3.jpeg",
        description: "A clear, lightweight shaping gel that tames and locks brow hairs in place with a natural, flexible hold. Nourishing formulation provides an instant laminated look.",
        shades: [],
        isBestSeller: false,
        isNewArrival: true
    },
    {
        id: "p4",
        name: "VELVET EYE PENCIL",
        category: "eyes",
        price: 28.00,
        primaryImg: "photo/product24.jpeg",
        secondaryImg: "photo/product4.jpeg",
        description: "Creamy eyeliner pencil with intense color application that blends into an elegant smoky veil before setting into a permanent water-safe satin layer.",
        shades: ["01 DEEP BLACK", "02 COFFEE BROWN", "03 CHOCOLATE BROWN", "04 GRAPHITE GRAY", "05 NAVY BLUE", "06 FOREST GREEN", "07 PLUM PURPLE", "08 DARK BROWN", "09 BRONZE BROWN", "10 TAUPE", "11 PEARL WHITE", "12 NUDE BEIGE"],
        isBestSeller: false,
        isNewArrival: false
    },
    {
        id: "p5",
        name: "LES PALETTES DE REVE",
        category: "eyes",
        price: 72.00,
        primaryImg: "photo/product25.jpeg",
        secondaryImg: "photo/product5.jpeg",
        description: "A curation of timeless eyeshadow multi-textures. From luxurious velvet mattes to high-reflection crystalline top-coats, compose endless modern visual stories.",
        shades: [],
        isBestSeller: false,
        isNewArrival: true
    },
    {
        id: "p6",
        name: "LIQUID FOUNDATION",
        category: "face",
        price: 58.00,
        primaryImg: "photo/product26.jpeg",
        secondaryImg: "photo/product6.jpeg",
        description: "Breathable skin-fusion fluid offering customizable, radiant medium coverage. Infused with pure floral extracts to improve skin bounce and light refraction over time.",
        shades: ["01 ALABASTER", "02 IVORY", "03 PORCELAIN", "04 NATURAL BEIGE", "05 SAND", "06 HONEY"],
        isBestSeller: true,
        isNewArrival: false
    },
    {
        id: "p7",
        name: "POWDER BRONZER",
        category: "face",
        price: 68.00,
        primaryImg: "photo/product27.jpeg",
        secondaryImg: "photo/product7.jpeg",
        description: "Micro-milled warmth encapsulated in a buttery geometric powder structure. Effortlessly shapes features with a seamless, radiant sunkissed luxury finish.",
        shades: ["01 LIGHT SHADOW", "02 MEDIUM SCULPT", "03 DEEP DEFINITION"],
        isBestSeller: false,
        isNewArrival: false
    },
    {
        id: "p8",
        name: "SOFT VEIL BLUSH",
        category: "face",
        price: 52.00,
        primaryImg: "photo/product28.jpeg",
        secondaryImg: "photo/product8.jpeg",
        description: "Impart an atmospheric flush of romantic color with this hybrid cream-to-powder blush. Blurs pore textures while depositing airy, sophisticated radiance.",
        shades: ["01 PETAL PINK", "02 ROSY BLOOM", "03 PEONY MIST", "04 MAUVE HAZE", "05 APRICOT VEIL", "06 BERRY SOFT"],
        isBestSeller: true,
        isNewArrival: false
    },
    {
        id: "p9",
        name: "SOFT BLUR PRESSED POWDER",
        category: "face",
        price: 55.00,
        primaryImg: "photo/product30.jpeg",
        secondaryImg: "photo/product10.jpeg",
        description: "An incredibly lightweight translucent finishing agent. Extinguishes oily shine zones instantly while diffusing ambient light to hide skin surface lines.",
        shades: ["01 PORCELAIN", "02 IVORY", "03 VANILLA", "04 BEIGE", "05 SAND", "06 HONEY"],
        isBestSeller: false,
        isNewArrival: false
    },
    {
        id: "p10",
        name: "AURA GLOW HIGHLIGHTER",
        category: "face",
        price: 54.00,
        primaryImg: "photo/product31.jpeg",
        secondaryImg: "photo/product11.jpeg",
        description: "A multi-dimensional illuminating pan that mimics pure candlelight. Translucent base suspension allows hyper-reflective micro-crystals to glisten organically.",
        shades: ["01 PEARL GLOW", "02 CHAMPAGNE GLOW", "03 ROSE GLOW", "04 GOLDEN GLOW", "05 PINK GLOW", "06 BRONZE GLOW", "07 LILAC GLOW", "08 DEEP GLOW"],
        isBestSeller: false,
        isNewArrival: true
    },
    {
        id: "p11",
        name: "SIGNATURE BRUSH COLLECTION",
        category: "face",
        price: 120.00,
        primaryImg: "photo/product32.jpeg",
        secondaryImg: "photo/product12.jpeg",
        description: "A collection of 5 custom hand-sculpted application tools. Fitted with ultra-soft synthetic fibres and rose-gold metallic hardware for timeless ergonomics.",
        shades: [],
        isBestSeller: false,
        isNewArrival: false
    },
    {
        id: "p12",
        name: "MAKEUP SETTING SPRAY",
        category: "face",
        price: 45.00,
        primaryImg: "photo/product33.jpeg",
        secondaryImg: "photo/product13.jpeg",
        description: "An advanced global mist formulation setting cosmetics completely for 16-hour endurance. Refreshes skin with organic botanical hydrators.",
        shades: [],
        isBestSeller: false,
        isNewArrival: true
    },
    {
        id: "p13",
        name: "PRECISION LIP PENCIL",
        category: "lips",
        price: 26.00,
        primaryImg: "photo/product34.jpeg",
        secondaryImg: "photo/product14.jpeg",
        description: "Sculpt and outline lips smoothly with a non-drying, high-pigment velvety core matrix that prevents lipstick bleeding and deepens dimensions.",
        shades: ["01 NUDE BEIGE", "02 SOFT PINK", "03 DUSTY ROSE", "04 MAUVE PINK", "05 WARM CORAL", "06 CLASSIC RED", "07 DEEP BERRY", "08 CHOCOLATE"],
        isBestSeller: false,
        isNewArrival: false
    },
    {
        id: "p14",
        name: "LE BAISER DE SOIE LIPSTICK",
        category: "lips",
        price: 48.00,
        primaryImg: "photo/product35.jpeg",
        secondaryImg: "photo/product15.jpeg",
        description: "The absolute standard of premium lip color expression. Pure rich pigments suspended inside nourishing plant emollients drape lips in silk satin comfort.",
        shades: ["01 ROSY BEIGE", "02 PINK NUDE", "03 MAUVE ROSE", "04 MILK TEA PINK", "05 SOFT PEONY", "06 BERRY GLAZE", "07 CHERRY BLOSSOM", "08 ROSEWOOD", "09 PINK CHERRY", "10 PLUM ROSE"],
        isBestSeller: true,
        isNewArrival: false
    },
    {
        id: "p15",
        name: "L'HUILE DE PÉTALE LIP OIL",
        category: "lips",
        price: 42.00,
        primaryImg: "photo/product36.jpeg",
        secondaryImg: "photo/product16.jpeg",
        description: "A rich, protective high-shine lip therapy. Combines the reflective mirror texture of a luxury gloss with the deeply restorative comfort of a plant oil extract blend.",
        shades: ["01 CLEAR GLOW", "02 ROSE SHEER", "03 PEACH BLOOM", "04 BERRY GLAZE", "05 PINK VEIL", "06 NUDE HONEY"],
        isBestSeller: false,
        isNewArrival: true
    }
];

// --- LUXURY RUNTIME STATE APPLICATION ENGINE ---
let cart = JSON.parse(localStorage.getItem('swallow_beauty_cart')) || [];
let activeCategoryFilter = "all";
let currentSearchQuery = "";
let currentModalProductId = null;

// --- ELEMENT REFERENCE REGISTER CACHE ---
const dom = {
    navLinks: document.querySelectorAll('.nav-link-item'),
    views: document.querySelectorAll('.app-view'),
    bestSellers: document.getElementById('best-sellers-container'),
    newArrivals: document.getElementById('new-arrivals-container'),
    shopCatalogue: document.getElementById('shop-catalogue-container'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    searchInput: document.getElementById('product-search-input'),
    emptySearchMsg: document.getElementById('empty-search-message'),
    shopTitle: document.getElementById('shop-title-text'),
    
    // Nav Structural Entities
    logoBtn: document.getElementById('brand-logo-btn'),
    mobileToggle: document.querySelector('.mobile-nav-toggle'),
    navContainer: document.querySelector('.nav-links'),
    searchToggle: document.querySelector('.search-toggle-btn'),
    cartToggle: document.querySelector('.cart-toggle-btn'),
    cartBadge: document.querySelector('.cart-badge'),
    
    // Storage Drawer Components
    cartOverlay: document.getElementById('cart-drawer-overlay'),
    closeCartBtn: document.getElementById('close-cart-btn'),
    cartItemsContainer: document.getElementById('cart-items-container'),
    cartCountVal: document.getElementById('cart-drawer-count'),
    cartSubtotalVal: document.getElementById('cart-subtotal-val'),
    checkoutBtn: document.getElementById('proceed-checkout-btn'),
    
    // Detail Modal Structural Entities
    productModal: document.getElementById('product-modal'),
    closeModalBtn: document.getElementById('close-modal-btn'),
    modalImg: document.getElementById('modal-product-img'),
    modalName: document.getElementById('modal-product-name'),
    modalPrice: document.getElementById('modal-product-price'),
    modalDesc: document.getElementById('modal-product-desc'),
    modalShadeGroup: document.getElementById('modal-shade-group'),
    modalShadeSelect: document.getElementById('modal-shade-select'),
    modalQty: document.getElementById('modal-qty-select'),
    modalDecrement: document.getElementById('qty-decrement-btn'),
    modalIncrement: document.getElementById('qty-increment-btn'),
    modalAddToCartBtn: document.getElementById('modal-add-to-cart-btn'),
    
    // Checkout Forms & Success Modals
    checkoutForm: document.getElementById('checkout-submission-form'),
    checkoutItemsContainer: document.getElementById('checkout-items-list'),
    summarySubtotal: document.getElementById('summary-subtotal'),
    summaryTotal: document.getElementById('summary-total'),
    successOverlay: document.getElementById('success-overlay'),
    successOrderNum: document.getElementById('success-order-number'),
    successContinueBtn: document.getElementById('success-continue-btn'),
    
    // Static Action Direct Anchors
    shopCollectionBtn: document.querySelector('.shop-collection-btn'),
    newsletterForm: document.getElementById('newsletter-form')
};

// --- CORE LIFE-CYCLE INITIALIZATION FLOW ---
document.addEventListener("DOMContentLoaded", () => {
    initViewRouter();
    renderHomePageSections();
    renderCatalogueGrid();
    updateCartUI();
    registerCoreEventHandlers();
});

// --- SINGLE PAGE APPARATUS HASH VIEW NAVIGATION ENGINE ---
function initViewRouter() {
    const handleRoute = () => {
        const hash = window.location.hash || '#home';
        let viewId = 'home-view';
        
        if (hash.startsWith('#shop')) {
            viewId = 'shop-view';
            const urlParams = new URLSearchParams(hash.split('?')[1] || '');
            const categoryParam = urlParams.get('cat');
            if (categoryParam) {
                activeCategoryFilter = categoryParam;
                syncFilterButtonsState(categoryParam);
            }
        } else if (hash === '#checkout') {
            viewId = 'checkout-view';
            buildCheckoutSummaryInvoice();
        }

        // Cycle rendering view states cleanly
        dom.views.forEach(view => view.classList.remove('active'));
        const activeView = document.getElementById(viewId);
        if (activeView) {
            activeView.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Synchronize header links highlighting structures
        dom.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === hash || 
               (hash.startsWith('#shop') && link.getAttribute('href').startsWith('#shop'))) {
                link.classList.add('active');
            }
        });
        
        // Retract navigation panels for responsiveness
        dom.navContainer.classList.remove('open');
        dom.mobileToggle.classList.remove('open');
    };

    window.addEventListener('hashchange', handleRoute);
    handleRoute();
}

// --- CATALOG CONTENT BUILDER MATRIX ENGINE ---
function renderHomePageSections() {
    const bestSellersArr = PRODUCTS_DATA.filter(p => p.isBestSeller);
    const newArrivalsArr = PRODUCTS_DATA.filter(p => p.isNewArrival);

    dom.bestSellers.innerHTML = bestSellersArr.map(p => generateProductCardHTML(p)).join('');
    dom.newArrivals.innerHTML = newArrivalsArr.map(p => generateProductCardHTML(p)).join('');
}

function renderCatalogueGrid() {
    let filtered = PRODUCTS_DATA;

    // Categorical matching filter pipeline checks
    if (activeCategoryFilter !== "all") {
        filtered = filtered.filter(p => p.category === activeCategoryFilter);
    }

    // High fidelity multi-tier text character matching engine (Name, Category, Shade Name lookup keys)
    if (currentSearchQuery.trim() !== "") {
        const query = currentSearchQuery.toLowerCase().trim();
        filtered = filtered.filter(p => {
            const matchName = p.name.toLowerCase().includes(query);
            const matchCategory = p.category.toLowerCase().includes(query);
            const matchShade = p.shades.some(shade => shade.toLowerCase().includes(query));
            return matchName || matchCategory || matchShade;
        });
    }

    // Dynamic node mapping layout generations
    if (filtered.length === 0) {
        dom.shopCatalogue.innerHTML = "";
        dom.emptySearchMsg.classList.remove('hidden');
    } else {
        dom.emptySearchMsg.classList.add('hidden');
        dom.shopCatalogue.innerHTML = filtered.map(p => generateProductCardHTML(p)).join('');
    }
}

function generateProductCardHTML(product) {
    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-img-frame" onclick="openProductDetailModal('${product.id}')">
                <img src="${product.primaryImg}" class="img-primary" alt="${product.name} Front Shot" loading="lazy">
                <img src="${product.secondaryImg}" class="img-hover" alt="${product.name} Creative Shot" loading="lazy">
            </div>
            <div class="product-meta-desc">
                <h3 class="product-title-lbl" onclick="openProductDetailModal('${product.id}')">${product.name}</h3>
                <div class="product-price-lbl">$${product.price.toFixed(2)}</div>
                <button class="btn btn-primary fast-add-cart-btn" onclick="handleFastAddToCart(event, '${product.id}')">ADD TO CART</button>
            </div>
        </div>
    `;
}

function syncFilterButtonsState(filterValue) {
    dom.filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-filter') === filterValue);
    });
    const capFirst = filterValue.charAt(0).toUpperCase() + filterValue.slice(1);
    dom.shopTitle.innerText = filterValue === "all" ? "All Products" : `${capFirst} Collection`;
}

// --- POPUP WINDOW COMPONENT CONTROLLER SYSTEMS ---
function openProductDetailModal(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    currentModalProductId = productId;
    dom.modalImg.src = product.primaryImg;
    dom.modalName.innerText = product.name;
    dom.modalPrice.innerText = `$${product.price.toFixed(2)}`;
    dom.modalDesc.innerText = product.description;
    dom.modalQty.value = 1;

    // Shade list population execution tree parsing
    if (product.shades.length > 0) {
        dom.modalShadeGroup.style.display = "block";
        dom.modalShadeSelect.innerHTML = product.shades.map(s => `<option value="${s}">${s}</option>`).join('');
    } else {
        dom.modalShadeGroup.style.display = "none";
        dom.modalShadeSelect.innerHTML = "";
    }

    dom.productModal.classList.add('open');
}

function closeProductDetailModal() {
    dom.productModal.classList.remove('open');
    currentModalProductId = null;
}

// --- TRANSACTION DATA CACHE OPERATIONS MANAGEMENT SYSTEMS ---
function handleFastAddToCart(event, productId) {
    event.stopPropagation();
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    // Use absolute zero index safe parameters if shades are present on fast add interactions
    const selectedShade = product.shades.length > 0 ? product.shades[0] : null;
    pushItemToCartMemory(product, selectedShade, 1);
}

function pushItemToCartMemory(product, shade, qty) {
    const targetItem = cart.find(item => item.id === product.id && item.shade === shade);

    if (targetItem) {
        targetItem.quantity += qty;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.primaryImg,
            shade: shade,
            quantity: qty
        });
    }

    syncCartStorageState();
    updateCartUI();
    openCartDrawerPane();
}

function syncCartStorageState() {
    localStorage.setItem('swallow_beauty_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    dom.cartBadge.innerText = totalCount;
    dom.cartCountVal.innerText = totalCount;
    dom.cartSubtotalVal.innerText = `$${subtotal.toFixed(2)}`;

    // Build comprehensive structured item presentation layouts inside side panels
    if (cart.length === 0) {
        dom.cartItemsContainer.innerHTML = `<div class="cart-empty-msg">Your selection bag is empty.</div>`;
    } else {
        dom.cartItemsContainer.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <div class="cart-item-shade">${item.shade ? `Shade: ${item.shade}` : 'Standard Edition'}</div>
                    <div class="cart-item-meta">
                        <span class="cart-item-qty">Qty: ${item.quantity}</span>
                        <div class="cart-item-price-block">
                            <span class="cart-item-indiv-price">each: $${item.price.toFixed(2)}</span>
                            <span class="cart-item-total-price">$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="removeCartItemByIndex(${index})">Remove Item</button>
                </div>
            </div>
        `).join('');
    }
}

function removeCartItemByIndex(index) {
    cart.splice(index, 1);
    syncCartStorageState();
    updateCartUI();
    if (window.location.hash === '#checkout') {
        buildCheckoutSummaryInvoice();
    }
}

function openCartDrawerPane() {
    dom.cartOverlay.classList.add('open');
}

function closeCartDrawerPane() {
    dom.cartOverlay.classList.remove('open');
}

// --- ORDER SUMMARY GENERATION ENGINE INJECTORS ---
function buildCheckoutSummaryInvoice() {
    if (cart.length === 0) {
        dom.checkoutItemsContainer.innerHTML = `<div class="cart-empty-msg">Your order manifests no contents currently.</div>`;
        dom.summarySubtotal.innerText = "$0.00";
        dom.summaryTotal.innerText = "$0.00";
        return;
    }

    // Build absolute clarity lists with full item information specifications
    dom.checkoutItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item" style="background: var(--cls-white); padding: 20px; margin-bottom: 15px; border-radius: var(--radius-premium); box-shadow: var(--shadow-soft);">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img" style="width: 70px; height: 90px; margin-right: 5px;">
            <div class="cart-item-info">
                <h4 class="cart-item-name" style="font-size: 1.1rem; line-height:1.2;">${item.name}</h4>
                <div style="font-size: 0.75rem; margin-top:4px; font-weight:600; color:var(--cls-primary-rose); text-transform:uppercase;">
                    ${item.shade ? `Shade: ${item.shade}` : 'Standard Edition'}
                </div>
                <div class="cart-item-meta" style="margin-top: 10px;">
                    <span class="cart-item-qty" style="font-size: 0.85rem;">Quantity: <strong>${item.quantity}</strong></span>
                    <span class="cart-item-total-price" style="font-size:0.95rem;">$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            </div>
        </div>
    `).join('');

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    dom.summarySubtotal.innerText = `$${subtotal.toFixed(2)}`;
    dom.summaryTotal.innerText = `$${subtotal.toFixed(2)}`;
}

// --- SYSTEM CENTRAL ASYNCHRONOUS EVENTS HANDLER SYSTEM ENGINE ---
function registerCoreEventHandlers() {
    // Structural overlay toggle controls bindings
    dom.cartToggle.addEventListener('click', openCartDrawerPane);
    dom.closeCartBtn.addEventListener('click', closeCartDrawerPane);
    dom.cartOverlay.addEventListener('click', (e) => {
        if (e.target === dom.cartOverlay) closeCartDrawerPane();
    });

    // Modal popup lifecycle toggle links bindings
    dom.closeModalBtn.addEventListener('click', closeProductDetailModal);
    dom.productModal.addEventListener('click', (e) => {
        if (e.target === dom.productModal) closeProductDetailModal();
    });

    // Deep routing view swap interactions link anchors bindings
    dom.searchToggle.addEventListener('click', () => {
        window.location.hash = "#shop";
        setTimeout(() => dom.searchInput.focus(), 200);
    });

    dom.searchInput.addEventListener('input', (e) => {
        currentSearchQuery = e.target.value;
        renderCatalogueGrid();
    });

    dom.filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            activeCategoryFilter = btn.getAttribute('data-filter');
            syncFilterButtonsState(activeCategoryFilter);
            renderCatalogueGrid();
        });
    });

    // Direct interface path modifiers 
    dom.logoBtn.addEventListener('click', () => { window.location.hash = "#home"; });
    dom.shopCollectionBtn.addEventListener('click', () => { window.location.hash = "#shop"; });
    
    document.querySelectorAll('.category-direct-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const cat = this.getAttribute('data-filter');
            activeCategoryFilter = cat;
            syncFilterButtonsState(cat);
            renderCatalogueGrid();
            window.location.hash = `#shop?cat=${cat}`;
        });
    });

    // Action execution injection inside modal screens
    dom.modalAddToCartBtn.addEventListener('click', () => {
        if (!currentModalProductId) return;
        const product = PRODUCTS_DATA.find(p => p.id === currentModalProductId);
        const shade = product.shades.length > 0 ? dom.modalShadeSelect.value : null;
        const qty = parseInt(dom.modalQty.value) || 1;

        pushItemToCartMemory(product, shade, qty);
        closeProductDetailModal();
    });

    // Numerical item parameter toggles
    dom.modalDecrement.addEventListener('click', () => {
        let val = parseInt(dom.modalQty.value) || 1;
        if (val > 1) dom.modalQty.value = val - 1;
    });
    dom.modalIncrement.addEventListener('click', () => {
        let val = parseInt(dom.modalQty.value) || 1;
        dom.modalQty.value = val + 1;
    });

    // Routing step processing validation
    dom.checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert("Your selection catalog bag contains no items. Please select a dynamic creation item first.");
            return;
        }
        closeCartDrawerPane();
        window.location.hash = "#checkout";
    });

    // Simulated Checkout Submission Handler with Stripe payment layout mimicry
    dom.checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Compute static order number reference structures
        const generatedOrderNum = Math.floor(10000 + Math.random() * 90000);
        dom.successOrderNum.innerText = generatedOrderNum;

        // Reset memory array variables without altering presentation DOM elements context values abruptly
        cart = [];
        syncCartStorageState();
        updateCartUI();
        dom.checkoutForm.reset();

        // Build continuous dynamic invoice representation outputs summary as clear visual metrics
        buildCheckoutSummaryInvoice();

        // Display luxury persistent modal notification layouts safely
        dom.successOverlay.classList.add('open');
    });

    dom.successContinueBtn.addEventListener('click', () => {
        dom.successOverlay.classList.remove('open');
        window.location.hash = "#home";
    });

    // Mobile Responsive Navbar Drawer Controls Mechanics
    dom.mobileToggle.addEventListener('click', () => {
        dom.mobileToggle.classList.toggle('open');
        dom.navContainer.classList.toggle('open');
    });

    // Static Newsletter Confirmation Messaging Systems
    dom.newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Welcome to the inner circle. You have successfully joined the SWALLOW BEAUTY community.");
        dom.newsletterForm.reset();
    });
}