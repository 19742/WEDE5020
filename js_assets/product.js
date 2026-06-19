
    // Wait until the web page has completely loaded its HTML structure
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Target the element showing the count in the navbar
    const cartCountElement = document.getElementById("cart-count");
    
    // 2. Target ALL the "Add" buttons across your 7 product cards
    const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
    
    // Initialize our counter variable at 0
    let currentCartTotal = 0;

    // 3. Loop through each button and add a click event listener
    addToCartButtons.forEach((button) => {
        button.addEventListener("click", () => {
            
            // Increment the counter total by 1
            currentCartTotal++;
            
            // Update the HTML text inside the navbar dynamically
            cartCountElement.textContent = currentCartTotal;
            
            // Optional: Give the user visual feedback using an alert or log
            // Find the closest beverage card container to grab the drink's name
            const drinkCard = button.closest(".beverage-card");
            const drinkName = drinkCard.querySelector("h3").textContent;
            
            console.log(`Added ${drinkName} to cart. Total items: ${currentCartTotal}`);
        });
    });

});

document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements for Sidebar Control
    const cartNavLink = document.getElementById("cart-nav-link");
    const cartSidebar = document.getElementById("cart-sidebar");
    const closeCartBtn = document.getElementById("close-cart-btn");
    const cartOverlay = document.getElementById("cart-overlay");
    
    // DOM Elements for Cart Calculations
    const masterCartCount = document.getElementById("cart-count");
    const cartItemsContainer = document.getElementById("cart-items-container");
    const cartTotalPriceDisplay = document.getElementById("cart-total-price");
    const beverageCards = document.querySelectorAll(".beverage-card");

    // State Tracking Data Store
    let cartData = {};

    // --- SIDEBAR TOGGLE MECHANICS ---
    const toggleCart = () => {
        cartSidebar.classList.toggle("open");
        cartOverlay.classList.toggle("open");
        if (cartSidebar.classList.contains("open")) {
            renderCartItems();
        }
    };

    if(cartNavLink) cartNavLink.addEventListener("click", (e) => { e.preventDefault(); toggleCart(); });
    if(closeCartBtn) closeCartBtn.addEventListener("click", toggleCart);
    if(cartOverlay) cartOverlay.addEventListener("click", toggleCart);

    // --- ITEM INTERACTION SCRIPT ---
    beverageCards.forEach((card, index) => {
        const plusBtn = card.querySelector(".plus-btn");
        const minusBtn = card.querySelector(".minus-btn");
        const qtyDisplay = card.querySelector(".item-qty");

        // Parse specific item traits straight out of HTML markup card context
        const name = card.querySelector("h3").textContent;
        const imgSrc = card.querySelector(".card-image").getAttribute("src");
        const priceText = card.querySelector(".price").textContent;
        const priceFloat = parseFloat(priceText.replace(/[^\d.]/g, ''));

        let qty = 0;

        plusBtn.addEventListener("click", () => {
            qty++;
            qtyDisplay.textContent = qty;
            updateCartState(name, qty, priceFloat, imgSrc);
        });

        minusBtn.addEventListener("click", () => {
            if (qty > 0) {
                qty--;
                qtyDisplay.textContent = qty;
                updateCartState(name, qty, priceFloat, imgSrc);
            }
        });
    });

    // --- DATA STATE MUTATION MANAGER ---
    function updateCartState(name, qty, price, imgSrc) {
        if (qty === 0) {
            delete cartData[name];
        } else {
            cartData[name] = { qty, price, imgSrc };
        }
        
        // Calculate Totals
        let totalItemsCount = 0;
        for (let item in cartData) {
            totalItemsCount += cartData[item].qty;
        }
        masterCartCount.textContent = totalItemsCount;
        
        // Live re-render if sidebar layout is actively open
        if (cartSidebar.classList.contains("open")) {
            renderCartItems();
        }
    }

    // --- DYNAMIC CONTENT INJECTION RENDER ENGINE ---
    function renderCartItems() {
        cartItemsContainer.innerHTML = "";
        let finalTotalPrice = 0;
        let keys = Object.keys(cartData);

        if (keys.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
            cartTotalPriceDisplay.textContent = "R0.00";
            return;
        }

        keys.forEach(key => {
            const item = cartData[key];
            const itemCostSum = item.qty * item.price;
            finalTotalPrice += itemCostSum;

            // Generate clean inner row template with your specific layout images
            const rowHTML = `
                <div class="cart-item-row">
                    <img src="${item.imgSrc}" alt="${key}" class="cart-item-img">
                    <div class="cart-item-info">
                        <h4>${key}</h4>
                        <p>Qty: ${item.qty} &times; R${item.price.toFixed(2)}</p>
                        <p style="font-weight:600; font-size:0.85rem; color:#fff;">Total: R${itemCostSum.toFixed(2)}</p>
                    </div>
                </div>
            `;
            cartItemsContainer.insertAdjacentHTML("beforeend", rowHTML);
        });

        cartTotalPriceDisplay.textContent = `R${finalTotalPrice.toFixed(2)}`;
    }
});

// ========================================================
// REUSABLE INTERACTIVE LIGHTBOX OVERLAY CODE COMPONENT
// ========================================================
document.addEventListener("DOMContentLoaded", () => {
    const lightbox = document.getElementById("productLightbox");
    const lightboxImg = document.getElementById("lightboxTargetImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const closeBtn = document.querySelector(".lightbox-close");

    // Gather all target image element blocks sitting inside image wrapper classes
    const cardImages = document.querySelectorAll(".card-image-wrapper .card-image");

    if (lightbox && lightboxImg) {
        cardImages.forEach(img => {
            img.addEventListener("click", () => {
                // Initialize block wrapper layout display 
                lightbox.style.display = "flex";
                setTimeout(() => lightbox.classList.add("active"), 10);
                
                // Map out source asset pointer links and textual fallback values
                lightboxImg.src = img.src;
                lightboxCaption.textContent = img.alt || "FreshSip Premium Refreshment Beverage Selection";
            });
        });

        // Event handler methods targeted to clear layout modes back to baseline status
        closeBtn.addEventListener("click", collapseLightboxView);
        
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) {
                collapseLightboxView();
            }
        });

        function collapseLightboxView() {
            lightbox.classList.remove("active");
            setTimeout(() => {
                lightbox.style.display = "none";
                lightboxImg.src = ""; // Flushes storage buffers safely
            }, 250);
        }
    }
});

