'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState, useRef, useMemo } from 'react';
import { Menu, Home, Store, ShieldCheck, Info, Mail, ChevronRight, X, Heart, GitCompare, ShoppingBag, Newspaper, ChevronDown, Package, Zap } from 'lucide-react';
import { api, type Category } from '../lib/api';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from '../context/SettingsContext';

export default function Navbar() {

    const pathname = usePathname();
    const [categories, setCategories] = useState<Category[]>([]);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [mobileExpandedCat, setMobileExpandedCat] = useState<number | null>(null);
    const [hoveredCatId, setHoveredCatId] = useState<number | null>(null);
    const [hoveredSubCatId, setHoveredSubCatId] = useState<number | null>(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const [mounted, setMounted] = useState(false);

    const { count: wishlistCount } = useWishlist();
    const { count: compareCount } = useCompare();
    const { totalItems } = useCart();
    const { settings, loading: settingsLoading } = useSettings();

    const menuRef = useRef<HTMLDivElement>(null);
    const moreRef = useRef<HTMLDivElement>(null);
    const [isMoreOpen, setIsMoreOpen] = useState(false);
    const [isBoutiqueOpen, setIsBoutiqueOpen] = useState(false);

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 400);
        };
        window.addEventListener('scroll', handleScroll);

        const handleOpenMenu = () => setIsMobileMenuOpen(true);
        document.addEventListener('open-mobile-menu', handleOpenMenu);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.removeEventListener('open-mobile-menu', handleOpenMenu);
        };
    }, []);

    useEffect(() => {
        api.getCategories(true).then(setCategories).catch(console.error);
    }, []);

    const categoryTree = useMemo(() => {
        const buildTree = (items: Category[], parentId: number | null = null): Category[] => {
            return items
                .filter(item => item.parentId === parentId)
                .map(item => ({
                    ...item,
                    children: buildTree(items, item.id)
                }));
        };
        return buildTree(categories);
    }, [categories]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
                setHoveredCatId(null);
                setHoveredSubCatId(null);
            }
            if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
                setIsMoreOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const hoveredCategory = categoryTree.find(c => c.id === hoveredCatId);
    const hoveredSubCategory = hoveredCategory?.children?.find(c => c.id === hoveredSubCatId);

    const mainNavItems = [
        { name: 'Accueil', href: '/', icon: <Home size={18} /> },
        { 
            name: 'Boutique', 
            href: '/produits', 
            icon: <Store size={18} />,
            dropdown: [
                { name: 'Tous les Vélos', href: '/produits', icon: <Store size={16} /> },
                { name: 'E-Bikes', href: '/produits?search=E-Bike', icon: <Zap size={16} /> },
                { name: 'Mountain Bikes', href: '/produits?search=Mountain', icon: <ShieldCheck size={16} /> }
            ]
        },
        { name: 'À Propos', href: '/about', icon: <Info size={18} /> },
    ];

    const moreNavItems = [
        { name: 'Contact', href: '/contact', icon: <Mail size={18} /> },
        { name: 'Marques', href: '/marques', icon: <Package size={18} /> },
        { name: 'Suivi', href: '/track-order', icon: <Package size={18} /> },
    ];

    const allNavItems = [...mainNavItems, ...moreNavItems];

    return (
        <nav className="w-full sticky top-[84px] sm:top-[88px] lg:top-[122px] z-[110] bg-transparent h-0 lg:h-[90px] flex items-center" suppressHydrationWarning>
            <div className="w-full lg:max-w-[1400px] lg:mx-auto px-4 sm:px-6 lg:px-8">
                {/* Desktop Navbar */}
                <div className="hidden lg:flex h-[64px] lg:h-[76px] items-center rounded-2xl bg-white shadow-[0_8px_32px_rgba(0,0,0,0.06)] border border-slate-200 p-3 pr-6 transition-all duration-300 w-full">
                    <div className="relative" ref={menuRef}>
                        <button
                            onClick={() => {
                                setIsMenuOpen(!isMenuOpen);
                                setHoveredCatId(null);
                                setHoveredSubCatId(null);
                            }}
                            className="flex items-center justify-between gap-2 lg:gap-4 bg-primary hover:bg-accent text-white px-4 lg:px-6 h-[44px] lg:h-[52px] font-black text-[13px] lg:text-[14px] uppercase tracking-wider rounded-[10px] transition-all group min-w-[180px] lg:min-w-[200px] xl:min-w-[240px] shadow-md shadow-primary/20 cursor-pointer"
                        >
                            TOUTES LES CATÉGORIES
                            {isMenuOpen ? (
                                <X size={16} className="transition-transform" />
                            ) : (
                                <Menu size={20} className="group-hover:scale-110 transition-transform" />
                            )}
                        </button>

                        {/* Mega Menu Dropdown */}
                        <AnimatePresence>
                            {isMenuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="absolute top-[calc(100%+14px)] left-0 z-[100] flex"
                                    onMouseLeave={() => {
                                        setIsMenuOpen(false);
                                        setHoveredCatId(null);
                                        setHoveredSubCatId(null);
                                    }}
                                >
                                    <div className="relative w-[250px] h-fit bg-white border border-slate-200 rounded-2xl shadow-2xl py-4 flex flex-col z-30 backdrop-blur-2xl">
                                        <div className="absolute -top-[10px] left-10 w-5 h-5 bg-white rotate-45 rounded-[3px] border-l border-t border-slate-200 z-0"></div>
                                        <div className="relative z-10">
                                            {categoryTree.map((cat) => {
                                                const hasChildren = cat.children && cat.children.length > 0;
                                                const isHovered = hoveredCatId === cat.id;
                                                return (
                                                    <Link
                                                        key={cat.id}
                                                        href={`/produits?categoryId=${cat.id}`}
                                                        onMouseEnter={() => {
                                                            setTimeout(() => {
                                                                setHoveredCatId(cat.id);
                                                                setHoveredSubCatId(null);
                                                            }, 100);
                                                        }}
                                                        onClick={() => setIsMenuOpen(false)}
                                                        className={`relative flex items-center justify-between px-6 py-[12px] text-[15px] transition-all duration-200 ${isHovered
                                                            ? 'text-primary font-black bg-slate-50'
                                                            : 'text-slate-700 font-medium hover:text-primary'
                                                            }`}
                                                    >
                                                        <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-[4px] h-7 rounded-r-full transition-all duration-200 ${isHovered ? 'bg-primary opacity-100' : 'bg-transparent opacity-0'}`}></div>
                                                        <div className="flex items-center gap-4">
                                                            <span>{cat.name}</span>
                                                        </div>
                                                        {hasChildren && (
                                                            <ChevronRight size={16} strokeWidth={isHovered ? 2.5 : 2} className={`transition-colors duration-200 ${isHovered ? 'text-primary' : 'text-slate-300'}`} />
                                                        )}
                                                    </Link>
                                                );
                                            })}

                                            <div className="border-t border-slate-100 my-2 mx-6"></div>

                                            <Link
                                                href="/produits?sort=newest"
                                                onClick={() => setIsMenuOpen(false)}
                                                onMouseEnter={() => { setTimeout(() => { setHoveredCatId(null); setHoveredSubCatId(null); }, 100); }}
                                                className="flex items-center px-12 py-[12px] text-[15px] font-bold text-slate-650 hover:text-primary bg-transparent hover:bg-slate-50 transition-colors"
                                            >
                                                Nouveautés
                                            </Link>
                                            <Link
                                                href="/produits?onSale=true"
                                                onClick={() => setIsMenuOpen(false)}
                                                onMouseEnter={() => { setTimeout(() => { setHoveredCatId(null); setHoveredSubCatId(null); }, 100); }}
                                                className="flex items-center px-12 py-[12px] text-[15px] font-bold text-slate-650 hover:text-primary bg-transparent hover:bg-slate-50 transition-colors"
                                            >
                                                Promotions
                                            </Link>
                                        </div>
                                    </div>

                                    {hoveredCategory && hoveredCategory.children && hoveredCategory.children.length > 0 && (
                                        <div className="relative z-20 w-[270px] h-fit bg-white border border-slate-200 rounded-2xl shadow-2xl py-2 flex flex-col animate-in fade-in slide-in-from-left-6 duration-300 ease-out fill-mode-both mr-[15px] mt-[20px] backdrop-blur-2xl">
                                            {hoveredCategory.children.map((sub) => {
                                                const hasGrandChildren = sub.children && sub.children.length > 0;
                                                const isSubHovered = hoveredSubCatId === sub.id;
                                                return (
                                                    <Link
                                                        key={sub.id}
                                                        href={`/produits?categoryId=${sub.id}`}
                                                        onMouseEnter={() => {
                                                            setTimeout(() => {
                                                                setHoveredSubCatId(sub.id);
                                                            }, 100);
                                                        }}
                                                        onClick={() => setIsMenuOpen(false)}
                                                        className={`flex items-center justify-between px-6 py-[12px] text-[13px] transition-all duration-200 ${isSubHovered
                                                            ? 'text-primary font-black bg-slate-50 rounded-r-lg'
                                                            : 'text-slate-505 font-medium hover:text-primary hover:bg-slate-50'
                                                            }`}
                                                    >
                                                        <span>{sub.name}</span>
                                                        {hasGrandChildren && (
                                                            <ChevronRight size={16} strokeWidth={isSubHovered ? 2.5 : 2} className={`transition-colors duration-200 ${isSubHovered ? 'text-primary' : 'text-transparent'}`} />
                                                        )}
                                                    </Link>
                                                );
                                            })}
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex items-center ml-2 lg:ml-6 gap-0.5 min-[1150px]:gap-2 lg:flex-1 lg:justify-start">
                        {mainNavItems.map((item) => {
                            const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
                            
                            if ('dropdown' in item && item.dropdown) {
                                return (
                                    <div
                                        key={item.name}
                                        className="relative"
                                        onMouseEnter={() => setIsBoutiqueOpen(true)}
                                        onMouseLeave={() => setIsBoutiqueOpen(false)}
                                    >
                                        <Link
                                            href={item.href}
                                            className={`relative flex items-center gap-1.5 px-3 py-2 text-[12px] lg:text-[13px] min-[1150px]:text-[14px] font-bold transition-all rounded-lg whitespace-nowrap group cursor-pointer
                                                ${isActive ? 'text-primary' : 'text-slate-700 hover:text-primary hover:bg-slate-50'}`}
                                        >
                                            {isActive && (
                                                <motion.div
                                                    layoutId="navHeaderActive"
                                                    className="absolute inset-0 bg-primary/10 rounded-lg z-0 border border-primary/20"
                                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                                />
                                            )}
                                            <span className={`relative z-10 ${isActive ? 'text-primary' : 'text-slate-400 group-hover:text-primary'} transition-colors shrink-0`}>
                                                {item.icon}
                                            </span>
                                            <span className="relative z-10 flex items-center gap-1">
                                                {item.name}
                                                <ChevronDown size={14} className={`transition-transform duration-300 ${isBoutiqueOpen ? 'rotate-180 text-primary' : 'text-slate-400'}`} />
                                            </span>
                                        </Link>

                                        <AnimatePresence>
                                            {isBoutiqueOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    className="absolute top-[calc(100%+8px)] left-0 w-[200px] bg-white border border-slate-200 rounded-xl shadow-2xl py-2 z-[120] backdrop-blur-2xl"
                                                >
                                                    <div className="absolute -top-[6px] left-6 w-3 h-3 bg-white rotate-45 border-l border-t border-slate-200"></div>
                                                    <div className="relative z-10">
                                                        {item.dropdown.map((subItem) => (
                                                            <Link
                                                                key={subItem.name}
                                                                href={subItem.href}
                                                                onClick={() => setIsBoutiqueOpen(false)}
                                                                className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-bold text-slate-700 hover:text-primary hover:bg-slate-50 transition-all cursor-pointer"
                                                            >
                                                                <span className="text-slate-400 shrink-0">{subItem.icon}</span>
                                                                {subItem.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            }

                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`relative flex items-center gap-1.5 px-3 py-2 text-[12px] lg:text-[13px] min-[1150px]:text-[14px] font-bold transition-all rounded-lg whitespace-nowrap group
                                        ${isActive ? 'text-primary' : 'text-slate-700 hover:text-primary hover:bg-slate-50'}`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="navHeaderActive"
                                            className="absolute inset-0 bg-primary/10 rounded-lg z-0 border border-primary/20"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <span className={`relative z-10 ${isActive ? 'text-primary' : 'text-slate-400 group-hover:text-primary'} transition-colors shrink-0`}>
                                        {item.icon}
                                    </span>
                                    <span className="relative z-10">{item.name}</span>
                                </Link>
                            );
                        })}

                        {/* Secondary Items - Visible only on 1150px+ */}
                        {moreNavItems.map((item) => {
                            const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`relative hidden min-[1150px]:flex items-center gap-1.5 px-3 py-2 text-[14px] font-bold transition-all rounded-lg whitespace-nowrap group
                                        ${isActive ? 'text-primary' : 'text-slate-700 hover:text-primary hover:bg-slate-50'}`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="navHeaderActive"
                                            className="absolute inset-0 bg-primary/10 rounded-lg z-0 border border-primary/20"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <span className={`relative z-10 ${isActive ? 'text-primary' : 'text-slate-400 group-hover:text-primary'} transition-colors shrink-0`}>
                                        {item.icon}
                                    </span>
                                    <span className="relative z-10">{item.name}</span>
                                </Link>
                            );
                        })}

                        {/* "More" Dropdown - Visible only on LG to 1150px */}
                        <div className="relative min-[1150px]:hidden" ref={moreRef}>
                            <button
                                onClick={() => setIsMoreOpen(!isMoreOpen)}
                                className={`relative flex items-center gap-1.5 px-3 lg:px-4 py-2 text-[12px] lg:text-[13px] font-bold transition-all rounded-lg whitespace-nowrap cursor-pointer
                                    ${isMoreOpen ? 'text-primary bg-primary/10' : 'text-slate-700 hover:text-primary hover:bg-slate-50'}`}
                            >
                                <span className="relative z-10">Plus</span>
                                <ChevronDown size={16} className={`relative z-10 transition-transform duration-300 ${isMoreOpen ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {isMoreOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute top-[calc(100%+12px)] left-0 w-[180px] bg-white border border-slate-200 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                                    >
                                        <div className="absolute -top-[6px] left-6 w-3 h-3 bg-white rotate-45 border-l border-t border-slate-200"></div>
                                        {moreNavItems.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                onClick={() => setIsMoreOpen(false)}
                                                className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-bold text-slate-700 hover:text-primary hover:bg-slate-50 transition-all"
                                            >
                                                <span className="text-slate-400 group-hover:text-primary">{item.icon}</span>
                                                {item.name}
                                            </Link>
                                        ))}
                                    </motion.div>
                                )}
                              </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Backdrop */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm z-[200] animate-in fade-in duration-300 lg:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Mobile Menu Side Drawer */}
            <div className={`fixed top-0 left-0 bottom-0 w-[85%] max-w-[320px] bg-white z-[210] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden overflow-y-auto custom-scrollbar border-r border-slate-200 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex flex-col h-full text-neutral-800">
                    {/* Drawer Header */}
                    <div className="flex items-center justify-between p-4 h-[64px] border-b border-slate-100 bg-slate-50">
                        <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="shrink-0">
                            <div className="relative w-[100px] h-[40px]">
                                {(!mounted || settingsLoading) ? (
                                    <div className="w-full h-full bg-slate-100 animate-pulse rounded-lg" />
                                ) : (
                                    <Image
                                        src={settings?.logoUrl || "/icon.png"}
                                        alt={settings?.storeName || "PICKALTY – Premium Bikes"}
                                        fill
                                        style={{ objectFit: 'contain' }}
                                        unoptimized={true}
                                    />
                                )}
                            </div>
                        </Link>
                        <button
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="w-10 h-10 flex items-center justify-center bg-slate-100 text-neutral-850 hover:text-primary rounded-xl transition-all cursor-pointer"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <div className="p-4 space-y-1">
                        {allNavItems.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-bold transition-all ${isActive ? 'bg-primary/10 text-primary' : 'text-neutral-700 hover:bg-slate-100'}`}
                                >
                                    <span className={isActive ? 'text-primary' : 'text-neutral-400'}>{item.icon}</span>
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Categories Accordion */}
                    <div className="p-4 pt-0">
                        <h3 className="px-4 py-2 text-[11px] font-black text-neutral-400 uppercase tracking-[0.2em] mb-2">Les Catégories</h3>
                        <div className="space-y-1">
                            {categoryTree.map((cat) => {
                                const isExpanded = mobileExpandedCat === cat.id;
                                const hasChildren = cat.children && cat.children.length > 0;

                                return (
                                    <div key={cat.id} className="overflow-hidden">
                                        <div className="flex items-center justify-between">
                                            <Link
                                                href={`/produits?categoryId=${cat.id}`}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className="flex-1 px-4 py-3 text-[14px] font-bold text-neutral-700 hover:text-primary transition-colors"
                                            >
                                                {cat.name}
                                            </Link>
                                            {hasChildren && (
                                                <button
                                                    onClick={() => setMobileExpandedCat(isExpanded ? null : cat.id)}
                                                    className={`p-3 text-neutral-400 hover:text-primary transition-all cursor-pointer ${isExpanded ? 'rotate-180' : ''}`}
                                                >
                                                    <ChevronDown size={18} />
                                                </button>
                                            )}
                                        </div>

                                        {hasChildren && (
                                            <div className={`grid transition-all duration-300 ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                                <div className="overflow-hidden bg-slate-50 border border-slate-100 rounded-xl ml-4">
                                                    {cat.children!.map((sub) => (
                                                        <Link
                                                            key={sub.id}
                                                            href={`/produits?categoryId=${sub.id}`}
                                                            onClick={() => setIsMobileMenuOpen(false)}
                                                            className="block px-8 py-2.5 text-[13px] font-bold text-neutral-600 hover:text-primary"
                                                        >
                                                            {sub.name}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}

                            <div className="border-t border-slate-100 my-4 mx-4"></div>

                            <Link
                                href="/produits?sort=newest"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block px-4 py-3 text-[14px] font-bold text-primary hover:bg-slate-50 transition-colors uppercase tracking-widest"
                            >
                                Nouveautés
                            </Link>
                            <Link
                                href="/produits?onSale=true"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block px-4 py-3 text-[14px] font-bold text-primary hover:bg-slate-50 transition-colors uppercase tracking-widest"
                            >
                                Promotions
                            </Link>
                        </div>
                    </div>

                    {/* Footer Info */}
                    <div className="mt-auto p-6 bg-slate-50 border-t border-slate-100 text-center">
                        <div className="flex items-center gap-4 mb-4">
                            <Link href="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="relative flex-1 flex flex-col items-center gap-2 py-3 bg-white rounded-2xl border border-slate-200 shadow-sm">
                                <Heart size={20} className="text-neutral-400" />
                                <span className="text-[11px] font-bold text-neutral-600">Souhaits</span>
                                <span className="absolute top-2 right-4 bg-primary text-white text-[9px] font-black h-4 w-4 rounded-full flex items-center justify-center">{mounted ? wishlistCount : 0}</span>
                            </Link>
                            <Link href="/compare" onClick={() => setIsMobileMenuOpen(false)} className="relative flex-1 flex flex-col items-center gap-2 py-3 bg-white rounded-2xl border border-slate-200 shadow-sm">
                                <GitCompare size={20} className="text-neutral-400" />
                                <span className="text-[11px] font-bold text-neutral-600">Comparer</span>
                                <span className="absolute top-2 right-4 bg-primary text-white text-[9px] font-black h-4 w-4 rounded-full flex items-center justify-center">{mounted ? compareCount : 0}</span>
                            </Link>
                        </div>
                        <p className="text-[11px] text-neutral-400 font-medium uppercase tracking-widest">
                            PICKALTY © {new Date().getFullYear()} — Premium Bikes
                        </p>
                    </div>
                </div>
            </div>
        </nav>
    );
}
