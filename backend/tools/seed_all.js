const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
const crypto = require('crypto');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

// Helper to encrypt values in database matching TypeORM EncryptionTransformer
function encrypt(value) {
  if (!value) return value;
  const rawKey = process.env.ENCRYPTION_KEY;
  if (!rawKey || rawKey.length !== 64) {
    return value; // Fallback to plain text if key is missing/invalid
  }
  const algorithm = 'aes-256-cbc';
  const ivSize = 16;
  const magicPrefix = 'enc:';
  try {
    const key = Buffer.from(rawKey, 'hex');
    const iv = crypto.randomBytes(ivSize);
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    let encrypted = cipher.update(value, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return `${magicPrefix}${iv.toString('hex')}:${encrypted}`;
  } catch (error) {
    console.error('Encryption failed:', error);
    return value;
  }
}

// Helper to generate hash for email searching
function generateHash(email) {
  const secret = process.env.ENCRYPTION_KEY || 'default-secret-for-hash';
  return crypto
    .createHmac('sha256', secret)
    .update(email.toLowerCase().trim())
    .digest('hex');
}

// 1. Data definitions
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

const blogPostsData = [
  {
    title: "Guide d'entretien pour votre vélo et E-Bike",
    category: "Entretien",
    content: "Maintenir votre vélo ou e-bike en bon état est essentiel pour votre sécurité et la longévité de l'appareil. Dans ce guide, nous abordons le nettoyage de la chaîne, le réglage des dérailleurs, la pression des pneus et le soin de la batterie pour les vélos électriques...",
    excerpt: "Apprenez les gestes simples pour prolonger la durée de vie de votre vélo.",
    imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800",
    status: "Published",
    author: "Expert Pickalty",
    tags: ["entretien", "sécurité", "guide"]
  },
  {
    title: "Les 5 meilleurs vélos et E-Bikes pour la ville en 2026",
    category: "Nouveautés",
    content: "Le marché de la mobilité urbaine évolue rapidement. Nous avons testé et sélectionné les 5 modèles les plus performants pour vos trajets quotidiens cette année, en nous basant sur le confort de conduite, l'autonomie électrique et la maniabilité...",
    excerpt: "Découvrez notre sélection des meilleurs modèles pour affronter la jungle urbaine.",
    imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&q=80&w=800",
    status: "Published",
    author: "Redac Pickalty",
    tags: ["2026", "comparatif", "urbain"]
  },
  {
    title: "Comment optimiser l'autonomie de votre batterie E-Bike",
    category: "Conseils",
    content: "L'autonomie est souvent la préoccupation principale des utilisateurs d'e-bikes. Saviez-vous que votre cadence de pédalage, le mode d'assistance utilisé et même la pression de vos pneus influencent directement la distance de votre trajet ? Voici nos astuces...",
    excerpt: "Ne tombez plus jamais en panne de batterie grâce à nos conseils de pro.",
    imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&q=80&w=800",
    status: "Published",
    author: "Expert Pickalty",
    tags: ["batterie", "autonomie", "astuces"]
  },
  {
    title: "Sécurité routière à vélo : les règles à connaître au Maroc",
    category: "Sécurité",
    content: "Circuler à vélo ou e-bike en ville demande une vigilance particulière. Port du casque recommandé, éclairage avant/arrière obligatoire pour la nuit, respect des distances de sécurité... Faisons le point sur les règles indispensables pour rouler sereinement...",
    excerpt: "Roulez en toute sécurité et protégez-vous ainsi que les autres usagers de la route.",
    imageUrl: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=800",
    status: "Published",
    author: "Sécurité Pickalty",
    tags: ["sécurité", "prévention", "ville"]
  },
  {
    title: "Pourquoi choisir le vélo électrique pour vos trajets quotidiens ?",
    category: "Lifestyle",
    content: "Économique, écologique et bénéfique pour la santé, le vélo électrique transforme nos habitudes. Au-delà du gain de temps dans les embouteillages, c'est un mode de déplacement qui allie sport léger, liberté et confort sans effort excessif...",
    excerpt: "Découvrez les avantages insoupçonnés de passer au vélo à assistance électrique.",
    imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&q=80&w=800",
    status: "Published",
    author: "Redac Pickalty",
    tags: ["lifestyle", "écologie", "e-bike"]
  },
  {
    title: "Test complet : Le Pickalty Urban E-Bike X1 à l'épreuve",
    category: "Tests",
    content: "Nous avons testé en profondeur le tout nouveau Pickalty X1. Son moteur de 250W, son cadre en aluminium léger et sa batterie intégrée de 36V en font-ils le compagnon urbain idéal ? Lisez notre avis détaillé après une semaine d'utilisation intensive...",
    excerpt: "Performances, confort et autonomie : le verdict complet sur le Pickalty X1.",
    imageUrl: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&q=80&w=800",
    status: "Published",
    author: "Testeur Pickalty",
    tags: ["test", "x1", "nouveauté"]
  },
  {
    title: "Les accessoires indispensables pour rouler en hiver",
    category: "Accessoires",
    content: "Le cyclisme hivernal demande un équipement approprié. Des gants thermiques, des garde-boues efficaces, un éclairage puissant et des vêtements imperméables de haute visibilité : voici notre sélection d'accessoires pour continuer à pédaler sous la pluie et le vent...",
    excerpt: "Équipez-vous pour affronter le froid et l'humidité en toute sécurité.",
    imageUrl: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=800",
    status: "Published",
    author: "Expert Pickalty",
    tags: ["hiver", "accessoires", "sécurité"]
  },
  {
    title: "Histoire et évolution de la bicyclette urbaine",
    category: "Culture",
    content: "De la draisienne historique aux vélos cargo et électriques contemporains, comment la bicyclette a-t-elle façonné nos villes et nos modes de vie ? Une rétrospective historique passionnante sur le moyen de transport le plus bizarre et le plus écologique jamais conçu...",
    excerpt: "Une plongée dans le temps à la découverte de l'histoire de la bicyclette.",
    imageUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800",
    status: "Published",
    author: "Culture Pickalty",
    tags: ["histoire", "culture", "bicyclette"]
  }
];

const testimonialsData = [
  {
    name: 'Yassine A.',
    role: 'Urban Commuter',
    content: 'The quality exceeded my expectations. The e-bike is powerful, comfortable, and perfect for commuting through Casablanca traffic.',
    initial: 'YA',
    tag: 'E-Bike',
    date: 'Il y a 2 jours',
    active: true
  },
  {
    name: 'Sara M.',
    role: 'Professional',
    content: 'Fast delivery and excellent customer service. Highly recommended. The city classic is perfect for my everyday ride to the office.',
    initial: 'SM',
    tag: 'Achat',
    date: 'Il y a 1 semaine',
    active: true
  },
  {
    name: 'Hamza K.',
    role: 'Cycling Enthusiast',
    content: 'My mountain bike handles every trail effortlessly. The gear transitions are smooth and the frame is exceptionally solid. Truly premium quality.',
    initial: 'HK',
    tag: 'VTT',
    date: 'Il y a 3 jours',
    active: true
  },
  {
    name: 'Sofia T.',
    role: 'Student',
    content: 'Excellent service and advisor team. They helped me pick the perfect folding bike for university commutes. Compact and very light.',
    initial: 'ST',
    tag: 'Conseil',
    date: 'Il y a 5 jours',
    active: true
  },
  {
    name: 'Karim B.',
    role: 'Adventure Rider',
    content: 'Bought cycling accessories and spare parts. High quality, official manufacturer warranty, and very quick shipping across Morocco.',
    initial: 'KB',
    tag: 'Accessoires',
    date: 'Hier',
    active: true
  }
];

const tipsData = [
  { content: "Vérifiez la pression de vos pneus une fois par semaine pour maximiser l'autonomie de votre batterie.", authorName: "Mécano Pickalty", authorRole: "Expert", isActive: true },
  { content: "Nettoyez et lubrifiez votre chaîne régulièrement, surtout après une sortie sous la pluie ou dans la boue.", authorName: "Technicien Pickalty", authorRole: "Expert", isActive: true },
  { content: "Portez toujours un casque ajusté et des vêtements réfléchissants lors de vos trajets de nuit.", authorName: "Sécurité Pickalty", authorRole: "Conseiller", isActive: true },
  { content: "Adoptez une cadence de pédalage fluide et régulière pour économiser jusqu'à 15% d'autonomie sur votre vélo électrique.", authorName: "Coach Pickalty", authorRole: "Expert", isActive: true }
];

const contactMessagesData = [
  { name: "Anass El Haris", email: "anass@gmail.com", subject: "Disponibilité Pickalty Urban E-Bike X1", message: "Bonjour, je suis intéressé par le modèle X1. Est-il actuellement en stock dans votre showroom de Casablanca pour un essai routier ? Merci d'avance.", status: "pending", adminNote: null },
  { name: "Leila Bensouda", email: "leila@gmail.com", subject: "Excellent service client", message: "Un grand merci à l'équipe technique pour l'installation rapide de mes accessoires hier après-midi. Le casque Shield Pro est super confortable !", status: "read", adminNote: "Message de remerciement traité par l'équipe." },
  { name: "Youssef Alaoui", email: "youssef@hotmail.com", subject: "Question sur la garantie occasion", message: "Bonjour, quelle est la durée de la garantie pour les vélos d'occasion ? S'applique-t-elle également à la batterie pour le modèle Trek Powerfly 4 ?", status: "replied", adminNote: "Répondu par mail : 6 mois de garantie pièces et main d'œuvre." }
];

const newsletterSubscribersData = [
  { email: "subscriber.eco@gmail.com" },
  { email: "biker.morocco@yahoo.fr" },
  { email: "velolover@outlook.com" }
];

async function seed() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'pickalty_db',
  });

  console.log('🌱 Connected to database. Wiping all tables for clean seeding...');

  // Disabling Foreign Key Checks for a clean wipe
  await connection.execute('SET FOREIGN_KEY_CHECKS = 0');
  
  await connection.execute('TRUNCATE TABLE reviews');
  await connection.execute('TRUNCATE TABLE products');
  await connection.execute('TRUNCATE TABLE categories');
  await connection.execute('TRUNCATE TABLE brands');
  await connection.execute('TRUNCATE TABLE settings');
  await connection.execute('TRUNCATE TABLE testimonials');
  await connection.execute('TRUNCATE TABLE blog_posts');
  await connection.execute('TRUNCATE TABLE tips');
  await connection.execute('TRUNCATE TABLE users');
  await connection.execute('TRUNCATE TABLE contact_messages');
  await connection.execute('TRUNCATE TABLE newsletter_subscribers');
  await connection.execute('TRUNCATE TABLE orders');

  await connection.execute('SET FOREIGN_KEY_CHECKS = 1');

  console.log('✅ Database tables wiped successfully.');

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
  const productIds = [];
  const featuredProductIds = [];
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
      // Pick a brand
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

      const [res] = await connection.execute(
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
      
      const insertId = res.insertId;
      productIds.push({ id: insertId, name: p.name, price: p.price });
      if (p.isFeatured) {
        featuredProductIds.push(insertId);
      }
      productsCount++;
    }
  }
  console.log(`✅ Seeded ${productsCount} products.`);

  // 5. Seed Reviews
  console.log('Seeding reviews...');
  const reviewAuthors = ['Mehdi S.', 'Yasmin K.', 'Omar F.', 'Nadia T.', 'Khalid B.', 'Sofia M.'];
  const comments = [
    'Excellent produit ! Confortable, robuste et d\'excellente facture.',
    'Très satisfait de cet achat, la qualité est au rendez-vous. Livraison rapide au Maroc.',
    'Très bon rapport qualité-prix. Convient parfaitement à mon usage quotidien.',
    'Parfait pour les trajets du matin. Facile à manier et silencieux.',
    'Je recommande vivement. Le service client de Pickalty a été super pour m\'aider à choisir.',
    'Le produit est conforme aux attentes, mais la livraison a pris une journée de plus.'
  ];

  let reviewsCount = 0;
  for (const prod of productIds) {
    // Generate 1 to 3 reviews per product
    const numReviews = Math.floor(Math.random() * 3) + 1;
    for (let r = 0; r < numReviews; r++) {
      const author = reviewAuthors[(prod.id + r) % reviewAuthors.length];
      const comment = comments[(prod.id + r) * 7 % comments.length];
      const rating = (prod.id + r) % 2 === 0 ? 5 : 4;
      const status = (prod.id + r) % 5 === 0 ? 'pending' : 'approved'; // Mostly approved
      
      await connection.execute(
        'INSERT INTO reviews (productId, name, rating, comment, status) VALUES (?, ?, ?, ?, ?)',
        [prod.id, author, rating, comment, status]
      );
      reviewsCount++;
    }
  }
  console.log(`✅ Seeded ${reviewsCount} reviews.`);

  // 6. Seed Blog Posts
  console.log('Seeding blog posts...');
  let blogCount = 0;
  for (const b of blogPostsData) {
    const slug = b.title.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');

    await connection.execute(
      'INSERT INTO blog_posts (title, slug, category, content, excerpt, imageUrl, status, author, tags, publishDate) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        b.title,
        slug,
        b.category,
        b.content,
        b.excerpt,
        b.imageUrl,
        b.status,
        b.author,
        JSON.stringify(b.tags),
        new Date().toISOString().split('T')[0]
      ]
    );
    blogCount++;
  }
  console.log(`✅ Seeded ${blogCount} blog posts.`);

  // 7. Seed Testimonials
  console.log('Seeding testimonials...');
  let testimonialsCount = 0;
  for (const t of testimonialsData) {
    await connection.execute(
      'INSERT INTO testimonials (name, role, content, initial, tag, date, active) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [t.name, t.role, t.content, t.initial, t.tag, t.date, t.active]
    );
    testimonialsCount++;
  }
  console.log(`✅ Seeded ${testimonialsCount} testimonials.`);

  // 8. Seed Tips
  console.log('Seeding tips...');
  let tipsCount = 0;
  for (const tip of tipsData) {
    await connection.execute(
      'INSERT INTO tips (content, authorName, authorRole, isActive) VALUES (?, ?, ?, ?)',
      [tip.content, tip.authorName, tip.authorRole, tip.isActive]
    );
    tipsCount++;
  }
  console.log(`✅ Seeded ${tipsCount} tips.`);

  // 9. Seed Users (with bcrypt hashed passwords)
  console.log('Seeding users...');
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash('password', saltRounds);

  const usersData = [
    { email: 'admin@pickalty.com', name: 'Administrateur Principal', role: 'super_admin' },
    { email: 'manager@pickalty.com', name: 'Manager Pickalty', role: 'manager' },
    { email: 'client@pickalty.com', name: 'Client Test', role: 'customer' }
  ];

  let usersCount = 0;
  for (const u of usersData) {
    await connection.execute(
      'INSERT INTO users (email, password, full_name, role, isActive) VALUES (?, ?, ?, ?, ?)',
      [u.email, hashedPassword, u.name, u.role, 1]
    );
    usersCount++;
  }
  console.log(`✅ Seeded ${usersCount} users (default password: 'password').`);

  // 10. Seed Contact Messages
  console.log('Seeding contact messages...');
  let contactCount = 0;
  for (const msg of contactMessagesData) {
    await connection.execute(
      'INSERT INTO contact_messages (name, email, subject, message, status, adminNote) VALUES (?, ?, ?, ?, ?, ?)',
      [msg.name, msg.email, msg.subject, msg.message, msg.status, msg.adminNote]
    );
    contactCount++;
  }
  console.log(`✅ Seeded ${contactCount} contact messages.`);

  // 11. Seed Newsletter Subscribers
  console.log('Seeding newsletter subscribers...');
  let subscribersCount = 0;
  for (const sub of newsletterSubscribersData) {
    const encEmail = encrypt(sub.email);
    const hash = generateHash(sub.email);
    await connection.execute(
      'INSERT INTO newsletter_subscribers (email, emailHash) VALUES (?, ?)',
      [encEmail, hash]
    );
    subscribersCount++;
  }
  console.log(`✅ Seeded ${subscribersCount} newsletter subscribers.`);

  // 12. Seed Orders (with simple-json list of items)
  console.log('Seeding orders...');
  const ordersData = [
    {
      customerName: 'Anass El Haris',
      email: 'anass@gmail.com',
      phone: '0612345678',
      address: 'Appt 5, Immeuble B, Bd Zerktouni, Casablanca',
      items: [
        { productId: productIds[0].id, name: productIds[0].name, price: productIds[0].price, quantity: 1 },
        { productId: productIds[12].id, name: productIds[12].name, price: productIds[12].price, quantity: 1 }
      ],
      status: 'completed',
      invoiceReference: 'INV-2026-001'
    },
    {
      customerName: 'Leila Bensouda',
      email: 'leila@gmail.com',
      phone: '0687654321',
      address: 'N° 14, Rue des Orangers, Rabat',
      items: [
        { productId: productIds[1].id, name: productIds[1].name, price: productIds[1].price, quantity: 1 }
      ],
      status: 'processing',
      invoiceReference: 'INV-2026-002'
    },
    {
      customerName: 'Karim Alaoui',
      email: 'karim@gmail.com',
      phone: '0611223344',
      address: '22 Bd Mohammed V, Marrakech',
      items: [
        { productId: productIds[14].id, name: productIds[14].name, price: productIds[14].price, quantity: 2 }
      ],
      status: 'pending',
      invoiceReference: 'INV-2026-003'
    }
  ];

  let ordersCount = 0;
  for (const o of ordersData) {
    const encEmail = encrypt(o.email);
    const encPhone = encrypt(o.phone);
    const encAddress = encrypt(o.address);
    const total = o.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    await connection.execute(
      'INSERT INTO orders (customerName, email, phone, address, invoiceReference, items, totalPrice, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [
        o.customerName,
        encEmail,
        encPhone,
        encAddress,
        o.invoiceReference,
        JSON.stringify(o.items),
        total,
        o.status
      ]
    );
    ordersCount++;
  }
  console.log(`✅ Seeded ${ordersCount} test orders.`);

  console.log('🎉 DB seeding completed! The database has been successfully populated with rich testing data.');
  await connection.end();
}

seed().catch(err => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
