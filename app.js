const BUSINESS = {
  name: "Noor Jewellery",
  email: "atyaquiz@gmail.com",
  whatsapp: "923045172547",
  currency: "PKR"
};

const catalog = [
  ["Aurora Crystal Hoops","Earrings",4850,"2% OFF","photo-1535632066927-ab7c9ab60908","Sculptural crystal hoops with a polished gold finish."],
  ["Pearl Tide Drops","Earrings",3900,"2% OFF","photo-1611652022419-a9419f74343d","Freshwater-inspired pearls and fine gold drops."],
  ["Celestia Pearl Studs","Earrings",3200,"2% OFF","photo-1617038220319-276d3cfab638","Classic pearl studs in a warm gold setting."],
  ["Golden Clover Studs","Earrings",2850,"2% OFF","photo-1631982647975-6e31a5bfcbf3","Petal-shaped studs for subtle everyday sparkle."],
  ["Selene Crescent Hoops","Earrings",5200,"2% OFF","photo-1596944924616-7b38e7cfac36","Modern crescent hoops with a smooth silhouette."],
  ["Amber Dew Drops","Earrings",4450,"2% OFF","photo-1573408301185-9519d489a9f2","Amber-inspired drops that catch the light."],
  ["Rosette Mini Studs","Earrings",2650,"2% OFF","photo-1599643478518-a784e5dc4c8f","Tiny floral studs with a polished finish."],
  ["Diamond Cut Hoops","Earrings",4650,"2% OFF","photo-1535632066927-ab7c9ab60908","Geometric hoops with a bright diamond-cut texture."],
  ["Luna Chandelier Earrings","Earrings",6250,"","photo-1596944924616-7b38e7cfac36","Intricate chandelier earrings for evening occasions."],
  ["Sahara Teardrop Earrings","Earrings",4900,"","photo-1611652022419-a9419f74343d","Statement teardrops inspired by desert sunsets."],
  ["Ameerah Crescent Necklace","Necklaces",6100,"","photo-1611591437281-460bfbe1220a","Delicate crescent pendant on an adjustable chain."],
  ["Zara Initial Pendant","Necklaces",5400,"","photo-1599643478518-a784e5dc4c8f","A refined initial pendant on a fine chain."],
  ["Lyra Fine Chain","Necklaces",4200,"","photo-1611652022419-a9419f74343d","A sleek everyday chain with a polished glow."],
  ["Nila Pearl Strand","Necklaces",7250,"","photo-1515562141207-7a88fb7ce338","A modern pearl strand with an elegant clasp."],
  ["Ameera Layered Necklace","Necklaces",6800,"","photo-1599643478518-a784e5dc4c8f","Two delicate layers designed to complement each other."],
  ["Starline Pendant","Necklaces",4950,"","photo-1602173574767-37ac01994b2a","A tiny star pendant on a fine chain."],
  ["Sana Heart Necklace","Necklaces",5300,"","photo-1599643478518-a784e5dc4c8f","A polished heart pendant with a romantic feel."],
  ["Meher Geometric Necklace","Necklaces",6450,"","photo-1611591437281-460bfbe1220a","A modern geometric pendant with subtle sparkle."],
  ["Rumi Beaded Necklace","Necklaces",4500,"","photo-1515562141207-7a88fb7ce338","Dainty beads arranged for effortless layering."],
  ["Golden Hour Chain","Necklaces",5900,"","photo-1611652022419-a9419f74343d","A warm gold chain with a satisfying weight."],
  ["Ayla Twist Cuff","Bracelets",4300,"","photo-1611591437281-460bfbe1220a","An open cuff with a graceful twisted profile."],
  ["Halo Chain Bracelet","Bracelets",3650,"","photo-1611652022419-a9419f74343d","A slender chain bracelet with a luminous accent."],
  ["Luxe Tennis Bracelet","Bracelets",9850,"","photo-1573408301185-9519d489a9f2","A brilliant crystal-accented bracelet for evenings."],
  ["Zara Charm Bracelet","Bracelets",4800,"","photo-1611652022419-a9419f74343d","A playful chain with petite charms."],
  ["Safa Link Bracelet","Bracelets",5100,"","photo-1611591437281-460bfbe1220a","Oversized links with a refined polished finish."],
  ["Meenakari Cuff","Bracelets",5900,"","photo-1573408301185-9519d489a9f2","A colourful enamel-inspired cuff."],
  ["Pearl Charm Bracelet","Bracelets",4500,"","photo-1515562141207-7a88fb7ce338","Faux pearls and gold details for easy stacking."],
  ["Mahi Clasp Bracelet","Bracelets",5200,"","photo-1611591437281-460bfbe1220a","A polished bracelet with a secure clasp."],
  ["Dune Stacking Ring","Rings",2750,"","photo-1605100804763-247f67b3557e","An organic hammered band for effortless stacking."],
  ["Noura Gold Band","Rings",3500,"","photo-1605100804763-247f67b3557e","A smooth polished band with a classic profile."],
  ["Sapphire Halo Ring","Rings",7950,"","photo-1605100804763-247f67b3557e","A deep blue centre stone framed by crystals."],
  ["Solitaire Aura Ring","Rings",9200,"","photo-1605100804763-247f67b3557e","A refined solitaire-inspired ring."],
  ["Etched Dome Ring","Rings",3950,"","photo-1605100804763-247f67b3557e","A sculpted dome ring with etched texture."],
  ["Rose Bloom Ring","Rings",4600,"","photo-1605100804763-247f67b3557e","A floral-inspired ring with softly curved petals."],
  ["Crystal Line Ring","Rings",4250,"","photo-1605100804763-247f67b3557e","A slim crystal line ring with subtle sparkle."],
  ["Twilight Signet","Rings",5650,"","photo-1605100804763-247f67b3557e","A modern signet ring with a warm gold finish."],
  ["Noor Pearl Ring","Rings",6200,"","photo-1605100804763-247f67b3557e","A luminous pearl set in an elegant gold frame."],
  ["Midnight Crystal Ring","Rings",7350,"","photo-1605100804763-247f67b3557e","A dark crystal ring framed with a polished band."],
  ["Noor Crystal Anklet","Anklets",3950,"","photo-1515562141207-7a88fb7ce338","A delicate crystal anklet with an adjustable chain."],
  ["Moonlight Anklet","Anklets",3650,"","photo-1617038220319-276d3cfab638","A fine chain anklet with petite moon charms."],
  ["Mira Pearl Anklet","Anklets",4200,"","photo-1611652022419-a9419f74343d","A dainty pearl anklet for a soft shimmer."],
  ["Golden Orbit Anklet","Anklets",4450,"","photo-1602173574767-37ac01994b2a","A polished orbit anklet with clean lines."],
  ["Starfall Anklet","Anklets",4750,"","photo-1599643478518-a784e5dc4c8f","Tiny star details on a gold-look chain."],
  ["Aylin Crystal Anklet","Anklets",5100,"","photo-1596944924616-7b38e7cfac36","Crystal accents arranged along a delicate chain."],
  ["Meher Gold Bangle","Bangles",8400,"","photo-1611591437281-460bfbe1220a","A polished gold-look bangle for celebrations."],
  ["Iris Slim Bangle","Bangles",3750,"","photo-1611652022419-a9419f74343d","A slim bangle with a clean contemporary curve."],
  ["Zoya Crystal Bangle","Bangles",6900,"","photo-1573408301185-9519d489a9f2","A sparkling crystal bangle with a secure clasp."],
  ["Sunehri Filigree Bangle","Bangles",7600,"","photo-1596944924616-7b38e7cfac36","A delicate filigree-style bangle."],
  ["Noor Mirror Bangle","Bangles",5800,"","photo-1515562141207-7a88fb7ce338","A finely textured bangle that reflects light."],
  ["Ziya Bridal Necklace Set","Jewellery Sets",14500,"","photo-1515562141207-7a88fb7ce338","A coordinated necklace and earring set."],
  ["Mahira Pearl Set","Jewellery Sets",11800,"","photo-1617038220319-276d3cfab638","Elegant pearl necklace and earrings for occasions."],
  ["Roshan Crystal Set","Jewellery Sets",13200,"","photo-1596944924616-7b38e7cfac36","A matched crystal set with a soft gold finish."],
  ["Layla Emerald Set","Jewellery Sets",15500,"","photo-1602173574767-37ac01994b2a","A green stone necklace and earring set."],
  ["Sunehri Crystal Tikka","Maang Tikkas",5750,"","photo-1596944924616-7b38e7cfac36","A fine maang tikka with crystal detailing."],
  ["Mahal Pearl Tikka","Maang Tikkas",6200,"","photo-1515562141207-7a88fb7ce338","A pearl-centred maang tikka for celebrations."],
  ["Noor Moon Tikka","Maang Tikkas",5450,"","photo-1617038220319-276d3cfab638","A crescent-inspired traditional headpiece."],
  ["Qamar Crystal Toe Ring","Toe Rings",1850,"","photo-1605100804763-247f67b3557e","A lightweight adjustable crystal toe ring."]
];

