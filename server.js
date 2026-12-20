require("dotenv").config();

const express = require("express");
const session = require("express-session");
const { rateLimit } = require("express-rate-limit");
const nodemailer = require("nodemailer");
const path = require("path");
const fs = require("fs/promises");
const { createHash, randomBytes, scryptSync, timingSafeEqual } = require("crypto");
const { DatabaseSync } = require("node:sqlite");
const fsSync = require("node:fs");

const app = express();
const port = Number(process.env.PORT || 3000);
const dataDirectory = path.resolve(process.env.DATA_DIR || ".data");
const uploadsDirectory = path.join(dataDirectory, "uploads");
const sessionSecret = process.env.SESSION_SECRET || "";
const adminPassword = process.env.ADMIN_PASSWORD || "";
const categories = [
  "Earrings", "Necklaces", "Bracelets", "Rings", "Anklets",
  "Bangles", "Jewellery Sets", "Maang Tikkas", "Toe Rings"
];
const defaultWebsiteSettings = {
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
const frontendFiles = new Set([
  "about.html", "admin.html", "cart.html", "checkout.html", "collections.html",
  "contact.html", "delivery.html", "faq.html", "index.html", "orders.html",
  "privacy.html", "product.html", "returns.html", "shop.html",
  "app.js", "api-config.js", "styles.css"
]);
const orderStatuses = ["Order placed", "Pending", "Confirmed", "Processing", "Dispatched", "Shipped", "Delivered", "Completed", "Cancelled"];
const allowedOrigins = new Set(
  (process.env.FRONTEND_ORIGINS || "http://localhost:3000")
    .split(",")
    .map(origin => origin.trim())
    .filter(Boolean)
);

if (sessionSecret.length < 32) {
  throw new Error("SESSION_SECRET must contain at least 32 characters. Add a private random value to .env.");
}
if (adminPassword.length < 7) {
  throw new Error("ADMIN_PASSWORD must contain at least 7 characters. Configure it in .env.");
}
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid TCP port.");
}

