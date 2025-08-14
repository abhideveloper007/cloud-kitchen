// Spice Haven Cloud Kitchen - Main JavaScript File

// Global variables
let cart = [];
let menuItems = [];
let currentSeller = null;
let sellerItems = [];

// Menu data with Indian dishes
const menuData = [
    {
        id: 1,
        name: "Butter Chicken",
        description: "Tender chicken in rich, creamy tomato-based curry with aromatic spices",
        price: 299,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        category: "North Indian",
        spicy: "Medium",
        prepTime: "25 min"
    },
    {
        id: 2,
        name: "Paneer Tikka",
        description: "Grilled cottage cheese marinated in yogurt and spices, served with mint chutney",
        price: 249,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        category: "Vegetarian",
        spicy: "Mild",
        prepTime: "20 min"
    },
    {
        id: 3,
        name: "Biryani",
        description: "Fragrant basmati rice cooked with tender meat, aromatic spices, and herbs",
        price: 399,
        image: "https://images.unsplash.com/photo-1563379091339-0324698601e4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        category: "Rice",
        spicy: "Hot",
        prepTime: "35 min"
    },
    {
        id: 4,
        name: "Masala Dosa",
        description: "Crispy rice and lentil crepe filled with spiced potato mixture, served with sambar",
        price: 199,
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        category: "South Indian",
        spicy: "Mild",
        prepTime: "15 min"
    },
    {
        id: 5,
        name: "Tandoori Roti",
        description: "Whole wheat flatbread baked in a traditional clay oven",
        price: 29,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        category: "Bread",
        spicy: "Not Spicy",
        prepTime: "10 min"
    },
    {
        id: 6,
        name: "Dal Makhani",
        description: "Slow-cooked black lentils with cream and butter, a rich and creamy comfort food",
        price: 179,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        category: "Vegetarian",
        spicy: "Mild",
        prepTime: "30 min"
    },
    {
        id: 7,
        name: "Chicken Tikka",
        description: "Marinated chicken pieces grilled to perfection with aromatic spices",
        price: 349,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        category: "North Indian",
        spicy: "Medium",
        prepTime: "25 min"
    },
    {
        id: 8,
        name: "Gulab Jamun",
        description: "Sweet, soft milk solids soaked in rose-flavored sugar syrup",
        price: 89,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        category: "Dessert",
        spicy: "Not Spicy",
        prepTime: "5 min"
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load menu items from localStorage (including seller items)
    loadMenuItems();
    
    // Render menu
    renderMenu();
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Load cart from localStorage
    loadCart();
    
    // Update cart display
    updateCartDisplay();
}

function initializeEventListeners() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            mobileMenu.classList.add('mobile-menu-slide');
        });
    }
    
    // Cart functionality
    const cartToggle = document.getElementById('cartToggle');
    const closeCart = document.getElementById('closeCart');
    const cartOverlay = document.getElementById('cartOverlay');
    
    if (cartToggle) {
        cartToggle.addEventListener('click', toggleCart);
    }
    
    if (closeCart) {
        closeCart.addEventListener('click', closeCartSidebar);
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartSidebar);
    }
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Contact form validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Order Now button scroll to menu
    const orderBtn = document.querySelector('.order-btn');
    if (orderBtn) {
        orderBtn.addEventListener('click', function() {
            const menuSection = document.getElementById('menu');
            if (menuSection) {
                menuSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
}

// Menu rendering functions
function renderMenu() {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;
    
    menuGrid.innerHTML = '';
    
    menuItems.forEach(item => {
        const menuItem = createMenuItem(item);
        menuGrid.appendChild(menuItem);
    });
}

function createMenuItem(item) {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300';
    menuItem.innerHTML = `
        <div class="relative overflow-hidden">
            <img src="${item.image}" alt="${item.name}" class="menu-image w-full h-48 object-cover">
            <div class="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                <button class="view-details-btn bg-orange-500 text-white px-6 py-2 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300 transform hover:scale-105">
                    View Details
                </button>
            </div>
        </div>
        <div class="p-6">
            <div class="flex justify-between items-start mb-2">
                <h3 class="text-xl font-semibold text-gray-800">${item.name}</h3>
                <span class="text-orange-500 font-bold text-lg">₹${item.price}</span>
            </div>
            <p class="text-gray-600 text-sm mb-3">${item.description}</p>
            <div class="flex items-center justify-between mb-4">
                <span class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">${item.category}</span>
                <span class="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded">${item.spicy}</span>
            </div>
            <button class="add-to-cart-btn w-full bg-orange-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-orange-600 transition-colors" 
                    data-item-id="${item.id}">
                Add to Cart
            </button>
        </div>
    `;
    
    // Add event listener for Add to Cart button
    const addToCartBtn = menuItem.querySelector('.add-to-cart-btn');
    addToCartBtn.addEventListener('click', function() {
        addToCart(item);
    });
    
    // Add event listener for View Details button
    const viewDetailsBtn = menuItem.querySelector('.view-details-btn');
    viewDetailsBtn.addEventListener('click', function() {
        showItemDetails(item);
    });
    
    return menuItem;
}

// Cart functionality
function addToCart(item) {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    // Save cart to localStorage
    saveCart();
    
    // Update cart display
    updateCartDisplay();
    
    // Show success message
    showNotification(`${item.name} added to cart!`, 'success');
    
    // Animate cart icon
    animateCartIcon();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCartDisplay();
}

function updateCartQuantity(itemId, newQuantity) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(itemId);
        } else {
            item.quantity = newQuantity;
            saveCart();
            updateCartDisplay();
        }
    }
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
    
    if (cartItems) {
        cartItems.innerHTML = '';
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="text-gray-500 text-center py-8">Your cart is empty</p>';
        } else {
            cart.forEach(item => {
                const cartItem = createCartItem(item);
                cartItems.appendChild(cartItem);
            });
        }
    }
    
    if (cartTotal) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `₹${total}`;
    }
}

