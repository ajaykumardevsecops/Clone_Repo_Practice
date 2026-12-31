
const games = [
  // NEED FOR SPEED
  {id:1,name:"Need for Speed (2015)",cat:"Need for Speed",price:699,app:1262540},
  {id:2,name:"Need for Speed Payback",cat:"Need for Speed",price:899,app:1237970},
  {id:3,name:"Need for Speed Heat",cat:"Need for Speed",price:1199,app:1222680},
  {id:4,name:"Need for Speed Unbound",cat:"Need for Speed",price:2499,app:1846380},
  {id:5,name:"Need for Speed Rivals",cat:"Need for Speed",price:599,app:1262600},
  {id:6,name:"NFS Hot Pursuit Remastered",cat:"Need for Speed",price:999,app:1328660},
  {id:7,name:"NFS Most Wanted (2012)",cat:"Need for Speed",price:799,app:1262560},
  {id:8,name:"NFS Undercover",cat:"Need for Speed",price:499,app:null},
  {id:9,name:"NFS Carbon",cat:"Need for Speed",price:499,app:null},
  {id:10,name:"NFS ProStreet",cat:"Need for Speed",price:499,app:null},

  // GOD OF WAR
  {id:11,name:"God of War (2005)",cat:"God of War",price:499,app:null},
  {id:12,name:"God of War II",cat:"God of War",price:599,app:null},
  {id:13,name:"God of War III Remastered",cat:"God of War",price:999,app:null},
  {id:14,name:"God of War (2018)",cat:"God of War",price:1499,app:1593500},
  {id:15,name:"God of War Ragnarök",cat:"God of War",price:2999,app:2322010},
  {id:16,name:"God of War: Ascension",cat:"God of War",price:799,app:null},

  // GRAND THEFT AUTO
  {id:17,name:"Grand Theft Auto III",cat:"GTA",price:399,app:12100},
  {id:18,name:"GTA Vice City",cat:"GTA",price:399,app:12110},
  {id:19,name:"GTA San Andreas",cat:"GTA",price:499,app:12120},
  {id:20,name:"GTA IV: Complete Edition",cat:"GTA",price:999,app:12210},
  {id:21,name:"GTA V Enhanced",cat:"GTA",price:1499,app:271590},
  {id:22,name:"GTA: The Trilogy Definitive Edition",cat:"GTA",price:1799,app:null},

  // RED DEAD REDEMPTION
  {id:23,name:"Red Dead Redemption",cat:"Red Dead",price:2499,app:2668510},
  {id:24,name:"Red Dead Redemption 2",cat:"Red Dead",price:1999,app:1174180},
  {id:25,name:"Red Dead Redemption 2 Ultimate Edition",cat:"Red Dead",price:2999,app:1174180},

  // SPIDER-MAN
  {id:26,name:"Marvel's Spider-Man Remastered",cat:"Spider-Man",price:2999,app:1817070},
  {id:27,name:"Spider-Man: Miles Morales",cat:"Spider-Man",price:1999,app:1817190},
  {id:28,name:"Spider-Man 2",cat:"Spider-Man",price:3999,app:null},
  {id:29,name:"The Amazing Spider-Man",cat:"Spider-Man",price:999,app:null},

  // CYBERPUNK
  {id:30,name:"Cyberpunk 2077",cat:"Cyberpunk",price:2499,app:1091500},
  {id:31,name:"Cyberpunk 2077 Ultimate Edition",cat:"Cyberpunk",price:3499,app:1091500},

  // CALL OF DUTY
  {id:32,name:"Call of Duty (2003)",cat:"Call of Duty",price:399,app:null},
  {id:33,name:"Call of Duty 2",cat:"Call of Duty",price:499,app:2630},
  {id:34,name:"Call of Duty 4: Modern Warfare",cat:"Call of Duty",price:699,app:7940},
  {id:35,name:"World at War",cat:"Call of Duty",price:699,app:10090},
  {id:36,name:"Modern Warfare 2 (2009)",cat:"Call of Duty",price:799,app:10180},
  {id:37,name:"Black Ops",cat:"Call of Duty",price:899,app:42700},
  {id:38,name:"Modern Warfare 3 (2011)",cat:"Call of Duty",price:799,app:42680},
  {id:39,name:"Black Ops II",cat:"Call of Duty",price:999,app:202990},
  {id:40,name:"Ghosts",cat:"Call of Duty",price:899,app:209160},
  {id:41,name:"Advanced Warfare",cat:"Call of Duty",price:999,app:209650},
  {id:42,name:"Black Ops III",cat:"Call of Duty",price:1499,app:311210},
  {id:43,name:"Infinite Warfare",cat:"Call of Duty",price:1199,app:292730},
  {id:44,name:"Modern Warfare Remastered",cat:"Call of Duty",price:999,app:393100},
  {id:45,name:"WWII",cat:"Call of Duty",price:1499,app:476600},
  {id:46,name:"Black Ops 4",cat:"Call of Duty",price:1499,app:null},
  {id:47,name:"Modern Warfare (2019)",cat:"Call of Duty",price:1999,app:10180},
  {id:48,name:"Black Ops Cold War",cat:"Call of Duty",price:1999,app:1985810},
  {id:49,name:"Vanguard",cat:"Call of Duty",price:1999,app:1985820},
  {id:50,name:"Modern Warfare II (2022)",cat:"Call of Duty",price:2499,app:1962663},
  {id:51,name:"Modern Warfare III (2023)",cat:"Call of Duty",price:2999,app:2519060},
  {id:52,name:"Black Ops 6",cat:"Call of Duty",price:3499,app:1938090},
  {id:53,name:"Black Ops 7",cat:"Call of Duty",price:3999,app:1938090},
  {id:54,name:"Call of Duty: Warzone",cat:"Call of Duty",price:0,app:1962663},
  {id:55,name:"Black Ops 4: Battle Edition",cat:"Call of Duty",price:999,app:null},
  {id:56,name:"Call of Duty: Finest Hour",cat:"Call of Duty",price:599,app:null},
  {id:57,name:"Call of Duty 3",cat:"Call of Duty",price:599,app:null},
  {id:58,name:"Call of Duty: Black Ops 7 Vault Edition",cat:"Call of Duty",price:5999,app:1938090},
  {id:59,name:"Call of Duty: Modern Warfare II Vault Edition",cat:"Call of Duty",price:3999,app:1962663},
  {id:60,name:"Call of Duty: Modern Warfare III Vault Edition",cat:"Call of Duty",price:4499,app:2519060}
];

