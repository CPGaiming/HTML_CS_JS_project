let cart = JSON.parse(localStorage.getItem('cart')) || []; 


function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1; 
    } else {
        cart.push({ id, name, price, quantity: 1 }); 
    }

    localStorage.setItem('cart', JSON.stringify(cart)); 

    console.log(cart); 

    
    updateCartDisplay();
}


function updateCartDisplay() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartIcon = document.getElementById("cart-icon"); 
    if (cartIcon) {
        cartIcon.textContent = `Cart (${cartCount})`; 
    }
}


function renderCart() {
    const cartContainer = document.getElementById("cart-container");
    cartContainer.innerHTML = ""; 

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }


    cart.forEach(item => {
        const itemElement = document.createElement("div");
        itemElement.classList.add("cart-item");
        itemElement.innerHTML = `
            <p>${item.name} - ₾${item.price.toFixed(2)} x ${item.quantity}</p>
            <button onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartContainer.appendChild(itemElement);
    });


    const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const totalElement = document.createElement("p");
    totalElement.innerText = `Total: $${totalPrice.toFixed(2)}`;
    cartContainer.appendChild(totalElement);
}


function removeFromCart(id) {
    const itemIndex = cart.findIndex(item => item.id === id);
    if (itemIndex > -1) {
        if (cart[itemIndex].quantity > 1) {
            cart[itemIndex].quantity -= 1; 
        } else {
            cart.splice(itemIndex, 1); 
        }
    }

    localStorage.setItem('cart', JSON.stringify(cart)); 
    renderCart(); 
}


if (document.getElementById("cart-container")) {
    renderCart(); 
}