fsSync.mkdirSync(dataDirectory, { recursive: true });
const database = new DatabaseSync(path.join(dataDirectory, "noor.sqlite"));
database.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    collection TEXT NOT NULL,
    price INTEGER NOT NULL,
    badge TEXT NOT NULL DEFAULT '',
    image TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL,
    material TEXT NOT NULL,
    size TEXT NOT NULL,
    care TEXT NOT NULL,
    available INTEGER NOT NULL DEFAULT 1,
    is_default INTEGER NOT NULL DEFAULT 0,
    featured INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS categories (
    name TEXT PRIMARY KEY,
    description TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS collections (
    name TEXT PRIMARY KEY,
    description TEXT NOT NULL DEFAULT '',
    image TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    status TEXT NOT NULL,
    customer_json TEXT NOT NULL,
    items_json TEXT NOT NULL,
    subtotal INTEGER NOT NULL,
    advance INTEGER NOT NULL,
    payable INTEGER NOT NULL,
    payment TEXT NOT NULL,
    payment_label TEXT NOT NULL,
    delivery_time TEXT NOT NULL,
    created_at TEXT NOT NULL,
    access_token_hash TEXT
  );
  CREATE TABLE IF NOT EXISTS sessions (
    sid TEXT PRIMARY KEY,
    sess TEXT NOT NULL,
    expire INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS deleted_products (
    id TEXT PRIMARY KEY,
    deleted_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS app_metadata (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS sessions_expire_idx ON sessions(expire);
  CREATE INDEX IF NOT EXISTS orders_created_idx ON orders(created_at);
`);

if (!database.prepare("PRAGMA table_info(orders)").all().some(column => column.name === "access_token_hash")) {
  database.exec("ALTER TABLE orders ADD COLUMN access_token_hash TEXT");
}
if (!database.prepare("PRAGMA table_info(products)").all().some(column => column.name === "featured")) {
  database.exec("ALTER TABLE products ADD COLUMN featured INTEGER NOT NULL DEFAULT 0");
}
database.prepare("INSERT OR IGNORE INTO app_metadata (key, value) VALUES ('website_settings', ?)")
  .run(JSON.stringify(defaultWebsiteSettings));

class SQLiteSessionStore extends session.Store {
  get(sid, callback) {
    try {
      const row = database.prepare("SELECT sess, expire FROM sessions WHERE sid = ?").get(sid);
      if (!row) return callback(null, null);
      if (row.expire <= Date.now()) {
        database.prepare("DELETE FROM sessions WHERE sid = ?").run(sid);
        return callback(null, null);
      }
      callback(null, JSON.parse(row.sess));
    } catch (error) {
      callback(error);
    }
  }

  set(sid, value, callback = () => {}) {
    try {
      const expire = value.cookie && value.cookie.expires
        ? new Date(value.cookie.expires).getTime()
        : Date.now() + 24 * 60 * 60 * 1000;
      database.prepare(`
        INSERT INTO sessions (sid, sess, expire) VALUES (?, ?, ?)
        ON CONFLICT(sid) DO UPDATE SET sess = excluded.sess, expire = excluded.expire
      `).run(sid, JSON.stringify(value), expire);
      callback(null);
    } catch (error) {
      callback(error);
    }
  }

  destroy(sid, callback = () => {}) {
    try {
      database.prepare("DELETE FROM sessions WHERE sid = ?").run(sid);
      callback(null);
    } catch (error) {
      callback(error);
    }
  }

  touch(sid, value, callback = () => {}) {
    try {
      const expire = value.cookie && value.cookie.expires
        ? new Date(value.cookie.expires).getTime()
        : Date.now() + 24 * 60 * 60 * 1000;
      database.prepare("UPDATE sessions SET expire = ? WHERE sid = ?").run(expire, sid);
      callback(null);
    } catch (error) {
      callback(error);
    }
  }
}

function now() {
  return new Date().toISOString();
}

function transaction(callback) {
  database.exec("BEGIN IMMEDIATE");
  try {
    const result = callback();
    database.exec("COMMIT");
    return result;
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
}

function isAllowedOrigin(request) {
  const origin = request.get("origin");
  return !origin
    || allowedOrigins.has(origin)
    || origin === `${request.protocol}://${request.get("host")}`;
}

app.set("trust proxy", process.env.NODE_ENV === "production" ? 1 : false);
app.use((request, response, next) => {
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  response.setHeader("X-Frame-Options", "DENY");
  response.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  response.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' https: data: blob:; connect-src 'self' https:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'");
  const origin = request.get("origin");
  const trustedOrigin = isAllowedOrigin(request);
  if (origin && trustedOrigin) {
    response.setHeader("Access-Control-Allow-Origin", origin);
    response.setHeader("Access-Control-Allow-Credentials", "true");
    response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
    response.setHeader("Access-Control-Allow-Headers", "Content-Type, X-Requested-With, X-Order-Access-Token");
    response.setHeader("Vary", "Origin");
  }
  if (request.method === "OPTIONS") {
    if (!trustedOrigin) return response.status(403).end();
    return response.status(204).end();
  }
  next();
});
app.use(express.json({ limit: "256kb" }));
app.use("/uploads", express.static(uploadsDirectory, { dotfiles: "deny", index: false }));
app.use(session({
  name: "noor.sid",
  secret: sessionSecret,
  store: new SQLiteSessionStore(),
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 8 * 60 * 60 * 1000
  }
}));
app.get(["/", ...[...frontendFiles].map(file => `/${file}`)], (request, response, next) => {
  const file = request.path === "/" ? "index.html" : request.path.slice(1);
  if (!frontendFiles.has(file)) return next();
  response.sendFile(path.join(__dirname, file));
});

function requireTrustedOrigin(request, response, next) {
  if (!isAllowedOrigin(request)) {
    return response.status(403).json({ error: "This website is not allowed to access the API." });
  }
  next();
}

function requireAdmin(request, response, next) {
  if (!request.session || request.session.isAdmin !== true) {
    return response.status(401).json({ error: "Admin login required." });
  }
  next();
}

function asyncRoute(handler) {
  return (request, response, next) => Promise.resolve(handler(request, response, next)).catch(next);
}

function jsonError(error, _request, response, _next) {
  console.error("API request failed:", error.message);
  if (error.type === "entity.too.large") {
    return response.status(413).json({ error: "Request exceeds the allowed size." });
  }
  if (error.type === "entity.parse.failed") {
    return response.status(400).json({ error: "Invalid JSON request body." });
  }
  response.status(500).json({ error: "The server could not complete this request." });
}

function text(value, maximum, field) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > maximum) {
    throw new Error(`${field} is required and must be no more than ${maximum} characters.`);
  }
  return value.trim();
}

function optionalText(value, maximum, field) {
  if (value === undefined || value === null || value === "") return "";
  if (typeof value !== "string" || value.trim().length > maximum) {
    throw new Error(`${field} must be no more than ${maximum} characters.`);
  }
  return value.trim();
}

function getWebsiteSettings() {
  const row = database.prepare("SELECT value FROM app_metadata WHERE key = 'website_settings'").get();
  return row ? { ...defaultWebsiteSettings, ...JSON.parse(row.value) } : { ...defaultWebsiteSettings };
}

function secureWebsiteUrl(value, field) {
  const input = optionalText(value, 300, field);
  if (!input) return "";
  let url;
  try {
    url = new URL(input);
  } catch {
    throw new Error(`${field} must be a valid HTTPS URL.`);
  }
  if (url.protocol !== "https:" || url.username || url.password) {
    throw new Error(`${field} must be a valid HTTPS URL without embedded credentials.`);
  }
  return url.toString();
}

