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
  sid_hash TEXT PRIMARY KEY,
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

CREATE TABLE IF NOT EXISTS login_attempts (
  ip_hash TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  attempts INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS sessions_expire_idx ON sessions(expire);
CREATE INDEX IF NOT EXISTS orders_created_idx ON orders(created_at);

INSERT OR IGNORE INTO app_metadata (key, value)
VALUES (
  'website_settings',
  '{"name":"Noor Jewellery","logo":"","phone":"+92 304 5172547","email":"atyaquiz@gmail.com","whatsapp":"923045172547","tagline":"Jewellery for the everyday moments and all the ones worth celebrating. Thoughtfully chosen, made to be yours.","address":"","instagram":"","facebook":""}'
);

INSERT OR IGNORE INTO categories (name, description, updated_at) VALUES
  ('Earrings', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Necklaces', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Bracelets', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Rings', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Anklets', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Bangles', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Jewellery Sets', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Maang Tikkas', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Toe Rings', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now'));

INSERT OR IGNORE INTO collections (name, description, image, updated_at) VALUES
  ('Earrings', '', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Necklaces', '', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Bracelets', '', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Rings', '', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Anklets', '', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Bangles', '', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Jewellery Sets', '', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Maang Tikkas', '', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('Toe Rings', '', '', strftime('%Y-%m-%dT%H:%M:%fZ', 'now'));
