// --- DATA SOURCE (Simulating a Database) ---
const products = [
    {
        id: 1,
        name: "iPhone 13 Pro",
        price: 999,
        category: "Phones",
image: "https://placehold.co/600x400?text=iPhone+13"    },
    {
        id: 2,
        name: "Samsung Galaxy S22",
        price: 849,
        category: "Phones",
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "MacBook Air M2",
        price: 1199,
        category: "Laptops",
        image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Sony WH-1000XM4",
        price: 348,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

// --- HOME PAGE LOGIC ---
const productList = document.getElementById('productList');
const cartCount = document.getElementById('cart-count');

if (productList) {
    // Dynamically Render Products
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="card-body">
                <h3>${product.name}</h3>
                <p>$${product.price}</p>
                <button onclick="viewProduct(${product.id})">View Details</button>
            </div>
        `;
        productList.appendChild(card);
    });
    
    updateCartCount();
}

// --- PRODUCT PAGE LOGIC ---
function viewProduct(id) {
    // Find product in our data array
    const product = products.find(p => p.id === id);
    if(product) {
        localStorage.setItem("currentProduct", JSON.stringify(product));
        window.location.href = "product.html";
    }
}

if (document.getElementById("productName")) {
    const product = JSON.parse(localStorage.getItem("currentProduct"));
    if(product) {
        document.getElementById("productName").innerText = product.name;
        document.getElementById("productPrice").innerText = "$" + product.price;
        document.getElementById("productCategory").innerText = product.category;
        document.getElementById("productImg").src = product.image;
    }
}

// --- CART LOGIC ---
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function addToCart() {
    const product = JSON.parse(localStorage.getItem("currentProduct"));
    let cart = getCart();
    
    // Check if item already exists
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    
    // Modern Notification
    const btn = document.querySelector('.btn-primary');
    const originalText = btn.innerText;
    btn.innerText = "Added! ✅";
    btn.style.background = "#10b981"; // Green
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = ""; // Reset
    }, 2000);
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countElement = document.getElementById('cart-count');
    if(countElement) countElement.innerText = count;
}

// --- CART PAGE RENDER ---
if (document.getElementById("cartItems")) {
    let cart = getCart();
    let container = document.getElementById("cartItems");
    let subtotal = 0;

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cart.forEach((item, index) => {
            subtotal += item.price * item.quantity;
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div>
                    <strong>${item.name}</strong><br>
                    <small>$${item.price} x ${item.quantity}</small>
                </div>
                <div>
                    <strong>$${item.price * item.quantity}</strong>
                    <button onclick="removeItem(${index})" style="background:none; border:none; color:red; cursor:pointer; margin-left:10px;">✕</button>
                </div>
            `;
            container.appendChild(div);
        });
    }

    // Calculations
    const tax = subtotal * 0.05;
    const total = subtotal + tax;

    document.getElementById("subtotal").innerText = "$" + subtotal.toFixed(2);
    document.getElementById("tax").innerText = "$" + tax.toFixed(2);
    document.getElementById("total").innerText = "$" + total.toFixed(2);
}

function removeItem(index) {
    let cart = getCart();
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload(); // Refresh to update UI
}