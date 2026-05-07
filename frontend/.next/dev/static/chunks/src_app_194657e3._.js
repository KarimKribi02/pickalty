(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/app/lib/whatsapp.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Utility to generate WhatsApp order links for MolTrottinette
 */ __turbopack_context__.s([
    "generateWhatsAppLink",
    ()=>generateWhatsAppLink
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const DEFAULT_WHATSAPP_NUMBER = ("TURBOPACK compile-time value", "+212716198411") || '';
/**
 * Sanitizes a phone number for use in a wa.me link.
 * Removes all non-digit characters.
 * If number starts with '00', replaces with empty string (country code should be handled outside or via 212).
 * For Morocco: if it starts with '06' or '07', we assume it needs the 212 prefix if not present.
 */ function sanitizePhoneNumber(phone) {
    if (!phone) return '';
    // Remove all non-digits (including + and spaces)
    let cleaned = phone.replace(/\D/g, '');
    // If it starts with 06 or 07 and has 10 digits, it's likely a Moroccan number without country code
    if (cleaned.length === 10 && (cleaned.startsWith('06') || cleaned.startsWith('07'))) {
        cleaned = '212' + cleaned.substring(1);
    }
    // If it starts with 00, remove it
    if (cleaned.startsWith('00')) {
        cleaned = cleaned.substring(2);
    }
    return cleaned;
}
function generateWhatsAppLink(order, customNumber) {
    const header = "🛒 *NOUVELLE COMMANDE - MOLTROTTINETTE*\n\n";
    const itemsList = order.items.map((item)=>`• *${item.name}*\n  Quantité: ${item.quantity}\n  Prix: ${Number(item.price).toFixed(2)} MAD`).join("\n\n");
    const footer = `\n\n💰 *TOTAL: ${Number(order.totalPrice).toFixed(2)} MAD*`;
    let customerSection = "";
    if (order.customerInfo && (order.customerInfo.name || order.customerInfo.phone || order.customerInfo.address)) {
        customerSection = "\n\n👤 *INFOS CLIENT*:\n";
        if (order.customerInfo.name) customerSection += `Nom: ${order.customerInfo.name}\n`;
        if (order.customerInfo.phone) customerSection += `Tél: ${order.customerInfo.phone}\n`;
        if (order.customerInfo.address) customerSection += `Adresse: ${order.customerInfo.address}\n`;
    }
    const fullMessage = `${header}${itemsList}${footer}${customerSection}\n\n_Commande générée via MolTrottinette_`;
    const encodedMessage = encodeURIComponent(fullMessage);
    const finalNumber = sanitizePhoneNumber(customNumber || DEFAULT_WHATSAPP_NUMBER);
    return `https://wa.me/${finalNumber}?text=${encodedMessage}`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/components/ProductImageZoom.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductImageZoom
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function ProductImageZoom(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(30);
    if ($[0] !== "fc7bce2fc57cf5ec45e208adb63f999ace1355bee4a1dfbc67207587ff3a33f3") {
        for(let $i = 0; $i < 30; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "fc7bce2fc57cf5ec45e208adb63f999ace1355bee4a1dfbc67207587ff3a33f3";
    }
    const { src, alt } = t0;
    const [showZoom, setShowZoom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            x: 0,
            y: 0
        };
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const [mousePos, setMousePos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    const imgRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {
            x: 0,
            y: 0,
            width: 0,
            height: 0
        };
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    const [lensPos, setLensPos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t2);
    const [isMobile, setIsMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t3;
    let t4;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = ({
            "ProductImageZoom[useEffect()]": ()=>{
                const checkMobile = {
                    "ProductImageZoom[useEffect() > checkMobile]": ()=>setIsMobile(window.innerWidth < 1024)
                }["ProductImageZoom[useEffect() > checkMobile]"];
                checkMobile();
                window.addEventListener("resize", checkMobile);
                return ()=>window.removeEventListener("resize", checkMobile);
            }
        })["ProductImageZoom[useEffect()]"];
        t4 = [];
        $[3] = t3;
        $[4] = t4;
    } else {
        t3 = $[3];
        t4 = $[4];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t3, t4);
    let t5;
    if ($[5] !== isMobile) {
        t5 = ({
            "ProductImageZoom[handleMouseMove]": (e)=>{
                if (!imgRef.current || isMobile) {
                    return;
                }
                const container = e.currentTarget.getBoundingClientRect();
                const img = imgRef.current.getBoundingClientRect();
                const imgOffsetX = img.left - container.left;
                const imgOffsetY = img.top - container.top;
                const x = e.clientX - img.left;
                const y = e.clientY - img.top;
                const lensWidth = img.width / 2.8;
                const lensHeight = img.height / 2.8;
                const minX = lensWidth / 2;
                const maxX = img.width - lensWidth / 2;
                const minY = lensHeight / 2;
                const maxY = img.height - lensHeight / 2;
                const constrainedX = Math.max(minX, Math.min(x, maxX));
                const constrainedY = Math.max(minY, Math.min(y, maxY));
                setLensPos({
                    x: constrainedX - lensWidth / 2 + imgOffsetX,
                    y: constrainedY - lensHeight / 2 + imgOffsetY,
                    width: lensWidth,
                    height: lensHeight
                });
                const percentX = (constrainedX - minX) / (maxX - minX) * 100;
                const percentY = (constrainedY - minY) / (maxY - minY) * 100;
                setMousePos({
                    x: percentX,
                    y: percentY
                });
            }
        })["ProductImageZoom[handleMouseMove]"];
        $[5] = isMobile;
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    const handleMouseMove = t5;
    let t6;
    if ($[7] !== isMobile) {
        t6 = ({
            "ProductImageZoom[<div>.onMouseEnter]": ()=>!isMobile && setShowZoom(true)
        })["ProductImageZoom[<div>.onMouseEnter]"];
        $[7] = isMobile;
        $[8] = t6;
    } else {
        t6 = $[8];
    }
    let t7;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = ({
            "ProductImageZoom[<div>.onMouseLeave]": ()=>setShowZoom(false)
        })["ProductImageZoom[<div>.onMouseLeave]"];
        $[9] = t7;
    } else {
        t7 = $[9];
    }
    let t8;
    if ($[10] !== alt || $[11] !== src) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            ref: imgRef,
            src: src,
            alt: alt,
            className: "max-w-full max-h-full object-contain transition-transform duration-300"
        }, void 0, false, {
            fileName: "[project]/src/app/components/ProductImageZoom.tsx",
            lineNumber: 131,
            columnNumber: 10
        }, this);
        $[10] = alt;
        $[11] = src;
        $[12] = t8;
    } else {
        t8 = $[12];
    }
    let t9;
    if ($[13] !== isMobile || $[14] !== lensPos || $[15] !== showZoom) {
        t9 = showZoom && !isMobile && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute bg-[#BF1737]/10 border border-[#BF1737]/30 pointer-events-none z-10",
            style: {
                width: lensPos.width,
                height: lensPos.height,
                left: lensPos.x,
                top: lensPos.y
            }
        }, void 0, false, {
            fileName: "[project]/src/app/components/ProductImageZoom.tsx",
            lineNumber: 140,
            columnNumber: 35
        }, this);
        $[13] = isMobile;
        $[14] = lensPos;
        $[15] = showZoom;
        $[16] = t9;
    } else {
        t9 = $[16];
    }
    let t10;
    if ($[17] !== handleMouseMove || $[18] !== t6 || $[19] !== t8 || $[20] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-full h-full flex items-center justify-center cursor-crosshair",
            onMouseEnter: t6,
            onMouseLeave: t7,
            onMouseMove: handleMouseMove,
            children: [
                t8,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/ProductImageZoom.tsx",
            lineNumber: 155,
            columnNumber: 11
        }, this);
        $[17] = handleMouseMove;
        $[18] = t6;
        $[19] = t8;
        $[20] = t9;
        $[21] = t10;
    } else {
        t10 = $[21];
    }
    let t11;
    if ($[22] !== isMobile || $[23] !== mousePos || $[24] !== showZoom || $[25] !== src) {
        t11 = showZoom && !isMobile && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute left-[calc(100%+20px)] top-0 md:w-[400px] lg:w-[480px] md:h-[400px] lg:h-[480px] bg-white border border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-[100] overflow-hidden pointer-events-none rounded-xl animate-in fade-in zoom-in-95 duration-200",
            style: {
                backgroundImage: `url(${src})`,
                backgroundPosition: `${mousePos.x}% ${mousePos.y}%`,
                backgroundSize: "280%",
                backgroundRepeat: "no-repeat"
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 border-[12px] border-white/50 pointer-events-none"
            }, void 0, false, {
                fileName: "[project]/src/app/components/ProductImageZoom.tsx",
                lineNumber: 171,
                columnNumber: 8
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/components/ProductImageZoom.tsx",
            lineNumber: 166,
            columnNumber: 36
        }, this);
        $[22] = isMobile;
        $[23] = mousePos;
        $[24] = showZoom;
        $[25] = src;
        $[26] = t11;
    } else {
        t11 = $[26];
    }
    let t12;
    if ($[27] !== t10 || $[28] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative flex items-center justify-center w-full h-full group",
            children: [
                t10,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/ProductImageZoom.tsx",
            lineNumber: 182,
            columnNumber: 11
        }, this);
        $[27] = t10;
        $[28] = t11;
        $[29] = t12;
    } else {
        t12 = $[29];
    }
    return t12;
}
_s(ProductImageZoom, "0TH6B6t3aQTGF2jouljUBoz9pFM=");
_c = ProductImageZoom;
var _c;
__turbopack_context__.k.register(_c, "ProductImageZoom");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/components/ProductRating.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductRating
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-client] (ecmascript) <export default as Star>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function ProductRating({ productId, className = "", starSize = 12, textSize = "text-[10px]", initialAvg, initialCount }) {
    _s();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        avg: initialAvg ?? 0,
        count: initialCount ?? 0
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductRating.useEffect": ()=>{
            // Sync with props if they change
            if (initialAvg !== undefined && initialCount !== undefined) {
                setStats({
                    avg: initialAvg,
                    count: initialCount
                });
            }
        }
    }["ProductRating.useEffect"], [
        initialAvg,
        initialCount
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductRating.useEffect": ()=>{
            const loadLocalStats = {
                "ProductRating.useEffect.loadLocalStats": ()=>{
                    try {
                        const saved = localStorage.getItem(`reviews_${productId}`);
                        if (saved) {
                            const reviews = JSON.parse(saved);
                            if (Array.isArray(reviews) && reviews.length > 0) {
                                const avg = reviews.reduce({
                                    "ProductRating.useEffect.loadLocalStats": (acc, r)=>acc + (r.rating || 0)
                                }["ProductRating.useEffect.loadLocalStats"], 0) / reviews.length;
                                setStats({
                                    avg,
                                    count: reviews.length
                                });
                                return true;
                            }
                        }
                    } catch (err) {
                        console.error('Error loading review stats:', err);
                    }
                    return false;
                }
            }["ProductRating.useEffect.loadLocalStats"];
            // Only try to load from local storage if we don't have props or if we want to allow local updates
            const handleReviewUpdate = {
                "ProductRating.useEffect.handleReviewUpdate": ()=>loadLocalStats()
            }["ProductRating.useEffect.handleReviewUpdate"];
            // Listen for local custom events if reviews are added in the same window
            window.addEventListener('reviewsUpdated', handleReviewUpdate);
            // Listen for storage changes in other tabs
            window.addEventListener('storage', {
                "ProductRating.useEffect": (e)=>{
                    if (e.key === `reviews_${productId}`) handleReviewUpdate();
                }
            }["ProductRating.useEffect"]);
            return ({
                "ProductRating.useEffect": ()=>{
                    window.removeEventListener('reviewsUpdated', handleReviewUpdate);
                    window.removeEventListener('storage', handleReviewUpdate);
                }
            })["ProductRating.useEffect"];
        }
    }["ProductRating.useEffect"], [
        productId
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `flex items-center gap-1.5 ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-0.5",
                children: [
                    1,
                    2,
                    3,
                    4,
                    5
                ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                        size: starSize,
                        className: `${s <= Math.round(stats.avg) ? 'fill-[#FFB800] text-[#FFB800]' : 'fill-slate-100 text-slate-100'}`,
                        strokeWidth: s <= Math.round(stats.avg) ? 0 : 1.5
                    }, s, false, {
                        fileName: "[project]/src/app/components/ProductRating.tsx",
                        lineNumber: 72,
                        columnNumber: 43
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/components/ProductRating.tsx",
                lineNumber: 71,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `${textSize} font-bold text-slate-400 uppercase tracking-wider`,
                children: [
                    stats.count,
                    " Avis"
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/ProductRating.tsx",
                lineNumber: 74,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/ProductRating.tsx",
        lineNumber: 70,
        columnNumber: 10
    }, this);
}
_s(ProductRating, "fruXt6O3qKCI0EM5V4sAQ9efeXU=");
_c = ProductRating;
var _c;
__turbopack_context__.k.register(_c, "ProductRating");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/components/ProductCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-cart.js [app-client] (ecmascript) <export default as ShoppingCart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.js [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [app-client] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$ProductRating$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/ProductRating.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/context/CartContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$WishlistContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/context/WishlistContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$CompareContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/context/CompareContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
function ProductCard(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(89);
    if ($[0] !== "67a9cc95f2f6230f2d1e4fdf94c0bd52d0e38a82ab3f18fa484966e021d76ce3") {
        for(let $i = 0; $i < 89; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "67a9cc95f2f6230f2d1e4fdf94c0bd52d0e38a82ab3f18fa484966e021d76ce3";
    }
    const { product, className: t1, imageClassName: t2, viewMode: t3 } = t0;
    const className = t1 === undefined ? "" : t1;
    const imageClassName = t2 === undefined ? "" : t2;
    const viewMode = t3 === undefined ? "grid" : t3;
    const { addToCart } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    const { toggleWishlist, isInWishlist } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$WishlistContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWishlist"])();
    const { toggleCompare, isInCompare } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$CompareContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCompare"])();
    const [currentImageIndex, setCurrentImageIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isHovered, setIsHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const productNumId = typeof product.id === "string" ? parseInt(product.id, 10) : product.id;
    let t4;
    if ($[1] !== isInWishlist || $[2] !== productNumId) {
        t4 = isInWishlist(productNumId);
        $[1] = isInWishlist;
        $[2] = productNumId;
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    const isWishlisted = t4;
    let t5;
    if ($[4] !== isInCompare || $[5] !== productNumId) {
        t5 = isInCompare(productNumId);
        $[4] = isInCompare;
        $[5] = productNumId;
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    const isCompared = t5;
    const price = Number(product.price);
    const oldPrice = product.oldPrice ? Number(product.oldPrice) : product.onSale ? price * 1.2 : null;
    const isOnSale = product.onSale || oldPrice && oldPrice > price;
    let t6;
    if ($[7] !== product.imageUrl || $[8] !== product.imageUrls) {
        const images = [];
        if (product.imageUrl) {
            images.push(product.imageUrl);
        }
        if (product.imageUrls && Array.isArray(product.imageUrls)) {
            product.imageUrls.forEach({
                "ProductCard[product.imageUrls.forEach()]": (url)=>{
                    if (url && url !== product.imageUrl) {
                        images.push(url);
                    }
                }
            }["ProductCard[product.imageUrls.forEach()]"]);
        }
        t6 = images.slice(0, 5);
        $[7] = product.imageUrl;
        $[8] = product.imageUrls;
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    const allImages = t6;
    let t7;
    let t8;
    if ($[10] !== allImages.length || $[11] !== isHovered) {
        t7 = ({
            "ProductCard[useEffect()]": ()=>{
                let interval;
                if (isHovered && allImages.length > 1) {
                    interval = setInterval({
                        "ProductCard[useEffect() > setInterval()]": ()=>{
                            setCurrentImageIndex({
                                "ProductCard[useEffect() > setInterval() > setCurrentImageIndex()]": (prev)=>(prev + 1) % allImages.length
                            }["ProductCard[useEffect() > setInterval() > setCurrentImageIndex()]"]);
                        }
                    }["ProductCard[useEffect() > setInterval()]"], 1500);
                } else {
                    setCurrentImageIndex(0);
                }
                return ()=>clearInterval(interval);
            }
        })["ProductCard[useEffect()]"];
        t8 = [
            isHovered,
            allImages.length
        ];
        $[10] = allImages.length;
        $[11] = isHovered;
        $[12] = t7;
        $[13] = t8;
    } else {
        t7 = $[12];
        t8 = $[13];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t7, t8);
    const getImageUrl = _ProductCardGetImageUrl;
    const isList = viewMode === "list";
    let t10;
    let t11;
    let t9;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = {
            opacity: 0,
            y: -40
        };
        t10 = {
            opacity: 1,
            y: 0
        };
        t11 = {
            once: true,
            margin: "-100px"
        };
        $[14] = t10;
        $[15] = t11;
        $[16] = t9;
    } else {
        t10 = $[14];
        t11 = $[15];
        t9 = $[16];
    }
    let t12;
    let t13;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = {
            duration: 0.8,
            ease: [
                0.16,
                1,
                0.3,
                1
            ],
            opacity: {
                duration: 0.4
            }
        };
        t13 = {
            y: -5,
            scale: 1.01
        };
        $[17] = t12;
        $[18] = t13;
    } else {
        t12 = $[17];
        t13 = $[18];
    }
    const t14 = `h-full ${className}`;
    const t15 = `/products/${product.id}`;
    let t16;
    let t17;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = ({
            "ProductCard[<Link>.onMouseEnter]": ()=>setIsHovered(true)
        })["ProductCard[<Link>.onMouseEnter]"];
        t17 = ({
            "ProductCard[<Link>.onMouseLeave]": ()=>setIsHovered(false)
        })["ProductCard[<Link>.onMouseLeave]"];
        $[19] = t16;
        $[20] = t17;
    } else {
        t16 = $[19];
        t17 = $[20];
    }
    const t18 = `group/card flex transition-all hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)] relative h-full bg-[#111] border border-white/5 rounded-[8px] p-3 sm:p-4 ${isList ? "flex-row w-full gap-4 sm:gap-6 items-start" : "flex-col w-full"}`;
    const t19 = `relative flex flex-col ${isList ? "shrink-0 pr-8" : "w-full mb-3"}`;
    const t20 = `relative transition-all duration-500 overflow-hidden bg-transparent rounded-[8px] shrink-0 grid ${isList ? "w-[100px] h-[100px] sm:w-[140px] sm:h-[140px]" : "aspect-square w-full"} ${imageClassName}`;
    let t21;
    if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = {
            position: "relative",
            transform: "translateZ(0)"
        };
        $[21] = t21;
    } else {
        t21 = $[21];
    }
    let t22;
    if ($[22] !== isOnSale || $[23] !== oldPrice || $[24] !== price) {
        t22 = isOnSale && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-2 left-2 z-40 bg-[#99cc00] text-black px-2 py-1.5 rounded-[6px] text-[10px] font-black shadow-lg leading-none tracking-wider uppercase pointer-events-none",
            children: [
                "-",
                oldPrice ? Math.round((oldPrice - price) / oldPrice * 100) : 17,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/ProductCard.tsx",
            lineNumber: 204,
            columnNumber: 23
        }, this);
        $[22] = isOnSale;
        $[23] = oldPrice;
        $[24] = price;
        $[25] = t22;
    } else {
        t22 = $[25];
    }
    const t23 = `translateX(-${currentImageIndex * 100}%)`;
    let t24;
    if ($[26] !== t23) {
        t24 = {
            transform: t23
        };
        $[26] = t23;
        $[27] = t24;
    } else {
        t24 = $[27];
    }
    let t25;
    if ($[28] !== allImages || $[29] !== product.name) {
        t25 = allImages.length > 0 ? allImages.map({
            "ProductCard[allImages.map()]": (url_1, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-shrink-0 w-full h-full flex items-center justify-center p-0 transition-all duration-300 overflow-hidden",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: getImageUrl(url_1),
                        alt: `${product.name} - image ${idx + 1}`,
                        className: "w-full h-full object-contain transition-transform duration-500 lg:group-hover/card:scale-110",
                        style: {
                            willChange: "transform"
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/ProductCard.tsx",
                        lineNumber: 226,
                        columnNumber: 191
                    }, this)
                }, idx, false, {
                    fileName: "[project]/src/app/components/ProductCard.tsx",
                    lineNumber: 226,
                    columnNumber: 55
                }, this)
        }["ProductCard[allImages.map()]"]) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-shrink-0 w-full h-full flex items-center justify-center p-0",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80",
                alt: product.name,
                className: "w-full h-full object-contain"
            }, void 0, false, {
                fileName: "[project]/src/app/components/ProductCard.tsx",
                lineNumber: 229,
                columnNumber: 124
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/components/ProductCard.tsx",
            lineNumber: 229,
            columnNumber: 42
        }, this);
        $[28] = allImages;
        $[29] = product.name;
        $[30] = t25;
    } else {
        t25 = $[30];
    }
    let t26;
    if ($[31] !== t24 || $[32] !== t25) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "col-start-1 row-start-1 flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]",
            style: t24,
            children: t25
        }, void 0, false, {
            fileName: "[project]/src/app/components/ProductCard.tsx",
            lineNumber: 238,
            columnNumber: 11
        }, this);
        $[31] = t24;
        $[32] = t25;
        $[33] = t26;
    } else {
        t26 = $[33];
    }
    let t27;
    if ($[34] !== t20 || $[35] !== t22 || $[36] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t20,
            style: t21,
            children: [
                t22,
                t26
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/ProductCard.tsx",
            lineNumber: 247,
            columnNumber: 11
        }, this);
        $[34] = t20;
        $[35] = t22;
        $[36] = t26;
        $[37] = t27;
    } else {
        t27 = $[37];
    }
    let t28;
    if ($[38] !== isCompared || $[39] !== isList || $[40] !== isWishlisted || $[41] !== productNumId || $[42] !== toggleCompare || $[43] !== toggleWishlist) {
        t28 = isList && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute right-0 top-0 z-30 flex gap-1 sm:gap-1.5 flex-col",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: `flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-[6px] transition-all duration-300 shadow-sm opacity-100 lg:opacity-0 lg:group-hover/card:opacity-100 ${isWishlisted ? "bg-[#99cc00] border border-[#99cc00] text-black" : "bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-[#99cc00] hover:border-[#99cc00] hover:text-black"}`,
                    onClick: {
                        "ProductCard[<button>.onClick]": (e)=>{
                            e.preventDefault();
                            e.stopPropagation();
                            toggleWishlist(productNumId);
                        }
                    }["ProductCard[<button>.onClick]"],
                    title: isWishlisted ? "Retirer de la liste de souhaits" : "Ajouter \xE0 la liste de souhaits",
                    children: isWishlisted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                        size: 14,
                        strokeWidth: 0,
                        className: "fill-white sm:w-4 sm:h-4 w-[14px] h-[14px]"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/ProductCard.tsx",
                        lineNumber: 263,
                        columnNumber: 154
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                        size: 14,
                        strokeWidth: 1.5,
                        className: "sm:w-4 sm:h-4 w-[14px] h-[14px]"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/ProductCard.tsx",
                        lineNumber: 263,
                        columnNumber: 247
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/components/ProductCard.tsx",
                    lineNumber: 257,
                    columnNumber: 97
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: `flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-[6px] transition-all duration-300 shadow-sm opacity-100 lg:opacity-0 lg:group-hover/card:opacity-100 ${isCompared ? "bg-[#99cc00] border border-[#99cc00] text-black" : "bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-[#99cc00] hover:border-[#99cc00] hover:text-black"}`,
                    onClick: {
                        "ProductCard[<button>.onClick]": (e_0)=>{
                            e_0.preventDefault();
                            e_0.stopPropagation();
                            toggleCompare(productNumId);
                        }
                    }["ProductCard[<button>.onClick]"],
                    title: isCompared ? "Retirer du comparateur" : "Ajouter au comparateur",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                        size: 14,
                        strokeWidth: isCompared ? 2.5 : 1.5,
                        className: "sm:w-4 sm:h-4 w-[14px] h-[14px]"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/ProductCard.tsx",
                        lineNumber: 269,
                        columnNumber: 116
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/components/ProductCard.tsx",
                    lineNumber: 263,
                    columnNumber: 338
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/ProductCard.tsx",
            lineNumber: 257,
            columnNumber: 21
        }, this);
        $[38] = isCompared;
        $[39] = isList;
        $[40] = isWishlisted;
        $[41] = productNumId;
        $[42] = toggleCompare;
        $[43] = toggleWishlist;
        $[44] = t28;
    } else {
        t28 = $[44];
    }
    let t29;
    if ($[45] !== t19 || $[46] !== t27 || $[47] !== t28) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t19,
            children: [
                t27,
                t28
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/ProductCard.tsx",
            lineNumber: 282,
            columnNumber: 11
        }, this);
        $[45] = t19;
        $[46] = t27;
        $[47] = t28;
        $[48] = t29;
    } else {
        t29 = $[48];
    }
    const t30 = `flex flex-col flex-1 min-w-0 ${isList ? "h-full pt-0.5 sm:pt-1" : "h-full pt-1.5"}`;
    const t31 = `font-medium text-white line-clamp-2 sm:line-clamp-2 leading-[1.4] transition-colors group-hover/card:text-[#99cc00] mb-1 sm:mb-2 pb-0.5 ${isList ? "text-[14px] sm:text-[17px]" : "text-[13px] sm:text-[15px] min-h-[40px] sm:min-h-[46px]"}`;
    let t32;
    if ($[49] !== product.name || $[50] !== t31) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: t31,
            children: product.name
        }, void 0, false, {
            fileName: "[project]/src/app/components/ProductCard.tsx",
            lineNumber: 294,
            columnNumber: 11
        }, this);
        $[49] = product.name;
        $[50] = t31;
        $[51] = t32;
    } else {
        t32 = $[51];
    }
    const t33 = isList ? 12 : 10;
    const t34 = isList ? "text-[11px] sm:text-[13px] ml-1.5" : "text-[10px] sm:text-[12px] ml-1.5 text-slate-500";
    let t35;
    if ($[52] !== product.id || $[53] !== product.ratingAvg || $[54] !== product.reviewCount || $[55] !== t33 || $[56] !== t34) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mb-2 sm:mb-4 opacity-70",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$ProductRating$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                productId: product.id,
                starSize: t33,
                textSize: t34,
                initialAvg: product.ratingAvg,
                initialCount: product.reviewCount
            }, void 0, false, {
                fileName: "[project]/src/app/components/ProductCard.tsx",
                lineNumber: 305,
                columnNumber: 52
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/components/ProductCard.tsx",
            lineNumber: 305,
            columnNumber: 11
        }, this);
        $[52] = product.id;
        $[53] = product.ratingAvg;
        $[54] = product.reviewCount;
        $[55] = t33;
        $[56] = t34;
        $[57] = t35;
    } else {
        t35 = $[57];
    }
    let t36;
    if ($[58] !== addToCart || $[59] !== isList || $[60] !== isOnSale || $[61] !== oldPrice || $[62] !== price || $[63] !== product.id || $[64] !== product.imageUrl || $[65] !== product.name || $[66] !== product.price) {
        t36 = isList ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-baseline gap-1.5 sm:gap-2.5 mb-2 sm:mb-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-medium text-[#99cc00] leading-none text-[15px] sm:text-[18px]",
                            children: [
                                price.toLocaleString("fr-MA", {
                                    minimumFractionDigits: 2
                                }).replace(".", ","),
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[13px] sm:text-[15px]",
                                    children: "MAD"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/ProductCard.tsx",
                                    lineNumber: 319,
                                    columnNumber: 33
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/ProductCard.tsx",
                            lineNumber: 317,
                            columnNumber: 101
                        }, this),
                        isOnSale && oldPrice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-slate-500 line-through leading-none font-normal text-[12px] sm:text-[15px]",
                            children: [
                                oldPrice.toLocaleString("fr-MA", {
                                    minimumFractionDigits: 2
                                }).replace(".", ","),
                                " MAD"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/ProductCard.tsx",
                            lineNumber: 319,
                            columnNumber: 120
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/ProductCard.tsx",
                    lineNumber: 317,
                    columnNumber: 22
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-auto flex justify-start",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: {
                            "ProductCard[<button>.onClick]": (e_1)=>{
                                e_1.preventDefault();
                                e_1.stopPropagation();
                                addToCart({
                                    productId: product.id,
                                    name: product.name,
                                    price: product.price,
                                    imageUrl: product.imageUrl
                                });
                            }
                        }["ProductCard[<button>.onClick]"],
                        className: "rounded-[6px] bg-[#99cc00] text-black px-3 py-1.5 sm:px-5 sm:py-2 font-bold sm:font-medium text-[12px] sm:text-[14px] hover:bg-[#b4f500] transition-colors shadow-sm",
                        children: "Ajouter au panier"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/ProductCard.tsx",
                        lineNumber: 321,
                        columnNumber: 94
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/components/ProductCard.tsx",
                    lineNumber: 321,
                    columnNumber: 50
                }, this)
            ]
        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-end justify-between mt-auto gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col justify-end min-w-0",
                    children: [
                        isOnSale && oldPrice ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-slate-500 line-through leading-none font-normal text-[11px] sm:text-[12px] mb-1 sm:mb-1.5 truncate",
                            children: [
                                oldPrice.toLocaleString("fr-MA", {
                                    minimumFractionDigits: 2
                                }).replace(".", ","),
                                " MAD"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/ProductCard.tsx",
                            lineNumber: 332,
                            columnNumber: 397
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "leading-none text-[11px] sm:text-[12px] mb-1 sm:mb-1.5 opacity-0 select-none",
                            children: "0"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/ProductCard.tsx",
                            lineNumber: 334,
                            columnNumber: 46
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-medium text-[#99cc00] leading-none text-[14px] sm:text-[16px] truncate",
                            children: [
                                price.toLocaleString("fr-MA", {
                                    minimumFractionDigits: 2
                                }).replace(".", ","),
                                " MAD"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/ProductCard.tsx",
                            lineNumber: 334,
                            columnNumber: 150
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/ProductCard.tsx",
                    lineNumber: 332,
                    columnNumber: 322
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "ProductCard[<button>.onClick]": (e_2)=>{
                            e_2.preventDefault();
                            e_2.stopPropagation();
                            addToCart({
                                productId: product.id,
                                name: product.name,
                                price: product.price,
                                imageUrl: product.imageUrl
                            });
                        }
                    }["ProductCard[<button>.onClick]"],
                    className: "rounded-[8px] flex items-center justify-center transition-colors duration-300 w-8 h-8 sm:w-9 sm:h-9 bg-[#99cc00]/10 text-[#99cc00] lg:group-hover/card:bg-[#99cc00] lg:group-hover/card:text-black shrink-0",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"], {
                        size: 16,
                        strokeWidth: 2.5,
                        className: "w-3.5 h-3.5 sm:w-4 sm:h-4"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/ProductCard.tsx",
                        lineNumber: 347,
                        columnNumber: 259
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/components/ProductCard.tsx",
                    lineNumber: 336,
                    columnNumber: 49
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/ProductCard.tsx",
            lineNumber: 332,
            columnNumber: 260
        }, this);
        $[58] = addToCart;
        $[59] = isList;
        $[60] = isOnSale;
        $[61] = oldPrice;
        $[62] = price;
        $[63] = product.id;
        $[64] = product.imageUrl;
        $[65] = product.name;
        $[66] = product.price;
        $[67] = t36;
    } else {
        t36 = $[67];
    }
    let t37;
    if ($[68] !== t30 || $[69] !== t32 || $[70] !== t35 || $[71] !== t36) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t30,
            children: [
                t32,
                t35,
                t36
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/ProductCard.tsx",
            lineNumber: 363,
            columnNumber: 11
        }, this);
        $[68] = t30;
        $[69] = t32;
        $[70] = t35;
        $[71] = t36;
        $[72] = t37;
    } else {
        t37 = $[72];
    }
    let t38;
    if ($[73] !== isCompared || $[74] !== isList || $[75] !== isWishlisted || $[76] !== productNumId || $[77] !== toggleCompare || $[78] !== toggleWishlist) {
        t38 = !isList && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute right-2 top-2 sm:right-3 sm:top-3 z-30 flex gap-1.5 flex-col",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: `flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-[6px] transition-all duration-300 shadow-sm opacity-100 lg:opacity-0 lg:group-hover/card:opacity-100 ${isWishlisted ? "bg-[#99cc00] border border-[#99cc00] text-black" : "bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-[#99cc00] hover:border-[#99cc00] hover:text-black"}`,
                    onClick: {
                        "ProductCard[<button>.onClick]": (e_3)=>{
                            e_3.preventDefault();
                            e_3.stopPropagation();
                            toggleWishlist(productNumId);
                        }
                    }["ProductCard[<button>.onClick]"],
                    title: isWishlisted ? "Retirer de la liste de souhaits" : "Ajouter \xE0 la liste de souhaits",
                    children: isWishlisted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                        size: 14,
                        strokeWidth: 0,
                        className: "fill-white sm:w-4 sm:h-4 w-[14px] h-[14px]"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/ProductCard.tsx",
                        lineNumber: 380,
                        columnNumber: 154
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                        size: 14,
                        strokeWidth: 1.5,
                        className: "sm:w-4 sm:h-4 w-[14px] h-[14px]"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/ProductCard.tsx",
                        lineNumber: 380,
                        columnNumber: 247
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/components/ProductCard.tsx",
                    lineNumber: 374,
                    columnNumber: 109
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: `flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-[6px] transition-all duration-300 shadow-sm opacity-100 lg:opacity-0 lg:group-hover/card:opacity-100 ${isCompared ? "bg-[#99cc00] border border-[#99cc00] text-black" : "bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-[#99cc00] hover:border-[#99cc00] hover:text-black"}`,
                    onClick: {
                        "ProductCard[<button>.onClick]": (e_4)=>{
                            e_4.preventDefault();
                            e_4.stopPropagation();
                            toggleCompare(productNumId);
                        }
                    }["ProductCard[<button>.onClick]"],
                    title: isCompared ? "Retirer du comparateur" : "Ajouter au comparateur",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                        size: 14,
                        strokeWidth: isCompared ? 2.5 : 1.5,
                        className: "sm:w-4 sm:h-4 w-[14px] h-[14px]"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/ProductCard.tsx",
                        lineNumber: 386,
                        columnNumber: 116
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/components/ProductCard.tsx",
                    lineNumber: 380,
                    columnNumber: 338
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/ProductCard.tsx",
            lineNumber: 374,
            columnNumber: 22
        }, this);
        $[73] = isCompared;
        $[74] = isList;
        $[75] = isWishlisted;
        $[76] = productNumId;
        $[77] = toggleCompare;
        $[78] = toggleWishlist;
        $[79] = t38;
    } else {
        t38 = $[79];
    }
    let t39;
    if ($[80] !== t15 || $[81] !== t18 || $[82] !== t29 || $[83] !== t37 || $[84] !== t38) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t15,
            onMouseEnter: t16,
            onMouseLeave: t17,
            className: t18,
            children: [
                t29,
                t37,
                t38
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/ProductCard.tsx",
            lineNumber: 399,
            columnNumber: 11
        }, this);
        $[80] = t15;
        $[81] = t18;
        $[82] = t29;
        $[83] = t37;
        $[84] = t38;
        $[85] = t39;
    } else {
        t39 = $[85];
    }
    let t40;
    if ($[86] !== t14 || $[87] !== t39) {
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            initial: t9,
            whileInView: t10,
            viewport: t11,
            transition: t12,
            whileHover: t13,
            className: t14,
            children: t39
        }, void 0, false, {
            fileName: "[project]/src/app/components/ProductCard.tsx",
            lineNumber: 411,
            columnNumber: 11
        }, this);
        $[86] = t14;
        $[87] = t39;
        $[88] = t40;
    } else {
        t40 = $[88];
    }
    return t40;
}
_s(ProductCard, "rC9thHPxYZlEgbO5TF2pEJqME0A=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$WishlistContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWishlist"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$CompareContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCompare"]
    ];
});
_c = ProductCard;
function _ProductCardGetImageUrl(url_0) {
    if (!url_0) {
        return "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80";
    }
    return url_0.startsWith("http") ? url_0 : `${"TURBOPACK compile-time value", "http://127.0.0.1:3002"}${url_0}`;
}
var _c;
__turbopack_context__.k.register(_c, "ProductCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/components/RelatedProducts.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RelatedProducts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/lib/api.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/ProductCard.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function RelatedProducts({ categoryId, currentProductId }) {
    _s();
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RelatedProducts.useEffect": ()=>{
            async function load() {
                try {
                    setLoading(true);
                    // Fetch more products than needed to ensure we have enough after filtering out current product
                    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getProducts({
                        categoryId: categoryId || undefined,
                        limit: 12
                    });
                    const related = res.data.filter({
                        "RelatedProducts.useEffect.load.related": (p)=>Number(p.id) !== currentProductId
                    }["RelatedProducts.useEffect.load.related"]).slice(0, 4);
                    setProducts(related);
                } catch (err) {
                    console.error(err);
                } finally{
                    setLoading(false);
                }
            }
            load();
        }
    }["RelatedProducts.useEffect"], [
        categoryId,
        currentProductId
    ]);
    if (loading) return null;
    if (!products || products.length === 0) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mt-16 mb-20 max-w-[1200px] mx-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-[20px] font-bold text-white mb-3 font-display",
                        children: "Produits connexes"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/RelatedProducts.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-[1px] w-full bg-white/5 relative",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute top-0 left-0 h-[3px] -top-[1px] w-[60px] bg-[#99cc00]"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/RelatedProducts.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/RelatedProducts.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/RelatedProducts.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
                children: products.map((product)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        product: product
                    }, product.id, false, {
                        fileName: "[project]/src/app/components/RelatedProducts.tsx",
                        lineNumber: 45,
                        columnNumber: 34
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/components/RelatedProducts.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/RelatedProducts.tsx",
        lineNumber: 36,
        columnNumber: 10
    }, this);
}
_s(RelatedProducts, "KWid68LpBxbFhyja5dauhUIHvyY=");
_c = RelatedProducts;
var _c;
__turbopack_context__.k.register(_c, "RelatedProducts");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/products/[id]/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductDetailsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/lib/api.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$WishlistContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/context/WishlistContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$CompareContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/context/CompareContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/context/CartContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$whatsapp$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/lib/whatsapp.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.js [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-cart.js [app-client] (ecmascript) <export default as ShoppingCart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/truck.js [app-client] (ecmascript) <export default as Truck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-client] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/credit-card.js [app-client] (ecmascript) <export default as CreditCard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-question-mark.js [app-client] (ecmascript) <export default as HelpCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$headphones$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Headphones$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/headphones.js [app-client] (ecmascript) <export default as Headphones>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/minus.js [app-client] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$facebook$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Facebook$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/facebook.js [app-client] (ecmascript) <export default as Facebook>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$linkedin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Linkedin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/linkedin.js [app-client] (ecmascript) <export default as Linkedin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2d$warning$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircleWarning$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-circle-warning.js [app-client] (ecmascript) <export default as MessageCircleWarning>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$git$2d$compare$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GitCompare$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/git-compare.js [app-client] (ecmascript) <export default as GitCompare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-circle.js [app-client] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$NotificationContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/context/NotificationContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$ProductImageZoom$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/ProductImageZoom.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$RelatedProducts$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/RelatedProducts.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
function ProductDetailsPage({ params }) {
    _s();
    const { id } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["use"])(params);
    const { showToast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$NotificationContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNotification"])();
    const [product, setProduct] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [activeImage, setActiveImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [quantity, setQuantity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('description');
    const [reviewName, setReviewName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [reviewComment, setReviewComment] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [reviewRating, setReviewRating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [hoverRating, setHoverRating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [reviews, setReviews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [settings, setSettings] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const { toggleWishlist, isInWishlist } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$WishlistContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWishlist"])();
    const { toggleCompare, isInCompare } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$CompareContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCompare"])();
    const { addToCart } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductDetailsPage.useEffect": ()=>{
            async function loadData() {
                try {
                    setLoading(true);
                    const data = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getProductById(id);
                    setProduct(data);
                    if (data) {
                        setActiveImage(data.imageUrl);
                        // Record recently viewed
                        const recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
                        const updated = [
                            data.id,
                            ...recentlyViewed.filter({
                                "ProductDetailsPage.useEffect.loadData.updated": (rid)=>rid !== data.id
                            }["ProductDetailsPage.useEffect.loadData.updated"])
                        ].slice(0, 12);
                        localStorage.setItem('recentlyViewed', JSON.stringify(updated));
                    }
                    // Load approved reviews from API
                    const approvedReviews = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getProductReviews(id);
                    setReviews(approvedReviews);
                    // Load Settings for WhatsApp ordering
                    const storeSettings = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getSettings();
                    setSettings(storeSettings);
                } catch (err) {
                    console.error('Failed to load product or reviews:', err);
                } finally{
                    setLoading(false);
                }
            }
            loadData();
        }
    }["ProductDetailsPage.useEffect"], [
        id
    ]);
    const handleSubmitReview = async (e)=>{
        e.preventDefault();
        if (!reviewName || !reviewComment || reviewRating === 0) {
            showToast('Veuillez remplir tous les champs et donner une note.', 'error');
            return;
        }
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].submitReview({
                productId: Number(id),
                name: reviewName,
                rating: reviewRating,
                comment: reviewComment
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
    const averageRating = reviews.length > 0 ? reviews.reduce((acc, r)=>acc + r.rating, 0) / reviews.length : 0;
    const ratingCounts = {
        5: 0,
        4: 0,
        3: 0,
        2: 0,
        1: 0
    };
    reviews.forEach((r_0)=>{
        const rating = Math.floor(r_0.rating);
        if (rating >= 1 && rating <= 5) {
            ratingCounts[rating]++;
        }
    });
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex h-screen items-center justify-center bg-[#070707]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "animate-spin rounded-full h-10 w-10 border-[3px] border-white/10 border-t-[#99cc00]"
            }, void 0, false, {
                fileName: "[project]/src/app/products/[id]/page.tsx",
                lineNumber: 119,
                columnNumber: 17
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/products/[id]/page.tsx",
            lineNumber: 118,
            columnNumber: 12
        }, this);
    }
    if (!product) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex h-screen flex-col items-center justify-center gap-4 bg-[#070707]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "text-2xl font-bold text-white",
                    children: "Produit non trouvé"
                }, void 0, false, {
                    fileName: "[project]/src/app/products/[id]/page.tsx",
                    lineNumber: 124,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: "/products",
                    className: "text-[#99cc00] hover:underline",
                    children: "Retour à la boutique"
                }, void 0, false, {
                    fileName: "[project]/src/app/products/[id]/page.tsx",
                    lineNumber: 125,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/products/[id]/page.tsx",
            lineNumber: 123,
            columnNumber: 12
        }, this);
    }
    const inWishlist = isInWishlist(product.id);
    const handleShare = (platform)=>{
        const url = ("TURBOPACK compile-time truthy", 1) ? window.location.href : "TURBOPACK unreachable";
        const text = product.name;
        const urls = {
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
            twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
        };
        if (urls[platform]) window.open(urls[platform], '_blank', 'width=600,height=400');
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex-1 flex flex-col bg-[#070707]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-[1200px] mx-auto px-4 sm:px-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: "flex items-center gap-1.5 text-[13px] text-slate-400 py-4 border-b border-white/5 mb-8 flex-wrap",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "hover:text-[#99cc00] transition-colors",
                            children: "Accueil"
                        }, void 0, false, {
                            fileName: "[project]/src/app/products/[id]/page.tsx",
                            lineNumber: 144,
                            columnNumber: 21
                        }, this),
                        product.category && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                    className: "w-3.5 h-3.5 text-white/20"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 146,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: `/products?categoryId=${product.categoryId}`,
                                    className: "hover:text-[#99cc00] transition-colors",
                                    children: product.category.name
                                }, void 0, false, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 147,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                            className: "w-3.5 h-3.5 text-white/20"
                        }, void 0, false, {
                            fileName: "[project]/src/app/products/[id]/page.tsx",
                            lineNumber: 151,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-white font-medium",
                            children: product.name
                        }, void 0, false, {
                            fileName: "[project]/src/app/products/[id]/page.tsx",
                            lineNumber: 152,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/products/[id]/page.tsx",
                    lineNumber: 143,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col lg:flex-row gap-6 lg:gap-12 mb-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full lg:w-[450px] flex-shrink-0 z-20",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border border-white/5 rounded-2xl relative bg-[#111] shadow-sm hover:shadow-md transition-shadow",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "aspect-square flex items-center justify-center p-6 relative",
                                        children: activeImage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$ProductImageZoom$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: activeImage,
                                            alt: product.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 162,
                                            columnNumber: 48
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-white/20 flex flex-col items-center gap-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2d$warning$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircleWarning$3e$__["MessageCircleWarning"], {
                                                    size: 64,
                                                    strokeWidth: 1
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 163,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm font-medium",
                                                    children: "Aucune image disponible"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 164,
                                                    columnNumber: 41
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 162,
                                            columnNumber: 108
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/products/[id]/page.tsx",
                                        lineNumber: 161,
                                        columnNumber: 29
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 160,
                                    columnNumber: 25
                                }, this),
                                product.imageUrls && product.imageUrls.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-nowrap lg:flex-wrap gap-2.5 mt-4 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 custom-scrollbar-hide lg:custom-scrollbar",
                                    children: product.imageUrls.map((img, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setActiveImage(img),
                                            className: `w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] flex-shrink-0 rounded-xl border-2 transition-all p-1 bg-[#111] overflow-hidden hover:shadow-md ${activeImage === img ? 'border-[#99cc00] shadow-lg shadow-[#99cc00]/10' : 'border-white/5 hover:border-white/20'}`,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: img,
                                                alt: "",
                                                className: "w-full h-full object-contain"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/products/[id]/page.tsx",
                                                lineNumber: 171,
                                                columnNumber: 41
                                            }, this)
                                        }, idx, false, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 170,
                                            columnNumber: 70
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 169,
                                    columnNumber: 79
                                }, this),
                                (!product.imageUrls || product.imageUrls.length <= 1) && product.imageUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-2 mt-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-[70px] h-[70px] border-2 border-[#99cc00] rounded-xl overflow-hidden p-1 bg-[#111] shadow-lg shadow-[#99cc00]/10",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: product.imageUrl,
                                            alt: "",
                                            className: "w-full h-full object-contain"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 178,
                                            columnNumber: 37
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/products/[id]/page.tsx",
                                        lineNumber: 177,
                                        columnNumber: 33
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 176,
                                    columnNumber: 103
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/products/[id]/page.tsx",
                            lineNumber: 159,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 min-w-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-[20px] sm:text-[22px] md:text-[24px] lg:text-[26px] font-bold text-white leading-tight mb-3",
                                    children: product.name
                                }, void 0, false, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 186,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2 mb-3 relative group cursor-pointer w-fit",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex",
                                            children: [
                                                1,
                                                2,
                                                3,
                                                4,
                                                5
                                            ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                    className: `w-[14px] h-[14px] ${Math.round(averageRating) >= s ? 'text-amber-400 fill-amber-400' : 'text-white/10'}`
                                                }, s, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 193,
                                                    columnNumber: 59
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 192,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[13px] text-slate-400 hover:text-[#99cc00] hover:underline transition-colors",
                                            children: [
                                                reviews.length,
                                                " Avis"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 195,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute top-full left-0 mt-2 w-[320px] bg-[#111] border border-white/10 shadow-xl rounded-xl p-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none group-hover:pointer-events-auto origin-top-left transform scale-95 group-hover:scale-100 z-50",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-3 mb-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex",
                                                            children: [
                                                                1,
                                                                2,
                                                                3,
                                                                4,
                                                                5
                                                            ].map((s_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                    className: `w-[18px] h-[18px] ${Math.round(averageRating) >= s_0 ? 'text-amber-400 fill-amber-400' : 'text-white/10'}`
                                                                }, `tooltip-${s_0}`, false, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 201,
                                                                    columnNumber: 69
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 200,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[16px] font-bold text-white",
                                                            children: [
                                                                averageRating.toFixed(1),
                                                                " sur 5"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 203,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 199,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[13px] text-slate-400 mb-4",
                                                    children: [
                                                        reviews.length,
                                                        " évaluations globales"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 205,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-2",
                                                    children: [
                                                        5,
                                                        4,
                                                        3,
                                                        2,
                                                        1
                                                    ].map((star)=>{
                                                        const count = ratingCounts[star];
                                                        const percentage = reviews.length > 0 ? Math.round(count / reviews.length * 100) : 0;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-3 text-[13px] text-slate-400",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    className: "min-w-[55px] text-[#99cc00] hover:text-[#b4f500] hover:underline text-left font-medium",
                                                                    onClick: ()=>{
                                                                        setActiveTab('avis');
                                                                        document.getElementById('reviews-section')?.scrollIntoView({
                                                                            behavior: 'smooth'
                                                                        });
                                                                    },
                                                                    children: [
                                                                        star,
                                                                        " ",
                                                                        star === 1 ? 'étoile' : 'étoiles'
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 212,
                                                                    columnNumber: 49
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex-1 h-[14px] bg-white/5 border border-white/10 rounded-sm overflow-hidden flex shadow-inner",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "h-full bg-[#FFA41C]",
                                                                        style: {
                                                                            width: `${percentage}%`
                                                                        }
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                        lineNumber: 221,
                                                                        columnNumber: 53
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 220,
                                                                    columnNumber: 49
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "min-w-[40px] text-right text-[#99cc00] hover:text-[#b4f500] hover:underline font-medium cursor-pointer",
                                                                    onClick: ()=>{
                                                                        setActiveTab('avis');
                                                                        document.getElementById('reviews-section')?.scrollIntoView({
                                                                            behavior: 'smooth'
                                                                        });
                                                                    },
                                                                    children: [
                                                                        percentage,
                                                                        "%"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 225,
                                                                    columnNumber: 49
                                                                }, this)
                                                            ]
                                                        }, star, true, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 211,
                                                            columnNumber: 26
                                                        }, this);
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 207,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 198,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 191,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: `text-[14px] font-semibold mb-3 ${product.stock > 0 ? 'text-emerald-600' : 'text-red-500'}`,
                                    children: product.stock > 0 ? 'En stock' : 'Rupture de stock'
                                }, void 0, false, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 240,
                                    columnNumber: 25
                                }, this),
                                product.description ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[14px] text-slate-400 leading-relaxed mb-4 line-clamp-3 [&_h1]:text-base [&_h1]:font-bold [&_h1]:text-white [&_h1]:mb-1 [&_p]:mb-1",
                                    dangerouslySetInnerHTML: {
                                        __html: product.description
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 245,
                                    columnNumber: 48
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[14px] text-slate-400 leading-relaxed mb-4",
                                    children: [
                                        product.name,
                                        ". Livraison Maroc."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 247,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-6 mb-6 pb-6 border-b border-white/5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>toggleWishlist(product.id),
                                            className: `flex items-center gap-2 text-[13px] transition-colors ${inWishlist ? 'text-[#99cc00]' : 'text-slate-400 hover:text-[#99cc00]'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                    className: `w-4 h-4 ${inWishlist ? 'fill-current' : ''}`
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 254,
                                                    columnNumber: 33
                                                }, this),
                                                "Liste de souhaits"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 253,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>toggleCompare(product.id),
                                            className: `flex items-center gap-2 text-[13px] transition-colors ${isInCompare(product.id) ? 'text-[#99cc00]' : 'text-slate-400 hover:text-[#99cc00]'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$git$2d$compare$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GitCompare$3e$__["GitCompare"], {
                                                    className: `w-4 h-4 ${isInCompare(product.id) ? 'text-[#99cc00]' : ''}`
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 258,
                                                    columnNumber: 33
                                                }, this),
                                                "Comparer"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 257,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 252,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-baseline flex-wrap gap-3 mb-5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[24px] sm:text-[28px] font-bold text-[#99cc00]",
                                            children: [
                                                Number(product.price).toFixed(2).replace('.', ','),
                                                " MAD"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 265,
                                            columnNumber: 29
                                        }, this),
                                        product.oldPrice && product.oldPrice > product.price && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[14px] sm:text-[16px] text-white/20 line-through",
                                            children: [
                                                Number(product.oldPrice).toFixed(2).replace('.', ','),
                                                " MAD"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 268,
                                            columnNumber: 86
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 264,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-4 mb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[12px] sm:text-[13px] text-slate-400 font-black uppercase tracking-widest shrink-0",
                                            children: "Quantité"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 277,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center border border-white/10 rounded-2xl overflow-hidden bg-white/5 shadow-sm",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "text",
                                                    value: quantity,
                                                    readOnly: true,
                                                    className: "w-[50px] h-[48px] text-center text-[15px] font-black border-none outline-none bg-transparent text-white"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 279,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-col border-l border-white/5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>setQuantity((q)=>Math.min(q + 1, product.stock || 99)),
                                                            className: "w-[36px] h-[24px] flex items-center justify-center text-slate-500 hover:bg-white/5 hover:text-[#99cc00] border-b border-white/5 transition-colors",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                className: "w-3.5 h-3.5",
                                                                strokeWidth: 3
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                lineNumber: 282,
                                                                columnNumber: 41
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 281,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>setQuantity((q_0)=>Math.max(1, q_0 - 1)),
                                                            className: "w-[36px] h-[24px] flex items-center justify-center text-slate-500 hover:bg-white/5 hover:text-[#99cc00] transition-colors",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                                                                className: "w-3.5 h-3.5",
                                                                strokeWidth: 3
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                lineNumber: 285,
                                                                columnNumber: 41
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 284,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 280,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 278,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 276,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-3 mb-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            disabled: product.stock === 0,
                                            onClick: ()=>{
                                                addToCart({
                                                    productId: Number(product.id),
                                                    name: product.name,
                                                    price: product.price,
                                                    imageUrl: product.imageUrl
                                                }, quantity);
                                            },
                                            className: "w-full h-[54px] bg-[#99cc00] text-black rounded-[20px] hover:bg-[#b4f500] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg shadow-[#99cc00]/20 hover:-translate-y-0.5 active:translate-y-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"], {
                                                    className: "w-5 h-5",
                                                    strokeWidth: 2.5
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 302,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[clamp(11px,3.5vw,14px)] font-black uppercase tracking-wider whitespace-nowrap",
                                                    children: "Ajouter au panier"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 303,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 294,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>{
                                                if (!settings?.phoneNumber && !("TURBOPACK compile-time value", "+212716198411")) //TURBOPACK unreachable
                                                ;
                                                const whatsappLink = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$whatsapp$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateWhatsAppLink"])({
                                                    items: [
                                                        {
                                                            name: product.name,
                                                            quantity,
                                                            price: Number(product.price)
                                                        }
                                                    ],
                                                    totalPrice: Number(product.price) * quantity
                                                }, settings?.phoneNumber);
                                                window.open(whatsappLink, '_blank');
                                            },
                                            className: "w-full h-[54px] bg-white/5 border border-white/10 text-white rounded-[20px] hover:bg-white/10 transition-all flex items-center justify-center relative overflow-hidden group shadow-xl",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 324,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-3 z-10 px-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                                            size: 22,
                                                            className: "text-[#25D366] group-hover:scale-110 transition-transform shrink-0"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 326,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[clamp(10px,3.2vw,13px)] font-black uppercase tracking-wider truncate",
                                                            children: "Commander via WhatsApp"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 327,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 325,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 309,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 292,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2 pt-5 border-t border-white/5 text-[13px]",
                                    children: [
                                        product.sku && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-slate-500 font-medium",
                                                    children: "SKU :"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 337,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-slate-300",
                                                    children: product.sku
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 338,
                                                    columnNumber: 37
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 336,
                                            columnNumber: 45
                                        }, this),
                                        product.category && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-slate-500 font-medium",
                                                    children: "Catégories :"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 341,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: `/products?categoryId=${product.categoryId}`,
                                                    className: "text-[#99cc00] hover:underline",
                                                    children: product.category.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 342,
                                                    columnNumber: 37
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 340,
                                            columnNumber: 50
                                        }, this),
                                        product.tags && product.tags.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 flex-wrap text-[#99cc00]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-slate-500 font-medium whitespace-nowrap",
                                                    children: "Tags :"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 347,
                                                    columnNumber: 37
                                                }, this),
                                                product.tags.map((tag, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center group",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                href: `/products?search=${encodeURIComponent(tag)}`,
                                                                className: "hover:underline",
                                                                children: tag
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                lineNumber: 349,
                                                                columnNumber: 45
                                                            }, this),
                                                            i < product.tags.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-slate-500 ml-1 mr-2",
                                                                children: ","
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                lineNumber: 352,
                                                                columnNumber: 79
                                                            }, this)
                                                        ]
                                                    }, tag, true, {
                                                        fileName: "[project]/src/app/products/[id]/page.tsx",
                                                        lineNumber: 348,
                                                        columnNumber: 67
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 346,
                                            columnNumber: 73
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 pt-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-slate-500 font-medium",
                                                    children: "Partager :"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 357,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleShare('facebook'),
                                                            className: "w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#1877F2] hover:text-white transition-colors",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$facebook$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Facebook$3e$__["Facebook"], {
                                                                className: "w-3.5 h-3.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                lineNumber: 360,
                                                                columnNumber: 41
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 359,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleShare('twitter'),
                                                            className: "w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-black hover:text-white transition-colors",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                className: "w-3.5 h-3.5",
                                                                fill: "currentColor",
                                                                viewBox: "0 0 24 24",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 363,
                                                                    columnNumber: 110
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                lineNumber: 363,
                                                                columnNumber: 41
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 362,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleShare('linkedin'),
                                                            className: "w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#0A66C2] hover:text-white transition-colors",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$linkedin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Linkedin$3e$__["Linkedin"], {
                                                                className: "w-3.5 h-3.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                lineNumber: 366,
                                                                columnNumber: 41
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 365,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 358,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 356,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 335,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/products/[id]/page.tsx",
                            lineNumber: 184,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full lg:w-[240px] flex-shrink-0 lg:sticky lg:top-24 self-start",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 lg:grid-cols-1 gap-px bg-white/5 rounded-2xl border border-white/5 overflow-hidden",
                                children: [
                                    {
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 377,
                                            columnNumber: 21
                                        }, this),
                                        title: 'QUALITÉ GARANTIE',
                                        desc: 'Qualité professionnelle'
                                    },
                                    {
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 381,
                                            columnNumber: 21
                                        }, this),
                                        title: 'LIVRAISON SOIGNÉE',
                                        desc: 'Partout au Maroc'
                                    },
                                    {
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 385,
                                            columnNumber: 21
                                        }, this),
                                        title: 'PAIEMENT LIVRAISON',
                                        desc: 'Payez à la réception'
                                    },
                                    {
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 389,
                                            columnNumber: 21
                                        }, this),
                                        title: "CONSEILS D'EXPERTS",
                                        desc: 'Experts Mobilité'
                                    },
                                    {
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$headphones$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Headphones$3e$__["Headphones"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 393,
                                            columnNumber: 21
                                        }, this),
                                        title: 'SERVICE CLIENT',
                                        desc: 'À votre écoute 7j/7'
                                    }
                                ].map((badge, i_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `flex items-start gap-3 p-3 sm:p-4 bg-[#0d0d0d] ${i_0 === 4 ? 'col-span-2 lg:col-span-1' : ''}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-[#99cc00] flex-shrink-0 mt-0.5",
                                                children: badge.icon
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/products/[id]/page.tsx",
                                                lineNumber: 397,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "min-w-0",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[11px] sm:text-[12px] font-bold text-white leading-tight",
                                                        children: badge.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/products/[id]/page.tsx",
                                                        lineNumber: 399,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[11px] sm:text-[12px] text-[#99cc00] leading-tight mt-0.5",
                                                        children: badge.desc
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/products/[id]/page.tsx",
                                                        lineNumber: 400,
                                                        columnNumber: 41
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/products/[id]/page.tsx",
                                                lineNumber: 398,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, i_0, true, {
                                        fileName: "[project]/src/app/products/[id]/page.tsx",
                                        lineNumber: 396,
                                        columnNumber: 36
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/products/[id]/page.tsx",
                                lineNumber: 375,
                                columnNumber: 25
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/products/[id]/page.tsx",
                            lineNumber: 374,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/products/[id]/page.tsx",
                    lineNumber: 156,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-start sm:justify-center border-b border-white/5 overflow-x-auto overflow-y-hidden custom-scrollbar-hide",
                            children: [
                                {
                                    key: 'description',
                                    label: 'Description'
                                },
                                {
                                    key: 'specification',
                                    label: 'Spécification'
                                },
                                {
                                    key: 'avis',
                                    label: `Avis (${reviews.length})`
                                }
                            ].map((tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setActiveTab(tab.key),
                                    className: `relative px-6 sm:px-8 py-4 text-[14px] sm:text-[15px] font-semibold transition-colors whitespace-nowrap ${activeTab === tab.key ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`,
                                    children: [
                                        tab.label,
                                        activeTab === tab.key && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 sm:w-3 sm:h-3 bg-[#99cc00] rounded-full translate-y-1.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 422,
                                            columnNumber: 59
                                        }, this)
                                    ]
                                }, tab.key, true, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 420,
                                    columnNumber: 25
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/products/[id]/page.tsx",
                            lineNumber: 410,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "py-10",
                            children: [
                                activeTab === 'description' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "max-w-3xl mx-auto",
                                    children: product.description ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[15px] text-slate-400 leading-relaxed max-w-none    [&_h1]:text-2xl [&_h1]:font-black [&_h1]:text-white [&_h1]:mb-4    [&_p]:mb-4 [&_h1]:mt-8 [&_h1:first-child]:mt-0",
                                        dangerouslySetInnerHTML: {
                                            __html: product.description
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/products/[id]/page.tsx",
                                        lineNumber: 431,
                                        columnNumber: 56
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[15px] text-slate-400 leading-relaxed text-center",
                                        children: [
                                            product.name,
                                            ". Produit professionnel de haute qualité, adapté aussi bien aux particuliers qu'aux professionnels. Conçu pour offrir des performances optimales et une fiabilité durable. Livraison disponible partout au Maroc."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/products/[id]/page.tsx",
                                        lineNumber: 435,
                                        columnNumber: 21
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 430,
                                    columnNumber: 57
                                }, this),
                                activeTab === 'specification' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "max-w-3xl mx-auto",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                        className: "w-full text-[14px]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                            className: "divide-y divide-white/5",
                                            children: [
                                                {
                                                    label: 'Référence (SKU)',
                                                    value: product.sku || 'N/A'
                                                },
                                                {
                                                    label: 'Catégorie',
                                                    value: product.category?.name || 'N/A'
                                                },
                                                {
                                                    label: 'Marque',
                                                    value: product.brand?.name || 'N/A'
                                                },
                                                {
                                                    label: 'Stock disponible',
                                                    value: `${product.stock} unités`
                                                },
                                                {
                                                    label: 'État',
                                                    value: product.stock > 0 ? 'Disponible' : 'Indisponible'
                                                },
                                                {
                                                    label: 'En promotion',
                                                    value: product.onSale ? 'Oui' : 'Non'
                                                },
                                                {
                                                    label: 'Éco-responsable',
                                                    value: product.ecoFriendly ? 'Oui' : 'Non'
                                                }
                                            ].map((row, i_1)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-3 pr-8 text-slate-500 font-medium w-[200px]",
                                                            children: row.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 466,
                                                            columnNumber: 49
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "py-3 text-slate-300 font-medium",
                                                            children: row.value
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 467,
                                                            columnNumber: 49
                                                        }, this)
                                                    ]
                                                }, i_1, true, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 465,
                                                    columnNumber: 38
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 443,
                                            columnNumber: 37
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/products/[id]/page.tsx",
                                        lineNumber: 442,
                                        columnNumber: 33
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 441,
                                    columnNumber: 59
                                }, this),
                                activeTab === 'avis' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "max-w-6xl mx-auto flex gap-12 lg:gap-20 flex-wrap lg:flex-nowrap justify-between items-start",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 min-w-[300px] max-w-[450px] bg-white/5 p-8 rounded-2xl border border-white/10",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-[18px] font-bold text-white mb-6",
                                                    children: "Ajouter un avis"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 477,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                                    onSubmit: handleSubmitReview,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mb-5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-[14px] font-semibold text-white mb-2 block",
                                                                    children: [
                                                                        "Votre note ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-[#99cc00]",
                                                                            children: "*"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                            lineNumber: 483,
                                                                            columnNumber: 60
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 482,
                                                                    columnNumber: 45
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex gap-1.5",
                                                                    children: [
                                                                        1,
                                                                        2,
                                                                        3,
                                                                        4,
                                                                        5
                                                                    ].map((s_1)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            onMouseEnter: ()=>setHoverRating(s_1),
                                                                            onMouseLeave: ()=>setHoverRating(0),
                                                                            onClick: ()=>setReviewRating(s_1),
                                                                            className: "transition-transform active:scale-95",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                                className: `w-6 h-6 ${(hoverRating || reviewRating) >= s_1 ? 'text-amber-400 fill-amber-400' : 'text-white/10'}`
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                                lineNumber: 487,
                                                                                columnNumber: 57
                                                                            }, this)
                                                                        }, s_1, false, {
                                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                            lineNumber: 486,
                                                                            columnNumber: 77
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 485,
                                                                    columnNumber: 45
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 481,
                                                            columnNumber: 41
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mb-5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-[14px] font-semibold text-white mb-2 block",
                                                                    children: [
                                                                        "Nom ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-[#99cc00]",
                                                                            children: "*"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                            lineNumber: 495,
                                                                            columnNumber: 53
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 494,
                                                                    columnNumber: 45
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    type: "text",
                                                                    required: true,
                                                                    placeholder: "Votre nom complet",
                                                                    value: reviewName,
                                                                    onChange: (e_0)=>setReviewName(e_0.target.value),
                                                                    className: "w-full h-[45px] border border-white/10 rounded-xl px-4 text-[14px] outline-none focus:border-[#99cc00] focus:ring-4 focus:ring-[#99cc00]/5 transition-all bg-[#070707] text-white"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 497,
                                                                    columnNumber: 45
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 493,
                                                            columnNumber: 41
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mb-6",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-[14px] font-semibold text-white mb-2 block",
                                                                    children: [
                                                                        "Commentaire ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-[#99cc00]",
                                                                            children: "*"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                            lineNumber: 503,
                                                                            columnNumber: 61
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 502,
                                                                    columnNumber: 45
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                                    required: true,
                                                                    placeholder: "Partagez votre expérience avec ce produit...",
                                                                    value: reviewComment,
                                                                    onChange: (e_1)=>setReviewComment(e_1.target.value),
                                                                    rows: 5,
                                                                    className: "w-full border border-white/10 rounded-xl px-4 py-3 text-[14px] outline-none focus:border-[#99cc00] focus:ring-4 focus:ring-[#99cc00]/5 transition-all resize-vertical bg-[#070707] text-white"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 505,
                                                                    columnNumber: 45
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 501,
                                                            columnNumber: 41
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "submit",
                                                            className: "w-full h-[48px] bg-[#99cc00] text-black text-[14px] font-bold rounded-xl hover:bg-[#b4f500] active:scale-[0.98] transition-all shadow-lg shadow-[#99cc00]/10",
                                                            children: "Soumettre l'avis"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 509,
                                                            columnNumber: 41
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 479,
                                                    columnNumber: 37
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 476,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 min-w-[300px]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-between mb-8",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "text-[18px] font-bold text-white",
                                                            children: [
                                                                "Avis clients (",
                                                                reviews.length,
                                                                ")"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 518,
                                                            columnNumber: 41
                                                        }, this),
                                                        reviews.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-3 bg-amber-400/10 px-4 py-2 rounded-lg border border-amber-400/20",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex",
                                                                    children: [
                                                                        1,
                                                                        2,
                                                                        3,
                                                                        4,
                                                                        5
                                                                    ].map((s_2)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                            className: `w-3.5 h-3.5 ${Math.floor(averageRating) >= s_2 ? 'text-amber-400 fill-amber-400' : 'text-white/10'}`
                                                                        }, s_2, false, {
                                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                            lineNumber: 523,
                                                                            columnNumber: 81
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 522,
                                                                    columnNumber: 49
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-[14px] font-bold text-amber-500",
                                                                    children: [
                                                                        averageRating.toFixed(1),
                                                                        "/5"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 525,
                                                                    columnNumber: 49
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 521,
                                                            columnNumber: 64
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 517,
                                                    columnNumber: 37
                                                }, this),
                                                reviews.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-6 max-h-[550px] overflow-y-auto pr-4 custom-scrollbar",
                                                    children: reviews.map((rev, i_2)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-white/5 p-6 rounded-2xl border border-white/10 shadow-sm hover:shadow-md transition-shadow",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex justify-between items-start mb-4",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                                    className: "font-bold text-white",
                                                                                    children: rev.name
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                                    lineNumber: 533,
                                                                                    columnNumber: 61
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "flex gap-1 mt-1",
                                                                                    children: [
                                                                                        1,
                                                                                        2,
                                                                                        3,
                                                                                        4,
                                                                                        5
                                                                                    ].map((s_3)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                                            className: `w-3 h-3 ${rev.rating >= s_3 ? 'text-amber-400 fill-amber-400' : 'text-white/10'}`
                                                                                        }, s_3, false, {
                                                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                                            lineNumber: 535,
                                                                                            columnNumber: 93
                                                                                        }, this))
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                                    lineNumber: 534,
                                                                                    columnNumber: 61
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                            lineNumber: 532,
                                                                            columnNumber: 57
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-[12px] text-slate-500 font-medium",
                                                                            children: new Date(rev.createdAt).toLocaleDateString('fr-FR')
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                            lineNumber: 538,
                                                                            columnNumber: 57
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 531,
                                                                    columnNumber: 53
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[14px] text-slate-400 leading-relaxed italic",
                                                                    children: [
                                                                        '"',
                                                                        rev.comment,
                                                                        '"'
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 540,
                                                                    columnNumber: 53
                                                                }, this)
                                                            ]
                                                        }, i_2, true, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 530,
                                                            columnNumber: 72
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 529,
                                                    columnNumber: 59
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-col items-center justify-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-16 h-16 mb-6 text-[#99cc00] opacity-20",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2d$warning$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircleWarning$3e$__["MessageCircleWarning"], {
                                                                size: 64,
                                                                strokeWidth: 1
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/products/[id]/page.tsx",
                                                                lineNumber: 546,
                                                                columnNumber: 49
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 545,
                                                            columnNumber: 45
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[16px] text-slate-400 text-center font-medium",
                                                            children: "Soyez le premier à évaluer ce produit."
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                                            lineNumber: 548,
                                                            columnNumber: 45
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                                    lineNumber: 544,
                                                    columnNumber: 50
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/products/[id]/page.tsx",
                                            lineNumber: 516,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/products/[id]/page.tsx",
                                    lineNumber: 474,
                                    columnNumber: 50
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/products/[id]/page.tsx",
                            lineNumber: 427,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/products/[id]/page.tsx",
                    lineNumber: 408,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$RelatedProducts$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    categoryId: product.categoryId,
                    currentProductId: Number(product.id)
                }, void 0, false, {
                    fileName: "[project]/src/app/products/[id]/page.tsx",
                    lineNumber: 557,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/products/[id]/page.tsx",
            lineNumber: 140,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/products/[id]/page.tsx",
        lineNumber: 139,
        columnNumber: 10
    }, this);
}
_s(ProductDetailsPage, "xfrlvsi0eOhuw+u46/TVe6Yt2EA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$NotificationContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useNotification"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$WishlistContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useWishlist"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$CompareContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCompare"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"]
    ];
});
_c = ProductDetailsPage;
var _c;
__turbopack_context__.k.register(_c, "ProductDetailsPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_app_194657e3._.js.map