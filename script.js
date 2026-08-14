// Select Elements
const addCartButtons = document.querySelectorAll(".add-cart");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const total = document.getElementById("total");
const search = document.getElementById("search");
const productCards = document.querySelectorAll(".product-card");

let cart = [];

// Load cart from Local Storage
window.onload = function () {
    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
};

// Add Product to Cart
addCartButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        const product = productCards[index];

        const name = product.querySelector("h3").innerText;

        const price = Number(
            product.querySelector("p").innerText.replace("₹", "").replace(",", "")
        );

        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                name,
                price,
                quantity: 1
            });
        }

        saveCart();
        updateCart();

        alert(name + " added to cart!");
    });

});

// Update Cart
function updateCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

        cartCount.innerText = "0";
        total.innerText = "0";
        return;
    }

    let grandTotal = 0;
    let totalItems = 0;

    cart.forEach((item, index) => {

        grandTotal += item.price * item.quantity;
        totalItems += item.quantity;

        const div = document.createElement("div");

        div.style.display = "flex";
        div.style.justifyContent = "space-between";
        div.style.alignItems = "center";
        div.style.marginBottom = "15px";

        div.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>

            <div>
                <button onclick="decreaseQty(${index})">-</button>

                <button onclick="increaseQty(${index})">+</button>

                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;

        cartItems.appendChild(div);

    });

    cartCount.innerText = totalItems;
    total.innerText = grandTotal.toLocaleString();

}

// Increase Quantity
function increaseQty(index) {

    cart[index].quantity++;

    saveCart();
    updateCart();

}

// Decrease Quantity
function decreaseQty(index) {

    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }

    saveCart();
    updateCart();

}

// Remove Item
function removeItem(index) {

    cart.splice(index, 1);

    saveCart();
    updateCart();

}

// Save to Local Storage
function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

}

// Search Products
search.addEventListener("keyup", function () {

    const value = search.value.toLowerCase();

    productCards.forEach(card => {

        const name = card.querySelector("h3").innerText.toLowerCase();

        if (name.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});