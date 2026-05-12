'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api, Product } from '../lib/api';
import { useCompare } from '../context/CompareContext';
import {
    GitCompare, X, ShoppingCart, ArrowLeft,
    Star, Plus, Tag
} from 'lucide-react';

/* ─────────────────────────────────────────────────────────
   Constants
───────────────────────────────────────────────────────── */
const MAX_ITEMS = 4;

/* Row definitions — only rows with REAL dynamic data from the product */
const ROWS: { key: string; label: string; render: (p: Product | null) => React.ReactNode }[] = [
    {
        key: 'category',
        label: 'Catégorie',
        render: (p) => p ? (p.category?.name ?? '—') : '—',
    },
    {
        key: 'brand',
        label: 'Marque',
        render: (p) => p ? (p.brand?.name ?? '—') : '—',
    },
    {
        key: 'prix',
        label: 'Prix',
        render: (p) => p ? (
            <span className="font-black text-[#99cc00]" style={{ fontSize: 'clamp(11px, 1.5vw, 14px)' }}>
                {Number(p.price).toLocaleString('fr-FR')}
                <span className="text-[10px] opacity-60 ml-1">MAD</span>
            </span>
        ) : '—',
    },
    {
        key: 'stock',
        label: 'Disponibilité',
        render: (p) => p ? (
            p.stock > 0 ? (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#99cc00]/10 text-[#99cc00] text-[11px] font-bold uppercase tracking-wider">
                    En stock ({p.stock})
                </span>
            ) : (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 text-[11px] font-bold uppercase tracking-wider">
                    Rupture
                </span>
            )
        ) : '—',
    },
    {
        key: 'rating',
        label: 'Évaluation',
        render: (p) => {
            if (!p) return '—';
            const avg = p.ratingAvg ?? 0;
            const count = p.reviewCount ?? 0;
            const fullStars = Math.round(avg);
            return (
                <div className="flex items-center gap-1 flex-wrap">
                    <div className="flex">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={13}
                                className={i < fullStars ? 'text-[#99cc00] fill-current' : 'text-white/15 fill-current'}
                            />
                        ))}
                    </div>
                    <span className="text-[11px] font-bold text-slate-500">
                        {count > 0 ? `(${count})` : 'Aucun avis'}
                    </span>
                </div>
            );
        },
    },
];

/* Row height — shared between left panel and right panel so rows align */
const ROW_H = 64; // px — header row is taller, handled separately
const CARD_MIN_W = 200; // px minimum card width

