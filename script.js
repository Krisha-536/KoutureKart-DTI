let products = [
  {
    name: "Sweet Heart Necline top",
    image: "sweetheartnecklinetop.jpg",
    prices: { amazon: 499, flipkart: 475, myntra: 510 },
    link: "details.html"
  },
  {
    name: "Chickankaru Kurti",
    image: "kurti.jpg",
    prices: { amazon: 650, flipkart: 620, myntra: 630 },
    link: "#"
  },
  {
    name: "Asymmetrical Top",
    image: "assymmetricaltop.jpg",
    prices: { amazon: 799, flipkart: 750, myntra: 770 },
    link: "#"
  },
  {
    name: "Off-Shoulder Top",
    image: "offshouldertop.webp",
    prices: { amazon: 450, flipkart: 430, myntra: 460 },
    link: "#"
  },
  {
    name: "Peplum Top",
    image: "peplum.avif",
    prices: { amazon: 520, flipkart: 490, myntra: 510 },
    link: "#"
  },
  {
    name: "Wrap Top",
    image: "wrap.jpg",
    prices: { amazon: 550, flipkart: 530, myntra: 560 },
    link: "#"
  },
  {
    name: "Ruffled Blouse",
    image: "linenruffletop.webp",
    prices: { amazon: 750, flipkart: 710, myntra: 740 },
    link: "#"
  },
  {
    name: "Tube Top",
    image: "tubetop.jpg",
    prices: { amazon: 670, flipkart: 650, myntra: 690 },
    link: "#"
  },
  {
    name: "Bell Sleeve Top",
    image: "bellsleeve.jpg",
    prices: { amazon: 800, flipkart: 770, myntra: 790 },
    link: "#"
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  const cartCount = document.getElementById("cartCount");
  cartCount.textContent = cart.length;
}

function renderProducts(productList) {
  const productContainer = document.getElementById("productContainer");
  productContainer.innerHTML = "";

  if (productList.length === 0) {
    productContainer.innerHTML = `<div class="text-center text-muted w-100 mt-4">No products found.</div>`;
    return;
  }

  productList.forEach((product, index) => {
    const productCard = `
      <div class="col-md-6 col-lg-4 mb-4">
        <div class="card h-100">
          <img src="${product.image}" class="card-img-top" alt="${product.name}">
          <div class="card-body">
            <h5 class="card-title">${product.name}</h5>
            <p>Amazon: ₹${product.prices.amazon}</p>
            <p>Flipkart: ₹${product.prices.flipkart}</p>
            <p>Myntra: ₹${product.prices.myntra}</p>
            <a href="${product.link}" class="btn btn-info w-100 mt-2">View Details</a>
            <button class="btn btn-primary w-100 mt-2" onclick="addToCart(${index})">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
    productContainer.innerHTML += productCard;
  });
}

function addToCart(index) {
  const product = products[index];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

document.addEventListener("DOMContentLoaded", function () {
  renderProducts(products);
  updateCartCount();

 
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", function () {
      sidebar.classList.toggle("open");
    });
  }

 
  const searchBox = document.getElementById("searchBox");
  if (searchBox) {
    searchBox.addEventListener("input", () => {
      const query = searchBox.value.toLowerCase();
      const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query)
      );
      renderProducts(filtered);
    });
  }
});
