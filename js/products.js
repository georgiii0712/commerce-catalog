let allProducts = [];

// Load Products
async function loadProducts() {
    try {
        const response = await fetch("data/products.json");

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        allProducts = await response.json();

        displayProducts(allProducts);

    } catch (error) {
        console.error("Error loading products:", error);

        const container = document.getElementById("products");

        if (container) {
            container.innerHTML =
                "<p>Unable to load products.</p>";
        }
    }
}

// Display Products
function displayProducts(productsList) {

    const container = document.getElementById("products");

    if (!container) return;

    let html = "";

    productsList.forEach(product => {

        html += `
            <div class="card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    width="300"
                    height="200"
                    loading="lazy"
                    decoding="async"
                >

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <button onclick="viewProduct(${product.id})">
                    View Details
                </button>

            </div>
        `;
    });

    container.innerHTML = html;
}

// Product Details
function viewProduct(id) {
    window.location.href = `product.html?id=${id}`;
}

// Search Products
function searchProducts() {

    const searchInput = document.getElementById("search");

    if (!searchInput) return;

    const query = searchInput.value.trim().toLowerCase();

    if (query === "") {
        displayProducts(allProducts);
        return;
    }

    const filteredProducts = allProducts.filter(product =>
        product.name.toLowerCase().includes(query)
    );

    displayProducts(filteredProducts);
}

// Filter Category
function filterCategory(category) {

    if (category === "All") {
        displayProducts(allProducts);
        return;
    }

    const filteredProducts = allProducts.filter(product =>
        product.category === category
    );

    displayProducts(filteredProducts);
}

// Add To Cart
function addToCart(id) {

    const product = allProducts.find(item => item.id === id);

    if (!product) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(`${product.name} added to cart!`);
}

// Update Cart Count
function updateCartCount() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartLink = document.getElementById("cart-link");

    if (cartLink) {
        cartLink.textContent = `Cart (${cart.length})`;
    }
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    loadProducts();
    updateCartCount();
});