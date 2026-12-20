const DEFAULT_BUSINESS = {
  name: "GEMELLE JEWELRY",
  email: "chillbaji01@gmail.com",
  phone: "030240158851",
  whatsapp: "9230240158851",
  tagline: "Timeless grace, crafted for daily elegance.",
  address: "",
  logo: "/gemelle-logo-circle.png",
  instagram: "",
  facebook: "",
  currency: "PKR"
};
const BUSINESS = { ...DEFAULT_BUSINESS };
const API_BASE_URL = (window.NOOR_CONFIG?.apiBaseUrl || "").replace(/\/+$/, "");
const isLocalAdminHost = ["localhost", "127.0.0.1"].includes(location.hostname);
const isGitHubPages = location.hostname.endsWith(".github.io");
const isStaticGitHubStore = isGitHubPages && !API_BASE_URL;
const githubPagesBasePath = isGitHubPages
  ? `/${location.pathname.split("/").filter(Boolean)[0] || ""}/`
  : "/";
const apiUrl = path => `${API_BASE_URL}${path}`;
const apiFetch = (path, options = {}) => fetch(apiUrl(path), {
  ...options,
  credentials: "include",
  headers: { "X-Requested-With": "XMLHttpRequest", ...options.headers }
});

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

const seenProductIds = new Set();
const defaultProducts = catalog.map(([name, category, price, badge, image, description], index) => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  name,
  category,
  collection: category,
  price,
  badge,
  image: imagePool[index] || image,
  description,
  material: category === "Rings" || category === "Toe Rings" ? "Gold-plated stainless steel" : category === "Necklaces" || category === "Maang Tikkas" || category === "Anklets" ? "Gold-plated brass" : "Gold-plated alloy",
  size: category === "Rings" || category === "Toe Rings" ? "1 inch / 2 inches / 2.5 inches" : "No size selection required",
  care: "Keep dry and store separately in a soft pouch."
})).filter(product => {
  if (seenProductIds.has(product.id)) return false;
  seenProductIds.add(product.id);
  return true;
});
let products = defaultProducts;
let productCategories = [
  "Earrings", "Necklaces", "Bracelets", "Rings", "Anklets",
  "Bangles", "Jewellery Sets", "Maang Tikkas", "Toe Rings"
].map(name => ({ name, description: "" }));
let productCollections = productCategories.map(category => ({
  name: category.name,
  description: "",
  image: ""
}));

const money = amount => `Rs. ${Number(amount).toLocaleString("en-PK")}`;
const imageUrl = (image, width = 900) => image && image.startsWith("/uploads/")
  ? apiUrl(image)
  : image && image.startsWith("/")
    ? API_BASE_URL
      ? apiUrl(image)
      : `${githubPagesBasePath}${image.replace(/^\/+/, "")}`
  : `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=82`;
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);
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
const defaultMetaDescription = document.querySelector('meta[name="description"]')?.content || "";

function brandMarkContent() {
  return BUSINESS.logo
    ? `<img src="${imageUrl(BUSINESS.logo, 120)}" alt="">`
    : escapeHtml(BUSINESS.name.charAt(0) || "");
}

function footerContactLinks() {
  const phone = BUSINESS.phone ? `<a href="tel:${escapeHtml(BUSINESS.phone.replace(/[^\d+]/g, ""))}">${escapeHtml(BUSINESS.phone)}</a>` : "";
  const email = BUSINESS.email ? `<a href="mailto:${escapeHtml(BUSINESS.email)}">${escapeHtml(BUSINESS.email)}</a>` : "";
  const whatsapp = BUSINESS.whatsapp
    ? `<a href="https://wa.me/${encodeURIComponent(BUSINESS.whatsapp)}" target="_blank" rel="noopener">WhatsApp ${escapeHtml(BUSINESS.phone || "customer care")}</a>`
    : "";
  const instagram = BUSINESS.instagram ? `<a href="${escapeHtml(BUSINESS.instagram)}" target="_blank" rel="noopener">Instagram</a>` : "";
  const facebook = BUSINESS.facebook ? `<a href="${escapeHtml(BUSINESS.facebook)}" target="_blank" rel="noopener">Facebook</a>` : "";
  return `${phone}${email}${whatsapp}${instagram}${facebook}`;
}

function updateRenderedBusinessIdentity(settings, broadcast = false) {
  Object.assign(BUSINESS, settings);
  document.querySelectorAll(".brand-mark").forEach(mark => {
    mark.innerHTML = brandMarkContent();
  });
  document.querySelectorAll(".brand-name").forEach(label => {
    label.textContent = BUSINESS.name;
    label.hidden = !BUSINESS.name;
  });
  document.querySelectorAll(".brand").forEach(link => {
    link.setAttribute("aria-label", `${BUSINESS.name || "Store"} home`);
  });
  document.querySelectorAll(".article-brand > span:last-child").forEach(label => {
    label.textContent = BUSINESS.name;
    label.hidden = !BUSINESS.name;
  });
  document.querySelectorAll(".footer-about").forEach(tagline => {
    tagline.textContent = BUSINESS.tagline;
    tagline.hidden = !BUSINESS.tagline;
  });
  const contactLinks = document.querySelector(".footer-contact-links");
  if (contactLinks) contactLinks.innerHTML = footerContactLinks();
  const address = document.querySelector(".footer-business-address");
  if (address) {
    address.textContent = BUSINESS.address;
    address.hidden = !BUSINESS.address;
  }
  const footerBottom = document.querySelector(".footer-bottom");
  if (footerBottom) footerBottom.textContent = `© ${new Date().getFullYear()} ${BUSINESS.name}. All rights reserved.`;
  const pageTitles = {
    home: "Jewellery, made personal", shop: "Shop", product: "Jewellery",
    collections: "Collections", cart: "Your bag", checkout: "Checkout",
    orders: "My orders", about: "Our story", contact: "Contact",
    delivery: "Delivery information", faq: "FAQs", returns: "Returns & exchanges",
    privacy: "Privacy", admin: "Product Admin"
  };
  document.title = `${BUSINESS.name ? `${BUSINESS.name} — ` : ""}${pageTitles[page] || "Store"}`;
  const description = document.querySelector('meta[name="description"]');
  if (description && defaultMetaDescription) {
    description.content = defaultMetaDescription.replace(/Noor Jewellery/gi, BUSINESS.name).replace(/\s+/g, " ").trim();
  }
  if (broadcast) {
    try {
      localStorage.setItem("noor-identity-updated", JSON.stringify(settings));
    } catch (error) {
      console.error("Could not notify other open pages about the saved website identity.", error);
    }
  }
}

function header() {
  return `<div class="announcement"><div class="announcement-track"><span>2% discount on 8 selected jewellery pieces</span><span>Handpicked sparkle for every occasion</span><span>2% discount on 8 selected jewellery pieces</span></div></div>
    <header class="site-header"><div class="nav-wrap">
      <a class="brand" href="index.html" aria-label="${escapeHtml(BUSINESS.name || "Store")} home"><span class="brand-mark">${brandMarkContent()}</span><span class="brand-name"${BUSINESS.name ? "" : " hidden"}>${escapeHtml(BUSINESS.name)}</span></a>
      <button class="mobile-menu" type="button" aria-label="Toggle navigation" aria-expanded="false">☰</button>
      <nav class="nav-links" aria-label="Main navigation"><a href="shop.html">Shop all</a><a href="collections.html">Collections</a><a href="about.html">Our story</a><a href="delivery.html">Delivery</a><a href="orders.html">My orders</a><a href="contact.html">Contact</a>${isLocalAdminHost ? '<a href="admin.html">Admin</a>' : ""}</nav>
      <div class="nav-actions"><a class="account-link" href="contact.html">Need help?</a><a href="cart.html" aria-label="Shopping bag">Bag <span class="cart-count">0</span></a></div>
    </div></header>`;
}

