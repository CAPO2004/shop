// Cart Management for Khairat Store
class Cart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('khairatCart')) || [];
        this.init();
    }

    init() {
        this.updateCartCount();
        this.bindEvents();
    }

    bindEvents() {
        // Cart button
        const cartBtn = document.getElementById('cartBtn');
        const cartDrawer = document.getElementById('cartDrawer');
        const cartOverlay = document.getElementById('cartOverlay');
        const cartClose = document.getElementById('cartClose');

        if (cartBtn && cartDrawer) {
            cartBtn.addEventListener('click', () => this.openCart());
        }
        if (cartClose) {
            cartClose.addEventListener('click', () => this.closeCart());
        }
        if (cartOverlay) {
            cartOverlay.addEventListener('click', () => this.closeCart());
        }

        // Add to cart buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.add-to-cart')) {
                const btn = e.target.closest('.add-to-cart');
                const productId = btn.dataset.id;
                this.addItem(productId);
            }
        });
    }

    addItem(productId, quantity = 1, size = null) {
        const product = window.getProductById ? window.getProductById(productId) : null;
        if (!product) return;

        const itemSize = size || product.size;
        const existingIndex = this.items.findIndex(
            item => item.id === product.id && item.size === itemSize
        );

        if (existingIndex > -1) {
            this.items[existingIndex].quantity += quantity;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                size: itemSize,
                quantity: quantity
            });
        }

        this.save();
        this.updateCartCount();
        this.renderCartItems();
        this.showNotification('تمت الإضافة للسلة');
    }

    removeItem(productId, size) {
        this.items = this.items.filter(
            item => !(item.id === productId && item.size === size)
        );
        this.save();
        this.updateCartCount();
        this.renderCartItems();
    }

    updateQuantity(productId, size, newQuantity) {
        const item = this.items.find(
            item => item.id === productId && item.size === size
        );
        if (item) {
            item.quantity = Math.max(1, newQuantity);
            this.save();
            this.renderCartItems();
            this.updateCartTotal();
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    save() {
        localStorage.setItem('khairatCart', JSON.stringify(this.items));
    }

    updateCartCount() {
        const countEl = document.getElementById('cartCount');
        if (countEl) {
            countEl.textContent = this.getCount();
        }
    }

    updateCartTotal() {
        const totalEl = document.getElementById('cartTotal');
        if (totalEl && window.formatPrice) {
            totalEl.textContent = window.formatPrice(this.getTotal());
        }
    }

    openCart() {
        const cartDrawer = document.getElementById('cartDrawer');
        const cartOverlay = document.getElementById('cartOverlay');
        if (cartDrawer) cartDrawer.classList.add('active');
        if (cartOverlay) cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        this.renderCartItems();
    }

    closeCart() {
        const cartDrawer = document.getElementById('cartDrawer');
        const cartOverlay = document.getElementById('cartOverlay');
        if (cartDrawer) cartDrawer.classList.remove('active');
        if (cartOverlay) cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    renderCartItems() {
        const container = document.getElementById('cartItems');
        if (!container) return;

        if (this.items.length === 0) {
            container.innerHTML = `
                <div class="cart-empty">
                    <i class="fas fa-shopping-bag"></i>
                    <p>السلة فارغة</p>
                </div>
            `;
        } else {
            container.innerHTML = this.items.map(item => `
                <div class="cart-item">
                    <div class="cart-item-img">
                        <img src="${item.image}" alt="${item.name}" onerror="this.src='images/placeholder.png'">
                    </div>
                    <div class="cart-item-info">
                        <h4 class="cart-item-name">${item.name}</h4>
                        <span class="cart-item-price">${window.formatPrice ? window.formatPrice(item.price) : item.price + ' ج.م'}</span>
                        <div class="cart-item-qty">
                            <button class="qty-btn" onclick="cart.updateQuantity(${item.id}, '${item.size}', ${item.quantity - 1})">-</button>
                            <span class="qty-value">${item.quantity}</span>
                            <button class="qty-btn" onclick="cart.updateQuantity(${item.id}, '${item.size}', ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="cart.removeItem(${item.id}, '${item.size}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `).join('');
        }

        this.updateCartTotal();
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
        notification.style.cssText = `
            position: fixed;
            bottom: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--color-gold);
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: 600;
            z-index: 1000;
            animation: slideUp 0.3s ease;
        `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 2000);
    }

    clear() {
        this.items = [];
        this.save();
        this.updateCartCount();
        this.renderCartItems();
    }
}

// Initialize cart
const cart = new Cart();
window.cart = cart;
