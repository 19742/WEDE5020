lightbox.options({
    'resizeDuration': 200,
    'wrapAround': true
  })

 document.addEventListener('DOMContentLoaded', () => {
    // 1. Grab the "Order Online" button and all "Add" buttons
    const orderBtn = document.querySelector('.btn-order');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    
    let cartItemCount = 0;

    // 2. Add an event listener to every single "Add" button
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // Prevent standard button click behavior if necessary
            event.preventDefault();
            
            // Increase the counter
            cartItemCount++;
            
            // Update the text in the header button
            if (orderBtn) {
                orderBtn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Order Online (${cartItemCount})`;
            }
            
            // Optional: Give a quick visual feedback pop-up
            alert("Item added to your order!");
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Temporarily store original content ("<i class='fa-solid fa-plus'></i> Add")
            const originalContent = button.innerHTML;
            
            // Change the appearance to give feedback
            button.innerHTML = `<i class="fa-solid fa-check"></i> Added!`;
            button.style.backgroundColor = '#28a745'; // Switches to a fresh green color
            button.style.color = '#fff';
            
            // Lock the button temporarily so they don't double click accidentally
            button.disabled = true;

            // Wait 1.2 seconds (1200 milliseconds), then change it back
            setTimeout(() => {
                button.innerHTML = originalContent;
                button.style.backgroundColor = ''; // Reverts back to your CSS style
                button.style.color = '';
                button.disabled = false;
            }, 1200);
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize an empty cart array
    let cart = [];

    // 2. Target the DOM elements
    const cartCountElement = document.getElementById('cart-count');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    // 3. Add a click event listener to every "+ Add" button
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // Find the parent beverage card element to read its unique details
            const productCard = event.target.closest('.beverage-card');
            
            // Extract the product name and price from this specific card
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.price').textContent;

            // Create a product object
            const product = {
                name: productName,
                price: productPrice
            };

            // 4. Push the product into our cart array
            cart.push(product);

            // 5. Update the cart badge counter in the header
            cartCountElement.textContent = cart.length;

            // 6. Provide brief visual feedback on the button
            const originalText = button.innerHTML;
            button.innerHTML = `<i class="fa-solid fa-check"></i> Added`;
            button.style.backgroundColor = '#5cb85c'; // Temporary green color
            button.disabled = true;

            // Reset the button appearance after 1 second
            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.backgroundColor = '';
                button.disabled = false;
            }, 1000);

            // Optional: Console log to see your actual cart list updating in the browser background
            console.log("Current Cart Items:", cart);
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // === HOME PAGE INITIALIZATION ===
    const welcomeHeading = document.querySelector('.beverage-card, h1, p'); // Automatically grabs text regions
    const heroImage = document.querySelector('.hero-content img, img[alt="FreshSip Logo"]'); 

    // Apply a subtle, dynamic zoom/fade look via JavaScript style controls
    const welcomeContainer = document.querySelector('.main-header + div'); 
    if (welcomeContainer) {
        welcomeContainer.style.opacity = '0';
        welcomeContainer.style.transition = 'opacity 1s ease-in-out';
        
        // Trigger the fade-in a split second after layout loads
        setTimeout(() => {
            welcomeContainer.style.opacity = '1';
        }, 150);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    console.log("FreshSip Javascript fully connected to page.");

    // ==========================================
    // 1. GLOBAL LOGIC: Cart System (Home & Products)
    // ==========================================
    let cartCount = 0;
    const cartCountElement = document.getElementById('cart-count');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    // Only run product card interactions if buttons exist on the current page
    if (addToCartButtons.length > 0) {
        addToCartButtons.forEach(button => {
            button.addEventListener('click', (event) => {
                event.preventDefault();
                cartCount++;
                
                if (cartCountElement) {
                    cartCountElement.textContent = cartCount;
                }

                // Button visual bounce feedback
                const originalHTML = button.innerHTML;
                button.innerHTML = `<i class="fa-solid fa-check"></i> Added`;
                button.style.backgroundColor = '#5cb85c'; 
                button.disabled = true;

                setTimeout(() => {
                    button.innerHTML = originalHTML;
                    button.style.backgroundColor = '';
                    button.disabled = false;
                }, 1000);
            });
        });
    }

    // ==========================================
    // 2. HOMEPAGE SPECIFIC LOGIC: Welcome Alerts / Dynamic Effects
    // ==========================================
    const orderOnlineBtn = document.querySelector('.btn-order');
    
    if (orderOnlineBtn && window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        // Example feature: highlight or nudge the order button to draw customer attention
        orderOnlineBtn.style.transition = 'transform 0.3s ease';
        orderOnlineBtn.addEventListener('mouseenter', () => {
            orderOnlineBtn.style.transform = 'scale(1.05)';
        });
        orderOnlineBtn.addEventListener('mouseleave', () => {
            orderOnlineBtn.style.transform = 'scale(1)';
        });
    }
});

// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Grab our form elements from the DOM
    const signupForm = document.getElementById("signupForm");
    const signinForm = document.getElementById("signinForm");

    // 2. Handle Sign Up Form Submission
    if (signupForm) {
        signupForm.addEventListener("submit", (event) => {
            // Prevent the page from refreshing automatically
            event.preventDefault();

            const name = document.getElementById("signupName").value.trim();
            const email = document.getElementById("signupEmail").value.trim();
            const password = document.getElementById("signupPassword").value.trim();

            // Simple Validation Checks
            if (name === "" || email === "" || password === "") {
                alert("Please fill out all fields to register.");
                return; // Stop the execution
            }

            if (password.length < 6) {
                alert("Password must be at least 6 characters long.");
                return;
            }

            // If everything passes:
            alert(`Success! Welcome to FreshSip, ${name}!`);
            signupForm.reset(); // Clears the form fields
        });
    }

    // 3. Handle Sign In Form Submission
    if (signinForm) {
        signinForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const email = document.getElementById("signinEmail").value.trim();
            const password = document.getElementById("signinPassword").value.trim();

            if (email === "" || password === "") {
                alert("Please enter both your email and password.");
                return;
            }

            // If validation checks clear:
            alert("Logging you in...");
            signinForm.reset();
        });
    }
});

/