const productArea = document.getElementById("productArea");
const loadingText = document.getElementById("loadingText");
const errorText = document.getElementById("errorText");
const searchBox = document.getElementById("searchBox");
const itemCount = document.getElementById("itemCount");
const priceTotal = document.getElementById("priceTotal");
const cartItems = document.getElementById("cartItems");
let productsData = [];
let cartData = [];

fetch("https://fakestoreapi.com/products")
    .then((response) => {
        return response.json();
    })
    .then((products) => {
        loadingText.style.display = "none";
        productsData = products;
        showAllProducts(productsData);
    })
    .catch((error) => {
        loadingText.style.display = "none";
        errorText.style.display = "block";
        console.log(error);
    });
function showAllProducts(productList) {
    productArea.innerHTML = "";
    for (let i = 0; i < productList.length; i++) {
        let product = productList[i];
        let box = document.createElement("div");
        box.className = "product-card";
        box.innerHTML = `
            <img src="${product.image}">
            <h3>${product.title.slice(0, 20)}</h3>
            <p>${product.description.slice(0, 50)}...</p>
            <div class="rating">
                Rating : ${product.rating.rate}
            </div>
            <div class="price">
                $${product.price}
            </div>
            <button onclick="addItem(${product.id})">
                Add To Cart
            </button>
        `;
        productArea.appendChild(box);
    }
}
searchBox.addEventListener("keyup", function () {
    let value = searchBox.value.toLowerCase();
    let searchedProducts = productsData.filter((item) => {
        return item.title
            .toLowerCase()
            .includes(value);
    });
    showAllProducts(searchedProducts);
});
const categoryButtons = document.querySelectorAll(".categoryBtn");
categoryButtons.forEach((button) => {
    button.addEventListener("click", function () {
        let selectedCategory = button.dataset.category;
        if (selectedCategory === "all") {
            showAllProducts(productsData);
        }
        else {
            let categoryItems = productsData.filter((item) => {
                return item.category === selectedCategory;
            });
            showAllProducts(categoryItems);
        }
    });
});
function addItem(id) {
    let selectedItem = productsData.find((product) => {
        return product.id === id;
    });
    cartData.push(selectedItem);
    updateCart();
}
function removeItem(index) {
    cartData.splice(index, 1);
    updateCart();
}
function updateCart() {
    itemCount.innerText = cartData.length;
    let finalPrice = 0;
    for (let i = 0; i < cartData.length; i++) {
        finalPrice = finalPrice + cartData[i].price;
    }
    priceTotal.innerText = finalPrice.toFixed(2);
    if (cartData.length === 0) {
        cartItems.innerHTML = `
            <p>Your cart is empty</p>
        `;
        return;
    }
    cartItems.innerHTML = "";
    for (let i = 0; i < cartData.length; i++) {
        let cartBox = document.createElement("div");
        cartBox.className = "single-cart-item";
        cartBox.innerHTML = `
            <p>
                ${cartData[i].title.slice(0, 20)}
                - $${cartData[i].price}
            </p>
            <button onclick="removeItem(${i})">
                Remove
            </button>
        `;
        cartItems.appendChild(cartBox);
    }
}