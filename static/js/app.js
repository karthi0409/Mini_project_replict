// Restaurant Chatbot Application JavaScript

class RestaurantApp {
    constructor() {
        this.cart = [];
        this.menu = null;
        this.currentOrder = null;
        
        // Bind methods
        this.loadMenu = this.loadMenu.bind(this);
        this.renderMenu = this.renderMenu.bind(this);
        this.addToCart = this.addToCart.bind(this);
        this.removeFromCart = this.removeFromCart.bind(this);
        this.updateCart = this.updateCart.bind(this);
        this.checkout = this.checkout.bind(this);
        this.placeOrder = this.placeOrder.bind(this);
        this.sendToWhatsApp = this.sendToWhatsApp.bind(this);
        this.increaseQuantity = this.increaseQuantity.bind(this);
        this.decreaseQuantity = this.decreaseQuantity.bind(this);
    }

    // Initialize the application  
    init() {
        console.log('Initializing Restaurant App...');
        console.log('DOM ready state:', document.readyState);
        
        // Force load menu after a short delay to ensure DOM is ready
        setTimeout(() => {
            this.loadMenu();
        }, 100);
    }

    // Helper method to find button element
    findButtonElement(target) {
        while (target && target !== document) {
            if (target.tagName === 'BUTTON') {
                return target;
            }
            target = target.parentElement;
        }
        return null;
    }

    // Load menu from API
    async loadMenu() {
        try {
            this.showLoading(true);
            const response = await fetch('/menu');
            const data = await response.json();

            if (data.success) {
                this.menu = data.menu;
                this.renderMenu();
            } else {
                this.showAlert('Failed to load menu: ' + data.error, 'danger');
            }
        } catch (error) {
            console.error('Error loading menu:', error);
            this.showAlert('Network error loading menu. Please try again.', 'danger');
        } finally {
            this.showLoading(false);
        }
    }

    // Render menu in the DOM
    renderMenu() {
        const menuContainer = document.getElementById('menu-categories');
        if (!menuContainer) {
            console.error('Menu container #menu-categories not found!');
            return;
        }
        
        if (!this.menu || !this.menu.categories) {
            console.error('Menu data is missing or invalid:', this.menu);
            return;
        }

        console.log('Rendering menu with', this.menu.categories.length, 'categories');
        menuContainer.innerHTML = '';

        this.menu.categories.forEach((category, index) => {
            console.log(`Rendering category ${index + 1}: ${category.name} with ${category.items.length} items`);
            const categoryElement = this.createCategoryElement(category);
            menuContainer.appendChild(categoryElement);
        });

        menuContainer.classList.add('fade-in');
        menuContainer.style.display = 'block'; // Force display
        console.log('Menu successfully rendered and displayed');
        
        // Setup event listeners after menu is rendered
        setTimeout(() => {
            this.setupAllEventListeners();
        }, 200);
    }

