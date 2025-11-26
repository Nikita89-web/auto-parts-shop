const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.db');

db.serialize(() => {
  // Таблица пользователей
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password TEXT
    )
  `);

  // Таблица товаров
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      price REAL,
      image TEXT,
      description TEXT
    )
  `);

  // Заполняем товарами (если пусто)
  const products = [
    ['Тормозные колодки Bosch', 3500, '/images/pads1.jpg', 'Передние для VAG'],
    ['Масляный фильтр Mann', 800, '/images/filter1.jpg', 'Для двигателей 1.6-2.0'],
    ['Амортизатор KYB', 6500, '/images/shock1.jpg', 'Передний левый'],
    ['Свечи зажигания NGK', 1200, '/images/spark1.jpg', 'Комплект 4 шт.'],
    ['Ремень ГРМ Gates', 4500, '/images/belt1.jpg', 'Комплект с роликами'],
  ];

  const stmt = db.prepare("INSERT OR IGNORE INTO products (name, price, image, description) VALUES (?, ?, ?, ?)");
  products.forEach(p => stmt.run(p));
  stmt.finalize();
});

module.exports = db;