function createCartItem(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'flex items-center space-x-3 p-3 bg-gray-50 rounded-lg';
    cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg">
        <div class="flex-1">
            <h4 class="font-semibold text-gray-800">${item.name}</h4>
            <p class="text-sm text-gray-600">₹${item.price}</p>
            <div class="flex items-center space-x-2 mt-2">
                <button class="quantity-btn bg-gray-200 text-gray-700 w-6 h-6 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors" 
                        data-item-id="${item.id}" data-action="decrease">-</button>
                <span class="quantity-display text-sm font-medium">${item.quantity}</span>
                <button class="quantity-btn bg-gray-200 text-gray-700 w-6 h-6 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors" 
                        data-item-id="${item.id}" data-action="increase">+</button>
            </div>
        </div>
        <button class="remove-item-btn text-red-500 hover:text-red-700 transition-colors" 
                data-item-id="${item.id}">
            <i class="fas fa-trash"></i>
        </button>
    `;
    
    // Add event listeners for quantity buttons
    const quantityBtns = cartItem.querySelectorAll('.quantity-btn');
    quantityBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const itemId = parseInt(this.getAttribute('data-item-id'));
            const action = this.getAttribute('data-action');
            const currentQuantity = cart.find(item => item.id === itemId).quantity;
            
            if (action === 'increase') {
                updateCartQuantity(itemId, currentQuantity + 1);
            } else if (action === 'decrease') {
                updateCartQuantity(itemId, currentQuantity - 1);
            }
        });
    });
    
    // Add event listener for remove button
    const removeBtn = cartItem.querySelector('.remove-item-btn');
    removeBtn.addEventListener('click', function() {
        const itemId = parseInt(this.getAttribute('data-item-id'));
        removeFromCart(itemId);
    });
    
    return cartItem;
}

// Cart sidebar functions
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.toggle('translate-x-full');
        cartOverlay.classList.toggle('hidden');
        
        if (!cartSidebar.classList.contains('translate-x-full')) {
            cartSidebar.classList.add('cart-enter');
        }
    }
}

function closeCartSidebar() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.add('translate-x-full');
        cartOverlay.classList.add('hidden');
        cartSidebar.classList.add('cart-exit');
    }
}

// Search functionality
function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        menuItems = [...menuData];
    } else {
        menuItems = menuData.filter(item => 
            item.name.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm) ||
            item.category.toLowerCase().includes(searchTerm)
        );
    }
    
    renderMenu();
}

// Contact form handling
function handleContactFormSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const firstName = formData.get('firstName').trim();
    const lastName = formData.get('lastName').trim();
    const email = formData.get('email').trim();
    const phone = formData.get('phone').trim();
    const address = formData.get('address').trim();
    const message = formData.get('message').trim();
    
    // Validate form
    if (!validateForm(firstName, lastName, email, phone, address, message)) {
        return;
    }
    
    // Simulate form submission
    showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
    
    // Reset form
    event.target.reset();
    
    // Clear error messages
    clearErrorMessages();
}

function validateForm(firstName, lastName, email, phone, address, message) {
    let isValid = true;
    
    // Clear previous error messages
    clearErrorMessages();
    
    // Validate first name
    if (!firstName) {
        showFieldError('firstName', 'First name is required');
        isValid = false;
    }
    
    // Validate last name
    if (!lastName) {
        showFieldError('lastName', 'Last name is required');
        isValid = false;
    }
    
    // Validate email
    if (!email) {
        showFieldError('email', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate phone
    if (!phone) {
        showFieldError('phone', 'Phone number is required');
        isValid = false;
    } else if (!isValidPhone(phone)) {
        showFieldError('phone', 'Please enter a valid phone number');
        isValid = false;
    }
    
    // Validate address
    if (!address) {
        showFieldError('address', 'Address is required');
        isValid = false;
    }
    
    // Validate message
    if (!message) {
        showFieldError('message', 'Message is required');
        isValid = false;
    }
    
    return isValid;
}

function showFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const errorDiv = field.parentNode.querySelector('.error-message');
    
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.classList.remove('hidden');
        field.classList.add('border-red-500');
    }
}

function clearErrorMessages() {
    const errorMessages = document.querySelectorAll('.error-message');
    const formInputs = document.querySelectorAll('input, textarea');
    
    errorMessages.forEach(error => {
        error.classList.add('hidden');
    });
    
    formInputs.forEach(input => {
        input.classList.remove('border-red-500');
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Utility functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm ${
        type === 'success' ? 'bg-green-500 text-white' : 
        type === 'error' ? 'bg-red-500 text-white' : 
        'bg-blue-500 text-white'
    }`;
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Add animation class
    notification.classList.add('success-message');
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function animateCartIcon() {
    const cartIcon = document.getElementById('cartToggle');
    if (cartIcon) {
        cartIcon.classList.add('cart-loading');
        setTimeout(() => {
            cartIcon.classList.remove('cart-loading');
        }, 1500);
    }
}

function showItemDetails(item) {
    // Create modal for item details
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div class="relative">
                <img src="${item.image}" alt="${item.name}" class="w-full h-48 object-cover rounded-t-2xl">
                <button class="close-modal absolute top-4 right-4 bg-white bg-opacity-80 text-gray-800 w-8 h-8 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-2">${item.name}</h3>
                <p class="text-gray-600 mb-4">${item.description}</p>
                <div class="grid grid-cols-2 gap-4 mb-4">
                    <div class="text-center">
                        <span class="text-sm text-gray-500">Category</span>
                        <p class="font-semibold">${item.category}</p>
                    </div>
                    <div class="text-center">
                        <span class="text-sm text-gray-500">Spice Level</span>
                        <p class="font-semibold">${item.spicy}</p>
                    </div>
                    <div class="text-center">
                        <span class="text-sm text-gray-500">Prep Time</span>
                        <p class="font-semibold">${item.prepTime}</p>
                    </div>
                    <div class="text-center">
                        <span class="text-sm text-gray-500">Price</span>
                        <p class="font-semibold text-orange-500">₹${item.price}</p>
                    </div>
                </div>
                <button class="add-to-cart-modal-btn w-full bg-orange-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-orange-600 transition-colors" 
                        data-item-id="${item.id}">
                    Add to Cart - ₹${item.price}
                </button>
            </div>
        </div>
    `;
    
    // Add event listeners
    const closeBtn = modal.querySelector('.close-modal');
    const addToCartBtn = modal.querySelector('.add-to-cart-modal-btn');
    
    closeBtn.addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
    
    addToCartBtn.addEventListener('click', () => {
        addToCart(item);
        modal.remove();
    });
    
    // Add to page
    document.body.appendChild(modal);
}

// Local storage functions
function saveCart() {
    localStorage.setItem('spiceHavenCart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('spiceHavenCart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (error) {
            console.error('Error loading cart from localStorage:', error);
            cart = [];
        }
    }
}

// Checkout functionality
function handleCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    // Simulate checkout process
    showNotification('Redirecting to checkout...', 'info');
    
    // In a real application, this would redirect to a payment gateway
    setTimeout(() => {
        showNotification('Checkout feature coming soon!', 'info');
    }, 2000);
}

// Add checkout button event listener
document.addEventListener('DOMContentLoaded', function() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout);
    }
});

// Keyboard navigation support
document.addEventListener('keydown', function(event) {
    // ESC key closes cart
    if (event.key === 'Escape') {
        closeCartSidebar();
    }
    
    // Enter key on search input triggers search
    if (event.key === 'Enter' && event.target.id === 'searchInput') {
        event.target.blur();
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
        }
    });
}, observerOptions);

// Observe menu items for animation
document.addEventListener('DOMContentLoaded', function() {
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        observer.observe(item);
    });
});

// ==================== SELLER DASHBOARD FUNCTIONALITY ====================

// Seller authentication functions
function registerSeller(sellerData) {
    const sellers = JSON.parse(localStorage.getItem('spiceHavenSellers') || '[]');
    
    // Check if email already exists
    if (sellers.find(seller => seller.email === sellerData.email)) {
        return { success: false, message: 'Email already registered' };
    }
    
    // Create new seller
    const newSeller = {
        id: Date.now(),
        ...sellerData,
        createdAt: new Date().toISOString()
    };
    
    sellers.push(newSeller);
    localStorage.setItem('spiceHavenSellers', JSON.stringify(sellers));
    
    return { success: true, message: 'Registration successful! Please login.' };
}

function loginSeller(email, password) {
    const sellers = JSON.parse(localStorage.getItem('spiceHavenSellers') || '[]');
    const seller = sellers.find(s => s.email === email && s.password === password);
    
    if (seller) {
        // Store current seller session
        const sessionData = {
            id: seller.id,
            name: seller.sellerName,
            email: seller.email
        };
        localStorage.setItem('spiceHavenCurrentSeller', JSON.stringify(sessionData));
        return { success: true, seller: sessionData };
    } else {
        return { success: false, message: 'Invalid email or password' };
    }
}

function logoutSeller() {
    localStorage.removeItem('spiceHavenCurrentSeller');
    currentSeller = null;
    window.location.href = 'seller.html';
}

function checkSellerSession() {
    const sessionData = localStorage.getItem('spiceHavenCurrentSeller');
    if (sessionData) {
        currentSeller = JSON.parse(sessionData);
        return true;
    }
    return false;
}

// Seller item management functions
function addSellerItem(itemData) {
    const newItem = {
        id: Date.now(),
        sellerId: currentSeller.id,
        sellerName: currentSeller.name,
        ...itemData,
        createdAt: new Date().toISOString(),
        views: 0,
        orders: 0,
        rating: 0
    };
    
    // Add to seller items
    sellerItems.push(newItem);
    saveSellerItems();
    
    // Add to main menu items
    menuItems.push(newItem);
    saveMenuItems();
    
    return newItem;
}

function updateSellerItem(itemId, updatedData) {
    const itemIndex = sellerItems.findIndex(item => item.id === itemId);
    if (itemIndex !== -1) {
        sellerItems[itemIndex] = { ...sellerItems[itemIndex], ...updatedData };
        saveSellerItems();
        
        // Update in main menu items
        const menuIndex = menuItems.findIndex(item => item.id === itemId);
        if (menuIndex !== -1) {
            menuItems[menuIndex] = { ...menuItems[menuIndex], ...updatedData };
            saveMenuItems();
        }
        
        return true;
    }
    return false;
}

function deleteSellerItem(itemId) {
    sellerItems = sellerItems.filter(item => item.id !== itemId);
    saveSellerItems();
    
    // Remove from main menu items
    menuItems = menuItems.filter(item => item.id !== itemId);
    saveMenuItems();
    
    return true;
}

function saveSellerItems() {
    localStorage.setItem('spiceHavenSellerItems', JSON.stringify(sellerItems));
}

function loadSellerItems() {
    const savedItems = localStorage.getItem('spiceHavenSellerItems');
    if (savedItems) {
        sellerItems = JSON.parse(savedItems);
    }
}

function saveMenuItems() {
    localStorage.setItem('spiceHavenMenuItems', JSON.stringify(menuItems));
}

function loadMenuItems() {
    const savedItems = localStorage.getItem('spiceHavenMenuItems');
    if (savedItems) {
        menuItems = JSON.parse(savedItems);
    } else {
        // Load default menu items if none exist
        menuItems = [...menuData];
    }
}

// Dashboard functions
function updateDashboardStats() {
    const totalItems = sellerItems.length;
    const totalViews = sellerItems.reduce((sum, item) => sum + (item.views || 0), 0);
    const totalOrders = sellerItems.reduce((sum, item) => sum + (item.orders || 0), 0);
    const avgRating = sellerItems.length > 0 ? 
        (sellerItems.reduce((sum, item) => sum + (item.rating || 0), 0) / sellerItems.length).toFixed(1) : '0.0';
    
    // Update stats display
    const totalItemsEl = document.getElementById('totalItems');
    const totalViewsEl = document.getElementById('totalViews');
    const totalOrdersEl = document.getElementById('totalOrders');
    const avgRatingEl = document.getElementById('avgRating');
    
    if (totalItemsEl) totalItemsEl.textContent = totalItems;
    if (totalViewsEl) totalViewsEl.textContent = totalViews;
    if (totalViewsEl) totalOrdersEl.textContent = totalOrders;
    if (avgRatingEl) avgRatingEl.textContent = avgRating;
}

function renderMyItems() {
    const myItemsGrid = document.getElementById('myItemsGrid');
    const noItemsMessage = document.getElementById('noItemsMessage');
    
    if (!myItemsGrid) return;
    
    if (sellerItems.length === 0) {
        myItemsGrid.innerHTML = '';
        if (noItemsMessage) noItemsMessage.classList.remove('hidden');
        return;
    }
    
    if (noItemsMessage) noItemsMessage.classList.add('hidden');
    myItemsGrid.innerHTML = '';
    
    sellerItems.forEach(item => {
        const itemCard = createMyItemCard(item);
        myItemsGrid.appendChild(itemCard);
    });
}

function createMyItemCard(item) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300';
    card.innerHTML = `
        <div class="relative overflow-hidden">
            <img src="${item.image}" alt="${item.name}" class="w-full h-48 object-cover">
            <div class="absolute top-2 right-2">
                <span class="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">${item.category}</span>
            </div>
        </div>
        <div class="p-6">
            <div class="flex justify-between items-start mb-2">
                <h3 class="text-xl font-semibold text-gray-800">${item.name}</h3>
                <span class="text-orange-500 font-bold text-lg">₹${item.price}</span>
            </div>
            <p class="text-gray-600 text-sm mb-3">${item.description}</p>
            <div class="flex items-center justify-between mb-4">
                <span class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">${item.spicy || 'Not Spicy'}</span>
                <span class="bg-blue-100 text-blue-600 px-2 py-1 rounded">${item.prepTime || 'N/A'}</span>
            </div>
            <div class="flex items-center justify-between mb-4 text-sm text-gray-500">
                <span><i class="fas fa-eye mr-1"></i>${item.views || 0}</span>
                <span><i class="fas fa-shopping-cart mr-1"></i>${item.orders || 0}</span>
                <span><i class="fas fa-star mr-1"></i>${item.rating || 0}</span>
            </div>
            <div class="flex space-x-2">
                <button class="edit-item-btn flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-600 transition-colors" 
                        data-item-id="${item.id}">
                    <i class="fas fa-edit mr-1"></i>Edit
                </button>
                <button class="delete-item-btn bg-red-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-600 transition-colors" 
                        data-item-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;
    
    // Add event listeners
    const editBtn = card.querySelector('.edit-item-btn');
    const deleteBtn = card.querySelector('.delete-item-btn');
    
    editBtn.addEventListener('click', () => openEditModal(item));
    deleteBtn.addEventListener('click', () => deleteItem(item.id));
    
    return card;
}

function openEditModal(item) {
    const modal = document.getElementById('editModal');
    const form = document.getElementById('editItemForm');
    
    if (!modal || !form) return;
    
    // Populate form fields
    document.getElementById('editItemId').value = item.id;
    document.getElementById('editDishName').value = item.name;
    document.getElementById('editPrice').value = item.price;
    document.getElementById('editImageUrl').value = item.image;
    document.getElementById('editCategory').value = item.category;
    document.getElementById('editSpicyLevel').value = item.spicy || 'Not Spicy';
    document.getElementById('editPrepTime').value = item.prepTime || '';
    document.getElementById('editDescription').value = item.description;
    
    // Show modal
    modal.classList.remove('hidden');
}

function closeEditModal() {
    const modal = document.getElementById('editModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function deleteItem(itemId) {
    if (confirm('Are you sure you want to delete this item?')) {
        if (deleteSellerItem(itemId)) {
            renderMyItems();
            updateDashboardStats();
            showNotification('Item deleted successfully!', 'success');
        }
    }
}

// Initialize seller dashboard
function initializeSellerDashboard() {
    if (!checkSellerSession()) {
        window.location.href = 'seller.html';
        return;
    }
    
    // Update navigation
    const sellerNameEl = document.getElementById('sellerName');
    const logoutBtn = document.getElementById('logoutBtn');
    const mobileSellerNameEl = document.getElementById('mobileSellerName');
    const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');
    const mobileUserMenu = document.getElementById('mobileUserMenu');
    
    if (sellerNameEl) sellerNameEl.textContent = currentSeller.name;
    if (logoutBtn) logoutBtn.classList.remove('hidden');
    if (mobileSellerNameEl) mobileSellerNameEl.textContent = currentSeller.name;
    if (mobileLogoutBtn) mobileLogoutBtn.classList.remove('hidden');
    if (mobileUserMenu) mobileUserMenu.classList.remove('hidden');
    
    // Load seller items
    loadSellerItems();
    
    // Update dashboard
    updateDashboardStats();
    renderMyItems();
    
    // Initialize event listeners
    initializeDashboardEventListeners();
}

function initializeDashboardEventListeners() {
    // Add item form
    const addItemForm = document.getElementById('addItemForm');
    if (addItemForm) {
        addItemForm.addEventListener('submit', handleAddItem);
    }
    
    // Edit item form
    const editItemForm = document.getElementById('editItemForm');
    if (editItemForm) {
        editItemForm.addEventListener('submit', handleEditItem);
    }
    
    // Modal controls
    const closeEditModalBtn = document.getElementById('closeEditModal');
    const cancelEditBtn = document.getElementById('cancelEdit');
    if (closeEditModalBtn) {
        closeEditModalBtn.addEventListener('click', closeEditModal);
    }
    if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', closeEditModal);
    }
    
    // Search and filter
    const searchInput = document.getElementById('searchMyItems');
    const filterSelect = document.getElementById('filterCategory');
    if (searchInput) {
        searchInput.addEventListener('input', handleMyItemsSearch);
    }
    if (filterSelect) {
        filterSelect.addEventListener('change', handleMyItemsFilter);
    }
    
    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logoutSeller);
    }
    if (mobileLogoutBtn) {
        mobileLogoutBtn.addEventListener('click', logoutSeller);
    }
}

