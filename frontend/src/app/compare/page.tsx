'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api, Product } from '../lib/api';
import { useCompare } from '../context/CompareContext';
import {
    GitCompare, X, ShoppingCart, ArrowLeft, Trash2,
    CheckCircle2, AlertCircle, ExternalLink, RefreshCw, Star,
    Plus, HelpCircle, Tag
} from 'lucide-react';

export default function ComparePage() {
    const { compareIds, removeFromCompare, clearCompare, count } = useCompare();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const MAX_ITEMS = 4;

    useEffect(() => {
        const fetchCompareProducts = async () => {
            if (compareIds.length === 0) {
                setProducts([]);
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                const fetchedProducts = await Promise.all(
                    compareIds.map(id => api.getProductById(id).catch(() => null))
                );
                setProducts(fetchedProducts.filter((p): p is Product => p !== null));
            } catch (error) {
                console.error('Failed to fetch comparison products:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCompareProducts();
    }, [compareIds]);

    if (loading) {
        return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 bg-[#070707] mt-10">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-white/5 border-t-[#99cc00] rounded-full animate-spin"></div>
                    <GitCompare className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#99cc00]" size={24} />
                </div>
                <p className="mt-6 text-slate-500 font-bold animate-pulse">Chargement de la comparaison...</p>
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="max-w-[1200px] mx-auto px-4 py-20">
                <div className="flex flex-col items-center justify-center text-center bg-[#111] p-12 rounded-[32px] border border-white/5 shadow-2xl">
                    <div className="w-24 h-24 bg-white/5 flex items-center justify-center rounded-full mb-8 group transition-transform hover:scale-110">
                        <GitCompare size={48} className="text-white/20 group-hover:text-[#99cc00] transition-colors" />
                    </div>
                    <h2 className="text-3xl font-black text-white mb-4 tracking-tight italic uppercase">Votre liste de comparaison est vide</h2>
                    <p className="text-slate-500 max-w-md mb-10 font-medium leading-relaxed">
                        Vous n'avez pas encore ajouté de produits à comparer. Parcourez notre catalogue et cliquez sur l'icône de comparaison pour voir les produits côte à côte.
                    </p>
                    <Link
                        href="/products"
                        className="flex items-center gap-2 px-10 py-4 bg-[#99cc00] text-black font-black rounded-2xl shadow-[0_8px_30px_rgb(153,204,0,0.25)] hover:shadow-[0_8px_35px_rgb(153,204,0,0.35)] hover:-translate-y-1 transition-all active:scale-95"
                    >
                        <ArrowLeft size={20} strokeWidth={2.5} />
                        Retourner à la boutique
                    </Link>
                </div>
            </div>
        );
    }

    // Prepare slots (actual products + max ONE placeholder)
    const slots = [...products];
    if (slots.length < MAX_ITEMS) {
        slots.push(null as any);
    }

    return (
        <div className="flex-1 flex flex-col bg-[#070707]">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2 text-[13px] font-medium text-slate-500 mb-10 uppercase tracking-widest">
                    <Link href="/" className="hover:text-[#99cc00] transition-colors">Accueil</Link>
                    <span className="text-white/10">›</span>
                    <span className="text-white font-bold">Comparer les produits</span>
                </nav>

                {/* Header */}
                <div className="mb-12">
                    <h1 className="text-[42px] font-black text-white tracking-tight leading-tight mb-4 italic uppercase">
                        Comparer les <span className="text-[#99cc00]">Produits</span>
                    </h1>
                    <p className="text-slate-500 max-w-2xl text-[15px] font-medium leading-relaxed">
                        Comparez les caractéristiques techniques et les prix pour trouver la trottinette idéale pour vos trajets urbains.
                    </p>
                </div>

                {/* Comparison Main Table */}
                <div className="relative overflow-hidden mb-16">
                    <div className="overflow-x-auto scrollbar-hide pb-4">
                        <table className="w-full border-collapse min-w-[1000px]">
                            <thead>
                                <tr>
                                    {/* Characteristics Label Column - Header Part */}
                                    <th className="sticky left-0 z-30 bg-[#070707] min-w-[240px] p-0 border-b border-transparent">
                                        <div className="h-full flex flex-col justify-end pb-8">
                                            <h3 className="text-lg font-black text-white italic uppercase">Caractéristiques</h3>
                                            <p className="text-[11px] text-slate-500 font-bold uppercase tracking-widest mt-1">Spécifications techniques</p>
                                        </div>
                                    </th>

                                    {/* Product Cards Row */}
                                    {slots.map((product, idx) => (
                                        <th key={product ? product.id : `empty-${idx}`} className="p-4 pt-0 w-1/4 min-w-[280px] align-top">
                                            {product ? (
                                                <div className="relative group p-6 rounded-3xl transition-all duration-300 border border-white/5 bg-[#111] hover:border-white/10 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] items-center flex flex-col text-center">
                                                    {/* Remove Button */}
                                                    <button
                                                        onClick={() => removeFromCompare(product.id)}
                                                        className="absolute top-2 right-2 h-7 w-7 flex items-center justify-center rounded-full bg-black/40 text-white/40 hover:bg-rose-500/20 hover:text-rose-500 transition-all active:scale-90 z-10 border border-white/5"
                                                    >
                                                        <X size={14} strokeWidth={2.5} />
                                                    </button>

                                                    {/* Image Box */}
                                                    <div className="relative aspect-square w-32 mb-6 bg-white/5 rounded-2xl p-4 flex items-center justify-center transition-transform group-hover:scale-105">
                                                        {product.imageUrl ? (
                                                            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain" />
                                                        ) : (
                                                            <GitCompare size={32} className="text-white/10" />
                                                        )}
                                                    </div>

                                                    {/* Name */}
                                                    <h4 className="text-[15px] font-bold text-white leading-tight mb-2 line-clamp-2 min-h-[40px]">
                                                        {product.name}
                                                    </h4>

                                                    {/* Price */}
                                                    <div className="text-[17px] font-black text-[#99cc00] mb-6">
                                                        {Number(product.price).toLocaleString('fr-FR')} DH
                                                    </div>

                                                    {/* Add to Cart */}
                                                    <button className="w-full py-3 px-4 bg-[#99cc00] text-black font-black text-[13px] rounded-xl hover:bg-[#b4f500] transition-all shadow-[0_4px_12px_rgba(153,204,0,0.15)] active:scale-95 flex items-center justify-center gap-2 uppercase">
                                                        Commander
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="group h-full flex flex-col items-center justify-center p-8 rounded-3xl border-2 border-dashed border-white/5 bg-white/5 hover:bg-white/10 transition-all">
                                                    <Link href="/products" className="flex flex-col items-center gap-4 text-center">
                                                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-[#99cc00] group-hover:text-black transition-all">
                                                            <Plus size={24} />
                                                        </div>
                                                        <span className="text-[13px] font-bold text-slate-500 group-hover:text-[#99cc00] transition-colors uppercase tracking-widest">Ajouter un produit</span>
                                                    </Link>
                                                </div>
                                            )}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="mt-8">
                                {/* Category Row */}
                                <tr className="border-t border-white/5">
                                    <td className="sticky left-0 z-20 bg-[#070707] py-6 pr-8 text-[14px] font-bold text-white uppercase tracking-wider">Catégorie</td>
                                    {slots.map((product, idx) => (
                                        <td key={idx} className="py-6 px-4 text-[14px] font-medium text-slate-500">
                                            {product ? (product.category?.name || 'Mobilité Urbaine') : '—'}
                                        </td>
                                    ))}
                                </tr>

                                {/* Brand Row */}
                                <tr className="border-t border-white/5">
                                    <td className="sticky left-0 z-20 bg-[#070707] py-6 pr-8 text-[14px] font-bold text-white uppercase tracking-wider">Marque</td>
                                    {slots.map((product, idx) => (
                                        <td key={idx} className="py-6 px-4 text-[14px] font-medium text-slate-500">
                                            {product ? (product.brand?.name || 'MOL') : '—'}
                                        </td>
                                    ))}
                                </tr>

                                {/* Autonomie Row */}
                                <tr className="border-t border-white/5">
                                    <td className="sticky left-0 z-20 bg-[#070707] py-6 pr-8 text-[14px] font-bold text-white uppercase tracking-wider">Autonomie</td>
                                    {slots.map((product, idx) => (
                                        <td key={idx} className="py-6 px-4 text-[14px] font-medium text-slate-500">
                                            {product ? 'Jusqu\'à 45 km' : '—'}
                                        </td>
                                    ))}
                                </tr>

                                {/* Vitesse Row */}
                                <tr className="border-t border-white/5">
                                    <td className="sticky left-0 z-20 bg-[#070707] py-6 pr-8 text-[14px] font-bold text-white uppercase tracking-wider">Vitesse Max</td>
                                    {slots.map((product, idx) => (
                                        <td key={idx} className="py-6 px-4 text-[14px] font-medium text-slate-500">
                                            {product ? '25 km/h' : '—'}
                                        </td>
                                    ))}
                                </tr>

                                {/* Stock Row */}
                                <tr className="border-t border-white/5">
                                    <td className="sticky left-0 z-20 bg-[#070707] py-6 pr-8 text-[14px] font-bold text-white uppercase tracking-wider">Disponibilité</td>
                                    {slots.map((product, idx) => (
                                        <td key={idx} className="py-6 px-4">
                                            {product ? (
                                                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#99cc00]/10 text-[#99cc00] text-[12px] font-bold uppercase tracking-wider">
                                                    En stock
                                                </span>
                                            ) : '—'}
                                        </td>
                                    ))}
                                </tr>

                                {/* Rating Row */}
                                <tr className="border-t border-white/5">
                                    <td className="sticky left-0 z-20 bg-[#070707] py-6 pr-8 text-[14px] font-bold text-white uppercase tracking-wider">Évaluation</td>
                                    {slots.map((product, idx) => (
                                        <td key={idx} className="py-6 px-4">
                                            {product ? (
                                                <div className="flex items-center gap-2">
                                                    <div className="flex text-[#99cc00]">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star key={i} size={14} className="fill-current" />
                                                        ))}
                                                    </div>
                                                    <span className="text-[12px] font-bold text-slate-500">({Math.floor(Math.random() * 400 + 50)})</span>
                                                </div>
                                            ) : '—'}
                                        </td>
                                    ))}
                                </tr>

                                {/* Labels Row */}
                                <tr className="border-t border-white/5">
                                    <td className="sticky left-0 z-20 bg-[#070707] py-6 pr-8 text-[14px] font-bold text-white uppercase tracking-wider">Garantie</td>
                                    {slots.map((product, idx) => (
                                        <td key={idx} className="py-6 px-4 text-[13px] font-medium text-slate-500">
                                            {product ? '2 Ans Pièces & MO' : '—'}
                                        </td>
                                    ))}
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Footer Cards Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 mb-20">
                    {/* Help Card */}
                    <div className="bg-[#111] rounded-[32px] p-8 md:p-10 relative overflow-hidden group border border-white/5">
                        <div className="relative z-10 max-w-[70%]">
                            <h3 className="text-2xl font-black text-white mb-3 italic uppercase">Besoin d'aide ?</h3>
                            <p className="text-slate-500 font-medium mb-6 leading-relaxed">
                                Consultez notre guide d'achat pour choisir la trottinette électrique adaptée à vos besoins.
                            </p>
                            <Link href="/blog" className="inline-flex items-center gap-2 text-[#99cc00] font-black group-hover:gap-3 transition-all uppercase tracking-widest text-xs">
                                Lire le guide
                                <ArrowLeft className="rotate-180" size={18} />
                            </Link>
                        </div>
                        <div className="absolute top-1/2 right-10 -translate-y-1/2 w-24 h-24 bg-white/5 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white/5">
                            <span className="text-[60px] font-black">?</span>
                        </div>
                    </div>

                    {/* Special Offer Card */}
                    <div className="bg-[#99cc00] rounded-[32px] p-8 md:p-10 relative overflow-hidden group">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-black text-black mb-3 italic uppercase">Offre Mobilité</h3>
                            <p className="text-black/60 font-black mb-8 leading-relaxed max-w-[80%] uppercase tracking-tighter">
                                -10% sur tous les accessoires avec le code <span className="text-black font-black bg-white px-2 py-1 rounded">MOL2026</span>
                            </p>
                            <button className="bg-black text-white px-8 py-3 rounded-xl font-black uppercase text-xs hover:bg-black/80 transition-all active:scale-95 shadow-lg">
                                En profiter
                            </button>
                        </div>
                        <div className="absolute right-0 bottom-0 opacity-10 rotate-12 translate-x-1/4 translate-y-1/4 text-black">
                            <Tag size={160} className="fill-current" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
