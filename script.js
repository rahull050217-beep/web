// ---- Product data: edit this list to change your shop ----
const products = [
  { id: 1, name: "Money Plant", emoji: "🪴", price: 249, category: "Indoor",    note: "Grows in water or soil" },
  { id: 2, name: "Snake Plant", emoji: "🌿", price: 399, category: "Indoor",    note: "Needs little light" },
  { id: 3, name: "Aloe Vera",   emoji: "🌵", price: 199, category: "Succulent", note: "Soothing gel inside" },
  { id: 4, name: "Jade Plant",  emoji: "🍀", price: 329, category: "Succulent", note: "Water once a week" },
  { id: 5, name: "Hibiscus",    emoji: "🌺", price: 449, category: "Flowering", note: "Needs full sun" },
  { id: 6, name: "Jasmine",     emoji: "🌼", price: 379, category: "Flowering", note: "Sweet evening scent" },
  { id: 7, name: "Peace Lily",  emoji: "🌷", price: 499, category: "Flowering", note: "Cleans indoor air" },
  { id: 8, name: "Cactus Trio", emoji: "🌵", price: 299, category: "Succulent", note: "Three small pots" }
];

let cart = {}; // { productId: quantity }
const $ = id => document.getElementById(id);
const money = n => "₹" + n.toLocaleString("en-IN");

// ---- Product list ----
function renderProducts() {
  const q = $("search").value.trim().toLowerCase();
  const cat = $("category").value;
  const sort = $("sort").value;

  let list = products.filter(p =>
    (cat === "all" || p.category === cat) && p.name.toLowerCase().includes(q));
  if (sort === "low")  list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);

  $("products").innerHTML = list.map(p => `
    <article class="card">
      <div class="art" aria-hidden="true">${p.emoji}</div>
      <div class="info">
        <h3>${p.name}</h3>
        <small>${p.category} · ${p.note}</small>
        <div class="row">
          <span class="price">${money(p.price)}</span>
          <button class="add" data-id="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`).join("");
  $("none").hidden = list.length > 0;
}

// ---- Cart ----
function renderCart() {
  const ids = Object.keys(cart);
  let total = 0, count = 0;
  $("items").innerHTML = ids.length ? ids.map(id => {
    const p = products.find(x => x.id == id);
    const q = cart[id];
    total += p.price * q; count += q;
    return `
      <div class="item">
        <strong>${p.emoji} ${p.name}</strong>
        <span>${money(p.price * q)}</span>
        <div class="qty">
          <button data-act="dec" data-id="${id}" aria-label="Decrease quantity">−</button>
          <span>${q}</span>
          <button data-act="inc" data-id="${id}" aria-label="Increase quantity">+</button>
        </div>
        <button class="remove" data-act="rm" data-id="${id}">Remove</button>
      </div>`;
  }).join("") : "<p>Your cart is empty. Add a plant to get started.</p>";
  $("total").textContent = money(total);
  $("count").textContent = count;
}

function toast(msg) {
  const t = $("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 1800);
}

function toggleCart(open) {
  $("drawer").classList.toggle("open", open);
  $("overlay").classList.toggle("open", open);
}

// ---- Events ----
$("products").addEventListener("click", e => {
  const btn = e.target.closest(".add");
  if (!btn) return;
  const id = btn.dataset.id;
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
  toast("Added to cart");
});

$("items").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const id = b.dataset.id;
  if (b.dataset.act === "inc") cart[id]++;
  if (b.dataset.act === "dec" && --cart[id] <= 0) delete cart[id];
  if (b.dataset.act === "rm") delete cart[id];
  renderCart();
});

$("checkout").addEventListener("click", () => {
  if (!Object.keys(cart).length) return toast("Your cart is empty");
  cart = {}; renderCart(); toggleCart(false);
  toast("Order placed. Thank you!");
});

$("cartBtn").onclick = () => toggleCart(true);
$("closeBtn").onclick = $("overlay").onclick = () => toggleCart(false);
["search", "category", "sort"].forEach(id => $(id).addEventListener("input", renderProducts));

renderProducts();
renderCart();