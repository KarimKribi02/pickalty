'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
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
  GitCompare,
  Eye,
  Plus,
  Truck,
  Banknote,
  Wrench,
  Headset,
  PaintRoller,
  HandCoins,
  Paintbrush,
  Hammer,
  Droplets,
  Nut,
  Package,
  Quote,
  Battery
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { api, type Category, type Product, type Brand, type Testimonial } from './lib/api';
import ProductRating from './components/ProductRating';
import ProductCard from './components/ProductCard';
import { useCart } from './context/CartContext';



export default function HomePage() {
  const { addToCart } = useCart();
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(false);
  const [direction, setDirection] = useState(0);
  const [brands, setBrands] = useState<Brand[]>([]);

  const [activeTab, setActiveTab] = useState('Populaires');
  const [activeIncontournableTab, setActiveIncontournableTab] = useState('Derniers Produits');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroSlides, setHeroSlides] = useState<any[]>([]);
  const [isLoadingHero, setIsLoadingHero] = useState(true);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [featuredPage, setFeaturedPage] = useState(1);
  const [featuredTotalPages, setFeaturedTotalPages] = useState(1);
  const [isLoadingFeatured, setIsLoadingFeatured] = useState(false);

  // Incontournable state
  const [incontournableProducts, setIncontournableProducts] = useState<Product[]>([]);
  const [incontournablePage, setIncontournablePage] = useState(1);
  const [incontournableTotalPages, setIncontournableTotalPages] = useState(1);
  const [isLoadingIncontournable, setIsLoadingIncontournable] = useState(false);

  // Swipe interaction states
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Incontournable swipe states
  const [incTouchStart, setIncTouchStart] = useState<number | null>(null);
  const [incTouchEnd, setIncTouchEnd] = useState<number | null>(null);

  // Testimonial state
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [isLoadingTestimonials, setIsLoadingTestimonials] = useState(true);

  const minSwipeDistance = 50;
  const featuredScrollRef = useRef<HTMLDivElement>(null);
  const incontournableScrollRef = useRef<HTMLDivElement>(null);
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  // Scroll sync handlers
  const handleScroll = (ref: React.RefObject<HTMLDivElement | null>, setPage: (p: number) => void) => {
    if (!ref.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = ref.current;
    if (scrollWidth <= clientWidth) return;

    // Calculate page based on scroll progress
    // We assume pages are divided evenly
    const maxScroll = scrollWidth - clientWidth;
    const scrollPercentage = scrollLeft / maxScroll;
    // Debounce state update slightly or only update when "closer" to another page
    // For simplicity, we can use a simpler calculation:
    const newPage = Math.round(scrollPercentage * (featuredTotalPages - 1)) + 1;
    // We'll update the state, components using this state should be optimized
    // Actually, native scroll snap handles the "locking", we just follow.
  };

  const handleFeaturedScroll = () => {
    if (!featuredScrollRef.current) return;
    const { scrollLeft, clientWidth } = featuredScrollRef.current;
    if (clientWidth === 0) return;
    const newPage = Math.round(scrollLeft / clientWidth) + 1;
    if (newPage !== featuredPage) setFeaturedPage(newPage);
  };

  const handleIncontournableScroll = () => {
    if (!incontournableScrollRef.current) return;
    const { scrollLeft, clientWidth } = incontournableScrollRef.current;
    if (clientWidth === 0) return;
    const newPage = Math.round(scrollLeft / clientWidth) + 1;
    if (newPage !== incontournablePage) setIncontournablePage(newPage);
  };



  const scrollToPage = (ref: React.RefObject<HTMLDivElement | null>, pageIndex: number) => {
    if (!ref.current) return;
    const { clientWidth } = ref.current;
    ref.current.scrollTo({
      left: pageIndex * clientWidth,
      behavior: 'smooth'
    });
  };

  const getDotsCount = (ref: React.RefObject<HTMLDivElement | null>, itemsCount: number) => {
    if (!ref.current || itemsCount === 0) return 0;
    const { scrollWidth, clientWidth } = ref.current;
    if (clientWidth === 0) return 0;
    return Math.ceil(scrollWidth / clientWidth);
  };

  // Initial Fetch: Categories and first set of products
  useEffect(() => {
    api.getCategories(true).then(res => {
      const active = res.filter(c => c.isActive);
      setCategories(active);

      if (active.length > 0) {
        const prioritized = ['Peinture', 'Outillage', 'Plomberie', 'Quincaillerie', 'Électricité', 'Matériaux de Construction'];
        const peinture = active.find(c => c.name === 'Peinture');
        const firstWithProducts = peinture || active.find(c => prioritized.includes(c.name)) || active[0];
        setActiveCategoryId(firstWithProducts.id);
      }
    }).catch(console.error);

    api.getProducts({ limit: 18, active: true }).then(res => setFeaturedProducts(res.data)).catch(console.error);

    api.getBrands().then(res => setBrands(res.filter(b => b.isActive))).catch(console.error);

    // Fetch products for hero (e.g., top rated or on sale)
    api.getProducts({ isFeatured: true, active: true }).then(res => {
      const slides = res.data.map((p) => {
        const findTagValue = (prefix: string) => {
          const tag = p.tags?.find(t => t.toLowerCase().startsWith(prefix.toLowerCase()));
          return tag ? tag.split(':')[1]?.trim() : null;
        };

        return {
          id: p.id,
          slug: p.slug,
          image: p.imageUrl || '/placeholder-product.png',
          name: p.name,
          price: `${Number(p.price).toLocaleString('fr-MA')} MAD`,
          brandName: p.brand?.name || 'MOL',
          categoryName: p.category?.name || 'Trottinette',
          sku: p.sku || 'N/A',
          badge: p.onSale ? 'PROMOTION' : 'DISPONIBLE',
          stats: {
            performance: findTagValue('Performance') || 'PREMIUM',
            vitesse: findTagValue('Vitesse') || '80 KM/H',
            garantie: findTagValue('Garantie') || '2 ANS',
            service: findTagValue('Service') || 'SAV 24/7',
            autonomie: findTagValue('Autonomie') || '60 KM',
            puissance: findTagValue('Puissance') || '1000W'
          }
        };
      });
      setHeroSlides(slides);
      setIsLoadingHero(false);
    }).catch(err => {
      console.error(err);
      setIsLoadingHero(false);
    });
  }, []);

  // Fetch featured products based on tab and page
  useEffect(() => {
    setIsLoadingFeatured(true);
    let query: any = { page: 1, limit: 18 };

    if (activeTab === 'Populaires') query.sort = 'popularity';
    if (activeTab === 'Promotions') query.onSale = true;
    if (activeTab === 'Nouveautés' || activeTab === 'Derniers Ajouts') query.sort = 'createdAt';

    query.active = true;
    api.getProducts(query)
      .then(res => {
        setFeaturedProducts(res.data);
        setFeaturedTotalPages(res.totalPages);
        setIsLoadingFeatured(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoadingFeatured(false);
      });
  }, [activeTab]);

  // Reset page when tab changes
  useEffect(() => {
    setFeaturedPage(1);
  }, [activeTab]);

  // Fetch products when category changes
  useEffect(() => {
    if (activeCategoryId) {
      setIsLoadingProducts(true);
      api.getProducts({ categoryId: activeCategoryId, limit: 18, active: true })
        .then(res => {
          setCategoryProducts(res.data);
          setIsLoadingProducts(false);
          // Reset scroll position
          if (categoryScrollRef.current) {
            categoryScrollRef.current.scrollTo({ left: 0, behavior: 'auto' });
          }
        })
        .catch(err => {
          console.error(err);
          setIsLoadingProducts(false);
        });
    }
  }, [activeCategoryId]);

  // Fetch testimonials
  useEffect(() => {
    setIsLoadingTestimonials(true);
    api.getTestimonials()
      .then(res => {
        if (res && res.length > 0) {
          setTestimonials(res);
        }
        setIsLoadingTestimonials(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoadingTestimonials(false);
      });
  }, []);

  // Fetch incontournable products based on tab and page
  useEffect(() => {
    async function fetchIncontinentData() {
      setIsLoadingIncontournable(true);

      if (activeIncontournableTab === 'Vus Récemment') {
        const savedIds = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
        if (savedIds.length === 0) {
          setIncontournableProducts([]);
          setIncontournableTotalPages(1);
          setIsLoadingIncontournable(false);
          return;
        }

        // Fetch up to 18 recently viewed products for the slider
        const limit = 18;
        const pageIds = savedIds.slice(0, limit);

        try {
          const products = await Promise.all(pageIds.map((id: number) => api.getProductById(id)));
          setIncontournableProducts(products as Product[]);
          setIncontournableTotalPages(Math.ceil(savedIds.length / limit));
        } catch (err) {
          console.error('Failed to fetch recently viewed:', err);
        } finally {
          setIsLoadingIncontournable(false);
        }
        return;
      }

      let query: any = { page: 1, limit: 18 };
      if (activeIncontournableTab === 'Derniers Produits') query.sort = 'createdAt';
      if (activeIncontournableTab === 'En Promo') query.onSale = true;
      if (activeIncontournableTab === 'Meilleures Ventes') query.sort = 'popularity';

      query.active = true;
      api.getProducts(query)
        .then(res => {
          setIncontournableProducts(res.data);
          setIncontournableTotalPages(res.totalPages);
          setIsLoadingIncontournable(false);
        })
        .catch(err => {
          console.error(err);
          setIsLoadingIncontournable(false);
        });
    }

    fetchIncontinentData();
  }, [activeIncontournableTab]);

  // Reset incontournable page when tab changes
  useEffect(() => {
    setIncontournablePage(1);
  }, [activeIncontournableTab]);

  // Native scroll handling replaces custom touch events for better performance and feel


  // Helper for pagination dots limiting
  const getVisiblePages = (total: number, current: number) => {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

    let pages: (number | string)[] = [1];
    if (current > 3) pages.push('...');

    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);

    for (let i = start; i <= end; i++) {
      if (!pages.includes(i)) pages.push(i);
    }

    if (current < total - 2) pages.push('...');
    if (!pages.includes(total)) pages.push(total);

    return pages;
  };

  /* Auto-advance slides every 4 seconds */
  const nextSlide = useCallback(() => {
    if (heroSlides.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, [heroSlides.length]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  // Helper to get icon for category (fallback to Package)
  const getCategoryIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('trottinette') || lower.includes('scooter')) return Zap;
    if (lower.includes('accessoire')) return ShieldCheck;
    if (lower.includes('pièce') || lower.includes('roue') || lower.includes('frein')) return Wrench;
    if (lower.includes('batterie') || lower.includes('chargeur') || lower.includes('elect')) return Battery;
    if (lower.includes('équipement') || lower.includes('casque')) return ShieldCheck;
    return Package;
  };

  return (
    <div className="flex-1 flex flex-col bg-[#070707] font-display overflow-x-hidden">

      {/* ─── HERO SECTION ─── */}
      <section className="relative min-h-[85vh] lg:min-h-[95vh] flex items-center pt-12 lg:pt-20 overflow-hidden">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          {/* Main Background - Optimized for all screens */}
          <img
            src="/hero-bg.png"
            alt="MOL Trottinette Hero Background"
            className="w-full h-full object-cover animate-[slow-zoom_20s_infinite_alternate] object-center md:object-[center_35%] lg:object-center"
          />

          {/* Dynamic Green Smoke Layers */}
          <div className="absolute top-0 -right-20 w-[600px] h-[600px] bg-[#99cc00]/10 blur-[120px] rounded-full animate-smoke pointer-events-none z-[1]" />
          <div className="absolute bottom-0 -right-40 w-[800px] h-[800px] bg-[#99cc00]/15 blur-[150px] rounded-full animate-smoke-slow pointer-events-none z-[1]" />
          <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-[#b4f500]/10 blur-[100px] rounded-full animate-drift pointer-events-none z-[1]" />

          {/* Responsive Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070707] via-[#070707]/70 lg:via-[#070707]/60 lg:via-[#070707]/20 to-transparent z-[2] hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent opacity-80 lg:opacity-60 z-[2]" />
        </div>

        {/* Technical Lined Grid Overlay - Desktop only to keep mobile clean */}
        <div
          className="hidden lg:block absolute inset-0 opacity-[0.2] pointer-events-none z-[3] animate-[grid-glow_4s_infinite]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(153, 204, 0, 0.2) 1.5px, transparent 1.5px), 
              linear-gradient(90deg, rgba(153, 204, 0, 0.2) 1.5px, transparent 1.5px)
            `,
            backgroundSize: '60px 60px'
          }}
        />

        {/* ─── DESKTOP CONTENT LAYOUT ─── */}
        <div className="hidden lg:block mx-auto max-w-[1400px] w-full px-10 relative z-10">
          <div className="flex items-center gap-16">
            <div className="flex-1 space-y-10">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-6"
              >
                <div className="inline-flex items-center gap-3 px-5 py-2.5 border-2 border-[#99cc00]/40 rounded-full bg-[#99cc00]/5">
                  <span className="flex h-2 w-2 rounded-full bg-[#99cc00] animate-pulse" />
                  <span className="text-xs font-black uppercase tracking-[0.25em] text-[#99cc00]">N°1 AU MAROC</span>
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/30">5000+ avis</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-0 tracking-[-0.05em] leading-[0.85]"
              >
                <div className="text-[75px] xl:text-[90px] font-black text-white uppercase drop-shadow-2xl">
                  MOBILITÉ
                </div>
                <div className="text-[75px] xl:text-[90px] font-black uppercase flex items-center gap-6 flex-wrap">
                  <span className="text-[#99cc00]">UR</span>
                  <span className="text-transparent" style={{ WebkitTextStroke: '2px #99cc00' }}>BAINE</span>
                </div>
                <div className="text-[75px] xl:text-[90px] font-black uppercase">
                  <span className="text-transparent" style={{ WebkitTextStroke: '2px #99cc00' }}>PREMIUM</span>
                </div>
                <div className="pt-8">
                  <div className="h-[2px] w-full max-w-[280px] bg-gradient-to-r from-[#99cc00] to-transparent opacity-80" />
                </div>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-lg text-base text-white/60 leading-relaxed font-medium"
              >
                Découvrez le futur du déplacement avec MOL Trottinette. Performance brute, design futuriste et mobilité électrique haut de gamme partout au Maroc.
              </motion.p>

              <div className="flex gap-5 pt-2">
                <Link href="/produits" className="px-12 py-4.5 bg-[#99cc00] hover:bg-[#b4f500] text-black rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-[#99cc00]/40 transition-all transform hover:-translate-y-1">
                  VOIR NOS TROTTINETTES
                </Link>
                <Link href="#categories" className="px-12 py-4.5 border-2 border-white/10 hover:border-white/20 text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] transition-all">
                  CATÉGORIES
                </Link>
              </div>

              <div className="flex items-start gap-8 pb-8">
                <div>
                  <p className="text-3xl font-black text-white leading-none">1200+</p>
                  <p className="text-[9px] font-medium text-white/30 uppercase tracking-wider mt-1">Produits</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-white leading-none">25+</p>
                  <p className="text-[9px] font-medium text-white/30 uppercase tracking-wider mt-1">Ans d'expérience</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-white leading-none">98%</p>
                  <p className="text-[9px] font-medium text-white/30 uppercase tracking-wider mt-1">Satisfaction</p>
                </div>
              </div>
            </div>

            <div className="flex-1 relative group w-full">
              <div className="relative z-10 w-full max-w-[480px] lg:max-w-[550px] aspect-square mx-auto floating">
                <div className="absolute top-1/2 left-1/2 w-[140%] aspect-square rounded-full border-2 border-[#99cc00]/[0.08] pulse-scale" />
                <div className="absolute top-1/2 left-1/2 w-[120%] aspect-square rounded-full border-2 border-[#99cc00]/[0.12] pulse-scale-reverse" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] aspect-square rounded-full bg-[#99cc00]/[0.06] blur-[80px]" />

                {isLoadingHero ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-[#99cc00]/20 border-t-[#99cc00] rounded-full animate-spin"></div>
                  </div>
                ) : heroSlides.map((slide, index) => (
                  <div
                    key={slide.id}
                    className="absolute inset-0 flex items-center justify-center transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      opacity: currentSlide === index ? 1 : 0,
                      transform: currentSlide === index ? 'scale(1) translateX(0)' : 'scale(0.92) translateX(60px)',
                      pointerEvents: currentSlide === index ? 'auto' : 'none',
                    }}
                  >
                    <Link href={`/produits/${slide.slug || slide.id}`} className="relative w-full h-full flex items-center justify-center cursor-pointer group/card">
                      <img src={slide.image} alt={slide.name} className="w-full h-full object-contain transition-transform duration-700 group-hover/card:scale-110 drop-shadow-[0_30px_80px_rgba(0,0,0,0.8)]" />
                    </Link>
                  </div>
                ))}
              </div>

              <Link href={`/produits/${heroSlides[currentSlide]?.slug || heroSlides[currentSlide]?.id}`} className="absolute left-[-10%] bottom-[12%] z-20 backdrop-blur-xl border border-white/5 px-5 py-4 rounded-2xl shadow-[0_20px_60px_-10px_rgba(0,0,0,0.6)] floating-reverse -rotate-3 max-w-[200px] cursor-pointer hover:scale-105 transition-transform" style={{ background: `linear-gradient(135deg, rgba(26, 26, 26, 0.4), rgba(153, 204, 0, 0.15))` }}>
                <div className="flex items-center gap-2 mb-1.5"><div className="w-1.5 h-1.5 rounded-full bg-[#99cc00] animate-pulse" /><span className="text-[9px] font-black text-[#99cc00] uppercase tracking-widest">Disponible</span></div>
                <p className="text-white font-black text-sm uppercase tracking-tight leading-tight truncate">{heroSlides[currentSlide]?.name}</p>
                <p className="text-[#99cc00] font-black text-sm mt-1">{heroSlides[currentSlide]?.price}</p>
              </Link>

              <div className="relative z-20 flex items-center justify-center gap-3 mt-6">
                {heroSlides.map((_, index) => (
                  <button key={index} onClick={() => setCurrentSlide(index)} className={`rounded-full transition-all duration-500 ${currentSlide === index ? 'w-8 h-2 bg-[#99cc00]' : 'w-2 h-2 bg-white/20 hover:bg-white/40'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ─── MOBILE & TABLET CONTENT LAYOUT (FUTURISTIC SPOTLIGHT) ─── */}
        <div className="lg:hidden w-full h-full relative z-10 flex flex-col justify-start items-center px-6 pt-12 md:pt-16 pb-12">

          {/* MOBILE & TABLET: Side Visual Elements (Hidden on small mobile) */}
          <div className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden">
            {/* Left Side: Neon Line & Stats */}
            <div className="absolute left-6 md:left-10 top-1/3 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-[#99cc00]/50 to-transparent">
              <div className="absolute top-1/2 -translate-y-1/2 left-4 space-y-10">
                {/* Marque Block */}
                <div className="relative group">
                  <div className="absolute -left-4 top-0 bottom-0 w-[2px] bg-[#99cc00] scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
                  <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-1">Marque</p>
                  <p className="text-white font-black text-lg md:text-xl uppercase tracking-tight leading-none group-hover:text-[#99cc00] transition-colors">
                    {heroSlides[currentSlide]?.brandName}
                  </p>
                </div>

                {/* Catégorie Block */}
                <div className="relative group">
                  <div className="absolute -left-4 top-0 bottom-0 w-[2px] bg-[#99cc00] scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
                  <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-1">Catégorie</p>
                  <p className="text-white/80 font-bold text-sm md:text-base uppercase leading-tight max-w-[140px] group-hover:text-white transition-colors">
                    {heroSlides[currentSlide]?.categoryName}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side: Neon Line & Badges */}
            <div className="absolute right-6 md:right-10 top-1/3 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-[#99cc00]/50 to-transparent">
              <div className="absolute top-1/2 -translate-y-1/2 right-4 text-right space-y-10">
                {/* Prix Block */}
                <div className="relative group">
                  <div className="absolute -right-4 top-0 bottom-0 w-[2px] bg-[#99cc00] scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
                  <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-1">Prix</p>
                  <div className="flex flex-col items-end leading-none">
                    <span className="text-white font-black text-2xl md:text-3xl tracking-tighter group-hover:text-[#99cc00] transition-colors">
                      {heroSlides[currentSlide]?.price.split(' ')[0]}
                    </span>
                    <span className="text-[#99cc00] font-black text-[10px] tracking-[0.2em] mt-1">MAD</span>
                  </div>
                </div>

                {/* Référence Block */}
                <div className="relative group">
                  <div className="absolute -right-4 top-0 bottom-0 w-[2px] bg-[#99cc00] scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
                  <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-1">Référence</p>
                  <p className="text-white/60 font-mono text-[10px] md:text-xs uppercase tracking-widest group-hover:text-white transition-colors">
                    {heroSlides[currentSlide]?.sku}
                  </p>
                </div>
              </div>
            </div>

            {/* Subtle Glow & Smoke effects */}
            <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-48 md:w-64 h-48 md:h-64 bg-[#99cc00]/5 blur-[80px] md:blur-[100px] rounded-full" />
            <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-48 md:w-64 h-48 md:h-64 bg-[#99cc00]/5 blur-[80px] md:blur-[100px] rounded-full" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-4 md:space-y-6 relative z-20 mb-12 md:mb-0 md:-translate-y-12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#99cc00]/30 rounded-full bg-[#99cc00]/5">
              <span className="flex h-1.5 w-1.5 rounded-full bg-[#99cc00] animate-pulse" />
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#99cc00]">N°1 AU MAROC</span>
            </div>

            <div className="space-y-1">
              <h2 className="text-[#99cc00] font-black text-[10px] md:text-[12px] uppercase tracking-[0.4em]">Future Mobility</h2>
              <h1 className="text-white font-black text-4xl md:text-6xl uppercase tracking-tighter leading-none">Premium Choice</h1>
            </div>

            <p className="max-w-[280px] md:max-w-[400px] mx-auto text-[12px] md:text-[14px] text-white/50 font-medium leading-relaxed">
              La meilleure sélection de trottinettes électriques haut de gamme au Maroc. Performance et SAV garanti.
            </p>

            <div className="pt-2 hidden">
              <Link href="/produits" className="inline-block px-8 py-3 bg-[#99cc00] text-black rounded-xl font-black text-[12px] uppercase tracking-[0.15em] shadow-lg shadow-[#99cc00]/20">
                VOIR LA BOUTIQUE
              </Link>
            </div>
          </motion.div>

          {/* Center-Bottom Stack: Product Spotlight & Info */}
          <div className="w-full flex flex-col items-center mt-6 md:mt-auto">
            {/* Spotlight Carousel */}
            <div className="relative w-full flex flex-col items-center justify-center">
              {/* Subtle Glow behind product wheels */}
              <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-full max-w-[200px] h-[40px] bg-[#99cc00]/20 blur-[30px] rounded-full z-0" />

              <AnimatePresence mode="wait">
                {heroSlides.length > 0 && (
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.05, y: -10 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10 w-full flex flex-col items-center"
                  >
                    {/* Grounded Product Image - Scaled up for better presence */}
                    <Link href={`/produits/${heroSlides[currentSlide]?.slug || heroSlides[currentSlide]?.id}`} className="block w-full translate-y-[60px] z-10 scale-125 sm:scale-110">
                      <img
                        src={heroSlides[currentSlide]?.image}
                        alt={heroSlides[currentSlide]?.name}
                        className="w-full max-w-[420px] sm:max-w-[500px] h-auto object-contain mx-auto drop-shadow-[0_20px_60px_rgba(153,204,0,0.4)]"
                      />
                    </Link>

                    {/* Product Name - Floating near platform area */}
                    <div className="relative z-20 text-center translate-y-[80px] mb-8 md:mb-12">
                      <p className="text-[#99cc00] font-black text-[10px] md:text-[12px] uppercase tracking-[0.3em] bg-black/40 backdrop-blur-md px-4 py-1.5 md:px-6 md:py-2 rounded-full border border-white/5 inline-block">{heroSlides[currentSlide]?.name}</p>
                    </div>

                    {/* CTA Button under image (Mobile & Tablet) */}
                    <div className="relative z-30 translate-y-[80px] md:translate-y-[90px] mb-12 md:mb-20 scale-90 md:scale-100">
                      <Link href="/produits" className="inline-block px-10 md:px-12 py-3.5 md:py-4 bg-[#99cc00] hover:bg-[#b4f500] text-black rounded-xl md:rounded-2xl font-black text-[12px] md:text-sm uppercase tracking-[0.15em] md:tracking-[0.2em] shadow-2xl shadow-[#99cc00]/40 transition-all transform hover:-translate-y-1">
                        VOIR LA BOUTIQUE
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Scroll Indicator - Desktop only */}
        <div className="hidden lg:flex absolute bottom-10 left-10 flex-col items-center gap-4 opacity-30">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] rotate-90 origin-left mt-16 text-white whitespace-nowrap">DÉFILER</span>
        </div>
      </section>

      {/* ─── TICKER / MARQUEE ─── */}
      <div className="bg-[#99cc00] py-2.5 overflow-hidden whitespace-nowrap border-y border-white/10 relative z-20">
        <div className="flex animate-marquee gap-12 items-center">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="flex items-center gap-12 group">
              <span className="text-black font-black text-[10px] uppercase tracking-[0.3em] flex items-center gap-4">
                MOBILITÉ ÉLECTRIQUE <Plus size={12} className="opacity-40" />
              </span>
              <span className="text-black font-black text-[10px] uppercase tracking-[0.3em] flex items-center gap-4">
                SERVICE APRÈS-VENTE <Plus size={12} className="opacity-40" />
              </span>
              <span className="text-black font-black text-[10px] uppercase tracking-[0.3em] flex items-center gap-4">
                ACCESSOIRES PREMIUM <Plus size={12} className="opacity-40" />
              </span>
              <span className="text-black font-black text-[10px] uppercase tracking-[0.3em] flex items-center gap-4">
                XIAOMI • DUALTRON • SEGWAY <Plus size={12} className="opacity-40" />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ─── FEATURES / VALUE PROPOSITIONS ─── */}
      <section className="relative z-30 my-6 sm:my-8 px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-[1400px]"
        >
          <div className="bg-[#111] border border-white/5 rounded-2xl shadow-2xl shadow-black/50 py-5 sm:py-7 px-5 sm:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-y-8 gap-x-5 sm:gap-8 lg:gap-0 items-center">
              {[
                {
                  title: 'PERFORMANCE',
                  desc: 'Vitesse & Autonomie',
                  icon: <Zap size={24} className="text-[#99cc00]" />
                },
                {
                  title: 'LIVRAISON',
                  desc: 'Partout au Maroc',
                  icon: <Truck size={24} className="text-[#99cc00]" />
                },
                {
                  title: 'PAIEMENT',
                  desc: 'Paiement à la livraison',
                  icon: <HandCoins size={24} className="text-[#99cc00]" />
                },
                {
                  title: 'CONSEILS',
                  desc: 'Techniciens experts',
                  icon: <Wrench size={24} className="text-[#99cc00]" />
                },
                {
                  title: 'SAV PREMIUM',
                  desc: 'Maintenance & Pièces',
                  icon: <ShieldCheck size={24} className="text-[#99cc00]" />
                }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-3 px-1 sm:px-4 lg:px-8 ${idx !== 4 && idx !== 1 ? 'lg:border-r border-white/5' : ''} ${idx === 1 ? 'sm:border-r lg:border-r border-white/5' : ''}`}
                >
                  <div className="flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <h4 className="text-[11px] sm:text-[13px] font-bold text-white uppercase tracking-tight truncate">{item.title}</h4>
                    <p className="text-[10px] sm:text-[12px] text-slate-400 font-medium truncate">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ─── CATÉGORIES VEDETTES / FEATURED PRODUCTS ─── */}
      <section id="categories" className="py-20 bg-[#070707] pt-10">
        <div className="mx-auto max-w-[1580px] px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
            {/* Header Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-[500px]"
            >
              <h2 className="text-[36px] font-bold text-white leading-tight">Catégories Vedettes</h2>
              <p className="text-[16px] text-slate-400 font-normal mt-4 leading-relaxed">
                Découvrez notre large gamme de trottinettes électriques pour tous les besoins.
              </p>
            </motion.div>

            {/* Category Tabs */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1
                  }
                }
              }}
              className="flex items-center px-2 sm:px-4 gap-2 sm:gap-3 overflow-x-auto custom-scrollbar pb-12 pt-4 lg:pb-12 w-full lg:w-auto"
            >
              {(categories.length > 0) ? (
                categories
                  .filter(cat => cat.parentId === null)
                  .map((cat) => {
                    const Icon = getCategoryIcon(cat.name);
                    const isActive = activeCategoryId === cat.id;
                    return (
                      <motion.button
                        variants={{
                          hidden: { opacity: 0, scale: 0.9, y: 10 },
                          show: { opacity: 1, scale: 1, y: 0 }
                        }}
                        key={cat.id}
                        onClick={() => {
                          const mainCats = categories.filter(c => c.parentId === null);
                          const currentIndex = mainCats.findIndex(c => c.id === activeCategoryId);
                          const newIndex = mainCats.findIndex(c => c.id === cat.id);
                          setDirection(newIndex > currentIndex ? 1 : -1);
                          setActiveCategoryId(cat.id);
                        }}
                        className={`flex-shrink-0 w-[90px] h-[90px] sm:w-[110px] sm:h-[110px] rounded-lg flex flex-col items-center justify-center gap-1.5 sm:gap-2 transition-all duration-300 border bg-[#070707] ${isActive
                          ? 'border-[#99cc00] shadow-[0_10px_20px_-5px_rgba(153,204,0,0.1)] scale-105'
                          : 'border-white/10 hover:border-[#99cc00] hover:scale-105 shadow-sm'
                          }`}
                      >
                        <div className={`p-1.5 sm:p-2 rounded-xl transition-colors ${isActive ? 'bg-[#99cc00]/10 text-[#99cc00]' : 'text-slate-400 bg-[#111]'}`}>
                          <Icon size={20} strokeWidth={1.5} />
                        </div>
                        <span className={`text-[8px] sm:text-[9px] font-bold uppercase tracking-tight text-center px-1 sm:px-2 line-clamp-2 leading-[1.3] pb-0.5 ${isActive ? 'text-[#99cc00]' : 'text-slate-600'}`}>
                          {cat.name}
                        </span>
                      </motion.button>
                    );
                  })
              ) : (
                [1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="flex-shrink-0 w-[90px] h-[90px] sm:w-[110px] sm:h-[110px] rounded-lg bg-white/5 animate-pulse" />
                ))
              )}
            </motion.div>
          </div>

          {/* Product Carousel - Swipable with fingers */}
          {/* Product Carousel - Animated category switch */}
          <div className="mt-6 pt-4 relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeCategoryId}
                custom={direction}
                initial={{ opacity: 0, x: direction * 160 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -160 }}
                transition={{
                  type: "spring",
                  stiffness: 280,
                  damping: 24
                }}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory [&::-webkit-scrollbar]:hidden scroll-smooth pb-4"
                ref={categoryScrollRef}
              >
                {categoryProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    className="w-[160px] sm:w-[200px] lg:w-[220px] xl:w-[calc((100%-80px)/6)] shrink-0 snap-start"
                  />
                ))}

                {/* Empty State */}
                {!isLoadingProducts && categoryProducts.length === 0 && (
                  <div className="w-full py-20 text-center flex flex-col items-center justify-center">
                    <p className="text-slate-400">Aucun produit trouvé dans cette catégorie.</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Loading Overlay */}
            {isLoadingProducts && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#070707]/40 backdrop-blur-sm z-10 rounded-2xl">
                <div className="w-10 h-10 border-4 border-[#99cc00]/20 border-t-[#99cc00] rounded-full animate-spin"></div>
              </div>
            )}
          </div>

          {/* Category Navigation Dots */}
          {categories.filter(c => c.parentId === null).length > 1 && (
            <div className="flex justify-center items-center gap-3 mt-2">
              {categories
                .filter(c => c.parentId === null)
                .map((cat) => {
                  const mainCategories = categories.filter(c => c.parentId === null);
                  const isActive = activeCategoryId === cat.id;
                  return (
                    <button
                      key={`cat-dot-${cat.id}`}
                      onClick={() => {
                        const currentIndex = mainCategories.findIndex(c => c.id === activeCategoryId);
                        const newIndex = mainCategories.findIndex(c => c.id === cat.id);
                        setDirection(newIndex > currentIndex ? 1 : -1);
                        setActiveCategoryId(cat.id);
                      }}
                      className={`h-2 rounded-full transition-all duration-500 ${isActive
                        ? 'bg-[#99cc00] w-8'
                        : 'bg-white/10 hover:bg-white/20 w-2 h-2 opacity-60'
                        }`}
                      title={cat.name}
                    />
                  );
                })}
            </div>
          )}
        </div>
      </section>

      {/* ─── TABBED PRODUCTS SECTION (Populaires, Promotions, etc.) ─── */}
      <section className="py-14 bg-[#070707] pt-[10px]">
        <div className="mx-auto max-w-[1580px] px-6 lg:px-10">
          {/* Header & Tabs */}
          <div className="flex flex-row items-center justify-between gap-4 border-b border-white/10 pb-0 mb-8">
            {/* Tabs with scroll + fade hint */}
            <div className="relative flex-1 min-w-0 overflow-hidden">
              <div className="flex items-center gap-4 sm:gap-8 overflow-x-auto [&::-webkit-scrollbar]:hidden py-2 pb-5">
                {['Populaires', 'Promotions', 'Nouveautés', 'Derniers Ajouts'].map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`relative shrink-0 pb-3 text-[13px] sm:text-[14px] font-bold uppercase tracking-tight transition-colors whitespace-nowrap ${isActive ? 'text-[#99cc00]' : 'text-slate-400 hover:text-white'
                        }`}
                    >
                      {tab}
                      {isActive && (
                        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#99cc00]">
                          <div className="absolute top-[1px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#99cc00]" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
              {/* Fade-right hint */}
              <div className="absolute top-0 right-0 h-full w-8 bg-gradient-to-l from-[#070707] to-transparent pointer-events-none" />
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center gap-1.5 shrink-0 pb-4">
              <button
                disabled={featuredPage <= 1}
                onClick={() => scrollToPage(featuredScrollRef, featuredPage - 2)}
                className={`w-9 h-9 flex items-center justify-center rounded-xl border border-white/10 transition-all ${featuredPage <= 1
                    ? 'opacity-20 cursor-not-allowed'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 hover:border-white/20'
                  }`}
                aria-label="Précédent"
              >
                <ChevronLeft size={18} strokeWidth={2.5} />
              </button>
              <button
                disabled={featuredPage >= getDotsCount(featuredScrollRef, featuredProducts.length)}
                onClick={() => scrollToPage(featuredScrollRef, featuredPage)}
                className={`w-9 h-9 flex items-center justify-center rounded-xl border border-white/10 transition-all ${featuredPage >= getDotsCount(featuredScrollRef, featuredProducts.length)
                    ? 'opacity-20 cursor-not-allowed'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 hover:border-white/20'
                  }`}
                aria-label="Suivant"
              >
                <ChevronRight size={18} strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* Product Carousel - Swipable with fingers */}
          <div
            ref={featuredScrollRef}
            onScroll={handleFeaturedScroll}
            className={`pt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory [&::-webkit-scrollbar]:hidden scroll-smooth pb-4 transition-opacity duration-300 ${isLoadingFeatured ? 'opacity-50' : 'opacity-100'}`}
          >
            {featuredProducts.map((product, idx) => (
              <ProductCard
                key={`featured-${product.id}-${idx}`}
                product={product}
                className="w-[180px] sm:w-[200px] lg:w-[220px] xl:w-[calc((100%-80px)/6)] shrink-0 snap-start"
              />
            ))}

            {/* Fallbacks if < 6 products exist to show the layout */}
            {Array.from({ length: Math.max(0, 6 - featuredProducts.length) }).map((_, i) => (
              <div key={`placeholder-${i}`} className="w-[180px] sm:w-[200px] lg:w-[220px] xl:w-[calc((100%-80px)/6)] shrink-0 bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col opacity-50 pointer-events-none">
                <div className="aspect-square w-full mb-4 bg-white/5 rounded-xl" />
                <div className="w-3/4 h-4 bg-white/5 rounded mb-2" />
                <div className="w-1/2 h-4 bg-white/5 rounded mb-4" />
                <div className="w-1/4 h-3 bg-white/5 rounded mb-4" />
                <div className="mt-auto pt-3 border-t border-white/5 flex justify-between">
                  <div className="w-16 h-5 bg-white/5 rounded" />
                  <div className="w-9 h-9 bg-white/5 rounded-[10px]" />
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Indicators Removed */}
        </div>
      </section>

      {/* ─── BRANDS LOGO MARQUEE ─── */}
      <section className="pb-12 bg-[#070707]">
        <div className="mx-auto max-w-[1580px] px-6 lg:px-10">
          <div className="flex items-center gap-6 mb-10 overflow-hidden">
            <div className="h-[1px] flex-1 bg-white/10" />
            <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-300 whitespace-nowrap">
              Marques Partenaires
            </h2>
            <div className="h-[1px] flex-1 bg-white/10" />
          </div>
          <div className="border border-white/10 rounded-[20px] py-8 px-6 overflow-hidden relative flex items-center bg-[#111]">
            {/* Fade edges - reduced width to prevent hiding logos too much */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#111] to-transparent z-10 pointer-events-none rounded-l-[20px]" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#111] to-transparent z-10 pointer-events-none rounded-r-[20px]" />

            {/* Auto-scrolling container - Using exactly 2 sets for perfect -50% loop */}
            <div className="flex animate-marquee items-center gap-[6rem] whitespace-nowrap">
              {brands.length > 0 ? (
                <>
                  {/* First Set */}
                  <div className="flex gap-[6rem] items-center shrink-0">
                    {brands.map(brand => (
                      <Link
                        key={`brand-1-${brand.id}`}
                        href={`/produits?brandId=${brand.id}`}
                        className="transition-transform duration-500 ease-out hover:scale-110 shrink-0"
                      >
                        <img
                          src={brand.logoUrl ? (brand.logoUrl.startsWith('http') ? brand.logoUrl : `${process.env.NEXT_PUBLIC_API_URL}${brand.logoUrl}`) : ''}
                          className="h-12 md:h-14 max-w-[140px] object-contain"
                          alt={brand.name}
                        />
                      </Link>
                    ))}
                  </div>
                  {/* Second Set (Duplicate for seamless loop) */}
                  <div className="flex gap-[6rem] items-center shrink-0">
                    {brands.map(brand => (
                      <Link
                        key={`brand-2-${brand.id}`}
                        href={`/produits?brandId=${brand.id}`}
                        className="transition-transform duration-500 ease-out hover:scale-110 shrink-0"
                      >
                        <img
                          src={brand.logoUrl ? (brand.logoUrl.startsWith('http') ? brand.logoUrl : `${process.env.NEXT_PUBLIC_API_URL}${brand.logoUrl}`) : ''}
                          className="h-12 md:h-14 max-w-[140px] object-contain"
                          alt={brand.name}
                        />
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-slate-300 font-bold text-xs uppercase tracking-widest pl-10">Chargement...</div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── DUAL PROMO BANNERS ─── */}
      <section className="pb-24 bg-[#070707]">
        <div className="mx-auto max-w-[1580px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">

            {/* Card 1: Sécurité */}
            <Link href="/produits" className="group relative min-h-[420px] sm:h-[280px] md:h-[320px] lg:h-[320px] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl hover:shadow-[#99cc00]/5 transition-all duration-700 bg-[#0a0a0a]">
              <div className="flex flex-col sm:flex-row h-full">
                <div className="w-full sm:w-[50%] md:w-[60%] h-[220px] sm:h-full relative overflow-hidden">
                  <img
                    src="/securite card.png"
                    alt="Sécurité"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[4s] ease-out"
                  />
                  {/* Overlays */}
                  <div className="absolute inset-0 shadow-[inset_-100px_0_150px_-50px_rgba(0,0,0,0.9)] z-10 hidden sm:block" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10 sm:hidden" />
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#99cc00] to-transparent opacity-60 z-20" />
                </div>
                <div className="flex-1 bg-[#0a0a0a] flex flex-col justify-center p-6 sm:p-8 lg:p-10 relative z-20 border-t sm:border-t-0 sm:border-l border-white/5">
                  <div className="hidden lg:block absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-px bg-[#99cc00]/30" />

                  {/* Title Section */}
                  <div className="mb-6 sm:mb-8">
                    <div className="flex items-center gap-2 mb-2">
                      <ShieldCheck size={16} className="text-[#99cc00]" />
                      <span className="text-[10px] min-[450px]:text-[11px] font-black text-[#99cc00] uppercase tracking-[0.3em]">Accessoires</span>
                    </div>
                    <h3 className="text-2xl min-[450px]:text-3xl sm:text-3xl lg:text-4xl font-black text-white leading-[0.9] uppercase italic tracking-tighter">
                      SÉCURITÉ<br />
                      <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>MAXIMALE</span>
                    </h3>
                  </div>

                  {/* Info + Button Line */}
                  <div className="flex flex-col min-[450px]:flex-row min-[450px]:items-center justify-between w-full gap-4 sm:flex-col sm:items-start sm:justify-start sm:gap-8">
                    <p className="text-[10px] min-[450px]:text-[11px] font-medium text-white/40 uppercase tracking-[0.2em]">
                      Casques & Cadenas
                    </p>
                    <div className="inline-flex items-center gap-3 text-[10px] min-[450px]:text-[11px] font-black text-[#99cc00] uppercase tracking-[0.25em] border-b-2 border-[#99cc00] pb-1 transform group-hover:translate-x-2 transition-transform duration-500 whitespace-nowrap">
                      VOIR LA SÉLECTION <ChevronRight size={14} />
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            {/* Card 2: Performance */}
            <Link href="/produits" className="group relative min-h-[420px] sm:h-[280px] md:h-[320px] lg:h-[320px] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl hover:shadow-[#99cc00]/5 transition-all duration-700 bg-[#0a0a0a]">
              <div className="flex flex-col-reverse sm:flex-row h-full">
                <div className="flex-1 bg-[#0a0a0a] flex flex-col justify-center p-6 sm:p-8 lg:p-12 relative z-20 border-t sm:border-t-0 sm:border-r border-white/5 text-left">
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-px bg-white/10" />

                  {/* Title Section */}
                  <div className="mb-6 sm:mb-8">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] min-[450px]:text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">High Power</span>
                      <Zap size={16} className="text-slate-400" />
                    </div>
                    <h3 className="text-2xl min-[450px]:text-3xl sm:text-3xl lg:text-4xl font-black text-white leading-[0.9] uppercase italic tracking-tighter">
                      PERFORMANCES<br />
                      <span className="text-[#99cc00]">ULTIMES</span>
                    </h3>
                  </div>

                  {/* Info + Button Line */}
                  <div className="flex flex-col min-[450px]:flex-row min-[450px]:items-center justify-between w-full gap-4 sm:flex-col sm:items-start sm:justify-start sm:gap-8">
                    <p className="text-[10px] min-[450px]:text-[11px] font-medium text-white/40 uppercase tracking-[0.2em]">
                      Modèles 2024
                    </p>
                    <div className="inline-flex items-center gap-3 text-[10px] min-[450px]:text-[11px] font-black text-white uppercase tracking-[0.25em] border-b-2 border-white/20 group-hover:border-[#99cc00] pb-1 transform group-hover:translate-x-2 transition-transform duration-500 whitespace-nowrap">
                      DÉCOUVRIR <ChevronRight size={14} />
                    </div>
                  </div>
                </div>
                <div className="w-full sm:w-[50%] h-[220px] sm:h-full relative overflow-hidden">
                  <img
                    src="/performance.png"
                    alt="Performance"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[4s] ease-out"
                  />
                  {/* Overlays */}
                  <div className="absolute inset-0 shadow-[inset_100px_0_180px_-40px_rgba(0,0,0,0.95)] z-10 hidden sm:block" />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-transparent z-10 sm:hidden" />
                </div>
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* ─── INCONTOURNABLES SECTION ─── */}
      <section className="py-16 bg-[#070707] mt-[-20px]">
        <div className="mx-auto max-w-[1580px] px-6 lg:px-10">

          {/* Tabs + Navigation arrows */}
          <div className="flex flex-row items-center justify-between border-b border-white/10 pb-0 gap-3 mb-4">
            {/* Tabs with scroll + fade hint */}
            <div className="relative flex-1 min-w-0 overflow-hidden">
              <div className="flex items-center gap-4 sm:gap-8 overflow-x-auto [&::-webkit-scrollbar]:hidden pb-3">
                {['Derniers Produits', 'Vus Récemment', 'En Promo', 'Meilleures Ventes'].map((tab) => {
                  const isActive = activeIncontournableTab === tab;
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveIncontournableTab(tab)}
                      className={`relative shrink-0 pb-3 text-[13px] sm:text-[14px] whitespace-nowrap transition-colors ${isActive ? 'text-[#99cc00] font-bold' : 'text-slate-400 font-medium hover:text-white'
                        }`}
                    >
                      {tab}
                      {isActive && (
                        <>
                          <div className="absolute left-0 bottom-[-1px] w-full h-[2px] bg-[#99cc00] z-10" />
                          <div className="absolute left-1/2 -translate-x-1/2 bottom-[-4px] w-[8px] h-[4px] bg-[#99cc00] rounded-b-full z-10" />
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
              {/* Fade-right hint */}
              <div className="absolute top-0 right-0 h-full w-8 bg-gradient-to-l from-[#070707] to-transparent pointer-events-none" />
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center gap-1.5 shrink-0 pb-3">
              <button
                disabled={incontournablePage <= 1}
                onClick={() => scrollToPage(incontournableScrollRef, incontournablePage - 2)}
                className={`w-9 h-9 flex items-center justify-center rounded-xl border border-white/10 transition-all ${incontournablePage <= 1
                    ? 'opacity-20 cursor-not-allowed'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 hover:border-white/20'
                  }`}
                aria-label="Précédent"
              >
                <ChevronLeft size={18} strokeWidth={2.5} />
              </button>
              <button
                disabled={incontournablePage >= getDotsCount(incontournableScrollRef, incontournableProducts.length)}
                onClick={() => scrollToPage(incontournableScrollRef, incontournablePage)}
                className={`w-9 h-9 flex items-center justify-center rounded-xl border border-white/10 transition-all ${incontournablePage >= getDotsCount(incontournableScrollRef, incontournableProducts.length)
                    ? 'opacity-20 cursor-not-allowed'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 hover:border-white/20'
                  }`}
                aria-label="Suivant"
              >
                <ChevronRight size={18} strokeWidth={2.5} />
              </button>
            </div>
          </div>

          <div className="relative">
            <div
              ref={incontournableScrollRef}
              onScroll={handleIncontournableScroll}
              className={`flex gap-4 overflow-x-auto snap-x snap-mandatory [&::-webkit-scrollbar]:hidden scroll-smooth pt-8 pb-4 transition-opacity duration-300 ${isLoadingIncontournable ? 'opacity-50' : 'opacity-100'}`}
            >
              {incontournableProducts.length > 0 ? incontournableProducts.map((product, idx) => (
                <ProductCard
                  key={`incontournable-${product.id}-${idx}`}
                  product={product}
                  className="w-[180px] sm:w-[200px] lg:w-[220px] xl:w-[calc((100%-80px)/6)] shrink-0 snap-start"
                />
              )) : (
                <div className="text-slate-400 text-center py-10 w-full font-medium">
                  {isLoadingIncontournable ? 'Chargement des produits...' : 'Aucun produit trouvé dans cette catégorie.'}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SPECIAL OFFER SECTION ─── */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto w-[96%] max-w-[1600px] rounded-[2.5rem] overflow-hidden bg-black text-white min-h-[400px] flex items-center mt-12 mb-20 shadow-2xl"
      >
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-10" />
          <img className="w-full h-full object-cover opacity-40" src="/livraison.png" alt="Special Offer" />
        </div>

        <div className="container px-8 md:px-16 lg:px-24 relative z-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-20 py-12">
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <div className="w-8 h-[2px] bg-[#99cc00]" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#99cc00]">Offre Spéciale</span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter uppercase italic">
              LIVRAISON <br />
              <span className="text-[#99cc00]">GRATUITE</span> <br />
              <span className="text-outline text-white/20">PARTOUT AU MAROC</span>
            </h2>
            <p className="text-white/60 text-xs md:text-sm max-w-md leading-relaxed font-medium">
              Profitez de la livraison offerte sur toutes vos commandes de trottinettes électriques.
            </p>
            <Link
              href="/produits"
              className="group relative px-8 py-4 bg-[#99cc00] rounded-full overflow-hidden flex items-center gap-4 transition-all duration-500 hover:scale-105 active:scale-95 shadow-[0_20px_40px_-15px_rgba(153,204,0,0.4)] w-fit mx-auto lg:mx-0"
            >
              <span className="relative z-10 text-[11px] font-black text-black uppercase tracking-[0.2em]">
                COMMANDER MAINTENANT
              </span>
              <div className="relative z-10 w-2 h-2 rounded-full bg-black animate-pulse" />

              {/* Hover Background */}
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </Link>
          </div>

          <div className="flex-1 space-y-3 w-full max-w-sm">
            {[
              { title: 'Livraison Express', desc: 'Casablanca & environs en 24h' },
              { title: 'National 2-5 Jours', desc: 'Toutes les villes du Maroc' },
              { title: 'SAV Premium', desc: 'Maintenance & pièces détachées' },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col p-5 border border-white/5 rounded-2xl bg-white/5 backdrop-blur-md hover:bg-white/10 transition-colors cursor-default">
                <h4 className="text-white font-black text-xs uppercase tracking-tight">{item.title}</h4>
                <p className="text-white/40 text-[9px] font-medium mt-0.5 uppercase tracking-wider">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ─── TESTIMONIALS SECTION ─── */}
      <section className="py-14 sm:py-20 bg-[#070707] overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-12 space-y-3 sm:space-y-4"
          >
            <div className="flex items-center gap-3 sm:gap-4 justify-center">
              <div className="w-8 sm:w-10 h-[2px] bg-[#99cc00]" />
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] text-[#99cc00]">TÉMOIGNAGES</span>
              <div className="w-8 sm:w-10 h-[2px] bg-[#99cc00]" />
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-black text-white tracking-tight uppercase leading-tight">
              ILS NOUS FONT <span className="text-[#99cc00]">CONFIANCE</span>
            </h2>
            <p className="text-slate-400 text-[11px] sm:text-sm font-medium tracking-wide">
              Plus de 5000 clients satisfaits à travers tout le Maroc
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-[#111] border border-white/5 rounded-[24px] sm:rounded-[30px] p-6 sm:p-12 shadow-2xl shadow-black/50 relative overflow-hidden group min-h-[340px] sm:min-h-[380px] flex flex-col justify-center transition-all duration-500">
              <div className="absolute top-6 right-6 sm:top-10 sm:right-10 opacity-[0.03] group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                <Quote size={100} className="text-[#99cc00]" />
              </div>

              {testimonials.length > 0 && (
                <div key={activeTestimonial} className="relative z-10 space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-[#99cc00]/60">
                    {testimonials[activeTestimonial]?.date}
                  </span>

                  <p className="text-[15px] sm:text-[18px] md:text-[22px] font-medium text-slate-300 leading-relaxed italic">
                    "{testimonials[activeTestimonial]?.content}"
                  </p>

                  <div className="flex items-center justify-between gap-4 flex-wrap pt-4 sm:pt-6 border-t border-white/5">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-14 h-14 rounded-full bg-[#99cc00] text-black flex items-center justify-center font-bold text-base sm:text-lg shadow-lg shadow-[#99cc00]/20">
                        {testimonials[activeTestimonial]?.initial}
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-[14px] sm:text-lg leading-none">{testimonials[activeTestimonial]?.name}</h4>
                        <p className="text-slate-400 text-[10px] sm:text-xs font-medium mt-1">{testimonials[activeTestimonial]?.role}</p>
                      </div>
                    </div>


                  </div>
                </div>
              )}
            </div>

            {/* Carousel Navigation */}
            <div className="flex flex-col items-center gap-6 mt-12 sm:mt-16">
              <div className="flex items-center gap-8 sm:gap-12">
                <button
                  onClick={() => setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:border-[#99cc00] hover:text-[#99cc00] hover:bg-[#99cc00]/5 transition-all group active:scale-90"
                  aria-label="Précédent"
                >
                  <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
                </button>

                <div className="relative">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#99cc00] text-black flex items-center justify-center font-black text-xl sm:text-2xl shadow-[0_0_40px_rgba(153,204,0,0.3)] animate-in fade-in zoom-in duration-500">
                    {testimonials[activeTestimonial]?.initial}
                  </div>
                  {/* Glow effect */}
                  <div className="absolute inset-0 rounded-full bg-[#99cc00] blur-2xl opacity-20 animate-pulse" />
                </div>

                <button
                  onClick={() => setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:border-[#99cc00] hover:text-[#99cc00] hover:bg-[#99cc00]/5 transition-all group active:scale-90"
                  aria-label="Suivant"
                >
                  <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              {/* Counter / Dots */}
              <div className="flex items-center gap-1.5">
                {testimonials.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 rounded-full transition-all duration-500 ${activeTestimonial === i ? 'w-8 bg-[#99cc00]' : 'w-2 bg-white/10'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="py-16 sm:py-24 bg-[#070707]">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 text-center">
          <div className="space-y-3 sm:space-y-4 mb-10 sm:mb-14">
            <div className="flex items-center gap-4 justify-center">
              <div className="w-8 sm:w-10 h-[2px] bg-[#99cc00]" />
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] text-[#99cc00]">Pourquoi nous choisir</span>
              <div className="w-8 sm:w-10 h-[2px] bg-[#99cc00]" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white leading-tight">Nos Engagements</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
            {[
              { title: 'Livraison Express', desc: '24-48h sur Casablanca, 2-5 jours partout au Maroc.', num: '01' },
              { title: 'Qualité Certifiée', desc: 'Produits testés et garantis aux normes internationales.', num: '02' },
              { title: 'Meilleurs Prix', desc: 'Le meilleur rapport qualité-prix du marché marocain.', num: '03' },
              { title: 'Support Premium', desc: 'Une équipe d\'experts pour vous accompagner 7j/7.', num: '04' }
            ].map((item, idx) => (
              <div
                key={idx}
                className="group bg-[#111] p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-white/5 hover:border-[#99cc00]/20 hover:shadow-2xl hover:shadow-[#99cc00]/5 transition-all duration-500 text-left relative overflow-hidden"
              >
                <span className="absolute top-4 right-6 text-4xl sm:text-6xl font-black text-[#99cc00]/10 transition-colors group-hover:text-[#99cc00]/20">{item.num}</span>
                <div className="w-10 sm:w-12 h-1 bg-[#99cc00]/10 group-hover:w-20 group-hover:bg-[#99cc00] transition-all duration-500 mb-4 sm:mb-6 rounded-full" />
                <h3 className="text-white font-bold text-base sm:text-lg mb-2 sm:mb-3 leading-tight group-hover:text-[#99cc00] transition-colors">{item.title}</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
