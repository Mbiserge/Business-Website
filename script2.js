let cart = [];
let products = [];
let currentFilter = 'all';

// API Base URL
const API_BASE_URL = 'http://localhost:3000/api';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    setupEventListeners();
    loadCartFromStorage();
});

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            filterProducts();
        });
    });

    // Contact form
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', handleContactForm);

    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Load products from API
async function loadProducts() {
    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }
        products = await response.json();
        displayProducts(products);
    } catch (error) {
        console.error('Error loading products:', error);
        // Fallback to sample data if API is not available
        loadSampleProducts();
    }
}

// Load sample products (fallback)
function loadSampleProducts() {
    products = [
        {
            id: 1,
            name: "Organic Turmeric Capsules",
            price: 29.99,
            category: "supplements",
            description: "Premium organic turmeric with black pepper for enhanced absorption. Supports joint health and inflammation response.",
            image: "🌿",
            stock: 50
        },
        {
            id: 2,
            name: "Pure Lavender Essential Oil",
            price: 24.99,
            category: "oils",
            description: "100% pure lavender essential oil for relaxation and aromatherapy. Perfect for stress relief and better sleep.",
            image: "💜",
            stock: 30
        },
        {
            id: 3,
            name: "Dried Ginkgo Biloba",
            price: 19.99,
            category: "herbs",
            description: "Premium dried ginkgo biloba leaves. Traditionally used to support cognitive function and circulation.",
            image: "🍃",
            stock: 25
        },
        {
            id: 4,
            name: "Omega-3 Fish Oil",
            price: 34.99,
            category: "supplements",
            description: "High-quality omega-3 fish oil capsules. Supports heart health and brain function.",
            image: "🐟",
            stock: 40
        },
        {
            id: 5,
            name: "Tea Tree Essential Oil",
            price: 18.99,
            category: "oils",
            description: "Pure tea tree oil with natural antiseptic properties. Great for skincare and natural cleaning.",
            image: "🌲",
            stock: 35
        },
        {
            id: 6,
            name: "Organic Ashwagandha Root",
            price: 27.99,
            category: "herbs",
            description: "Premium organic ashwagandha root powder. An adaptogenic herb that may help manage stress.",
            image: "🌱",
            stock: 20
        }
    ];
    displayProducts(products);
}

// Display products in the grid
function displayProducts(productsToShow) {
    const productsGrid = document.getElementById('products-grid');
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<p class="no-products">No products found.</p>';
        return;
    }

    productsGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card" onclick="showProductModal(${product.id})">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Filter products
function filterProducts() {
    let filteredProducts = products;
    
    if (currentFilter !== 'all') {
        filteredProducts = products.filter(product => product.category === currentFilter);
    }
    
    displayProducts(filteredProducts);
}

// Show product modal
function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `
        <div class="modal-product-image">${product.image}</div>
        <h2>${product.name}</h2>
        <p class="product-price">$${product.price}</p>
        <p>${product.description}</p>
        <p><strong>Stock:</strong> ${product.stock} available</p>
        <button class="add-to-cart" onclick="addToCart(${product.id}); closeModal();">
            Add to Cart
        </button>
    `;

    document.getElementById('product-modal').classList.add('active');
}

// Close modal
function closeModal() {
    document.getElementById('product-modal').classList.remove('active');
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existing)
        }
    
}