function footer() {
  return `<footer class="footer"><div class="footer-inner">
    <div><a class="brand" href="index.html" aria-label="${escapeHtml(BUSINESS.name || "Store")} home"><span class="brand-mark">${brandMarkContent()}</span><span class="brand-name"${BUSINESS.name ? "" : " hidden"}>${escapeHtml(BUSINESS.name)}</span></a><p class="footer-about"${BUSINESS.tagline ? "" : " hidden"}>${escapeHtml(BUSINESS.tagline)}</p></div>
    <div><h3>Explore</h3><div class="footer-links"><a href="shop.html">Shop all</a><a href="collections.html">Collections</a><a href="about.html">Our story</a><a href="faq.html">FAQs</a>${isLocalAdminHost ? '<a href="admin.html">Product admin</a>' : ""}</div></div>
    <div><h3>Customer care</h3><div class="footer-links"><a href="delivery.html">Delivery information</a><a href="returns.html">Returns &amp; exchanges</a><a href="contact.html">Contact us</a><a href="privacy.html">Privacy</a></div></div>
    <div><h3>Contact</h3><p class="newsletter-copy footer-business-address"${BUSINESS.address ? "" : " hidden"}>${escapeHtml(BUSINESS.address)}</p><div class="footer-links footer-contact-links">${footerContactLinks()}</div></div>
  </div><div class="footer-bottom">© ${new Date().getFullYear()} ${escapeHtml(BUSINESS.name)}. All rights reserved.</div></footer>`;
}

function productCard(product) {
  return `<article class="product-card"><a href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${escapeHtml(product.name)}">
    <div class="product-image-wrap"><img src="${imageUrl(product.image, 700)}" alt="${escapeHtml(product.name)}" data-category="${escapeHtml(product.category)}" loading="lazy">${product.badge ? `<span class="badge">${escapeHtml(product.badge)}</span>` : ""}</div>
    <div class="product-info"><h3>${escapeHtml(product.name)}</h3><p>${escapeHtml(product.category)}</p><p class="price">${productPriceMarkup(product)}</p></div>
  </a></article>`;
}

function productPriceMarkup(product) {
  return product.originalPrice && product.originalPrice > product.price
    ? `<del class="price-compare">${money(product.originalPrice)}</del> <strong class="price-current">${money(product.price)}</strong>`
    : money(product.price);
}

function productGrid(list) {
  return list.map(productCard).join("");
}

function movingProductRail() {
  const cards = products.map(product => `
    <article class="moving-product-card">
      <a href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${escapeHtml(product.name)}">
        <div class="moving-product-image">
          <img src="${imageUrl(product.image, 500)}" alt="${escapeHtml(product.name)}" data-category="${escapeHtml(product.category)}" loading="lazy">
          ${product.badge ? `<span class="badge">${escapeHtml(product.badge)}</span>` : ""}
        </div>
        <div class="moving-product-info">
          <h3>${escapeHtml(product.name)}</h3>
          <p>${productPriceMarkup(product)}</p>
        </div>
      </a>
    </article>`).join("");

  return `<section class="product-marquee" aria-label="All jewellery products">
    <div class="product-marquee-heading"><p class="eyebrow">All pieces</p><h2>Move through the full jewellery edit</h2></div>
    <div class="product-marquee-window">
      <div class="product-marquee-track">
        <div class="moving-product-set">${cards}</div>
      </div>
    </div>
  </section>`;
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
  const featured = products.find(product => product.featured) || products[0];
  if (!featured) {
    return `<main>${pageHero("Featured jewellery", "A new collection is on its way", "There are no products available right now.")}<section class="section"><a class="button" href="shop.html">Browse the shop</a></section></main>`;
  }
  return `<main>
    <section class="hero" style="background-image:url('${imageUrl(featured.image, 2000)}');background-size:cover;background-position:center 48%"><div class="hero-inner"><div class="hero-copy-block"><p class="eyebrow">Featured jewellery</p><h1>${escapeHtml(featured.name)}</h1><p class="hero-copy">${escapeHtml(featured.description)} <span>${productPriceMarkup(featured)}</span></p><a class="button button-light" href="product.html?id=${encodeURIComponent(featured.id)}">View this piece</a></div><article class="hero-feature"><a href="product.html?id=${encodeURIComponent(featured.id)}"><img src="${imageUrl(featured.image, 800)}" alt="${escapeHtml(featured.name)}" data-category="${escapeHtml(featured.category)}"><div class="hero-feature-info"><p class="eyebrow">Article details</p><h2>${escapeHtml(featured.name)}</h2><p>${escapeHtml(featured.description)}</p><div><span>${productPriceMarkup(featured)}</span><span>${escapeHtml(featured.category)} · Gold-tone finish</span></div></div></a></article></div></section>
    <section class="section"><div class="section-heading"><div><p class="eyebrow">Chosen with care</p><h2>Featured jewellery</h2><p>Discover ${products.length} distinctive pieces, each with its own finish and story.</p></div><a class="text-link" href="shop.html">VIEW ALL ${products.length} PIECES</a></div><div class="product-grid">${productGrid(products.slice(0, 8))}</div></section>
    <section class="section" style="padding-top:0"><div class="section-heading"><div><p class="eyebrow">Explore by collection</p><h2>Find your favourite style</h2></div></div><div class="collections"><a class="collection-card" style="background-image:url('${imageUrl("photo-1617038220319-276d3cfab638", 1000)}')" href="shop.html?category=Earrings"><div><p class="eyebrow" style="color:#f2d9b6">A little glow</p><h3>Earrings</h3><span class="text-link">EXPLORE THE EDIT</span></div></a><a class="collection-card" style="background-image:url('${imageUrl("photo-1599643478518-a784e5dc4c8f", 1000)}')" href="shop.html?category=Necklaces"><div><p class="eyebrow" style="color:#f2d9b6">Made to layer</p><h3>Necklaces</h3><span class="text-link">FIND YOUR LAYER</span></div></a></div></section>
    <section class="section" style="padding-top:0"><div class="promise-strip"><div class="promise"><strong>Thoughtful details</strong><span>Pieces picked to be worn and loved</span></div><div class="promise"><strong>Carefully packed</strong><span>A little joy at your doorstep</span></div><div class="promise"><strong>Here to help</strong><span>Friendly support on WhatsApp</span></div></div></section>
    ${movingProductRail()}
  </main>`;
}

function shopPage() {
  const search = new URLSearchParams(location.search);
  const selected = search.get("category") || "All";
  const selectedCollection = search.get("collection") || "";
  const filtered = selectedCollection
    ? products.filter(item => item.collection === selectedCollection)
    : selected === "All" ? products : products.filter(item => item.category === selected);
  const featured = filtered.find(product => product.featured) || filtered[0] || products.find(product => product.featured) || products[0];
  const gridProducts = featured ? filtered.filter(item => item.id !== featured.id) : [];
  const filterTitle = selectedCollection || selected;
  const hero = featured ? `<section class="shop-page-hero"><div class="shop-page-hero-inner"><article class="shop-page-feature"><a href="product.html?id=${encodeURIComponent(featured.id)}" class="shop-page-feature-link"><div class="shop-page-feature-image"><img src="${imageUrl(featured.image, 1000)}" alt="${escapeHtml(featured.name)}" data-category="${escapeHtml(featured.category)}"><span class="article-brand"><span class="brand-mark">${brandMarkContent()}</span><span>${escapeHtml(BUSINESS.name)}</span></span></div><div class="shop-page-feature-copy"><p class="eyebrow">${filterTitle === "All" ? "Featured article" : `${escapeHtml(filterTitle)} highlight`}</p><h2>${escapeHtml(featured.name)}</h2><p>${escapeHtml(featured.description)}</p><span class="article-category">${escapeHtml(featured.category)} · Gold-tone finish</span><span class="text-link">VIEW DETAILS</span></div></a></article><div class="shop-page-heading"><p class="eyebrow">Find your forever favourite</p><h1>The jewellery edit</h1><p>Easy-to-love pieces, picked to bring a little joy to your everyday.</p></div></div></section>` : pageHero("Find your forever favourite", "The jewellery edit", "Easy-to-love pieces, picked to bring a little joy to your everyday.");
  return `<main>${hero}
    <section class="section"><div class="shop-toolbar"><span>${filtered.length} thoughtfully chosen pieces</span><label><span class="sr-only">Filter by category</span><select class="filter-select" id="category-filter"><option${selected === "All" ? " selected" : ""}>All</option>${productCategories.map(category => `<option${selected === category.name ? " selected" : ""}>${escapeHtml(category.name)}</option>`).join("")}</select></label></div><div class="product-grid">${productGrid(gridProducts)}</div></section>
    ${movingProductRail()}</main>`;
}

