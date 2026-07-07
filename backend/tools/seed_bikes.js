const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const brandsData = [
  { name: "Trek", logo: "https://upload.wikimedia.org/wikipedia/commons/2/22/Trek_Logo.svg" },
  { name: "Giant", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Giant-Bicycles-Logo.png" },
  { name: "Scott", logo: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Scott_Sports_logo.svg" },
  { name: "Cannondale", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Cannondale_logo.svg" },
  { name: "Cube", logo: "https://upload.wikimedia.org/wikipedia/commons/7/77/CUBE_Logo.svg" },
  { name: "Specialized", logo: "https://upload.wikimedia.org/wikipedia/commons/1/10/Specialized_Bicycle_Components_logo.svg" },
  { name: "Bianchi", logo: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Bianchi_logo.png" },
  { name: "Orbea", logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Orbea_logo.png" },
  { name: "Shimano", logo: "https://upload.wikimedia.org/wikipedia/commons/2/27/Shimano_logo.svg" },
  { name: "Kryptonite", logo: "https://upload.wikimedia.org/wikipedia/commons/3/36/Kryptonite_logo.png" }
];

const categoriesData = [
  { name: "Electric Bikes", description: "Smart commuting made effortless.", slug: "electric-bikes" },
  { name: "Mountain Bikes", description: "Built for every trail.", slug: "mountain-bikes" },
  { name: "City Bikes", description: "Perfect for daily rides.", slug: "city-bikes" },
  { name: "Folding Bikes", description: "Compact. Practical. Stylish.", slug: "folding-bikes" },
  { name: "Kids Bikes", description: "Safe adventures for young riders.", slug: "kids-bikes" },
  { name: "Cycling Accessories", description: "Helmets, locks, lights, pumps, phone holders and more.", slug: "cycling-accessories" },
  { name: "Spare Parts", description: "Premium bike chains, gears, pedals, tires, tubes, brakes.", slug: "spare-parts" }
];

const productsData = {
  "Electric Bikes": [
    {
      name: "Pickalty Urban E-Bike X1",
      sku: "EB-PIC-X1",
      price: 18900.00,
      oldPrice: 20900.00,
      isFeatured: true,
      description: "Designed for modern urban commuters. Features an integrated battery, lightweight frame, and a powerful mid-drive motor.",
      imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&q=80&w=600",
      tags: ["Performance:Premium", "Vitesse:25 KM/H", "Garantie:2 ANS", "Condition:Neuf", "Autonomie:80 KM", "Puissance:250W"]
    },
    {
      name: "Pickalty Urban E-Bike X2 Pro",
      sku: "EB-PIC-X2PRO",
      price: 24500.00,
      isFeatured: true,
      description: "Elite commuter E-Bike with extended range battery, smart smartphone integration, GPS tracking, and hydraulic suspension.",
      imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&q=80&w=600",
      tags: ["Performance:Ultra", "Vitesse:32 KM/H", "Garantie:2 ANS", "Condition:Neuf", "Autonomie:120 KM", "Puissance:500W"]
    },
    {
      name: "Trek Powerfly 4 (Occasion)",
      sku: "EB-TREK-PF4-OCC",
      price: 14500.00,
      oldPrice: 19500.00,
      isFeatured: true,
      description: "Excellent used condition. High-performance electric mountain bike with Bosch drive system and Shimano gears. Fully inspected by our certified technicians.",
      imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&q=80&w=600",
      tags: ["Performance:Sport", "Vitesse:25 KM/H", "Garantie:6 Mois", "Condition:Occasion", "Autonomie:70 KM", "Puissance:250W", "Seconde Main", "Used"]
    }
  ],
  "Mountain Bikes": [
    {
      name: "Pickalty Mountain Pro M7",
      sku: "MTB-PIC-M7",
      price: 9500.00,
      oldPrice: 11000.00,
      isFeatured: true,
      description: "High-performance mountain bike built for rugged trails, featuring dual suspensions, Shimano gears, and hydraulic disc brakes.",
      imageUrl: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&q=80&w=600",
      tags: ["Performance:Extreme", "Garantie:2 ANS", "Condition:Neuf", "Cadre:Carbon", "Poids:13.5 kg"]
    },
    {
      name: "Pickalty Trail Blazer T5",
      sku: "MTB-PIC-T5",
      price: 6800.00,
      isFeatured: false,
      description: "Robust hardtail mountain bike with 29\" wheels, high-performance air suspension fork, and dependable Shimano 1x11 transmission.",
      imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=600",
      tags: ["Performance:Sport", "Garantie:2 ANS", "Condition:Neuf", "Cadre:Aluminium", "Poids:14.2 kg"]
    },
    {
      name: "Giant Talon 29 2 (Occasion)",
      sku: "MTB-GIA-T29-OCC",
      price: 3900.00,
      oldPrice: 5800.00,
      isFeatured: false,
      description: "Good condition. Hardtail mountain bike perfect for entry-level trail riders. Fully serviced and ready for the mountains.",
      imageUrl: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&q=80&w=600",
      tags: ["Performance:Standard", "Garantie:3 Mois", "Condition:Occasion", "Seconde Main", "Used"]
    }
  ],
  "City Bikes": [
    {
      name: "Pickalty City Classic",
      sku: "CTY-PIC-CLS",
      price: 4200.00,
      oldPrice: 4900.00,
      isFeatured: true,
      description: "Elegant city bicycle for daily commuting. Equipped with a front basket, rear luggage rack, comfortable leather seat, and integrated dynamo lights.",
      imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=600",
      tags: ["Performance:Standard", "Garantie:2 ANS", "Condition:Neuf", "Cadre:Aluminium", "Poids:14.5 kg"]
    },
    {
      name: "Scott Sub Comfort (Occasion)",
      sku: "CTY-SCO-SUB-OCC",
      price: 2400.00,
      oldPrice: 4500.00,
      isFeatured: false,
      description: "Used city bike in great condition. Perfect for commuting or leisurely weekend park rides. Includes basket and rear rack.",
      imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=600",
      tags: ["Performance:Comfort", "Garantie:3 Mois", "Condition:Occasion", "Seconde Main", "Used"]
    }
  ],
  "Folding Bikes": [
    {
      name: "Pickalty Fold Mini",
      sku: "FLD-PIC-MINI",
      price: 6800.00,
      isFeatured: true,
      description: "Compact and stylish folding bike. Easily folds in under 15 seconds, perfect for urban transit and small apartments.",
      imageUrl: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=600",
      tags: ["Performance:Practical", "Garantie:2 ANS", "Condition:Neuf", "Cadre:Aluminium", "Poids:12 kg"]
    },
    {
      name: "Decathlon BFold 3 (Occasion)",
      sku: "FLD-DEC-BF3-OCC",
      price: 1800.00,
      oldPrice: 2800.00,
      isFeatured: false,
      description: "Used folding bike, compact and highly portable. Ideal for mixed-mode daily commute (bus/train + bike).",
      imageUrl: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=600",
      tags: ["Performance:Standard", "Garantie:1 Mois", "Condition:Occasion", "Seconde Main", "Used"]
    }
  ],
  "Kids Bikes": [
    {
      name: "Pickalty Kids Scout 20",
      sku: "KID-PIC-SCOUT",
      price: 2500.00,
      isFeatured: false,
      description: "A safe and durable adventure bike for young riders. Includes training wheels, chain guard, and responsive front and rear brakes.",
      imageUrl: "https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?auto=format&fit=crop&q=80&w=600",
      tags: ["Performance:Safe", "Garantie:2 ANS", "Condition:Neuf", "Roues:20 pouces"]
    },
    {
      name: "Btwin Poply 24 (Occasion)",
      sku: "KID-BTW-POP-OCC",
      price: 1100.00,
      oldPrice: 1900.00,
      isFeatured: false,
      description: "Pre-owned kids bike in perfect working order. Minor cosmetic scratches, tires and brakes in excellent condition.",
      imageUrl: "https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?auto=format&fit=crop&q=80&w=600",
      tags: ["Performance:Standard", "Garantie:3 Mois", "Condition:Occasion", "Seconde Main", "Used"]
    }
  ],
  "Cycling Accessories": [
    { name: "Casque Pickalty Shield Pro", sku: "ACC-CAS-PRO", price: 850.00, description: "Professional aerodynamic bicycle helmet with advanced ventilation and MIPS safety system.", imageUrl: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=400", tags: ["Type:Casque", "Garantie:1 An", "Condition:Neuf"] },
    { name: "Antivol U Kryptonite Evolution", sku: "ACC-LOC-KRY", price: 950.00, description: "Maximum security U-lock with double deadbolt design and 14mm hardened steel shackle.", imageUrl: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=400", tags: ["Type:Antivol", "Marque:Kryptonite", "Condition:Neuf"] },
    { name: "Support Smartphone Alu Pro", sku: "ACC-PHN-HLD", price: 280.00, description: "Robust aluminum handlebar phone mount with 360-degree rotation and secure lock clamp.", imageUrl: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=400", tags: ["Type:Support", "Rotation:360°", "Condition:Neuf"] },
    { name: "Kit LED Avant & Arrière USB", sku: "ACC-LED-USB", price: 350.00, description: "Ultra-bright rechargeable USB bicycle light set with multiple lighting modes.", imageUrl: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=400", tags: ["Type:Éclairage", "Recharge:USB", "Condition:Neuf"] },
    { name: "Bidon Pickalty Sport 750ml", sku: "ACC-BOT-750", price: 90.00, description: "BPA-free squeezable sports water bottle with leakproof jet valve cap.", imageUrl: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=400", tags: ["Type:Gourde", "Volume:750ml", "Condition:Neuf"] },
    { name: "Kit de Réparation Pro Multi-outils", sku: "ACC-KIT-REP", price: 180.00, description: "Compact multi-tool kit containing hex wrenches, chain tool, and tire levers for emergency repairs.", imageUrl: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=400", tags: ["Type:Outils", "Fonctions:16 en 1", "Condition:Neuf"] },
    { name: "Pompe à Pied avec Manomètre", sku: "ACC-PMP-PMP", price: 420.00, description: "Heavy-duty floor pump with dual valve compatibility (Presta/Schrader) and precise pressure gauge.", imageUrl: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=400", tags: ["Type:Pompe", "Pression:120 PSI", "Condition:Neuf"] },
    { name: "Sacoche de Cadre Imperméable", sku: "ACC-BAG-BAG", price: 290.00, description: "Waterproof tube frame bag with touchscreen phone pouch and storage compartment.", imageUrl: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=400", tags: ["Type:Sacoche", "Capacité:1.5L", "Condition:Neuf"] }
  ],
  "Spare Parts": [
    { name: "Chaîne Shimano 11 Vitesses", sku: "PAR-CHN-11V", price: 380.00, description: "Original Shimano 11-speed bicycle chain with Sil-Tec surface treatment for low friction.", imageUrl: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&q=80&w=400", tags: ["Type:Chaîne", "Vitesses:11 V", "Condition:Neuf"] },
    { name: "Dérailleur Arrière Shimano Deore XT", sku: "PAR-DER-DEO", price: 1200.00, description: "Shimano Deore XT rear derailleur with Shadow RD+ stabilization for trail riding.", imageUrl: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&q=80&w=400", tags: ["Type:Dérailleur", "Marque:Shimano", "Condition:Neuf"] },
    { name: "Paire de Pédales VTT Composite Flat", sku: "PAR-PED-COMP", price: 450.00, description: "Lightweight composite flat pedals with anti-slip steel pins for secure foot traction.", imageUrl: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&q=80&w=400", tags: ["Type:Pédales", "Poids:340g la paire", "Condition:Neuf"] },
    { name: "Pneu Michelin Power Gravel 700x40c", sku: "PAR-PNE-MICH", price: 620.00, description: "Premium all-road gravel bike tire with high traction tread pattern.", imageUrl: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&q=80&w=400", tags: ["Type:Pneu", "Taille:700x40c", "Condition:Neuf"] }
  ]
};

async function seed() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'pickalty_db',
  });

  console.log('Connected to database. Wiping existing tables to remove scooter data...');

  // Disabling Foreign Key Checks for a clean wipe
  await connection.execute('SET FOREIGN_KEY_CHECKS = 0');
  
  await connection.execute('TRUNCATE TABLE reviews');
  await connection.execute('TRUNCATE TABLE products');
  await connection.execute('TRUNCATE TABLE categories');
  await connection.execute('TRUNCATE TABLE brands');
  await connection.execute('TRUNCATE TABLE settings');
  await connection.execute('TRUNCATE TABLE testimonials');
  await connection.execute('TRUNCATE TABLE blog_posts');

  await connection.execute('SET FOREIGN_KEY_CHECKS = 1');

  console.log('Database tables wiped successfully.');

  // 1. Seed Store Settings
  console.log('Seeding store settings...');
  const description = 'At Pickalty, we believe transportation should be enjoyable, sustainable, and accessible. Our mission is to provide premium bicycles and electric bikes that combine innovation, comfort, and performance for every rider. Whether you\'re commuting through the city, exploring mountain trails, or enjoying weekend rides, Pickalty offers carefully selected models backed by expert service and reliable support.';
  await connection.execute(
    'INSERT INTO settings (storeName, supportEmail, phoneNumber, address, description, workingHours) VALUES (?, ?, ?, ?, ?, ?)',
    ['Pickalty', 'support@pickalty.com', '06 12 34 56 78', '123 Rue de la Technologie, Casablanca, Maroc', description, 'Lun – Sam : 9h00 – 20h00\nDimanche : Fermé']
  );

  // 2. Seed Brands
  console.log('Seeding brands...');
  const brandMap = {};
  for (const b of brandsData) {
    const [res] = await connection.execute(
      'INSERT INTO brands (name, logoUrl, isActive) VALUES (?, ?, ?)',
      [b.name, b.logo, true]
    );
    brandMap[b.name] = res.insertId;
  }

  // 3. Seed Categories
  console.log('Seeding categories...');
  const categoryMap = {};
  for (const c of categoriesData) {
    const [res] = await connection.execute(
      'INSERT INTO categories (name, description, isActive) VALUES (?, ?, ?)',
      [c.name, c.description, true]
    );
    categoryMap[c.name] = res.insertId;
  }

  // 4. Seed Products
  console.log('Seeding products...');
  let productsCount = 0;
  const localImages = [
    '/icon.png',
    '/product1.png',
    '/product2.png',
    '/product3.png',
    '/product4.png',
    '/product5.png',
    '/product6.png'
  ];

  for (const [catName, products] of Object.entries(productsData)) {
    const categoryId = categoryMap[catName];
    
    for (const p of products) {
      // Pick a random brand from our brand list
      const brandKeys = Object.keys(brandMap);
      let brandName = "Shimano";
      if (catName.includes("Bikes")) {
        brandName = brandKeys[Math.floor(Math.random() * (brandKeys.length - 2))]; // Avoid Kryptonite/Shimano for bikes
      } else if (p.name.includes("Kryptonite")) {
        brandName = "Kryptonite";
      } else if (p.name.includes("Shimano")) {
        brandName = "Shimano";
      }
      const brandId = brandMap[brandName];

      const slug = p.name.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-');

      const tagsStr = p.tags ? p.tags.join(',') : '';

      const imageToUse = localImages[productsCount % localImages.length];

      await connection.execute(
        'INSERT INTO products (name, slug, sku, price, oldPrice, stock, categoryId, brandId, imageUrl, onSale, ecoFriendly, tags, description, isFeatured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          p.name, 
          slug, 
          p.sku, 
          p.price, 
          p.oldPrice || null, 
          Math.floor(Math.random() * 20) + 10, 
          categoryId, 
          brandId, 
          imageToUse, 
          p.oldPrice ? true : false, 
          catName === "Electric Bikes" ? true : false, 
          tagsStr, 
          p.description, 
          p.isFeatured || false
        ]
      );
      productsCount++;
    }
  }

  console.log(`Success! Added ${productsCount} products, ${categoriesData.length} categories, and ${brandsData.length} brands.`);
  await connection.end();
}

seed().catch(err => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