const imagePool = [
  "photo-1588444650700-fd887f15a9e7",
  "photo-1714733831162-0a6e849141be",
  "photo-1668718003259-650efe62fbca",
  "photo-1793024993302-b9adf8f1faab",
  "photo-1721808085017-38b92dd4f400",
  "photo-1693212793204-bcea856c75fe",
  "photo-1671642883395-0ab89c3ac890",
  "photo-1668619322685-e634175f8182",
  "photo-1680181724947-75f0956f1469",
  "photo-1740020265431-a3aca822d479",
  "photo-1708221270146-7aa63e1e126a",
  "photo-1650785468226-e415afc2bd9e",
  "photo-1681276169450-4504a2442173",
  "photo-1664178266066-e37e0d25e6a1",
  "photo-1656428361267-b309fd9b20f5",
  "photo-1678730056371-eff9c5356a48",
  "photo-1661645473770-90d750452fa0",
  "photo-1570055349452-29232699cc63",
  "photo-1678730056405-0cf5eaaad097",
  "photo-1602173574767-37ac01994b2a",
  "photo-1599643478518-a784e5dc4c8f",
  "photo-1611591437281-460bfbe1220a",
  "photo-1515562141207-7a88fb7ce338",
  "photo-1617038220319-276d3cfab638",
  "photo-1744472457504-f99a96ecbd3e",
  "photo-1770394644046-c875d8c42714",
  "photo-1709295208567-ce817387e977",
  "photo-1741071520895-47d81779c11e",
  "photo-1720189031165-b6f3cf3ff940",
  "photo-1679768606052-be0b8a88fef1",
  "photo-1716537817238-13298c24016f",
  "photo-1611652022419-a9419f74343d",
  "photo-1727784635912-6f6e95d2f66a",
  "photo-1589207212797-cfd546dea0fe",
  "photo-1674581921333-959b929a2e0a",
  "photo-1622398925373-3f91b1e275f5",
  "photo-1598560917807-1bae44bd2be8",
  "photo-1678554875441-b286d1b6174a",
  "photo-1708220041029-e2dbe9089eb4",
  "photo-1605100804763-247f67b3557e",
  "photo-1631982647975-6e31a5bfcbf3",
  "photo-1573408301185-9519d489a9f2",
  "photo-1596944924616-7b38e7cfac36",
  "photo-1535632066927-ab7c9ab60908",
  "photo-1627292972002-3a7cfbd6e8d1",
  "photo-1619119069152-a2b331eb392a",
  "photo-1599459183200-59c768ccf3c3",
  "photo-1586878341523-cb02f1e02d5e",
  "photo-1600721391689-2564bb4307a7",
  "photo-1598875367828-64a2a2f35ee1"
];

