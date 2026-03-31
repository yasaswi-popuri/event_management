// Check if user is logged in
if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = 'index.html';
}

const userName = localStorage.getItem('userName') || 'Guest';
document.getElementById('userGreeting').textContent = `Welcome, ${userName}!`;

let guestCount = 50;
let selectedItems = [];

// Food menu data
const foodMenu = {
    indianVeg: [
        { id: 'paneer-tikka', name: 'Paneer Tikka', price: 250, icon: '🧀' },
        { id: 'dal-makhani', name: 'Dal Makhani', price: 180, icon: '🍲' },
        { id: 'veg-biryani', name: 'Veg Biryani', price: 220, icon: '🍚' },
        { id: 'palak-paneer', name: 'Palak Paneer', price: 200, icon: '🥬' },
        { id: 'aloo-gobi', name: 'Aloo Gobi', price: 150, icon: '🥔' },
        { id: 'chole-bhature', name: 'Chole Bhature', price: 160, icon: '🫓' }
    ],
    indianNonVeg: [
        { id: 'butter-chicken', name: 'Butter Chicken', price: 320, icon: '🍗' },
        { id: 'chicken-biryani', name: 'Chicken Biryani', price: 280, icon: '🍚' },
        { id: 'mutton-rogan-josh', name: 'Mutton Rogan Josh', price: 380, icon: '🍖' },
        { id: 'fish-curry', name: 'Fish Curry', price: 350, icon: '🐟' },
        { id: 'tandoori-chicken', name: 'Tandoori Chicken', price: 300, icon: '🍗' },
        { id: 'prawn-masala', name: 'Prawn Masala', price: 400, icon: '🦐' }
    ],
    indianSweets: [
        { id: 'gulab-jamun', name: 'Gulab Jamun', price: 100, icon: '🍡' },
        { id: 'rasgulla', name: 'Rasgulla', price: 90, icon: '⚪' },
        { id: 'jalebi', name: 'Jalebi', price: 80, icon: '🧡' },
        { id: 'barfi', name: 'Barfi', price: 120, icon: '🟨' },
        { id: 'kheer', name: 'Kheer', price: 110, icon: '🥛' },
        { id: 'ladoo', name: 'Ladoo', price: 95, icon: '🟡' }
    ],
    italian: [
        { id: 'margherita-pizza', name: 'Margherita Pizza', price: 350, icon: '🍕' },
        { id: 'pasta-alfredo', name: 'Pasta Alfredo', price: 280, icon: '🍝' },
        { id: 'lasagna', name: 'Lasagna', price: 320, icon: '🥘' },
        { id: 'risotto', name: 'Risotto', price: 300, icon: '🍚' },
        { id: 'bruschetta', name: 'Bruschetta', price: 200, icon: '🥖' },
        { id: 'tiramisu', name: 'Tiramisu', price: 250, icon: '🍰' }
    ],
    chineseVeg: [
        { id: 'veg-manchurian', name: 'Veg Manchurian', price: 180, icon: '🥟' },
        { id: 'veg-fried-rice', name: 'Veg Fried Rice', price: 160, icon: '🍚' },
        { id: 'spring-rolls', name: 'Spring Rolls', price: 150, icon: '🥢' },
        { id: 'hakka-noodles', name: 'Hakka Noodles', price: 170, icon: '🍜' },
        { id: 'veg-momos', name: 'Veg Momos', price: 140, icon: '🥟' }
    ],
    chineseNonVeg: [
        { id: 'chicken-manchurian', name: 'Chicken Manchurian', price: 250, icon: '🍗' },
        { id: 'chicken-fried-rice', name: 'Chicken Fried Rice', price: 220, icon: '🍚' },
        { id: 'chilli-chicken', name: 'Chilli Chicken', price: 240, icon: '🌶️' },
        { id: 'chicken-momos', name: 'Chicken Momos', price: 200, icon: '🥟' },
        { id: 'prawns-szechuan', name: 'Prawns Szechuan', price: 320, icon: '🦐' }
    ],
    continental: [
        { id: 'grilled-chicken', name: 'Grilled Chicken', price: 350, icon: '🍗' },
        { id: 'fish-fillet', name: 'Fish Fillet', price: 380, icon: '🐟' },
        { id: 'beef-steak', name: 'Beef Steak', price: 450, icon: '🥩' },
        { id: 'caesar-salad', name: 'Caesar Salad', price: 200, icon: '🥗' },
        { id: 'french-fries', name: 'French Fries', price: 120, icon: '🍟' },
        { id: 'garlic-bread', name: 'Garlic Bread', price: 150, icon: '🥖' }
    ],
    desserts: [
        { id: 'chocolate-cake', name: 'Chocolate Cake', price: 180, icon: '🍰' },
        { id: 'ice-cream', name: 'Ice Cream', price: 100, icon: '🍨' },
        { id: 'brownie', name: 'Brownie', price: 120, icon: '🍫' },
        { id: 'cheesecake', name: 'Cheesecake', price: 200, icon: '🍰' },
        { id: 'fruit-salad', name: 'Fruit Salad', price: 150, icon: '🍓' },
        { id: 'milkshake', name: 'Milkshake', price: 130, icon: '🥤' }
    ]
};

