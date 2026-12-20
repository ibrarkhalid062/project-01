const fs = require("node:fs");
const path = require("node:path");

const apiBaseUrl = (process.env.API_BASE_URL || "").trim().replace(/\/+$/, "");
if (apiBaseUrl) {
  let parsedUrl;
  try {
    parsedUrl = new URL(apiBaseUrl);
  } catch {
    throw new Error("API_BASE_URL must be an absolute HTTPS URL.");
  }
  if (parsedUrl.protocol !== "https:" && parsedUrl.hostname !== "localhost" && parsedUrl.hostname !== "127.0.0.1") {
    throw new Error("API_BASE_URL must use HTTPS except for localhost development.");
  }
  if (parsedUrl.username || parsedUrl.password || parsedUrl.search || parsedUrl.hash || parsedUrl.pathname !== "/") {
    throw new Error("API_BASE_URL must be the API origin only, without credentials, path, query, or hash.");
  }
}

const config = `window.NOOR_CONFIG = Object.freeze({ apiBaseUrl: ${JSON.stringify(apiBaseUrl)} });\n`;
fs.writeFileSync(path.join(__dirname, "..", "api-config.js"), config, "utf8");
console.log(`Frontend API URL configured${apiBaseUrl ? ` for ${new URL(apiBaseUrl).origin}` : " for same-origin local hosting"}.`);