const products = catalog.map(([name, category, price, badge, image, description], index) => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  name,
  category,
  price,
  badge,
  image: imagePool[index] || image,
  description,
  material: category === "Rings" || category === "Toe Rings" ? "Gold-plated stainless steel" : category === "Necklaces" || category === "Maang Tikkas" || category === "Anklets" ? "Gold-plated brass" : "Gold-plated alloy",
  size: category === "Rings" || category === "Toe Rings" ? "1 inch / 2 inches / 2.5 inches" : "No size selection required",
  care: "Keep dry and store separately in a soft pouch."
}));

const money = amount => `Rs. ${Number(amount).toLocaleString("en-PK")}`;
const imageUrl = (image, width = 900) => `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=82`;
const fallbackImages = {
  Earrings: "photo-1535632066927-ab7c9ab60908",
  Necklaces: "photo-1599643478518-a784e5dc4c8f",
  Bracelets: "photo-1611591437281-460bfbe1220a",
  Rings: "photo-1605100804763-247f67b3557e",
  Anklets: "photo-1515562141207-7a88fb7ce338",
  Bangles: "photo-1611591437281-460bfbe1220a",
  "Jewellery Sets": "photo-1515562141207-7a88fb7ce338",
  "Maang Tikkas": "photo-1596944924616-7b38e7cfac36",
  "Toe Rings": "photo-1605100804763-247f67b3557e"
};
const page = document.body.dataset.page || "home";
const app = document.getElementById("app");

function header() {
  return `<div class="announcement"><div class="announcement-track"><span>2% discount on 8 selected jewellery pieces</span><span>Handpicked sparkle for every occasion</span><span>2% discount on 8 selected jewellery pieces</span></div></div>
    <header class="site-header"><div class="nav-wrap">
      <a class="brand" href="index.html" aria-label="${BUSINESS.name} home"><span class="brand-mark">N</span><span class="brand-name">${BUSINESS.name}</span></a>
      <button class="mobile-menu" type="button" aria-label="Toggle navigation" aria-expanded="false">☰</button>
      <nav class="nav-links" aria-label="Main navigation"><a href="shop.html">Shop all</a><a href="collections.html">Collections</a><a href="about.html">Our story</a><a href="delivery.html">Delivery</a><a href="orders.html">My orders</a><a href="contact.html">Contact</a></nav>
      <div class="nav-actions"><a class="account-link" href="contact.html">Need help?</a><a href="cart.html" aria-label="Shopping bag">Bag <span class="cart-count">0</span></a></div>
    </div></header>`;
}

function footer() {
  return `<footer class="footer"><div class="footer-inner">
    <div><a class="brand" href="index.html"><span class="brand-mark">N</span><span class="brand-name">${BUSINESS.name}</span></a><p class="footer-about">Jewellery for the everyday moments and all the ones worth celebrating. Thoughtfully chosen, made to be yours.</p></div>
    <div><h3>Explore</h3><div class="footer-links"><a href="shop.html">Shop all</a><a href="collections.html">Collections</a><a href="about.html">Our story</a><a href="faq.html">FAQs</a></div></div>
    <div><h3>Customer care</h3><div class="footer-links"><a href="delivery.html">Delivery information</a><a href="returns.html">Returns &amp; exchanges</a><a href="contact.html">Contact us</a><a href="privacy.html">Privacy</a></div></div>
    <div><h3>A note from us</h3><p class="newsletter-copy">Questions about an order? We are happy to help.</p><div class="footer-links"><a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a><a href="https://wa.me/${BUSINESS.whatsapp}" target="_blank" rel="noopener">WhatsApp customer care</a></div></div>
  </div><div class="footer-bottom">© ${new Date().getFullYear()} ${BUSINESS.name}. All rights reserved.</div></footer>`;
}

function productCard(product) {
  return `<article class="product-card"><a href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${product.name}">
    <div class="product-image-wrap"><img src="${imageUrl(product.image, 700)}" alt="${product.name}" data-category="${product.category}" loading="lazy">${product.badge ? `<span class="badge">${product.badge}</span>` : ""}</div>
    <div class="product-info"><h3>${product.name}</h3><p>${product.category}</p><p class="price">${money(product.price)}</p></div>
  </a></article>`;
}

function productGrid(list) {
  return list.map(productCard).join("");
}

function pageHero(eyebrow, title, copy) {
  return `<section class="page-hero"><p class="eyebrow">${eyebrow}</p><h1 class="page-title">${title}</h1>${copy ? `<p>${copy}</p>` : ""}</section>`;
}