function validateWebsiteSettings(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Invalid website settings.");
  const name = optionalText(input.name, 100, "Website name");
  const logo = optionalText(input.logo, 180, "Logo");
  const phone = optionalText(input.phone, 40, "Phone number");
  const email = optionalText(input.email, 254, "Email address");
  const whatsappInput = optionalText(input.whatsapp, 40, "WhatsApp number");
  const whatsapp = whatsappInput.replace(/\D/g, "");
  const tagline = optionalText(input.tagline, 180, "Tagline");
  const address = optionalText(input.address, 300, "Business address");
  if (phone && !/^\+?[\d ()-]{5,32}$/.test(phone)) throw new Error("Enter a valid phone number.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid email address.");
  if (whatsappInput && (whatsapp.length < 8 || whatsapp.length > 15)) {
    throw new Error("WhatsApp number must contain 8 to 15 digits.");
  }
  if (logo && !/^\/uploads\/[a-f0-9]{32}\.(jpg|png|webp)$/.test(logo)) {
    throw new Error("Upload a valid website logo image.");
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

function validateProduct(input, existing = null) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Invalid product data.");
  const name = text(input.name, 80, "Product name");
  const category = text(input.category, 60, "Category");
  const collection = text(input.collection || category, 60, "Collection");
  const description = text(input.description, 500, "Description");
  const badge = optionalText(input.badge, 30, "Badge");
  const image = optionalText(input.image, 180, "Image");
  const price = Number(input.price);
  if (!Number.isFinite(price) || price <= 0 || price > 1000000) {
    throw new Error("Price must be greater than 0 and no more than 1,000,000.");
  }
  if (!database.prepare("SELECT 1 FROM categories WHERE name = ?").get(category)) {
    throw new Error("Choose a category that exists.");
  }
  if (!database.prepare("SELECT 1 FROM collections WHERE name = ?").get(collection)) {
    throw new Error("Choose a collection that exists.");
  }
  if (image && !(/^photo-[A-Za-z0-9-]{3,100}$/.test(image) || /^\/uploads\/[a-f0-9]{32}\.(jpg|png|webp)$/.test(image))) {
    throw new Error("Choose a valid uploaded product image.");
  }
  const available = input.available === undefined ? (existing ? existing.available : true) : input.available;
  if (typeof available !== "boolean") throw new Error("Availability must be true or false.");
  const featured = input.featured === undefined ? (existing ? existing.featured : false) : input.featured;
  if (typeof featured !== "boolean") throw new Error("Featured must be true or false.");
  const categoryMaterial = category === "Rings" || category === "Toe Rings"
    ? "Gold-plated stainless steel"
    : category === "Necklaces" || category === "Maang Tikkas" || category === "Anklets"
      ? "Gold-plated brass"
      : "Gold-plated alloy";

  return {
    id: existing ? existing.id : `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}-${Date.now().toString(36)}-${randomBytes(3).toString("hex")}`,
    name,
    category,
    collection,
    price: Math.round(price),
    badge,
    image: image || (existing && existing.image) || "",
    description,
    material: categoryMaterial,
    size: category === "Rings" || category === "Toe Rings" ? "1 inch / 2 inches / 2.5 inches" : "No size selection required",
    care: "Keep dry and store separately in a soft pouch.",
    available,
    featured,
    isDefault: existing ? existing.isDefault : false
  };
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

function listProducts(includeUnavailable = false) {
  const rows = database.prepare(
    `SELECT * FROM products WHERE id NOT IN (SELECT id FROM deleted_products) ${includeUnavailable ? "" : "AND available = 1"} ORDER BY name COLLATE NOCASE`
  ).all();
  return rows.map(productFromRow);
}

function listRemovedDefaultProductIds() {
  const unavailable = database.prepare("SELECT id FROM products WHERE is_default = 1 AND available = 0").all().map(row => row.id);
  const deleted = database.prepare("SELECT id FROM deleted_products").all().map(row => row.id);
  return [...new Set([...unavailable, ...deleted])];
}

function listCategories() {
  return database.prepare("SELECT name, description FROM categories ORDER BY name COLLATE NOCASE").all();
}

function listCollections() {
  return database.prepare("SELECT name, description, image FROM collections ORDER BY name COLLATE NOCASE").all();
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

function listOrders(limit = 100) {
  return database.prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT ?").all(limit).map(parseOrder);
}

function seedDefaultCatalog(input) {
  if (!Array.isArray(input) || input.length > 200) throw new Error("Invalid default product catalog.");
  const insertCategory = database.prepare("INSERT OR IGNORE INTO categories (name, description, updated_at) VALUES (?, '', ?)");
  const insertCollection = database.prepare("INSERT OR IGNORE INTO collections (name, description, image, updated_at) VALUES (?, '', ?, ?)");
  const insertProduct = database.prepare(`
    INSERT OR IGNORE INTO products
      (id, name, category, collection, price, badge, image, description, material, size, care, available, is_default, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1, ?)
  `);
  transaction(() => {
    for (const raw of input) {
      if (typeof raw.id !== "string" || !/^[a-z0-9-]{1,140}$/.test(raw.id)) {
        throw new Error("Default product catalog contains an invalid product ID.");
      }
      insertCategory.run(raw.category, now());
      insertCollection.run(raw.collection || raw.category, "", now());
      const product = validateProduct({ ...raw, collection: raw.collection || raw.category }, null);
      product.id = raw.id;
      product.isDefault = true;
      if (!database.prepare("SELECT 1 FROM deleted_products WHERE id = ?").get(product.id)) {
        insertProduct.run(
          product.id, product.name, product.category, product.collection, product.price,
          product.badge, product.image, product.description, product.material, product.size,
          product.care, now()
        );
      }
    }
  });
}

function persistProduct(product) {
  database.prepare(`
    INSERT INTO products
      (id, name, category, collection, price, badge, image, description, material, size, care, available, is_default, featured, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      name = excluded.name, category = excluded.category, collection = excluded.collection,
      price = excluded.price, badge = excluded.badge, image = excluded.image,
      description = excluded.description, material = excluded.material, size = excluded.size,
      care = excluded.care, available = excluded.available, featured = excluded.featured, updated_at = excluded.updated_at
  `).run(
    product.id, product.name, product.category, product.collection, product.price,
    product.badge, product.image, product.description, product.material, product.size,
    product.care, product.available ? 1 : 0, product.isDefault ? 1 : 0,
    product.featured ? 1 : 0, now()
  );
}

async function migrateJsonProductStore() {
  const legacyPath = path.join(dataDirectory, "products.json");
  try {
    const legacy = JSON.parse(await fs.readFile(legacyPath, "utf8"));
    if (!Array.isArray(legacy.products) || !Array.isArray(legacy.removedIds)) {
      throw new Error("Legacy product store has an invalid format.");
    }
    transaction(() => {
      for (const category of categories) {
        database.prepare("INSERT OR IGNORE INTO categories (name, description, updated_at) VALUES (?, '', ?)").run(category, now());
        database.prepare("INSERT OR IGNORE INTO collections (name, description, image, updated_at) VALUES (?, '', '', ?)").run(category, now());
      }
      for (const raw of legacy.products) {
        const category = categories.includes(raw.category) ? raw.category : "Earrings";
        const product = validateProduct({ ...raw, category, collection: category }, null);
        if (typeof raw.id === "string" && /^[a-z0-9-]{1,140}$/.test(raw.id)) product.id = raw.id;
        persistProduct(product);
      }
      for (const id of legacy.removedIds) {
        const row = database.prepare("SELECT id FROM products WHERE id = ?").get(id);
        if (row) database.prepare("UPDATE products SET available = 0 WHERE id = ?").run(id);
        else database.prepare("INSERT OR IGNORE INTO deleted_products (id, deleted_at) VALUES (?, ?)").run(id, now());
      }
    });
    await fs.rename(legacyPath, `${legacyPath}.migrated`);
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
}

function requireProductImage(request, response, next) {
  const contentType = request.get("content-type") || "";
  if (!["image/jpeg", "image/png", "image/webp"].includes(contentType)) {
    return response.status(400).json({ error: "Upload a JPG, PNG, or WebP image." });
  }
  express.raw({ type: contentType, limit: "5mb" })(request, response, error => {
    if (error) return next(error);
    const signatures = {
      "image/jpeg": data => data.length >= 3 && data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff,
      "image/png": data => data.length >= 8 && data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])),
      "image/webp": data => data.length >= 12 && data.toString("ascii", 0, 4) === "RIFF" && data.toString("ascii", 8, 12) === "WEBP"
    };
    if (!Buffer.isBuffer(request.body) || !request.body.length || !signatures[contentType](request.body)) {
      return response.status(400).json({ error: "The uploaded file is not a valid image." });
    }
    next();
  });
}

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Too many login attempts. Wait 15 minutes and try again." }
});

