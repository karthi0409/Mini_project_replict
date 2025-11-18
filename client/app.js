// Restaurant Menu Application JavaScript

class RestaurantApp {
    constructor() {
        this.cart = [];
        this.menu = null;
        this.currentOrder = null;
        
        // API Base URL - automatically detect based on current domain
        this.apiBase = window.location.origin;
        
        // Bind methods
        this.loadMenu = this.loadMenu.bind(this);
        this.renderMenu = this.renderMenu.bind(this);
        this.addToCart = this.addToCart.bind(this);
        this.removeFromCart = this.removeFromCart.bind(this);
        this.updateCart = this.updateCart.bind(this);
        this.checkout = this.checkout.bind(this);
        this.placeOrder = this.placeOrder.bind(this);
        this.sendToWhatsApp = this.sendToWhatsApp.bind(this);
    }

    // Initialize the application
    init() {
        console.log('Initializing Restaurant App...');
        this.loadMenu();
        this.setupEventListeners();
    }

    // Setup event listeners
    setupEventListeners() {
        // Cart toggle
        const cartToggle = document.getElementById('cart-toggle');
        if (cartToggle) {
            cartToggle.addEventListener('click', () => {
                // On mobile, scroll to cart section
                const cartContainer = document.querySelector('.cart-container');
                if (cartContainer) {
                    cartContainer.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }

        // Checkout button
        const checkoutBtn = document.getElementById('checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', this.checkout);
        }

        // Place order button
        const placeOrderBtn = document.getElementById('place-order-btn');
        if (placeOrderBtn) {
            placeOrderBtn.addEventListener('click', this.placeOrder);
        }

        // Send to WhatsApp button
        const sendWhatsAppBtn = document.getElementById('send-whatsapp-btn');
        if (sendWhatsAppBtn) {
            sendWhatsAppBtn.addEventListener('click', this.sendToWhatsApp);
        }
    }

    // Load menu from API
    async loadMenu() {
        try {
            const response = await fetch(`${this.apiBase}/menu`);
            const data = await response.json();

            if (data.success) {
                this.menu = data.menu;
                this.renderMenu();
            } else {
                this.showAlert('Failed to load menu: ' + data.error, 'danger');
            }
        } catch (error) {
            console.error('Error loading menu:', error);
            this.showAlert('Network error loading menu. Please refresh the page.', 'danger');
        }
    }

    // Render menu in the DOM
    renderMenu() {
        const menuContainer = document.getElementById('menu-container');
        if (!menuContainer) {
            console.error('Menu container not found!');
            return;
        }

        if (!this.menu || !this.menu.categories) {
            console.error('Menu data is missing or invalid:', this.menu);
            return;
        }

        console.log('Rendering menu with', this.menu.categories.length, 'categories');
        menuContainer.innerHTML = '';

        this.menu.categories.forEach((category) => {
            const categoryElement = this.createCategoryElement(category);
            menuContainer.appendChild(categoryElement);
        });

        console.log('Menu successfully rendered');
    }

    // Create category element
    createCategoryElement(category) {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'menu-category fade-in';
        categoryDiv.innerHTML = `
            <h3 class="category-title">${category.name}</h3>
            <div class="row" id="category-${category.id}">
                ${category.items.map(item => this.createMenuItemHTML(item)).join('')}
            </div>
        `;

        // Add event listeners to the newly created elements
        setTimeout(() => {
            categoryDiv.querySelectorAll('.quantity-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const action = btn.dataset.action;
                    const input = btn.parentElement.querySelector('.quantity-display');
                    const itemId = btn.closest('.menu-item').dataset.itemId;
                    
                    if (action === 'increase') {
                        this.increaseQuantity(input, itemId);
                    } else if (action === 'decrease') {
                        this.decreaseQuantity(input, itemId);
                    }
                });
            });

            categoryDiv.querySelectorAll('.add-to-cart-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const itemId = btn.closest('.menu-item').dataset.itemId;
                    this.addToCart(itemId, btn);
                });
            });
        }, 100);

        return categoryDiv;
    }

    // Create menu item HTML
    createMenuItemHTML(item) {
        return `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="menu-item" data-item-id="${item.id}">
                    <div class="menu-item-image" style="background-image: url('${item.image}')"></div>
                    <div class="menu-item-content">
                        <h5 class="menu-item-title">${item.name}</h5>
                        <p class="menu-item-description">${item.description}</p>
                        <div class="menu-item-price">₹${item.price}</div>
                        
                        <div class="quantity-controls">
                            <div class="quantity-selector">
                                <button class="quantity-btn" data-action="decrease" type="button">
                                    <i class="fas fa-minus"></i>
                                </button>
                                <span class="quantity-display">1</span>
                                <button class="quantity-btn" data-action="increase" type="button">
                                    <i class="fas fa-plus"></i>
                                </button>
                            </div>
                            
                            <button class="add-to-cart-btn" type="button">
                                <i class="fas fa-cart-plus"></i>
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Increase quantity
    increaseQuantity(displayElement, itemId) {
        const currentQty = parseInt(displayElement.textContent) || 1;
        const newQty = Math.min(currentQty + 1, 10); // Max 10 items
        displayElement.textContent = newQty;
        
        // Update decrease button state
        const decreaseBtn = displayElement.parentElement.querySelector('[data-action="decrease"]');
        decreaseBtn.disabled = newQty <= 1;
    }

    // Decrease quantity
    decreaseQuantity(displayElement, itemId) {
        const currentQty = parseInt(displayElement.textContent) || 1;
        const newQty = Math.max(currentQty - 1, 1); // Min 1 item
        displayElement.textContent = newQty;
        
        // Update decrease button state
        const decreaseBtn = displayElement.parentElement.querySelector('[data-action="decrease"]');
        decreaseBtn.disabled = newQty <= 1;
    }

    // Add item to cart
    addToCart(itemId, button) {
        if (!this.menu) {
            this.showAlert('Menu not loaded yet. Please wait.', 'warning');
            return;
        }

        const menuItem = this.findMenuItem(itemId);
        if (!menuItem) {
            this.showAlert('Item not found.', 'danger');
            return;
        }

        const quantityDisplay = button.closest('.menu-item').querySelector('.quantity-display');
        const quantity = parseInt(quantityDisplay.textContent) || 1;

        // Check if item already in cart
        const existingItem = this.cart.find(item => item.id === itemId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                id: itemId,
                name: menuItem.name,
                price: menuItem.price,
                quantity: quantity
            });
        }

        this.updateCart();
        this.showAlert(`Added ${quantity} ${menuItem.name} to cart!`, 'success');
        
        // Reset quantity to 1
        quantityDisplay.textContent = '1';
    }

    // Find menu item by ID
    findMenuItem(itemId) {
        for (const category of this.menu.categories) {
            const item = category.items.find(item => item.id === itemId);
            if (item) return item;
        }
        return null;
    }

    // Remove item from cart
    removeFromCart(itemId) {
        this.cart = this.cart.filter(item => item.id !== itemId);
        this.updateCart();
    }

    // Update cart quantity
    updateCartQuantity(itemId, newQuantity) {
        const item = this.cart.find(item => item.id === itemId);
        if (item) {
            if (newQuantity <= 0) {
                this.removeFromCart(itemId);
            } else {
                item.quantity = newQuantity;
                this.updateCart();
            }
        }
    }

    // Update cart display
    updateCart() {
        const cartItems = document.getElementById('cart-items');
        const cartSummary = document.getElementById('cart-summary');
        const cartCount = document.getElementById('cart-count');
        const cartTotal = document.getElementById('cart-total');

        if (!cartItems) return;

        // Update cart count
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCount) cartCount.textContent = totalItems;

        if (this.cart.length === 0) {
            cartItems.innerHTML = `
                <div class="text-center text-muted">
                    <i class="fas fa-shopping-cart fa-3x mb-3 opacity-25"></i>
                    <p>Your cart is empty</p>
                    <p class="small">Add items from the menu to get started</p>
                </div>
            `;
            cartItems.className = 'cart-empty';
            if (cartSummary) cartSummary.classList.add('d-none');
        } else {
            cartItems.className = '';
            cartItems.innerHTML = this.cart.map(item => `
                <div class="cart-item slide-in">
                    <div class="cart-item-details">
                        <h6>${item.name}</h6>
                        <small class="text-muted">₹${item.price} each</small>
                    </div>
                    <div class="cart-item-controls">
                        <button class="cart-quantity-btn" onclick="app.updateCartQuantity('${item.id}', ${item.quantity - 1})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="cart-quantity">${item.quantity}</span>
                        <button class="cart-quantity-btn" onclick="app.updateCartQuantity('${item.id}', ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="cart-remove-btn" onclick="app.removeFromCart('${item.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');

            if (cartSummary) cartSummary.classList.remove('d-none');
        }

        // Update total
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        if (cartTotal) cartTotal.textContent = `₹${total.toFixed(2)}`;
    }

    // Checkout
    checkout() {
        if (this.cart.length === 0) {
            this.showAlert('Your cart is empty!', 'warning');
            return;
        }

        // Update order summary in modal
        const orderSummary = document.getElementById('order-summary');
        const finalTotal = document.getElementById('final-total');
        
        if (orderSummary) {
            orderSummary.innerHTML = this.cart.map(item => `
                <div class="d-flex justify-content-between">
                    <span>${item.name} x${item.quantity}</span>
                    <span>₹${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `).join('');
        }

        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        if (finalTotal) finalTotal.textContent = `₹${total.toFixed(2)}`;

        // Show checkout modal
        const checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
        checkoutModal.show();
    }

    // Place order
    async placeOrder() {
        const form = document.getElementById('checkout-form');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const customerName = document.getElementById('customer-name').value;
        const customerPhone = document.getElementById('customer-phone').value;
        const tableNumber = document.getElementById('table-number').value;

        const orderData = {
            customer_name: customerName,
            customer_phone: customerPhone,
            table_number: tableNumber,
            items: this.cart
        };

        try {
            const response = await fetch(`${this.apiBase}/order`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(orderData)
            });

            const data = await response.json();

            if (data.success) {
                this.currentOrder = data.order;
                
                // Hide checkout modal
                const checkoutModal = bootstrap.Modal.getInstance(document.getElementById('checkoutModal'));
                checkoutModal.hide();

                // Show success modal
                this.showSuccessModal(data);

                // Clear cart
                this.cart = [];
                this.updateCart();
                
                // Reset form
                form.reset();
            } else {
                this.showAlert('Order failed: ' + data.error, 'danger');
            }
        } catch (error) {
            console.error('Error placing order:', error);
            this.showAlert('Network error. Please try again.', 'danger');
        }
    }

    // Show success modal
    showSuccessModal(data) {
        const orderDetails = document.getElementById('order-details');
        if (orderDetails) {
            orderDetails.innerHTML = `
                <strong>Order #${data.order.id}</strong><br>
                Customer: ${data.order.customer_name}<br>
                Phone: ${data.order.customer_phone}<br>
                Table: ${data.order.table_number}<br>
                Total: ₹${data.order.total_amount.toFixed(2)}<br>
                ${data.sms_notification ? 
                    `<div class="text-success mt-2"><i class="fas fa-check"></i> Restaurant notified via SMS</div>` : 
                    `<div class="text-warning mt-2"><i class="fas fa-exclamation-triangle"></i> SMS notification pending</div>`
                }
            `;
        }

        const successModal = new bootstrap.Modal(document.getElementById('successModal'));
        successModal.show();
    }

    // Send to WhatsApp
    sendToWhatsApp() {
        if (!this.currentOrder) {
            this.showAlert('No order available to share.', 'warning');
            return;
        }

        const message = `🍽️ Order Confirmation\n\nOrder #${this.currentOrder.id}\nCustomer: ${this.currentOrder.customer_name}\nPhone: ${this.currentOrder.customer_phone}\nTable: ${this.currentOrder.table_number}\n\nItems:\n${this.currentOrder.items.map(item => `• ${item.name} x${item.quantity} - ₹${item.total}`).join('\n')}\n\nTotal: ₹${this.currentOrder.total_amount}\n\nThank you for your order!`;

        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    }

    // Show alert
    showAlert(message, type = 'info') {
        // Create alert element
        const alert = document.createElement('div');
        alert.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        alert.style.cssText = 'top: 20px; right: 20px; z-index: 9999; max-width: 300px;';
        alert.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        document.body.appendChild(alert);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 5000);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new RestaurantApp();
    window.app.init();
});