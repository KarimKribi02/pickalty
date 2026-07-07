'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { api, type Category, type Product } from '../lib/api';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import { useCart } from '../context/CartContext';
import { useSettings } from '../context/SettingsContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, GitCompare, ShoppingBag, ChevronDown, Mail, MessageCircle, X, Menu } from 'lucide-react';

export default function Header() {
    const { settings, loading: settingsLoading } = useSettings();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [categories, setCategories] = useState<Category[]>([]);
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
    const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
    const [suggestedProducts, setSuggestedProducts] = useState<Product[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
    const { count: wishlistCount } = useWishlist();
    const { count: compareCount } = useCompare();
    const { totalItems } = useCart();
    const [mounted, setMounted] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const searchContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setMounted(true);
        api.getCategoriesWithProducts().then(setCategories).catch(console.error);

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Flatten categories for the dropdown
    const flatCategories = categories.reduce((acc: Category[], cat) => {
        acc.push(cat);
        if (cat.children) {
            cat.children.forEach(child => acc.push(child));
        }
        return acc;
    }, []);

    // Click outside handler
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsCategoryOpen(false);
            }
            if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Live search suggestions effect
    useEffect(() => {
        const fetchSuggestions = async () => {
            if (searchQuery.length < 2) {
                setSuggestedProducts([]);
                return;
            }

            setIsLoading(true);
            try {
                const res = await api.getProducts({
                    search: searchQuery,
                    limit: 5,
                    categoryId: selectedCategory?.id
                });
                setSuggestedProducts(res.data);
            } catch (error) {
                console.error('Failed to fetch suggestions:', error);
            } finally {
                setIsLoading(false);
            }
        };

        const timer = setTimeout(fetchSuggestions, 300);
        return () => clearTimeout(timer);
    }, [searchQuery, selectedCategory]);

    const highlightText = (text: string, highlight: string) => {
        if (!highlight.trim()) return text;
        const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
        return (
            <span>
                {parts.map((part, i) =>
                    part.toLowerCase() === highlight.toLowerCase() ? (
                        <span key={i} className="text-primary font-bold">{part}</span>
                    ) : (
                        <span key={i}>{part}</span>
                    )
                )}
            </span>
        );
    };

    const handleSearch = () => {
        const params = new URLSearchParams();
        if (searchQuery.trim()) params.append('search', searchQuery.trim());
        if (selectedCategory) params.append('categoryId', selectedCategory.id.toString());

        setShowSuggestions(false);
        setIsMobileSearchOpen(false);
        router.push(`/produits?${params.toString()}`);
    };

    return (
        <header className={`w-full bg-white sticky top-0 border-b border-slate-200 transition-all duration-300 ${isScrolled ? 'shadow-md shadow-black/5' : ''} ${(isCategoryOpen || showSuggestions) ? 'z-[200]' : 'z-[150]'}`}>
            {/* Top Bar - Visible on desktop/mobile */}
            <div className="bg-slate-50 border-b border-slate-200 py-1.5">
                <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="text-[12px] sm:text-[14px] font-medium text-slate-500 truncate max-w-[40%]">
                        {(!mounted || settingsLoading) ? (
                            <div className="w-24 h-4 bg-slate-200 animate-pulse rounded" />
                        ) : (
                            settings?.storeName || 'PICKALTY'
                        )}
                    </div>
                    <div className="flex items-center gap-3 sm:gap-6">
                        <Link href="/contact" className="flex items-center gap-1 text-[11px] sm:text-[13px] font-bold text-slate-600 hover:text-primary transition-colors">
                            <Mail size={15} className="text-primary" /> <span className="hidden sm:inline">Contact</span>
                        </Link>
                        <a
                            href={`https://wa.me/${(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || settings?.phoneNumber || '').replace(/\D/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-[11px] sm:text-[13px] font-bold text-slate-600 hover:text-primary transition-colors"
                        >
                            <MessageCircle size={15} className="text-primary" /> <span className="hidden sm:inline">Besoin d&apos;aide ?</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div className="h-[64px] lg:h-[90px] flex items-center relative bg-white border-b border-slate-100">
                {/* Mobile Header Layout (< 1024px) */}
                <div className="lg:hidden flex w-full items-center justify-between px-2 sm:px-10 h-[44px] xs:h-[48px]">
                    {/* Left: Burger Menu */}
                    <div className="flex-1 flex justify-start">
                        <button
                            className="p-2 -ml-2 text-neutral-800 hover:text-primary transition-all active:scale-95 focus:outline-none cursor-pointer"
                            onClick={() => {
                                document.dispatchEvent(new CustomEvent('open-mobile-menu'));
                            }}
                            aria-label="Menu"
                        >
                            <div className="p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 transition-colors">
                                <Menu size={20} strokeWidth={2.5} className="text-neutral-700" />
                            </div>
                        </button>
                    </div>

                    {/* Center: Logo */}
                    <div className="flex-none flex justify-center">
                        <Link href="/" className="shrink-0">
                            <div className="relative w-[100px] xs:w-[120px] h-[36px] xs:h-[44px]">
                                {(!mounted || settingsLoading) ? (
                                    <div className="w-full h-full bg-neutral-100 animate-pulse rounded-lg" />
                                ) : (
                                    <Image
                                        src={settings?.logoUrl || "/icon.png"}
                                        alt={settings?.storeName || "PICKALTY – Premium Bikes"}
                                        fill
                                        style={{ objectFit: 'contain' }}
                                        priority
                                        unoptimized={true}
                                        sizes="120px"
                                    />
                                )}
                            </div>
                        </Link>
                    </div>

                    {/* Right: Action Icons */}
                    <div className="flex-1 flex justify-end">
                        <div className="flex items-center gap-1 sm:gap-4">
                            <button
                                className="hidden min-[800px]:flex p-1.5 text-neutral-800 hover:text-primary transition-colors border border-slate-200 rounded-lg cursor-pointer"
                                onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
                            >
                                <Search size={18} />
                            </button>
                            <Link href="/compare" className="hidden min-[800px]:flex relative p-1.5 text-neutral-850 hover:text-primary transition-colors">
                                <GitCompare size={20} />
                                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary text-[7px] font-black text-white ring-2 ring-white">
                                    {mounted ? compareCount : 0}
                                </span>
                            </Link>
                            <Link href="/wishlist" className="hidden min-[800px]:flex relative p-1.5 text-neutral-850 hover:text-primary transition-colors">
                                <Heart size={20} />
                                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary text-[7px] font-black text-white ring-2 ring-white">
                                    {mounted ? wishlistCount : 0}
                                </span>
                            </Link>
                            <Link href="/cart" className="relative p-1.5 text-neutral-850 hover:text-primary transition-colors">
                                <ShoppingBag size={20} />
                                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary text-[7px] font-black text-white ring-2 ring-white">
                                    {mounted ? totalItems : 0}
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Desktop Header Layout (>= 1024px) */}
                <div className="hidden lg:flex w-full max-w-[1400px] mx-auto items-center justify-between px-4 sm:px-6 lg:px-8 gap-10">
                    {/* Left Block: Logo (Desktop) */}
                    <div className="lg:min-w-[240px] flex items-center justify-start">
                        <Link href="/" className="shrink-0 group">
                            <div className="relative w-[180px] h-[72px]">
                                {(!mounted || settingsLoading) ? (
                                    <div className="w-full h-full bg-slate-100 animate-pulse rounded-lg" />
                                ) : (
                                    <Image
                                        src={settings?.logoUrl || "/icon.png"}
                                        alt={settings?.storeName || "PICKALTY – Premium Bikes"}
                                        fill
                                        style={{ objectFit: 'contain' }}
                                        priority
                                        unoptimized={true}
                                        sizes="180px"
                                    />
                                )}
                            </div>
                        </Link>
                    </div>

                    {/* Center Block: Search Bar (Desktop) */}
                    <div className="flex-1 flex items-center justify-center">
                        <div className="w-full max-w-[720px] relative" ref={searchContainerRef}>
                            {showSuggestions && (
                                <div className="fixed inset-0 bg-black/5 z-[80]" onClick={() => setShowSuggestions(false)} />
                            )}

                            <div className={`flex w-full items-center rounded-[7px] bg-[#f7f7f7] border border-slate-200 h-[46px] group transition-all relative z-[150] ${showSuggestions ? 'bg-white ring-8 ring-black/5 border-primary/30' : 'focus-within:bg-white focus-within:border-primary/50'}`}>
                                <input
                                    type="text"
                                    placeholder="Rechercher un vélo, un accessoire..."
                                    aria-label="Rechercher des produits"
                                    value={searchQuery}
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        setShowSuggestions(true);
                                    }}
                                    onFocus={() => setShowSuggestions(true)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                    className="w-full bg-transparent h-full pl-6 pr-3 text-[14px] font-medium outline-none text-neutral-800 placeholder:text-neutral-400 border-none"
                                />

                                {searchQuery && (
                                    <button
                                        onClick={() => {
                                            setSearchQuery('');
                                            setSuggestedProducts([]);
                                        }}
                                        className="p-2 text-neutral-400 hover:text-primary transition-colors cursor-pointer"
                                    >
                                        <X size={16} />
                                    </button>
                                )}

                                <div className="flex items-center h-full pr-1.5 gap-2">
                                    <div className="relative h-[32px]" ref={dropdownRef}>
                                        <button
                                            onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                                            className="flex items-center gap-2 px-4 h-full text-[13px] font-semibold text-neutral-700 bg-neutral-200/60 rounded-[7px] hover:bg-neutral-200 transition-colors whitespace-nowrap min-w-[160px] justify-between cursor-pointer"
                                        >
                                            <span className="truncate">{selectedCategory ? selectedCategory.name : 'Toutes Les Catégories'}</span>
                                            <ChevronDown size={14} strokeWidth={2.5} className={`text-neutral-500 transition-transform duration-300 ${isCategoryOpen ? 'rotate-180' : ''}`} />
                                        </button>

                                        {isCategoryOpen && (
                                            <div className="absolute top-[calc(100%+12px)] right-0 z-[200] min-w-[260px] bg-white rounded-[16px] shadow-[0_15px_50px_rgba(0,0,0,0.1)] border border-slate-100 py-3 animate-in fade-in zoom-in duration-200 origin-top-right">
                                                <div className="absolute -top-1.5 right-6 w-3 h-3 bg-white border-t border-l border-slate-100 rotate-45"></div>
                                                <div className="max-h-[360px] overflow-y-auto custom-scrollbar">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedCategory(null);
                                                            setIsCategoryOpen(false);
                                                        }}
                                                        className="w-full text-left px-5 py-2.5 text-[14px] font-medium text-neutral-550 border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer"
                                                    >
                                                        Toutes les catégories
                                                    </button>
                                                    {flatCategories.map((cat) => (
                                                        <button
                                                            key={cat.id}
                                                            onClick={() => {
                                                                setSelectedCategory(cat);
                                                                setIsCategoryOpen(false);
                                                            }}
                                                            className={`w-full text-left px-6 py-3.5 text-[14px] font-bold transition-all hover:bg-primary/5 flex items-center justify-between group cursor-pointer ${selectedCategory?.id === cat.id ? 'text-primary bg-primary/5' : 'text-neutral-700 hover:text-neutral-900'} ${cat.parentId ? 'pl-10 text-[13px] opacity-80' : ''}`}
                                                        >
                                                            <span className="truncate">{cat.name}</span>
                                                            {selectedCategory?.id === cat.id && <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]"></div>}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <button
                                        onClick={handleSearch}
                                        aria-label="Rechercher"
                                        className="flex h-[34px] px-6 shrink-0 items-center justify-center bg-primary hover:bg-accent text-white rounded-[7px] font-bold uppercase tracking-wider text-[12px] transition-all active:scale-95 shadow-lg shadow-primary/20 cursor-pointer"
                                    >
                                        RECHERCHER
                                    </button>
                                </div>
                            </div>

                            {/* Search Suggestions Panel */}
                            {showSuggestions && searchQuery.length >= 2 && (
                                <div className="absolute top-[calc(100%+1px)] left-0 right-0 z-[200] bg-white rounded-b-[12px] shadow-[0_20px_40px_rgba(0,0,0,0.1)] border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                                    <div className="max-h-[500px] overflow-y-auto custom-scrollbar pb-2">
                                        <div className="mt-2">
                                            <div className="flex items-center gap-3 px-6 py-2 bg-slate-50">
                                                <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                                                <span className="text-[12px] font-bold text-neutral-500 uppercase tracking-wider">Suggestions de catégories</span>
                                            </div>
                                            <div className="mt-1">
                                                {flatCategories
                                                    .filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()))
                                                    .slice(0, 3)
                                                    .map(cat => (
                                                        <button
                                                            key={cat.id}
                                                            onClick={() => {
                                                                setSelectedCategory(cat);
                                                                handleSearch();
                                                            }}
                                                            className="w-full text-left px-10 py-2.5 text-[14px] font-medium text-neutral-600 hover:bg-slate-50 hover:text-primary transition-colors cursor-pointer"
                                                        >
                                                            {cat.name}
                                                        </button>
                                                    ))
                                                }
                                            </div>
                                        </div>
                                        <div className="mt-4">
                                            <div className="flex items-center gap-3 px-6 py-2 bg-slate-50">
                                                <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                                                <span className="text-[12px] font-bold text-neutral-500 uppercase tracking-wider">Suggestions de produits</span>
                                            </div>
                                            <div className="mt-2 px-6 space-y-1">
                                                {suggestedProducts.map(product => (
                                                    <button
                                                        key={product.id}
                                                        onClick={() => {
                                                            router.push(`/produits/${product.slug || product.id}`);
                                                            setShowSuggestions(false);
                                                        }}
                                                        className="w-full flex items-center gap-4 p-2 rounded-lg hover:bg-slate-50 transition-colors group text-left cursor-pointer"
                                                    >
                                                        <div className="w-12 h-12 rounded-md bg-slate-50 border border-slate-150 flex-shrink-0 overflow-hidden">
                                                            <img
                                                                src={product.imageUrl || '/placeholder-product.png'}
                                                                alt={product.name}
                                                                className="w-full h-full object-contain p-1 group-hover:scale-105 transition-transform"
                                                            />
                                                        </div>
                                                        <div className="flex flex-col min-w-0">
                                                            <span className="text-[14px] font-medium text-neutral-700 truncate group-hover:text-primary transition-colors">
                                                                {highlightText(product.name, searchQuery)}
                                                            </span>
                                                            <span className="text-[13px] font-bold text-primary mt-0.5">
                                                                {product.price.toLocaleString('fr-MA')} MAD
                                                            </span>
                                                        </div>
                                                    </button>
                                                ))}
                                                {isLoading && (
                                                    <div className="px-4 py-3 flex items-center gap-2 text-[13px] text-slate-500">
                                                        <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                                                        Recherche en cours...
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <button
                                            onClick={handleSearch}
                                            className="w-full mt-4 py-3 border-t border-slate-100 text-[13px] font-bold text-primary hover:bg-slate-50 transition-colors uppercase tracking-widest cursor-pointer"
                                        >
                                            Voir tous les résultats
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Block: Account & Cart (Desktop) */}
                    <div className="lg:min-w-[240px] flex items-center justify-end gap-6">
                        <Link href="/cart" className="flex items-center gap-2 text-neutral-700 hover:text-primary transition-colors group relative">
                            <div className="p-2 rounded-full bg-neutral-100 group-hover:bg-primary/10 group-hover:text-primary transition-colors relative">
                                <ShoppingBag size={20} />
                                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-black text-white ring-2 ring-white">
                                    {mounted ? totalItems : 0}
                                </span>
                            </div>
                            <div className="flex flex-col text-left leading-tight hidden xl:flex">
                                <span className="text-[11px] text-neutral-400 font-medium uppercase tracking-wider">Panier</span>
                                <span className="text-[13px] font-bold">Votre panier</span>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Mobile Search Bar - Collapsible */}
            <AnimatePresence>
                {isMobileSearchOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-4 shadow-xl z-[110]"
                    >
                        <div className="relative flex items-center" ref={searchContainerRef}>
                            <div className="flex flex-1 items-center rounded-[7px] bg-slate-50 border border-slate-200 h-[46px] group transition-all relative">
                                <Search size={18} className="ml-4 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Rechercher des produits..."
                                    value={searchQuery}
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        setShowSuggestions(true);
                                    }}
                                    onFocus={() => setShowSuggestions(true)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                    className="w-full bg-transparent h-full px-3 text-[14px] font-medium outline-none text-neutral-800 placeholder:text-neutral-450 border-none"
                                    autoFocus
                                />
                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery('')}
                                        className="p-2 mr-1 text-slate-400 hover:text-primary cursor-pointer"
                                    >
                                        <X size={16} />
                                    </button>
                                )}
                            </div>
                            <button
                                onClick={handleSearch}
                                className="ml-2 h-[46px] px-5 bg-primary text-white rounded-[7px] font-bold text-sm cursor-pointer"
                            >
                                OK
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
