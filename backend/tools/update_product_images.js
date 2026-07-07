const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const images = [
  '/product1.png',
  '/product2.png',
  '/product3.png',
  '/product4.png',
  '/product5.png',
  '/product6.png'
];

async function updateImages() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'pickalty_db',
  });

  console.log('Connected to database. Fetching products...');

  const [products] = await connection.execute('SELECT id, name FROM products ORDER BY id ASC');
  console.log(`Found ${products.length} products to update.`);

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const newImage = images[i % images.length];

    await connection.execute(
      'UPDATE products SET imageUrl = ? WHERE id = ?',
      [newImage, product.id]
    );
    console.log(`Updated product: "${product.name}" (ID: ${product.id}) with image: ${newImage}`);
  }

  console.log('🎉 Successfully updated all product images!');
  await connection.end();
}

updateImages().catch(err => {
  console.error('❌ Update failed:', err);
  process.exit(1);
});
