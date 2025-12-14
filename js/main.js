// Main JavaScript for Khairat Store
document.addEventListener('DOMContentLoaded', function () {
    // Initialize components
    initHeader();
    initTheme();
    initLanguage();
    initMobileMenu();
    initBackToTop();
    initAnimations();
    loadFeaturedProducts();
    initStats();
    initProductsPage();
    initCartPage();
});

// Format price helper
window.formatPrice = function (price) {
    return price + ' ج.م';
};

// Header scroll effect
function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Theme Toggle (Dark/Light Mode)
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('khairatTheme') || 'light';

    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('khairatTheme', newTheme);
            updateThemeIcon(newTheme);
        });
    }
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.innerHTML = theme === 'dark'
            ? '<i class="fas fa-sun"></i>'
            : '<i class="fas fa-moon"></i>';
    }
}

// Language Toggle
function initLanguage() {
    const langToggle = document.getElementById('langToggle');
    const savedLang = localStorage.getItem('khairatLang') || 'ar';

    setLanguage(savedLang);

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const currentLang = document.documentElement.getAttribute('lang');
            const newLang = currentLang === 'ar' ? 'en' : 'ar';

            setLanguage(newLang);
            localStorage.setItem('khairatLang', newLang);
        });
    }
}

function setLanguage(lang) {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.textContent = lang === 'ar' ? 'EN' : 'عربي';
    }
}

// Mobile Menu
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            nav.classList.toggle('active');
        });

        // Close menu when clicking on a link
        nav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
            });
        });
    }
}

// Back to Top Button
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    if (!backToTop) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Scroll Animations
function initAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => observer.observe(el));
}

// Load Featured Products
function loadFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container || !window.getFeaturedProducts) return;

    const featuredProducts = window.getFeaturedProducts(4);
    container.innerHTML = featuredProducts.map(product =>
        window.generateProductCard(product)
    ).join('');
}

// Animated Counter for Stats
function initStats() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const count = parseInt(target.dataset.count);
                animateCounter(target, count);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => observer.observe(el));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 2000;
    const stepTime = duration / 50;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

// Newsletter Form
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;

        // Show success message
        showToast('شكراً لاشتراكك! سنرسل لك أحدث العروض.');
        this.reset();
    });
}

// Toast Notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #5D6B3D 0%, #4A5630 100%);
        color: white;
        padding: 16px 32px;
        border-radius: 12px;
        font-weight: 600;
        z-index: 1000;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        animation: slideUp 0.3s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// Add keyframe animation for toast
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from { opacity: 0; transform: translate(-50%, 20px); }
        to { opacity: 1; transform: translate(-50%, 0); }
    }
`;
document.head.appendChild(style);

// Products Page - Filtering & Sorting
function initProductsPage() {
    const productsGrid = document.getElementById('productsGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('sortSelect');
    const productsCount = document.getElementById('productsCount');

    if (!productsGrid || !window.getAllProducts) return;

    let currentCategory = 'all';
    let currentSort = 'default';

    // Load all products initially
    renderProducts();

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderProducts();
        });
    });

    // Sort select
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            currentSort = sortSelect.value;
            renderProducts();
        });
    }

    function renderProducts() {
        let products = window.getProductsByCategory ?
            window.getProductsByCategory(currentCategory) :
            window.getAllProducts();

        // Sort products
        switch (currentSort) {
            case 'price-low':
                products = [...products].sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                products = [...products].sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                products = [...products].sort((a, b) => b.rating - a.rating);
                break;
        }

        // Update count
        if (productsCount) {
            productsCount.textContent = `عرض ${products.length} منتج`;
        }

        // Render products
        if (products.length === 0) {
            productsGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                    <i class="fas fa-box-open" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 20px;"></i>
                    <p style="color: var(--text-secondary);">لا توجد منتجات في هذا التصنيف</p>
                </div>
            `;
        } else {
            productsGrid.innerHTML = products.map(product =>
                window.generateProductCard(product)
            ).join('');
        }
    }
}

// Cart Page - Render Cart Items
function initCartPage() {
    const cartPageItems = document.getElementById('cartPageItems');
    if (!cartPageItems) return;

    renderCartPage();

    function renderCartPage() {
        const items = cart.items;
        const subtotal = cart.getTotal();
        const shipping = subtotal >= 500 ? 0 : 50;
        const total = subtotal + shipping;

        // Update summary
        const subtotalEl = document.getElementById('subtotal');
        const shippingEl = document.getElementById('shipping');
        const totalEl = document.getElementById('total');

        if (subtotalEl) subtotalEl.textContent = subtotal + ' ج.م';
        if (shippingEl) shippingEl.textContent = shipping === 0 ? 'مجاني' : shipping + ' ج.م';
        if (totalEl) totalEl.textContent = total + ' ج.م';

        if (items.length === 0) {
            cartPageItems.innerHTML = `
                <div style="text-align: center; padding: 60px 20px;">
                    <i class="fas fa-shopping-cart" style="font-size: 4rem; color: var(--text-muted); margin-bottom: 20px;"></i>
                    <h3 style="margin-bottom: 10px;">السلة فارغة</h3>
                    <p style="color: var(--text-secondary); margin-bottom: 20px;">لم تضف أي منتجات بعد</p>
                    <a href="products.html" class="btn btn-primary">تصفح المنتجات</a>
                </div>
            `;
            return;
        }

        cartPageItems.innerHTML = items.map(item => `
            <div class="cart-page-item" style="display: flex; gap: 20px; padding: 20px; background: var(--surface-card); border-radius: 12px; margin-bottom: 16px; align-items: center;">
                <div style="width: 100px; height: 100px; border-radius: 8px; overflow: hidden; flex-shrink: 0;">
                    <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='images/placeholder.png'">
                </div>
                <div style="flex: 1;">
                    <h4 style="font-weight: 700; margin-bottom: 5px;">${item.name}</h4>
                    <p style="color: var(--text-secondary); font-size: 0.9rem;">${item.size}</p>
                    <p style="color: var(--color-gold); font-weight: 700; font-size: 1.1rem;">${item.price} ج.م</p>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <button onclick="updateCartPageItem(${item.id}, '${item.size}', ${item.quantity - 1})" style="width: 36px; height: 36px; border: 1px solid var(--border-color); background: var(--bg-secondary); border-radius: 8px; cursor: pointer; font-size: 1.2rem;">−</button>
                    <span style="min-width: 30px; text-align: center; font-weight: 600;">${item.quantity}</span>
                    <button onclick="updateCartPageItem(${item.id}, '${item.size}', ${item.quantity + 1})" style="width: 36px; height: 36px; border: 1px solid var(--border-color); background: var(--bg-secondary); border-radius: 8px; cursor: pointer; font-size: 1.2rem;">+</button>
                </div>
                <div style="text-align: left; min-width: 80px;">
                    <p style="font-weight: 800; font-size: 1.2rem; color: var(--text-primary);">${item.price * item.quantity} ج.م</p>
                </div>
                <button onclick="removeCartPageItem(${item.id}, '${item.size}')" style="width: 40px; height: 40px; border: none; background: rgba(239, 68, 68, 0.1); color: #ef4444; border-radius: 8px; cursor: pointer;">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    // Global functions for cart page
    window.updateCartPageItem = function (id, size, qty) {
        if (qty < 1) {
            cart.removeItem(id, size);
        } else {
            cart.updateQuantity(id, size, qty);
        }
        renderCartPage();
    };

    window.removeCartPageItem = function (id, size) {
        cart.removeItem(id, size);
        renderCartPage();
    };
}