let cart = JSON.parse(localStorage.getItem("gamevault-cart") || "[]");

const categories = [
  "All",
  "Need for Speed",
  "God of War",
  "GTA",
  "Red Dead",
  "Spider-Man",
  "Cyberpunk",
  "Call of Duty"
];

let selectedCategory = "All";

const grid = document.getElementById("game-grid");
const searchInput = document.getElementById("search");
const filterInput = document.getElementById("filter");
const sortInput = document.getElementById("sort");

function formatPrice(price) {
  return price === 0
    ? "FREE"
    : "₹" + price.toLocaleString("en-IN");
}

function renderCategories() {
  const container = document.getElementById("category-list");

  container.innerHTML = categories.map(category => `
    <button class="category-chip ${selectedCategory === category ? "active" : ""}"
      onclick="selectCategory('${category}')">
      ${category === "All" ? "🎮 All Games" : category}
    </button>
  `).join("");
}

function selectCategory(category) {
  selectedCategory = category;
  filterInput.value = category;
  renderCategories();
  renderGames();
  document.getElementById("games").scrollIntoView();
}

function renderGames() {
  const search = searchInput.value.toLowerCase().trim();
  const category = filterInput.value;

  let filtered = games.filter(game => {
    const matchesName = game.name.toLowerCase().includes(search);
    const matchesCategory =
      category === "All" || game.cat === category;

    return matchesName && matchesCategory;
  });

  const sort = sortInput.value;

  if (sort === "low") filtered.sort((a,b) => a.price-b.price);
  if (sort === "high") filtered.sort((a,b) => b.price-a.price);
  if (sort === "az") filtered.sort((a,b) => a.name.localeCompare(b.name));

  document.getElementById("results").textContent =
    `Showing ${filtered.length} of ${games.length} games`;

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="empty">No games found. Try another search.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(game => `
    <article class="game-card">
      <div class="game-image">
        ${game.app ? `
          <img
            src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${game.app}/header.jpg"
            alt="${game.name}"
            loading="lazy"
            onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">
        ` : ""}
        <div class="game-placeholder" style="${game.app ? "display:none" : ""}">
          ${game.name}
        </div>
      </div>

      <div class="game-info">
        <span class="game-category">${game.cat}</span>
        <h3>${game.name}</h3>
        <div class="game-price">${formatPrice(game.price)}</div>
        <button class="add-button" onclick="addToCart(${game.id})">
          ${game.price === 0 ? "ADD FREE GAME" : "ADD TO CART +"}
        </button>
      </div>
    </article>
  `).join("");
}

function saveCart() {
  localStorage.setItem("gamevault-cart", JSON.stringify(cart));
  updateCart();
}

function addToCart(id) {
  const game = games.find(g => g.id === id);

  if (cart.some(item => item.id === id)) {
    alert("This game is already in your cart!");
    return;
  }

  cart.push({id: game.id});
  saveCart();

  document.getElementById("cart-panel").classList.add("open");
  document.getElementById("overlay").classList.add("show");
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

function updateCart() {
  const container = document.getElementById("cart-items");

  const items = cart.map(item =>
    games.find(game => game.id === item.id)
  ).filter(Boolean);

  document.getElementById("cart-count").textContent = items.length;

  if (items.length === 0) {
    container.innerHTML = `<p class="empty">Your cart is empty. Start exploring!</p>`;
  } else {
    container.innerHTML = items.map(game => `
      <div class="cart-item">
        <div>
          <h4>${game.name}</h4>
          <p>${formatPrice(game.price)}</p>
        </div>
        <button class="remove-button"
          onclick="removeFromCart(${game.id})">
          Remove ✕
        </button>
      </div>
    `).join("");
  }

  const total = items.reduce((sum, game) => sum + game.price, 0);

  document.getElementById("cart-total").textContent =
    formatPrice(total);
}

function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("open");
  document.getElementById("overlay").classList.toggle("show");
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert(
    "Welcome to GAMEVAULT!\n\n" +
    "This is a demonstration checkout.\n" +
    "No payment has been collected.\n\n" +
    "Connect a secure payment gateway and authorized game inventory before accepting real orders."
  );
}

searchInput.addEventListener("input", renderGames);

filterInput.addEventListener("change", () => {
  selectedCategory = filterInput.value;
  renderCategories();
  renderGames();
});

sortInput.addEventListener("change", renderGames);

renderCategories();
renderGames();
updateCart();