function handleAddItem(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const itemData = {
        name: formData.get('dishName').trim(),
        price: parseInt(formData.get('price')),
        image: formData.get('imageUrl').trim(),
        category: formData.get('category'),
        description: formData.get('description').trim(),
        spicy: formData.get('spicyLevel'),
        prepTime: formData.get('prepTime').trim()
    };
    
    // Validate required fields
    if (!itemData.name || !itemData.price || !itemData.image || !itemData.category || !itemData.description) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Add item
    const newItem = addSellerItem(itemData);
    
    // Update UI
    renderMyItems();
    updateDashboardStats();
    
    // Show success message
    showNotification('Item added successfully!', 'success');
    
    // Reset form
    event.target.reset();
}

function handleEditItem(event) {
    event.preventDefault();
    
    const itemId = parseInt(document.getElementById('editItemId').value);
    const formData = new FormData(event.target);
    const updatedData = {
        name: formData.get('dishName').trim(),
        price: parseInt(formData.get('price')),
        image: formData.get('imageUrl').trim(),
        category: formData.get('category'),
        description: formData.get('description').trim(),
        spicy: formData.get('spicyLevel'),
        prepTime: formData.get('prepTime').trim()
    };
    
    // Validate required fields
    if (!updatedData.name || !updatedData.price || !updatedData.image || !updatedData.category || !updatedData.description) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Update item
    if (updateSellerItem(itemId, updatedData)) {
        // Update UI
        renderMyItems();
        updateDashboardStats();
        
        // Show success message
        showNotification('Item updated successfully!', 'success');
        
        // Close modal
        closeEditModal();
    }
}

