/* script.js */

document.addEventListener('DOMContentLoaded', () => {
    // Preloader Logic
    window.addEventListener('load', () => {
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            setTimeout(() => {
                preloader.classList.add('fade-out');
            }, 500); // Small delay for "Premium" feel
        }
    });

    updateNavbar();
    initCarousel(); // Initialize Carousel if present

    // Check if we are on the shop page (or index where products might be shown)
    const featuredTrack = document.getElementById('featured-slider-track');
    const allProducts = getProducts();
    if (featuredTrack) {
        renderProducts(allProducts.slice(0, 8), featuredTrack); // Show 8 items in slider
    }

    if (document.querySelector('.products-grid') && !featuredTrack) {
        renderProducts(allProducts); // Render all by default on shop page
        setupFilters();
    }

    // Check if we are on the auth page
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Logout handler
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Check if we are on the payment page
    if (window.location.pathname.includes('payment.html')) {
        setupPaymentPage();
    }

    // Contact form handler
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
});

function handleContactSubmit(e) {
    e.preventDefault();
    console.log("Contact form submission started...");

    const nameEl = document.getElementById('contact-name');
    const emailEl = document.getElementById('contact-email');
    const messageEl = document.getElementById('contact-message');

    if (!nameEl || !emailEl || !messageEl) {
        console.error("Missing contact form fields!");
        return;
    }

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const message = messageEl.value.trim();

    if (!name || !email || !message) {
        alert("Please fill in all fields.");
        return;
    }

    let messages = [];
    try {
        messages = JSON.parse(localStorage.getItem('messages')) || [];
    } catch (err) {
        console.error("Error parsing messages from localStorage:", err);
        messages = [];
    }

    const newMessage = {
        id: 'MSG' + Date.now(),
        name,
        email,
        message,
        date: new Date().toLocaleString()
    };

    messages.push(newMessage);
    localStorage.setItem('messages', JSON.stringify(messages));
    console.log("Message saved successfully:", newMessage);

    alert("Shukriya! Aapka message Admin dashboard mein bhej diya gaya hai.");

    const form = document.getElementById('contact-form');
    if (form) {
        form.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">📧</div>
                <h2 style="color: var(--primary-color); margin-bottom: 1rem;">Message Sent!</h2>
                <p style="color: #666;">Thank you, ${name}. We'll get back to you shortly.</p>
                <a href="index.html" class="btn" style="display: inline-block; margin-top: 2rem; text-decoration: none;">Back to Home</a>
            </div>
        `;
    }
}

// --- Auth Functions ---

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    if (!name || !email || !password) {
        alert("Please fill all fields");
        return;
    }

    if (email === 'admin@luxe.com') {
        alert("Registration Error: admin@luxe.com is a reserved internal address.");
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.find(u => u.email === email)) {
        alert("User already exists!");
        return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert("Registration Successful! Please Login.");
    toggleAuth(); // switch to login view
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        // Redirect regular users to homepage
        window.location.href = 'index.html';
    } else {
        alert("Invalid email or password");
    }
}

function handleLogout(e) {
    e.preventDefault();
    localStorage.removeItem('currentUser');
    window.location.href = 'auth.html';
}

function updateNavbar() {
    // Auth links removed as per requirement for direct ordering without login
    const navAuth = document.getElementById('nav-auth');
    if (navAuth) {
        navAuth.innerHTML = ''; // Keep it empty
    }
}

// --- Shop Functions ---

function renderProducts(items, targetGrid = null) {
    const grid = targetGrid || document.querySelector('.products-grid');
    if (!grid) return;

    console.log(`Rendering ${items.length} products to ${grid.id || 'grid'}...`);
    console.table(items.map(i => ({ name: i.name, url: i.image })));

    grid.innerHTML = items.map(item => `
        <div class="product-card">
            <div class="product-img-container">
                <img 
                    src="${item.image}" 
                    alt="${item.name}" 
                    loading="lazy"
                    referrerpolicy="no-referrer"
                    crossorigin="anonymous"
                    onerror="this.onerror=null; this.src='https://placehold.co/600x600/1a1a1a/D4AF27?text=Luxe+Asset'; this.classList.add('placeholder-used');"
                >
            </div>
            <div class="product-info">
                <div>
                    <h3>${item.name}</h3>
                    <span class="price">$${item.price}</span>
                </div>
                <div class="product-actions">
                    <button class="btn-buy" onclick="buyNow('${item.id}')">Buy Excellence</button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCart(id) {
    alert("Added to cart! (Feature in progress)");
}

function buyNow(id) {
    // Direct access to payment page without login check
    window.location.href = `payment.html?id=${id}`;
}

function setupFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            buttons.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');

            const category = btn.getAttribute('data-filter');
            const allProducts = getProducts();
            if (category === 'all') {
                renderProducts(allProducts);
            } else {
                const filtered = allProducts.filter(p => p.category === category);
                renderProducts(filtered);
            }
        });
    });
}

