
let productNames = [
    "Laptop",
    "Mobile Phone",
    "Headphones",
    "Keyboard",
    "Mouse",
    "Monitor",
    "Smart Watch",
    "Speaker"
];

let productPrices = [
    150000,
    75000,
    5000,
    3500,
    1500,
    45000,
    12000,
    8000
];

let cart = [];

let productsDiv = document.getElementById("products");
let cartDiv = document.getElementById("cart");
let totalDiv = document.getElementById("total");

function displayProducts() {

    productsDiv.innerHTML = "";

    for (let i = 0; i < productNames.length; i++) {

        productsDiv.innerHTML += `
            <div>
                <h3>${productNames[i]}</h3>
                <p>Price: Rs. ${productPrices[i]}</p>

                <button onclick="addToCart(${i})">
                    Add to Cart
                </button>
            </div>
            <hr>
        `;

    }

}

// Add Product to Cart
function addToCart(index) {

    let product = {
        name: productNames[index],
        price: productPrices[index]
    };

    cart.push(product);

    displayCart();

}

// Display Cart
function displayCart() {

    cartDiv.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartDiv.innerHTML = "<p>Your cart is empty!</p>";

    }

    for (let i = 0; i < cart.length; i++) {

        cartDiv.innerHTML += `
            <div>
                <h3>${cart[i].name}</h3>
                <p>Price: Rs. ${cart[i].price}</p>

                <button onclick="removeFromCart(${i})">
                    Remove
                </button>
            </div>
            <hr>
        `;

        total = total + cart[i].price;

    }

    totalDiv.textContent = "Total: Rs. " + total;

}

// Remove Product from Cart
function removeFromCart(index) {

    cart.splice(index, 1);

    displayCart();

}

// Initial Display
displayProducts();
displayCart();
