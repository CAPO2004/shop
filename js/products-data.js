// Products Data for Khairat Store
const productsData = [
    {
        id: 1,
        name: "زيت السمسم النقي",
        nameEn: "Pure Sesame Oil",
        category: "sesame-oil",
        categoryName: "زيت السمسم",
        price: 180,
        oldPrice: 220,
        size: "500ml",
        sizes: ["250ml", "500ml", "1L"],
        image: "images/photo_5976763184037611787_y.jpg",
        images: ["images/photo_5976763184037611787_y.jpg"],
        description: "زيت سمسم نقي 100% مستخرج من أجود بذور السمسم السودانية. غني بالفيتامينات والمعادن الطبيعية.",
        features: ["طبيعي 100%", "بدون مواد حافظة", "غني بفيتامين E", "مناسب للطبخ والسلطات"],
        rating: 4.8,
        reviews: 124,
        inStock: true,
        badge: "الأكثر مبيعاً"
    },
    {
        id: 2,
        name: "زيت السمسم النقي",
        nameEn: "Pure Sesame Oil",
        category: "sesame-oil",
        categoryName: "زيت السمسم",
        price: 320,
        oldPrice: 380,
        size: "1L",
        sizes: ["250ml", "500ml", "1L"],
        image: "images/photo_5976763184037611788_y.jpg",
        description: "زيت سمسم نقي 100% مستخرج من أجود بذور السمسم السودانية. عبوة اقتصادية.",
        rating: 4.9,
        reviews: 89,
        inStock: true,
        badge: null
    },
    {
        id: 3,
        name: "زيت الفول السوداني",
        nameEn: "Peanut Oil",
        category: "peanut-oil",
        categoryName: "زيت الفول السوداني",
        price: 150,
        oldPrice: null,
        size: "500ml",
        sizes: ["500ml", "1L"],
        image: "images/photo_5976763184037611789_y.jpg",
        description: "زيت فول سوداني طبيعي مثالي للقلي والطبخ. نكهة غنية وقيمة غذائية عالية.",
        rating: 4.7,
        reviews: 67,
        inStock: true,
        badge: "جديد"
    },
    {
        id: 4,
        name: "زيت الفول السوداني",
        nameEn: "Peanut Oil",
        category: "peanut-oil",
        categoryName: "زيت الفول السوداني",
        price: 280,
        oldPrice: 320,
        size: "1L",
        sizes: ["500ml", "1L"],
        image: "images/photo_5976763184037611790_y.jpg",
        description: "زيت فول سوداني طبيعي عبوة كبيرة اقتصادية.",
        rating: 4.6,
        reviews: 45,
        inStock: true,
        badge: null
    },
    {
        id: 5,
        name: "زبدة الفول السوداني الكريمية",
        nameEn: "Creamy Peanut Butter",
        category: "peanut-butter",
        categoryName: "زبدة الفول السوداني",
        price: 85,
        oldPrice: 100,
        size: "350g",
        sizes: ["350g", "500g"],
        image: "images/photo_5976763184037611791_y.jpg",
        description: "زبدة فول سوداني كريمية ناعمة، مثالية للساندويتشات والحلويات.",
        rating: 4.9,
        reviews: 156,
        inStock: true,
        badge: "الأكثر مبيعاً"
    },
    {
        id: 6,
        name: "زبدة الفول السوداني المقرمشة",
        nameEn: "Crunchy Peanut Butter",
        category: "peanut-butter",
        categoryName: "زبدة الفول السوداني",
        price: 85,
        oldPrice: null,
        size: "350g",
        sizes: ["350g", "500g"],
        image: "images/photo_5976763184037611792_y.jpg",
        description: "زبدة فول سوداني مقرمشة بقطع الفول السوداني المحمص.",
        rating: 4.8,
        reviews: 98,
        inStock: true,
        badge: null
    },
    {
        id: 7,
        name: "بذور السمسم الخام",
        nameEn: "Raw Sesame Seeds",
        category: "seeds",
        categoryName: "البذور الخام",
        price: 60,
        oldPrice: 75,
        size: "500g",
        sizes: ["250g", "500g", "1kg"],
        image: "images/photo_5976763184037611794_y.jpg",
        description: "بذور سمسم خام عالية الجودة، مثالية للخبز والطحينة.",
        rating: 4.7,
        reviews: 43,
        inStock: true,
        badge: null
    },
    {
        id: 8,
        name: "بذور الفول السوداني",
        nameEn: "Raw Peanuts",
        category: "seeds",
        categoryName: "البذور الخام",
        price: 55,
        oldPrice: null,
        size: "500g",
        sizes: ["250g", "500g", "1kg"],
        image: "images/photo_5976763184037611795_y.jpg",
        description: "فول سوداني خام طازج، يمكن تحميصه أو استخدامه في الطبخ.",
        rating: 4.6,
        reviews: 38,
        inStock: true,
        badge: null
    },
    {
        id: 9,
        name: "طحينة السمسم",
        nameEn: "Tahini",
        category: "seeds",
        categoryName: "البذور الخام",
        price: 95,
        oldPrice: 110,
        size: "500g",
        sizes: ["250g", "500g"],
        image: "images/photo_5976763184037611796_y.jpg",
        description: "طحينة سمسم طبيعية 100%، مثالية للحمص والفتة.",
        rating: 4.9,
        reviews: 87,
        inStock: true,
        badge: "جديد"
    },
    {
        id: 10,
        name: "زيت السمسم العضوي",
        nameEn: "Organic Sesame Oil",
        category: "sesame-oil",
        categoryName: "زيت السمسم",
        price: 250,
        oldPrice: 290,
        size: "500ml",
        sizes: ["250ml", "500ml"],
        image: "images/photo_5976763184037611797_y.jpg",
        description: "زيت سمسم عضوي معتمد، مستخرج بالعصر البارد للحفاظ على الفوائد الغذائية.",
        rating: 4.9,
        reviews: 62,
        inStock: true,
        badge: "عضوي"
    },
    {
        id: 11,
        name: "زبدة الفول السوداني بالعسل",
        nameEn: "Honey Peanut Butter",
        category: "peanut-butter",
        categoryName: "زبدة الفول السوداني",
        price: 95,
        oldPrice: null,
        size: "350g",
        sizes: ["350g"],
        image: "images/photo_5976763184037611791_y.jpg",
        description: "زبدة فول سوداني ممزوجة بالعسل الطبيعي للحصول على نكهة مميزة.",
        rating: 4.8,
        reviews: 72,
        inStock: true,
        badge: "جديد"
    },
    {
        id: 12,
        name: "سمسم محمص",
        nameEn: "Roasted Sesame Seeds",
        category: "seeds",
        categoryName: "البذور الخام",
        price: 70,
        oldPrice: 85,
        size: "500g",
        sizes: ["250g", "500g"],
        image: "images/photo_5976763184037611794_y.jpg",
        description: "بذور سمسم محمصة بعناية، جاهزة للإضافة على المخبوزات والسلطات.",
        rating: 4.7,
        reviews: 55,
        inStock: true,
        badge: null
    }
];

