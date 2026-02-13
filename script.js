// Menu items data
const menuItems = [
    { id: 1, name: 'Margherita Pizza', price: 12.99, category: 'pizza', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop' },
    { id: 2, name: 'Pepperoni Pizza', price: 14.99, category: 'pizza', img: 'https://tse1.explicit.bing.net/th/id/OIP.K4rzg3rTYg4Hk6ZBX_Fs9gHaE8?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 3, name: 'Classic Burger', price: 9.99, category: 'burger', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop' },
    { id: 4, name: 'Cheeseburger', price: 11.99, category: 'burger', img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=200&fit=crop' },
    { id: 5, name: 'Chocolate Lava Cake', price: 6.99, category: 'dessert', img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=200&fit=crop' },
    { id: 6, name: 'Tiramisu', price: 7.99, category: 'dessert', img: 'https://tse3.mm.bing.net/th/id/OIP.vxPYzUWCVWv3P6xJ68bYBQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3' }
];

// Cart array
let cart = [];

// DOM elements
const menuGrid = document.getElementById('menuGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartIcon = document.querySelector('.cart-icon');
const closeCart = document.getElementById('closeCart');
const overlay = document.getElementById('overlay');
const cartCount = document.querySelector('.cart-count');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const cartItems = document.getElementById('cartItems');
const categoryBtns = document.querySelectorAll('.category-btn');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderMenuItems();
    updateCartDisplay();
});

// Render menu items
function renderMenuItems(filteredItems = menuItems) {
    menuGrid.innerHTML = '';
    filteredItems.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <p>Delicious ${item.category} made with fresh ingredients</p>
                <div class="price">$${item.price.toFixed(2)}</div>
                <button class="add-to-cart" onclick="addToCart(${item.id})">
                    <i class="fas fa-plus"></i> Add to Cart
                </button>
            </div>
        `;
        menuGrid.appendChild(menuItem);
    });
}

// Add to cart
function addToCart(itemId) {
    const item = menuItems.find(menuItem => menuItem.id === itemId);
    const existingItem = cart.find(cartItem => cartItem.id === itemId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCartDisplay();
}

// Update cart display
function updateCartDisplay() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = totalPrice.toFixed(2);
    checkoutBtn.disabled = totalItems === 0;

    renderCartItems();
}

// Render cart items
function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item-content">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)}</p>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="quantity-btn" style="background: #e74c3c; color: white; margin-left: 10px;" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Update quantity
function updateQuantity(itemId, change) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCartDisplay();
        }
    }
}

// Remove from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
}

// Category filter
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.dataset.category;
        const filteredItems = category === 'all' 
            ? menuItems 
            : menuItems.filter(item => item.category === category);
        
        renderMenuItems(filteredItems);
    });
});

// Cart toggle
cartIcon.addEventListener('click', toggleCart);
closeCart.addEventListener('click', toggleCart);
overlay.addEventListener('click', toggleCart);

function toggleCart() {
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Smooth scroll to menu
function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

// Checkout
checkoutBtn.addEventListener('click', () => {
    if (cart.length > 0) {
        alert(`Thank you for your order! Total: $${cartTotal.textContent}\n\nOrder will be prepared shortly.`);
        cart = [];
        updateCartDisplay();
        toggleCart();
    }
});