function handleMyItemsSearch(event) {
    const searchTerm = event.target.value.toLowerCase().trim();
    const filterCategory = document.getElementById('filterCategory').value;
    
    filterMyItems(searchTerm, filterCategory);
}

function handleMyItemsFilter(event) {
    const filterCategory = event.target.value;
    const searchTerm = document.getElementById('searchMyItems').value.toLowerCase().trim();
    
    filterMyItems(searchTerm, filterCategory);
}

function filterMyItems(searchTerm, filterCategory) {
    let filteredItems = sellerItems;
    
    // Filter by search term
    if (searchTerm) {
        filteredItems = filteredItems.filter(item => 
            item.name.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Filter by category
    if (filterCategory) {
        filteredItems = filteredItems.filter(item => item.category === filterCategory);
    }
    
    // Render filtered items
    const myItemsGrid = document.getElementById('myItemsGrid');
    if (!myItemsGrid) return;
    
    myItemsGrid.innerHTML = '';
    
    if (filteredItems.length === 0) {
        myItemsGrid.innerHTML = '<div class="col-span-full text-center py-12 text-gray-500">No items found</div>';
        return;
    }
    
    filteredItems.forEach(item => {
        const itemCard = createMyItemCard(item);
        myItemsGrid.appendChild(itemCard);
    });
}

// ==================== SELLER AUTHENTICATION PAGE FUNCTIONALITY ====================

function initializeSellerAuth() {
    // Tab switching
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginTab && registerTab && loginForm && registerForm) {
        loginTab.addEventListener('click', () => switchToLogin());
        registerTab.addEventListener('click', () => switchToRegister());
    }
    
    // Form switching buttons
    const switchToRegisterBtn = document.getElementById('switchToRegister');
    const switchToLoginBtn = document.getElementById('switchToLogin');
    
    if (switchToRegisterBtn) {
        switchToRegisterBtn.addEventListener('click', () => switchToRegister());
    }
    if (switchToLoginBtn) {
        switchToLoginBtn.addEventListener('click', () => switchToLogin());
    }
    
    // Form submissions
    const sellerLoginForm = document.getElementById('sellerLoginForm');
    const sellerRegisterForm = document.getElementById('sellerRegisterForm');
    
    if (sellerLoginForm) {
        sellerLoginForm.addEventListener('submit', handleSellerLogin);
    }
    if (sellerRegisterForm) {
        sellerRegisterForm.addEventListener('submit', handleSellerRegister);
    }
    
    // Password toggle
    const toggleLoginPassword = document.getElementById('toggleLoginPassword');
    const toggleRegisterPassword = document.getElementById('toggleRegisterPassword');
    
    if (toggleLoginPassword) {
        toggleLoginPassword.addEventListener('click', () => togglePassword('loginPassword'));
    }
    if (toggleRegisterPassword) {
        toggleRegisterPassword.addEventListener('click', () => togglePassword('registerPassword'));
    }
}

function switchToLogin() {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginTab && registerTab && loginForm && registerForm) {
        loginTab.classList.add('bg-orange-500', 'text-white');
        loginTab.classList.remove('text-gray-700');
        registerTab.classList.remove('bg-orange-500', 'text-white');
        registerTab.classList.add('text-gray-700');
        
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
    }
}

