# Noor Jewellery

## Local development

Use Node.js 22.13 or newer.

1. Copy `.env.example` to `.env` if you do not already have a local `.env`.
2. Set `ADMIN_PASSWORD` (at least 7 characters; a longer unique password is strongly recommended) and a long random `SESSION_SECRET` in `.env`.
3. Run `npm.cmd install`, then `npm.cmd start` in Windows PowerShell (`npm install` and `npm start` work in other shells).
4. Open `http://localhost:3000`. The protected dashboard is at `/admin.html`.

Product, order, category, collection, session, and uploaded-image data is stored under `DATA_DIR` (default: `.data`). Keep this directory on persistent storage when hosting the backend.
New orders can refresh their status on the **My Orders** page in the browser that placed them. The browser stores a per-order access token; the server stores only its hash. Older locally saved orders remain visible but cannot retrieve server status updates.
Website name, tagline, logo, contact details, address, and social links are managed from the authenticated dashboard and stored in SQLite. Public pages load them from `/api/settings`; uploaded logos are served from the backend’s persistent `DATA_DIR/uploads` directory.

Email order notifications are optional. To enable them, configure valid `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, and `OWNER_EMAIL` values. Orders are still saved if email delivery fails; check the server log for notification errors. For Gmail, use an app password rather than the account password.

## Deploy the complete site on Render

The [Render Blueprint](https://render.com/deploy?repo=https%3A%2F%2Fgithub.com%2Fibrarkhalid062%2Fproject-01) runs the website and its API on the same origin, so admin sessions work without third-party cookies. Enter a new, long, unique `ADMIN_PASSWORD` in Render's private environment-variable prompt. The blueprint generates `SESSION_SECRET` and mounts persistent storage at `/var/data`. The Starter web service and persistent disk may incur charges.

Do not put passwords or other secrets in GitHub, source files, or chat. GitHub Pages can still host the static storefront, but it cannot run the admin API; use the Render service URL for the working admin page.

## Separate frontend and API hosting

GitHub Pages serves static files and cannot run this Node.js API. Host this project’s Node server separately on a Node.js host with persistent disk storage. Configure these backend environment variables there:

- `ADMIN_PASSWORD`: admin login password.
- `SESSION_SECRET`: a private random value of at least 32 characters.
- `FRONTEND_ORIGINS`: comma-separated exact origins allowed to call the API, such as `https://yourname.github.io`.
- `DATA_DIR`: persistent writable directory for SQLite and uploaded pictures.
- `NODE_ENV=production`: enables secure session cookies.
- `PORT`: supplied by most hosting providers.

Before publishing the static frontend, set the public API origin and generate `api-config.js`:

```powershell
$env:API_BASE_URL = "https://your-api-host.example"
npm.cmd run configure:frontend
```

Then publish the HTML files, `app.js`, `styles.css`, and generated `api-config.js` to GitHub Pages. `API_BASE_URL` is a public URL, not a secret. Do not put passwords or private keys in the frontend.

For cross-origin session cookies, both sites must use HTTPS and the API must allow the exact GitHub Pages origin in `FRONTEND_ORIGINS`. Browsers that block third-party cookies may require serving the frontend and API on the same site/custom domain.
