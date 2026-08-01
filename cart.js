const cartContainer = document.getElementById("cartContainer");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

displayCart();

function displayCart() {

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<h2>🛒 السلة فارغة</h2>";
        return;
    }

    let total = 0;

    cart.forEach((product, index) => {

        total += product.price;

        cartContainer.innerHTML += `
            <div class="product-card">

                <img src="${product.thumbnail}" alt="${product.title}">

                <div class="product-info">

                    <h3>${product.title}</h3>

                    <p>⭐ ${product.rating}</p>

                    <div class="price">$${product.price}</div>

                    <button class="cart-btn" onclick="removeItem(${index})">
                        🗑️ حذف
                    </button>

                </div>

            </div>
        `;
    });

    cartContainer.innerHTML += `
        <h2 style="margin-top:30px;">
            💰 الإجمالي: $${total}
        </h2>
    `;
}

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}