function readCart() {
  try {
    const data = JSON.parse(localStorage.getItem("noor-jewellery-cart") || "[]");
    return Array.isArray(data) ? data.filter(row => products.some(item => item.id === row.id) && Number.isInteger(row.quantity) && row.quantity > 0) : [];
  } catch (error) {
    console.error("Could not read the shopping bag.", error);
    return [];
  }
}

function writeCart(cart) {
  localStorage.setItem("noor-jewellery-cart", JSON.stringify(cart));
  updateCartCount();
}

function readOrders() {
  try {
    const data = JSON.parse(localStorage.getItem("noor-jewellery-orders") || "[]");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Could not read in-app orders.", error);
    return [];
  }
}

function saveOrder(order) {
  const orders = readOrders();
  orders.unshift(order);
  localStorage.setItem("noor-jewellery-orders", JSON.stringify(orders));
}

function makeOrderId() {
  const stamp = Date.now().toString(36).toUpperCase();
  const suffix = Math.floor(Math.random() * 1000).toString().padStart(3, "0");
  return `NJ-${stamp}-${suffix}`;
}

function updateCartCount() {
  const count = readCart().reduce((sum, row) => sum + row.quantity, 0);
  document.querySelectorAll(".cart-count").forEach(element => element.textContent = String(count));
}

function cartRows() {
  return readCart().map(row => {
    const product = products.find(item => item.id === row.id);
    return { ...product, quantity: row.quantity, selectedSize: row.size || "Standard" };
  });
}

function cartSubtotal() {
  return cartRows().reduce((sum, product) => sum + product.price * product.quantity, 0);
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.textContent = message;
  document.body.append(toast);
  window.setTimeout(() => toast.remove(), 3000);
}

function addToCart(id, quantity = 1, size = "Standard") {
  const cart = readCart();
  const existing = cart.find(row => row.id === id && (row.size || "Standard") === size);
  if (existing) existing.quantity += quantity;
  else cart.push({ id, quantity, size });
  writeCart(cart);
  showToast("Added to your bag.");
}

function sizeOptions(product) {
  if (product.category === "Rings" || product.category === "Toe Rings") {
    return ["1 inch", "2 inches", "2.5 inches"];
  }
  return [];
}

function homePage() {
  const featured = products[0];
  return `<main>
    <section class="hero" style="background-image:url('${imageUrl(featured.image, 2000)}');background-size:cover;background-position:center 48%"><div class="hero-inner"><div class="hero-copy-block"><p class="eyebrow">Featured jewellery</p><h1>${featured.name}</h1><p class="hero-copy">${featured.description} <strong>${money(featured.price)}</strong></p><a class="button button-light" href="product.html?id=${encodeURIComponent(featured.id)}">View this piece</a></div><article class="hero-feature"><a href="product.html?id=${encodeURIComponent(featured.id)}"><img src="${imageUrl(featured.image, 800)}" alt="${featured.name}" data-category="${featured.category}"><div class="hero-feature-info"><p class="eyebrow">Article details</p><h2>${featured.name}</h2><p>${featured.description}</p><div><strong>${money(featured.price)}</strong><span>${featured.category} · Gold-tone finish</span></div></div></a></article></div></section>
    <section class="section"><div class="section-heading"><div><p class="eyebrow">Chosen with care</p><h2>Featured jewellery</h2><p>Discover ${products.length} distinctive pieces, each with its own finish and story.</p></div><a class="text-link" href="shop.html">VIEW ALL ${products.length} PIECES</a></div><div class="product-grid">${productGrid(products.slice(0, 8))}</div></section>
    <section class="section" style="padding-top:0"><div class="section-heading"><div><p class="eyebrow">Explore by collection</p><h2>Find your favourite style</h2></div></div><div class="collections"><a class="collection-card" style="background-image:url('${imageUrl("photo-1617038220319-276d3cfab638", 1000)}')" href="shop.html?category=Earrings"><div><p class="eyebrow" style="color:#f2d9b6">A little glow</p><h3>Earrings</h3><span class="text-link">EXPLORE THE EDIT</span></div></a><a class="collection-card" style="background-image:url('${imageUrl("photo-1599643478518-a784e5dc4c8f", 1000)}')" href="shop.html?category=Necklaces"><div><p class="eyebrow" style="color:#f2d9b6">Made to layer</p><h3>Necklaces</h3><span class="text-link">FIND YOUR LAYER</span></div></a></div></section>
    <section class="section" style="padding-top:0"><div class="promise-strip"><div class="promise"><strong>Thoughtful details</strong><span>Pieces picked to be worn and loved</span></div><div class="promise"><strong>Carefully packed</strong><span>A little joy at your doorstep</span></div><div class="promise"><strong>Here to help</strong><span>Friendly support on WhatsApp</span></div></div></section>
  </main>`;
}