function collectionsPage() {
  const cards = productCollections.map(collection => {
    const product = products.find(item => item.collection === collection.name);
    const image = collection.image || (product && product.image) || fallbackImages.Earrings;
    const description = collection.description || `A thoughtfully chosen edit from ${BUSINESS.name || "our store"}.`;
    return `<a class="collection-card" style="background-image:url('${imageUrl(image, 1000)}')" href="shop.html?collection=${encodeURIComponent(collection.name)}"><div><p>${escapeHtml(description)}</p><h3>${escapeHtml(collection.name)}</h3><span class="text-link">SHOP ${escapeHtml(collection.name.toUpperCase())}</span></div></a>`;
  }).join("");
  return `<main>${pageHero("Pieces with personality", "Shop by collection", "Find the finishing touch that feels just right.")}<section class="section"><div class="collections">${cards}</div></section></main>`;
}

function productPage() {
  const product = products.find(item => item.id === new URLSearchParams(location.search).get("id"));
  if (!product) return `<main>${pageHero("Jewellery", "Product unavailable", "This product has been removed.")}<section class="section"><div class="empty-state"><a class="button" href="shop.html">Back to shop</a></div></section></main>`;
  const sizeOptionsHtml = sizeOptions(product).length ? `<label><span class="sr-only">Size</span><select id="product-size" class="filter-select" aria-label="Choose ring size">${sizeOptions(product).map(size => `<option value="${size}">${size}</option>`).join("")}</select></label>` : "";
  const sizeDetail = sizeOptions(product).length ? `<li><strong>Ring size:</strong> ${escapeHtml(product.size)}</li>` : "";
  return `<main><section class="section"><div class="product-detail"><img class="product-detail-image" src="${imageUrl(product.image, 1100)}" alt="${escapeHtml(product.name)}" data-category="${escapeHtml(product.category)}"><div class="product-detail-copy"><p class="eyebrow">${escapeHtml(product.category)}${product.badge ? ` · ${escapeHtml(product.badge)}` : ""}</p><h1>${escapeHtml(product.name)}</h1><p class="detail-price">${productPriceMarkup(product)}${product.badge === "2% OFF" ? ' <span class="offer-price">Special 2% saving</span>' : ""}</p><p class="detail-description">${escapeHtml(product.description)}</p><ul class="details-list"><li><strong>Material:</strong> ${escapeHtml(product.material)}</li>${sizeDetail}<li><strong>Finish:</strong> Gold-tone polished jewellery</li><li><strong>Style:</strong> ${escapeHtml(product.category)}</li><li><strong>Care:</strong> ${escapeHtml(product.care)}</li><li><strong>Delivery:</strong> Usually delivered in 3–5 working days</li></ul><div class="buy-row"><label><span class="sr-only">Quantity</span><input id="product-quantity" class="quantity" type="number" min="1" max="10" value="1"></label>${sizeOptionsHtml}<button class="button" data-add="${escapeHtml(product.id)}">Add to bag</button></div><p class="demo-note">${sizeOptions(product).length ? "Choose a ring size before adding the product to your bag." : "No size selection is needed for this piece."}</p></div></div></section><section class="section" style="padding-top:0"><div class="section-heading"><div><p class="eyebrow">You may also love</p><h2>More lovely things</h2></div></div><div class="product-grid">${productGrid(products.filter(item => item.id !== product.id).slice(0, 4))}</div></section></main>`;
}

