const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const output = path.join(root, "dist");
const publicFiles = [
  "about.html", "admin.html", "cart.html", "checkout.html", "collections.html",
  "contact.html", "delivery.html", "faq.html", "index.html", "orders.html",
  "privacy.html", "product.html", "returns.html", "shop.html",
  "app.js", "api-config.js", "styles.css"
];

fs.mkdirSync(output, { recursive: true });
for (const filename of publicFiles) {
  fs.copyFileSync(path.join(root, filename), path.join(output, filename));
}
fs.writeFileSync(path.join(output, "_routes.json"), JSON.stringify({
  version: 1,
  include: ["/api/*", "/uploads/*"],
  exclude: []
}, null, 2) + "\n");
fs.writeFileSync(path.join(output, "_headers"), [
  "/*",
  "  X-Content-Type-Options: nosniff",
  "  Referrer-Policy: strict-origin-when-cross-origin",
  "  X-Frame-Options: DENY",
  "  Permissions-Policy: camera=(), microphone=(), geolocation=()",
  "  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' https: data: blob:; connect-src 'self' https:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
  ""
].join("\n"), "utf8");