// --- Payment Page Logic ---

function setupPaymentPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const allProducts = getProducts();
    const product = allProducts.find(p => p.id == productId);

    const orderDetails = document.getElementById('order-details');
    const orderTotal = document.getElementById('order-total');

    if (product) {
        orderDetails.innerHTML = `
            <div style="display: flex; gap: 1.5rem; align-items: center; background: #fff; padding: 1.5rem; border-radius: 12px; box-shadow: 0 5px 15px rgba(0,0,0,0.05);">
                <img 
                    src="${product.image}" 
                    alt="${product.name}" 
                    referrerpolicy="no-referrer"
                    crossorigin="anonymous"
                    onerror="this.onerror=null; this.src='https://placehold.co/200x200/1a1a1a/D4AF27?text=Luxe';"
                    style="width: 100px; height: 100px; object-fit: cover; border-radius: 10px;"
                >
                <div>
                    <h4 style="font-size: 1.2rem; margin-bottom: 0.3rem;">${product.name}</h4>
                    <p style="color: #64748b; font-size: 0.9rem;">Category: ${product.category.toUpperCase()}</p>
                </div>
            </div>
        `;
        orderTotal.innerText = `$${product.price}`;
    } else {
        orderDetails.innerHTML = "<p>Product not found.</p>";
    }

    const paymentForm = document.getElementById('payment-form');
    if (paymentForm) {
        // Initialize state on load
        togglePaymentMethod();

        // Live Numeric Filter for Phone
        const phoneInput = document.getElementById('phone-number');
        if (phoneInput) {
            phoneInput.oninput = function () {
                this.value = this.value.replace(/\D/g, ''); // Block non-digits
            };
        }

        paymentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Get inputs
            const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
            const customerEmail = document.getElementById('customer-email').value.trim();
            const phone = document.getElementById('phone-number').value.trim();
            const paymentType = document.getElementById('payment-type') ? document.getElementById('payment-type').value : 'cod';
            const provider = paymentType === 'wallet' ? document.getElementById('payment-provider').value : (paymentType === 'card' ? 'card' : 'cod');

            // Custom Validation for Phone (Backup to HTML5)
            if (!/^\d{11}$/.test(phone)) {
                alert("Please enter exactly 11 digits for your phone number.");
                return;
            }

            const btn = paymentForm.querySelector('button');
            btn.innerText = paymentMethod === 'cod' ? "Placing Order..." : "Sending Notification...";
            btn.disabled = true;

            // Simulated Deep Links / App Links
            const appLinks = {
                easypaisa: "https://easypaisa.com.pk/",
                jazzcash: "https://www.jazzcash.com.pk/",
                paypal: "https://www.paypal.com/"
            };

            setTimeout(() => {
                // Save Order to LocalStorage
                const orders = JSON.parse(localStorage.getItem('orders')) || [];
                const currentUser = JSON.parse(localStorage.getItem('currentUser'));

                const newOrder = {
                    id: 'ORD' + Date.now(),
                    customerEmail: customerEmail || (currentUser ? currentUser.email : 'Guest'),
                    customerName: document.getElementById('cardholder-name').value || (currentUser ? currentUser.name : 'Guest'),
                    customerPhone: phone,
                    customerLocation: `${document.getElementById('house-no').value}, ${document.getElementById('shipping-address').value}`,
                    productName: product ? product.name : 'Unknown Product',
                    price: product ? product.price : 0,
                    date: new Date().toLocaleString(),
                    status: 'Completed',
                    paymentMethod: paymentMethod === 'cod' ? 'Cash on Delivery' : `Online (${provider})`,
                    accountNumber: paymentMethod === 'online' ? document.getElementById('account-number').value : 'N/A'
                };
                orders.push(newOrder);
                localStorage.setItem('orders', JSON.stringify(orders));

                // Success UI with Notification Simulation
                let successMessage = "";
                if (paymentMethod === 'online' && ['easypaisa', 'jazzcash', 'paypal'].includes(provider)) {
                    successMessage = `
                        <div style="background: rgba(212, 175, 55, 0.1); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                            <h3 style="color: var(--accent-color); margin-bottom: 1rem;">📲 Notification Sent!</h3>
                            <p style="margin-bottom: 1.5rem;">Please check your mobile for the ${provider.toUpperCase()} approval request.</p>
                            <a href="${appLinks[provider]}" target="_blank">
                                <button class="btn" style="background: var(--primary-color); padding: 0.6rem 1.2rem; font-size: 0.9rem;">Open ${provider.toUpperCase()} App</button>
                            </a>
                        </div>
                    `;
                }

                // Hide the form container and show success
                paymentForm.parentElement.innerHTML = `
                    <div style="text-align: center; padding: 2rem;">
                        <div style="font-size: 3rem; margin-bottom: 1rem;">✅</div>
                        <h2 style="color: var(--primary-color); margin-bottom: 1rem;">Order Placed Successfully!</h2>
                        <p style="font-size: 1.1rem; margin-bottom: 1rem;">Receipt sent to <strong>${customerEmail}</strong></p>
                        <p style="font-size: 1.1rem; margin-bottom: 2rem;">Your order for <strong>${product ? product.name : 'item'}</strong> is being processed.</p>
                        ${successMessage}
                        <p style="color: #666; margin-bottom: 2rem;">Method: ${paymentMethod === 'cod' ? 'Cash on Delivery' : (`Online via ${provider.toUpperCase()}`)}</p>
                        <a href="shop.html"><button class="btn">Continue Shopping</button></a>
                    </div>
                `;
            }, 2000);
        });
    }
}