    // Setup all event listeners directly on buttons
    setupAllEventListeners() {
        console.log('Setting up all event listeners...');
        
        // Quantity increase buttons
        document.addEventListener('click', (e) => {
            if (e.target.matches('.increase-btn, .quantity-btn[data-action="increase"]') || 
                e.target.closest('.increase-btn, .quantity-btn[data-action="increase"]')) {
                e.preventDefault();
                console.log('Increase button clicked');
                const btn = e.target.closest('.increase-btn, .quantity-btn[data-action="increase"]');
                const input = btn.parentElement.querySelector('.quantity-input');
                if (input) this.increaseQuantity(input);
            }
        });

        // Quantity decrease buttons  
        document.addEventListener('click', (e) => {
            if (e.target.matches('.decrease-btn, .quantity-btn[data-action="decrease"]') || 
                e.target.closest('.decrease-btn, .quantity-btn[data-action="decrease"]')) {
                e.preventDefault();
                console.log('Decrease button clicked');
                const btn = e.target.closest('.decrease-btn, .quantity-btn[data-action="decrease"]');
                const input = btn.parentElement.querySelector('.quantity-input');
                if (input) this.decreaseQuantity(input);
            }
        });

        // Add to cart buttons - use separate handler for better reliability
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Add to cart button clicked directly');
                
                if (!btn.disabled) {
                    const menuItem = btn.closest('.menu-item');
                    if (menuItem) {
                        const itemId = menuItem.getAttribute('data-item-id');
                        console.log('Adding item to cart:', itemId);
                        this.addToCart(itemId, btn);
                    } else {
                        console.error('Menu item not found for button');
                    }
                } else {
                    console.log('Button is disabled');
                }
            });
        });

        // Also keep the delegation as backup
        document.addEventListener('click', (e) => {
            if (e.target.matches('.add-to-cart-btn') || e.target.closest('.add-to-cart-btn')) {
                e.preventDefault();
                console.log('Add to cart button clicked via delegation');
                const btn = e.target.closest('.add-to-cart-btn');
                if (!btn.disabled) {
                    const menuItem = btn.closest('.menu-item');
                    if (menuItem) {
                        const itemId = menuItem.getAttribute('data-item-id');
                        console.log('Adding item via delegation:', itemId);
                        this.addToCart(itemId, btn);
                    }
                }
            }
        });

        // Checkout button
        document.addEventListener('click', (e) => {
            if (e.target.matches('#checkout-btn') || e.target.closest('#checkout-btn')) {
                e.preventDefault();
                console.log('Checkout button clicked');
                this.checkout();
            }
        });

        // Place order button
        document.addEventListener('click', (e) => {
            if (e.target.matches('#place-order-btn') || e.target.closest('#place-order-btn')) {
                e.preventDefault();
                console.log('Place order button clicked');
                this.placeOrder();
            }
        });

        // Send to WhatsApp button
        document.addEventListener('click', (e) => {
            if (e.target.matches('#send-to-whatsapp-btn') || e.target.closest('#send-to-whatsapp-btn')) {
                e.preventDefault();
                console.log('Send to WhatsApp button clicked');
                this.sendToWhatsApp();
            }
        });

        console.log('All event listeners setup complete');
    }

    // Create category element
    createCategoryElement(category) {
        console.log('Creating category element for:', category.name);
        
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'menu-category mb-4';

        const headerHtml = `
            <div class="category-header">
                <h4 class="mb-0">
                    <i class="fas fa-utensils me-2"></i>${category.name}
                </h4>
            </div>
        `;

        const itemsHtml = category.items.map(item => {
            console.log('Creating item element for:', item.name);
            return this.createItemElement(item);
        }).join('');

        categoryDiv.innerHTML = headerHtml + `<div class="menu-item-card">${itemsHtml}</div>`;

        console.log('Category element created for:', category.name);
        return categoryDiv;
    }

    // Create menu item element
    createItemElement(item) {
        const unavailableClass = !item.available ? 'item-unavailable' : '';
        const buttonText = item.available ? 'Add to Cart' : 'Unavailable';
        const buttonClass = item.available ? 'add-to-cart-btn' : 'add-to-cart-btn';

        return `
            <div class="menu-item ${unavailableClass}" data-item-id="${item.id}">
                <div class="row align-items-center">
                    <div class="col-md-3">
                        <div class="food-image-container">
                            <img src="${item.image}" alt="${item.name}" class="food-image img-fluid">
                        </div>
                    </div>
                    <div class="col-md-6">
                        <h6 class="item-name">${item.name}</h6>
                        <p class="item-description">${item.description}</p>
                        <div class="item-price">₹${item.price.toFixed(2)}</div>
                    </div>
                    <div class="col-md-3">
                        <div class="item-controls">
                            <div class="quantity-controls mb-2">
                                <button type="button" class="quantity-btn decrease-btn" data-action="decrease">
                                    <i class="fas fa-minus"></i>
                                </button>
                                <input type="number" class="quantity-input" value="0" min="0" max="10" step="1" readonly>
                                <button type="button" class="quantity-btn increase-btn" data-action="increase">
                                    <i class="fas fa-plus"></i>
                                </button>
                            </div>
                            <button class="${buttonClass} w-100" ${!item.available ? 'disabled' : ''}>
                                <i class="fas fa-shopping-cart me-1"></i>${buttonText}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Add item to cart
    addToCart(itemId, buttonElement) {
        console.log('=== ADD TO CART CALLED ===');
        console.log('Item ID:', itemId);
        console.log('Button element:', buttonElement);
        console.log('Menu loaded:', !!this.menu);
        
        if (!this.menu || !this.menu.categories) {
            console.error('Menu not loaded or invalid');
            this.showAlert('Menu not loaded. Please refresh the page.', 'error');
            return;
        }

        // Find the item in menu
        let menuItem = null;
        for (const category of this.menu.categories) {
            menuItem = category.items.find(item => item.id === itemId);
            if (menuItem) {
                console.log('Found menu item:', menuItem.name);
                break;
            }
        }

        if (!menuItem) {
            console.error('Menu item not found for ID:', itemId);
            this.showAlert('Item not found', 'error');
            return;
        }

        if (!menuItem.available) {
            console.log('Item not available:', menuItem.name);
            this.showAlert('Item is not available', 'warning');
            return;
        }

        // Get quantity from input
        const itemElement = buttonElement.closest('.menu-item');
        const quantityInput = itemElement ? itemElement.querySelector('.quantity-input') : null;
        const quantity = quantityInput ? parseInt(quantityInput.value) || 0 : 0;
        
        // Don't add to cart if quantity is 0
        if (quantity === 0) {
            this.showAlert('Please select quantity first', 'warning');
            return;
        }

        console.log('Adding quantity:', quantity, 'of', menuItem.name);

        // Check if item already in cart
        const existingCartItem = this.cart.find(cartItem => cartItem.id === itemId);

        if (existingCartItem) {
            existingCartItem.quantity += quantity;
            console.log('Updated existing cart item. New quantity:', existingCartItem.quantity);
        } else {
            const cartItem = {
                id: menuItem.id,
                name: menuItem.name,
                price: menuItem.price,
                quantity: quantity
            };
            this.cart.push(cartItem);
            console.log('Added new cart item:', cartItem);
        }

        this.updateCart();
        this.showAlert(`${menuItem.name} added to cart!`, 'success');

        // Add visual feedback to button
        if (buttonElement) {
            const originalContent = buttonElement.innerHTML;
            buttonElement.innerHTML = '<i class="fas fa-check me-1"></i>Added!';
            buttonElement.classList.add('btn-success');
            buttonElement.classList.remove('add-to-cart-btn');
            
            // Reset button after 2 seconds
            setTimeout(() => {
                buttonElement.innerHTML = originalContent;
                buttonElement.classList.remove('btn-success');
                buttonElement.classList.add('add-to-cart-btn');
            }, 2000);

            // Reset quantity to 0
            if (quantityInput) {
                quantityInput.value = 0;
            }
        }

        console.log('Current cart:', this.cart);
        console.log('=== ADD TO CART COMPLETED ===');
    }

    // Remove item from cart
    removeFromCart(itemId) {
        this.cart = this.cart.filter(item => item.id !== itemId);
        this.updateCart();
        this.showAlert('Item removed from cart', 'success');
    }

    // Update cart display
    updateCart() {
        const cartItemsContainer = document.getElementById('cart-items');
        const cartCountElement = document.getElementById('cart-count');
        const cartTotalElement = document.getElementById('cart-total');
        const totalAmountElement = document.getElementById('total-amount');
        const checkoutBtn = document.getElementById('checkout-btn');

        if (!cartItemsContainer) return;

        // Update cart count - show total quantity, not just number of items
        if (cartCountElement) {
            const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCountElement.textContent = totalItems;
            
            // Add visual feedback when cart updates
            cartCountElement.classList.add('updated');
            setTimeout(() => cartCountElement.classList.remove('updated'), 500);
            
            // Hide badge if cart is empty
            if (totalItems === 0) {
                cartCountElement.style.display = 'none';
            } else {
                cartCountElement.style.display = 'inline';
            }
        }

        if (this.cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="text-muted text-center py-3">Your cart is empty</p>';
            if (cartTotalElement) cartTotalElement.style.display = 'none';
            if (checkoutBtn) checkoutBtn.disabled = true;
            return;
        }

        // Calculate total
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        // Render cart items
        cartItemsContainer.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-details">
                    ₹${item.price.toFixed(2)} × ${item.quantity} = ₹${(item.price * item.quantity).toFixed(2)}
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="RestaurantApp.instance.updateItemQuantity('${item.id}', -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="mx-2">${item.quantity}</span>
                        <button class="quantity-btn" onclick="RestaurantApp.instance.updateItemQuantity('${item.id}', 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <button class="remove-item-btn" onclick="RestaurantApp.instance.removeFromCart('${item.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');

        // Show total
        if (cartTotalElement) {
            cartTotalElement.style.display = 'block';
        }
        if (totalAmountElement) {
            totalAmountElement.textContent = total.toFixed(2);
        }

        // Enable checkout
        if (checkoutBtn) {
            checkoutBtn.disabled = false;
        }
    }

    // Update item quantity in cart
    updateItemQuantity(itemId, change) {
        const cartItem = this.cart.find(item => item.id === itemId);
        if (cartItem) {
            cartItem.quantity += change;
            if (cartItem.quantity <= 0) {
                this.removeFromCart(itemId);
            } else {
                this.updateCart();
            }
        }
    }

    // Proceed to checkout
    checkout() {
        if (this.cart.length === 0) {
            this.showAlert('Your cart is empty', 'warning');
            return;
        }

        // Update checkout summary
        const checkoutSummary = document.getElementById('checkout-summary');
        const checkoutTotal = document.getElementById('checkout-total');

        if (checkoutSummary) {
            const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            checkoutSummary.innerHTML = this.cart.map(item => `
                <div class="d-flex justify-content-between mb-2">
                    <span>${item.name} × ${item.quantity}</span>
                    <span>₹${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `).join('');

            if (checkoutTotal) {
                checkoutTotal.textContent = total.toFixed(2);
            }
        }

        // Show checkout modal
        const checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
        checkoutModal.show();
    }

    // Place order
    async placeOrder() {
        const customerName = document.getElementById('customer-name').value.trim();
        const customerPhone = document.getElementById('customer-phone').value.trim();
        const tableNumber = document.getElementById('table-number').value.trim();

        if (!customerName || !customerPhone || !tableNumber) {
            this.showAlert('Please fill in all required fields including table number', 'danger');
            return;
        }

        if (this.cart.length === 0) {
            this.showAlert('Your cart is empty', 'warning');
            return;
        }

        try {
            const orderData = {
                customer_name: customerName,
                customer_phone: customerPhone,
                table_number: tableNumber,
                items: this.cart.map(item => ({
                    id: item.id,
                    quantity: item.quantity
                }))
            };

            const response = await fetch('/order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(orderData)
            });

            const data = await response.json();

            if (data.success) {
                this.currentOrder = data.order;
                
                // Clear cart
                this.cart = [];
                this.updateCart();

                // Hide checkout modal
                const checkoutModal = bootstrap.Modal.getInstance(document.getElementById('checkoutModal'));
                checkoutModal.hide();

                // Show success modal
                document.getElementById('order-id').textContent = data.order.id;
                const successModal = new bootstrap.Modal(document.getElementById('successModal'));
                successModal.show();

                // Clear form
                document.getElementById('checkout-form').reset();

                this.showAlert('Order placed successfully!', 'success');
            } else {
                this.showAlert('Failed to place order: ' + data.error, 'danger');
                if (data.details) {
                    console.error('Order validation errors:', data.details);
                }
            }
        } catch (error) {
            console.error('Error placing order:', error);
            this.showAlert('Network error placing order. Please try again.', 'danger');
        }
    }

    // Increase quantity
    increaseQuantity(quantityInput) {
        const currentValue = parseInt(quantityInput.value) || 0;
        const maxValue = parseInt(quantityInput.max) || 10;
        
        if (currentValue < maxValue) {
            quantityInput.value = currentValue + 1;
            console.log('Quantity increased to', quantityInput.value);
            // Add visual feedback
            quantityInput.style.transform = 'scale(1.1)';
            setTimeout(() => quantityInput.style.transform = '', 150);
        }
    }

    // Decrease quantity
    decreaseQuantity(quantityInput) {
        const currentValue = parseInt(quantityInput.value) || 0;
        const minValue = parseInt(quantityInput.min) || 0;
        
        if (currentValue > minValue) {
            quantityInput.value = currentValue - 1;
            console.log('Quantity decreased to', quantityInput.value);
            // Add visual feedback
            quantityInput.style.transform = 'scale(1.1)';
            setTimeout(() => quantityInput.style.transform = '', 150);
        }
    }



    // Send order to WhatsApp
    async sendToWhatsApp() {
        if (!this.currentOrder) {
            this.showAlert('No order to send to restaurant', 'warning');
            return;
        }

        try {
            const response = await fetch('/send_to_whatsapp', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    order_id: this.currentOrder.id
                })
            });

            const data = await response.json();

            if (data.success) {
                this.showAlert('Order sent to restaurant via WhatsApp successfully!', 'success');
                
                // Update button state
                const sendToWhatsAppBtn = document.getElementById('send-to-whatsapp-btn');
                if (sendToWhatsAppBtn) {
                    sendToWhatsAppBtn.innerHTML = '<i class="fas fa-check me-2"></i>Sent to Restaurant';
                    sendToWhatsAppBtn.disabled = true;
                    sendToWhatsAppBtn.classList.remove('btn-primary');
                    sendToWhatsAppBtn.classList.add('btn-success');
                }
            } else {
                this.showAlert('Failed to send to restaurant: ' + data.error, 'danger');
            }
        } catch (error) {
            console.error('Error sending to WhatsApp:', error);
            this.showAlert('Network error sending to restaurant. Please try again.', 'danger');
        }
    }

    // Show loading spinner
    showLoading(show) {
        const loadingSpinner = document.getElementById('loading-spinner');
        const menuContainer = document.getElementById('menu-categories');
        
        if (loadingSpinner) {
            loadingSpinner.style.display = show ? 'block' : 'none';
        }
        if (menuContainer) {
            menuContainer.style.display = show ? 'none' : 'block';
        }
    }

    // Show alert message
    showAlert(message, type = 'info') {
        const alertContainer = document.getElementById('alert-container');
        if (!alertContainer) return;

        const alertId = 'alert-' + Date.now();
        const alertHtml = `
            <div id="${alertId}" class="alert alert-${type} alert-custom alert-dismissible fade show slide-up" role="alert">
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;

        alertContainer.insertAdjacentHTML('beforeend', alertHtml);

        // Auto dismiss after 5 seconds
        setTimeout(() => {
            const alertElement = document.getElementById(alertId);
            if (alertElement) {
                const bsAlert = new bootstrap.Alert(alertElement);
                bsAlert.close();
            }
        }, 5000);
    }
}

// Create global instance
RestaurantApp.instance = new RestaurantApp();

// Export for use in HTML
window.RestaurantApp = RestaurantApp;

// Utility function for scrolling to cart
function scrollToCart() {
    const cartSection = document.getElementById('cart') || document.querySelector('.cart-sidebar');
    if (cartSection) {
        cartSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}
