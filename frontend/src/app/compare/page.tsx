'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api, Product } from '../lib/api';
import { useCompare } from '../context/CompareContext';
import {
    GitCompare, X, ShoppingCart, ArrowLeft,
    Star, Plus
} from 'lucide-react';

/* ─────────────────────────────────────────────────────────
   Constants
 ───────────────────────────────────────────────────────── */
const MAX_ITEMS = 4;

/* Spec rows with REAL dynamic data from the product */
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
            <span className="font-black text-primary" style={{ fontSize: 'clamp(11px, 1.5vw, 14px)' }}>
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
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-wider">
                    En stock ({p.stock})
                </span>
            ) : (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-red-50 text-red-650 border border-red-100 text-[11px] font-bold uppercase tracking-wider">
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
                                className={i < fullStars ? 'text-primary fill-current' : 'text-slate-200 fill-current'}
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

const ROW_H = 64; // px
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
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 bg-[#F8F8F8]">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-slate-200 border-t-primary rounded-full animate-spin" />
                    <GitCompare className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary" size={24} />
                </div>
                <p className="mt-6 text-slate-500 font-bold animate-pulse">Chargement de la comparaison...</p>
            </div>
        );
    }

    /* ── Empty ── */
    if (products.length === 0) {
        return (
            <div className="max-w-[1200px] mx-auto px-4 py-16 sm:py-24">
                <div className="flex flex-col items-center justify-center text-center bg-white p-10 sm:p-16 rounded-[2rem] border border-slate-200 shadow-md">
                    <div className="w-24 h-24 bg-slate-50 border border-slate-100 flex items-center justify-center rounded-full mb-8">
                        <GitCompare size={48} className="text-slate-350" />
                    </div>
                    <h2 style={{ fontSize: 'clamp(1.25rem, 3vw, 2rem)' }} className="font-black text-[#111111] mb-4 tracking-tight italic uppercase">
                        Votre liste de comparaison est vide
                    </h2>
                    <p className="text-slate-555 max-w-md mb-10 font-medium leading-relaxed text-sm sm:text-base">
                        Parcourez notre catalogue et cliquez sur l'icône de comparaison pour voir les produits côte à côte.
                    </p>
                    <Link href="/produits" className="flex items-center gap-2 px-8 py-4 min-h-[44px] bg-primary text-white font-black rounded-2xl hover:bg-accent hover:-translate-y-1 transition-all active:scale-95 shadow-lg shadow-primary/20">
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
        <div className="flex-1 flex flex-col bg-[#F8F8F8] overflow-x-hidden">

            {/* Scrollbar styles */}
            <style>{`
                .compare-scroll::-webkit-scrollbar { height: 6px; }
                .compare-scroll::-webkit-scrollbar-track { background: #F8F8F8; border-radius: 8px; border: 1px solid #E5E7EB; }
                .compare-scroll::-webkit-scrollbar-thumb { background: #1B7A37; border-radius: 8px; }
            `}</style>

            <div className="w-full max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-8 md:py-12">

                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-[12px] font-medium text-slate-550 mb-8 uppercase tracking-widest">
                    <Link href="/" className="hover:text-primary transition-colors shrink-0">Accueil</Link>
                    <span className="text-slate-300">›</span>
                    <span className="text-[#111111] font-bold truncate">Comparer les produits</span>
                </nav>

                {/* Header */}
                <div className="mb-10">
                    <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }} className="font-black text-[#111111] tracking-tight leading-tight mb-3 italic uppercase">
                        Comparer les <span className="text-primary">Produits</span>
                    </h1>
                    <p className="text-slate-555 max-w-[600px] text-sm sm:text-[15px] font-medium leading-relaxed">
                        Comparez les caractéristiques techniques et les prix pour trouver le vélo ou E-Bike idéal.
                    </p>
                </div>

                {/* COMPARISON LAYOUT */}
                <div className="flex mb-16 overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-white">

                    {/* LEFT PANEL */}
                    <div
                        className="flex-shrink-0 bg-slate-50 border-r border-slate-200 flex flex-col z-10 overflow-hidden"
                        style={{ width: 'clamp(100px, 20vw, 180px)', minWidth: 0 }}
                    >
                        {/* Header cell */}
                        <div className="flex items-end p-3 pb-5 border-b border-slate-200 overflow-hidden" style={{ minHeight: 340 }}>
                            <div className="min-w-0 w-full">
                                <p style={{ fontSize: 'clamp(9px, 1.2vw, 12px)', wordBreak: 'break-word', overflowWrap: 'break-word' }} className="font-black text-[#111111] italic uppercase leading-tight">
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
                                className="flex items-center px-3 border-t border-slate-200 overflow-hidden bg-slate-50"
                                style={{ minHeight: ROW_H, fontSize: 'clamp(9px, 1.1vw, 12px)' }}
                            >
                                <span
                                    className="font-bold text-[#111111] uppercase tracking-wide leading-tight w-full"
                                    style={{ wordBreak: 'break-word', overflowWrap: 'break-word', display: 'block' }}
                                >
                                    {row.label}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* RIGHT PANEL */}
                    <div
                        className="compare-scroll flex-1 overflow-x-auto bg-[#F8F8F8]"
                        style={{
                            scrollSnapType: 'x mandatory',
                            WebkitOverflowScrolling: 'touch',
                            scrollbarWidth: 'thin',
                        }}
                    >
                        {/* Inner flex row */}
                        <div className="flex" style={{ minWidth: `${slots.length * CARD_MIN_W}px` }}>

                            {slots.map((product, idx) => (
                                <div
                                    key={product ? product.id : `empty-${idx}`}
                                    className="flex flex-col border-r border-slate-200 last:border-r-0 bg-white"
                                    style={{
                                        flex: `1 0 ${CARD_MIN_W}px`,
                                        scrollSnapAlign: 'start',
                                    }}
                                >
                                    {/* Product Card Header */}
                                    {product ? (
                                        <div
                                            className="relative group flex flex-col items-center text-center p-4 sm:p-5 bg-white border-b border-slate-200"
                                            style={{ minHeight: 340 }}
                                        >
                                            {/* Remove button */}
                                            <button
                                                onClick={() => removeFromCompare(product.id)}
                                                className="absolute top-2 right-2 h-[44px] w-[44px] flex items-center justify-center rounded-full bg-slate-100 text-slate-400 hover:bg-rose-600 hover:text-white border border-slate-200 transition-all active:scale-90 z-10 cursor-pointer"
                                                aria-label="Retirer"
                                            >
                                                <X size={16} strokeWidth={2.5} />
                                            </button>

                                            {/* Image */}
                                            <div className="w-full flex items-center justify-center rounded-xl overflow-hidden bg-slate-50/60 border border-slate-100/60 mb-4" style={{ height: 140 }}>
                                                {product.imageUrl ? (
                                                    <img
                                                        src={product.imageUrl}
                                                        alt={product.name}
                                                        style={{ maxHeight: 140, objectFit: 'contain' }}
                                                        className="w-full transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <GitCompare size={32} className="text-slate-300" />
                                                )}
                                            </div>

                                            {/* Name */}
                                            <h4
                                                style={{ fontSize: 'clamp(12px, 1.5vw, 15px)', wordBreak: 'break-word' }}
                                                className="font-bold text-[#111111] hover:text-primary transition-colors leading-snug line-clamp-2 mb-2 w-full"
                                            >
                                                {product.name}
                                            </h4>

                                            {/* Price */}
                                            <div style={{ fontSize: 'clamp(14px, 2vw, 18px)' }} className="font-black text-primary mb-4">
                                                {Number(product.price).toLocaleString('fr-FR')}
                                                <span className="text-[11px] opacity-60 ml-1">MAD</span>
                                            </div>

                                            {/* Commander button */}
                                            <Link
                                                href={`/produits/${product.slug || product.id}`}
                                                className="w-full min-h-[44px] py-3 px-3 bg-primary text-white font-black text-[11px] sm:text-[13px] rounded-xl hover:bg-accent transition-all active:scale-95 flex items-center justify-center gap-2 uppercase tracking-wider mt-auto shadow-md shadow-primary/20"
                                            >
                                                <ShoppingCart size={14} strokeWidth={2.5} />
                                                Commander
                                            </Link>
                                        </div>
                                    ) : (
                                        /* Empty slot */
                                        <div
                                            className="group flex flex-col items-center justify-center bg-slate-50/40 border-b border-slate-200"
                                            style={{ minHeight: 340 }}
                                        >
                                            <Link href="/produits" className="flex flex-col items-center gap-3 text-center p-6">
                                                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 border border-slate-200 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all flex items-center justify-center">
                                                    <Plus size={22} />
                                                </div>
                                                <span style={{ fontSize: 'clamp(10px, 1.2vw, 13px)' }} className="font-bold text-slate-550 group-hover:text-primary transition-colors uppercase tracking-widest">
                                                    Ajouter un produit
                                                </span>
                                            </Link>
                                        </div>
                                    )}

                                    {/* Spec Value Rows */}
                                    {ROWS.map((row) => (
                                        <div
                                            key={row.key}
                                            className="flex items-center px-4 border-t border-slate-200 text-[12px] sm:text-[13px] font-medium text-slate-700 bg-white"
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

                {/* FOOTER CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
                    {/* Help */}
                    <div className="bg-white rounded-[2rem] p-7 sm:p-10 relative overflow-hidden group border border-slate-200 shadow-sm hover:border-primary/20 transition-all duration-300">
                        <div className="relative z-10 max-w-[70%]">
                            <h3 className="text-xl sm:text-2xl font-black text-[#111111] mb-3 italic uppercase">Besoin d'aide ?</h3>
                            <p className="text-slate-600 font-medium mb-6 leading-relaxed text-sm sm:text-base">
                                Consultez notre guide d'achat pour choisir le vélo adapté à vos besoins.
                            </p>
                            <Link href="/blog" className="inline-flex items-center gap-2 text-primary font-black group-hover:gap-3 transition-all uppercase tracking-widest text-xs">
                                Lire le guide
                                <ArrowLeft className="rotate-180" size={16} />
                            </Link>
                        </div>
                        <div className="absolute top-1/2 right-8 -translate-y-1/2 w-20 h-20 bg-slate-50 border border-slate-100/60 rounded-2xl flex items-center justify-center">
                            <span className="text-[52px] font-black text-slate-200/40">?</span>
                        </div>
                    </div>

                    {/* Promo */}
                    <div className="bg-primary rounded-[2rem] p-7 sm:p-10 relative overflow-hidden group shadow-md text-white">
                        <div className="relative z-10">
                            <h3 className="text-xl sm:text-2xl font-black text-slate-950 mb-3 italic uppercase">Livraison Offerte</h3>
                            <p className="text-slate-900/80 font-bold mb-8 leading-relaxed max-w-[85%] uppercase tracking-tight text-sm sm:text-base">
                                Profitez de la livraison gratuite sur tous nos vélos et E-Bikes partout au Maroc.
                            </p>
                            <Link href="/produits" className="inline-flex min-h-[44px] bg-black text-white px-8 py-3 rounded-xl font-black uppercase text-xs hover:bg-slate-900 transition-all active:scale-95 shadow-lg items-center justify-center">
                                Voir la boutique
                            </Link>
                        </div>
                        <div className="absolute right-0 bottom-0 opacity-10 rotate-12 translate-x-1/4 translate-y-1/4 text-slate-950 group-hover:scale-110 transition-transform duration-700">
                            <svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-truck"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-5l-4-4h-3v10"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
