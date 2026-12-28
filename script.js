
const products = [
    {
        id: 1,
        name: "Headphones",
        price: 999,
        image: "https://placehold.co/300x200?text=Headphones"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1499,
        image: "https://placehold.co/300x200?text=Watch"
    },
    {
        id: 3,
        name: "Shoes",
        price: 1999,
        image: "https://placehold.co/300x200?text=Shoes"
    },
    {
        id: 4,
        name: "Backpack",
        price: 799,
        image: "https://placehold.co/300x200?text=Backpack"
    }
];

let cart = [];

function displayProducts(items = products) {
    const list = document.getElementById("productList");

    list.innerHTML = "";

    items.forEach(product => {
        list.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <p>
                ${item.name} - ₹${item.price}
                x ${item.quantity}
                <button onclick="removeItem(${item.id})">
                    Remove
                </button>
            </p>
        `;
    });

    document.getElementById("total").innerText = total;
    document.getElementById("cartCount").innerText = count;
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function showCart() {
    document.getElementById("cartSection")
        .scrollIntoView({behavior: "smooth"});
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Order placed successfully! (Demo)");
        cart = [];
        updateCart();
    }
}

document.getElementById("searchInput")
    .addEventListener("input", function() {
        const value = this.value.toLowerCase();

        const filtered = products.filter(product =>
            product.name.toLowerCase().includes(value)
        );

        displayProducts(filtered);
    });

displayProducts();
