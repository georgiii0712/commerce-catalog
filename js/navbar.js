function updateCartCount() {

    const cart =
        JSON.parse(localStorage.getItem("cart"))
        || [];

    const cartLink =
        document.getElementById("cart-link");

    if (cartLink) {

        cartLink.textContent =
            `Cart (${cart.length})`;
    }
}

updateCartCount();