function cartPage() {
  const rows = cartRows();
  if (!rows.length) return `<main>${pageHero("Your picks", "Your bag", "A good choice is only a click away.")}<section class="content-narrow"><div class="empty-state"><h2>Your bag is taking a little break.</h2><p>Find a piece that feels like you.</p><a class="button" href="shop.html">Explore jewellery</a></div></section></main>`;
  return `<main>${pageHero("Almost yours", "Your bag", "Take one last look at your selected pieces.")}<section class="content-narrow">${rows.map(product => `<div class="cart-row"><img src="${imageUrl(product.image, 250)}" alt="${escapeHtml(product.name)}"><div><h3>${escapeHtml(product.name)}</h3><p>${escapeHtml(product.category)}${["Rings", "Toe Rings"].includes(product.category) ? ` · Size: ${escapeHtml(product.selectedSize)}` : ""} · Qty ${product.quantity}</p></div><strong class="row-price">${money(product.price * product.quantity)}</strong><button class="remove-item" data-remove="${escapeHtml(product.id)}" data-size="${escapeHtml(product.selectedSize)}" aria-label="Remove ${escapeHtml(product.name)}">Remove</button></div>`).join("")}<div class="cart-summary"><span>Subtotal</span><span>${money(cartSubtotal())}</span></div><p class="demo-note">Delivery cost, if applicable, will be confirmed by the store on WhatsApp.</p><a class="button" href="checkout.html">Continue to delivery details</a></section></main>`;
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
    </form><aside class="checkout-summary"><h2>Order summary</h2>${rows.length ? rows.map(product => `<div class="summary-line"><span>${escapeHtml(product.name)}<br><small>${["Rings", "Toe Rings"].includes(product.category) ? `Size: ${escapeHtml(product.selectedSize)} · ` : ""}Qty ${product.quantity}</small></span><strong>${money(product.price * product.quantity)}</strong></div>`).join("") : `<p>Your bag is empty. <a class="text-link" href="shop.html">Shop jewellery</a></p>`}<div class="summary-line"><span>Subtotal</span><span id="checkout-subtotal">${money(subtotal)}</span></div><div class="summary-line" id="advance-discount-row" style="display:none"><span>Advance payment discount (2%)</span><span id="advance-discount">- Rs. 0</span></div><div class="summary-line summary-total"><span>Payable</span><span id="checkout-total">${money(subtotal)}</span></div><p class="demo-note">2% discount applies to Card Payment and JazzCash advance payments.</p></aside></div></section></main>`;
}

function aboutPage() {
  return `<main>${pageHero("A little about us", "Jewellery, made personal", "A boutique with a simple idea: everyday jewellery should feel special.")}<section class="section"><div class="story-layout"><img class="story-image" src="${imageUrl("photo-1617038220319-276d3cfab638", 1000)}" alt="A selection of jewellery"><div><p class="eyebrow">Our point of view</p><h2 style="font-size:38px">Small details. Big meaning.</h2><p style="color:var(--muted)">${escapeHtml(BUSINESS.name || "Our store")} is a jewellery boutique created for elegant everyday moments and memorable celebrations.</p><p style="color:var(--muted)">We want shopping to feel simple and personal: browse your favourite pieces, send a delivery request, and speak to a real person if you need help.</p><a class="button" href="shop.html">Find your piece</a></div></div></section></main>`;
}

function contactPage() {
  const email = BUSINESS.email ? `<div class="contact-card"><p class="eyebrow">Email</p><h3>Send us a note</h3><p><a href="mailto:${escapeHtml(BUSINESS.email)}">${escapeHtml(BUSINESS.email)}</a></p><p class="demo-note">Opens an email draft in your mail app.</p></div>` : "";
  const phone = BUSINESS.phone ? `<div class="contact-card"><p class="eyebrow">Phone</p><h3>Call us</h3><p><a href="tel:${escapeHtml(BUSINESS.phone.replace(/[^\d+]/g, ""))}">${escapeHtml(BUSINESS.phone)}</a></p></div>` : "";
  const whatsapp = BUSINESS.whatsapp ? `<div class="contact-card"><p class="eyebrow">WhatsApp</p><h3>Chat with us</h3><p><a class="text-link" href="https://wa.me/${encodeURIComponent(BUSINESS.whatsapp)}?text=${encodeURIComponent(`Hi, I have a question about ${BUSINESS.name || "your store"}.`)}" target="_blank" rel="noopener">Message us on WhatsApp</a></p><p class="demo-note">Opens WhatsApp with a ready-to-send message.</p></div>` : "";
  const address = BUSINESS.address ? `<div class="contact-card"><p class="eyebrow">Address</p><h3>Visit us</h3><p>${escapeHtml(BUSINESS.address)}</p></div>` : "";
  const contactAction = BUSINESS.whatsapp
    ? `<div class="form-card" style="margin-top:22px"><h2>What can we help with?</h2><p style="color:var(--muted)">Send your query directly on WhatsApp. Please avoid sharing bank or card details.</p><a class="button" href="https://wa.me/${encodeURIComponent(BUSINESS.whatsapp)}?text=${encodeURIComponent(`Hi ${BUSINESS.name || "there"}, I need help with: `)}" target="_blank" rel="noopener">Start a WhatsApp chat</a></div>`
    : "";
  return `<main>${pageHero("We are happy to help", "Say hello", "For order, delivery or product questions, get in touch.")}<section class="content-narrow"><div class="contact-cards">${email}${phone}${whatsapp}${address}</div>${contactAction}</section></main>`;
}

function deliveryPage() {
  return `<main>${pageHero("Good things are on their way", "Delivery information", "Choose a preferred delivery time during checkout.")}<article class="content-narrow"><h2>Delivery areas and timing</h2><p>Typical delivery is estimated at 3–5 working days after the order is confirmed. Customers can select a morning, afternoon or evening delivery slot at checkout.</p><h2>Delivery charges</h2><p>Delivery charges, if any, will be confirmed by the store after receiving your WhatsApp order.</p><h2>Place an order</h2><p>Checkout opens WhatsApp with your order details. Press Send to submit your request to the store. A delivery time is a preference and will be confirmed with the store.</p><a class="button" href="shop.html">Shop now</a></article></main>`;
}

function faqPage() {
  const customerCare = [
    BUSINESS.phone ? `Phone: ${BUSINESS.phone}` : "",
    BUSINESS.email ? `Email: ${BUSINESS.email}` : "",
    BUSINESS.whatsapp ? "WhatsApp: use the Contact page" : ""
  ].filter(Boolean).join(" · ");
  const faqs = [
    ["How do I place an order?", "Add your favourite pieces to your bag, select “Continue to delivery details”, fill in your details, and choose “Continue to WhatsApp”. Review the prepared message and press Send to submit your order."],
    ["What payment options are available?", "You can choose Cash on Delivery, Card Payment, or JazzCash. Card and JazzCash advance payments receive a 2% discount."],
    ["How do I pay with JazzCash?", "Choose JazzCash at checkout. The store will share payment instructions after receiving your WhatsApp order. Do not send payment details in chat."],
    ["How long does delivery take?", "The current demo estimate is 3–5 working days. Actual delivery time and areas served must be confirmed before the store goes live."],
    ["How do I care for my jewellery?", "Keep pieces dry, avoid perfume and harsh chemicals, and store them separately in a soft pouch. Refer to each product page for care notes."],
    ["How can I contact customer care?", customerCare || "Use the Contact page to reach the store."]
  ];
  return `<main>${pageHero("A few helpful answers", "Frequently asked questions", "Place your order through WhatsApp.")}<section class="content-narrow">${faqs.map(([question, answer]) => `<div class="faq-item"><h2>${question}</h2><p>${answer}</p></div>`).join("")}<p style="margin-top:25px"><a class="button" href="contact.html">Contact us</a></p></section></main>`;
}

function returnsPage() {
  const supportLink = BUSINESS.whatsapp
    ? `<a class="text-link" href="https://wa.me/${encodeURIComponent(BUSINESS.whatsapp)}" target="_blank" rel="noopener">${escapeHtml(BUSINESS.phone || "WhatsApp customer care")}</a>`
    : BUSINESS.email
      ? `<a class="text-link" href="mailto:${escapeHtml(BUSINESS.email)}">${escapeHtml(BUSINESS.email)}</a>`
      : "our customer care team";
  return `<main>${pageHero("Here to make it right", "Returns & exchanges", "Demo policy — please confirm your real terms before taking orders.")}<article class="content-narrow"><h2>Contact us first</h2><p>If there is an issue with your order, message us within 7 days of delivery at ${supportLink}. Include your order details and a clear description of the issue.</p><h2>Condition of items</h2><p>For hygiene and quality reasons, jewellery should be unused and in its original packaging for a return or exchange request. This is demo policy text, not a confirmed business commitment.</p><h2>Refunds</h2><p>Any return, exchange or refund will be reviewed and confirmed by the store team. Confirm your final policy and applicable consumer-protection requirements before publishing.</p><a class="button button-outline" href="contact.html">Ask us about an order</a></article></main>`;
}

function privacyPage() {
  const contact = BUSINESS.email
    ? `<a class="text-link" href="mailto:${escapeHtml(BUSINESS.email)}">${escapeHtml(BUSINESS.email)}</a>`
    : `<a class="text-link" href="contact.html">our contact page</a>`;
  return `<main>${pageHero("Your details matter", "Privacy notice", "A clear notice for customers placing jewellery orders.")}<article class="content-narrow"><h2>What this website collects</h2><p>The checkout form asks for your name, phone, email, delivery address, preferred delivery time and order details. When you choose to continue to WhatsApp, those details are included in a message for you to review and send to the store.</p><h2>Card and JazzCash payments</h2><p>This website does not collect or store card numbers or JazzCash passwords. Card and JazzCash advance payments receive a 2% discount.</p><h2>Order and customer records</h2><p>When you submit checkout, order details are stored by the store so the team can manage your order. WhatsApp then opens with a message for you to review and send. Customers should not include bank or card details in the message.</p><h2>Contact</h2><p>Questions about this policy? Contact us through ${contact}.</p></article></main>`;
}

function customerOrderCards(orders) {
  return orders.length
    ? orders.map(order => `<article class="order-card"><div class="order-card-head"><div><p class="eyebrow">Order ${escapeHtml(order.id)}</p><h2>${escapeHtml(order.status)}</h2></div><strong>${money(order.payable)}</strong></div><p><strong>Preferred delivery:</strong> ${escapeHtml(order.deliveryTime)}</p><p><strong>Payment:</strong> ${escapeHtml(order.paymentLabel)}</p><div class="order-items">${(Array.isArray(order.items) ? order.items : []).map(item => `<span>${escapeHtml(item.name)}${["Rings", "Toe Rings"].includes(item.category) ? ` — Size: ${escapeHtml(item.selectedSize)}` : ""} × ${escapeHtml(item.quantity)}</span>`).join("")}</div><p class="demo-note">Placed ${escapeHtml(order.createdAt)}</p></article>`).join("")
    : `<div class="empty-state"><h2>No orders yet</h2><p>Placed orders will appear here.</p><a class="button" href="shop.html">Shop jewellery</a></div>`;
}

function ordersPage() {
  const orders = readOrders();
  const hasTrackableOrders = orders.some(order => typeof order.accessToken === "string" && order.id);
  const statusMessage = hasTrackableOrders
    ? "Checking for order status updates..."
    : orders.length
      ? "Saved order history is available on this browser. New orders will show store status updates here."
      : "";
  return `<main>${pageHero("Order history", "My orders", "View saved orders and the latest status from the store.")}<section class="content-narrow"><p class="demo-note" id="orders-sync-status" role="status">${statusMessage}</p><div id="customer-orders">${customerOrderCards(orders)}</div></section></main>`;
}

function adminLoginForm() {
  return `<form class="form-card admin-login" id="admin-login">
    <h2>Admin sign in</h2>
    <p>Sign in securely to manage ${escapeHtml(BUSINESS.name || "your store")}.</p>
    <div class="field"><label for="admin-password">Admin password</label><div class="admin-password-control"><input id="admin-password" name="password" type="password" autocomplete="current-password" required><button class="button button-outline button-small" id="admin-password-toggle" type="button" aria-controls="admin-password" aria-pressed="false" aria-label="Show password">Show</button></div></div>
    <button class="button" type="submit">Sign in</button>
    <p class="admin-message" role="status"></p>
  </form>`;
}

function adminPage() {
  return `<main>
    ${pageHero("Store management", "Product admin", isLocalAdminHost ? "Manage the store from this laptop. No password is required." : "Sign in to add products or remove them from your store.")}
    <section class="content-narrow admin-content" id="admin-content">${isLocalAdminHost ? "" : adminLoginForm()}</section>
  </main>`;
}

function adminProductCard(product) {
  const picture = product.image
    ? `<img src="${imageUrl(product.image, 180)}" alt="" data-category="${escapeHtml(product.category)}">`
    : `<div class="admin-product-placeholder">G</div>`;
  return `<article class="admin-product${product.available ? "" : " is-unavailable"}">
    ${picture}
    <div class="admin-product-copy"><h3>${escapeHtml(product.name)}</h3><p>${escapeHtml(product.category)} · ${escapeHtml(product.collection || product.category)} · ${productPriceMarkup(product)}</p><span class="admin-status">${product.available ? "Available" : "Unavailable"}${product.featured ? " · Featured" : ""}</span></div>
    <div class="admin-product-actions"><button class="button button-outline button-small" type="button" data-edit-product="${escapeHtml(product.id)}">Edit</button><button class="button button-outline button-small" type="button" data-toggle-product="${escapeHtml(product.id)}" data-available="${product.available}">${product.available ? "Hide" : "Show"}</button><button class="remove-item" type="button" data-delete-product="${escapeHtml(product.id)}">Delete</button></div>
  </article>`;
}

function setupIdentityManager(initialSettings) {
  const form = document.getElementById("identity-form");
  const fields = document.getElementById("identity-fields");
  const logoFile = document.getElementById("identity-logo-file");
  const logoPreview = document.getElementById("identity-logo-preview");
  const message = document.getElementById("identity-message");
  let savedSettings = { ...initialSettings };
  let previewObjectUrl = "";

  function showMessage(text) {
    message.textContent = text;
  }

  function renderPreview(settings, imageSource = "") {
    const image = imageSource || (settings.logo ? imageUrl(settings.logo, 200) : "");
    const mark = document.getElementById("identity-preview-mark");
    mark.textContent = settings.name ? settings.name.charAt(0) : "";
    mark.hidden = Boolean(image);
    logoPreview.src = image;
    logoPreview.hidden = !image;
    document.getElementById("identity-preview-name").textContent = settings.name || "Website name";
    document.getElementById("identity-preview-tagline").textContent = settings.tagline || "";
    document.getElementById("identity-preview-tagline").hidden = !settings.tagline;
    document.getElementById("identity-preview-details").textContent = [
      settings.phone, settings.email, settings.whatsapp, settings.address,
      settings.instagram, settings.facebook
    ].filter(Boolean).join(" · ");
  }

  function populate(settings) {
    if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
    previewObjectUrl = "";
    for (const key of ["name", "tagline", "phone", "email", "whatsapp", "address", "instagram", "facebook"]) {
      form.elements[key].value = settings[key] || "";
    }
    form.elements.logo.value = settings.logo || "";
    logoFile.value = "";
    renderPreview(settings);
  }

  function draftSettings() {
    return {
      name: form.elements.name.value,
      tagline: form.elements.tagline.value,
      phone: form.elements.phone.value,
      email: form.elements.email.value,
      whatsapp: form.elements.whatsapp.value,
      address: form.elements.address.value,
      instagram: form.elements.instagram.value,
      facebook: form.elements.facebook.value,
      logo: form.elements.logo.value
    };
  }

  function edit() {
    fields.disabled = false;
  }

  populate(savedSettings);
  document.getElementById("identity-add-new").addEventListener("click", () => {
    populate({ name: "", logo: "", phone: "", email: "", whatsapp: "", tagline: "", address: "", instagram: "", facebook: "" });
    edit();
    showMessage("Enter the new website identity and save when ready.");
  });
  document.getElementById("identity-edit").addEventListener("click", edit);
  document.getElementById("identity-replace-logo").addEventListener("click", () => {
    edit();
    logoFile.click();
  });
  document.getElementById("identity-remove-logo").addEventListener("click", () => {
    edit();
    form.elements.logo.value = "";
    logoFile.value = "";
    if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
    previewObjectUrl = "";
    renderPreview(draftSettings());
    showMessage("Logo removed from the draft. Save changes to publish.");
  });
  document.getElementById("identity-cancel").addEventListener("click", () => {
    populate(savedSettings);
    fields.disabled = true;
    showMessage("Changes cancelled.");
  });
  document.getElementById("identity-preview-changes").addEventListener("click", () => {
    const preview = draftSettings();
    renderPreview(preview, previewObjectUrl);
    showMessage("Preview only; changes are not published until saved.");
  });
  document.getElementById("identity-reset").addEventListener("click", async () => {
    try {
      const result = await adminRequest("/api/admin/settings");
      savedSettings = result.settings;
      populate(savedSettings);
      fields.disabled = true;
      showMessage("Loaded the previously saved website identity.");
    } catch (error) {
      showMessage(error.message);
    }
  });
  logoFile.addEventListener("change", () => {
    const file = logoFile.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      logoFile.value = "";
      showMessage("Logo image must be 5 MB or smaller.");
      return;
    }
    if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
    previewObjectUrl = URL.createObjectURL(file);
    renderPreview(draftSettings(), previewObjectUrl);
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const settings = draftSettings();
    try {
      const file = logoFile.files[0];
      if (file) {
        const upload = await adminRequest("/api/admin/uploads", {
          method: "POST",
          headers: { "Content-Type": file.type },
          body: file
        });
        settings.logo = upload.image;
      }
      const result = await adminRequest("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings)
      });
      savedSettings = result.settings;
      updateRenderedBusinessIdentity(savedSettings, true);
      populate(savedSettings);
      fields.disabled = true;
      showMessage("Website identity saved and published.");
    } catch (error) {
      showMessage(error.message);
    }
  });
}

function renderAdminPanel(dashboard) {
  const content = document.getElementById("admin-content");
  const availableCount = dashboard.products.filter(product => product.available).length;
  const collectionOptions = dashboard.collections.map(collection => `<option value="${escapeHtml(collection.name)}">${escapeHtml(collection.name)}</option>`).join("");
  const categoryOptions = dashboard.categories.map(category => `<option value="${escapeHtml(category.name)}">${escapeHtml(category.name)}</option>`).join("");
  const recentOrders = (dashboard.recentOrders || dashboard.orders.slice(0, 5)).map(order =>
    `<article class="admin-recent-order"><strong>${escapeHtml(order.id)}</strong><span>${escapeHtml(order.customer.name)}</span><span>${escapeHtml(order.status)}</span><strong>${money(order.payable)}</strong></article>`
  ).join("");
  const orderCards = dashboard.orders.length ? dashboard.orders.map(order => `<article class="admin-order">
    <div class="admin-order-head"><div><p class="eyebrow">${escapeHtml(order.id)}</p><h3>${escapeHtml(order.customer.name)}</h3></div><strong>${money(order.payable)}</strong></div>
    <p>${escapeHtml(order.customer.phone)} · <a href="mailto:${escapeHtml(order.customer.email)}">${escapeHtml(order.customer.email)}</a></p>
    <p>${escapeHtml(order.customer.address)}, ${escapeHtml(order.customer.city)}</p>
    <div class="admin-order-items">${order.items.map(item => `<span>${escapeHtml(item.name)} × ${item.quantity} — ${money(item.price * item.quantity)}</span>`).join("")}</div>
    <label class="admin-order-status">Status <select data-order-status="${escapeHtml(order.id)}">${["Order placed", "Pending", "Confirmed", "Processing", "Dispatched", "Shipped", "Delivered", "Completed", "Cancelled"].map(status => `<option${order.status === status ? " selected" : ""}>${status}</option>`).join("")}</select></label>
    <button class="remove-item" type="button" data-delete-order="${escapeHtml(order.id)}">Delete order</button>
  </article>`).join("") : `<p>No customer orders have been placed yet.</p>`;
  content.innerHTML = `<div class="admin-toolbar"><p>Store dashboard</p>${isLocalAdminHost ? "" : '<button class="button button-outline button-small" id="admin-sign-out" type="button">Logout</button>'}</div>
    <nav class="admin-quick-actions" aria-label="Dashboard quick actions"><a class="button button-small" href="#admin-product-form">Add product</a><a class="button button-outline button-small" href="#admin-orders-section">View orders</a><a class="button button-outline button-small" href="#website-identity">Website identity</a></nav>
    <div class="admin-stats"><article><span>Available products</span><strong>${availableCount}</strong></article><article><span>Total products</span><strong>${dashboard.products.length}</strong></article><article><span>Total orders</span><strong>${dashboard.totalOrders}</strong></article><article><span>Pending orders</span><strong>${dashboard.pendingOrders || 0}</strong></article><article><span>Completed orders</span><strong>${dashboard.completedOrders || 0}</strong></article></div>
    <section class="admin-section admin-recent-orders"><h2>Recent orders</h2>${recentOrders || "<p>No recent orders.</p>"}</section>
    <section class="admin-section admin-identity-section" id="website-identity"><h2>Website identity &amp; contact</h2>
      <div class="identity-preview" id="identity-preview" aria-live="polite"><span class="brand-mark" id="identity-preview-mark">${brandMarkContent()}</span><div><strong id="identity-preview-name">${escapeHtml(BUSINESS.name)}</strong><p id="identity-preview-tagline">${escapeHtml(BUSINESS.tagline)}</p><small id="identity-preview-details"></small></div></div>
      <form class="form-card admin-form" id="identity-form">
        <input type="hidden" name="logo" value="${escapeHtml(dashboard.settings.logo)}">
        <fieldset id="identity-fields" disabled><div class="form-grid">
          <div class="field"><label for="identity-name">Website name</label><input id="identity-name" name="name" maxlength="100"></div>
          <div class="field"><label for="identity-tagline">Tagline</label><input id="identity-tagline" name="tagline" maxlength="180"></div>
          <div class="field"><label for="identity-phone">Business phone</label><input id="identity-phone" name="phone" type="tel" maxlength="40"></div>
          <div class="field"><label for="identity-email">Business email</label><input id="identity-email" name="email" type="email" maxlength="254"></div>
          <div class="field"><label for="identity-whatsapp">WhatsApp number</label><input id="identity-whatsapp" name="whatsapp" type="tel" maxlength="40" placeholder="Country code + number"></div>
          <div class="field"><label for="identity-address">Business address</label><input id="identity-address" name="address" maxlength="300"></div>
          <div class="field"><label for="identity-instagram">Instagram URL</label><input id="identity-instagram" name="instagram" type="url" maxlength="300" placeholder="https://..."></div>
          <div class="field"><label for="identity-facebook">Facebook URL</label><input id="identity-facebook" name="facebook" type="url" maxlength="300" placeholder="https://..."></div>
          <div class="field field-full"><label for="identity-logo-file">Website logo (JPG, PNG or WebP; maximum 5 MB)</label><input id="identity-logo-file" name="logoFile" type="file" accept="image/jpeg,image/png,image/webp"><img id="identity-logo-preview" class="identity-logo-preview" alt="Website logo preview" hidden></div>
        </div></fieldset>
        <div class="identity-actions"><button class="button button-outline button-small" id="identity-add-new" type="button">Add New</button><button class="button button-outline button-small" id="identity-edit" type="button">Edit</button><button class="button button-outline button-small" id="identity-replace-logo" type="button">Replace Logo</button><button class="button button-outline button-small" id="identity-remove-logo" type="button">Remove Logo</button><button class="button button-small" id="identity-save" type="submit">Save Changes</button><button class="button button-outline button-small" id="identity-cancel" type="button">Cancel Changes</button><button class="button button-outline button-small" id="identity-preview-changes" type="button">Preview Changes</button><button class="button button-outline button-small" id="identity-reset" type="button">Reset to Previously Saved Settings</button></div>
        <p class="admin-message" id="identity-message" role="status"></p>
      </form>
    </section>
    <div class="admin-columns">
      <section class="admin-section"><h2>Add / edit product</h2><form class="form-card admin-form" id="admin-product-form"><input type="hidden" name="id"><input type="hidden" name="existingImage">
        <div class="form-grid">
          <div class="field"><label for="admin-name">Product name *</label><input id="admin-name" name="name" maxlength="80" required></div>
          <div class="field"><label for="admin-category">Category *</label><select id="admin-category" name="category" required>${categoryOptions}</select></div>
          <div class="field"><label for="admin-collection">Collection *</label><select id="admin-collection" name="collection" required>${collectionOptions}</select></div>
          <div class="field"><label for="admin-price">Sale price (Rs.) *</label><input id="admin-price" name="price" type="number" min="1" max="1000000" step="1" value="1100" required></div>
          <div class="field"><label for="admin-original-price">Old price (Rs., optional)</label><input id="admin-original-price" name="originalPrice" type="number" min="1" max="1000000" step="1" value="1200"><small>Shown crossed out beside the sale price.</small></div>
          <div class="field"><label for="admin-badge">Badge</label><input id="admin-badge" name="badge" maxlength="30" placeholder="e.g. NEW"></div>
          <div class="field"><label for="admin-available">Availability</label><select id="admin-available" name="available"><option value="true">Available</option><option value="false">Unavailable</option></select></div>
          <label class="field field-full admin-featured-field"><span><input type="checkbox" name="featured" value="true"> Feature this product on the storefront</span></label>
          <div class="field field-full"><label for="admin-description">Description *</label><textarea id="admin-description" name="description" maxlength="500" required></textarea></div>
          <div class="field field-full"><label for="admin-image-file">Product picture</label><input id="admin-image-file" name="imageFile" type="file" accept="image/jpeg,image/png,image/webp"><img id="admin-product-image-preview" class="identity-logo-preview" alt="Product image preview" hidden><button class="button button-outline button-small" id="admin-remove-product-image" type="button" hidden>Remove image</button><small>JPG, PNG, WebP; maximum 5 MB. Choose a file to preview and replace the image.</small></div>
        </div><button class="button" type="submit">Save product</button><button class="button button-outline" id="admin-cancel-edit" type="button" hidden>Cancel edit</button><p class="admin-message" role="status"></p>
      </form></section>
      <section class="admin-section"><h2>Manage categories</h2><form class="admin-inline-form" id="admin-category-form"><input type="hidden" name="originalName"><label class="sr-only" for="admin-new-category">Category name</label><input id="admin-new-category" name="name" maxlength="60" placeholder="Category name" required><input name="description" maxlength="240" placeholder="Description (optional)"><button class="button button-small" type="submit">Add</button><button class="button button-outline button-small admin-cancel-inline" type="button" hidden>Cancel</button></form><div class="admin-tag-list">${dashboard.categories.map(category => `<div class="admin-tag"><span>${escapeHtml(category.name)}</span><button type="button" data-edit-category="${escapeHtml(category.name)}" aria-label="Edit ${escapeHtml(category.name)}">Edit</button><button type="button" data-delete-category="${escapeHtml(category.name)}" aria-label="Delete ${escapeHtml(category.name)}">×</button></div>`).join("")}</div></section>
      <section class="admin-section"><h2>Manage collections</h2><form class="admin-inline-form admin-collection-form" id="admin-collection-form"><input type="hidden" name="originalName"><label class="sr-only" for="admin-new-collection">Collection name</label><input id="admin-new-collection" name="name" maxlength="60" placeholder="Collection name" required><input name="description" maxlength="240" placeholder="Short description (optional)"><input name="imageFile" type="file" accept="image/jpeg,image/png,image/webp" aria-label="Collection picture"><button class="button button-small" type="submit">Add</button><button class="button button-outline button-small admin-cancel-inline" type="button" hidden>Cancel</button></form><div class="admin-tag-list">${dashboard.collections.map(collection => `<div class="admin-tag"><span>${escapeHtml(collection.name)}</span><button type="button" data-edit-collection="${escapeHtml(collection.name)}" aria-label="Edit ${escapeHtml(collection.name)}">Edit</button><button type="button" data-delete-collection="${escapeHtml(collection.name)}" aria-label="Delete ${escapeHtml(collection.name)}">×</button></div>`).join("")}</div></section>
      <section class="admin-section admin-orders-section" id="admin-orders-section"><h2>Manage orders <span class="admin-count">${dashboard.totalOrders}</span></h2>${orderCards}</section>
    </div>
    <section class="admin-inventory"><h2>Manage products <span class="admin-count">${dashboard.products.length}</span></h2>${dashboard.products.length ? dashboard.products.map(adminProductCard).join("") : `<p>No products yet. Add one above.</p>`}</section>`;

  updateRenderedBusinessIdentity(dashboard.settings);
  setupIdentityManager(dashboard.settings);

  const signOutButton = document.getElementById("admin-sign-out");
  if (signOutButton) signOutButton.addEventListener("click", async () => {
    try {
      await adminRequest("/api/auth/logout", { method: "POST" });
      content.innerHTML = adminLoginForm();
      bindAdminLogin();
    } catch (error) {
      showAdminMessage(error.message);
    }
  });

  const productForm = document.getElementById("admin-product-form");
  const productImagePreview = document.getElementById("admin-product-image-preview");
  const productImageFile = document.getElementById("admin-image-file");
  const removeProductImage = document.getElementById("admin-remove-product-image");
  let productPreviewObjectUrl = "";
  function showProductImagePreview(source) {
    productImagePreview.src = source;
    productImagePreview.hidden = !source;
    removeProductImage.hidden = !source;
  }
  productImageFile.addEventListener("change", () => {
    const file = productImageFile.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      productImageFile.value = "";
      showAdminMessage("Image must be 5 MB or smaller.");
      return;
    }
    if (productPreviewObjectUrl) URL.revokeObjectURL(productPreviewObjectUrl);
    productPreviewObjectUrl = URL.createObjectURL(file);
    showProductImagePreview(productPreviewObjectUrl);
  });
  removeProductImage.addEventListener("click", () => {
    productForm.elements.existingImage.value = "";
    productImageFile.value = "";
    if (productPreviewObjectUrl) URL.revokeObjectURL(productPreviewObjectUrl);
    productPreviewObjectUrl = "";
    showProductImagePreview("");
  });
  document.getElementById("admin-cancel-edit").addEventListener("click", () => productForm.reset());
  document.querySelectorAll("[data-edit-product]").forEach(button => button.addEventListener("click", () => {
    const product = dashboard.products.find(item => item.id === button.dataset.editProduct);
    if (!product) return;
    for (const [key, value] of Object.entries({
      id: product.id,
      existingImage: product.image,
      name: product.name,
      category: product.category,
      collection: product.collection || product.category,
      price: product.price,
      originalPrice: product.originalPrice || "",
      badge: product.badge,
      available: String(product.available),
      description: product.description
    })) {
      if (productForm.elements[key]) productForm.elements[key].value = value;
    }
    productForm.elements.featured.checked = product.featured === true;
    showProductImagePreview(product.image ? imageUrl(product.image, 320) : "");
    document.getElementById("admin-cancel-edit").hidden = false;
    productForm.scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  productForm.addEventListener("reset", () => {
    window.setTimeout(() => {
      document.getElementById("admin-cancel-edit").hidden = true;
      productForm.elements.existingImage.value = "";
      if (productPreviewObjectUrl) URL.revokeObjectURL(productPreviewObjectUrl);
      productPreviewObjectUrl = "";
      showProductImagePreview("");
    }, 0);
  });
  productForm.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(productForm);
    const id = data.get("id");
    const category = data.get("category");
    const product = Object.fromEntries([...data.entries()].filter(([key]) => !["imageFile", "id", "existingImage"].includes(key)));
    product.price = Number(product.price);
    product.originalPrice = data.get("originalPrice") ? Number(data.get("originalPrice")) : null;
    product.available = product.available === "true";
    product.featured = data.get("featured") === "true";
    product.image = data.get("existingImage") || "";
    try {
      const imageFile = data.get("imageFile");
      if (imageFile && imageFile.size) {
        if (imageFile.size > 5 * 1024 * 1024) throw new Error("Image must be 5 MB or smaller.");
        const upload = await adminRequest("/api/admin/uploads", { method: "POST", headers: { "Content-Type": imageFile.type }, body: imageFile });
        product.image = upload.image;
      }
      await adminRequest(id ? `/api/admin/products/${encodeURIComponent(id)}` : "/api/admin/products", {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
      });
      await refreshAdminDashboard();
    } catch (error) {
      showAdminMessage(error.message);
    }
  });

  document.querySelectorAll("[data-toggle-product]").forEach(button => button.addEventListener("click", async () => {
    try {
      await adminRequest(`/api/admin/products/${encodeURIComponent(button.dataset.toggleProduct)}/availability`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ available: button.dataset.available !== "true" })
      });
      await refreshAdminDashboard();
    } catch (error) {
      showAdminMessage(error.message);
    }
  }));
  document.querySelectorAll("[data-delete-product]").forEach(button => button.addEventListener("click", async () => {
    if (!window.confirm("Permanently delete this product?")) return;
    try {
      await adminRequest(`/api/admin/products/${encodeURIComponent(button.dataset.deleteProduct)}`, { method: "DELETE" });
      await refreshAdminDashboard();
    } catch (error) {
      showAdminMessage(error.message);
    }
  }));

  document.getElementById("admin-category-form").addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const originalName = data.get("originalName");
    try {
      await adminRequest(originalName
        ? `/api/admin/categories/${encodeURIComponent(originalName)}`
        : "/api/admin/categories", {
        method: originalName ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), description: data.get("description") })
      });
      await refreshAdminDashboard();
    } catch (error) {
      showAdminMessage(error.message);
    }
  });
  const categoryForm = document.getElementById("admin-category-form");
  categoryForm.querySelector(".admin-cancel-inline").addEventListener("click", () => categoryForm.reset());
  categoryForm.addEventListener("reset", () => {
    window.setTimeout(() => {
      categoryForm.querySelector(".admin-cancel-inline").hidden = true;
      categoryForm.querySelector('[type="submit"]').textContent = "Add";
    }, 0);
  });
  document.querySelectorAll("[data-edit-category]").forEach(button => button.addEventListener("click", () => {
    const category = dashboard.categories.find(item => item.name === button.dataset.editCategory);
    if (!category) return;
    categoryForm.elements.originalName.value = category.name;
    categoryForm.elements.name.value = category.name;
    categoryForm.elements.description.value = category.description || "";
    categoryForm.querySelector('[type="submit"]').textContent = "Save";
    categoryForm.querySelector(".admin-cancel-inline").hidden = false;
  }));
  document.querySelectorAll("[data-delete-category]").forEach(button => button.addEventListener("click", async () => {
    if (!window.confirm(`Delete category "${button.dataset.deleteCategory}"?`)) return;
    try {
      await adminRequest(`/api/admin/categories/${encodeURIComponent(button.dataset.deleteCategory)}`, { method: "DELETE" });
      await refreshAdminDashboard();
    } catch (error) {
      showAdminMessage(error.message);
    }
  }));

  document.getElementById("admin-collection-form").addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const originalName = data.get("originalName");
    try {
      let image = "";
      const imageFile = data.get("imageFile");
      if (imageFile && imageFile.size) {
        if (imageFile.size > 5 * 1024 * 1024) throw new Error("Image must be 5 MB or smaller.");
        const upload = await adminRequest("/api/admin/uploads", {
          method: "POST",
          headers: { "Content-Type": imageFile.type },
          body: imageFile
        });
        image = upload.image;
      }
      await adminRequest(originalName
        ? `/api/admin/collections/${encodeURIComponent(originalName)}`
        : "/api/admin/collections", {
        method: originalName ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), description: data.get("description"), image })
      });
      await refreshAdminDashboard();
    } catch (error) {
      showAdminMessage(error.message);
    }
  });
  const collectionForm = document.getElementById("admin-collection-form");
  collectionForm.querySelector(".admin-cancel-inline").addEventListener("click", () => collectionForm.reset());
  collectionForm.addEventListener("reset", () => {
    window.setTimeout(() => {
      collectionForm.querySelector(".admin-cancel-inline").hidden = true;
      collectionForm.querySelector('[type="submit"]').textContent = "Add";
    }, 0);
  });
  document.querySelectorAll("[data-edit-collection]").forEach(button => button.addEventListener("click", () => {
    const collection = dashboard.collections.find(item => item.name === button.dataset.editCollection);
    if (!collection) return;
    collectionForm.elements.originalName.value = collection.name;
    collectionForm.elements.name.value = collection.name;
    collectionForm.elements.description.value = collection.description || "";
    collectionForm.querySelector('[type="submit"]').textContent = "Save";
    collectionForm.querySelector(".admin-cancel-inline").hidden = false;
  }));
  document.querySelectorAll("[data-delete-collection]").forEach(button => button.addEventListener("click", async () => {
    if (!window.confirm(`Delete collection "${button.dataset.deleteCollection}"?`)) return;
    try {
      await adminRequest(`/api/admin/collections/${encodeURIComponent(button.dataset.deleteCollection)}`, { method: "DELETE" });
      await refreshAdminDashboard();
    } catch (error) {
      showAdminMessage(error.message);
    }
  }));
  document.querySelectorAll("[data-order-status]").forEach(select => select.addEventListener("change", async () => {
    try {
      await adminRequest(`/api/admin/orders/${encodeURIComponent(select.dataset.orderStatus)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: select.value })
      });
    } catch (error) {
      showAdminMessage(error.message);
    }
  }));
  document.querySelectorAll("[data-delete-order]").forEach(button => button.addEventListener("click", async () => {
    if (!window.confirm(`Delete order "${button.dataset.deleteOrder}"? This cannot be undone.`)) return;
    try {
      await adminRequest(`/api/admin/orders/${encodeURIComponent(button.dataset.deleteOrder)}`, { method: "DELETE" });
      await refreshAdminDashboard();
    } catch (error) {
      showAdminMessage(error.message);
    }
  }));
}

