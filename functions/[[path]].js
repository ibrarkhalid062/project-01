const SESSION_COOKIE = "noor.sid";
const SESSION_MAX_AGE = 8 * 60 * 60;
const ORDER_STATUSES = [
  "Order placed", "Pending", "Confirmed", "Processing", "Dispatched",
  "Shipped", "Delivered", "Completed", "Cancelled"
];
const DEFAULT_SETTINGS = {
  name: "Noor Jewellery",
  logo: "",
  phone: "+92 304 5172547",
  email: "atyaquiz@gmail.com",
  whatsapp: "923045172547",
  tagline: "Jewellery for the everyday moments and all the ones worth celebrating. Thoughtfully chosen, made to be yours.",
  address: "",
  instagram: "",
  facebook: ""
};
const textEncoder = new TextEncoder();

class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8",
      ...extraHeaders
    }
  });
}

function now() {
  return new Date().toISOString();
}

function secureEqual(left, right) {
  const a = textEncoder.encode(String(left));
  const b = textEncoder.encode(String(right));
  let difference = a.length ^ b.length;
  for (let index = 0; index < Math.max(a.length, b.length); index += 1) {
    difference |= (a[index] || 0) ^ (b[index] || 0);
  }
  return difference === 0;
}

function randomBytes(length) {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return bytes;
}

function hex(bytes) {
  return [...bytes].map(value => value.toString(16).padStart(2, "0")).join("");
}

function base64Url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sha256(value) {
  const bytes = typeof value === "string" ? textEncoder.encode(value) : value;
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)));
}

function isTrustedOrigin(request, env) {
  const origin = request.headers.get("Origin");
  if (!origin) return true;
  const allowed = (env.FRONTEND_ORIGINS || "")
    .split(",")
    .map(value => value.trim())
    .filter(Boolean);
  return origin === new URL(request.url).origin || allowed.includes(origin);
}

function cookieValue(request, name) {
  const cookies = request.headers.get("Cookie") || "";
  for (const item of cookies.split(";")) {
    const [key, ...value] = item.trim().split("=");
    if (key === name) return value.join("=");
  }
  return "";
}

