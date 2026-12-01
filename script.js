// Product Data
const products = [
    {
        id: 1,
        name: "Elegant Pink Dress",
        category: "Dresses",
        price: 4500,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"
    },
    {
        id: 2,
        name: "Classic Summer Dress",
        category: "Dresses",
        price: 3800,
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600"
    },
    {
        id: 3,
        name: "Casual Denim Outfit",
        category: "Western Wear",
        price: 5200,
        image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600"
    },
    {
        id: 4,
        name: "Trendy Fashion Look",
        category: "Western Wear",
        price: 6000,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
    },
    {
        id: 5,
        name: "Stylish Handbag",
        category: "Accessories",
        price: 2800,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    },
    {
        id: 6,
        name: "Fashion Sunglasses",
        category: "Accessories",
        price: 1500,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },
    {
        id: 7,
        name: "Beautiful Party Dress",
        category: "Dresses",
        price: 7500,
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600"
    },
    {
        id: 8,
        name: "Modern Casual Wear",
        category: "Western Wear",
        price: 4200,
        image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=600"
    }
];

// Website State
let cart = [];
let wishlist = [];
let selectedCategory = "All";
let selectedProductId = null;

// HTML Elements
const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const overlay = document.getElementById("overlay");
const searchInput = document.getElementById("searchInput");
const toast = document.getElementById("toast");

// Format prices
function formatPrice(price) {
    return "Rs. " + price.toLocaleString("en-PK");
}

// Display Products
function displayProducts() {
    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product => {
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = "";

    document.getElementById("noProducts").hidden =
        filteredProducts.length !== 0;

    filteredProducts.forEach(product => {
        const isLiked = wishlist.includes(product.id);

        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}"
                     onerror="this.src='https://placehold.co/600x700?text=Style+Corner'">

                <button class="wishlist-button ${isLiked ? "liked" : ""}"
                    data-action="wishlist" data-id="${product.id}"
                    aria-label="Add to wishlist">
                    ${isLiked ? "♥" : "♡"}
                </button>
            </div>

            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-category">${product.category}</p>
                <p class="product-price">${formatPrice(product.price)}</p>

                <div class="product-buttons">
                    <button class="add-btn" data-action="add"
                        data-id="${product.id}">Add to Cart</button>

                    <button class="details-btn" data-action="details"
                        data-id="${product.id}">Details</button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);
    });
}

// Category Filters
document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");
        selectedCategory = button.dataset.category;
        displayProducts();
    });
});

// Category Cards
document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;

        document.querySelectorAll(".filter").forEach(item => {
            item.classList.toggle(
                "active",
                item.dataset.category === selectedCategory
            );
        });

        displayProducts();
        document.getElementById("shop").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Search Products
searchInput.addEventListener("input", displayProducts);

// Product Actions
productGrid.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "add") {
        addToCart(id);
    }

    if (action === "wishlist") {
        toggleWishlist(id);
    }

    if (action === "details") {
        showProductDetails(id);
    }
});

// Add to Cart
function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showToast(product.name + " added to cart!");
}

// Update Cart
function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your shopping cart is empty.</p>";
    }

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        row.innerHTML = `
            <img src="${item.image}" alt="${item.name}"
                 onerror="this.src='https://placehold.co/100x120?text=Product'">

            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${formatPrice(item.price)}</p>

                <div class="quantity-controls">
                    <button data-cart-action="decrease"
                        data-id="${item.id}">-</button>

                    <span>${item.quantity}</span>

                    <button data-cart-action="increase"
                        data-id="${item.id}">+</button>
                </div>
            </div>

            <button class="remove-item" data-cart-action="remove"
                data-id="${item.id}">Remove</button>
        `;

        cartItems.appendChild(row);
    });

    cartCount.textContent = count;
    cartTotal.textContent = formatPrice(total);
}

// Cart Quantity and Remove Actions
cartItems.addEventListener("click", event => {
    const button = event.target.closest("button[data-cart-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.cartAction;
    const item = cart.find(product => product.id === id);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== id);
        }
    }

    if (action === "remove") {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
});

// Wishlist
function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        showToast("Removed from wishlist");
    } else {
        wishlist.push(id);
        showToast("Added to wishlist!");
    }

    displayProducts();
}

// Open Cart
function openCart() {
    cartDrawer.classList.add("open");
    overlay.classList.add("show");
}

function closeCart() {
    cartDrawer.classList.remove("open");
    overlay.classList.remove("show");
}

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// Product Details
function showProductDetails(id) {
    const product = products.find(item => item.id === id);

    selectedProductId = id;

    document.getElementById("modalImage").src = product.image;
    document.getElementById("modalName").textContent = product.name;
    document.getElementById("modalPrice").textContent =
        formatPrice(product.price);
    document.getElementById("modalCategory").textContent =
        "Category: " + product.category;

    document.getElementById("productModal").classList.add("show");
}

function closeProductModal() {
    document.getElementById("productModal").classList.remove("show");
}

document.getElementById("closeModal").addEventListener(
    "click", closeProductModal
);

document.getElementById("modalAddButton").addEventListener("click", () => {
    if (selectedProductId !== null) {
        addToCart(selectedProductId);
        closeProductModal();
    }
});

// Demo Checkout
document.getElementById("checkoutButton").addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
    }

    const confirmed = confirm(
        "This is a demo checkout. No real payment will be taken. Continue?"
    );

    if (confirmed) {
        cart = [];
        updateCart();
        closeCart();
        showToast("Demo order completed successfully!");
    }
});

// Toast Notification
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// Mobile Navigation
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// Initial Website Display
displayProducts();
updateCart();