app.get("/api/health", (_request, response) => {
  response.json({ ok: true, service: "noor-jewellery", timestamp: now() });
});

app.get("/api/settings", (_request, response) => {
  response.json({ settings: getWebsiteSettings() });
});

app.get("/api/products", (_request, response) => {
  response.json({
    products: listProducts(),
    removedIds: listRemovedDefaultProductIds(),
    categories: listCategories(),
    collections: listCollections()
  });
});

app.post("/api/auth/login", requireTrustedOrigin, loginLimiter, (request, response, next) => {
  const supplied = typeof request.body.password === "string" ? request.body.password : "";
  if (supplied.length > 1024) return response.status(400).json({ error: "Password is too long." });
  const configuredHash = scryptSync(adminPassword, sessionSecret, 64);
  const suppliedHash = scryptSync(supplied, sessionSecret, 64);
  if (!timingSafeEqual(configuredHash, suppliedHash)) {
    return response.status(401).json({ error: "Incorrect admin password." });
  }
  request.session.regenerate(error => {
    if (error) return next(error);
    request.session.isAdmin = true;
    request.session.save(saveError => {
      if (saveError) return next(saveError);
      response.json({ authenticated: true });
    });
  });
});

app.get("/api/auth/session", (request, response) => {
  response.json({ authenticated: request.session && request.session.isAdmin === true });
});