async function adminRequest(url, options = {}) {
  let response;
  try {
    response = await apiFetch(url, options);
  } catch (error) {
    console.error("Could not connect to the admin API.", error);
    throw new Error("Cannot reach the server. Start it with `npm start`, then open http://localhost:3000/admin.html.");
  }
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    if (!API_BASE_URL && location.hostname.endsWith(".github.io")) {
      throw new Error("The admin API is not connected. GitHub Pages only hosts static files; deploy the Node.js backend, then set API_BASE_URL and FRONTEND_ORIGINS. See README.md for setup.");
    }
    throw new Error("The API URL is not responding with JSON. Start `npm start` and open the admin page from http://localhost:3000, or check the configured API URL.");
  }
  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an invalid response.");
  }
  if (!response.ok) {
    if (response.status === 401 && result.error === "Admin login required.") {
      throw new Error("Your admin session has expired. Please sign in again.");
    }
    throw new Error(result.error || "Admin request failed.");
  }
  return result;
}

async function refreshAdminDashboard() {
  const dashboard = await adminRequest("/api/admin/dashboard");
  renderAdminPanel(dashboard);
}

function bindAdminLogin() {
  const form = document.getElementById("admin-login");
  if (!form) return;
  const password = form.elements.password;
  const passwordToggle = document.getElementById("admin-password-toggle");
  passwordToggle.addEventListener("click", () => {
    const showingPassword = password.type === "password";
    password.type = showingPassword ? "text" : "password";
    passwordToggle.textContent = showingPassword ? "Hide" : "Show";
    passwordToggle.setAttribute("aria-pressed", String(showingPassword));
    passwordToggle.setAttribute("aria-label", `${showingPassword ? "Hide" : "Show"} password`);
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const password = new FormData(form).get("password");
    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = "Signing in...";
    showAdminMessage("Checking credentials...");
    try {
      await adminRequest("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      showAdminMessage("Loading dashboard...");
      const dashboard = await adminRequest("/api/admin/bootstrap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ products: defaultProducts })
      });
      renderAdminPanel(dashboard);
    } catch (error) {
      showAdminMessage(error.message);
    } finally {
      if (form.isConnected) {
        submitButton.disabled = false;
        submitButton.textContent = "Sign in";
      }
    }
  });
}