function shopPage() {
  const selected = new URLSearchParams(location.search).get("category") || "All";
  const filtered = selected === "All" ? products : products.filter(item => item.category === selected);
  const featured = filtered[0] || products[0];
  const hero = featured ? `<section class="shop-page-hero"><div class="shop-page-hero-inner"><article class="shop-page-feature"><a href="product.html?id=${encodeURIComponent(featured.id)}" class="shop-page-feature-link"><div class="shop-page-feature-image"><img src="${imageUrl(featured.image, 1000)}" alt="${featured.name}" data-category="${featured.category}"><span class="article-brand"><span class="brand-mark">N</span><span>Noor Jewellery</span></span></div><div class="shop-page-feature-copy"><p class="eyebrow">${selected === "All" ? "Featured article" : `${selected} highlight`}</p><h2>${featured.name}</h2><p>${featured.description}</p><span class="article-category">${featured.category} · Gold-tone finish</span><span class="text-link">VIEW DETAILS</span></div></a></article><div class="shop-page-heading"><p class="eyebrow">Find your forever favourite</p><h1>The jewellery edit</h1><p>Easy-to-love pieces, picked to bring a little joy to your everyday.</p></div></div></section>` : pageHero("Find your forever favourite", "The jewellery edit", "Easy-to-love pieces, picked to bring a little joy to your everyday.");
  return `<main>${hero}
    <section class="section"><div class="shop-toolbar"><span>${filtered.length} thoughtfully chosen pieces</span><label><span class="sr-only">Filter by category</span><select class="filter-select" id="category-filter"><option${selected === "All" ? " selected" : ""}>All</option>${["Earrings", "Necklaces", "Bracelets", "Rings", "Anklets", "Bangles", "Jewellery Sets", "Maang Tikkas", "Toe Rings"].map(category => `<option${selected === category ? " selected" : ""}>${category}</option>`).join("")}</select></label></div><div class="product-grid">${productGrid(filtered)}</div></section></main>`;
}

function collectionsPage() {
  const categories = [
    ["Earrings", "photo-1617038220319-276d3cfab638", "A little glow, from delicate studs to statement hoops."],
    ["Necklaces", "photo-1599643478518-a784e5dc4c8f", "Layer them, gift them, make them your own."],
    ["Bracelets", "photo-1611652022419-a9419f74343d", "The finishing touch your wrist has been waiting for."],
    ["Rings", "photo-1605100804763-247f67b3557e", "Small details. Beautifully noticed."],
    ["Anklets", "photo-1515562141207-7a88fb7ce338", "A little shimmer around every step."],
    ["Bangles", "photo-1611591437281-460bfbe1220a", "Classic bangles for everyday and celebration."],
    ["Jewellery Sets", "photo-1515562141207-7a88fb7ce338", "Perfectly matched pieces for a complete look."],
    ["Maang Tikkas", "photo-1596944924616-7b38e7cfac36", "Traditional sparkle for the finishing touch."],
    ["Toe Rings", "photo-1605100804763-247f67b3557e", "Delicate, adjustable pieces made for detail."]
  ];
  return `<main>${pageHero("Pieces with personality", "Shop by collection", "Find the finishing touch that feels just right.")}<section class="section"><div class="collections">${categories.map(([name, image, copy]) => `<a class="collection-card" style="background-image:url('${imageUrl(image, 1000)}')" href="shop.html?category=${encodeURIComponent(name)}"><div><p>${copy}</p><h3>${name}</h3><span class="text-link">SHOP ${name.toUpperCase()}</span></div></a>`).join("")}</div></section></main>`;
}

function productPage() {
  const product = products.find(item => item.id === new URLSearchParams(location.search).get("id"));
  if (!product) return `<main>${pageHero("Jewellery", "Product unavailable", "This product has been removed.")}<section class="section"><div class="empty-state"><a class="button" href="shop.html">Back to shop</a></div></section></main>`;
  const sizeOptionsHtml = sizeOptions(product).length ? `<label><span class="sr-only">Size</span><select id="product-size" class="filter-select" aria-label="Choose ring size">${sizeOptions(product).map(size => `<option value="${size}">${size}</option>`).join("")}</select></label>` : "";
  const sizeDetail = sizeOptions(product).length ? `<li><strong>Ring size:</strong> ${product.size}</li>` : "";
  return `<main><section class="section"><div class="product-detail"><img class="product-detail-image" src="${imageUrl(product.image, 1100)}" alt="${product.name}" data-category="${product.category}"><div class="product-detail-copy"><p class="eyebrow">${product.category}${product.badge ? ` · ${product.badge}` : ""}</p><h1>${product.name}</h1><p class="detail-price">${money(product.price)}${product.badge === "2% OFF" ? ' <span class="offer-price">Special 2% saving</span>' : ""}</p><p class="detail-description">${product.description}</p><ul class="details-list"><li><strong>Material:</strong> ${product.material}</li>${sizeDetail}<li><strong>Finish:</strong> Gold-tone polished jewellery</li><li><strong>Style:</strong> ${product.category}</li><li><strong>Care:</strong> ${product.care}</li><li><strong>Delivery:</strong> Usually delivered in 3–5 working days</li></ul><div class="buy-row"><label><span class="sr-only">Quantity</span><input id="product-quantity" class="quantity" type="number" min="1" max="10" value="1"></label>${sizeOptionsHtml}<button class="button" data-add="${product.id}">Add to bag</button></div><p class="demo-note">${sizeOptions(product).length ? "Choose a ring size before adding the product to your bag." : "No size selection is needed for this piece."}</p></div></div></section><section class="section" style="padding-top:0"><div class="section-heading"><div><p class="eyebrow">You may also love</p><h2>More lovely things</h2></div></div><div class="product-grid">${productGrid(products.filter(item => item.id !== product.id).slice(0, 4))}</div></section></main>`;
}

