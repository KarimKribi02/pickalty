'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, ArrowRight, CheckCircle2, MessageCircle, ShieldCheck, Truck } from 'lucide-react';

export default function CheckoutPage() {
    return (
        <div className="flex-1 flex flex-col bg-[#F8F8F8] py-20 px-4">
            <div className="max-w-4xl mx-auto w-full">
                {/* Visual Header */}
                <div className="text-center mb-16 space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-black uppercase tracking-[0.2em] mb-4">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        Système de Commande Directe
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-[#111111] uppercase tracking-tighter leading-none italic">
                        PRÊT POUR <br />
                        <span className="text-primary">L'AVENTURE ?</span>
                    </h1>
                    <p className="text-slate-500 text-lg font-medium max-w-xl mx-auto leading-relaxed">
                        Chez Pickalty, nous simplifions votre achat. Pas de formulaires complexes, juste un échange direct avec nos experts vélo pour un service premium.
                    </p>
                </div>

                {/* Workflow Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm relative group hover:border-primary/30 transition-all">
                        <div className="w-14 h-14 bg-slate-50 text-primary border border-slate-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                            <ShoppingBag size={28} />
                        </div>
                        <h3 className="text-[#111111] font-black uppercase tracking-tight text-xl mb-3">1. Panier</h3>
                        <p className="text-slate-550 text-sm font-medium leading-relaxed">
                            Sélectionnez vos modèles et accessoires préférés dans votre panier.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm relative group hover:border-primary/30 transition-all">
                        <div className="w-14 h-14 bg-slate-50 text-primary border border-slate-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                            <MessageCircle size={28} />
                        </div>
                        <h3 className="text-[#111111] font-black uppercase tracking-tight text-xl mb-3">2. WhatsApp</h3>
                        <p className="text-slate-555 text-sm font-medium leading-relaxed">
                            Validez via WhatsApp. Un expert s'occupe de tout avec vous en direct.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm relative group hover:border-primary/30 transition-all">
                        <div className="w-14 h-14 bg-slate-50 text-primary border border-slate-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                            <Truck size={28} />
                        </div>
                        <h3 className="text-[#111111] font-black uppercase tracking-tight text-xl mb-3">3. Livraison</h3>
                        <p className="text-slate-550 text-sm font-medium leading-relaxed">
                            Recevez votre commande partout au Maroc avec paiement à la livraison.
                        </p>
                    </div>
                </div>

                {/* Main CTA Box */}
                <div className="bg-white rounded-[40px] p-10 md:p-16 border border-slate-200 relative overflow-hidden text-center shadow-md">
                    {/* Decorative Background */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-[120px] opacity-10 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary rounded-full blur-[120px] opacity-10 pointer-events-none" />
                    
                    <div className="relative z-10">
                        <h2 className="text-3xl font-black text-[#111111] uppercase tracking-tight mb-6">Prêt à passer commande ?</h2>
                        <p className="text-slate-600 mb-12 max-w-lg mx-auto font-medium">
                            Votre panier est la clé de votre nouvelle mobilité. Cliquez ci-dessous pour finaliser vos choix et nous contacter.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <Link 
                                href="/cart"
                                className="w-full sm:w-auto px-12 py-5 bg-primary text-white font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-accent transition-all flex items-center justify-center gap-3 shadow-lg shadow-primary/20 active:scale-95 cursor-pointer"
                            >
                                <ShoppingBag size={18} />
                                Voir mon Panier
                            </Link>
                            <Link 
                                href="/produits"
                                className="w-full sm:w-auto px-12 py-5 bg-white border border-slate-200 text-slate-700 font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-slate-50 transition-all flex items-center justify-center gap-3 cursor-pointer"
                            >
                                Explorer la Boutique
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Trust Badges Simple */}
                <div className="mt-16 flex flex-wrap justify-center items-center gap-12 text-slate-500 opacity-75 grayscale hover:grayscale-0 transition-all duration-700">
                    <div className="flex items-center gap-3">
                        <CheckCircle2 size={20} />
                        <span className="text-xs font-black uppercase tracking-widest">Paiement Sécurisé</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <ShieldCheck size={20} />
                        <span className="text-xs font-black uppercase tracking-widest">Garantie Pickalty</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Truck size={20} />
                        <span className="text-xs font-black uppercase tracking-widest">Livraison Maroc</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