/* ─────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────── */
export default function ComparePage() {
    const { compareIds, removeFromCompare } = useCompare();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetch = async () => {
            if (compareIds.length === 0) { setProducts([]); setLoading(false); return; }
            try {
                setLoading(true);
                const fetched = await Promise.all(compareIds.map(id => api.getProductById(id).catch(() => null)));
                setProducts(fetched.filter((p): p is Product => p !== null));
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, [compareIds]);

    /* ── Loading ── */
    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 bg-[#070707]">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-white/5 border-t-[#99cc00] rounded-full animate-spin" />
                    <GitCompare className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#99cc00]" size={24} />
                </div>
                <p className="mt-6 text-slate-500 font-bold animate-pulse">Chargement de la comparaison...</p>
            </div>
        );
    }

    /* ── Empty ── */
    if (products.length === 0) {
        return (
            <div className="max-w-[1200px] mx-auto px-4 py-16 sm:py-24">
                <div className="flex flex-col items-center justify-center text-center bg-[#111] p-10 sm:p-16 rounded-[2rem] border border-white/5 shadow-2xl">
                    <div className="w-24 h-24 bg-white/5 flex items-center justify-center rounded-full mb-8">
                        <GitCompare size={48} className="text-white/20" />
                    </div>
                    <h2 style={{ fontSize: 'clamp(1.25rem, 3vw, 2rem)' }} className="font-black text-white mb-4 tracking-tight italic uppercase">
                        Votre liste de comparaison est vide
                    </h2>
                    <p className="text-slate-500 max-w-md mb-10 font-medium leading-relaxed text-sm sm:text-base">
                        Parcourez notre catalogue et cliquez sur l'icône de comparaison pour voir les produits côte à côte.
                    </p>
                    <Link href="/produits" className="flex items-center gap-2 px-8 py-4 min-h-[44px] bg-[#99cc00] text-black font-black rounded-2xl hover:-translate-y-1 transition-all active:scale-95">
                        <ArrowLeft size={18} strokeWidth={2.5} />
                        Retourner à la boutique
                    </Link>
                </div>
            </div>
        );
    }

    const slots: (Product | null)[] = [...products];
    if (slots.length < MAX_ITEMS) slots.push(null);

    return (
        <div className="flex-1 flex flex-col bg-[#070707] overflow-x-hidden">

            {/* Scrollbar styles */}
            <style>{`
                .compare-scroll::-webkit-scrollbar { height: 6px; }
                .compare-scroll::-webkit-scrollbar-track { background: #1a1a1a; border-radius: 8px; }
                .compare-scroll::-webkit-scrollbar-thumb { background: #99cc00; border-radius: 8px; }
            `}</style>

            <div className="w-full max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-8 md:py-12">

                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-[12px] font-medium text-slate-500 mb-8 uppercase tracking-widest">
                    <Link href="/" className="hover:text-[#99cc00] transition-colors shrink-0">Accueil</Link>
                    <span className="text-white/10">›</span>
                    <span className="text-white font-bold truncate">Comparer les produits</span>
                </nav>

                {/* Header */}
                <div className="mb-10">
                    <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }} className="font-black text-white tracking-tight leading-tight mb-3 italic uppercase">
                        Comparer les <span className="text-[#99cc00]">Produits</span>
                    </h1>
                    <p className="text-slate-500 max-w-[600px] text-sm sm:text-[15px] font-medium leading-relaxed">
                        Comparez les caractéristiques techniques et les prix pour trouver la trottinette idéale.
                    </p>
                </div>

                {/* ────────────────────────────────────────────────────────
                    COMPARISON LAYOUT
                    Two-panel approach: fixed left labels + scrollable right
                    This eliminates the "card hidden behind sticky" bug.
                ──────────────────────────────────────────────────────── */}
                <div className="flex mb-16 overflow-hidden rounded-2xl border border-white/5">

                    {/* ── LEFT PANEL (fixed, never scrolls) ── */}
                    <div
                        className="flex-shrink-0 bg-[#0a0a0a] border-r border-white/5 flex flex-col z-10 overflow-hidden"
                        style={{ width: 'clamp(100px, 20vw, 180px)', minWidth: 0 }}
                    >
                        {/* Header cell — same height as product card header */}
                        <div className="flex items-end p-3 pb-5 border-b border-white/5 overflow-hidden" style={{ minHeight: 340 }}>
                            <div className="min-w-0 w-full">
                                <p style={{ fontSize: 'clamp(9px, 1.2vw, 12px)', wordBreak: 'break-word', overflowWrap: 'break-word' }} className="font-black text-white italic uppercase leading-tight">
                                    Caract..
                                </p>
                                <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-1 hidden sm:block truncate">
                                    Techniques
                                </p>
                            </div>
                        </div>

                        {/* Spec label rows */}
                        {ROWS.map((row) => (
                            <div
                                key={row.key}
                                className="flex items-center px-3 border-t border-white/5 overflow-hidden"
                                style={{ minHeight: ROW_H, fontSize: 'clamp(9px, 1.1vw, 12px)' }}
                            >
                                <span
                                    className="font-bold text-white uppercase tracking-wide leading-tight w-full"
                                    style={{ wordBreak: 'break-word', overflowWrap: 'break-word', display: 'block' }}
                                >
                                    {row.label}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* ── RIGHT PANEL (scrollable) ── */}
                    <div
                        className="compare-scroll flex-1 overflow-x-auto bg-[#070707]"
                        style={{
                            scrollSnapType: 'x mandatory',
                            WebkitOverflowScrolling: 'touch',
                            scrollbarColor: '#99cc00 #1a1a1a',
                            scrollbarWidth: 'thin',
                        }}
                    >
                        {/* Inner flex row — one column per product slot */}
                        <div className="flex" style={{ minWidth: `${slots.length * CARD_MIN_W}px` }}>

                            {slots.map((product, idx) => (
                                <div
                                    key={product ? product.id : `empty-${idx}`}
                                    className="flex flex-col border-r border-white/5 last:border-r-0"
                                    style={{
                                        flex: `1 0 ${CARD_MIN_W}px`,
                                        scrollSnapAlign: 'start',
                                    }}
                                >
                                    {/* ─ Product Card Header ─ */}
                                    {product ? (
                                        <div
                                            className="relative group flex flex-col items-center text-center p-4 sm:p-5 bg-[#111] border-b border-white/5"
                                            style={{ minHeight: 340 }}
                                        >
                                            {/* Remove button — 44×44 */}
                                            <button
                                                onClick={() => removeFromCompare(product.id)}
                                                className="absolute top-2 right-2 h-[44px] w-[44px] flex items-center justify-center rounded-full bg-black/60 text-white/40 hover:bg-rose-500 hover:text-white border border-white/10 transition-all active:scale-90 z-10"
                                                aria-label="Retirer"
                                            >
                                                <X size={16} strokeWidth={2.5} />
                                            </button>

                                            {/* Image */}
                                            <div className="w-full flex items-center justify-center rounded-xl overflow-hidden bg-white/5 mb-4" style={{ height: 140 }}>
                                                {product.imageUrl ? (
                                                    <img
                                                        src={product.imageUrl}
                                                        alt={product.name}
                                                        style={{ maxHeight: 140, objectFit: 'contain' }}
                                                        className="w-full transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <GitCompare size={32} className="text-white/10" />
                                                )}
                                            </div>

                                            {/* Name */}
                                            <h4
                                                style={{ fontSize: 'clamp(12px, 1.5vw, 15px)', wordBreak: 'break-word' }}
                                                className="font-bold text-white leading-snug line-clamp-2 mb-2 w-full"
                                            >
                                                {product.name}
                                            </h4>

                                            {/* Price */}
                                            <div style={{ fontSize: 'clamp(14px, 2vw, 18px)' }} className="font-black text-[#99cc00] mb-4">
                                                {Number(product.price).toLocaleString('fr-FR')}
                                                <span className="text-[11px] opacity-60 ml-1">MAD</span>
                                            </div>

                                            {/* Commander button — full width, 44px min-height */}
                                            <Link
                                                href={`/produits/${product.slug || product.id}`}
                                                className="w-full min-h-[44px] py-3 px-3 bg-[#99cc00] text-black font-black text-[11px] sm:text-[13px] rounded-xl hover:bg-[#b4f500] transition-all active:scale-95 flex items-center justify-center gap-2 uppercase tracking-wider mt-auto"
                                            >
                                                <ShoppingCart size={14} strokeWidth={2.5} />
                                                Commander
                                            </Link>
                                        </div>
                                    ) : (
                                        /* Empty slot */
                                        <div
                                            className="group flex flex-col items-center justify-center bg-white/[0.02] border-b border-white/5"
                                            style={{ minHeight: 340 }}
                                        >
                                            <Link href="/produits" className="flex flex-col items-center gap-3 text-center p-6">
                                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-[#99cc00] group-hover:text-black transition-all">
                                                    <Plus size={22} />
                                                </div>
                                                <span style={{ fontSize: 'clamp(10px, 1.2vw, 13px)' }} className="font-bold text-slate-500 group-hover:text-[#99cc00] transition-colors uppercase tracking-widest">
                                                    Ajouter un produit
                                                </span>
                                            </Link>
                                        </div>
                                    )}

                                    {/* ─ Spec Value Rows ─ */}
                                    {ROWS.map((row) => (
                                        <div
                                            key={row.key}
                                            className="flex items-center px-4 border-t border-white/5 text-[12px] sm:text-[13px] font-medium text-slate-400"
                                            style={{ minHeight: ROW_H }}
                                        >
                                            {row.render(product)}
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── FOOTER CARDS ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
                    {/* Help */}
                    <div className="bg-[#111] rounded-[2rem] p-7 sm:p-10 relative overflow-hidden group border border-white/5">
                        <div className="relative z-10 max-w-[70%]">
                            <h3 className="text-xl sm:text-2xl font-black text-white mb-3 italic uppercase">Besoin d'aide ?</h3>
                            <p className="text-slate-500 font-medium mb-6 leading-relaxed text-sm sm:text-base">
                                Consultez notre guide d'achat pour choisir la trottinette adaptée à vos besoins.
                            </p>
                            <Link href="/blog" className="inline-flex items-center gap-2 text-[#99cc00] font-black group-hover:gap-3 transition-all uppercase tracking-widest text-xs">
                                Lire le guide
                                <ArrowLeft className="rotate-180" size={16} />
                            </Link>
                        </div>
                        <div className="absolute top-1/2 right-8 -translate-y-1/2 w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center">
                            <span className="text-[52px] font-black text-white/5">?</span>
                        </div>
                    </div>

                    {/* Promo - Now Free Delivery */}
                    <div className="bg-[#99cc00] rounded-[2rem] p-7 sm:p-10 relative overflow-hidden group">
                        <div className="relative z-10">
                            <h3 className="text-xl sm:text-2xl font-black text-black mb-3 italic uppercase">Livraison Offerte</h3>
                            <p className="text-black font-bold mb-8 leading-relaxed max-w-[85%] uppercase tracking-tight text-sm sm:text-base">
                                Profitez de la livraison gratuite sur toutes nos trottinettes électriques partout au Maroc.
                            </p>
                            <Link href="/produits" className="inline-flex min-h-[44px] bg-black text-white px-8 py-3 rounded-xl font-black uppercase text-xs hover:bg-black/80 transition-all active:scale-95 shadow-lg items-center justify-center">
                                Voir la boutique
                            </Link>
                        </div>
                        <div className="absolute right-0 bottom-0 opacity-10 rotate-12 translate-x-1/4 translate-y-1/4 text-black group-hover:scale-110 transition-transform duration-700">
                            <svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-truck"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-5l-4-4h-3v10"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