// Helper Functions for Products

// Get featured products (products with badges or high ratings)
window.getFeaturedProducts = function (count = 4) {
    return productsData
        .filter(p => p.badge || p.rating >= 4.8)
        .slice(0, count);
};

// Get all products
window.getAllProducts = function () {
    return productsData;
};

// Get products by category
window.getProductsByCategory = function (category) {
    if (!category || category === 'all') return productsData;
    return productsData.filter(p => p.category === category);
};

// Get single product by ID
window.getProductById = function (id) {
    return productsData.find(p => p.id === parseInt(id));
};

// Generate product card HTML
window.generateProductCard = function (product) {
    const oldPriceHTML = product.oldPrice
        ? `<span class="old-price">${product.oldPrice} جنيه</span>`
        : '';

    const badgeHTML = product.badge
        ? `<span class="product-badge">${product.badge}</span>`
        : '';

    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));

    return `
        <div class="product-card" data-id="${product.id}">
            ${badgeHTML}
            <div class="product-img-container">
                <img src="${product.image}" alt="${product.name}" class="product-img" 
                     onerror="this.src='images/placeholder.png'">
                <div class="product-actions">
                    <button class="product-action-btn add-to-cart" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i>
                        أضف للسلة
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.categoryName}</span>
                <h3 class="product-name">
                    <a href="product.html?id=${product.id}">${product.name}</a>
                </h3>
                <p class="product-size">${product.size}</p>
                <div class="product-price">
                    <span class="current-price">${product.price} جنيه</span>
                    ${oldPriceHTML}
                </div>
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span>(${product.reviews})</span>
                </div>
            </div>
        </div>
    `;
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = productsData;
}

