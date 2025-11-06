// Product data
const products = [
  { id: 1, name: "Running Shoes", price: 2500, image: "images/shoes.jpg" },
  { id: 2, name: "Leather Jacket", price: 3500, image: "images/jacket.jpg" },
  { id: 3, name: "Smart Watch", price: 4500, image: "images/watch.jpg" },
  { id: 4, name: "Wireless Earbuds", price: 1500, image: "images/earbuds.jpg" },
  { id: 5, name: "Backpack", price: 1200, image: "images/bag.jpg" },
  { id: 6, name: "Sunglasses", price: 800, image: "images/glass.jpg" },
  { id: 7, name: "Cap", price: 400, image: "images/cap.jpg" },
  { id: 8, name: "Denim Jeans", price: 2000, image: "images/phant.jpg" }
];




let cart = [];

function displayProducts() {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";

  products.forEach(product => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("card");

    productDiv.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="product-img">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    productList.appendChild(productDiv);
  });
}


// Add to Cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveAndDisplay();
  showToast(`${product.name} added to cart ✅`);
}

// Change Quantity
function changeQty(id, change) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += change;
  if (item.qty <= 0) {
    removeFromCart(id);
  } else {
    saveAndDisplay();
  }
}

// Remove item
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveAndDisplay();
}

// Save and refresh
function saveAndDisplay() {
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Display Cart
function displayCart() {
  const cartDiv = document.getElementById("cart");
  cartDiv.innerHTML = "";

  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    cartDiv.innerHTML += `
      <div style="background:#fff1; padding:10px; border-radius:10px; width:250px;">
        <b>${item.name}</b> - ₹${item.price * item.qty}<br>
        Qty:
        <button onclick="changeQty(${item.id}, -1)">−</button>
        ${item.qty}
        <button onclick="changeQty(${item.id}, 1)">+</button>
        <button style="background:red;" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `;
  });

  document.getElementById("total").textContent = `Total: ₹${total}`;
}

// Toast Message
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => toast.classList.remove("show"), 2000);
}

// 🌙 Theme Toggle
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const dark = document.body.classList.contains("dark-mode");
  toggleBtn.textContent = dark ? "☀️ Light Mode" : "🌙 Dark Mode";
  localStorage.setItem("theme", dark ? "dark" : "light");
});

// Apply saved theme
window.onload = () => {
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    document.body.classList.add("dark-mode");
    toggleBtn.textContent = "☀️ Light Mode";
  }
  displayProducts();
  displayCart();
};
