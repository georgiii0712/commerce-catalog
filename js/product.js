const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));

async function loadProduct() {

    try {

        const response = await fetch("data/products.json");

        const products = await response.json();

        const product = products.find(
            item => Number(item.id) === id
        );

        const container =
            document.getElementById("product-details");

        if (!product) {

            container.innerHTML =
                "<h2>Product Not Found</h2>";

            return;
        }

        container.innerHTML = `
            <div class="product-container">

                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>

                <div class="product-info">

                    <h2>${product.name}</h2>

                    <h3>₹${product.price}</h3>

                    <p><strong>Category:</strong> ${product.category}</p>

                    <p>
                        This is a high quality product.
                        Perfect for daily use and best performance.
                    </p>

                    <button onclick="history.back()">
                        Go Back
                    </button>

                </div>

            </div>
        `;

    } catch (error) {

        console.error(error);

        document.getElementById("product-details").innerHTML =
            "<h2>Error loading product</h2>";
    }
}

loadProduct();