function showAdminMessage(message) {
  const output = document.querySelector(".admin-message");
  if (output) output.textContent = message;
  else showToast(message);
}

async function refreshCustomerOrders() {
  const orders = readOrders();
  if (!orders.some(order => typeof order.accessToken === "string" && order.id)) return;

  let failures = 0;
  const refreshedOrders = await Promise.all(orders.map(async order => {
    if (typeof order.accessToken !== "string" || !order.id) return order;
    try {
      const response = await apiFetch(`/api/orders/${encodeURIComponent(order.id)}`, {
        headers: { "X-Order-Access-Token": order.accessToken }
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Order status could not be refreshed.");
      return { ...result.order, accessToken: order.accessToken };
    } catch (error) {
      console.error(`Could not refresh order ${order.id}.`, error);
      failures += 1;
      return order;
    }
  }));
  localStorage.setItem("noor-jewellery-orders", JSON.stringify(refreshedOrders));
  document.getElementById("customer-orders").innerHTML = customerOrderCards(refreshedOrders);
  const status = document.getElementById("orders-sync-status");
  status.textContent = failures
    ? "Some order statuses could not be refreshed. Showing the saved order details."
    : "Order statuses are up to date.";
}

async function initialize() {
  if (!isStaticGitHubStore) {
    try {
      const response = await apiFetch("/api/settings");
      if (!response.ok) throw new Error("The website identity could not be loaded.");
      const result = await response.json();
      updateRenderedBusinessIdentity(result.settings);
    } catch (error) {
      console.error("Could not load saved website identity; using the built-in defaults.", error);
    }
  }

  if (page !== "admin" && !isStaticGitHubStore) {
    try {
      const response = await apiFetch("/api/products");
      if (!response.ok) throw new Error("The product catalog could not be loaded.");
      const store = await response.json();
      const overrides = new Map(store.products.map(product => [product.id, product]));
      const removedIds = store.removedIds || [];
      products = [
        ...defaultProducts.filter(product => !removedIds.includes(product.id)).map(product => overrides.get(product.id) || product),
        ...store.products.filter(product => !defaultProducts.some(defaultProduct => defaultProduct.id === product.id))
      ];
      if (store.categories.length) productCategories = store.categories;
      if (store.collections.length) productCollections = store.collections;
    } catch (error) {
      console.error("Could not load saved products; showing the built-in catalog.", error);
    }
  }

const renderers = { home: homePage, shop: shopPage, collections: collectionsPage, product: productPage, cart: cartPage, checkout: checkoutPage, about: aboutPage, contact: contactPage, delivery: deliveryPage, faq: faqPage, returns: returnsPage, privacy: privacyPage, orders: ordersPage };
renderers.admin = adminPage;
app.innerHTML = `${header()}${(renderers[page] || homePage)()}${footer()}`;
updateCartCount();
updateRenderedBusinessIdentity(BUSINESS);
if (page === "orders") await refreshCustomerOrders();
window.addEventListener("storage", event => {
  if (event.key === "noor-identity-updated") window.location.reload();
});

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

document.getElementById("checkout-form")?.addEventListener("submit", async event => {
  event.preventDefault();
  const rows = cartRows();
  if (!rows.length) {
    showToast("Your bag is empty. Add a piece before placing an order.");
    return;
  }
  const whatsappWindow = window.open("about:blank", "_blank");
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
  const orderRequest = {
    items: rows,
    payment,
    deliveryTime: form.get("deliveryTime"),
    customer: {
      name: form.get("name"),
      phone: form.get("phone"),
      email: form.get("email"),
      address: form.get("address"),
      city: form.get("city"),
      postal: form.get("postal") || "Not provided",
      notes: form.get("notes") || "None"
    }
  };
  let order;
  try {
    const response = await apiFetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderRequest)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Order could not be saved.");
    order = result.order;
  } catch (error) {
    console.error("Could not save the order to the store.", error);
    order = {
      ...orderRequest,
      id: makeOrderId(),
      status: "Not saved to store",
      subtotal,
      advance,
      payable,
      paymentLabel,
      createdAt: new Intl.DateTimeFormat("en-PK", { dateStyle: "medium", timeStyle: "short" }).format(new Date())
    };
  }
  const message = [
    `New order request — ${BUSINESS.name}`,
    `Order ID: ${order.id}`,
    ...(order.items || rows).map(item => `• ${item.name}${["Rings", "Toe Rings"].includes(item.category) ? ` — Size: ${item.selectedSize}` : ""} × ${item.quantity} — ${money(item.price * item.quantity)}`),
    `Subtotal: ${money(order.subtotal ?? subtotal)}`,
    (order.advance ?? advance) ? `Advance payment discount (2%): - ${money(order.advance ?? advance)}` : "Advance payment discount: Not applicable",
    `Payable: ${money(order.payable ?? payable)}`,
    `Payment method: ${order.paymentLabel || paymentLabel}`,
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
  if (BUSINESS.whatsapp) {
    const whatsappUrl = `https://wa.me/${encodeURIComponent(BUSINESS.whatsapp)}?text=${encodeURIComponent(message)}`;
    if (whatsappWindow) {
      whatsappWindow.location.href = whatsappUrl;
    } else {
      const link = document.createElement("a");
      link.href = whatsappUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.click();
    }
  } else if (whatsappWindow) {
    whatsappWindow.close();
  }
  if (order.status === "Not saved to store") {
    showToast(BUSINESS.whatsapp
      ? `WhatsApp opened, but the order was not saved. Check your connection. Order ${order.id}.`
      : `Order was not saved and WhatsApp is not configured. Please contact the store.`);
  } else {
    saveOrder(order);
    showToast(BUSINESS.whatsapp
      ? `Order saved. WhatsApp opened; press Send to place order ${order.id}.`
      : `Order saved, but WhatsApp is not configured. Contact the store about order ${order.id}.`);
  }
});

document.querySelectorAll(".newsletter-form").forEach(form => form.addEventListener("submit", event => {
  event.preventDefault();
  showToast("Newsletter signup will be available when the store is connected to a service.");
}));

if (page === "admin") {
  bindAdminLogin();
  try {
    const sessionState = await adminRequest("/api/auth/session");
    if (sessionState.authenticated) {
      const dashboard = await adminRequest("/api/admin/dashboard");
      renderAdminPanel(dashboard);
    }
  } catch (error) {
    console.error("Could not check the admin session.", error);
    showAdminMessage(error.message);
  }
}
}

initialize();
