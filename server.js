import express from 'express';
import { randomInt } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(root, 'data');
mkdirSync(dataDir, { recursive: true });

const db = new DatabaseSync(path.join(dataDir, 'lecrin.sqlite'));
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    confirmation_code TEXT NOT NULL UNIQUE,
    boutique_id TEXT NOT NULL,
    boutique_city TEXT NOT NULL,
    guest_name TEXT NOT NULL,
    guest_email TEXT NOT NULL,
    preferred_date TEXT NOT NULL,
    consultation_type TEXT NOT NULL,
    prepare_garments INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_number TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    email TEXT NOT NULL,
    delivery_method TEXT NOT NULL CHECK (delivery_method IN ('courier', 'salon')),
    address TEXT,
    total_cents INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id TEXT NOT NULL,
    product_name TEXT NOT NULL,
    size TEXT NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price_cents INTEGER NOT NULL
  );
`);

const app = express();
app.use(express.json({ limit: '100kb' }));
app.use(express.static(path.join(root, 'dist')));

const text = (value, max = 200) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const emailLooksValid = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const catalog = new Map([
  ['belted-cashmere-overcoat', { name: 'Saint-Honoré Belted Overcoat', priceCents: 385000 }],
  ['sculpted-calfskin-tote', { name: 'L’Atelier Architectural Tote', priceCents: 229000 }],
  ['heavyweight-merino-turtleneck', { name: 'Oatmeal Ribbed Merino Knit', priceCents: 94000 }],
  ['pleated-wool-silk-trousers', { name: 'Mercer Pleated Wide Trousers', priceCents: 118000 }],
  ['square-toe-calfskin-boot', { name: 'Aoyama Square-Toe Ankle Boot', priceCents: 139000 }],
  ['virgin-wool-atelier-blazer', { name: 'Brera Double-Breasted Blazer', priceCents: 215000 }],
]);

app.get('/api/health', (_req, res) => res.json({ ok: true, database: 'SQLite local' }));

app.post('/api/appointments', (req, res) => {
  const boutiqueId = text(req.body?.boutiqueId, 100);
  const boutiqueCity = text(req.body?.boutiqueCity, 100);
  const guestName = text(req.body?.guestName, 120);
  const guestEmail = text(req.body?.guestEmail, 254);
  const preferredDate = text(req.body?.preferredDate, 10);
  const consultationType = text(req.body?.consultationType, 60);
  const prepareGarments = req.body?.prepareGarments === true;
  if (!boutiqueId || !boutiqueCity || !guestName || !emailLooksValid(guestEmail) || !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate) || !consultationType) {
    return res.status(400).json({ error: 'Revisa los datos de la cita e inténtalo de nuevo.' });
  }
  const confirmationCode = `LE-${randomInt(1000, 10000)}`;
  try {
    db.prepare(`INSERT INTO appointments
      (confirmation_code, boutique_id, boutique_city, guest_name, guest_email, preferred_date, consultation_type, prepare_garments)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(confirmationCode, boutiqueId, boutiqueCity, guestName, guestEmail, preferredDate, consultationType, prepareGarments ? 1 : 0);
    return res.status(201).json({ confirmationCode });
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(503).json({ error: 'No se pudo generar el código. Inténtalo otra vez.' });
    console.error('Appointment save failed:', error.message);
    return res.status(500).json({ error: 'No se pudo guardar la cita en la base local.' });
  }
});

app.post('/api/orders', (req, res) => {
  const customerName = text(req.body?.customerName, 120);
  const email = text(req.body?.email, 254);
  const deliveryMethod = req.body?.deliveryMethod;
  const address = text(req.body?.address, 300);
  const items = req.body?.items;
  if (!customerName || !emailLooksValid(email) || !['courier', 'salon'].includes(deliveryMethod) || (deliveryMethod === 'courier' && !address) || !Array.isArray(items) || items.length < 1 || items.length > 50) {
    return res.status(400).json({ error: 'Revisa los datos del pedido e inténtalo de nuevo.' });
  }
  const normalizedItems = items.map((item) => {
    const productId = text(item?.productId, 100);
    const product = catalog.get(productId);
    return {
      productId,
      productName: product?.name ?? '',
      size: text(item?.size, 30),
      quantity: Number(item?.quantity),
      unitPriceCents: product?.priceCents,
    };
  });
  if (normalizedItems.some((item) => !item.productId || !item.productName || !item.size || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99)) {
    return res.status(400).json({ error: 'Hay un producto inválido en el pedido.' });
  }
  const totalCents = normalizedItems.reduce((sum, item) => sum + item.quantity * item.unitPriceCents, 0);
  const orderNumber = `LE-${randomInt(2000, 10000)}`;
  try {
    db.exec('BEGIN IMMEDIATE');
    const result = db.prepare(`INSERT INTO orders (order_number, customer_name, email, delivery_method, address, total_cents)
      VALUES (?, ?, ?, ?, ?, ?)`)
      .run(orderNumber, customerName, email, deliveryMethod, deliveryMethod === 'courier' ? address : null, totalCents);
    const insertItem = db.prepare(`INSERT INTO order_items (order_id, product_id, product_name, size, quantity, unit_price_cents) VALUES (?, ?, ?, ?, ?, ?)`);
    for (const item of normalizedItems) insertItem.run(result.lastInsertRowid, item.productId, item.productName, item.size, item.quantity, item.unitPriceCents);
    db.exec('COMMIT');
    return res.status(201).json({ orderNumber, total: totalCents / 100 });
  } catch (error) {
    try { db.exec('ROLLBACK'); } catch { /* no open transaction */ }
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(503).json({ error: 'No se pudo generar el número de pedido. Inténtalo otra vez.' });
    console.error('Order save failed:', error.message);
    return res.status(500).json({ error: 'No se pudo guardar el pedido en la base local.' });
  }
});

const port = Number(process.env.PORT || process.env.API_PORT || 3001);
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  return res.sendFile(path.join(root, 'dist', 'index.html'));
});
app.listen(port, () => console.log(`Servidor listo en el puerto ${port}`));

