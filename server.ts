import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";
import multer from "multer";
import fs from "fs";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, "public", "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const db = new Database("database.sqlite");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );

  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    duration TEXT,
    price REAL,
    image TEXT,
    category TEXT,
    featured INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL,
    image TEXT,
    category TEXT,
    external_link TEXT,
    status TEXT DEFAULT 'active',
    featured INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS gift_cards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    value REAL,
    image TEXT,
    active INTEGER DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    phone TEXT,
    interest TEXT,
    message TEXT,
    status TEXT DEFAULT 'new',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS newsletter (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    name TEXT,
    interests TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    rating INTEGER DEFAULT 5,
    comment TEXT,
    date TEXT,
    image TEXT
  );
`);

// Seed default settings if not exists
const seedSettings = [
  ['whatsapp', 'https://wa.me/5492901479940?text=Hola!%20Solicito%20información%20sobre%20el%20servicio%20técnico'],
  ['instagram', 'https://www.instagram.com/ismael.lera?igsh=MTBuYWNjbHl5YzZoeg%3D%3D'],
  ['tiktok', 'https://www.tiktok.com/@isgodlera'],
  ['booking_url', 'https://www.tuturno.io/blessedgodestudio?professionalId=67bfa99f214db19d35deec7e'],
  ['hero_video', 'https://cdn.pixabay.com/video/2020/07/30/45679-446371885_large.mp4'],
  ['hero_title', 'ISGOD | BLESSED GOD STUDIO'],
  ['hero_subtitle', 'Experiencia de Grooming & Estilo Curada por Aldo Ismael Lera'],
  ['vision_image', 'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=1000'],
  ['social_post_1', 'https://images.pexels.com/photos/1453005/pexels-photo-1453005.jpeg?auto=compress&cs=tinysrgb&w=600'],
  ['social_post_2', 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=600'],
  ['social_post_3', 'https://images.pexels.com/photos/3998429/pexels-photo-3998429.jpeg?auto=compress&cs=tinysrgb&w=600'],
  ['social_post_4', 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=600'],
  ['social_post_5', 'https://images.pexels.com/photos/897262/pexels-photo-897262.jpeg?auto=compress&cs=tinysrgb&w=600'],
  ['social_post_6', 'https://images.pexels.com/photos/3356170/pexels-photo-3356170.jpeg?auto=compress&cs=tinysrgb&w=600'],
  ['social_tagline', 'Creatividad sin límites. Perfeccionamos cada detalle para superar tus expectativas.'],
  ['studio_video', 'https://cdn.pixabay.com/video/2020/07/30/45680-446371891_large.mp4'],
  ['address', 'Hipólito Yrigoyen 1855, V9410 Ushuaia, Tierra del Fuego'],
  ['google_maps_embed', 'https://maps.app.goo.gl/84eHMC9PvHTofVa57']
];

const updateSetting = db.prepare('UPDATE settings SET value = ? WHERE key = ?');
const insertSetting = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');

seedSettings.forEach(([key, value]) => {
  insertSetting.run(key, value);
});

// Seed initial services
const initialServices = [
  ['Corte Clásico', 'Corte de precisión tradicional con acabado de toalla caliente.', '45 min', 35, 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=800', 'Barbería', 1],
  ['Perfilado de Barba', 'Esculpido experto y acondicionamiento para la barba moderna.', '30 min', 25, 'https://images.pexels.com/photos/3998429/pexels-photo-3998429.jpeg?auto=compress&cs=tinysrgb&w=800', 'Barbería', 1],
  ['Ritual Blessed', 'Servicio completo: Corte, Barba y Spa Facial.', '90 min', 85, 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800', 'Spa', 1]
];

const checkServices = db.prepare("SELECT count(*) as count FROM services").get() as { count: number };
if (checkServices.count === 0) {
  const insertService = db.prepare("INSERT INTO services (name, description, duration, price, image, category, featured) VALUES (?, ?, ?, ?, ?, ?, ?)");
  initialServices.forEach(s => insertService.run(...s));
}

// Seed initial products
const initialProducts = [
  ['Aceite de Barba Premium', 'Mezcla orgánica para acondicionamiento profundo y brillo.', 28, 'https://images.pexels.com/photos/3059398/pexels-photo-3059398.jpeg?auto=compress&cs=tinysrgb&w=600', 'Cuidado', 'https://isgod.com', 1],
  ['Gorra Signature', 'Accesorio de streetwear urbano de edición limitada.', 45, 'https://images.pexels.com/photos/1878821/pexels-photo-1878821.jpeg?auto=compress&cs=tinysrgb&w=600', 'Indumentaria', 'https://isgod.com', 1]
];

const checkProducts = db.prepare("SELECT count(*) as count FROM products").get() as { count: number };
if (checkProducts.count === 0) {
  const insertProduct = db.prepare("INSERT INTO products (name, description, price, image, category, external_link, featured) VALUES (?, ?, ?, ?, ?, ?, ?)");
  initialProducts.forEach(p => insertProduct.run(...p));
}

// Seed initial reviews
const initialReviews = [
  ['Mateo G.', 5, 'La mejor experiencia de barbería en la ciudad. El nivel de detalle de Aldo es de otro mundo.', '09/03/2026', ''],
  ['Julián R.', 5, 'No es solo un corte, es un ritual. Salís renovado. El ambiente es premium total.', '08/03/2026', ''],
  ['Facundo L.', 5, 'Excelente atención. Se nota que saben lo que hacen. Mi lugar de confianza desde ahora.', '07/03/2026', '']
];

const checkReviews = db.prepare("SELECT count(*) as count FROM reviews").get() as { count: number };
if (checkReviews.count === 0) {
  const insertReview = db.prepare("INSERT INTO reviews (name, rating, comment, date, image) VALUES (?, ?, ?, ?, ?)");
  initialReviews.forEach(r => insertReview.run(...r));
}

// Seed initial gift cards
const initialGiftCards = [
  ['Corte Premium', 'Tarjeta de regalo para un servicio de corte de precisión.', 35, 'https://images.pexels.com/photos/1453005/pexels-photo-1453005.jpeg?auto=compress&cs=tinysrgb&w=800'],
  ['Experiencia Spa', 'Ritual completo de relajación y cuidado personal.', 60, 'https://images.pexels.com/photos/3997381/pexels-photo-3997381.jpeg?auto=compress&cs=tinysrgb&w=800'],
  ['Blessed Total', 'El regalo definitivo: Corte, Barba y Tratamiento Facial.', 100, 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800']
];

const checkGiftCards = db.prepare("SELECT count(*) as count FROM gift_cards").get() as { count: number };
if (checkGiftCards.count === 0) {
  const insertGiftCard = db.prepare("INSERT INTO gift_cards (name, description, value, image) VALUES (?, ?, ?, ?)");
  initialGiftCards.forEach(gc => insertGiftCard.run(...gc));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());
  app.use("/uploads", express.static(uploadsDir));

  // Multer configuration
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, uniqueSuffix + path.extname(file.originalname));
    }
  });
  const upload = multer({ storage });

  // API Routes
  app.post("/api/upload", upload.single("file"), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    const fileUrl = `/uploads/${req.file.filename}`;
    res.json({ url: fileUrl });
  });

  app.post("/api/auth", (req, res) => {
    const { password } = req.body;
    // Hardcoded password for now, can be moved to env variable later
    if (password === 'admin123') {
      res.json({ success: true, message: 'Authenticated' });
    } else {
      res.status(401).json({ error: 'Incorrect password' });
    }
  });

  app.get("/api/settings", (req, res) => {
    const settings = db.prepare("SELECT * FROM settings").all();
    const settingsObj = settings.reduce((acc: any, curr: any) => {
      acc[curr.key] = curr.value;
      return acc;
    }, {});
    res.json(settingsObj);
  });

  app.post("/api/settings", (req, res) => {
    const { settings } = req.body;
    const update = db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)");
    const transaction = db.transaction((items) => {
      for (const [key, value] of Object.entries(items)) {
        update.run(key, value);
      }
    });
    transaction(settings);
    res.json({ success: true });
  });

  app.get("/api/services", (req, res) => {
    const services = db.prepare("SELECT * FROM services").all();
    res.json(services);
  });

  app.post("/api/services", (req, res) => {
    const { name, description, duration, price, image, category, featured } = req.body;
    const result = db.prepare("INSERT INTO services (name, description, duration, price, image, category, featured) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .run(name, description, duration, parseFloat(price), image, category, featured ? 1 : 0);
    res.json({ id: result.lastInsertRowid });
  });

  app.get("/api/products", (req, res) => {
    const products = db.prepare("SELECT * FROM products").all();
    res.json(products);
  });

  app.post("/api/products", (req, res) => {
    const { name, description, price, image, category, external_link, featured } = req.body;
    const result = db.prepare("INSERT INTO products (name, description, price, image, category, external_link, featured) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .run(name, description, parseFloat(price), image, category, external_link, featured ? 1 : 0);
    res.json({ id: result.lastInsertRowid });
  });

  app.delete("/api/services/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    db.prepare("DELETE FROM services WHERE id = ?").run(id);
    res.json({ success: true });
  });

  app.put("/api/services/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    const { name, description, duration, price, image, category, featured } = req.body;
    db.prepare("UPDATE services SET name = ?, description = ?, duration = ?, price = ?, image = ?, category = ?, featured = ? WHERE id = ?")
      .run(name, description, duration, parseFloat(price), image, category, featured ? 1 : 0, id);
    res.json({ success: true });
  });

  app.delete("/api/products/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    db.prepare("DELETE FROM products WHERE id = ?").run(id);
    res.json({ success: true });
  });

  app.put("/api/products/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    const { name, description, price, image, category, external_link, featured } = req.body;
    db.prepare("UPDATE products SET name = ?, description = ?, price = ?, image = ?, category = ?, external_link = ?, featured = ? WHERE id = ?")
      .run(name, description, parseFloat(price), image, category, external_link, featured ? 1 : 0, id);
    res.json({ success: true });
  });

  app.get("/api/reviews", (req, res) => {
    const reviews = db.prepare("SELECT * FROM reviews").all();
    res.json(reviews);
  });

  app.get("/api/gift-cards", (req, res) => {
    const cards = db.prepare("SELECT * FROM gift_cards").all();
    res.json(cards);
  });

  app.post("/api/gift-cards", (req, res) => {
    const { name, description, value, image } = req.body;
    const result = db.prepare("INSERT INTO gift_cards (name, description, value, image) VALUES (?, ?, ?, ?)")
      .run(name, description, parseFloat(value), image);
    res.json({ id: result.lastInsertRowid });
  });

  app.delete("/api/gift-cards/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    db.prepare("DELETE FROM gift_cards WHERE id = ?").run(id);
    res.json({ success: true });
  });

  app.put("/api/gift-cards/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    const { name, description, value, image } = req.body;
    db.prepare("UPDATE gift_cards SET name = ?, description = ?, value = ?, image = ? WHERE id = ?")
      .run(name, description, parseFloat(value), image, id);
    res.json({ success: true });
  });

  app.post("/api/reviews", (req, res) => {
    const { name, rating, comment, date, image } = req.body;
    const result = db.prepare("INSERT INTO reviews (name, rating, comment, date, image) VALUES (?, ?, ?, ?, ?)")
      .run(name, rating, comment, date, image);
    res.json({ id: result.lastInsertRowid });
  });

  app.delete("/api/reviews/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    db.prepare("DELETE FROM reviews WHERE id = ?").run(id);
    res.json({ success: true });
  });

  app.put("/api/reviews/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    const { name, rating, comment, date, image } = req.body;
    db.prepare("UPDATE reviews SET name = ?, rating = ?, comment = ?, date = ?, image = ? WHERE id = ?")
      .run(name, rating, comment, date, image, id);
    res.json({ success: true });
  });

  app.post("/api/newsletter", (req, res) => {
    const { email, name, interests } = req.body;
    try {
      db.prepare("INSERT INTO newsletter (email, name, interests) VALUES (?, ?, ?)")
        .run(email, name, interests);
      res.json({ success: true });
    } catch (e) {
      res.status(400).json({ error: "Email already exists" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
