// مكان عرض المنتجات
const container = document.getElementById("productsContainer");

// مربع البحث
const searchInput = document.getElementById("searchInput");

// مصفوفة لتخزين المنتجات
let allProducts = [];

// جلب المنتجات من API
fetch("https://dummyjson.com/products/category/beauty")
  .then(response => response.json())
  .then(data => {
    allProducts = data.products;
    displayProducts(allProducts);
  })
  .catch(error => {
    console.error("حدث خطأ:", error);
  });

// عرض المنتجات
function displayProducts(products) {

  container.innerHTML = "";

  products.forEach(product => {

    container.innerHTML += `
      <div class="product-card">

        <img src="${product.thumbnail}" alt="${product.title}">

        <div class="product-info">

          <h3>${product.title}</h3>

          <p>⭐ ${product.rating}</p>

          <div class="price">$${product.price}</div>

          <div class="buttons">
            <button class="cart-btn" onclick="addToCart(${product.id})">
    🛒 السلة
</button>
            <button class="fav-btn" onclick="addToFavorites(${product.id})">
    ❤️
</button>
          </div>

        </div>

      </div>
    `;

  });

}

// البحث
searchInput.addEventListener("input", function () {

  const value = searchInput.value.toLowerCase();

  const filteredProducts = allProducts.filter(product =>
    product.title.toLowerCase().includes(value)
  );

  displayProducts(filteredProducts);

});
function addToCart(id) {

    const product = allProducts.find(item => item.id === id);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("✅ تمت إضافة المنتج إلى السلة");

}

