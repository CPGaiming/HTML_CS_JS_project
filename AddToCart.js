let cart = JSON.parse(localStorage.getItem('cart')) || []; // Load cart from localStorage if available

// Function to add items to the cart
function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1; // Increase the quantity
    } else {
        cart.push({ id, name, price, quantity: 1 }); // Add new item
    }

    localStorage.setItem('cart', JSON.stringify(cart)); // Save updated cart to localStorage

    console.log(cart); // Log the cart contents for debugging

    // Optionally, update the cart display
    updateCartDisplay();
}

// Function to update the cart display (optional feature)
function updateCartDisplay() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartIcon = document.getElementById("cart-icon"); // Assuming you have a cart icon
    if (cartIcon) {
        cartIcon.textContent = `Cart (${cartCount})`; // Update the cart count
    }
}

// Function to render cart items on the cart page
function renderCart() {
    const cartContainer = document.getElementById("cart-container");
    cartContainer.innerHTML = ""; // Clear the current cart display

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    // Generate cart items
    cart.forEach(item => {
        const itemElement = document.createElement("div");
        itemElement.classList.add("cart-item");
        itemElement.innerHTML = `
            <p>${item.name} - $${item.price.toFixed(2)} x ${item.quantity}</p>
            <button onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartContainer.appendChild(itemElement);
    });

    // Display total price
    const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const totalElement = document.createElement("p");
    totalElement.innerText = `Total: $${totalPrice.toFixed(2)}`;
    cartContainer.appendChild(totalElement);
}

// Function to remove items from the cart
function removeFromCart(id) {
    const itemIndex = cart.findIndex(item => item.id === id);
    if (itemIndex > -1) {
        if (cart[itemIndex].quantity > 1) {
            cart[itemIndex].quantity -= 1; // Reduce quantity
        } else {
            cart.splice(itemIndex, 1); // Remove item completely
        }
    }

    localStorage.setItem('cart', JSON.stringify(cart)); // Save updated cart to localStorage
    renderCart(); // Re-render cart after removal
}

// Load cart on the cart page
if (document.getElementById("cart-container")) {
    renderCart(); // Only call renderCart if it's the cart page
}