function switchToRegister() {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginTab && registerTab && loginForm && registerForm) {
        registerTab.classList.add('bg-orange-500', 'text-white');
        registerTab.classList.remove('text-gray-700');
        loginTab.classList.remove('bg-orange-500', 'text-white');
        loginTab.classList.add('text-gray-700');
        
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
    }
}

function handleSellerLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const email = formData.get('email').trim();
    const password = formData.get('password').trim();
    
    // Validate form
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Attempt login
    const result = loginSeller(email, password);
    
    if (result.success) {
        showNotification('Login successful! Redirecting to dashboard...', 'success');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    } else {
        showNotification(result.message, 'error');
    }
}

function handleSellerRegister(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const sellerData = {
        sellerName: formData.get('sellerName').trim(),
        email: formData.get('email').trim(),
        phoneNumber: formData.get('phoneNumber').trim(),
        password: formData.get('password').trim()
    };
    
    // Validate form
    if (!sellerData.sellerName || !sellerData.email || !sellerData.phoneNumber || !sellerData.password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (sellerData.password.length < 6) {
        showNotification('Password must be at least 6 characters long', 'error');
        return;
    }
    
    // Attempt registration
    const result = registerSeller(sellerData);
    
    if (result.success) {
        showNotification(result.message, 'success');
        setTimeout(() => {
            switchToLogin();
        }, 1500);
    } else {
        showNotification(result.message, 'error');
    }
}

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const toggleBtn = input.nextElementSibling;
    const icon = toggleBtn.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// ==================== PAGE INITIALIZATION ====================

// Check current page and initialize accordingly
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'dashboard.html') {
        initializeSellerDashboard();
    } else if (currentPage === 'seller.html') {
        initializeSellerAuth();
    } else {
        // Main page (index.html)
        initializeApp();
    }
});