// Load food items
function loadFoodItems() {
    // Indian Veg
    document.getElementById('indianVeg').innerHTML = foodMenu.indianVeg.map(item => createFoodCard(item)).join('');
    
    // Indian Non-Veg
    document.getElementById('indianNonVeg').innerHTML = foodMenu.indianNonVeg.map(item => createFoodCard(item)).join('');
    
    // Indian Sweets
    document.getElementById('indianSweets').innerHTML = foodMenu.indianSweets.map(item => createFoodCard(item)).join('');
    
    // Italian
    document.getElementById('italianFood').innerHTML = foodMenu.italian.map(item => createFoodCard(item)).join('');
    
    // Chinese Veg
    document.getElementById('chineseVeg').innerHTML = foodMenu.chineseVeg.map(item => createFoodCard(item)).join('');
    
    // Chinese Non-Veg
    document.getElementById('chineseNonVeg').innerHTML = foodMenu.chineseNonVeg.map(item => createFoodCard(item)).join('');
    
    // Continental
    document.getElementById('continentalFood').innerHTML = foodMenu.continental.map(item => createFoodCard(item)).join('');
    
    // Desserts
    document.getElementById('dessertsFood').innerHTML = foodMenu.desserts.map(item => createFoodCard(item)).join('');
}

function createFoodCard(item) {
    const isSelected = selectedItems.some(i => i.id === item.id);
    return `
        <div class="food-card ${isSelected ? 'selected' : ''}" id="food-${item.id}">
            <div class="food-icon">${item.icon}</div>
            <h4>${item.name}</h4>
            <div class="food-price">₹${item.price} <span>per person</span></div>
            <div class="food-total">Total: ₹${(item.price * guestCount).toLocaleString()}</div>
            <button class="btn-card ${isSelected ? 'btn-remove' : ''}" onclick="toggleFoodItem('${item.id}', '${item.name}', ${item.price})">
                ${isSelected ? '<i class="fas fa-check"></i> Selected' : '<i class="fas fa-plus"></i> Add'}
            </button>
        </div>
    `;
}

function showCuisine(cuisine) {
    // Hide all cuisine contents
    document.querySelectorAll('.cuisine-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected cuisine
    document.getElementById(cuisine).classList.add('active');
    
    // Add active class to clicked tab
    event.target.closest('.tab-btn').classList.add('active');
}

function updateGuestCount() {
    const input = document.getElementById('guestCount');
    guestCount = parseInt(input.value) || 50;
    
    if (guestCount < 1) {
        guestCount = 1;
        input.value = 1;
    }
    
    // Reload food items with updated prices
    loadFoodItems();
    
    // Show notification
    showNotification('Guest count updated!');
}

function toggleFoodItem(id, name, price) {
    const index = selectedItems.findIndex(item => item.id === id);
    
    if (index > -1) {
        // Remove item
        selectedItems.splice(index, 1);
    } else {
        // Add item
        selectedItems.push({ id, name, price });
    }
    
    // Update UI
    loadFoodItems();
    updateCartBadge();
    
    // Save to localStorage
    const cart = JSON.parse(localStorage.getItem('eventCart')) || {};
    cart.catering = {
        items: selectedItems,
        guestCount: guestCount
    };
    localStorage.setItem('eventCart', JSON.stringify(cart));
}

function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('eventCart')) || {};
    let itemCount = 0;
    if (cart.theme) itemCount++;
    if (cart.catering && cart.catering.items) itemCount += cart.catering.items.length;
    document.getElementById('cartBadge').textContent = itemCount;
}

function proceedToCart() {
    if (selectedItems.length === 0) {
        alert('Please select at least one food item!');
        return;
    }
    
    window.location.href = 'cart.html';
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('eventCart');
    window.location.href = 'index.html';
}

// Load existing selections
const cart = JSON.parse(localStorage.getItem('eventCart')) || {};
if (cart.catering) {
    selectedItems = cart.catering.items || [];
    guestCount = cart.catering.guestCount || 50;
    document.getElementById('guestCount').value = guestCount;
}

// Initialize
loadFoodItems();
updateCartBadge();
