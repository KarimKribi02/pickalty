(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/app/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Utility functions for the blog system.
 */ /**
 * Calculates the estimated reading time for a block of text or HTML.
 * Average reading speed is 200 words per minute.
 * 
 * @param content The HTML or text content of the article.
 * @returns The estimated reading time in minutes (minimum 1).
 */ __turbopack_context__.s([
    "calculateReadTime",
    ()=>calculateReadTime,
    "getImageUrl",
    ()=>getImageUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
function calculateReadTime(content) {
    if (!content) return 1;
    // 1. Strip HTML tags from the content
    const plainText = content.replace(/<[^>]*>/g, ' ');
    // 2. Count words by splitting by whitespace
    const words = plainText.trim().split(/\s+/).length;
    // 3. Calculate minutes (average 200 words per minute)
    // We use Math.ceil to round up to the nearest minute.
    const minutes = Math.ceil(words / 200);
    // Return the result, ensuring at least 1 minute.
    return Math.max(1, minutes);
}
function getImageUrl(url) {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
        return url;
    }
    const baseUrl = ("TURBOPACK compile-time value", "http://127.0.0.1:3002") || 'http://localhost:3002';
    return `${baseUrl.replace(/\/$/, '')}/${url.replace(/^\//, '')}`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/components/BlogTicker.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BlogTicker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-client] (ecmascript) <export default as Sparkles>");
'use client';
;
;
;
const TICKER_ITEMS = [
    'MOBILITÉ ÉLECTRIQUE',
    'TROTTINETTES',
    'ENTRETIEN PRO',
    'SÉCURITÉ URBAINE',
    'ACCESSOIRES',
    'AUTONOMIE',
    'MOL TROTTINETTE',
    'GUIDES ACHAT'
];
function BlogTicker() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(2);
    if ($[0] !== "c141492f97eca5dab4dd86ab66d105509c94493c0af845306c70ac5a437a844e") {
        for(let $i = 0; $i < 2; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c141492f97eca5dab4dd86ab66d105509c94493c0af845306c70ac5a437a844e";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-[#99cc00] py-2 overflow-hidden whitespace-nowrap border-y border-black/5 relative z-20",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex animate-marquee gap-16 items-center",
                children: [
                    ...TICKER_ITEMS,
                    ...TICKER_ITEMS
                ].map(_BlogTickerAnonymous)
            }, void 0, false, {
                fileName: "[project]/src/app/components/BlogTicker.tsx",
                lineNumber: 17,
                columnNumber: 117
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogTicker.tsx",
            lineNumber: 17,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    return t0;
}
_c = BlogTicker;
function _BlogTickerAnonymous(item, i) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-16 group",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-black font-black text-[12px] uppercase tracking-[0.3em] flex items-center gap-6",
            children: [
                item,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                    size: 14,
                    className: "text-black/40 group-hover:scale-125 transition-transform",
                    strokeWidth: 3
                }, void 0, false, {
                    fileName: "[project]/src/app/components/BlogTicker.tsx",
                    lineNumber: 25,
                    columnNumber: 175
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogTicker.tsx",
            lineNumber: 25,
            columnNumber: 66
        }, this)
    }, i, false, {
        fileName: "[project]/src/app/components/BlogTicker.tsx",
        lineNumber: 25,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "BlogTicker");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/components/BlogSidebar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BlogListingSidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/lib/api.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function BlogListingSidebar(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(73);
    if ($[0] !== "3dc6dabdede3f33afc3992da22ba19d927e8857c0cebdd0db1e3b1c7943df8cc") {
        for(let $i = 0; $i < 73; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "3dc6dabdede3f33afc3992da22ba19d927e8857c0cebdd0db1e3b1c7943df8cc";
    }
    const { recentPosts: t1, activeTag: t2, onTagClick, author, tags: articleTags, toc, hideTip: t3, variant: t4 } = t0;
    let t5;
    if ($[1] !== t1) {
        t5 = t1 === undefined ? [] : t1;
        $[1] = t1;
        $[2] = t5;
    } else {
        t5 = $[2];
    }
    const recentPosts = t5;
    const activeTag = t2 === undefined ? null : t2;
    const hideTip = t3 === undefined ? false : t3;
    const variant = t4 === undefined ? "light" : t4;
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [newsletterStatus, setNewsletterStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    const [newsletterMessage, setNewsletterMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    let t6;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = [];
        $[3] = t6;
    } else {
        t6 = $[3];
    }
    const [tags, setTags] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t6);
    const [activeTip, setActiveTip] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t7;
    let t8;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = ({
            "BlogListingSidebar[useEffect()]": ()=>{
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getPopularTags().then(setTags).catch({
                    "BlogListingSidebar[useEffect() > (anonymous)()]": ()=>setTags([])
                }["BlogListingSidebar[useEffect() > (anonymous)()]"]);
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getActiveTip().then(setActiveTip).catch({
                    "BlogListingSidebar[useEffect() > (anonymous)()]": ()=>setActiveTip(null)
                }["BlogListingSidebar[useEffect() > (anonymous)()]"]);
            }
        })["BlogListingSidebar[useEffect()]"];
        t8 = [];
        $[4] = t7;
        $[5] = t8;
    } else {
        t7 = $[4];
        t8 = $[5];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t7, t8);
    let t9;
    if ($[6] !== email) {
        t9 = ({
            "BlogListingSidebar[handleNewsletterSubmit]": async (e)=>{
                e.preventDefault();
                if (!email.trim()) {
                    return;
                }
                setNewsletterStatus("loading");
                ;
                try {
                    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].subscribeNewsletter(email.trim());
                    setNewsletterStatus("success");
                    setNewsletterMessage("Merci ! Vous \xEAtes maintenant abonn\xE9.");
                    setEmail("");
                    setTimeout({
                        "BlogListingSidebar[handleNewsletterSubmit > setTimeout()]": ()=>setNewsletterStatus("idle")
                    }["BlogListingSidebar[handleNewsletterSubmit > setTimeout()]"], 4000);
                } catch (t10) {
                    const err = t10;
                    setNewsletterStatus("error");
                    setNewsletterMessage(err.message?.includes("already") ? "Cet email est d\xE9j\xE0 abonn\xE9." : "Une erreur est survenue. R\xE9essayez.");
                    setTimeout({
                        "BlogListingSidebar[handleNewsletterSubmit > setTimeout()]": ()=>setNewsletterStatus("idle")
                    }["BlogListingSidebar[handleNewsletterSubmit > setTimeout()]"], 4000);
                }
            }
        })["BlogListingSidebar[handleNewsletterSubmit]"];
        $[6] = email;
        $[7] = t9;
    } else {
        t9 = $[7];
    }
    const handleNewsletterSubmit = t9;
    const formatDate = _BlogListingSidebarFormatDate;
    let t10;
    if ($[8] !== toc) {
        t10 = toc && toc.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-[#111] rounded-[24px] p-8 border border-white/5 transition-all hover:border-white/10",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3 mb-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-1 h-6 rounded-full bg-[#99cc00]"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BlogSidebar.tsx",
                            lineNumber: 127,
                            columnNumber: 187
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                            className: "text-[15px] font-black text-white uppercase tracking-tight",
                            children: "Sommaire"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BlogSidebar.tsx",
                            lineNumber: 127,
                            columnNumber: 240
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                    lineNumber: 127,
                    columnNumber: 141
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: "space-y-1",
                    children: toc.map(_BlogListingSidebarTocMap)
                }, void 0, false, {
                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                    lineNumber: 127,
                    columnNumber: 334
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 127,
            columnNumber: 36
        }, this);
        $[8] = toc;
        $[9] = t10;
    } else {
        t10 = $[9];
    }
    let t11;
    if ($[10] !== author) {
        t11 = author && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-[#111] rounded-[24px] p-8 border border-white/5 transition-all hover:border-white/10",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col items-center text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative mb-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "size-24 rounded-full bg-white/5 p-1.5 border border-white/10",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "size-full rounded-full bg-[#99cc00] flex items-center justify-center text-black text-3xl font-black uppercase",
                                    children: author.name.charAt(0)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                    lineNumber: 135,
                                    columnNumber: 291
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                lineNumber: 135,
                                columnNumber: 213
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute -bottom-1 -right-1 size-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#99cc00] shadow-sm",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "material-symbols-outlined text-[16px] font-black",
                                    children: "verified"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                    lineNumber: 135,
                                    columnNumber: 609
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                lineNumber: 135,
                                columnNumber: 453
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/BlogSidebar.tsx",
                        lineNumber: 135,
                        columnNumber: 182
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        className: "text-[18px] font-black text-white uppercase tracking-tight mb-1",
                        children: author.name
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/BlogSidebar.tsx",
                        lineNumber: 135,
                        columnNumber: 703
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[11px] font-black text-[#99cc00] uppercase tracking-[0.2em] mb-4",
                        children: author.role
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/BlogSidebar.tsx",
                        lineNumber: 135,
                        columnNumber: 801
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[14px] font-medium text-slate-500 leading-relaxed",
                        children: author.bio
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/BlogSidebar.tsx",
                        lineNumber: 135,
                        columnNumber: 909
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/BlogSidebar.tsx",
                lineNumber: 135,
                columnNumber: 126
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 135,
            columnNumber: 21
        }, this);
        $[10] = author;
        $[11] = t11;
    } else {
        t11 = $[11];
    }
    const t12 = `rounded-[32px] overflow-hidden border transition-all hover:border-white/10 group ${variant === "dark" ? "bg-black border-white/5 p-10 pt-12 pb-12" : "bg-[#111] border-white/5"}`;
    let t13;
    if ($[12] !== variant) {
        t13 = variant === "light" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-32 bg-gradient-to-br from-[#99cc00] to-[#b4f500] relative overflow-hidden",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl"
                }, void 0, false, {
                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                    lineNumber: 144,
                    columnNumber: 127
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -translate-x-1/2 translate-y-1/2 blur-xl"
                }, void 0, false, {
                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                    lineNumber: 144,
                    columnNumber: 246
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 144,
            columnNumber: 34
        }, this);
        $[12] = variant;
        $[13] = t13;
    } else {
        t13 = $[13];
    }
    const t14 = `${variant === "light" ? "p-8 pt-10" : ""} text-center`;
    variant === "dark" ? "text-white" : "text-white";
    let t15;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
            className: "text-[22px] font-black uppercase tracking-tight mb-4 font-montserrat text-white",
            children: "Newsletter MOL"
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 154,
            columnNumber: 11
        }, this);
        $[14] = t15;
    } else {
        t15 = $[14];
    }
    const t16 = `text-[14px] font-medium leading-relaxed mb-10 ${variant === "dark" ? "text-white/60" : "text-slate-500"}`;
    const t17 = variant === "dark" ? "Recevez nos meilleurs conseils chaque semaine." : "Recevez nos meilleurs articles chaque semaine.";
    let t18;
    if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 163,
            columnNumber: 11
        }, this);
        $[15] = t18;
    } else {
        t18 = $[15];
    }
    const t19 = `${variant === "dark" ? "text-white/40" : "text-slate-400 font-bold"}`;
    const t20 = variant === "dark" ? "+12 000 abonn\xE9s." : "Rejoignez 12 000+ passionn\xE9s.";
    let t21;
    if ($[16] !== t19 || $[17] !== t20) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t19,
            children: t20
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 172,
            columnNumber: 11
        }, this);
        $[16] = t19;
        $[17] = t20;
        $[18] = t21;
    } else {
        t21 = $[18];
    }
    let t22;
    if ($[19] !== t16 || $[20] !== t17 || $[21] !== t21) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: t16,
            children: [
                t17,
                " ",
                t18,
                t21
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 181,
            columnNumber: 11
        }, this);
        $[19] = t16;
        $[20] = t17;
        $[21] = t21;
        $[22] = t22;
    } else {
        t22 = $[22];
    }
    variant === "dark" ? "bg-white/5 border-white/10 text-white placeholder-white/20 focus:bg-white/10 focus:ring-4 focus:ring-[#99cc00]/20 focus:border-[#99cc00]/40" : "bg-white/5 border-white/10 text-white placeholder-white/20 focus:bg-white/10 focus:ring-4 focus:ring-[#99cc00]/20 focus:border-[#99cc00]/40";
    const t23 = variant === "dark" ? "votre@email.com" : "Votre email";
    let t24;
    if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
        t24 = ({
            "BlogListingSidebar[<input>.onChange]": (e_0)=>setEmail(e_0.target.value)
        })["BlogListingSidebar[<input>.onChange]"];
        $[23] = t24;
    } else {
        t24 = $[23];
    }
    const t25 = newsletterStatus === "loading";
    let t26;
    if ($[24] !== email || $[25] !== t23 || $[26] !== t25) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative group/input",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                className: "w-full rounded-2xl border px-6 py-4.5 text-[15px] font-bold outline-none transition-all text-center bg-white/5 border-white/10 text-white placeholder-white/20 focus:bg-white/10 focus:ring-4 focus:ring-[#99cc00]/20 focus:border-[#99cc00]/40",
                placeholder: t23,
                type: "email",
                value: email,
                onChange: t24,
                required: true,
                disabled: t25
            }, void 0, false, {
                fileName: "[project]/src/app/components/BlogSidebar.tsx",
                lineNumber: 203,
                columnNumber: 49
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 203,
            columnNumber: 11
        }, this);
        $[24] = email;
        $[25] = t23;
        $[26] = t25;
        $[27] = t26;
    } else {
        t26 = $[27];
    }
    const t27 = newsletterStatus === "loading";
    let t28;
    if ($[28] !== newsletterStatus || $[29] !== variant) {
        t28 = newsletterStatus === "loading" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-5 w-5 border-[3px] border-black border-t-transparent rounded-full animate-spin"
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 214,
            columnNumber: 44
        }, this) : variant === "dark" ? "S'ABONNER" : "S'ABONNER GRATUITEMENT";
        $[28] = newsletterStatus;
        $[29] = variant;
        $[30] = t28;
    } else {
        t28 = $[30];
    }
    let t29;
    if ($[31] !== t27 || $[32] !== t28) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "submit",
            disabled: t27,
            className: "w-full rounded-2xl bg-[#99cc00] py-4.5 text-[13px] font-black text-black uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#b4f500] hover:scale-[1.02] shadow-xl shadow-[#99cc00]/20 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-60",
            children: t28
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 223,
            columnNumber: 11
        }, this);
        $[31] = t27;
        $[32] = t28;
        $[33] = t29;
    } else {
        t29 = $[33];
    }
    let t30;
    if ($[34] !== handleNewsletterSubmit || $[35] !== t26 || $[36] !== t29) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleNewsletterSubmit,
            className: "space-y-4",
            children: [
                t26,
                t29
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 232,
            columnNumber: 11
        }, this);
        $[34] = handleNewsletterSubmit;
        $[35] = t26;
        $[36] = t29;
        $[37] = t30;
    } else {
        t30 = $[37];
    }
    let t31;
    if ($[38] !== newsletterMessage || $[39] !== newsletterStatus || $[40] !== variant) {
        t31 = newsletterStatus === "success" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `mt-6 flex items-center gap-3 rounded-2xl px-5 py-4 border animate-in fade-in slide-in-from-top-2 duration-300 ${variant === "dark" ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" : "text-emerald-600 bg-emerald-50 border-emerald-100"}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `h-8 w-8 rounded-full flex items-center justify-center text-white shrink-0 shadow-lg ${variant === "dark" ? "bg-emerald-500 shadow-emerald-500/10" : "bg-emerald-500 shadow-emerald-500/20"}`,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                        size: 16,
                        strokeWidth: 3
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/BlogSidebar.tsx",
                        lineNumber: 242,
                        columnNumber: 518
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                    lineNumber: 242,
                    columnNumber: 311
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-[12px] font-black text-left leading-tight",
                    children: newsletterMessage.toUpperCase()
                }, void 0, false, {
                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                    lineNumber: 242,
                    columnNumber: 559
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 242,
            columnNumber: 45
        }, this);
        $[38] = newsletterMessage;
        $[39] = newsletterStatus;
        $[40] = variant;
        $[41] = t31;
    } else {
        t31 = $[41];
    }
    let t32;
    if ($[42] !== newsletterMessage || $[43] !== newsletterStatus || $[44] !== variant) {
        t32 = newsletterStatus === "error" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `mt-6 flex items-center gap-3 rounded-2xl px-5 py-4 border animate-in fade-in slide-in-from-top-2 duration-300 ${variant === "dark" ? "text-rose-400 bg-rose-500/10 border-rose-500/20" : "text-rose-600 bg-rose-50 border-rose-100"}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `h-8 w-8 rounded-full flex items-center justify-center text-white shrink-0 shadow-lg ${variant === "dark" ? "bg-rose-500 shadow-rose-500/10" : "bg-rose-500 shadow-rose-500/20"}`,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                        size: 16,
                        strokeWidth: 3
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/BlogSidebar.tsx",
                        lineNumber: 252,
                        columnNumber: 486
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                    lineNumber: 252,
                    columnNumber: 291
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-[12px] font-black text-left leading-tight",
                    children: newsletterMessage.toUpperCase()
                }, void 0, false, {
                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                    lineNumber: 252,
                    columnNumber: 533
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 252,
            columnNumber: 43
        }, this);
        $[42] = newsletterMessage;
        $[43] = newsletterStatus;
        $[44] = variant;
        $[45] = t32;
    } else {
        t32 = $[45];
    }
    let t33;
    if ($[46] !== t14 || $[47] !== t22 || $[48] !== t30 || $[49] !== t31 || $[50] !== t32) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t14,
            children: [
                t15,
                t22,
                t30,
                t31,
                t32
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 262,
            columnNumber: 11
        }, this);
        $[46] = t14;
        $[47] = t22;
        $[48] = t30;
        $[49] = t31;
        $[50] = t32;
        $[51] = t33;
    } else {
        t33 = $[51];
    }
    let t34;
    if ($[52] !== t12 || $[53] !== t13 || $[54] !== t33) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t12,
            children: [
                t13,
                t33
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 274,
            columnNumber: 11
        }, this);
        $[52] = t12;
        $[53] = t13;
        $[54] = t33;
        $[55] = t34;
    } else {
        t34 = $[55];
    }
    let t35;
    if ($[56] !== activeTag || $[57] !== articleTags || $[58] !== onTagClick || $[59] !== tags) {
        t35 = (articleTags || tags.length > 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-[#111] rounded-[24px] p-8 border border-white/5 transition-all hover:border-white/10",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3 mb-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-1 h-6 rounded-full bg-[#99cc00]"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BlogSidebar.tsx",
                            lineNumber: 284,
                            columnNumber: 198
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                            className: "text-[15px] font-black text-white uppercase tracking-tight",
                            children: articleTags ? "Mots-cl\xE9s Article" : "Tags Populaires"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BlogSidebar.tsx",
                            lineNumber: 284,
                            columnNumber: 251
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                    lineNumber: 284,
                    columnNumber: 152
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap gap-2.5",
                    children: (()=>{
                        const clean = _BlogListingSidebarAnonymousClean;
                        const allTags = (articleTags || tags.map(_BlogListingSidebarAnonymousTagsMap)).map(clean).filter(_BlogListingSidebarAnonymousAnonymous);
                        const visibleTags = allTags.slice(0, 12);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: visibleTags.map({
                                "BlogListingSidebar[<anonymous> > visibleTags.map()]": (t_2, idx_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: {
                                            "BlogListingSidebar[<anonymous> > visibleTags.map() > <button>.onClick]": ()=>onTagClick?.(t_2)
                                        }["BlogListingSidebar[<anonymous> > visibleTags.map() > <button>.onClick]"],
                                        className: `px-4 py-2 rounded-full text-[13px] font-semibold transition-all border ${activeTag === t_2 ? "bg-[#99cc00] text-black border-[#99cc00] shadow-lg shadow-[#99cc00]/15" : "bg-white/5 text-slate-500 hover:bg-[#99cc00]/5 hover:text-[#99cc00] border-white/10 hover:border-[#99cc00]/15"}`,
                                        children: [
                                            "#",
                                            t_2
                                        ]
                                    }, idx_0, true, {
                                        fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                        lineNumber: 289,
                                        columnNumber: 86
                                    }, this)
                            }["BlogListingSidebar[<anonymous> > visibleTags.map()]"])
                        }, void 0, false);
                    })()
                }, void 0, false, {
                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                    lineNumber: 284,
                    columnNumber: 395
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 284,
            columnNumber: 47
        }, this);
        $[56] = activeTag;
        $[57] = articleTags;
        $[58] = onTagClick;
        $[59] = tags;
        $[60] = t35;
    } else {
        t35 = $[60];
    }
    let t36;
    if ($[61] !== recentPosts) {
        t36 = recentPosts.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-[#111] rounded-[24px] p-8 border border-white/5 transition-all hover:border-white/10",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                    className: "text-[15px] font-black text-white uppercase tracking-wider mb-6",
                    children: "Recent Posts"
                }, void 0, false, {
                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                    lineNumber: 304,
                    columnNumber: 142
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-5",
                    children: recentPosts.map({
                        "BlogListingSidebar[recentPosts.map()]": (post)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: `/blog/post/${post.slug}`,
                                className: "flex items-start gap-4 group",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-[72px] h-[72px] rounded-md overflow-hidden shrink-0 bg-white/5 border border-white/10",
                                        children: post.imageUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: post.imageUrl.startsWith("http") ? post.imageUrl : `${"TURBOPACK compile-time value", "http://127.0.0.1:3002"}${post.imageUrl}`,
                                            alt: post.title,
                                            className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                            lineNumber: 305,
                                            columnNumber: 276
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-slate-300 text-[18px] font-black",
                                                children: post.title.charAt(0)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                                lineNumber: 305,
                                                columnNumber: 618
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                            lineNumber: 305,
                                            columnNumber: 508
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                        lineNumber: 305,
                                        columnNumber: 154
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                className: "text-[14px] font-bold text-white leading-snug line-clamp-2 group-hover:text-[#99cc00] transition-colors",
                                                children: post.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                                lineNumber: 305,
                                                columnNumber: 748
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-1.5 block",
                                                children: formatDate(post.publishDate || post.createdAt)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                                lineNumber: 305,
                                                columnNumber: 885
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                        lineNumber: 305,
                                        columnNumber: 716
                                    }, this)
                                ]
                            }, post.id, true, {
                                fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                lineNumber: 305,
                                columnNumber: 60
                            }, this)
                    }["BlogListingSidebar[recentPosts.map()]"])
                }, void 0, false, {
                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                    lineNumber: 304,
                    columnNumber: 239
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 304,
            columnNumber: 37
        }, this);
        $[61] = recentPosts;
        $[62] = t36;
    } else {
        t36 = $[62];
    }
    let t37;
    if ($[63] !== activeTip || $[64] !== hideTip) {
        t37 = activeTip && !hideTip && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-[#111] rounded-[32px] p-9 text-white shadow-2xl relative overflow-hidden group border border-white/5",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute top-0 right-0 w-40 h-40 bg-[#99cc00] opacity-[0.06] rounded-full translate-x-[20%] -translate-y-[20%] blur-3xl group-hover:opacity-[0.12] transition-opacity"
                }, void 0, false, {
                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                    lineNumber: 314,
                    columnNumber: 157
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative z-10",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[13px] font-black uppercase tracking-[0.3em] text-[#99cc00] mb-6 block drop-shadow-[0_0_10px_rgba(153,204,0,0.3)]",
                            children: "Astuce du Moment"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BlogSidebar.tsx",
                            lineNumber: 314,
                            columnNumber: 373
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[17px] font-medium text-white/90 leading-relaxed mb-8",
                            children: activeTip.content
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BlogSidebar.tsx",
                            lineNumber: 314,
                            columnNumber: 533
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "border-t border-white/10 pt-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[14px] font-medium text-white/40",
                                children: [
                                    "Par ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#99cc00] font-bold",
                                        children: [
                                            activeTip.authorName,
                                            ","
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                        lineNumber: 314,
                                        columnNumber: 734
                                    }, this),
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-white/30",
                                        children: activeTip.authorRole
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                        lineNumber: 314,
                                        columnNumber: 812
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/BlogSidebar.tsx",
                                lineNumber: 314,
                                columnNumber: 677
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BlogSidebar.tsx",
                            lineNumber: 314,
                            columnNumber: 630
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/BlogSidebar.tsx",
                    lineNumber: 314,
                    columnNumber: 342
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 314,
            columnNumber: 36
        }, this);
        $[63] = activeTip;
        $[64] = hideTip;
        $[65] = t37;
    } else {
        t37 = $[65];
    }
    let t38;
    if ($[66] !== t10 || $[67] !== t11 || $[68] !== t34 || $[69] !== t35 || $[70] !== t36 || $[71] !== t37) {
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
            className: "w-full lg:w-[360px] shrink-0 space-y-8 lg:sticky lg:top-28",
            children: [
                t10,
                t11,
                t34,
                t35,
                t36,
                t37
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogSidebar.tsx",
            lineNumber: 323,
            columnNumber: 11
        }, this);
        $[66] = t10;
        $[67] = t11;
        $[68] = t34;
        $[69] = t35;
        $[70] = t36;
        $[71] = t37;
        $[72] = t38;
    } else {
        t38 = $[72];
    }
    return t38;
}
_s(BlogListingSidebar, "/Nbfdo+ICMBV9booigNixvzFUtE=");
_c = BlogListingSidebar;
function _BlogListingSidebarAnonymousAnonymous(t_1) {
    return t_1.length > 0;
}
function _BlogListingSidebarAnonymousTagsMap(t_0) {
    return t_0.tag;
}
function _BlogListingSidebarAnonymousClean(t) {
    return t.replace(/[\[\]"]+/g, "").trim();
}
function _BlogListingSidebarTocMap(item, idx) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: `#${item.id}`,
        className: "block py-2 text-[14px] font-bold text-slate-500 hover:text-[#99cc00] hover:translate-x-1 transition-all",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "opacity-30 mr-2",
                children: [
                    "0",
                    idx + 1,
                    "."
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/BlogSidebar.tsx",
                lineNumber: 346,
                columnNumber: 160
            }, this),
            " ",
            item.text
        ]
    }, idx, true, {
        fileName: "[project]/src/app/components/BlogSidebar.tsx",
        lineNumber: 346,
        columnNumber: 10
    }, this);
}
function _BlogListingSidebarFormatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString("fr-FR", {
        month: "long",
        day: "2-digit"
    }).toUpperCase();
}
var _c;
__turbopack_context__.k.register(_c, "BlogListingSidebar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/components/BlogSocialShare.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BlogSocialShare
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$facebook$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Facebook$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/facebook.js [app-client] (ecmascript) <export default as Facebook>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$twitter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Twitter$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/twitter.js [app-client] (ecmascript) <export default as Twitter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$linkedin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Linkedin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/linkedin.js [app-client] (ecmascript) <export default as Linkedin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-circle.js [app-client] (ecmascript) <export default as MessageCircle>");
'use client';
;
;
;
function BlogSocialShare() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "ab4e7230962f5077c2cb94ad752392df628755047edbc3aef21bdcf5db429fe0") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "ab4e7230962f5077c2cb94ad752392df628755047edbc3aef21bdcf5db429fe0";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = [
            {
                name: "WhatsApp",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"],
                href: "#",
                bg: "hover:bg-[#25D366]"
            },
            {
                name: "Facebook",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$facebook$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Facebook$3e$__["Facebook"],
                href: "#",
                bg: "hover:bg-[#1877F2]"
            },
            {
                name: "Twitter / X",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$twitter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Twitter$3e$__["Twitter"],
                href: "#",
                bg: "hover:bg-[#000000]"
            },
            {
                name: "LinkedIn",
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$linkedin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Linkedin$3e$__["Linkedin"],
                href: "#",
                bg: "hover:bg-[#0A66C2]"
            }
        ];
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const shareLinks = t0;
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-1/2 left-0 w-64 h-64 bg-[#BF1737] opacity-[0.03] rounded-full -translate-x-[40%] -translate-y-1/2 blur-3xl group-hover:opacity-[0.06] transition-opacity"
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogSocialShare.tsx",
            lineNumber: 44,
            columnNumber: 10
        }, this);
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center lg:text-left space-y-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-4xl md:text-5xl font-black text-white leading-tight uppercase tracking-tight italic",
                    children: "CET ARTICLE VOUS A ÉTÉ UTILE ?"
                }, void 0, false, {
                    fileName: "[project]/src/app/components/BlogSocialShare.tsx",
                    lineNumber: 51,
                    columnNumber: 62
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-white/30 text-[14px] font-medium tracking-tight uppercase",
                    children: "Partagez-le avec vos collègues ou laissez-nous un commentaire !"
                }, void 0, false, {
                    fileName: "[project]/src/app/components/BlogSocialShare.tsx",
                    lineNumber: 51,
                    columnNumber: 202
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogSocialShare.tsx",
            lineNumber: 51,
            columnNumber: 10
        }, this);
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    let t3;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "bg-[#0D0D0D] py-16 px-6 lg:px-10 rounded-[4rem] mx-auto max-w-[1400px] mb-20 overflow-hidden relative group",
            children: [
                t1,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12",
                    children: [
                        t2,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap justify-center items-center gap-4",
                            children: shareLinks.map(_BlogSocialShareShareLinksMap)
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/BlogSocialShare.tsx",
                            lineNumber: 58,
                            columnNumber: 240
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/BlogSocialShare.tsx",
                    lineNumber: 58,
                    columnNumber: 143
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogSocialShare.tsx",
            lineNumber: 58,
            columnNumber: 10
        }, this);
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    return t3;
}
_c = BlogSocialShare;
function _BlogSocialShareShareLinksMap(social) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: social.href,
        className: `flex items-center gap-3 px-8 py-4.5 rounded-2xl bg-white/5 border border-white/10 text-white font-black text-[12px] uppercase tracking-[0.2em] transition-all hover:-translate-y-1 hover:border-transparent ${social.bg}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(social.icon, {
                size: 18,
                strokeWidth: 2.5
            }, void 0, false, {
                fileName: "[project]/src/app/components/BlogSocialShare.tsx",
                lineNumber: 66,
                columnNumber: 281
            }, this),
            social.name
        ]
    }, social.name, true, {
        fileName: "[project]/src/app/components/BlogSocialShare.tsx",
        lineNumber: 66,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "BlogSocialShare");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/components/BlogCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BlogCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
'use client';
;
;
;
;
;
;
function BlogCard(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(66);
    if ($[0] !== "bc96f2eb5a9c0b94c8712ee71836063fc38b3290b01a5e7038dade255af75d23") {
        for(let $i = 0; $i < 66; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "bc96f2eb5a9c0b94c8712ee71836063fc38b3290b01a5e7038dade255af75d23";
    }
    const { post, priority: t1, layout: t2 } = t0;
    const priority = t1 === undefined ? false : t1;
    const layout = t2 === undefined ? "grid" : t2;
    let t3;
    if ($[1] !== post.content) {
        t3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateReadTime"])(post.content);
        $[1] = post.content;
        $[2] = t3;
    } else {
        t3 = $[2];
    }
    const readTime = t3;
    let t4;
    let t5;
    let t6;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = {
            opacity: 0,
            y: -40
        };
        t5 = {
            opacity: 1,
            y: 0
        };
        t6 = {
            once: true,
            margin: "-100px"
        };
        $[3] = t4;
        $[4] = t5;
        $[5] = t6;
    } else {
        t4 = $[3];
        t5 = $[4];
        t6 = $[5];
    }
    let t7;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = {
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
        $[6] = t7;
    } else {
        t7 = $[6];
    }
    const t8 = `/blog/post/${post.slug}`;
    const t9 = `group bg-[#111] rounded-[40px] border border-white/5 flex flex-col overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-[#99cc00]/5 hover:-translate-y-2 hover:border-[#99cc00]/10 ${layout === "list" ? "md:flex-row min-h-[340px]" : ""}`;
    const t10 = `relative overflow-hidden shrink-0 ${layout === "list" ? "w-full md:w-[420px] aspect-[1.6] md:aspect-auto" : "aspect-[1.5] w-full"}`;
    const t11 = post.imageUrl || "/placeholder-product.png";
    const t12 = priority ? "eager" : "lazy";
    let t13;
    if ($[7] !== post.title || $[8] !== t11 || $[9] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: t11,
            alt: post.title,
            className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100",
            loading: t12
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 83,
            columnNumber: 11
        }, this);
        $[7] = post.title;
        $[8] = t11;
        $[9] = t12;
        $[10] = t13;
    } else {
        t13 = $[10];
    }
    const t14 = post.category || "GUIDE";
    let t15;
    if ($[11] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "px-4 py-2 rounded-full bg-[#99cc00] text-[10px] font-black uppercase tracking-[0.15em] text-black shadow-xl whitespace-nowrap",
            children: t14
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 94,
            columnNumber: 11
        }, this);
        $[11] = t14;
        $[12] = t15;
    } else {
        t15 = $[12];
    }
    let t16;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
            size: 12,
            className: "text-[#99cc00]",
            strokeWidth: 3
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 102,
            columnNumber: 11
        }, this);
        $[13] = t16;
    } else {
        t16 = $[13];
    }
    let t17;
    if ($[14] !== readTime) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-[10px] font-black text-white uppercase tracking-wider whitespace-nowrap",
            children: [
                t16,
                readTime,
                " MIN"
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 109,
            columnNumber: 11
        }, this);
        $[14] = readTime;
        $[15] = t17;
    } else {
        t17 = $[15];
    }
    let t18;
    if ($[16] !== t15 || $[17] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-6 left-6 right-6 flex items-center justify-between gap-3 flex-wrap",
            children: [
                t15,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 117,
            columnNumber: 11
        }, this);
        $[16] = t15;
        $[17] = t17;
        $[18] = t18;
    } else {
        t18 = $[18];
    }
    let t19;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 126,
            columnNumber: 11
        }, this);
        $[19] = t19;
    } else {
        t19 = $[19];
    }
    let t20;
    if ($[20] !== t10 || $[21] !== t13 || $[22] !== t18) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t10,
            children: [
                t13,
                t18,
                t19
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 133,
            columnNumber: 11
        }, this);
        $[20] = t10;
        $[21] = t13;
        $[22] = t18;
        $[23] = t20;
    } else {
        t20 = $[23];
    }
    const t21 = `flex flex-col flex-1 ${layout === "list" ? "p-8 md:p-12 justify-center" : "p-8"}`;
    const t22 = `flex flex-wrap gap-2 mb-5 ${layout === "grid" ? "min-h-[28px]" : ""}`;
    let t23;
    if ($[24] !== post.tags) {
        t23 = post.tags && post.tags.length > 0 && post.tags.slice(0, 3).map(_BlogCardAnonymous);
        $[24] = post.tags;
        $[25] = t23;
    } else {
        t23 = $[25];
    }
    let t24;
    if ($[26] !== t22 || $[27] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t22,
            children: t23
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 153,
            columnNumber: 11
        }, this);
        $[26] = t22;
        $[27] = t23;
        $[28] = t24;
    } else {
        t24 = $[28];
    }
    const t25 = `font-black text-white leading-[1.3] uppercase tracking-tight group-hover:text-[#99cc00] transition-colors line-clamp-2 italic ${layout === "list" ? "text-[24px] md:text-[32px] mb-4" : "text-[20px] h-[52px] mb-3"}`;
    let t26;
    if ($[29] !== post.title || $[30] !== t25) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: t25,
            children: post.title
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 163,
            columnNumber: 11
        }, this);
        $[29] = post.title;
        $[30] = t25;
        $[31] = t26;
    } else {
        t26 = $[31];
    }
    const t27 = `font-medium text-slate-500 leading-relaxed line-clamp-3 overflow-hidden ${layout === "list" ? "text-[16px] mb-8 max-w-2xl" : "text-[14px] h-[69px] mb-8"}`;
    const t28 = post.excerpt || "Explorez les derni\xE8res actualit\xE9s et conseils d'experts sur la mobilit\xE9 urbaine.";
    let t29;
    if ($[32] !== t27 || $[33] !== t28) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: t27,
            children: t28
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 174,
            columnNumber: 11
        }, this);
        $[32] = t27;
        $[33] = t28;
        $[34] = t29;
    } else {
        t29 = $[34];
    }
    const t30 = `mt-auto pt-8 border-t border-white/5 flex items-center justify-between ${layout === "list" ? "w-full" : ""}`;
    const t31 = post.author || "A";
    let t32;
    if ($[35] !== t31) {
        t32 = t31.charAt(0);
        $[35] = t31;
        $[36] = t32;
    } else {
        t32 = $[36];
    }
    let t33;
    if ($[37] !== t32) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-12 h-12 rounded-full bg-[#99cc00]/10 flex items-center justify-center text-[#99cc00] font-black text-sm border border-[#99cc00]/20 uppercase",
            children: t32
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 193,
            columnNumber: 11
        }, this);
        $[37] = t32;
        $[38] = t33;
    } else {
        t33 = $[38];
    }
    const t34 = post.author || "Admin";
    let t35;
    if ($[39] !== t34) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[15px] font-black text-white uppercase tracking-tight",
            children: t34
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 202,
            columnNumber: 11
        }, this);
        $[39] = t34;
        $[40] = t35;
    } else {
        t35 = $[40];
    }
    let t36;
    if ($[41] !== post.createdAt) {
        t36 = new Date(post.createdAt).toLocaleDateString("fr-MA", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
        $[41] = post.createdAt;
        $[42] = t36;
    } else {
        t36 = $[42];
    }
    let t37;
    if ($[43] !== t36) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[12px] font-bold text-slate-500 uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded-md w-fit -ml-2",
            children: t36
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 222,
            columnNumber: 11
        }, this);
        $[43] = t36;
        $[44] = t37;
    } else {
        t37 = $[44];
    }
    let t38;
    if ($[45] !== t35 || $[46] !== t37) {
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col",
            children: [
                t35,
                t37
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 230,
            columnNumber: 11
        }, this);
        $[45] = t35;
        $[46] = t37;
        $[47] = t38;
    } else {
        t38 = $[47];
    }
    let t39;
    if ($[48] !== t33 || $[49] !== t38) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-5",
            children: [
                t33,
                t38
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 239,
            columnNumber: 11
        }, this);
        $[48] = t33;
        $[49] = t38;
        $[50] = t39;
    } else {
        t39 = $[50];
    }
    let t40;
    if ($[51] === Symbol.for("react.memo_cache_sentinel")) {
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-12 w-12 rounded-full bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-[#99cc00] group-hover:text-black transition-all transform group-hover:rotate-[-45deg] shadow-sm border border-white/10",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                size: 20,
                strokeWidth: 3
            }, void 0, false, {
                fileName: "[project]/src/app/components/BlogCard.tsx",
                lineNumber: 248,
                columnNumber: 244
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 248,
            columnNumber: 11
        }, this);
        $[51] = t40;
    } else {
        t40 = $[51];
    }
    let t41;
    if ($[52] !== t30 || $[53] !== t39) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t30,
            children: [
                t39,
                t40
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 255,
            columnNumber: 11
        }, this);
        $[52] = t30;
        $[53] = t39;
        $[54] = t41;
    } else {
        t41 = $[54];
    }
    let t42;
    if ($[55] !== t21 || $[56] !== t24 || $[57] !== t26 || $[58] !== t29 || $[59] !== t41) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t21,
            children: [
                t24,
                t26,
                t29,
                t41
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 264,
            columnNumber: 11
        }, this);
        $[55] = t21;
        $[56] = t24;
        $[57] = t26;
        $[58] = t29;
        $[59] = t41;
        $[60] = t42;
    } else {
        t42 = $[60];
    }
    let t43;
    if ($[61] !== t20 || $[62] !== t42 || $[63] !== t8 || $[64] !== t9) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            initial: t4,
            whileInView: t5,
            viewport: t6,
            transition: t7,
            className: "w-full",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: t8,
                className: t9,
                children: [
                    t20,
                    t42
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/BlogCard.tsx",
                lineNumber: 276,
                columnNumber: 102
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/components/BlogCard.tsx",
            lineNumber: 276,
            columnNumber: 11
        }, this);
        $[61] = t20;
        $[62] = t42;
        $[63] = t8;
        $[64] = t9;
        $[65] = t43;
    } else {
        t43 = $[65];
    }
    return t43;
}
_c = BlogCard;
function _BlogCardAnonymous(tag, i) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "px-3.5 py-1.5 rounded-xl bg-white/5 text-slate-500 text-[10px] font-black uppercase tracking-wider border border-white/10",
        children: [
            "#",
            tag
        ]
    }, i, true, {
        fileName: "[project]/src/app/components/BlogCard.tsx",
        lineNumber: 288,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "BlogCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/blog/post/[slug]/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BlogPostDetailsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/lib/api.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/share-2.js [app-client] (ecmascript) <export default as Share2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye.js [app-client] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$BlogTicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/BlogTicker.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$BlogSidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/BlogSidebar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$BlogSocialShare$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/BlogSocialShare.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$BlogCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/BlogCard.tsx [app-client] (ecmascript)");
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
;
function BlogPostDetailsPage({ params }) {
    _s();
    const unwrappedParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["use"])(params);
    const slug = unwrappedParams.slug;
    const [post, setPost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [relatedPosts, setRelatedPosts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const loadData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "BlogPostDetailsPage.useCallback[loadData]": async ()=>{
            if (!slug) return;
            try {
                setLoading(true);
                const data = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getPostBySlug(slug);
                setPost(data);
                const allPosts = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"].getPosts(1, 4);
                setRelatedPosts(allPosts.data.filter({
                    "BlogPostDetailsPage.useCallback[loadData]": (p)=>p.slug !== slug
                }["BlogPostDetailsPage.useCallback[loadData]"]).slice(0, 3));
            } catch (err) {
                console.error('Failed to load blog post details', err);
                setError(true);
            } finally{
                setLoading(false);
            }
        }
    }["BlogPostDetailsPage.useCallback[loadData]"], [
        slug
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BlogPostDetailsPage.useEffect": ()=>{
            loadData();
        }
    }["BlogPostDetailsPage.useEffect"], [
        loadData
    ]);
    const [toc, setToc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BlogPostDetailsPage.useEffect": ()=>{
            if (post?.content) {
                const parser = new DOMParser();
                const doc = parser.parseFromString(post.content, 'text/html');
                const headings = doc.querySelectorAll('h2, h3');
                const tocItems = Array.from(headings).map({
                    "BlogPostDetailsPage.useEffect.tocItems": (h, i)=>{
                        const id = h.id || `section-${i}`;
                        if (!h.id) h.id = id;
                        return {
                            id,
                            text: h.textContent || ''
                        };
                    }
                }["BlogPostDetailsPage.useEffect.tocItems"]);
                setToc(tocItems);
            }
        }
    }["BlogPostDetailsPage.useEffect"], [
        post
    ]);
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-[#070707] flex items-center justify-center min-h-screen",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col items-center gap-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-16 h-16 border-[4px] border-[#99cc00] border-t-transparent rounded-full animate-spin"
                    }, void 0, false, {
                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                        lineNumber: 68,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-white/40 text-[13px] font-black uppercase tracking-[0.3em] animate-pulse",
                        children: "Chargement de l'article..."
                    }, void 0, false, {
                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                        lineNumber: 69,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                lineNumber: 67,
                columnNumber: 17
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
            lineNumber: 66,
            columnNumber: 12
        }, this);
    }
    if (error || !post) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-[#070707] flex flex-col items-center justify-center min-h-screen p-6 text-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-24 w-24 rounded-full bg-white/5 flex items-center justify-center mb-8 border border-white/10 shadow-sm",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                        className: "text-white/20",
                        size: 48
                    }, void 0, false, {
                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                        lineNumber: 76,
                        columnNumber: 21
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                    lineNumber: 75,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "text-[32px] font-black text-white mb-4 uppercase tracking-tight italic",
                    children: "Article Introuvable"
                }, void 0, false, {
                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                    lineNumber: 78,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-slate-500 mb-10 max-w-sm leading-relaxed font-medium",
                    children: "L'article que vous recherchez a peut-être été déplacé ou supprimé."
                }, void 0, false, {
                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                    lineNumber: 79,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/blog",
                    className: "rounded-2xl bg-[#99cc00] px-10 py-4.5 text-[14px] font-black text-black transition-all shadow-xl shadow-[#99cc00]/20 hover:bg-[#b4f500] hover:-translate-y-1",
                    children: "RETOUR AU BLOG"
                }, void 0, false, {
                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                    lineNumber: 80,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
            lineNumber: 74,
            columnNumber: 12
        }, this);
    }
    // Author data from the post or fallback
    const postAuthor = {
        name: post.author || "Admin",
        role: "Expert Mobilité",
        bio: `${post.author || "Notre équipe"} est spécialisé dans le domaine de la mobilité urbaine et partage son expertise pour conseiller les utilisateurs de trottinettes électriques.`,
        avatar: "/author-avatar.png"
    };
    const articleTags = post.tags || [
        "Direct",
        "Nouveau",
        "Tendance"
    ];
    const readTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateReadTime"])(post.content);
    const handleTagClick = (tag)=>{
        // Navigate to the blog list page with the tag filter
        window.location.href = `/blog?tag=${encodeURIComponent(tag)}`;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex-1 flex flex-col bg-[#070707] font-sans text-white selection:bg-[#99cc00]/20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].section, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                transition: {
                    duration: 1
                },
                className: "relative min-h-[85vh] flex flex-col bg-[#0D0D0D] overflow-hidden pt-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            scale: 1.1,
                            opacity: 0
                        },
                        animate: {
                            scale: 1.05,
                            opacity: 0.4
                        },
                        transition: {
                            duration: 1.5,
                            ease: "easeOut"
                        },
                        className: "absolute inset-0 z-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: post.imageUrl || '/blog-hero-bg.png',
                                className: "w-full h-full object-cover mix-blend-luminosity grayscale opacity-60",
                                alt: ""
                            }, void 0, false, {
                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                lineNumber: 118,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent"
                            }, void 0, false, {
                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                lineNumber: 119,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"
                            }, void 0, false, {
                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                lineNumber: 120,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                        lineNumber: 108,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12 w-full flex-1 flex flex-col pt-12 pb-24",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                initial: {
                                    opacity: 0,
                                    x: -20
                                },
                                animate: {
                                    opacity: 1,
                                    x: 0
                                },
                                transition: {
                                    duration: 0.6,
                                    delay: 0.3
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/blog",
                                    className: "group flex items-center gap-3 text-white/50 hover:text-[#99cc00] transition-all w-fit mb-12",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-10 w-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#99cc00] group-hover:bg-[#99cc00] group-hover:text-black transition-all",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                                size: 16
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                lineNumber: 136,
                                                columnNumber: 31
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                            lineNumber: 135,
                                            columnNumber: 27
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[12px] font-black uppercase tracking-[0.2em]",
                                            children: "Retour au Blog"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                            lineNumber: 138,
                                            columnNumber: 27
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                    lineNumber: 134,
                                    columnNumber: 23
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                lineNumber: 124,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "max-w-4xl space-y-8 mt-auto",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            y: 30
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        transition: {
                                            duration: 0.8,
                                            delay: 0.4
                                        },
                                        className: "flex flex-wrap items-center gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "px-5 py-2 rounded-full bg-[#99cc00] text-[11px] font-black uppercase tracking-[0.2em] text-black shadow-lg",
                                                children: post.category || 'MOBILITÉ'
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                lineNumber: 153,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-[11px] font-black text-white/60 uppercase tracking-widest backdrop-blur-md",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                        size: 14,
                                                        className: "text-[#99cc00]",
                                                        strokeWidth: 3
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                        lineNumber: 157,
                                                        columnNumber: 33
                                                    }, this),
                                                    readTime,
                                                    " MIN DE LECTURE"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                lineNumber: 156,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-[11px] font-black text-white/60 uppercase tracking-widest backdrop-blur-md",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                        size: 14,
                                                        className: "text-[#99cc00]",
                                                        strokeWidth: 3
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                        lineNumber: 161,
                                                        columnNumber: 33
                                                    }, this),
                                                    "3.2K VUES"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                lineNumber: 160,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                        lineNumber: 143,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].h1, {
                                        initial: {
                                            opacity: 0,
                                            y: 30
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        transition: {
                                            duration: 0.8,
                                            delay: 0.5
                                        },
                                        className: "text-5xl md:text-7xl font-black text-white leading-tight uppercase tracking-tight italic",
                                        children: post.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                        lineNumber: 166,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].p, {
                                        initial: {
                                            opacity: 0,
                                            y: 30
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        transition: {
                                            duration: 0.8,
                                            delay: 0.6
                                        },
                                        className: "text-xl md:text-2xl font-medium text-white/50 leading-relaxed max-w-3xl font-display",
                                        children: post.excerpt || "Découvrez notre analyse complète et nos recommandations d'experts pour vous aider à choisir les meilleurs équipements."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                        lineNumber: 179,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            y: 30
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        transition: {
                                            duration: 0.8,
                                            delay: 0.7
                                        },
                                        className: "pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-8 border-t border-white/10",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "h-14 w-14 rounded-full bg-[#99cc00] text-black flex items-center justify-center text-xl font-black border-2 border-white/10 uppercase",
                                                        children: (post.author || 'A').charAt(0)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                        lineNumber: 203,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex flex-col",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-white font-black text-[16px] uppercase tracking-wide",
                                                                children: post.author || 'Admin'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                                lineNumber: 207,
                                                                columnNumber: 37
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-white/40 text-[12px] font-bold uppercase tracking-widest",
                                                                children: [
                                                                    "Expert Mobilité • ",
                                                                    new Date(post.publishDate || post.createdAt).toLocaleDateString('fr-MA', {
                                                                        day: 'numeric',
                                                                        month: 'long',
                                                                        year: 'numeric'
                                                                    })
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                                lineNumber: 208,
                                                                columnNumber: 37
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                        lineNumber: 206,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                lineNumber: 202,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "flex items-center gap-4 px-10 py-4.5 rounded-2xl bg-white/5 border border-white/10 text-white font-black text-[12px] uppercase tracking-[0.2em] transition-all hover:bg-[#99cc00] hover:text-black hover:border-transparent group",
                                                children: [
                                                    "Partager",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__["Share2"], {
                                                        size: 16,
                                                        className: "transition-transform group-hover:rotate-12",
                                                        strokeWidth: 3
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                        lineNumber: 220,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                lineNumber: 218,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                        lineNumber: 192,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                lineNumber: 142,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                        lineNumber: 123,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                lineNumber: 101,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$BlogTicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                lineNumber: 227,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "mx-auto max-w-[1400px] px-6 lg:px-12 py-20 lg:py-32",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: 0.8,
                        delay: 0.8
                    },
                    className: "flex flex-col lg:flex-row gap-20",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-12",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border-l-4 border-[#99cc00] pl-8 py-2",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[22px] md:text-[26px] font-black text-white leading-tight italic uppercase tracking-tight",
                                                children: post.excerpt || "Découvrez notre analyse complète et nos recommandations d'experts."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                lineNumber: 244,
                                                columnNumber: 33
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                            lineNumber: 243,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-8 flex items-center gap-6 text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] border-y border-white/5 py-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                            size: 14,
                                                            className: "text-[#99cc00]"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                            lineNumber: 250,
                                                            columnNumber: 37
                                                        }, this),
                                                        readTime,
                                                        " MIN DE LECTURE"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                    lineNumber: 249,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "h-4 w-px bg-white/5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                    lineNumber: 253,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                            size: 14,
                                                            className: "text-[#99cc00]"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                            lineNumber: 255,
                                                            columnNumber: 37
                                                        }, this),
                                                        "PAR ",
                                                        post.author || 'ADMIN'
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                    lineNumber: 254,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "h-4 w-px bg-white/5 hidden sm:block"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                    lineNumber: 258,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "hidden sm:block",
                                                    children: [
                                                        "PUBLIÉ LE ",
                                                        new Date(post.publishDate || post.createdAt).toLocaleDateString('fr-FR', {
                                                            day: 'numeric',
                                                            month: 'long',
                                                            year: 'numeric'
                                                        }).toUpperCase()
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                    lineNumber: 259,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                            lineNumber: 248,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                    lineNumber: 242,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                    className: "blog-content max-w-none",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        dangerouslySetInnerHTML: {
                                            __html: post.content
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                        lineNumber: 270,
                                        columnNumber: 29
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                    lineNumber: 269,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-20 pt-10 border-t border-white/5 flex items-center justify-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-4 text-slate-600",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-px w-20 bg-white/5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                lineNumber: 277,
                                                columnNumber: 33
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[12px] font-black uppercase tracking-[0.4em]",
                                                children: "Fin de l'article"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                lineNumber: 278,
                                                columnNumber: 33
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-px w-20 bg-white/5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                lineNumber: 279,
                                                columnNumber: 33
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                        lineNumber: 276,
                                        columnNumber: 29
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                    lineNumber: 275,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                            lineNumber: 240,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                            className: "lg:w-[400px] shrink-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sticky top-32 self-start space-y-8",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$BlogSidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    author: postAuthor,
                                    tags: articleTags,
                                    toc: toc,
                                    onTagClick: handleTagClick,
                                    hideTip: true,
                                    variant: "dark"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                    lineNumber: 286,
                                    columnNumber: 29
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                lineNumber: 285,
                                columnNumber: 25
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                            lineNumber: 284,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                    lineNumber: 230,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                lineNumber: 229,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$BlogSocialShare$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                lineNumber: 292,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "mx-auto max-w-[1400px] px-6 lg:px-12 pb-40",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between mb-16",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-10 h-[2.5px] bg-[#99cc00]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                lineNumber: 298,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[13px] font-black uppercase tracking-[0.3em] text-[#99cc00]",
                                                children: "VOUS POURRIEZ AIMER"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                                lineNumber: 299,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                        lineNumber: 297,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-4xl md:text-5xl font-black text-white leading-tight uppercase tracking-tight italic",
                                        children: "ARTICLES SIMILAIRES"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                        lineNumber: 301,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                lineNumber: 296,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/blog",
                                className: "hidden md:flex items-center gap-4 px-10 py-4.5 rounded-2xl border border-white/10 text-slate-500 font-black text-[12px] uppercase tracking-[0.2em] transition-all hover:bg-white/5",
                                children: "VOIR TOUT"
                            }, void 0, false, {
                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                lineNumber: 305,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                        lineNumber: 295,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10",
                        children: relatedPosts.map((rp)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$BlogCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                post: rp
                            }, rp.id, false, {
                                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                                lineNumber: 311,
                                columnNumber: 45
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                        lineNumber: 310,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
                lineNumber: 294,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/blog/post/[slug]/page.tsx",
        lineNumber: 99,
        columnNumber: 10
    }, this);
}
_s(BlogPostDetailsPage, "xMEUgLSO3cxUkmJrXCyovQtywDQ=");
_c = BlogPostDetailsPage;
var _c;
__turbopack_context__.k.register(_c, "BlogPostDetailsPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_app_64040a00._.js.map