function cartPage() {
  const rows = cartRows();
  if (!rows.length) return `<main>${pageHero("Your picks", "Your bag", "A good choice is only a click away.")}<section class="content-narrow"><div class="empty-state"><h2>Your bag is taking a little break.</h2><p>Find a piece that feels like you.</p><a class="button" href="shop.html">Explore jewellery</a></div></section></main>`;
  return `<main>${pageHero("Almost yours", "Your bag", "Take one last look at your selected pieces.")}<section class="content-narrow">${rows.map(product => `<div class="cart-row"><img src="${imageUrl(product.image, 250)}" alt="${product.name}"><div><h3>${product.name}</h3><p>${product.category}${["Rings", "Toe Rings"].includes(product.category) ? ` · Size: ${product.selectedSize}` : ""} · Qty ${product.quantity}</p></div><strong class="row-price">${money(product.price * product.quantity)}</strong><button class="remove-item" data-remove="${product.id}" data-size="${product.selectedSize}" aria-label="Remove ${product.name}">Remove</button></div>`).join("")}<div class="cart-summary"><span>Subtotal</span><span>${money(cartSubtotal())}</span></div><p class="demo-note">Delivery cost, if applicable, will be confirmed by the store on WhatsApp.</p><a class="button" href="checkout.html">Continue to delivery details</a></section></main>`;
}

function checkoutPage() {
  const rows = cartRows();
  const subtotal = cartSubtotal();
  return `<main>${pageHero("One more step", "Delivery details", "Share your details and place the order.")}<section class="section"><div class="checkout-layout"><form class="form-card" id="checkout-form"><h2>Your details</h2><div class="form-grid">
      <div class="field"><label for="customer-name">Full name *</label><input id="customer-name" name="name" autocomplete="name" required></div>
      <div class="field"><label for="customer-phone">Mobile number *</label><input id="customer-phone" name="phone" type="tel" autocomplete="tel" required></div>
      <div class="field field-full"><label for="customer-email">Email address *</label><input id="customer-email" name="email" type="email" autocomplete="email" required></div>
      <div class="field field-full"><label for="customer-address">Street address *</label><input id="customer-address" name="address" autocomplete="street-address" required></div>
      <div class="field"><label for="customer-city">City *</label><input id="customer-city" name="city" autocomplete="address-level2" required></div>
      <div class="field"><label for="customer-postal">Postal code</label><input id="customer-postal" name="postal" autocomplete="postal-code"></div>
      <div class="field field-full"><label for="delivery-time">Preferred delivery time *</label><select id="delivery-time" name="deliveryTime" required><option value="" selected disabled>Select a delivery time</option><option value="9:00 AM - 12:00 PM">Morning — 9:00 AM to 12:00 PM</option><option value="12:00 PM - 3:00 PM">Afternoon — 12:00 PM to 3:00 PM</option><option value="3:00 PM - 6:00 PM">Late afternoon — 3:00 PM to 6:00 PM</option><option value="6:00 PM - 9:00 PM">Evening — 6:00 PM to 9:00 PM</option><option value="Any time">Any available time</option></select></div>
      <div class="field field-full"><label for="customer-notes">Delivery notes (optional)</label><textarea id="customer-notes" name="notes" placeholder="Landmark, preferred delivery time, or a note for us"></textarea></div>
    </div><h2 style="margin-top:22px">Payment method</h2><label class="payment-option"><input type="radio" name="payment" value="cod" checked><span><strong>Cash on Delivery</strong><small>Pay when your order arrives.</small></span></label><label class="payment-option"><input type="radio" name="payment" value="card"><span><strong>Card Payment — 2% advance discount</strong><small>The store will contact you about payment after receiving your WhatsApp order.</small></span></label><label class="payment-option"><input type="radio" name="payment" value="jazzcash"><span><strong>JazzCash — 2% advance discount</strong><small>The store will share payment instructions after receiving your WhatsApp order.</small></span></label><button class="button" type="submit" style="width:100%;margin-top:22px">Continue to WhatsApp</button><p class="demo-note">WhatsApp opens with your order details. Press Send in WhatsApp to place the order.</p>
    </form><aside class="checkout-summary"><h2>Order summary</h2>${rows.length ? rows.map(product => `<div class="summary-line"><span>${product.name}<br><small>${["Rings", "Toe Rings"].includes(product.category) ? `Size: ${product.selectedSize} · ` : ""}Qty ${product.quantity}</small></span><strong>${money(product.price * product.quantity)}</strong></div>`).join("") : `<p>Your bag is empty. <a class="text-link" href="shop.html">Shop jewellery</a></p>`}<div class="summary-line"><span>Subtotal</span><span id="checkout-subtotal">${money(subtotal)}</span></div><div class="summary-line" id="advance-discount-row" style="display:none"><span>Advance payment discount (2%)</span><span id="advance-discount">- Rs. 0</span></div><div class="summary-line summary-total"><span>Payable</span><span id="checkout-total">${money(subtotal)}</span></div><p class="demo-note">2% discount applies to Card Payment and JazzCash advance payments.</p></aside></div></section></main>`;
}

function aboutPage() {
  return `<main>${pageHero("A little about us", "Jewellery, made personal", "A boutique with a simple idea: everyday jewellery should feel special.")}<section class="section"><div class="story-layout"><img class="story-image" src="${imageUrl("photo-1617038220319-276d3cfab638", 1000)}" alt="A selection of jewellery"><div><p class="eyebrow">Our point of view</p><h2 style="font-size:38px">Small details. Big meaning.</h2><p style="color:var(--muted)">Noor Jewellery is a jewellery boutique created for elegant everyday moments and memorable celebrations.</p><p style="color:var(--muted)">We want shopping to feel simple and personal: browse your favourite pieces, send a delivery request, and speak to a real person if you need help.</p><a class="button" href="shop.html">Find your piece</a></div></div></section></main>`;
}