app.post("/api/auth/logout", requireTrustedOrigin, requireAdmin, (request, response, next) => {
  request.session.destroy(error => {
    if (error) return next(error);
    response.clearCookie("noor.sid", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
    });
    response.json({ authenticated: false });
  });
});

app.post("/api/admin/bootstrap", requireTrustedOrigin, requireAdmin, (request, response) => {
  try {
    seedDefaultCatalog(request.body.products);
    database.prepare("INSERT INTO app_metadata (key, value) VALUES ('catalog_seeded', 'true') ON CONFLICT(key) DO UPDATE SET value = 'true'").run();
    response.json({
      products: listProducts(true),
      removedIds: listRemovedDefaultProductIds(),
      categories: listCategories(),
      collections: listCollections(),
      settings: getWebsiteSettings(),
      orders: listOrders(10),
      totalOrders: database.prepare("SELECT count(*) AS total FROM orders").get().total,
      pendingOrders: database.prepare("SELECT count(*) AS total FROM orders WHERE status IN ('Order placed', 'Pending', 'Confirmed', 'Processing')").get().total,
      completedOrders: database.prepare("SELECT count(*) AS total FROM orders WHERE status IN ('Delivered', 'Completed')").get().total
    });
  } catch (error) {
    response.status(400).json({ error: error.message });
  }
});

app.get("/api/admin/dashboard", requireTrustedOrigin, requireAdmin, (_request, response) => {
  response.json({
    products: listProducts(true),
    removedIds: listRemovedDefaultProductIds(),
    categories: listCategories(),
    collections: listCollections(),
    settings: getWebsiteSettings(),
    orders: listOrders(100),
    recentOrders: listOrders(5),
    totalOrders: database.prepare("SELECT count(*) AS total FROM orders").get().total,
    pendingOrders: database.prepare("SELECT count(*) AS total FROM orders WHERE status IN ('Order placed', 'Pending', 'Confirmed', 'Processing')").get().total,
    completedOrders: database.prepare("SELECT count(*) AS total FROM orders WHERE status IN ('Delivered', 'Completed')").get().total
  });
});

app.get("/api/admin/settings", requireTrustedOrigin, requireAdmin, (_request, response) => {
  response.json({ settings: getWebsiteSettings() });
});

app.put("/api/admin/settings", requireTrustedOrigin, requireAdmin, (request, response) => {
  let settings;
  try {
    settings = validateWebsiteSettings(request.body);
  } catch (error) {
    response.status(400).json({ error: error.message });
    return;
  }
  database.prepare(`
    INSERT INTO app_metadata (key, value) VALUES ('website_settings', ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value
  `).run(JSON.stringify(settings));
  response.json({ settings });
});

app.get("/api/admin/products", requireTrustedOrigin, requireAdmin, (_request, response) => {
  response.json({ products: listProducts(true) });
});

app.post("/api/admin/products", requireTrustedOrigin, requireAdmin, (request, response) => {
  try {
    const product = validateProduct(request.body);
    persistProduct(product);
    response.status(201).json({ product: productFromRow(database.prepare("SELECT * FROM products WHERE id = ?").get(product.id)) });
  } catch (error) {
    response.status(400).json({ error: error.message });
  }
});

app.put("/api/admin/products/:id", requireTrustedOrigin, requireAdmin, (request, response) => {
  const existingRow = database.prepare("SELECT * FROM products WHERE id = ?").get(request.params.id);
  if (!existingRow) return response.status(404).json({ error: "Product not found." });
  try {
    const product = validateProduct(request.body, productFromRow(existingRow));
    persistProduct(product);
    response.json({ product: productFromRow(database.prepare("SELECT * FROM products WHERE id = ?").get(product.id)) });
  } catch (error) {
    response.status(400).json({ error: error.message });
  }
});