function sessionCookie(request, token, maxAge = SESSION_MAX_AGE) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${SESSION_COOKIE}=${token}; Path=/; HttpOnly${secure}; SameSite=Lax; Max-Age=${maxAge}`;
}

async function getAdminSession(request, env) {
  const token = cookieValue(request, SESSION_COOKIE);
  if (!token || !/^[A-Za-z0-9_-]{43}$/.test(token)) return null;
  const tokenHash = await sha256(token);
  const row = await env.DB.prepare(
    "SELECT sid_hash, expire FROM sessions WHERE sid_hash = ? AND expire > ?"
  ).bind(tokenHash, Date.now()).first();
  return row ? { tokenHash, expire: row.expire } : null;
}

async function requireAdmin(request, env) {
  if (!await getAdminSession(request, env)) {
    throw new ApiError(401, "Admin login required.");
  }
}

async function readJson(request) {
  const declaredLength = Number(request.headers.get("Content-Length") || 0);
  if (declaredLength > 256 * 1024) throw new ApiError(413, "Request exceeds the allowed size.");
  let bytes;
  try {
    bytes = await request.arrayBuffer();
  } catch {
    throw new ApiError(400, "Invalid request body.");
  }
  if (bytes.byteLength > 256 * 1024) throw new ApiError(413, "Request exceeds the allowed size.");
  try {
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new ApiError(400, "Invalid JSON request body.");
  }
}

function text(value, maximum, field) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > maximum) {
    throw new ApiError(400, `${field} is required and must be no more than ${maximum} characters.`);
  }
  return value.trim();
}

function optionalText(value, maximum, field) {
  if (value === undefined || value === null || value === "") return "";
  if (typeof value !== "string" || value.trim().length > maximum) {
    throw new ApiError(400, `${field} must be no more than ${maximum} characters.`);
  }
  return value.trim();
}

function objectInput(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new ApiError(400, "Invalid request body.");
  }
  return input;
}

function secureWebsiteUrl(value, field) {
  const input = optionalText(value, 300, field);
  if (!input) return "";
  let url;
  try {
    url = new URL(input);
  } catch {
    throw new ApiError(400, `${field} must be a valid HTTPS URL.`);
  }
  if (url.protocol !== "https:" || url.username || url.password) {
    throw new ApiError(400, `${field} must be a valid HTTPS URL without embedded credentials.`);
  }
  return url.toString();
}

function validateWebsiteSettings(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new ApiError(400, "Invalid website settings.");
  }
  const name = optionalText(input.name, 100, "Website name");
  const logo = optionalText(input.logo, 180, "Logo");
  const phone = optionalText(input.phone, 40, "Phone number");
  const email = optionalText(input.email, 254, "Email address");
  const whatsappInput = optionalText(input.whatsapp, 40, "WhatsApp number");
  const whatsapp = whatsappInput.replace(/\D/g, "");
  const tagline = optionalText(input.tagline, 180, "Tagline");
  const address = optionalText(input.address, 300, "Business address");
  if (phone && !/^\+?[\d ()-]{5,32}$/.test(phone)) throw new ApiError(400, "Enter a valid phone number.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ApiError(400, "Enter a valid email address.");
  if (whatsappInput && (whatsapp.length < 8 || whatsapp.length > 15)) {
    throw new ApiError(400, "WhatsApp number must contain 8 to 15 digits.");
  }
  if (logo && !/^\/uploads\/[a-f0-9]{32}\.(jpg|png|webp)$/.test(logo)) {
    throw new ApiError(400, "Upload a valid website logo image.");
  }
  return {
    name,
    logo,
    phone,
    email,
    whatsapp,
    tagline,
    address,
    instagram: secureWebsiteUrl(input.instagram, "Instagram link"),
    facebook: secureWebsiteUrl(input.facebook, "Facebook link")
  };
}

async function getWebsiteSettings(env) {
  const row = await env.DB.prepare(
    "SELECT value FROM app_metadata WHERE key = 'website_settings'"
  ).first();
  if (!row) return { ...DEFAULT_SETTINGS };
  return { ...DEFAULT_SETTINGS, ...JSON.parse(row.value) };
}

async function saveWebsiteSettings(env, settings) {
  await env.DB.prepare(`
    INSERT INTO app_metadata (key, value) VALUES ('website_settings', ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value
  `).bind(JSON.stringify(settings)).run();
}

function decodeImage(contentType, bytes) {
  if (contentType === "image/jpeg") {
    return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (contentType === "image/png") {
    return bytes.length >= 8
      && [137, 80, 78, 71, 13, 10, 26, 10].every((value, index) => bytes[index] === value);
  }
  if (contentType === "image/webp") {
    return bytes.length >= 12
      && String.fromCharCode(...bytes.slice(0, 4)) === "RIFF"
      && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
  }
  return false;
}

async function uploadImage(request, env) {
  const contentType = request.headers.get("Content-Type") || "";
  if (!["image/jpeg", "image/png", "image/webp"].includes(contentType)) {
    throw new ApiError(400, "Upload a JPG, PNG, or WebP image.");
  }
  const declaredLength = Number(request.headers.get("Content-Length") || 0);
  if (declaredLength > 5 * 1024 * 1024) throw new ApiError(413, "Image must be 5 MB or smaller.");
  const bytes = new Uint8Array(await request.arrayBuffer());
  if (!bytes.length || bytes.length > 5 * 1024 * 1024 || !decodeImage(contentType, bytes)) {
    throw new ApiError(400, "The uploaded file is not a valid JPG, PNG, or WebP image.");
  }
  const extension = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[contentType];
  const filename = `${hex(randomBytes(16))}.${extension}`;
  await env.IMAGE_BUCKET.put(filename, bytes, { httpMetadata: { contentType } });
  return { image: `/uploads/${filename}` };
}

async function serveUpload(request, env, pathname) {
  if (request.method !== "GET") return json({ error: "Method not allowed." }, 405);
  const filename = pathname.slice("/uploads/".length);
  if (!/^[a-f0-9]{32}\.(jpg|png|webp)$/.test(filename)) {
    return json({ error: "Image not found." }, 404);
  }
  const object = await env.IMAGE_BUCKET.get(filename);
  if (!object) return json({ error: "Image not found." }, 404);
  return new Response(object.body, {
    headers: {
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Type": object.httpMetadata?.contentType || "application/octet-stream",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

async function deleteUpload(env, image) {
  const match = /^\/uploads\/([a-f0-9]{32}\.(jpg|png|webp))$/.exec(image || "");
  if (!match) return;
  const reference = `/uploads/${match[1]}`;
  const product = await env.DB.prepare("SELECT 1 FROM products WHERE image = ? LIMIT 1").bind(reference).first();
  const collection = await env.DB.prepare("SELECT 1 FROM collections WHERE image = ? LIMIT 1").bind(reference).first();
  const settings = await getWebsiteSettings(env);
  if (!product && !collection && settings.logo !== reference) {
    await env.IMAGE_BUCKET.delete(match[1]);
  }
}

async function listCategories(env) {
  const result = await env.DB.prepare(
    "SELECT name, description FROM categories ORDER BY name COLLATE NOCASE"
  ).all();
  return result.results;
}

async function listCollections(env) {
  const result = await env.DB.prepare(
    "SELECT name, description, image FROM collections ORDER BY name COLLATE NOCASE"
  ).all();
  return result.results;
}

function productFromRow(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    collection: row.collection,
    price: row.price,
    badge: row.badge,
    image: row.image,
    description: row.description,
    material: row.material,
    size: row.size,
    care: row.care,
    available: Boolean(row.available),
    featured: Boolean(row.featured),
    isDefault: Boolean(row.is_default)
  };
}

async function listProducts(env, includeUnavailable = false) {
  const availability = includeUnavailable ? "" : "AND available = 1";
  const result = await env.DB.prepare(`
    SELECT * FROM products
    WHERE id NOT IN (SELECT id FROM deleted_products) ${availability}
    ORDER BY name COLLATE NOCASE
  `).all();
  return result.results.map(productFromRow);
}

async function listRemovedDefaultProductIds(env) {
  const unavailable = await env.DB.prepare(
    "SELECT id FROM products WHERE is_default = 1 AND available = 0"
  ).all();
  const deleted = await env.DB.prepare("SELECT id FROM deleted_products").all();
  return [...new Set([...unavailable.results, ...deleted.results].map(row => row.id))];
}

function parseOrder(row) {
  return {
    id: row.id,
    status: row.status,
    customer: JSON.parse(row.customer_json),
    items: JSON.parse(row.items_json),
    subtotal: row.subtotal,
    advance: row.advance,
    payable: row.payable,
    payment: row.payment,
    paymentLabel: row.payment_label,
    deliveryTime: row.delivery_time,
    createdAt: row.created_at
  };
}

async function listOrders(env, limit = 100) {
  const result = await env.DB.prepare(
    "SELECT * FROM orders ORDER BY created_at DESC LIMIT ?"
  ).bind(limit).all();
  return result.results.map(parseOrder);
}

function validImagePath(image) {
  return /^photo-[A-Za-z0-9-]{3,100}$/.test(image)
    || /^\/uploads\/[a-f0-9]{32}\.(jpg|png|webp)$/.test(image);
}

async function validateProduct(input, env, existing = null, knownCategories = null, knownCollections = null) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new ApiError(400, "Invalid product data.");
  }
  const name = text(input.name, 80, "Product name");
  const category = text(input.category, 60, "Category");
  const collection = text(input.collection || category, 60, "Collection");
  const description = text(input.description, 500, "Description");
  const badge = optionalText(input.badge, 30, "Badge");
  const image = optionalText(input.image, 180, "Image");
  const price = Number(input.price);
  if (!Number.isFinite(price) || price <= 0 || price > 1000000) {
    throw new ApiError(400, "Price must be greater than 0 and no more than 1,000,000.");
  }
  const categoryExists = knownCategories
    ? knownCategories.has(category)
    : Boolean(await env.DB.prepare("SELECT 1 FROM categories WHERE name = ?").bind(category).first());
  if (!categoryExists) {
    throw new ApiError(400, "Choose a category that exists.");
  }
  const collectionExists = knownCollections
    ? knownCollections.has(collection)
    : Boolean(await env.DB.prepare("SELECT 1 FROM collections WHERE name = ?").bind(collection).first());
  if (!collectionExists) {
    throw new ApiError(400, "Choose a collection that exists.");
  }
  if (image && !validImagePath(image)) throw new ApiError(400, "Choose a valid uploaded product image.");
  const available = input.available === undefined ? (existing ? Boolean(existing.available) : true) : input.available;
  if (typeof available !== "boolean") throw new ApiError(400, "Availability must be true or false.");
  const featured = input.featured === undefined ? (existing ? Boolean(existing.featured) : false) : input.featured;
  if (typeof featured !== "boolean") throw new ApiError(400, "Featured must be true or false.");
  const categoryMaterial = category === "Rings" || category === "Toe Rings"
    ? "Gold-plated stainless steel"
    : category === "Necklaces" || category === "Maang Tikkas" || category === "Anklets"
      ? "Gold-plated brass"
      : "Gold-plated alloy";
  return {
    id: existing
      ? existing.id
      : `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}-${Date.now().toString(36)}-${hex(randomBytes(3))}`,
    name,
    category,
    collection,
    price: Math.round(price),
    badge,
    image: image || (existing && existing.image) || "",
    description,
    material: categoryMaterial,
    size: category === "Rings" || category === "Toe Rings"
      ? "1 inch / 2 inches / 2.5 inches"
      : "No size selection required",
    care: "Keep dry and store separately in a soft pouch.",
    available,
    featured,
    isDefault: existing ? Boolean(existing.is_default) : false
  };
}

async function persistProduct(env, product) {
  await env.DB.prepare(`
    INSERT INTO products
      (id, name, category, collection, price, badge, image, description, material, size, care, available, is_default, featured, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      name = excluded.name, category = excluded.category, collection = excluded.collection,
      price = excluded.price, badge = excluded.badge, image = excluded.image,
      description = excluded.description, material = excluded.material, size = excluded.size,
      care = excluded.care, available = excluded.available, is_default = excluded.is_default,
      featured = excluded.featured, updated_at = excluded.updated_at
  `).bind(
    product.id, product.name, product.category, product.collection, product.price,
    product.badge, product.image, product.description, product.material, product.size,
    product.care, product.available ? 1 : 0, product.isDefault ? 1 : 0,
    product.featured ? 1 : 0, now()
  ).run();
}

async function seedDefaultCatalog(input, env) {
  if (!Array.isArray(input) || input.length > 200) {
    throw new ApiError(400, "Invalid default product catalog.");
  }
  const categoryNames = new Set();
  const collectionNames = new Set();
  for (const raw of input) {
    if (!raw || typeof raw.id !== "string" || !/^[a-z0-9-]{1,140}$/.test(raw.id)) {
      throw new ApiError(400, "Default product catalog contains an invalid product ID.");
    }
    const category = text(raw.category, 60, "Category");
    categoryNames.add(category);
    collectionNames.add(text(raw.collection || category, 60, "Collection"));
  }
  const categoryStatements = [...categoryNames].map(name => env.DB.prepare(
    "INSERT OR IGNORE INTO categories (name, description, updated_at) VALUES (?, '', ?)"
  ).bind(name, now()));
  const collectionStatements = [...collectionNames].map(name => env.DB.prepare(
    "INSERT OR IGNORE INTO collections (name, description, image, updated_at) VALUES (?, '', '', ?)"
  ).bind(name, now()));
  const seedStatements = [...categoryStatements, ...collectionStatements];
  if (seedStatements.length) await env.DB.batch(seedStatements);

  const deletedRows = await env.DB.prepare("SELECT id FROM deleted_products").all();
  const deletedIds = new Set(deletedRows.results.map(row => row.id));
  const productStatements = [];
  for (const raw of input) {
    const collection = raw.collection || raw.category;
    const product = await validateProduct({ ...raw, collection }, env, null, categoryNames, collectionNames);
    product.id = raw.id;
    product.isDefault = true;
    if (deletedIds.has(product.id)) continue;
    productStatements.push(env.DB.prepare(`
      INSERT OR IGNORE INTO products
        (id, name, category, collection, price, badge, image, description, material, size, care, available, is_default, featured, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1, 0, ?)
    `).bind(
      product.id, product.name, product.category, product.collection, product.price,
      product.badge, product.image, product.description, product.material, product.size,
      product.care, now()
    ));
  }
  for (let start = 0; start < productStatements.length; start += 80) {
    await env.DB.batch(productStatements.slice(start, start + 80));
  }
  await env.DB.prepare(`
    INSERT INTO app_metadata (key, value) VALUES ('catalog_seeded', 'true')
    ON CONFLICT(key) DO UPDATE SET value = 'true'
  `).run();
}

function parseErrorMessage(error) {
  if (error instanceof ApiError) return error.message;
  if (error && /UNIQUE constraint failed/.test(error.message || "")) return "That name already exists.";
  console.error("Cloudflare API request failed:", error && error.message ? error.message : error);
  return "The server could not complete this request.";
}

async function recordLoginAttempt(request, env) {
  const address = request.headers.get("CF-Connecting-IP") || "unknown";
  const ipHash = await sha256(address);
  const timestamp = Date.now();
  const existing = await env.DB.prepare(
    "SELECT window_start, attempts FROM login_attempts WHERE ip_hash = ?"
  ).bind(ipHash).first();
  if (!existing || timestamp - existing.window_start >= 15 * 60 * 1000) {
    await env.DB.prepare(`
      INSERT INTO login_attempts (ip_hash, window_start, attempts) VALUES (?, ?, 1)
      ON CONFLICT(ip_hash) DO UPDATE SET window_start = excluded.window_start, attempts = 1
    `).bind(ipHash, timestamp).run();
    return false;
  }
  if (existing.attempts >= 10) return true;
  await env.DB.prepare(
    "UPDATE login_attempts SET attempts = attempts + 1 WHERE ip_hash = ?"
  ).bind(ipHash).run();
  return false;
}

async function insertSession(env) {
  const token = base64Url(randomBytes(32));
  const tokenHash = await sha256(token);
  const expires = Date.now() + SESSION_MAX_AGE * 1000;
  await env.DB.prepare(
    "INSERT INTO sessions (sid_hash, expire) VALUES (?, ?)"
  ).bind(tokenHash, expires).run();
  return token;
}

async function validateOrder(input, env) {
  if (!input || typeof input !== "object" || !Array.isArray(input.items) || input.items.length < 1 || input.items.length > 50) {
    throw new ApiError(400, "An order must contain between 1 and 50 items.");
  }
  const customerInput = input.customer || {};
  const customer = {
    name: text(customerInput.name, 120, "Customer name"),
    phone: text(customerInput.phone, 40, "Phone"),
    email: text(customerInput.email, 254, "Email"),
    address: text(customerInput.address, 300, "Address"),
    city: text(customerInput.city, 100, "City"),
    postal: optionalText(customerInput.postal, 30, "Postal code"),
    notes: optionalText(customerInput.notes, 1000, "Delivery notes")
  };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
    throw new ApiError(400, "Enter a valid email address.");
  }
  const requestedItems = input.items.map(item => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new ApiError(400, "Order item is invalid.");
    }
    return {
      name: text(item.name, 120, "Product name"),
      id: text(item.id, 160, "Product ID"),
      quantity: Number(item.quantity),
      price: Number(item.price),
      selectedSize: optionalText(item.selectedSize, 40, "Selected size"),
      category: optionalText(item.category, 60, "Product category")
    };
  });
  if (requestedItems.some(item => !Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 50
    || !Number.isSafeInteger(item.price) || item.price < 1 || item.price > 1000000)) {
    throw new ApiError(400, "Order item quantity or price is invalid.");
  }
  const ids = [...new Set(requestedItems.map(item => item.id))];
  const productsResult = ids.length
    ? await env.DB.prepare(`SELECT id, name, category, price, available FROM products WHERE id IN (${ids.map(() => "?").join(",")})`)
      .bind(...ids).all()
    : { results: [] };
  const storedProducts = new Map(productsResult.results.map(product => [product.id, product]));
  const seeded = await env.DB.prepare(
    "SELECT value FROM app_metadata WHERE key = 'catalog_seeded'"
  ).first();
  const items = requestedItems.map(item => {
    const storedProduct = storedProducts.get(item.id);
    if (storedProduct && !storedProduct.available) throw new ApiError(400, `${item.name} is currently unavailable.`);
    if (!storedProduct && seeded && seeded.value === "true") throw new ApiError(400, `${item.name} is no longer available.`);
    return {
      id: item.id,
      name: storedProduct ? storedProduct.name : item.name,
      category: storedProduct ? storedProduct.category : item.category,
      price: storedProduct ? storedProduct.price : item.price,
      quantity: item.quantity,
      selectedSize: item.selectedSize
    };
  });
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const payment = ["cod", "card", "jazzcash"].includes(input.payment) ? input.payment : "";
  if (!payment) throw new ApiError(400, "Choose a valid payment method.");
  const advance = payment === "cod" ? 0 : Math.round(subtotal * 0.02);
  const paymentLabel = payment === "cod"
    ? "Cash on Delivery"
    : payment === "jazzcash" ? "JazzCash (advance)" : "Card payment (advance)";
  const id = `NJ-${Date.now().toString(36).toUpperCase()}-${hex(randomBytes(4)).toUpperCase()}`;
  const accessToken = base64Url(randomBytes(32));
  return {
    id,
    accessToken,
    status: "Order placed",
    customer,
    items,
    subtotal,
    advance,
    payable: subtotal - advance,
    payment,
    paymentLabel,
    deliveryTime: text(input.deliveryTime, 80, "Delivery time"),
    createdAt: now()
  };
}

async function getDashboard(env) {
  const [products, removedIds, categories, collections, settings, orders, recentOrders] = await Promise.all([
    listProducts(env, true),
    listRemovedDefaultProductIds(env),
    listCategories(env),
    listCollections(env),
    getWebsiteSettings(env),
    listOrders(env, 100),
    listOrders(env, 5)
  ]);
  const [total, pending, completed] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) AS count FROM orders").first(),
    env.DB.prepare("SELECT COUNT(*) AS count FROM orders WHERE status IN ('Order placed', 'Pending', 'Confirmed', 'Processing')").first(),
    env.DB.prepare("SELECT COUNT(*) AS count FROM orders WHERE status IN ('Delivered', 'Completed')").first()
  ]);
  return {
    products, removedIds, categories, collections, settings, orders, recentOrders,
    totalOrders: total.count,
    pendingOrders: pending.count,
    completedOrders: completed.count
  };
}

async function handleApi(request, env) {
  const { pathname, searchParams } = new URL(request.url);
  const method = request.method.toUpperCase();
  const db = env.DB;

  if (method === "OPTIONS") {
    if (!isTrustedOrigin(request, env)) return json({ error: "This website is not allowed to access the API." }, 403);
    return new Response(null, { status: 204 });
  }

  if (method !== "GET" && !isTrustedOrigin(request, env)) {
    throw new ApiError(403, "This website is not allowed to access the API.");
  }

  if (pathname === "/api/health" && method === "GET") {
    return json({ ok: true, service: "noor-jewellery", timestamp: now() });
  }
  if (pathname === "/api/settings" && method === "GET") {
    return json({ settings: await getWebsiteSettings(env) });
  }
  if (pathname === "/api/products" && method === "GET") {
    const [products, removedIds, categories, collections] = await Promise.all([
      listProducts(env),
      listRemovedDefaultProductIds(env),
      listCategories(env),
      listCollections(env)
    ]);
    return json({ products, removedIds, categories, collections });
  }

  if (pathname === "/api/auth/login" && method === "POST") {
    if (!env.ADMIN_PASSWORD || env.ADMIN_PASSWORD.length < 7) {
      throw new ApiError(503, "Admin login is not configured. Set ADMIN_PASSWORD in the Cloudflare dashboard.");
    }
    const body = objectInput(await readJson(request));
    const supplied = typeof body.password === "string" ? body.password : "";
    if (supplied.length > 1024) throw new ApiError(400, "Password is too long.");
    if (await recordLoginAttempt(request, env)) {
      throw new ApiError(429, "Too many login attempts. Wait 15 minutes and try again.");
    }
    if (!secureEqual(supplied, env.ADMIN_PASSWORD)) {
      throw new ApiError(401, "Incorrect admin password.");
    }
    const token = await insertSession(env);
    return json(
      { authenticated: true },
      200,
      { "Set-Cookie": sessionCookie(request, token) }
    );
  }
  if (pathname === "/api/auth/session" && method === "GET") {
    return json({ authenticated: Boolean(await getAdminSession(request, env)) });
  }
  if (pathname === "/api/auth/logout" && method === "POST") {
    const session = await getAdminSession(request, env);
    if (!session) throw new ApiError(401, "Admin login required.");
    await db.prepare("DELETE FROM sessions WHERE sid_hash = ?").bind(session.tokenHash).run();
    return json(
      { authenticated: false },
      200,
      { "Set-Cookie": sessionCookie(request, "", 0) }
    );
  }

  if (pathname === "/api/orders" && method === "POST") {
    const body = await readJson(request);
    const order = await validateOrder(body, env);
    const tokenHash = await sha256(order.accessToken);
    await db.prepare(`
      INSERT INTO orders
        (id, status, customer_json, items_json, subtotal, advance, payable, payment, payment_label, delivery_time, created_at, access_token_hash)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      order.id, order.status, JSON.stringify(order.customer), JSON.stringify(order.items),
      order.subtotal, order.advance, order.payable, order.payment, order.paymentLabel,
      order.deliveryTime, order.createdAt, tokenHash
    ).run();
    return json({ order }, 201);
  }
  const customerOrderMatch = pathname.match(/^\/api\/orders\/([^/]+)$/);
  if (customerOrderMatch && method === "GET") {
    const id = decodeURIComponent(customerOrderMatch[1]);
    const accessToken = request.headers.get("X-Order-Access-Token") || "";
    const row = await db.prepare("SELECT * FROM orders WHERE id = ?").bind(id).first();
    if (!row || !/^[A-Za-z0-9_-]{43}$/.test(accessToken) || !/^[a-f0-9]{64}$/.test(row.access_token_hash || "")) {
      throw new ApiError(404, "Order not found.");
    }
    if (!secureEqual(await sha256(accessToken), row.access_token_hash)) {
      throw new ApiError(404, "Order not found.");
    }
    const order = parseOrder(row);
    return json({
      order: {
        id: order.id,
        status: order.status,
        items: order.items,
        payable: order.payable,
        paymentLabel: order.paymentLabel,
        deliveryTime: order.deliveryTime,
        createdAt: order.createdAt
      }
    });
  }

  if (pathname.startsWith("/api/admin/")) await requireAdmin(request, env);

  if (pathname === "/api/admin/bootstrap" && method === "POST") {
    const body = objectInput(await readJson(request));
    await seedDefaultCatalog(body.products, env);
    return json(await getDashboard(env));
  }
  if (pathname === "/api/admin/dashboard" && method === "GET") {
    return json(await getDashboard(env));
  }
  if (pathname === "/api/admin/settings" && method === "GET") {
    return json({ settings: await getWebsiteSettings(env) });
  }
  if (pathname === "/api/admin/settings" && method === "PUT") {
    const settings = validateWebsiteSettings(await readJson(request));
    await saveWebsiteSettings(env, settings);
    return json({ settings });
  }
  if (pathname === "/api/admin/uploads" && method === "POST") {
    return json(await uploadImage(request, env), 201);
  }

  const productMatch = pathname.match(/^\/api\/admin\/products\/([^/]+)(\/availability)?$/);
  if (pathname === "/api/admin/products" && method === "GET") {
    return json({ products: await listProducts(env, true) });
  }
  if (pathname === "/api/admin/products" && method === "POST") {
    const product = await validateProduct(await readJson(request), env);
    await persistProduct(env, product);
    const row = await db.prepare("SELECT * FROM products WHERE id = ?").bind(product.id).first();
    return json({ product: productFromRow(row) }, 201);
  }
  if (productMatch && productMatch[2] && method === "PATCH") {
    const id = decodeURIComponent(productMatch[1]);
    const body = objectInput(await readJson(request));
    if (typeof body.available !== "boolean") throw new ApiError(400, "Availability must be true or false.");
    const result = await db.prepare(
      "UPDATE products SET available = ?, updated_at = ? WHERE id = ?"
    ).bind(body.available ? 1 : 0, now(), id).run();
    if (!result.meta.changes) throw new ApiError(404, "Product not found.");
    return json({ ok: true, available: body.available });
  }
  if (productMatch && !productMatch[2] && method === "PUT") {
    const id = decodeURIComponent(productMatch[1]);
    const existing = await db.prepare("SELECT * FROM products WHERE id = ?").bind(id).first();
    if (!existing) throw new ApiError(404, "Product not found.");
    const product = await validateProduct(await readJson(request), env, existing);
    await persistProduct(env, product);
    const row = await db.prepare("SELECT * FROM products WHERE id = ?").bind(id).first();
    return json({ product: productFromRow(row) });
  }
  if (productMatch && !productMatch[2] && method === "DELETE") {
    const id = decodeURIComponent(productMatch[1]);
    const product = await db.prepare("SELECT * FROM products WHERE id = ?").bind(id).first();
    const deleted = await db.prepare("SELECT 1 FROM deleted_products WHERE id = ?").bind(id).first();
    if (!product || deleted) throw new ApiError(404, "Product not found.");
    await db.batch([
      db.prepare("DELETE FROM products WHERE id = ?").bind(id),
      db.prepare("INSERT OR IGNORE INTO deleted_products (id, deleted_at) VALUES (?, ?)").bind(id, now())
    ]);
    await deleteUpload(env, product.image);
    return json({ ok: true });
  }

  const categoryMatch = pathname.match(/^\/api\/admin\/categories\/([^/]+)$/);
  if (pathname === "/api/admin/categories" && method === "GET") {
    return json({ categories: await listCategories(env) });
  }
  if (pathname === "/api/admin/categories" && method === "POST") {
    const body = objectInput(await readJson(request));
    const name = text(body.name, 60, "Category name");
    const description = optionalText(body.description, 240, "Category description");
    await db.batch([
      db.prepare("INSERT INTO categories (name, description, updated_at) VALUES (?, ?, ?)").bind(name, description, now()),
      db.prepare("INSERT OR IGNORE INTO collections (name, description, updated_at) VALUES (?, ?, ?)").bind(name, description, now())
    ]);
    return json({ category: { name, description } }, 201);
  }
  if (categoryMatch && method === "PUT") {
    const previousName = decodeURIComponent(categoryMatch[1]);
    const body = objectInput(await readJson(request));
    const name = text(body.name, 60, "Category name");
    const description = optionalText(body.description, 240, "Category description");
    const category = await db.prepare("SELECT 1 FROM categories WHERE name = ?").bind(previousName).first();
    if (!category) throw new ApiError(404, "Category not found.");
    const matchingCollection = await db.prepare("SELECT 1 FROM collections WHERE name = ?").bind(previousName).first();
    const statements = [
      db.prepare("UPDATE products SET category = ?, updated_at = ? WHERE category = ?").bind(name, now(), previousName)
    ];
    if (matchingCollection) {
      statements.push(db.prepare(
        "UPDATE products SET collection = ?, updated_at = ? WHERE category = ? AND collection = ?"
      ).bind(name, now(), name, previousName));
    }
    statements.push(db.prepare(
      "UPDATE categories SET name = ?, description = ?, updated_at = ? WHERE name = ?"
    ).bind(name, description, now(), previousName));
    if (matchingCollection) {
      statements.push(db.prepare(
        "UPDATE collections SET name = ?, description = ?, updated_at = ? WHERE name = ?"
      ).bind(name, description, now(), previousName));
    }
    await db.batch(statements);
    return json({ category: { name, description } });
  }
  if (categoryMatch && method === "DELETE") {
    const name = decodeURIComponent(categoryMatch[1]);
    if (await db.prepare("SELECT 1 FROM products WHERE category = ? LIMIT 1").bind(name).first()) {
      throw new ApiError(409, "Move or remove products in this category first.");
    }
    const result = await db.prepare("DELETE FROM categories WHERE name = ?").bind(name).run();
    if (!result.meta.changes) throw new ApiError(404, "Category not found.");
    return json({ ok: true });
  }

  const collectionMatch = pathname.match(/^\/api\/admin\/collections\/([^/]+)$/);
  if (pathname === "/api/admin/collections" && method === "GET") {
    return json({ collections: await listCollections(env) });
  }
  if (pathname === "/api/admin/collections" && method === "POST") {
    const body = await readJson(request);
    const collection = validateCollectionInput(body);
    await db.prepare(
      "INSERT INTO collections (name, description, image, updated_at) VALUES (?, ?, ?, ?)"
    ).bind(collection.name, collection.description, collection.image, now()).run();
    return json({ collection }, 201);
  }
  if (collectionMatch && method === "PUT") {
    const previousName = decodeURIComponent(collectionMatch[1]);
    const body = await readJson(request);
    const collection = validateCollectionInput(body);
    const current = await db.prepare("SELECT image FROM collections WHERE name = ?").bind(previousName).first();
    if (!current) throw new ApiError(404, "Collection not found.");
    await db.batch([
      db.prepare(
        "UPDATE collections SET name = ?, description = ?, image = ?, updated_at = ? WHERE name = ?"
      ).bind(collection.name, collection.description, collection.image || current.image, now(), previousName),
      db.prepare("UPDATE products SET collection = ?, updated_at = ? WHERE collection = ?")
        .bind(collection.name, now(), previousName)
    ]);
    return json({ collection: { ...collection, image: collection.image || current.image } });
  }
  if (collectionMatch && method === "DELETE") {
    const name = decodeURIComponent(collectionMatch[1]);
    if (await db.prepare("SELECT 1 FROM products WHERE collection = ? LIMIT 1").bind(name).first()) {
      throw new ApiError(409, "Move or remove products in this collection first.");
    }
    const result = await db.prepare("DELETE FROM collections WHERE name = ?").bind(name).run();
    if (!result.meta.changes) throw new ApiError(404, "Collection not found.");
    return json({ ok: true });
  }

  if (pathname === "/api/admin/orders" && method === "GET") {
    return json({ orders: await listOrders(env, 500) });
  }
  const adminOrderMatch = pathname.match(/^\/api\/admin\/orders\/([^/]+)$/);
  if (adminOrderMatch && method === "PUT") {
    const id = decodeURIComponent(adminOrderMatch[1]);
    const body = objectInput(await readJson(request));
    if (!ORDER_STATUSES.includes(body.status)) throw new ApiError(400, "Choose a valid order status.");
    const result = await db.prepare("UPDATE orders SET status = ? WHERE id = ?").bind(body.status, id).run();
    if (!result.meta.changes) throw new ApiError(404, "Order not found.");
    const row = await db.prepare("SELECT * FROM orders WHERE id = ?").bind(id).first();
    return json({ order: parseOrder(row) });
  }
  if (adminOrderMatch && method === "DELETE") {
    const result = await db.prepare("DELETE FROM orders WHERE id = ?").bind(decodeURIComponent(adminOrderMatch[1])).run();
    if (!result.meta.changes) throw new ApiError(404, "Order not found.");
    return json({ ok: true });
  }
  if (pathname.startsWith("/api/admin/")) throw new ApiError(404, "Admin API endpoint not found.");
  throw new ApiError(404, "API endpoint not found.");
}

