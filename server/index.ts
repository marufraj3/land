import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Database from 'better-sqlite3';
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { INITIAL_PRODUCT_CONFIG } from '../src/data/defaultConfig.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
if (process.env.NODE_ENV === 'production' && (!process.env.JWT_SECRET || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD)) {
  throw new Error('Production requires JWT_SECRET, ADMIN_EMAIL and ADMIN_PASSWORD in .env');
}
const dataDir = path.resolve(root, process.env.DATA_DIR || 'data');
const uploadDir = path.join(dataDir, 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const db = new Database(path.join(dataDir, 'landing-pages.sqlite'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS pages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published')),
  config_json TEXT NOT NULL,
  sections_json TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  page_id TEXT NOT NULL,
  full_name TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  address TEXT NOT NULL,
  city_area TEXT NOT NULL,
  selected_color TEXT NOT NULL,
  selected_size TEXT NOT NULL,
  selected_offer_id TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  product_price REAL NOT NULL,
  delivery_fee REAL NOT NULL,
  total_amount REAL NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(page_id) REFERENCES pages(id)
);
CREATE INDEX IF NOT EXISTS idx_orders_page ON orders(page_id);
CREATE INDEX IF NOT EXISTS idx_orders_mobile ON orders(mobile_number);
`);

// Safe column migrations for upsell features
try {
  db.exec(`ALTER TABLE orders ADD COLUMN upsell_added INTEGER DEFAULT 0`);
} catch {}
try {
  db.exec(`ALTER TABLE orders ADD COLUMN upsell_price REAL DEFAULT 0`);
} catch {}

const defaultSections = [
  'hero','trust','gallery','video','features','colors','sizes','reviews','offers','faq','order','finalCta'
].map((type, order) => ({ id: `${type}-default`, type, enabled: true, order }));

if (!(db.prepare('SELECT id FROM users LIMIT 1').get())) {
  const email = process.env.ADMIN_EMAIL || 'admin@example.com';
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  db.prepare('INSERT INTO users(email,password_hash,name) VALUES(?,?,?)')
    .run(email, bcrypt.hashSync(password, 12), 'Administrator');
}
if (!(db.prepare('SELECT id FROM pages LIMIT 1').get())) {
  db.prepare('INSERT INTO pages(id,name,slug,status,config_json,sections_json) VALUES(?,?,?,?,?,?)')
    .run(crypto.randomUUID(), 'Main Landing Page', 'home', 'published', JSON.stringify(INITIAL_PRODUCT_CONFIG), JSON.stringify(defaultSections));
}

const app = express();
app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(uploadDir, { maxAge: '7d' }));

const secret = process.env.JWT_SECRET || 'development-only-change-this-secret';
const sign = (user: any) => jwt.sign({ sub: user.id, email: user.email, name: user.name }, secret, { expiresIn: '12h' });
const auth: express.RequestHandler = (req, res, next) => {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
  try { (req as any).user = jwt.verify(token || '', secret); next(); }
  catch { res.status(401).json({ message: 'Unauthorized' }); }
};
const loginLimiter = rateLimit({ windowMs: 15 * 60_000, limit: 10, standardHeaders: true, legacyHeaders: false });
const orderLimiter = rateLimit({ windowMs: 10 * 60_000, limit: 20, standardHeaders: true, legacyHeaders: false });

function serializePage(row: any) {
  return { id: row.id, name: row.name, slug: row.slug, status: row.status,
    config: JSON.parse(row.config_json), sections: JSON.parse(row.sections_json),
    createdAt: row.created_at, updatedAt: row.updated_at };
}
const cleanSlug = (value: unknown) => String(value || '').trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '');

app.post('/api/auth/login', loginLimiter, (req, res) => {
  const user: any = db.prepare('SELECT * FROM users WHERE email=?').get(String(req.body?.email || '').toLowerCase());
  if (!user || !bcrypt.compareSync(String(req.body?.password || ''), user.password_hash)) return res.status(401).json({ message: 'ইমেইল বা পাসওয়ার্ড সঠিক নয়' });
  res.json({ token: sign(user), user: { id: user.id, email: user.email, name: user.name } });
});

app.get('/api/auth/me', auth, (req, res) => res.json({ user: (req as any).user }));
app.get('/api/public/pages/:slug', (req, res) => {
  const row: any = db.prepare("SELECT * FROM pages WHERE slug=? AND status='published'").get(req.params.slug);
  if (!row) return res.status(404).json({ message: 'Landing page পাওয়া যায়নি' });
  res.json({ page: serializePage(row) });
});
app.get('/api/admin/pages', auth, (_req, res) => {
  const rows = db.prepare('SELECT * FROM pages ORDER BY updated_at DESC').all();
  res.json({ pages: rows.map(serializePage) });
});
app.post('/api/admin/pages', auth, (req, res) => {
  const source: any = req.body?.duplicateFrom ? db.prepare('SELECT * FROM pages WHERE id=?').get(req.body.duplicateFrom) : null;
  const slug = cleanSlug(req.body?.slug);
  if (!slug) return res.status(400).json({ message: 'Valid slug প্রয়োজন' });
  const page = { id: crypto.randomUUID(), name: String(req.body?.name || 'New Landing Page').slice(0,120), slug,
    status: 'draft', config: source ? JSON.parse(source.config_json) : INITIAL_PRODUCT_CONFIG,
    sections: source ? JSON.parse(source.sections_json) : defaultSections };
  try {
    db.prepare('INSERT INTO pages(id,name,slug,status,config_json,sections_json) VALUES(?,?,?,?,?,?)')
      .run(page.id,page.name,page.slug,page.status,JSON.stringify(page.config),JSON.stringify(page.sections));
    res.status(201).json({ page });
  } catch { res.status(409).json({ message: 'এই slug আগে থেকেই ব্যবহার হয়েছে' }); }
});
app.put('/api/admin/pages/:id', auth, (req, res) => {
  const current: any = db.prepare('SELECT * FROM pages WHERE id=?').get(req.params.id);
  if (!current) return res.status(404).json({ message: 'Page not found' });
  const slug = cleanSlug(req.body?.slug ?? current.slug);
  const status = req.body?.status === 'published' ? 'published' : 'draft';
  try {
    db.prepare(`UPDATE pages SET name=?,slug=?,status=?,config_json=?,sections_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`)
      .run(String(req.body?.name || current.name).slice(0,120),slug,status,
        JSON.stringify(req.body?.config || JSON.parse(current.config_json)),
        JSON.stringify(Array.isArray(req.body?.sections) ? req.body.sections : JSON.parse(current.sections_json)), req.params.id);
    res.json({ page: serializePage(db.prepare('SELECT * FROM pages WHERE id=?').get(req.params.id)) });
  } catch { res.status(409).json({ message: 'Slug duplicate বা data invalid' }); }
});
app.delete('/api/admin/pages/:id', auth, (req, res) => {
  const count: any = db.prepare('SELECT COUNT(*) count FROM pages').get();
  if (count.count <= 1) return res.status(400).json({ message: 'শেষ landing page delete করা যাবে না' });
  db.transaction(() => { db.prepare('DELETE FROM orders WHERE page_id=?').run(req.params.id); db.prepare('DELETE FROM pages WHERE id=?').run(req.params.id); })();
  res.status(204).end();
});

app.post('/api/public/pages/:slug/orders', orderLimiter, (req, res) => {
  const pageRow: any = db.prepare("SELECT * FROM pages WHERE slug=? AND status='published'").get(req.params.slug);
  if (!pageRow) return res.status(404).json({ message: 'Page not found' });
  const config: any = JSON.parse(pageRow.config_json); const body = req.body || {};
  const color = config.colors?.find((x:any)=>x.id===body.colorId && x.inStock);
  const size = config.sizes?.find((x:any)=>x.id===body.sizeId && x.inStock);
  const offer = config.specialOffers?.find((x:any)=>x.id===body.offerId);
  if (!color || !size || !offer) return res.status(400).json({ message: 'সঠিক color, size ও offer নির্বাচন করুন' });
  const fullName=String(body.fullName||'').trim(), mobile=String(body.mobileNumber||'').replace(/\D/g,''), address=String(body.address||'').trim();
  if (fullName.length<2 || !/^01\d{9}$/.test(mobile) || address.length<8) return res.status(400).json({ message: 'নাম, ১১ সংখ্যার মোবাইল ও সম্পূর্ণ ঠিকানা দিন' });
  const delivery = body.cityArea === 'inside_dhaka' ? Number(config.deliveryChargeInside||0) : Number(config.deliveryChargeOutside||0);
  const upsellAdded = body.upsellAdded ? 1 : 0;
  const upsellPrice = upsellAdded ? Number(body.upsellPrice || config.upsellOffer?.price || 290) : 0;
  const totalAmount = Number(offer.price) + delivery + upsellPrice;
  const id = `ORD-${new Date().toISOString().slice(0,10).replace(/-/g,'')}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  db.prepare(`INSERT INTO orders(id,page_id,full_name,mobile_number,address,city_area,selected_color,selected_size,selected_offer_id,quantity,product_price,upsell_added,upsell_price,delivery_fee,total_amount) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
    .run(id,pageRow.id,fullName,mobile,address,body.cityArea,color.bnName||color.name,size.name,offer.id,offer.quantity,offer.price,upsellAdded,upsellPrice,delivery,totalAmount);
  const order:any=db.prepare('SELECT * FROM orders WHERE id=?').get(id);
  res.status(201).json({ order: mapOrder(order) });
});
function mapOrder(o:any){ return { id:o.id,pageId:o.page_id,orderDate:o.created_at,fullName:o.full_name,mobileNumber:o.mobile_number,address:o.address,cityArea:o.city_area,selectedColor:o.selected_color,selectedSize:o.selected_size,selectedOfferId:o.selected_offer_id,quantity:o.quantity,productPrice:o.product_price,upsellAdded:Boolean(o.upsell_added),upsellPrice:Number(o.upsell_price||0),deliveryFee:o.delivery_fee,totalAmount:o.total_amount,status:o.status }; }

app.get('/api/public/orders/track', (req, res) => {
  const query = String(req.query.query || '').trim();
  if (!query) return res.status(400).json({ message: 'মোবাইল নম্বর অথবা অর্ডার আইডি দিন' });
  const cleanMobile = query.replace(/\D/g, '');
  let rows: any[] = [];
  if (cleanMobile.length >= 11) {
    rows = db.prepare('SELECT * FROM orders WHERE mobile_number LIKE ? ORDER BY created_at DESC').all(`%${cleanMobile.slice(-10)}%`);
  } else {
    rows = db.prepare('SELECT * FROM orders WHERE id LIKE ? OR mobile_number LIKE ? ORDER BY created_at DESC').all(`%${query}%`, `%${query}%`);
  }
  res.json({ orders: rows.map(mapOrder) });
});

const installStatusFile = path.join(dataDir, 'installed.json');
app.get('/api/install/status', (_req, res) => {
  const isInstalled = fs.existsSync(installStatusFile);
  const nodeVersion = process.version;
  const nodeOk = Number(nodeVersion.slice(1).split('.')[0]) >= 18;
  const writeDirOk = fs.existsSync(uploadDir);
  const sqliteOk = true;
  let siteTitle = 'নূর ফ্যাশন হাউস (Noor Fashion)';
  if (isInstalled) {
    try {
      const data = JSON.parse(fs.readFileSync(installStatusFile, 'utf-8'));
      siteTitle = data.siteTitle || siteTitle;
    } catch {}
  }
  res.json({
    installed: isInstalled,
    siteTitle,
    requirements: {
      nodeVersion,
      nodeOk,
      sqliteOk,
      writeDirOk,
      allOk: nodeOk && sqliteOk && writeDirOk,
    },
  });
});

app.post('/api/install/setup', (req, res) => {
  const { siteTitle, adminEmail, adminPassword } = req.body || {};
  if (!adminEmail || !adminPassword || adminPassword.length < 6) {
    return res.status(400).json({ message: 'সঠিক ইমেইল এবং কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড প্রয়োজন' });
  }
  const hashed = bcrypt.hashSync(adminPassword, 12);
  const existingUser: any = db.prepare('SELECT id FROM users WHERE email=?').get(String(adminEmail).toLowerCase());
  if (existingUser) {
    db.prepare('UPDATE users SET password_hash=?, name=? WHERE id=?').run(hashed, 'Administrator', existingUser.id);
  } else {
    db.prepare('INSERT INTO users(email, password_hash, name) VALUES(?,?,?)').run(String(adminEmail).toLowerCase(), hashed, 'Administrator');
  }
  fs.writeFileSync(installStatusFile, JSON.stringify({
    installed: true,
    siteTitle: siteTitle || 'নূর ফ্যাশন হাউস (Noor Fashion)',
    installedAt: new Date().toISOString(),
  }, null, 2), 'utf-8');
  res.json({ success: true, message: 'ইনস্টলেশন সফলভাবে সম্পন্ন হয়েছে!' });
});
app.get('/api/admin/orders', auth, (req,res)=>{
  const pageId=String(req.query.pageId||'');
  const rows=pageId ? db.prepare('SELECT * FROM orders WHERE page_id=? ORDER BY created_at DESC').all(pageId) : db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
  res.json({orders:rows.map(mapOrder)});
});
app.patch('/api/admin/orders/:id', auth, (req,res)=>{
  const allowed=['Pending','Confirmed','Shipped','Cancelled'];
  if(!allowed.includes(req.body?.status)) return res.status(400).json({message:'Invalid status'});
  db.prepare('UPDATE orders SET status=? WHERE id=?').run(req.body.status,req.params.id);
  const row:any=db.prepare('SELECT * FROM orders WHERE id=?').get(req.params.id);
  if(!row) return res.status(404).json({message:'Order not found'}); res.json({order:mapOrder(row)});
});

const storage = multer.diskStorage({ destination: uploadDir, filename: (_r,f,cb)=>cb(null,`${Date.now()}-${crypto.randomBytes(4).toString('hex')}${path.extname(f.originalname).toLowerCase()}`) });
const upload = multer({ storage, limits:{fileSize:5*1024*1024}, fileFilter:(_r,f,cb)=>cb(null,['image/jpeg','image/png','image/webp','image/gif'].includes(f.mimetype)) });
app.post('/api/admin/upload', auth, upload.single('image'), (req,res)=>{ if(!req.file)return res.status(400).json({message:'Image প্রয়োজন'}); res.status(201).json({url:`/uploads/${req.file.filename}`}); });

app.get('/api/health', (_req,res)=>res.json({ok:true,time:new Date().toISOString()}));
app.get(['/download/laravel-zip', '/laravel-ecommerce-landing-builder.zip'], (_req, res) => {
  const zipPath = path.join(root, 'laravel-ecommerce-landing-builder.zip');
  if (fs.existsSync(zipPath)) {
    res.download(zipPath, 'noor-fashion-laravel-11.zip');
  } else {
    res.status(404).send('ZIP file not found');
  }
});
app.use(express.static(path.join(root,'dist')));
app.get('*', (_req,res)=>res.sendFile(path.join(root,'dist','index.html')));
app.use((err:any,_req:any,res:any,_next:any)=>res.status(500).json({message:err?.message||'Server error'}));
const port=Number(process.env.PORT||3000);
app.listen(port,()=>console.log(`Landing Page Builder running on http://localhost:${port}`));