app.patch("/api/admin/products/:id/availability", requireTrustedOrigin, requireAdmin, (request, response) => {
  if (typeof request.body.available !== "boolean") return response.status(400).json({ error: "Availability must be true or false." });
  const result = database.prepare("UPDATE products SET available = ?, updated_at = ? WHERE id = ?")
    .run(request.body.available ? 1 : 0, now(), request.params.id);
  if (!result.changes) return response.status(404).json({ error: "Product not found." });
  response.json({ ok: true, available: request.body.available });
});

app.delete("/api/admin/products/:id", requireTrustedOrigin, requireAdmin, asyncRoute(async (request, response) => {
  const product = database.prepare("SELECT * FROM products WHERE id = ?").get(request.params.id);
  const alreadyDeleted = database.prepare("SELECT 1 FROM deleted_products WHERE id = ?").get(request.params.id);
  if (!product || alreadyDeleted) return response.status(404).json({ error: "Product not found." });
  transaction(() => {
    database.prepare("DELETE FROM products WHERE id = ?").run(request.params.id);
    database.prepare("INSERT OR IGNORE INTO deleted_products (id, deleted_at) VALUES (?, ?)").run(request.params.id, now());
  });
  if (!product.is_default && product.image.startsWith("/uploads/")) {
    const filename = path.basename(product.image);
    await fs.rm(path.join(uploadsDirectory, filename), { force: true });
  }
  response.json({ ok: true });
}));

app.post("/api/admin/uploads", requireTrustedOrigin, requireAdmin, requireProductImage, asyncRoute(async (request, response) => {
  const extension = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[request.get("content-type")];
  const filename = `${randomBytes(16).toString("hex")}.${extension}`;
  await fs.mkdir(uploadsDirectory, { recursive: true });
  await fs.writeFile(path.join(uploadsDirectory, filename), request.body, { flag: "wx" });
  response.status(201).json({ image: `/uploads/${filename}` });
}));

app.get("/api/admin/categories", requireTrustedOrigin, requireAdmin, (_request, response) => {
  response.json({ categories: listCategories() });
});

app.post("/api/admin/categories", requireTrustedOrigin, requireAdmin, (request, response) => {
  try {
    const name = text(request.body.name, 60, "Category name");
    const description = optionalText(request.body.description, 240, "Category description");
    transaction(() => {
      database.prepare("INSERT INTO categories (name, description, updated_at) VALUES (?, ?, ?)").run(name, description, now());
      database.prepare("INSERT OR IGNORE INTO collections (name, description, updated_at) VALUES (?, ?, ?)").run(name, description, now());
    });
    response.status(201).json({ category: { name, description } });
  } catch (error) {
    response.status(400).json({ error: error.message.includes("UNIQUE") ? "That category already exists." : error.message });
  }
});

app.put("/api/admin/categories/:name", requireTrustedOrigin, requireAdmin, (request, response) => {
  const previousName = request.params.name;
  try {
    const name = text(request.body.name, 60, "Category name");
    const description = optionalText(request.body.description, 240, "Category description");
    const updated = transaction(() => {
      if (!database.prepare("SELECT 1 FROM categories WHERE name = ?").get(previousName)) return false;
      const hasMatchingCollection = database.prepare("SELECT 1 FROM collections WHERE name = ?").get(previousName);
      database.prepare("UPDATE products SET category = ?, updated_at = ? WHERE category = ?")
        .run(name, now(), previousName);
      if (hasMatchingCollection) {
        database.prepare("UPDATE products SET collection = ?, updated_at = ? WHERE category = ? AND collection = ?")
          .run(name, now(), name, previousName);
      }
      database.prepare("UPDATE categories SET name = ?, description = ?, updated_at = ? WHERE name = ?")
        .run(name, description, now(), previousName);
      if (hasMatchingCollection) {
        database.prepare("UPDATE collections SET name = ?, description = ?, updated_at = ? WHERE name = ?")
          .run(name, description, now(), previousName);
      }
      return true;
    });
    if (!updated) return response.status(404).json({ error: "Category not found." });
    response.json({ category: { name, description } });
  } catch (error) {
    response.status(error.message.includes("UNIQUE") ? 409 : 400).json({
      error: error.message.includes("UNIQUE") ? "That category or matching collection name already exists." : error.message
    });
  }
});

app.delete("/api/admin/categories/:name", requireTrustedOrigin, requireAdmin, (request, response) => {
  const name = request.params.name;
  if (database.prepare("SELECT 1 FROM products WHERE category = ?").get(name)) {
    return response.status(409).json({ error: "Move or remove products in this category first." });
  }
  const result = database.prepare("DELETE FROM categories WHERE name = ?").run(name);
  if (!result.changes) return response.status(404).json({ error: "Category not found." });
  response.json({ ok: true });
});

app.get("/api/admin/collections", requireTrustedOrigin, requireAdmin, (_request, response) => {
  response.json({ collections: listCollections() });
});

