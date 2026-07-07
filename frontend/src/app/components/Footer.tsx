'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Instagram, Youtube } from 'lucide-react';
import { api, Category, BlogPost } from '../lib/api';
import { useSettings } from '../context/SettingsContext';

export default function Footer() {
    const { settings, loading: settingsLoading } = useSettings();
    const [categories, setCategories] = useState<Category[]>([]);
    const [recentPosts, setRecentPosts] = useState<BlogPost[]>([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);

        api.getCategoriesWithProducts().then(res => {
            setCategories(res.slice(0, 6));
        }).catch(err => console.error('Footer categories fetch error:', err));

        api.getPosts(1, 5, undefined, undefined, undefined, 'createdAt').then(res => {
            setRecentPosts(res.data);
        }).catch(err => console.error('Footer blog fetch error:', err));
    }, []);

    return (
        <footer className="border-t border-slate-200 bg-white pt-7 sm:pt-20 pb-6 sm:pb-10 mt-auto text-slate-600">
            <div className="mx-auto max-w-[1400px] px-3 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-8 lg:gap-8 mb-7 sm:mb-16">
                    {/* Brand Section */}
                    <div className="lg:col-span-2 pr-0 lg:pr-12">
                        <Link href="/" className="inline-block mb-4 sm:mb-6 group">
                            <div className="relative w-[140px] h-[56px] sm:w-[180px] sm:h-[72px]">
                                {(!mounted || settingsLoading) ? (
                                    <div className="w-full h-full bg-slate-100 animate-pulse rounded-lg" />
                                ) : (
                                    <Image
                                        src={settings?.logoUrl || "/icon.png"}
                                        alt={settings?.storeName || "PICKALTY – Premium Bikes"}
                                        fill
                                        style={{ objectFit: 'contain' }}
                                        unoptimized={true}
                                        sizes="180px"
                                    />
                                )}
                            </div>
                        </Link>
                        <div className="text-[12px] sm:text-[14px] font-medium leading-relaxed text-slate-500 mb-4 sm:mb-8 max-w-sm">
                            {(!mounted || settingsLoading) ? (
                                <div className="space-y-2">
                                    <div className="w-full h-4 bg-slate-150 animate-pulse rounded" />
                                    <div className="w-full h-4 bg-slate-150 animate-pulse rounded" />
                                    <div className="w-[80%] h-4 bg-slate-150 animate-pulse rounded" />
                                </div>
                            ) : (
                                settings?.description || "Pickalty est votre boutique spécialisée en vélos classiques, électriques, occasions certifiées et accessoires de qualité à Casablanca et partout au Maroc."
                            )}
                        </div>
                        <div className="flex items-center gap-3">
                            <a
                                href="https://www.instagram.com/pickalty"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-[#1B7A37] hover:text-black transition-all border border-slate-200"
                            >
                                <Instagram size={16} className="sm:!w-[18px] sm:!h-[18px]" />
                            </a>
                            <a
                                href="#"
                                aria-label="Youtube"
                                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-[#1B7A37] hover:text-black transition-all border border-slate-200"
                            >
                                <Youtube size={16} className="sm:!w-[18px] sm:!h-[18px]" />
                            </a>
                        </div>
                    </div>

                    {/* Service Client */}
                    <div className="lg:col-span-1">
                        <h4 className="text-[15px] sm:text-[20px] font-bold text-slate-800 mb-4 sm:mb-8 font-display">Service Client</h4>
                        <ul className="space-y-2 sm:space-y-3">
                            <li><Link href="/contact" className="text-[13px] sm:text-[15px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors">Contact</Link></li>
                            <li><Link href="/blog" className="text-[13px] sm:text-[15px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors">Blog</Link></li>
                            <li><Link href="/faqs" className="text-[13px] sm:text-[15px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors">FAQ</Link></li>
                            <li><Link href="/livraison" className="text-[13px] sm:text-[15px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors">Livraison</Link></li>
                            <li><Link href="/track-order" className="text-[13px] sm:text-[15px] font-bold text-[#1B7A37] hover:text-[#229b46] transition-colors">Suivre ma commande</Link></li>
                            <li><Link href="/retours" className="text-[13px] sm:text-[15px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors">Retours & Échanges</Link></li>
                            <li><Link href="/confidentialite" className="text-[13px] sm:text-[15px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors">Confidentialité</Link></li>
                            <li><Link href="/conditions-generales" className="text-[13px] sm:text-[15px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors">Conditions Générales</Link></li>
                        </ul>
                    </div>

                    {/* Categories Section */}
                    <div className="lg:col-span-1">
                        <h4 className="text-[15px] sm:text-[20px] font-bold text-slate-800 mb-4 sm:mb-8 font-display">Catégories</h4>
                        <ul className="space-y-2 sm:space-y-3">
                            {categories.length > 0 ? (
                                categories.map((cat) => (
                                    <li key={cat.id}>
                                        <Link
                                            href={`/produits?categoryId=${cat.id}`}
                                            className="text-[13px] sm:text-[15px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors"
                                        >
                                            {cat.name}
                                        </Link>
                                    </li>
                                ))
                            ) : (
                                <>
                                    <li><Link href="/produits?search=Velos-Electriques" className="text-[13px] sm:text-[15px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors">Vélos Électriques</Link></li>
                                    <li><Link href="/produits?search=Mountain" className="text-[13px] sm:text-[15px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors">Mountain Bikes</Link></li>
                                    <li><Link href="/produits?search=City" className="text-[13px] sm:text-[15px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors">City Bikes</Link></li>
                                    <li><Link href="/produits?search=Accessoires" className="text-[13px] sm:text-[15px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors">Accessoires</Link></li>
                                    <li><Link href="/produits?search=Pieces" className="text-[13px] sm:text-[15px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors">Pièces Détachées</Link></li>
                                    <li><Link href="/produits?search=Casques" className="text-[13px] sm:text-[15px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors">Casques</Link></li>
                                </>
                            )}
                        </ul>
                    </div>

                    {/* Blog Section */}
                    <div className="lg:col-span-1">
                        <h4 className="text-[15px] sm:text-[20px] font-bold text-slate-800 mb-4 sm:mb-8 font-display">Blog</h4>
                        <ul className="space-y-2 sm:space-y-3">
                            {recentPosts.length > 0 ? (
                                recentPosts.map((post) => (
                                    <li key={post.id}>
                                        <Link
                                            href={`/blog/post/${post.slug}`}
                                            className="text-[14px] font-normal text-slate-650 hover:text-[#1B7A37] transition-colors line-clamp-2 leading-snug"
                                        >
                                            {post.title}
                                        </Link>
                                    </li>
                                ))
                            ) : (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <li key={i}>
                                        <div className="h-4 bg-slate-100 animate-pulse rounded w-full" />
                                    </li>
                                ))
                            )}
                            <li className="pt-1">
                                <Link href="/blog" className="text-[12px] font-black text-[#1B7A37] hover:text-[#229b46] uppercase tracking-wider transition-colors">
                                    Voir tous les articles →
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="lg:col-span-1">
                        <h4 className="text-[15px] sm:text-[20px] font-bold text-slate-800 mb-4 sm:mb-8 font-display">Contact</h4>
                        <ul className="space-y-3 sm:space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-[#1B7A37] shrink-0 mt-0.5" />
                                <span className="text-[14px] font-medium text-slate-700">
                                    {(!mounted || settingsLoading) ? <div className="w-32 h-4 bg-slate-100 animate-pulse rounded" /> : (settings?.address || "Casablanca, Maroc")}
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-[#1B7A37] shrink-0" />
                                <span className="text-[14px] font-bold text-slate-700">
                                    {(!mounted || settingsLoading) ? <div className="w-24 h-4 bg-slate-100 animate-pulse rounded" /> : (settings?.phoneNumber || "+212 5XX XX XX XX")}
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-[#1B7A37] shrink-0" />
                                <span className="text-[14px] font-bold text-slate-700 truncate">
                                    {(!mounted || settingsLoading) ? <div className="w-40 h-4 bg-slate-100 animate-pulse rounded" /> : (settings?.supportEmail || "contact@pickalty.ma")}
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-sblate-200 pt-5 sm:pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-[13px] font-medium text-slate-500">
                        Copyright © <Link href="https://cdigital.ma/" className="text-[#1B7A37] font-bold hover:underline">CDIGITAL</Link> {new Date().getFullYear()}. Tous droits réservés.
                    </p>

                </div>
            </div>
        </footer>
    );
}