function contactPage() {
  return `<main>${pageHero("We are happy to help", "Say hello", "For order, delivery or product questions, get in touch.")}<section class="content-narrow"><div class="contact-cards"><div class="contact-card"><p class="eyebrow">Email</p><h3>Send us a note</h3><p><a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a></p><p class="demo-note">Opens an email draft in your mail app.</p></div><div class="contact-card"><p class="eyebrow">WhatsApp</p><h3>Chat with us</h3><p><a class="text-link" href="https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent("Hi, I have a question about Noor Jewellery.")}" target="_blank" rel="noopener">Message +92 304 5172547</a></p><p class="demo-note">Opens WhatsApp with a ready-to-send message.</p></div></div><div class="form-card" style="margin-top:22px"><h2>What can we help with?</h2><p style="color:var(--muted)">Send your query directly on WhatsApp. Please avoid sharing bank or card details.</p><a class="button" href="https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent("Hi Noor Jewellery, I need help with: ")}" target="_blank" rel="noopener">Start a WhatsApp chat</a></div></section></main>`;
}

function deliveryPage() {
  return `<main>${pageHero("Good things are on their way", "Delivery information", "Choose a preferred delivery time during checkout.")}<article class="content-narrow"><h2>Delivery areas and timing</h2><p>Typical delivery is estimated at 3–5 working days after the order is confirmed. Customers can select a morning, afternoon or evening delivery slot at checkout.</p><h2>Delivery charges</h2><p>Delivery charges, if any, will be confirmed by the store after receiving your WhatsApp order.</p><h2>Place an order</h2><p>Checkout opens WhatsApp with your order details. Press Send to submit your request to the store. A delivery time is a preference and will be confirmed with the store.</p><a class="button" href="shop.html">Shop now</a></article></main>`;
}

function faqPage() {
  const faqs = [
    ["How do I place an order?", "Add your favourite pieces to your bag, select “Continue to delivery details”, fill in your details, and choose “Continue to WhatsApp”. Review the prepared message and press Send to submit your order."],
    ["What payment options are available?", "You can choose Cash on Delivery, Card Payment, or JazzCash. Card and JazzCash advance payments receive a 2% discount."],
    ["How do I pay with JazzCash?", "Choose JazzCash at checkout. The store will share payment instructions after receiving your WhatsApp order. Do not send payment details in chat."],
    ["How long does delivery take?", "The current demo estimate is 3–5 working days. Actual delivery time and areas served must be confirmed before the store goes live."],
    ["How do I care for my jewellery?", "Keep pieces dry, avoid perfume and harsh chemicals, and store them separately in a soft pouch. Refer to each product page for care notes."],
    ["How can I contact customer care?", `Message us on WhatsApp at +92 304 5172547 or email ${BUSINESS.email}.`]
  ];
  return `<main>${pageHero("A few helpful answers", "Frequently asked questions", "Place your order through WhatsApp.")}<section class="content-narrow">${faqs.map(([question, answer]) => `<div class="faq-item"><h2>${question}</h2><p>${answer}</p></div>`).join("")}<p style="margin-top:25px"><a class="button" href="contact.html">Contact us</a></p></section></main>`;
}

function returnsPage() {
  return `<main>${pageHero("Here to make it right", "Returns & exchanges", "Demo policy — please confirm your real terms before taking orders.")}<article class="content-narrow"><h2>Contact us first</h2><p>If there is an issue with your order, message us within 7 days of delivery at <a class="text-link" href="https://wa.me/${BUSINESS.whatsapp}" target="_blank" rel="noopener">+92 304 5172547</a>. Include your order details and a clear description of the issue.</p><h2>Condition of items</h2><p>For hygiene and quality reasons, jewellery should be unused and in its original packaging for a return or exchange request. This is demo policy text, not a confirmed business commitment.</p><h2>Refunds</h2><p>Any return, exchange or refund will be reviewed and confirmed by the store team. Confirm your final policy and applicable consumer-protection requirements before publishing.</p><a class="button button-outline" href="contact.html">Ask us about an order</a></article></main>`;
}

function privacyPage() {
  return `<main>${pageHero("Your details matter", "Privacy notice", "A clear notice for customers placing jewellery orders.")}<article class="content-narrow"><h2>What this website collects</h2><p>The checkout form asks for your name, phone, email, delivery address, preferred delivery time and order details. When you choose to continue to WhatsApp, those details are included in a message for you to review and send to the store.</p><h2>Card and JazzCash payments</h2><p>This website does not collect or store card numbers or JazzCash passwords. Card and JazzCash advance payments receive a 2% discount.</p><h2>Order and customer records</h2><p>Order details are sent to the store only after you press Send in WhatsApp. Customers should not include bank or card details in the message.</p><h2>Contact</h2><p>Questions about this policy? Email <a class="text-link" href="mailto:${BUSINESS.email}">${BUSINESS.email}</a>.</p></article></main>`;
}