app.post("/api/admin/collections", requireTrustedOrigin, requireAdmin, (request, response) => {
  try {
    const name = text(request.body.name, 60, "Collection name");
    const description = optionalText(request.body.description, 240, "Collection description");
    const image = optionalText(request.body.image, 180, "Collection image");
    if (image && !(/^photo-[A-Za-z0-9-]{3,100}$/.test(image) || /^\/uploads\/[a-f0-9]{32}\.(jpg|png|webp)$/.test(image))) {
      throw new Error("Choose a valid uploaded collection image.");
    }
    database.prepare("INSERT INTO collections (name, description, image, updated_at) VALUES (?, ?, ?, ?)").run(name, description, image, now());
    response.status(201).json({ collection: { name, description, image } });
  } catch (error) {
    response.status(400).json({ error: error.message.includes("UNIQUE") ? "That collection already exists." : error.message });
  }
});

app.put("/api/admin/collections/:name", requireTrustedOrigin, requireAdmin, (request, response) => {
  const previousName = request.params.name;
  try {
    const name = text(request.body.name, 60, "Collection name");
    const description = optionalText(request.body.description, 240, "Collection description");
    const image = optionalText(request.body.image, 180, "Collection image");
    if (image && !(/^photo-[A-Za-z0-9-]{3,100}$/.test(image) || /^\/uploads\/[a-f0-9]{32}\.(jpg|png|webp)$/.test(image))) {
      throw new Error("Choose a valid uploaded collection image.");
    }
    const updated = transaction(() => {
      const current = database.prepare("SELECT image FROM collections WHERE name = ?").get(previousName);
      if (!current) return false;
      database.prepare("UPDATE collections SET name = ?, description = ?, image = ?, updated_at = ? WHERE name = ?")
        .run(name, description, image || current.image, now(), previousName);
      database.prepare("UPDATE products SET collection = ?, updated_at = ? WHERE collection = ?")
        .run(name, now(), previousName);
      return true;
    });
    if (!updated) return response.status(404).json({ error: "Collection not found." });
    response.json({ collection: { name, description, image } });
  } catch (error) {
    response.status(error.message.includes("UNIQUE") ? 409 : 400).json({
      error: error.message.includes("UNIQUE") ? "That collection name already exists." : error.message
    });
  }
});

app.delete("/api/admin/collections/:name", requireTrustedOrigin, requireAdmin, (request, response) => {
  const name = request.params.name;
  if (database.prepare("SELECT 1 FROM products WHERE collection = ?").get(name)) {
    return response.status(409).json({ error: "Move or remove products in this collection first." });
  }
  const result = database.prepare("DELETE FROM collections WHERE name = ?").run(name);
  if (!result.changes) return response.status(404).json({ error: "Collection not found." });
  response.json({ ok: true });
});

app.get("/api/admin/orders", requireTrustedOrigin, requireAdmin, (_request, response) => {
  response.json({ orders: listOrders(500) });
});

app.put("/api/admin/orders/:id", requireTrustedOrigin, requireAdmin, (request, response) => {
  if (!orderStatuses.includes(request.body.status)) return response.status(400).json({ error: "Choose a valid order status." });
  const result = database.prepare("UPDATE orders SET status = ? WHERE id = ?").run(request.body.status, request.params.id);
  if (!result.changes) return response.status(404).json({ error: "Order not found." });
  response.json({ order: parseOrder(database.prepare("SELECT * FROM orders WHERE id = ?").get(request.params.id)) });
});

app.delete("/api/admin/orders/:id", requireTrustedOrigin, requireAdmin, (request, response) => {
  const result = database.prepare("DELETE FROM orders WHERE id = ?").run(request.params.id);
  if (!result.changes) return response.status(404).json({ error: "Order not found." });
  response.json({ ok: true });
});