function handleTypeChange() {
    const type = document.getElementById('payment-type').value;
    const walletSelector = document.getElementById('wallet-selector');
    const accountLabel = document.getElementById('account-label');
    const accountInput = document.getElementById('account-number');
    const extraFields = document.getElementById('extra-card-fields');

    if (type === 'wallet') {
        walletSelector.style.display = 'block';
        extraFields.style.display = 'none';
        handleProviderChange(); // Update label and placeholder based on default wallet
    } else {
        walletSelector.style.display = 'none';
        extraFields.style.display = 'grid';
        accountLabel.innerText = "Card Number";
        accountInput.placeholder = "0000 0000 0000 0000";
        const inputs = extraFields.querySelectorAll('input');
        inputs.forEach(i => i.required = true);
    }
    accountInput.required = true;
}

function handleProviderChange() {
    const provider = document.getElementById('payment-provider').value;
    const accountLabel = document.getElementById('account-label');
    const accountInput = document.getElementById('account-number');

    accountLabel.innerText = provider.charAt(0).toUpperCase() + provider.slice(1) + " Account Number";
    accountInput.placeholder = provider === 'paypal' ? "email@example.com" : "03xx-xxxxxxx";
}

function togglePaymentMethod() {
    const method = document.querySelector('input[name="payment-method"]:checked').value;
    const cardDetails = document.getElementById('card-details');
    const cardInputs = cardDetails.querySelectorAll('input');

    // Update visual state of cards
    document.querySelectorAll('.payment-method-card').forEach(card => card.classList.remove('active'));

    if (method === 'online') {
        const cardOnline = document.getElementById('card-online');
        if (cardOnline) cardOnline.classList.add('active');
        cardDetails.style.display = 'block';
        handleTypeChange(); // This sets initial state for online payment
    } else {
        const cardCod = document.getElementById('card-cod');
        if (cardCod) cardCod.classList.add('active');
        cardDetails.style.display = 'none';
        cardInputs.forEach(input => input.required = false);
    }
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

window.toggleMobileMenu = toggleMobileMenu;
window.togglePaymentMethod = togglePaymentMethod;
window.handleTypeChange = handleTypeChange;
window.handleProviderChange = handleProviderChange;


// --- Helper for Auth Page Toggle ---
function toggleAuth() {
    const loginBox = document.getElementById('login-box');
    const regBox = document.getElementById('register-box');

    if (loginBox.style.display === 'none') {
        loginBox.style.display = 'block';
        regBox.style.display = 'none';
    } else {
        loginBox.style.display = 'none';
        regBox.style.display = 'block';
    }
}

// --- Carousel Logic ---
let slideIndex = 0;
let carouselInterval;

function initCarousel() {
    const slides = document.getElementsByClassName("carousel-slide");
    if (slides.length === 0) return;

    showSlides(slideIndex);

    // Auto Play (5 seconds)
    carouselInterval = setInterval(() => {
        moveSlide(1);
    }, 5000);
}

function moveSlide(n) {
    showSlides(slideIndex += n);
    resetTimer();
}

function currentSlide(n) {
    showSlides(slideIndex = n);
    resetTimer();
}

function showSlides(n) {
    let i;
    const slides = document.getElementsByClassName("carousel-slide");
    const dots = document.getElementsByClassName("dot");

    if (slides.length === 0) return;

    if (n >= slides.length) { slideIndex = 0 }
    if (n < 0) { slideIndex = slides.length - 1 }

    // Hide all
    for (i = 0; i < slides.length; i++) {
        slides[i].className = slides[i].className.replace(" active", "");
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    // Show current
    slides[slideIndex].className += " active";
    if (dots.length > 0) {
        dots[slideIndex].className += " active";
    }
}

function resetTimer() {
    clearInterval(carouselInterval);
    carouselInterval = setInterval(() => {
        moveSlide(1);
    }, 5000);
}

// Make functions global so onClick in HTML works
window.moveSlide = moveSlide;
window.currentSlide = currentSlide;

// --- Premium Product Slider Control (index.html) ---
let productSlideIndex = 0;
const SLIDE_GAP = 40; // matches css gap (2.5rem)

function moveProductSlide(direction) {
    const track = document.getElementById('featured-slider-track');
    if (!track) return;
    const cards = track.querySelectorAll('.product-card');
    if (cards.length === 0) return;

    const viewport = document.querySelector('.slider-viewport');
    const containerWidth = viewport.offsetWidth;
    const cardWidth = cards[0].offsetWidth;
    const totalCardWidth = cardWidth + SLIDE_GAP;

    // Calculate how many cards fit in the viewport
    const visibleCards = Math.floor(containerWidth / totalCardWidth) || 1;
    const maxIndex = cards.length - visibleCards;

    productSlideIndex += direction;

    if (productSlideIndex < 0) productSlideIndex = 0;
    if (productSlideIndex > maxIndex) productSlideIndex = maxIndex;

    const offset = productSlideIndex * totalCardWidth;
    track.style.transform = `translate3d(-${offset}px, 0, 0)`;
}

// Mobile Touch Support
let touchStartX = 0;
let touchEndX = 0;

function handleTouchStart(e) {
    touchStartX = e.changedTouches[0].screenX;
}

function handleTouchEnd(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleGesture();
}

function handleGesture() {
    const threshold = 50; // minimum distance for swipe
    if (touchEndX < touchStartX - threshold) {
        moveProductSlide(1); // Swipe Left -> Next
    }
    if (touchEndX > touchStartX + threshold) {
        moveProductSlide(-1); // Swipe Right -> Prev
    }
}

// Initialize Touch Listeners
document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('featured-slider-track');
    if (track) {
        track.addEventListener('touchstart', handleTouchStart, false);
        track.addEventListener('touchend', handleTouchEnd, false);
    }
});

// Make global
window.moveProductSlide = moveProductSlide;

// --- Emergency Recovery Fix ---
window.forceResetStore = function () {
    if (confirm("Reset Store Assets? Images and products will be refreshed.")) {
        localStorage.removeItem('products');
        localStorage.removeItem('products_ver');
        location.reload();
    }
};