function ordersPage() {
  const orders = readOrders();
  const cards = orders.length
    ? orders.map(order => `<article class="order-card"><div class="order-card-head"><div><p class="eyebrow">Order ${order.id}</p><h2>${order.status}</h2></div><strong>${money(order.payable)}</strong></div><p><strong>Preferred delivery:</strong> ${order.deliveryTime}</p><p><strong>Payment:</strong> ${order.paymentLabel}</p><div class="order-items">${order.items.map(item => `<span>${item.name}${["Rings", "Toe Rings"].includes(item.category) ? ` — Size: ${item.selectedSize}` : ""} × ${item.quantity}</span>`).join("")}</div><p class="demo-note">Placed ${order.createdAt}</p></article>`).join("")
    : `<div class="empty-state"><h2>No orders yet</h2><p>Placed orders will appear here.</p><a class="button" href="shop.html">Shop jewellery</a></div>`;
  return `<main>${pageHero("Order history", "My orders", "Orders sent through WhatsApp are not saved in this browser.")}<section class="content-narrow">${cards}</section></main>`;
}

const renderers = { home: homePage, shop: shopPage, collections: collectionsPage, product: productPage, cart: cartPage, checkout: checkoutPage, about: aboutPage, contact: contactPage, delivery: deliveryPage, faq: faqPage, returns: returnsPage, privacy: privacyPage, orders: ordersPage };
app.innerHTML = `${header()}${(renderers[page] || homePage)()}${footer()}`;
updateCartCount();

document.querySelectorAll("img").forEach(image => {
  image.addEventListener("error", () => {
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    const category = image.dataset.category || "Jewellery";
    const fallback = fallbackImages[category] || fallbackImages.Earrings;
    image.src = imageUrl(fallback, 900);
  });
});

document.querySelector(".mobile-menu")?.addEventListener("click", event => {
  const nav = document.querySelector(".nav-links");
  const opened = nav.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", String(opened));
});

document.getElementById("category-filter")?.addEventListener("change", event => {
  const category = event.target.value;
  location.href = category === "All" ? "shop.html" : `shop.html?category=${encodeURIComponent(category)}`;
});

document.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click", () => {
  const input = document.getElementById("product-quantity");
  const sizeInput = document.getElementById("product-size");
  const quantity = input ? Number(input.value) : 1;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    showToast("Choose a quantity between 1 and 10.");
    return;
  }
  addToCart(button.dataset.add, quantity, sizeInput?.value || "Standard");
}));

document.querySelectorAll("[data-remove]").forEach(button => button.addEventListener("click", () => {
  const size = button.dataset.size || "Standard";
  writeCart(readCart().filter(row => row.id !== button.dataset.remove || (row.size || "Standard") !== size));
  location.reload();
}));

document.querySelectorAll('input[name="payment"]').forEach(radio => {
  radio.addEventListener("change", () => {
    const subtotal = cartSubtotal();
    const advance = radio.value === "cod" ? 0 : Math.round(subtotal * 0.02);
    const discountRow = document.getElementById("advance-discount-row");
    if (discountRow) discountRow.style.display = advance ? "flex" : "none";
    const discount = document.getElementById("advance-discount");
    if (discount) discount.textContent = `- ${money(advance)}`;
    const total = document.getElementById("checkout-total");
    if (total) total.textContent = money(subtotal - advance);
  });
});

document.getElementById("checkout-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const rows = cartRows();
  if (!rows.length) {
    showToast("Your bag is empty. Add a piece before placing an order.");
    return;
  }
  const form = new FormData(event.currentTarget);
  const subtotal = cartSubtotal();
  const payment = form.get("payment");
  const advance = payment === "cod" ? 0 : Math.round(subtotal * 0.02);
  const payable = subtotal - advance;
  const paymentLabel = payment === "cod"
    ? "Cash on Delivery"
    : payment === "jazzcash"
      ? "JazzCash (advance)"
      : "Card payment (advance)";
  const order = {
    id: makeOrderId(),
    status: "Order placed",
    items: rows,
    subtotal,
    advance,
    payable,
    payment,
    paymentLabel,
    deliveryTime: form.get("deliveryTime"),
    customer: {
      name: form.get("name"),
      phone: form.get("phone"),
      email: form.get("email"),
      address: form.get("address"),
      city: form.get("city"),
      postal: form.get("postal") || "Not provided",
      notes: form.get("notes") || "None"
    },
    createdAt: new Intl.DateTimeFormat("en-PK", {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date())
  };
  const message = [
    `New order request — ${BUSINESS.name}`,
    `Order ID: ${order.id}`,
    ...rows.map(item => `• ${item.name}${["Rings", "Toe Rings"].includes(item.category) ? ` — Size: ${item.selectedSize}` : ""} × ${item.quantity} — ${money(item.price * item.quantity)}`),
    `Subtotal: ${money(subtotal)}`,
    advance ? `Advance payment discount (2%): - ${money(advance)}` : "Advance payment discount: Not applicable",
    `Payable: ${money(payable)}`,
    `Payment method: ${paymentLabel}`,
    `Preferred delivery time: ${order.deliveryTime}`,
    "",
    `Name: ${order.customer.name}`,
    `Phone: ${order.customer.phone}`,
    `Email: ${order.customer.email}`,
    `Address: ${order.customer.address}`,
    `City: ${order.customer.city}`,
    `Postal code: ${order.customer.postal}`,
    `Delivery notes: ${order.customer.notes}`
  ].join("\n");
  const link = document.createElement("a");
  link.href = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.click();
  showToast(`WhatsApp opened. Press Send to submit order ${order.id}.`);
});

document.querySelectorAll(".newsletter-form").forEach(form => form.addEventListener("submit", event => {
  event.preventDefault();
  showToast("Newsletter signup will be available when the store is connected to a service.");
}));
