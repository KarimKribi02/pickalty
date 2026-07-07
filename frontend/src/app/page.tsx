'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  ShieldCheck,
  Zap,
  Award,
  CheckCircle2,
  Mail,
  ShoppingCart,
  Heart,
  Plus,
  Truck,
  Wrench,
  Package,
  Quote,
  Battery,
  HandCoins,
  Shield,
  Layers,
  Sparkles,
  Phone,
  Check,
  Leaf,
  Gem
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { api, type Category, type Product, type Brand, type Testimonial } from './lib/api';
import ProductCard from './components/ProductCard';

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  
  // Nos Vélos Phares state
  const [activePhareTab, setActivePhareTab] = useState<'classiques' | 'ebikes' | 'occasion'>('classiques');
  const [phareProducts, setPhareProducts] = useState<Product[]>([]);
  const [isLoadingPhare, setIsLoadingPhare] = useState(false);

  // Incontournables state
  const [activeIncontournableTab, setActiveIncontournableTab] = useState('Derniers Produits');
  const [incontournableProducts, setIncontournableProducts] = useState<Product[]>([]);
  const [isLoadingIncontournable, setIsLoadingIncontournable] = useState(false);

  // Testimonials slider state
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // References for sliders
  const phareScrollRef = useRef<HTMLDivElement>(null);
  const incontournableScrollRef = useRef<HTMLDivElement>(null);

  // 1. Initial fetches
  useEffect(() => {
    // Fetch categories
    api.getCategories(true)
      .then(res => {
        setCategories(res.filter(c => c.isActive));
      })
      .catch(console.error);

    // Fetch brands
    api.getBrands()
      .then(res => {
        setBrands(res.filter(b => b.isActive));
      })
      .catch(console.error);

    // Fetch testimonials
    api.getTestimonials()
      .then(res => {
        if (res && res.length > 0) {
          setTestimonials(res);
        }
      })
      .catch(console.error);
  }, []);

  // Helper function to find category ID dynamically by name patterns
  const findCatId = (namePatterns: string[]) => {
    if (!categories || categories.length === 0) return undefined;
    const match = categories.find(c =>
      namePatterns.some(pat => c.name.toLowerCase().includes(pat.toLowerCase()))
    );
    return match ? match.id : undefined;
  };

  const getCategoryLink = (names: string[], fallbackSearch: string) => {
    const id = findCatId(names);
    return id ? `/produits?categoryId=${id}` : `/produits?search=${encodeURIComponent(fallbackSearch)}`;
  };

  // 2. Fetch "Nos Vélos Phares" on tab change
  useEffect(() => {
    setIsLoadingPhare(true);
    let catPatterns: string[] = [];
    let searchFallback = '';

    if (activePhareTab === 'classiques') {
      catPatterns = ['vtt', 'ville', 'route', 'classique'];
      searchFallback = 'vtt';
    } else if (activePhareTab === 'ebikes') {
      catPatterns = ['électrique', 'e-bike', 'ebike'];
      searchFallback = 'E-Bike';
    } else if (activePhareTab === 'occasion') {
      catPatterns = ['occasion', 'seconde main'];
      searchFallback = 'occasion';
    }

    const catId = findCatId(catPatterns);
    const query: any = { limit: 8, active: true };
    if (catId) {
      query.categoryId = catId;
    } else {
      query.search = searchFallback;
    }

    api.getProducts(query)
      .then(res => {
        setPhareProducts(res.data);
        setIsLoadingPhare(false);
      })
      .catch(err => {
        console.error('Error fetching phare products:', err);
        setIsLoadingPhare(false);
      });
  }, [activePhareTab, categories]);

  // 3. Fetch "Incontournables" products on tab change
  useEffect(() => {
    async function fetchIncontournableData() {
      setIsLoadingIncontournable(true);

      if (activeIncontournableTab === 'Vus Récemment') {
        const savedIds = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
        if (savedIds.length === 0) {
          setIncontournableProducts([]);
          setIsLoadingIncontournable(false);
          return;
        }

        try {
          const limit = 8;
          const pageIds = savedIds.slice(0, limit);
          const products = await Promise.all(pageIds.map((id: number) => api.getProductById(id)));
          setIncontournableProducts(products.filter(p => p !== null) as Product[]);
        } catch (err) {
          console.error('Failed to fetch recently viewed:', err);
        } finally {
          setIsLoadingIncontournable(false);
        }
        return;
      }

      let query: any = { limit: 8, active: true };
      if (activeIncontournableTab === 'Derniers Produits') query.sort = 'createdAt';
      if (activeIncontournableTab === 'En Promo') query.onSale = true;
      if (activeIncontournableTab === 'Meilleures Ventes') query.sort = 'popularity';

      api.getProducts(query)
        .then(res => {
          setIncontournableProducts(res.data);
          setIsLoadingIncontournable(false);
        })
        .catch(err => {
          console.error(err);
          setIsLoadingIncontournable(false);
        });
    }

    fetchIncontournableData();
  }, [activeIncontournableTab]);

  // Carousel slider helpers
  const handleScrollLeft = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const handleScrollRight = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };



  // Popular categories grid cards definitions
  const popularCategoriesList = [
    {
      name: "E-Bikes",
      subLabel: "Assistance active",
      patterns: ["électrique", "electric", "e-bike", "ebike"],
      search: "E-Bike",
      icon: Zap,
    },
    {
      name: "Vélos de Ville",
      subLabel: "Confort urbain",
      patterns: ["ville", "city", "urbain"],
      search: "Vélo de ville",
      icon: CheckCircle2,
    },
    {
      name: "Vélos VTT",
      subLabel: "Tout terrain",
      patterns: ["vtt", "mountain"],
      search: "VTT",
      icon: Award,
    },
    {
      name: "Accessoires",
      subLabel: "Équipements pro",
      patterns: ["accessoire", "accessory"],
      search: "Accessoires",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#F8F8F8] font-display text-[#111111] overflow-x-hidden min-h-screen">
      
      {/* 1. Premium E-Commerce Hero Section */}
      <section className="relative w-full overflow-hidden bg-white flex items-center justify-center pt-8 pb-16 lg:pt-4 lg:pb-0 lg:h-[calc(100dvh-140px)] min-h-[520px] border-b border-slate-200">

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center h-full pb-4 lg:pb-0">
          {/* Left column: Text Content */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5 lg:space-y-6 text-left z-10">


            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-4xl sm:text-5xl lg:text-[62px] font-black uppercase italic tracking-tighter leading-[0.95] text-slate-900 font-display"
            >
              L&apos;excellence de la <br />
              <span className="text-[#1B7A37] not-italic">mobilité</span> <br />
              électrique <br />
              et performance<span className="text-[#1B7A37] not-italic">.</span>
            </motion.h1>

            <div className="w-16 h-[3px] bg-[#1B7A37] my-1 rounded-full" />

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xs sm:text-sm text-slate-600 max-w-lg leading-relaxed font-semibold font-display"
            >
              Découvrez notre nouvelle gamme de vélos et E-Bikes haut de gamme. Cadres en carbone ultra-légers, autonomie exceptionnelle et design scandinave épuré.
            </motion.p>

            {/* Bottom Indicators / Feature Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 pb-2"
            >
              {[
                { icon: Leaf, label: 'ÉCOLOGIQUE', desc: 'Zéro émission' },
                { icon: Battery, label: 'AUTONOMIE', desc: "Jusqu'à 150 km" },
                { icon: ShieldCheck, label: 'SÉCURITÉ', desc: 'Technologie avancée' },
                { icon: Gem, label: 'PREMIUM', desc: 'Matériaux haut de gamme' }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-start space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-[#1B7A37]/10 flex items-center justify-center text-[#1B7A37]">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-slate-900 tracking-wider">
                      {item.label}
                    </h4>
                    <p className="text-[10px] text-slate-500 font-bold mt-0.5 leading-tight">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Link
                href="/produits"
                className="bg-[#1B7A37] hover:bg-[#145E2A] text-white text-[11px] font-black uppercase tracking-widest px-7 py-4 rounded-full transition-all shadow-lg hover:shadow-[#1B7A37]/20 hover:scale-[1.02] flex items-center gap-2 cursor-pointer"
              >
                Découvrir les vélos
                <ChevronRight size={14} strokeWidth={3} />
              </Link>
              <Link
                href="/produits?search=E-Bike"
                className="bg-white border border-slate-200 text-slate-700 hover:text-[#1B7A37] hover:border-[#1B7A37]/50 text-[11px] font-black uppercase tracking-widest px-7 py-4 rounded-full transition-all hover:scale-[1.02] flex items-center gap-2 cursor-pointer shadow-sm"
              >
                Voir les E-Bikes
                <ChevronRight size={14} strokeWidth={3} />
              </Link>
            </motion.div>
          </div>

          {/* Right column: Premium Bicycle Image & Floating Badges */}
          <div className="lg:col-span-6 flex items-center justify-center relative w-full h-[350px] sm:h-[450px] lg:h-full min-h-[380px] z-10">

            {/* Bike Image Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full h-full z-10 flex items-center justify-center"
            >
              <motion.div
                animate={{
                  y: [0, -10, 0]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative w-[90%] h-[90%] max-h-[420px] flex items-center justify-center"
              >
                <Image
                  src="/hero-bike.png"
                  alt="Premium E-Bike PICKALTY"
                  fill
                  style={{ objectFit: 'contain' }}
                  priority
                  unoptimized
                  className="drop-shadow-[0_25px_60px_rgba(27,122,55,0.18)]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>
            </motion.div>

            {/* Floating Cards (hidden on mobile for neatness, visible on desktop/large screens) */}
            
            {/* Zero Emission Card (Top Right) */}
            <div className="absolute top-[12%] right-[2%] lg:right-[8%] z-20 bg-white/95 backdrop-blur-sm border border-slate-100 shadow-md hover:shadow-lg rounded-full py-2.5 px-4 hidden sm:flex items-center gap-3 transition-all hover:-translate-y-0.5">
              <div className="w-8 h-8 rounded-full bg-[#1B7A37]/10 text-[#1B7A37] flex items-center justify-center shrink-0">
                <Leaf size={14} />
              </div>
              <div className="text-left">
                <h4 className="text-[10px] font-black uppercase text-slate-800 tracking-wider leading-none">
                  Zéro Émission
                </h4>
                <p className="text-[9px] text-slate-500 font-semibold mt-1 leading-none">
                  Respect de l&apos;environnement
                </p>
              </div>
            </div>

            {/* Puissance Card (Middle Right) */}
            <div className="absolute top-[38%] -right-[2%] lg:right-[2%] z-20 bg-white/95 backdrop-blur-sm border border-slate-100 shadow-md hover:shadow-lg rounded-full py-2.5 px-4 hidden sm:flex items-center gap-3 transition-all hover:-translate-y-0.5">
              <div className="w-8 h-8 rounded-full bg-[#1B7A37]/10 text-[#1B7A37] flex items-center justify-center shrink-0">
                <Zap size={14} />
              </div>
              <div className="text-left">
                <h4 className="text-[10px] font-black uppercase text-slate-800 tracking-wider leading-none">
                  Puissance
                </h4>
                <p className="text-[9px] text-slate-500 font-semibold mt-1 leading-none">
                  Performance optimale
                </p>
              </div>
            </div>

            {/* Fiabilité Card (Bottom Right) */}
            <div className="absolute top-[64%] right-[5%] lg:right-[10%] z-20 bg-white/95 backdrop-blur-sm border border-slate-100 shadow-md hover:shadow-lg rounded-full py-2.5 px-4 hidden sm:flex items-center gap-3 transition-all hover:-translate-y-0.5">
              <div className="w-8 h-8 rounded-full bg-[#1B7A37]/10 text-[#1B7A37] flex items-center justify-center shrink-0">
                <ShieldCheck size={14} />
              </div>
              <div className="text-left">
                <h4 className="text-[10px] font-black uppercase text-slate-800 tracking-wider leading-none">
                  Fiabilité
                </h4>
                <p className="text-[9px] text-slate-500 font-semibold mt-1 leading-none">
                  Conçu pour durer
                </p>
              </div>
            </div>



          </div>
        </div>
      </section>

      {/* Main Full-Width Container */}
      <div className="mx-auto max-w-[1400px] w-full px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        <div className="w-full space-y-8 lg:space-y-12">

            {/* 2. Value Proposition Bar */}
            <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-y-6 gap-x-4 items-center">
                {[
                  {
                    title: 'Qualité Premium',
                    desc: 'Vélos certifiés',
                    icon: <Award size={20} className="text-primary" />
                  },
                  {
                    title: 'Livraison Rapide',
                    desc: 'Partout au Maroc',
                    icon: <Truck size={20} className="text-primary" />
                  },
                  {
                    title: 'Paiement Cash',
                    desc: 'À la livraison',
                    icon: <HandCoins size={20} className="text-primary" />
                  },
                  {
                    title: 'Experts Vélo',
                    desc: 'SAV expert 7j/7',
                    icon: <Wrench size={20} className="text-primary" />
                  },
                  {
                    title: 'Garantie 2 Ans',
                    desc: 'Assistance incluse',
                    icon: <ShieldCheck size={20} className="text-primary" />
                  }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 px-2 ${
                      idx !== 4 && idx !== 1 ? 'md:border-r border-slate-150' : ''
                    } ${idx === 1 ? 'sm:border-r md:border-r border-slate-150' : ''}`}
                  >
                    <div className="p-2 bg-primary/5 rounded-xl text-primary flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <h4 className="text-[11px] font-bold text-slate-800 uppercase tracking-tight truncate">
                        {item.title}
                      </h4>
                      <p className="text-[10px] text-slate-500 font-medium truncate">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Popular Categories Grid */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-[#111111] tracking-tight text-lg sm:text-xl">
                  Catégories Populaires
                </h3>
                <Link href="/produits" className="text-xs text-primary font-bold hover:underline">
                  Tout voir &rarr;
                </Link>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {popularCategoriesList.map((cat, idx) => {
                  const Icon = cat.icon;
                  const path = getCategoryLink(cat.patterns, cat.search);
                  return (
                    <Link
                      key={idx}
                      href={path}
                      className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group"
                    >
                      <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all mb-3 shrink-0">
                        <Icon size={20} />
                      </div>
                      <h4 className="text-xs font-bold text-[#111111] uppercase group-hover:text-primary transition-colors">
                        {cat.name}
                      </h4>
                      <span className="text-[10px] text-slate-500 mt-0.5 block font-medium">
                        {cat.subLabel}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* 4. Nos Vélos Phares Section */}
            <section className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-3 gap-3">
                <h3 className="font-bold text-[#111111] tracking-tight text-lg sm:text-xl">
                  Nos Vélos Phares
                </h3>
                
                {/* Phare Tabs */}
                <div className="flex items-center gap-2">
                  {[
                    { id: 'classiques', label: 'Vélos Classiques' },
                    { id: 'ebikes', label: 'E-Bikes' },
                    { id: 'occasion', label: 'Occasion' }
                  ].map((tab) => {
                    const isActive = activePhareTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActivePhareTab(tab.id as any)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          isActive 
                            ? 'bg-primary text-white shadow-sm' 
                            : 'bg-slate-100 hover:bg-slate-200/80 text-slate-600'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Product Grid / Slider */}
              <div className="relative">
                {isLoadingPhare ? (
                  <div className="py-20 flex justify-center items-center">
                    <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                  </div>
                ) : phareProducts.length > 0 ? (
                  <div className="relative group/phare">
                    {/* Left Scroll Arrow */}
                    <button
                      onClick={() => handleScrollLeft(phareScrollRef)}
                      className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-600 hover:text-primary z-20 opacity-0 group-hover/phare:opacity-100 transition-opacity cursor-pointer"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    
                    {/* Right Scroll Arrow */}
                    <button
                      onClick={() => handleScrollRight(phareScrollRef)}
                      className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-600 hover:text-primary z-20 opacity-0 group-hover/phare:opacity-100 transition-opacity cursor-pointer"
                    >
                      <ChevronRight size={16} />
                    </button>

                    <div
                      ref={phareScrollRef}
                      className="flex gap-4 overflow-x-auto snap-x snap-mandatory [&::-webkit-scrollbar]:hidden scroll-smooth pb-3 px-1"
                    >
                      {phareProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          className="w-[180px] sm:w-[200px] lg:w-[220px] shrink-0 snap-start"
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="bg-white border border-slate-200 rounded-2xl py-12 text-center text-slate-500 font-medium text-xs animate-in fade-in duration-300">
                    Aucun produit phare trouvé dans cette section.
                  </div>
                )}
              </div>
            </section>

            {/* 5. Side-by-Side Promotional Banners */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Left Promo Card: Pourquoi Choisir Pickalty (Premium Light Layout) */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 text-[#111111] relative overflow-hidden flex flex-col justify-between min-h-[220px] border border-slate-200 shadow-sm group hover:border-primary/20 transition-all duration-350">
                <div className="space-y-4 relative z-10">
                  <h4 className="text-primary text-[10px] font-black uppercase tracking-[0.25em]">Avantages</h4>
                  <h3 className="text-lg sm:text-xl font-black uppercase leading-tight tracking-tight">
                    POURQUOI CHOISIR PICKALTY ?
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-600 font-medium">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={13} className="text-primary" /> Vélos 100% certifiés premium.
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={13} className="text-primary" /> Service Après-Vente expert 7j/7.
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={13} className="text-primary" /> Garantie constructeur de 2 ans.
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={13} className="text-primary" /> Paiement sécurisé à la livraison.
                    </li>
                  </ul>
                </div>
                <div className="absolute right-0 bottom-0 opacity-5 text-primary scale-125 z-0 pointer-events-none translate-x-4 translate-y-4">
                  <Award size={200} />
                </div>
              </div>

              {/* Right Promo Card: Livraison Gratuite (Copper-Tan Accent Theme) */}
              <div className="bg-primary rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden flex flex-col justify-between min-h-[220px] shadow-md">
                <div className="space-y-3 relative z-10">
                  <span className="text-[10px] font-black uppercase tracking-[0.25em] bg-black/10 text-slate-950 px-2 py-0.5 rounded-full inline-block">
                    Offre Limitée
                  </span>
                  <h3 className="text-lg sm:text-2xl font-black text-slate-950 uppercase leading-[1.1] tracking-tight">
                    LIVRAISON GRATUITE DÈS 499 MAD D'ACHAT
                  </h3>
                  <p className="text-xs text-slate-900/80 leading-relaxed font-medium">
                    Partout au Maroc. Commandez aujourd'hui et recevez votre vélo directement à votre porte sous 24 à 72 heures.
                  </p>
                </div>
                <div className="relative z-10 pt-4">
                  <Link
                    href="/produits"
                    className="inline-block bg-black text-white hover:bg-slate-900 font-bold uppercase tracking-wider py-2.5 px-5 rounded-xl text-xs transition-all shadow-sm cursor-pointer"
                  >
                    ACHETER MAINTENANT
                  </Link>
                </div>
                <div className="absolute right-0 bottom-0 opacity-15 text-slate-950 scale-125 z-0 pointer-events-none translate-x-4 translate-y-4">
                  <Truck size={180} />
                </div>
              </div>

            </section>

            {/* 6. Incontournables Tabbed slider */}
            <section className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-3 gap-3">
                <h3 className="font-bold text-[#111111] tracking-tight text-lg sm:text-xl">
                  Les Incontournables
                </h3>
                
                {/* Incontournables Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                  {['Derniers Produits', 'Vus Récemment', 'En Promo', 'Meilleures Ventes'].map((tab) => {
                    const isActive = activeIncontournableTab === tab;
                    return (
                      <button
                        key={tab}
                        onClick={() => setActiveIncontournableTab(tab)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                          isActive 
                            ? 'bg-primary text-white shadow-sm' 
                            : 'bg-slate-100 hover:bg-slate-200/80 text-slate-600'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Product Grid / Slider */}
              <div className="relative">
                {isLoadingIncontournable ? (
                  <div className="py-20 flex justify-center items-center">
                    <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                  </div>
                ) : incontournableProducts.length > 0 ? (
                  <div className="relative group/inc">
                    {/* Left Scroll Arrow */}
                    <button
                      onClick={() => handleScrollLeft(incontournableScrollRef)}
                      className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-600 hover:text-primary z-20 opacity-0 group-hover/inc:opacity-100 transition-opacity cursor-pointer"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    
                    {/* Right Scroll Arrow */}
                    <button
                      onClick={() => handleScrollRight(incontournableScrollRef)}
                      className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-600 hover:text-primary z-20 opacity-0 group-hover/inc:opacity-100 transition-opacity cursor-pointer"
                    >
                      <ChevronRight size={16} />
                    </button>

                    <div
                      ref={incontournableScrollRef}
                      className="flex gap-4 overflow-x-auto snap-x snap-mandatory [&::-webkit-scrollbar]:hidden scroll-smooth pb-3 px-1"
                    >
                      {incontournableProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          className="w-[180px] sm:w-[200px] lg:w-[220px] shrink-0 snap-start"
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="bg-white border border-slate-200 rounded-2xl py-12 text-center text-slate-555 font-medium text-xs">
                    Aucun produit incontournable disponible dans cette section.
                  </div>
                )}
              </div>
            </section>

            {/* 7. Brands Partner Marquee & Trust Footers */}
            <section id="brands" className="space-y-6 pt-4">
              <div className="flex items-center gap-6 overflow-hidden">
                <div className="h-[1px] flex-1 bg-slate-200" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 whitespace-nowrap">
                  Nos Marques Partenaires
                </h3>
                <div className="h-[1px] flex-1 bg-slate-200" />
              </div>
              
              <div className="bg-white border border-slate-200 rounded-2xl py-6 px-4 overflow-hidden relative flex items-center shadow-sm">
                {/* Fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

                {/* Auto-scrolling brand marquee container */}
                <div className="flex animate-marquee items-center gap-16 whitespace-nowrap">
                  {brands.length > 0 ? (
                    <>
                      {/* First Loop */}
                      <div className="flex gap-16 items-center shrink-0">
                        {brands.map((brand) => (
                          <Link
                            key={`brand-1-${brand.id}`}
                            href={`/produits?brandId=${brand.id}`}
                            className="transition-transform duration-300 hover:scale-105 shrink-0"
                          >
                            <img
                              src={
                                brand.logoUrl
                                  ? brand.logoUrl.startsWith('http')
                                    ? brand.logoUrl
                                    : `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002'}${brand.logoUrl}`
                                  : '/placeholder-brand.png'
                              }
                              className="h-10 md:h-12 max-w-[120px] object-contain filter grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                              alt={brand.name}
                              loading="lazy"
                            />
                          </Link>
                        ))}
                      </div>
                      {/* Duplicate Loop for seamless scrolling */}
                      <div className="flex gap-16 items-center shrink-0">
                        {brands.map((brand) => (
                          <Link
                            key={`brand-2-${brand.id}`}
                            href={`/produits?brandId=${brand.id}`}
                            className="transition-transform duration-300 hover:scale-105 shrink-0"
                          >
                            <img
                              src={
                                brand.logoUrl
                                  ? brand.logoUrl.startsWith('http')
                                    ? brand.logoUrl
                                    : `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002'}${brand.logoUrl}`
                                  : '/placeholder-brand.png'
                              }
                              className="h-10 md:h-12 max-w-[120px] object-contain filter grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                              alt={brand.name}
                              loading="lazy"
                            />
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="text-slate-500 font-bold text-[10px] uppercase tracking-widest pl-10">
                      Chargement des marques...
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* 8. Testimonials Section */}
            {testimonials.length > 0 && (
              <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm relative overflow-hidden space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-[2px] bg-primary" />
                  <span className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">Temoignages</span>
                </div>
                
                <div className="relative z-10 min-h-[160px] flex flex-col justify-between">
                  <div className="absolute right-0 top-0 opacity-[0.03] text-primary pointer-events-none select-none">
                    <Quote size={80} />
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" stroke="none" />
                      ))}
                    </div>
                    <p className="text-sm sm:text-base font-medium text-slate-700 leading-relaxed italic">
                      "{testimonials[activeTestimonial]?.content}"
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 text-primary border border-primary/20 flex items-center justify-center font-bold text-sm shadow-sm">
                        {testimonials[activeTestimonial]?.initial}
                      </div>
                      <div>
                        <h4 className="text-slate-800 font-bold text-xs leading-none">
                          {testimonials[activeTestimonial]?.name}
                        </h4>
                        <p className="text-slate-500 text-[10px] font-medium mt-1">
                          {testimonials[activeTestimonial]?.role}
                        </p>
                      </div>
                    </div>

                    {/* Testimonial slider navigation buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
                        }
                        className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary hover:bg-primary/5 transition-all active:scale-95 cursor-pointer"
                      >
                        <ChevronLeft size={14} />
                      </button>
                      <button
                        onClick={() =>
                          setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
                        }
                        className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary hover:bg-primary/5 transition-all active:scale-95 cursor-pointer"
                      >
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            )}

          </div>
      </div>

    </div>
  );
}
