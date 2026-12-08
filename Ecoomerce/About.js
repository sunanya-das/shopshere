
const container = document.getElementById("container");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const categoryButtons = document.querySelectorAll(".category-btn");

let allProducts = [];
let selectedCategory = "all";

// Get Products from API
async function getapi() {
    try {
        const result = await fetch("https://dummyjson.com/products");
        const res = await result.json();

        console.log(res.products);

        allProducts = res.products;

        displayProducts(allProducts);

    } catch (error) {
        container.innerHTML = "<p>Products could not be loaded.</p>";
        console.log(error);
    }
}

// Display Products
function displayProducts(products) {

    container.innerHTML = "";

    if (products.length === 0) {
        container.innerHTML = `
            <h2 class="no-products">No products found!</h2>
        `;
        return;
    }

    products.map((items) => {

        container.innerHTML += `
            <div class="product-card">
                <img src="${items.thumbnail}" alt="${items.title}">

                <h2>${items.title}</h2>

                <p>${items.category}</p>

                <mark>$${items.price}</mark>
            </div>
        `;
    });
}

// Search Products
function searchProducts() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const searchTerm = searchValue === "makeup"
        ? "beauty"
        : searchValue;

    const filteredProducts = allProducts.filter((items) => {

        const matchesSearch =
            items.title.toLowerCase().includes(searchTerm) ||
            items.category.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            items.category.toLowerCase() === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

// Search Button Click
searchBtn.addEventListener("click", searchProducts);

// Search While Typing
searchInput.addEventListener("input", searchProducts);

// Category Buttons
categoryButtons.forEach((button) => {

    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;

        categoryButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        searchProducts();
    });
});

// Navbar Buttons
document.getElementById("cartBtn").addEventListener("click", () => {
    alert("Cart page will be connected here.");
});

// Load API
getapi();
const log=document.getElementById("Logout")
log.addEventListener("click",()=>{
    localStorage.clear("users")
})