function validateCollectionInput(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new ApiError(400, "Invalid collection data.");
  }
  const name = text(input.name, 60, "Collection name");
  const description = optionalText(input.description, 240, "Collection description");
  const image = optionalText(input.image, 180, "Collection image");
  if (image && !validImagePath(image)) throw new ApiError(400, "Choose a valid uploaded collection image.");
  return { name, description, image };
}

function addCorsHeaders(request, env, response) {
  const origin = request.headers.get("Origin");
  if (!origin || !isTrustedOrigin(request, env)) return response;
  const headers = new Headers(response.headers);
  headers.set("Access-Control-Allow-Origin", origin);
  headers.set("Access-Control-Allow-Credentials", "true");
  headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
  headers.set("Access-Control-Allow-Headers", "Content-Type, X-Requested-With, X-Order-Access-Token");
  headers.set("Vary", "Origin");
  return new Response(response.body, { status: response.status, headers });
}

export async function onRequest(context) {
  const { request, env } = context;
  const pathname = new URL(request.url).pathname;
  try {
    if (pathname.startsWith("/uploads/")) {
      return await serveUpload(request, env, pathname);
    }
    if (!pathname.startsWith("/api/")) return context.next();
    const response = await handleApi(request, env);
    return addCorsHeaders(request, env, response);
  } catch (error) {
    const status = error instanceof ApiError
      ? error.status
      : /UNIQUE constraint failed/.test(error && error.message ? error.message : "") ? 409 : 500;
    return addCorsHeaders(request, env, json({ error: parseErrorMessage(error) }, status));
  }
}
