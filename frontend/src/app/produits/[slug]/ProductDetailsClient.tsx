'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api, Product, Review } from '../../lib/api';
import { useWishlist } from '../../context/WishlistContext';
import { useCompare } from '../../context/CompareContext';
import { useCart } from '../../context/CartContext';
import { generateWhatsAppLink } from '../../lib/whatsapp';
import {
    Heart, ShoppingCart, Star, Truck, ShieldCheck, CreditCard,
    HelpCircle, Headphones, ChevronRight, Minus, Plus, Share2,
    Facebook, Linkedin, MessageCircleWarning, Copy as CopyIcon,
    GitCompare, MessageCircle
} from 'lucide-react';
import RelatedProducts from '../../components/RelatedProducts';
import { useNotification } from '../../context/NotificationContext';
import ProductImageZoom from '../../components/ProductImageZoom';

const cleanText = (html: string) => {
    if (!html) return '';
    return html
        .replace(/<[^>]*>?/gm, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .trim();
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';

const resolveImageUrl = (url: string | null | undefined): string => {
    if (!url) return '';
    if (url.startsWith('http')) return url;
    return `${API_URL}${url}`;
};

export default function ProductDetailsClient({ slug }: { slug: string }) {
    const { showToast } = useNotification();
    const [product, setProduct] = useState<Product | null>(null);
    const [activeImage, setActiveImage] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState<'description' | 'specification' | 'avis'>('description');
    const [reviewName, setReviewName] = useState('');
    const [reviewComment, setReviewComment] = useState('');
    const [reviewRating, setReviewRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [settings, setSettings] = useState<any>(null);
    const { toggleWishlist, isInWishlist } = useWishlist();
    const { toggleCompare, isInCompare } = useCompare();
    const { addToCart } = useCart();

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true);
                let currentSlug = slug;
                let data: Product | null = null;

                try {
                    data = await api.getProductBySlug(currentSlug);
                } catch (err) {
                    // If slug fetch fails and slug is numeric, it might be an ID
                    if (/^\d+$/.test(currentSlug)) {
                        try {
                            const productById = await api.getProductById(currentSlug);
                            if (productById && productById.slug) {
                                // Found by ID, redirect to slug URL
                                window.location.href = `/produits/${productById.slug}`;
                                return;
                            }
                            data = productById;
                        } catch (idErr) {
                            throw err; // Throw original slug error if ID fetch also fails
                        }
                    } else {
                        throw err;
                    }
                }

                setProduct(data);

                if (data) {
                    setActiveImage(resolveImageUrl(data.imageUrl));
                    // Record recently viewed
                    const recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
                    const updated = [data.id, ...recentlyViewed.filter((rid: number) => rid !== data.id)].slice(0, 12);
                    localStorage.setItem('recentlyViewed', JSON.stringify(updated));
                    
                    // Load approved reviews from API using the product id from data
                    const approvedReviews = await api.getProductReviews(data.id);
                    setReviews(approvedReviews);
                }

                // Load Settings for WhatsApp ordering
                const storeSettings = await api.getSettings();
                setSettings(storeSettings);

            } catch (err) {
                console.error('Failed to load product or reviews:', err);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, [slug]);

    const handleSubmitReview = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!product) return;
        if (!reviewName || !reviewComment || reviewRating === 0) {
            showToast('Veuillez remplir tous les champs et donner une note.', 'error');
            return;
        }

        try {
            await api.submitReview({
                productId: Number(product.id),
                name: reviewName,
                rating: reviewRating,
                comment: reviewComment,
            });

            // Show friendly notification explaining moderation
            showToast('Votre avis a été soumis avec succès et est en attente de modération.', 'success');

            // Reset form
            setReviewName('');
            setReviewComment('');
            setReviewRating(0);
        } catch (error) {
            console.error('Failed to submit review:', error);
            showToast('Une erreur est survenue lors de la soumission de votre avis.', 'error');
        }
    };

    const averageRating = reviews.length > 0
        ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
        : 0;

    const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((r) => {
        const rating = Math.floor(r.rating);
        if (rating >= 1 && rating <= 5) {
            ratingCounts[rating as keyof typeof ratingCounts]++;
        }
    });


    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-[#F8F8F8]">
                <div className="animate-spin rounded-full h-10 w-10 border-[3px] border-slate-200 border-t-primary"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="flex h-screen flex-col items-center justify-center gap-4 bg-[#F8F8F8]">
                <h1 className="text-2xl font-bold text-[#111111]">Produit non trouvé</h1>
                <Link href="/produits" className="text-primary hover:text-accent hover:underline">Retour à la boutique</Link>
            </div>
        );
    }

    const inWishlist = isInWishlist(product.id);

    const handleShare = (platform: string) => {
        const url = typeof window !== 'undefined' ? window.location.href : '';
        const text = product.name;
        const urls: Record<string, string> = {
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
            twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        };
        if (urls[platform]) window.open(urls[platform], '_blank', 'width=600,height=400');
    };

    return (
        <div className="flex-1 flex flex-col bg-[#F8F8F8] overflow-x-hidden">
            <div className="max-w-[1200px] mx-auto px-3 sm:px-6">

                {/* ═══════ BREADCRUMB ═══════ */}
                <nav className="flex items-center gap-1 text-[9px] xs:text-[10px] sm:text-[13px] text-slate-400 py-2 sm:py-4 border-b border-slate-200 mb-4 sm:mb-8 flex-wrap min-w-0">
                    <Link href="/" className="hover:text-primary transition-colors shrink-0">Accueil</Link>
                    {product.category && (
                        <>
                            <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#111111]/20 shrink-0" />
                            <Link
                                href={`/produits?categoryId=${product.categoryId}`}
                                className="hover:text-primary transition-colors truncate max-w-[80px] xs:max-w-[120px] sm:max-w-none shrink-0"
                            >
                                {product.category.name}
                            </Link>
                        </>
                    )}
                    <ChevronRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#111111]/20 shrink-0" />
                    <span className="text-[#111111] font-medium truncate max-w-[100px] xs:max-w-[150px] sm:max-w-none">{product.name}</span>
                </nav>

                {/* ═══════ PRODUCT MAIN SECTION ═══════ */}
                <div className="flex flex-col xl:flex-row gap-4 sm:gap-6 lg:gap-10 mb-6 sm:mb-12">

                    {/* Main Content: Image + Info Wrapper */}
                    <div className="flex-1 flex flex-col md:flex-row gap-4 sm:gap-8 lg:gap-12">

                        {/* ── LEFT: Product Image & Gallery ── */}
                        <div className="w-full md:w-[380px] lg:w-[450px] flex-shrink-0 z-20">
                            <div className="border border-slate-200 rounded-2xl relative bg-white shadow-sm hover:shadow-md transition-shadow overflow-visible">
                                <div className="aspect-[4/3] sm:aspect-square flex items-center justify-center p-2 sm:p-6 relative">
                                    {activeImage ? (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <ProductImageZoom src={activeImage} alt={product.name} />
                                        </div>
                                    ) : (
                                        <div className="text-[#111111]/20 flex flex-col items-center gap-4">
                                            <MessageCircleWarning size={64} strokeWidth={1} />
                                            <p className="text-sm font-medium">Aucune image disponible</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            {/* Thumbnail strip */}
                            {product.imageUrls && product.imageUrls.length > 1 && (
                                <div className="flex flex-nowrap lg:flex-wrap gap-2.5 mt-4 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 custom-scrollbar-hide lg:custom-scrollbar">
                                    {product.imageUrls.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setActiveImage(resolveImageUrl(img))}
                                            className={`w-[55px] h-[55px] sm:w-[70px] sm:h-[70px] flex-shrink-0 rounded-xl border-2 transition-all p-1 bg-white overflow-hidden hover:shadow-md ${activeImage === resolveImageUrl(img)
                                                ? 'border-primary shadow-lg shadow-primary/10'
                                                : 'border-slate-200 hover:border-slate-350'
                                                }`}
                                        >
                                            <img src={resolveImageUrl(img)} alt="" className="w-full h-full object-contain" />
                                        </button>
                                    ))}
                                </div>
                            )}

                            {/* If only one image (backwards compatibility or simple products) */}
                            {(!product.imageUrls || product.imageUrls.length <= 1) && product.imageUrl && (
                                <div className="flex gap-2 mt-4">
                                    <div className="w-[70px] h-[70px] border-2 border-primary rounded-xl overflow-hidden p-1 bg-white shadow-lg shadow-primary/10">
                                        <img src={resolveImageUrl(product.imageUrl)} alt="" className="w-full h-full object-contain" />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* ── CENTER: Product Info ── */}
                        <div className="flex-1 min-w-0">
                            {/* Product Name */}
                            <h1 className="text-[clamp(15px,4.5vw,26px)] font-bold text-[#111111] leading-tight mb-1.5 sm:mb-3">
                                {product.name}
                            </h1>

                            {/* Rating */}
                            <div className="flex items-center gap-1 xs:gap-2 mb-3 relative group cursor-pointer w-fit">
                                <div className="flex">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <Star key={s} className={`w-[14px] h-[14px] ${Math.round(averageRating) >= s ? 'text-amber-400 fill-amber-400' : 'text-[#111111]/10'}`} />
                                    ))}
                                </div>
                                <span className="text-[13px] text-slate-500 hover:text-primary hover:underline transition-colors">{reviews.length} Avis</span>

                                {/* Hover Status Dropdown (Tooltip) */}
                                <div className="absolute top-full left-0 mt-2 w-[calc(100vw-32px)] sm:w-[320px] max-w-[300px] sm:max-w-none bg-white border border-slate-200 shadow-xl rounded-xl p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none group-hover:pointer-events-auto origin-top-left transform scale-95 group-hover:scale-100 z-50">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="flex">
                                            {[1, 2, 3, 4, 5].map((s) => (
                                                <Star key={`tooltip-${s}`} className={`w-[18px] h-[18px] ${Math.round(averageRating) >= s ? 'text-amber-400 fill-amber-400' : 'text-[#111111]/10'}`} />
                                            ))}
                                        </div>
                                        <span className="text-[16px] font-bold text-[#111111]">{averageRating.toFixed(1)} sur 5</span>
                                    </div>
                                    <p className="text-[13px] text-slate-500 mb-4">{reviews.length} évaluations globales</p>

                                    <div className="space-y-2">
                                        {[5, 4, 3, 2, 1].map((star) => {
                                            const count = ratingCounts[star as keyof typeof ratingCounts];
                                            const percentage = reviews.length > 0 ? Math.round((count / reviews.length) * 100) : 0;
                                            return (
                                                <div key={star} className="flex items-center gap-3 text-[13px] text-slate-500">
                                                    <button
                                                        className="min-w-[55px] text-primary hover:text-accent hover:underline text-left font-medium"
                                                        onClick={() => {
                                                            setActiveTab('avis');
                                                            document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' });
                                                        }}
                                                    >
                                                        {star} {star === 1 ? 'étoile' : 'étoiles'}
                                                    </button>
                                                    <div className="flex-1 h-[14px] bg-slate-50 border border-slate-200 rounded-sm overflow-hidden flex shadow-inner">
                                                        <div className="h-full bg-[#FFA41C]" style={{ width: `${percentage}%` }}></div>
                                                    </div>
                                                    <div className="min-w-[40px] text-right text-primary hover:text-accent hover:underline font-medium cursor-pointer"
                                                        onClick={() => {
                                                            setActiveTab('avis');
                                                            document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' });
                                                        }}
                                                    >
                                                        {percentage}%
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Stock Status */}
                            <p className={`text-[13px] font-semibold mb-2 sm:mb-3 ${product.stock > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                                {product.stock > 0 ? 'En stock' : 'Rupture de stock'}
                            </p>

                            {/* Short Description */}
                            {product.description ? (
                                <div className="mb-2 sm:mb-4">
                                    <p className="text-[13px] sm:text-[14px] text-slate-600 leading-relaxed line-clamp-3 break-words">
                                        {cleanText(product.description).slice(0, 180)}
                                        {cleanText(product.description).length > 180 ? '...' : ''}
                                    </p>
                                    {cleanText(product.description).length > 100 && (
                                        <button
                                            onClick={() => {
                                                setActiveTab('description');
                                                document.getElementById('product-tabs')?.scrollIntoView({ behavior: 'smooth' });
                                            }}
                                            className="text-[12px] text-primary font-bold mt-1.5 hover:underline flex items-center gap-1"
                                        >
                                            En savoir plus <ChevronRight size={14} />
                                        </button>
                                    )}
                                </div>
                            ) : (
                                <p className="text-[13px] sm:text-[14px] text-slate-600 leading-relaxed mb-2 sm:mb-4">
                                    {product.name}. Livraison Maroc.
                                </p>
                            )}

                            {/* Wishlist & Compare */}
                            <div className="flex items-center gap-4 xs:gap-6 mb-3 pb-3 sm:mb-6 sm:pb-6 border-b border-slate-200">
                                <button
                                    onClick={() => toggleWishlist(product.id)}
                                    className={`flex items-center gap-1.5 xs:gap-2 text-[11px] xs:text-[13px] transition-colors ${inWishlist ? 'text-primary' : 'text-slate-500 hover:text-primary'}`}
                                >
                                    <Heart className={`w-3.5 h-3.5 xs:w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
                                    <span className="truncate">Souhaits</span>
                                </button>
                                <button
                                    onClick={() => toggleCompare(product.id)}
                                    className={`flex items-center gap-1.5 xs:gap-2 text-[11px] xs:text-[13px] transition-colors ${isInCompare(product.id) ? 'text-primary' : 'text-slate-500 hover:text-primary'}`}
                                >
                                    <GitCompare className={`w-3.5 h-3.5 xs:w-4 h-4 ${isInCompare(product.id) ? 'text-primary' : ''}`} />
                                    <span className="truncate">Comparer</span>
                                </button>
                            </div>

                            {/* Price */}
                            <div className="flex items-baseline flex-wrap gap-2 sm:gap-3 mb-3 sm:mb-5">
                                <span className="text-[clamp(20px,5.5vw,28px)] font-bold text-[#1B7A37]">
                                    {Number(product.price).toFixed(2).replace('.', ',')} MAD
                                </span>
                                {product.oldPrice && product.oldPrice > product.price && (
                                    <span className="text-[14px] sm:text-[16px] text-black/20 line-through">
                                        {Number(product.oldPrice).toFixed(2).replace('.', ',')} MAD
                                    </span>
                                )}
                            </div>



                            {/* Price */}
                            <div className="flex items-baseline flex-wrap gap-2 sm:gap-3 mb-3 sm:mb-5">
                                <span className="text-[clamp(20px,5.5vw,28px)] font-bold text-primary">
                                    {Number(product.price).toFixed(2).replace('.', ',')} MAD
                                </span>
                                {product.oldPrice && product.oldPrice > product.price && (
                                    <span className="text-[14px] sm:text-[16px] text-[#111111]/20 line-through">
                                        {Number(product.oldPrice).toFixed(2).replace('.', ',')} MAD
                                    </span>
                                )}
                            </div>



                            {/* Quantity row */}
                            <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                                <span className="text-[11px] sm:text-[13px] text-slate-500 font-black uppercase tracking-widest shrink-0">Quantité</span>
                                <div className="flex items-center border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                                    <input
                                        type="text"
                                        value={quantity}
                                        readOnly
                                        className="w-[44px] sm:w-[50px] h-[40px] sm:h-[48px] text-center text-[14px] sm:text-[15px] font-black border-none outline-none bg-transparent text-[#111111]"
                                    />
                                    <div className="flex flex-col border-l border-slate-200">
                                        <button
                                            onClick={() => setQuantity(q => Math.min(q + 1, product.stock || 99))}
                                            className="w-[32px] sm:w-[36px] h-[20px] sm:h-[24px] flex items-center justify-center text-slate-505 hover:bg-slate-50 hover:text-primary border-b border-slate-200 transition-colors"
                                        >
                                            <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={3} />
                                        </button>
                                        <button
                                            onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                            className="w-[32px] sm:w-[36px] h-[20px] sm:h-[24px] flex items-center justify-center text-slate-505 hover:bg-slate-50 hover:text-primary transition-colors"
                                        >
                                            <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={3} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons Group */}
                            <div className="flex flex-col gap-2 sm:gap-3 mb-5 sm:mb-8">
                                {/* Ajouter au panier — full width */}
                                <button
                                    disabled={product.stock === 0}
                                    onClick={() => {
                                        addToCart({
                                            productId: Number(product.id),
                                            name: product.name,
                                            price: product.price,
                                            imageUrl: product.imageUrl
                                        }, quantity);
                                    }}
                                    className="w-full h-[44px] sm:h-[50px] bg-primary text-white rounded-[20px] hover:bg-accent transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 sm:gap-3 shadow-lg shadow-primary/20 hover:-translate-y-0.5 active:translate-y-0"
                                >
                                    <ShoppingCart className="w-4 h-4" strokeWidth={2.5} />
                                    <span className="text-[clamp(10px,3.5vw,14px)] font-black uppercase tracking-wider">
                                        Ajouter au panier
                                    </span>
                                </button>

                                {/* Commander via WhatsApp — full width */}
                                <button
                                    onClick={() => {
                                        if (!settings?.phoneNumber && !process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) {
                                            showToast('Numéro WhatsApp non configuré.', 'error');
                                            return;
                                        }
                                        const whatsappLink = generateWhatsAppLink({
                                            items: [{ name: product.name, quantity, price: Number(product.price) }],
                                            totalPrice: Number(product.price) * quantity
                                        }, settings?.phoneNumber);
                                        window.open(whatsappLink, '_blank');
                                    }}
                                    className="w-full h-[44px] sm:h-[50px] bg-white border border-slate-200 text-[#111111] rounded-[20px] hover:bg-slate-50 hover:border-primary/30 transition-all flex items-center justify-center relative overflow-hidden group shadow-sm"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                    <div className="flex items-center justify-center gap-2 sm:gap-3 z-10 w-full px-3 sm:px-4">
                                        <MessageCircle size={18} className="text-[#25D366] group-hover:scale-110 transition-transform shrink-0" />
                                        <span className="text-[clamp(10px,3.2vw,13px)] font-black uppercase tracking-wider">
                                            Commander via WhatsApp
                                        </span>
                                    </div>
                                </button>
                            </div>

                            {/* Product Meta */}
                            <div className="space-y-2 pt-3 sm:pt-5 border-t border-slate-200 text-[12px] sm:text-[13px]">
                                {product.sku && (
                                    <div className="flex items-center gap-2">
                                        <span className="text-slate-500 font-medium">SKU :</span>
                                        <span className="text-slate-700">{product.sku}</span>
                                    </div>
                                )}
                                {product.category && (
                                    <div className="flex items-center gap-2">
                                        <span className="text-slate-500 font-medium">Catégories :</span>
                                        <Link
                                            href={`/produits?categoryId=${product.categoryId}`}
                                            className="text-primary hover:underline"
                                        >
                                            {product.category.name}
                                        </Link>
                                    </div>
                                )}
                                {product.tags && product.tags.length > 0 && (
                                    <div className="flex items-center gap-2 flex-wrap text-primary">
                                        <span className="text-slate-500 font-medium whitespace-nowrap">Tags :</span>
                                        {product.tags.map((tag, i) => (
                                            <div key={tag} className="flex items-center group">
                                                <Link
                                                    href={`/produits?search=${encodeURIComponent(tag)}`}
                                                    className="hover:underline"
                                                >
                                                    {tag}
                                                </Link>
                                                {i < product.tags!!.length - 1 && (
                                                    <span className="text-slate-500 ml-1 mr-2">,</span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {/* Social Share */}
                                <div className="flex items-center gap-3 pt-2">
                                    <span className="text-slate-500 font-medium">Partager :</span>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handleShare('facebook')}
                                            className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-[#1877F2] hover:text-white transition-colors"
                                        >
                                            <Facebook className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                            onClick={() => handleShare('twitter')}
                                            className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-[#111111] hover:text-white transition-colors"
                                        >
                                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                                        </button>
                                        <button
                                            onClick={() => handleShare('linkedin')}
                                            className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-[#0A66C2] hover:text-white transition-colors"
                                        >
                                            <Linkedin className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── RIGHT: Trust Badges Sidebar ── */}
                    <div className="w-full xl:w-[240px] flex-shrink-0 xl:sticky xl:top-24 self-start">
                        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-1 gap-2 sm:gap-3">
                            {[
                                { icon: <ShieldCheck className="w-5 h-5" />, title: 'QUALITÉ GARANTIE', desc: 'Qualité professionnelle' },
                                { icon: <Truck className="w-5 h-5" />, title: 'LIVRAISON SOIGNÉE', desc: 'Partout au Maroc' },
                                { icon: <CreditCard className="w-5 h-5" />, title: 'PAIEMENT LIVRAISON', desc: 'Payez à la réception' },
                                { icon: <HelpCircle className="w-5 h-5" />, title: "CONSEILS D'EXPERTS", desc: 'Experts Mobilité' },
                                { icon: <Headphones className="w-5 h-5" />, title: 'SERVICE CLIENT', desc: 'À votre écoute 7j/7' },
                            ].map((badge, i) => (
                                <div
                                    key={i}
                                    className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-white rounded-2xl border border-slate-200 shadow-sm"
                                >
                                    <div className="text-primary flex-shrink-0 mt-0.5">{badge.icon}</div>
                                    <div className="min-w-0">
                                        <div className="text-[11px] sm:text-[12px] font-bold text-[#111111] leading-tight">{badge.title}</div>
                                        <div className="text-[11px] sm:text-[12px] text-slate-500 leading-tight mt-0.5">{badge.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ═══════ TABS SECTION ═══════ */}
                <div id="product-tabs" className="mb-8 sm:mb-16 scroll-mt-20 w-full overflow-hidden">
                    {/* Tab Headers */}
                    <div className="flex justify-start sm:justify-center border-b border-slate-200 overflow-x-auto overflow-y-hidden custom-scrollbar-hide px-3">
                        {[
                            { key: 'description' as const, label: 'Description' },
                            { key: 'specification' as const, label: 'Spécification' },
                            { key: 'avis' as const, label: `Avis (${reviews.length})` },
                        ].map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveTab(tab.key)}
                                className={`relative px-3 sm:px-8 py-3 sm:py-4 text-[13px] sm:text-[15px] font-semibold transition-colors whitespace-nowrap ${activeTab === tab.key
                                    ? 'text-[#111111]'
                                    : 'text-slate-500 hover:text-primary'
                                    }`}
                            >
                                {tab.label}
                                {activeTab === tab.key && (
                                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 sm:w-3 sm:h-3 bg-primary rounded-full translate-y-1.5" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="py-5 sm:py-10">

                        {/* Description Tab */}
                        {activeTab === 'description' && (
                            <div className="max-w-3xl mx-auto w-full px-4 overflow-hidden">
                                {product.description ? (
                                    <div
                                        className="text-[13px] sm:text-[15px] text-slate-600 leading-relaxed w-full break-words overflow-x-auto custom-scrollbar
                                        [&_h1]:text-xl [&_h1]:sm:text-2xl [&_h1]:font-black [&_h1]:text-[#111111] [&_h1]:mb-3 [&_h1]:sm:mb-4 
                                        [&_h2]:text-lg [&_h2]:sm:text-xl [&_h2]:font-bold [&_h2]:text-[#111111] [&_h2]:mb-2 [&_h2]:mt-6
                                        [&_p]:mb-3 [&_p]:sm:mb-4 [&_h1]:mt-6 [&_h1]:sm:mt-8 [&_h1:first-child]:mt-0
                                        [&_table]:w-full [&_table]:min-w-full [&_table]:block [&_table]:overflow-x-auto [&_table]:mb-6 [&_table]:border-collapse [&_table]:border [&_table]:border-slate-200
                                        [&_td]:p-2 [&_td]:border [&_td]:border-slate-200 [&_th]:p-2 [&_th]:border [&_th]:border-slate-200 [&_th]:bg-slate-50
                                        [&_ul]:list-disc [&_ul]:ml-5 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:ml-5 [&_ol]:mb-4
                                        [&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-xl [&_img]:my-4 [&_img]:block
                                        [&_iframe]:max-w-full [&_iframe]:w-full [&_iframe]:aspect-video [&_iframe]:rounded-xl [&_iframe]:my-4"
                                        dangerouslySetInnerHTML={{ __html: product.description }}
                                    />
                                ) : (
                                    <p className="text-[13px] sm:text-[15px] text-slate-655 leading-relaxed text-center">
                                        {product.name}. Produit professionnel de haute qualité, adapté aussi bien aux particuliers qu&apos;aux professionnels. Conçu pour offrir des performances optimales et une fiabilité durable. Livraison disponible partout au Maroc.
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Specification Tab */}
                        {activeTab === 'specification' && (
                            <div className="max-w-3xl mx-auto w-full px-4 overflow-x-auto custom-scrollbar">
                                <table className="w-full text-[12px] sm:text-[14px] min-w-full">
                                    <tbody className="divide-y divide-slate-200">
                                        {/* Row items mapping */}
                                        {[
                                            { label: 'Référence (SKU)', value: product.sku || 'N/A' },
                                            { label: 'Catégorie', value: product.category?.name || 'N/A' },
                                            { label: 'Marque', value: product.brand?.name || 'N/A' },
                                            { label: 'Stock disponible', value: `${product.stock} unités` },
                                            { label: 'État', value: product.stock > 0 ? 'Disponible' : 'Indisponible' },
                                            { label: 'En promotion', value: product.onSale ? 'Oui' : 'Non' },
                                            { label: 'Éco-responsable', value: product.ecoFriendly ? 'Oui' : 'Non' },
                                        ].map((row, i) => (
                                            <tr key={i}>
                                                <td className="py-2 sm:py-3 pr-4 text-slate-500 font-medium w-[100px] xs:w-[130px] sm:w-[200px] align-top">{row.label}</td>
                                                <td className="py-2 sm:py-3 text-slate-700 font-medium break-words">{row.value}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* Avis (Reviews) Tab */}
                        {activeTab === 'avis' && (
                            <div className="max-w-6xl mx-auto flex gap-6 sm:gap-12 lg:gap-20 flex-col sm:flex-row lg:flex-nowrap justify-between items-start">
                                {/* Left: Review Form */}
                                <div className="w-full sm:flex-1 sm:min-w-[300px] sm:max-w-[450px] bg-white p-4 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
                                    <h3 className="text-[18px] font-bold text-[#111111] mb-6">Ajouter un avis</h3>

                                    <form onSubmit={handleSubmitReview}>
                                        {/* Star Rating */}
                                        <div className="mb-5">
                                            <label className="text-[14px] font-semibold text-[#111111] mb-2 block">
                                                Votre note <span className="text-primary">*</span>
                                            </label>
                                            <div className="flex gap-1.5">
                                                {[1, 2, 3, 4, 5].map((s) => (
                                                    <button
                                                        key={s}
                                                        type="button"
                                                        onMouseEnter={() => setHoverRating(s)}
                                                        onMouseLeave={() => setHoverRating(0)}
                                                        onClick={() => setReviewRating(s)}
                                                        className="transition-transform active:scale-95"
                                                    >
                                                        <Star
                                                            className={`w-6 h-6 ${(hoverRating || reviewRating) >= s
                                                                ? 'text-amber-400 fill-amber-400'
                                                                : 'text-[#111111]/10'
                                                                }`}
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Name */}
                                        <div className="mb-5">
                                            <label className="text-[14px] font-semibold text-[#111111] mb-2 block">
                                                Nom <span className="text-primary">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="Votre nom complet"
                                                value={reviewName}
                                                onChange={(e) => setReviewName(e.target.value)}
                                                className="w-full h-[45px] border border-slate-200 rounded-xl px-4 text-[14px] outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all bg-slate-50 text-[#111111]"
                                            />
                                        </div>

                                        {/* Comment */}
                                        <div className="mb-6">
                                            <label className="text-[14px] font-semibold text-[#111111] mb-2 block">
                                                Commentaire <span className="text-primary">*</span>
                                            </label>
                                            <textarea
                                                required
                                                placeholder="Partagez votre expérience avec ce produit..."
                                                value={reviewComment}
                                                onChange={(e) => setReviewComment(e.target.value)}
                                                rows={5}
                                                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-[14px] outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all resize-vertical bg-slate-50 text-[#111111]"
                                            />
                                        </div>

                                        {/* Submit */}
                                        <button
                                            type="submit"
                                            className="w-full h-[48px] bg-primary text-white text-[14px] font-bold rounded-xl hover:bg-accent active:scale-[0.98] transition-all shadow-lg shadow-primary/10"
                                        >
                                            Soumettre l&apos;avis
                                        </button>
                                    </form>
                                </div>

                                {/* Right: Reviews List */}
                                <div className="w-full sm:flex-1 sm:min-w-[300px]">
                                    <div className="flex items-center justify-between mb-8">
                                        <h3 className="text-[18px] font-bold text-[#111111]">
                                            Avis clients ({reviews.length})
                                        </h3>
                                        {reviews.length > 0 && (
                                            <div className="flex items-center gap-3 bg-amber-500/10 px-4 py-2 rounded-lg border border-amber-500/20">
                                                <div className="flex">
                                                    {[1, 2, 3, 4, 5].map((s) => (
                                                        <Star key={s} className={`w-3.5 h-3.5 ${Math.floor(averageRating) >= s ? 'text-amber-400 fill-amber-400' : 'text-[#111111]/10'}`} />
                                                    ))}
                                                </div>
                                                <span className="text-[14px] font-bold text-amber-600">{averageRating.toFixed(1)}/5</span>
                                            </div>
                                        )}
                                    </div>

                                    {reviews.length > 0 ? (
                                        <div className="space-y-6 max-h-[550px] overflow-y-auto pr-4 custom-scrollbar">
                                            {reviews.map((rev, i) => (
                                                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                                                    <div className="flex justify-between items-start mb-4">
                                                        <div>
                                                            <h4 className="font-bold text-[#111111]">{rev.name}</h4>
                                                            <div className="flex gap-1 mt-1">
                                                                {[1, 2, 3, 4, 5].map((s) => (
                                                                    <Star key={s} className={`w-3 h-3 ${rev.rating >= s ? 'text-amber-400 fill-amber-400' : 'text-[#111111]/10'}`} />
                                                                ))}
                                                            </div>
                                                        </div>
                                                        <span className="text-[12px] text-slate-500 font-medium">{new Date(rev.createdAt).toLocaleDateString('fr-FR')}</span>
                                                    </div>
                                                    <p className="text-[14px] text-slate-600 leading-relaxed italic">
                                                        &quot;{rev.comment}&quot;
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                                            <div className="w-16 h-16 mb-6 text-primary opacity-20">
                                                <MessageCircleWarning size={64} strokeWidth={1} />
                                            </div>
                                            <p className="text-[16px] text-slate-500 text-center font-medium">
                                                Soyez le premier à évaluer ce produit.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <RelatedProducts categoryId={product.categoryId} currentProductId={Number(product.id)} />
            </div>
        </div>
    );
}