function validateOrder(input) {
  if (!input || typeof input !== "object" || !Array.isArray(input.items) || input.items.length < 1 || input.items.length > 50) {
    throw new Error("An order must contain between 1 and 50 items.");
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
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) throw new Error("Enter a valid email address.");
  const items = input.items.map(item => {
    const name = text(item.name, 120, "Product name");
    const id = text(item.id, 160, "Product ID");
    const quantity = Number(item.quantity);
    const price = Number(item.price);
    if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 50 || !Number.isSafeInteger(price) || price < 1 || price > 1000000) {
      throw new Error("Order item quantity or price is invalid.");
    }
    const storedProduct = database.prepare("SELECT id, name, category, price, available FROM products WHERE id = ?").get(id);
    const catalogSeeded = database.prepare("SELECT value FROM app_metadata WHERE key = 'catalog_seeded'").get();
    if (storedProduct && !storedProduct.available) throw new Error(`${name} is currently unavailable.`);
    if (!storedProduct && catalogSeeded && catalogSeeded.value === "true") {
      throw new Error(`${name} is no longer available.`);
    }
    return {
      id,
      name: storedProduct ? storedProduct.name : name,
      category: storedProduct ? storedProduct.category : optionalText(item.category, 60, "Product category"),
      price: storedProduct ? storedProduct.price : price,
      quantity,
      selectedSize: optionalText(item.selectedSize, 40, "Selected size")
    };
  });
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const payment = ["cod", "card", "jazzcash"].includes(input.payment) ? input.payment : "";
  if (!payment) throw new Error("Choose a valid payment method.");
  const advance = payment === "cod" ? 0 : Math.round(subtotal * 0.02);
  const paymentLabel = payment === "cod" ? "Cash on Delivery" : payment === "jazzcash" ? "JazzCash (advance)" : "Card payment (advance)";
  const deliveryTime = text(input.deliveryTime, 80, "Delivery time");
  const id = `NJ-${Date.now().toString(36).toUpperCase()}-${randomBytes(4).toString("hex").toUpperCase()}`;
  const accessToken = randomBytes(32).toString("base64url");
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
    deliveryTime,
    createdAt: now()
  };
}

function orderText(order) {
  return [
    `Noor Jewellery order ${order.id}`,
    `Status: ${order.status}`,
    `Customer: ${order.customer.name}`,
    `Phone: ${order.customer.phone}`,
    `Address: ${order.customer.address}, ${order.customer.city}`,
    `Preferred delivery: ${order.deliveryTime}`,
    `Payment: ${order.paymentLabel}`,
    `Payable: Rs. ${order.payable.toLocaleString("en-PK")}`,
    "",
    ...order.items.map(item => `${item.name} x ${item.quantity}`)
  ].join("\n");
}

function isValidEmail(value) {
  return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

app.get("/api/orders/:id", (request, response) => {
  const accessToken = request.get("x-order-access-token") || "";
  const row = database.prepare("SELECT * FROM orders WHERE id = ?").get(request.params.id);
  if (!row || !/^[A-Za-z0-9_-]{43}$/.test(accessToken) || !/^[a-f0-9]{64}$/.test(row.access_token_hash || "")) {
    return response.status(404).json({ error: "Order not found." });
  }
  const suppliedHash = createHash("sha256").update(accessToken).digest();
  const storedHash = Buffer.from(row.access_token_hash, "hex");
  if (!timingSafeEqual(suppliedHash, storedHash)) {
    return response.status(404).json({ error: "Order not found." });
  }
  const order = parseOrder(row);
  response.json({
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
});

async function sendOrderEmails(order) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.OWNER_EMAIL) return;
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: process.env.OWNER_EMAIL,
    subject: `New Noor Jewellery order ${order.id}`,
    text: orderText(order),
    replyTo: isValidEmail(order.customer.email) ? order.customer.email : undefined
  });
}

app.post("/api/orders", (request, response) => {
  let order;
  try {
    order = validateOrder(request.body);
  } catch (error) {
    return response.status(400).json({ error: error.message });
  }
  database.prepare(`
    INSERT INTO orders (id, status, customer_json, items_json, subtotal, advance, payable, payment, payment_label, delivery_time, created_at, access_token_hash)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    order.id, order.status, JSON.stringify(order.customer), JSON.stringify(order.items),
    order.subtotal, order.advance, order.payable, order.payment, order.paymentLabel,
    order.deliveryTime, order.createdAt, createHash("sha256").update(order.accessToken).digest("hex")
  );
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.OWNER_EMAIL) {
    sendOrderEmails(order).catch(error => console.error("Order email notification failed:", error.message));
  }
  response.status(201).json({ order });
});

app.use((request, response) => {
  if (request.path.startsWith("/api/")) return response.status(404).json({ error: "API endpoint not found." });
  response.status(404).sendFile(path.join(__dirname, "index.html"));
});

app.use(jsonError);

async function start() {
  await fs.mkdir(dataDirectory, { recursive: true });
  for (const category of categories) {
    database.prepare("INSERT OR IGNORE INTO categories (name, description, updated_at) VALUES (?, '', ?)").run(category, now());
    database.prepare("INSERT OR IGNORE INTO collections (name, description, image, updated_at) VALUES (?, '', '', ?)").run(category, now());
  }
  await migrateJsonProductStore();
  const server = app.listen(port, () => {
    console.log(`Noor Jewellery server listening on http://localhost:${port}`);
  });
  server.on("error", error => {
    console.error(error.code === "EADDRINUSE"
      ? `Port ${port} is already in use. Set PORT to another available port.`
      : "Could not start the Noor Jewellery HTTP server:", error.message);
    process.exitCode = 1;
  });
}

start().catch(error => {
  console.error("Could not start Noor Jewellery server:", error.message);
  process.exitCode = 1;
});
