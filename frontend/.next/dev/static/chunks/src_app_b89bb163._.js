(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/app/components/auth/ProtectedRoute.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProtectedRoute
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/context/AuthContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function ProtectedRoute(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(11);
    if ($[0] !== "c41074e94b2f3b5538c2aab331a25fb8159ecf29b50c721a0899f3f4ab0a68af") {
        for(let $i = 0; $i < 11; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c41074e94b2f3b5538c2aab331a25fb8159ecf29b50c721a0899f3f4ab0a68af";
    }
    const { children, allowedRoles } = t0;
    const { user, loading, isAuthenticated } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    let t1;
    let t2;
    if ($[1] !== allowedRoles || $[2] !== isAuthenticated || $[3] !== loading || $[4] !== router || $[5] !== user) {
        t1 = ({
            "ProtectedRoute[useEffect()]": ()=>{
                if (!loading) {
                    if (!isAuthenticated) {
                        router.push("/auth/login");
                    } else {
                        if (allowedRoles && user && !allowedRoles.includes(user.role)) {
                            router.push("/");
                        }
                    }
                }
            }
        })["ProtectedRoute[useEffect()]"];
        t2 = [
            loading,
            isAuthenticated,
            user,
            allowedRoles,
            router
        ];
        $[1] = allowedRoles;
        $[2] = isAuthenticated;
        $[3] = loading;
        $[4] = router;
        $[5] = user;
        $[6] = t1;
        $[7] = t2;
    } else {
        t1 = $[6];
        t2 = $[7];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    if (loading) {
        let t3;
        if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
            t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-h-screen flex items-center justify-center bg-[#070707]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-12 h-12 border-4 border-[#99cc00]/20 border-t-[#99cc00] rounded-full animate-spin"
                }, void 0, false, {
                    fileName: "[project]/src/app/components/auth/ProtectedRoute.tsx",
                    lineNumber: 61,
                    columnNumber: 88
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/components/auth/ProtectedRoute.tsx",
                lineNumber: 61,
                columnNumber: 12
            }, this);
            $[8] = t3;
        } else {
            t3 = $[8];
        }
        return t3;
    }
    if (!isAuthenticated || allowedRoles && user && !allowedRoles.includes(user.role)) {
        return null;
    }
    let t3;
    if ($[9] !== children) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: children
        }, void 0, false);
        $[9] = children;
        $[10] = t3;
    } else {
        t3 = $[10];
    }
    return t3;
}
_s(ProtectedRoute, "qVvXt4rMXLuGcPO+Vzc/w99FV3M=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = ProtectedRoute;
var _c;
__turbopack_context__.k.register(_c, "ProtectedRoute");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/admin/layout.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminLayout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/context/AuthContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$SettingsContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/context/SettingsContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$auth$2f$ProtectedRoute$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/auth/ProtectedRoute.tsx [app-client] (ecmascript)");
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
const navItems = [
    {
        label: 'Dashboard',
        href: '/admin',
        icon: 'dashboard',
        roles: [
            'super_admin',
            'admin',
            'manager'
        ]
    },
    {
        label: 'Products',
        href: '/admin/products',
        icon: 'inventory_2',
        roles: [
            'super_admin',
            'admin',
            'manager'
        ]
    },
    {
        label: 'Categories',
        href: '/admin/categories',
        icon: 'category',
        roles: [
            'super_admin',
            'manager'
        ]
    },
    {
        label: 'Orders',
        href: '/admin/orders',
        icon: 'shopping_cart',
        roles: [
            'super_admin',
            'admin',
            'manager'
        ]
    },
    {
        label: 'Inventory',
        href: '/admin/inventory',
        icon: 'inventory',
        roles: [
            'super_admin',
            'admin',
            'manager'
        ]
    },
    {
        label: 'Users',
        href: '/admin/users',
        icon: 'group',
        roles: [
            'super_admin'
        ]
    },
    {
        label: 'Blog',
        href: '/admin/blog',
        icon: 'article',
        roles: [
            'super_admin',
            'admin'
        ]
    },
    {
        label: 'Marques',
        href: '/admin/brands',
        icon: 'verified',
        roles: [
            'super_admin',
            'admin',
            'manager'
        ]
    },
    {
        label: 'Avis Clients',
        href: '/admin/reviews',
        icon: 'reviews',
        roles: [
            'super_admin',
            'admin'
        ]
    },
    {
        label: 'Témoignages',
        href: '/admin/testimonials',
        icon: 'format_quote',
        roles: [
            'super_admin',
            'admin'
        ]
    },
    {
        label: 'Messages',
        href: '/admin/messages',
        icon: 'mail',
        roles: [
            'super_admin',
            'admin'
        ]
    },
    {
        label: 'Analytics',
        href: '/admin/analytics',
        icon: 'analytics',
        roles: [
            'super_admin'
        ]
    },
    {
        label: 'Settings',
        href: '/admin/settings',
        icon: 'settings',
        roles: [
            'super_admin'
        ]
    }
];
function AdminLayout(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(70);
    if ($[0] !== "096c52183b0f2636ef09e6352d5b88cc5241bda8b77b4266267ab652e97eb398") {
        for(let $i = 0; $i < 70; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "096c52183b0f2636ef09e6352d5b88cc5241bda8b77b4266267ab652e97eb398";
    }
    const { children } = t0;
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const { user, logout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])();
    const { settings } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$SettingsContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSettings"])();
    let t1;
    if ($[1] !== user) {
        t1 = user?.fullName ? user.fullName.split(" ").map(_AdminLayoutAnonymous).join("").toUpperCase() : "AD";
        $[1] = user;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const initials = t1;
    let t2;
    if ($[3] !== pathname) {
        t2 = [
            pathname
        ];
        $[3] = pathname;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(_AdminLayoutUseEffect, t2);
    let T0;
    let t10;
    let t3;
    let t4;
    let t5;
    let t6;
    let t7;
    let t8;
    let t9;
    if ($[5] !== pathname || $[6] !== settings?.logoUrl || $[7] !== settings?.storeName || $[8] !== user) {
        let t11;
        if ($[18] !== user) {
            t11 = ({
                "AdminLayout[navItems.filter()]": (item)=>user && item.roles.includes(user.role)
            })["AdminLayout[navItems.filter()]"];
            $[18] = user;
            $[19] = t11;
        } else {
            t11 = $[19];
        }
        const filteredNavItems = navItems.filter(t11);
        T0 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$auth$2f$ProtectedRoute$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
        if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
            t10 = [
                "super_admin",
                "admin",
                "manager"
            ];
            $[20] = t10;
        } else {
            t10 = $[20];
        }
        t8 = "light bg-[#F8FAFC] text-slate-900 antialiased min-h-screen";
        let t12;
        if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
            t12 = {
                "--primary": "#BF1737"
            };
            $[21] = t12;
        } else {
            t12 = $[21];
        }
        t9 = t12;
        t7 = "flex h-screen overflow-hidden";
        t5 = "w-64 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col h-full z-30";
        let t13;
        if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
            t13 = {
                width: 130,
                height: 52
            };
            $[22] = t13;
        } else {
            t13 = $[22];
        }
        const t14 = settings?.logoUrl || "/mol.jpeg";
        const t15 = settings?.storeName || "MOL Droguerie Admin";
        let t16;
        if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
            t16 = {
                mixBlendMode: "multiply"
            };
            $[23] = t16;
        } else {
            t16 = $[23];
        }
        let t17;
        if ($[24] !== t14 || $[25] !== t15) {
            t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: "/admin",
                className: "flex items-center gap-3 group",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative shrink-0",
                    style: t13,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: t14,
                        alt: t15,
                        className: "w-full h-full object-contain",
                        style: t16
                    }, void 0, false, {
                        fileName: "[project]/src/app/admin/layout.tsx",
                        lineNumber: 179,
                        columnNumber: 122
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/admin/layout.tsx",
                    lineNumber: 179,
                    columnNumber: 75
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/admin/layout.tsx",
                lineNumber: 179,
                columnNumber: 13
            }, this);
            $[24] = t14;
            $[25] = t15;
            $[26] = t17;
        } else {
            t17 = $[26];
        }
        let t18;
        if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
            t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-slate-500 text-xs font-medium mt-1 pl-1",
                children: "Management Portal"
            }, void 0, false, {
                fileName: "[project]/src/app/admin/layout.tsx",
                lineNumber: 188,
                columnNumber: 13
            }, this);
            $[27] = t18;
        } else {
            t18 = $[27];
        }
        if ($[28] !== t17) {
            t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-6 border-b border-slate-100",
                children: [
                    t17,
                    t18
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/admin/layout.tsx",
                lineNumber: 194,
                columnNumber: 12
            }, this);
            $[28] = t17;
            $[29] = t6;
        } else {
            t6 = $[29];
        }
        t3 = "flex-1 px-4 space-y-1 overflow-y-auto no-scrollbar py-2";
        let t19;
        if ($[30] !== pathname) {
            t19 = ({
                "AdminLayout[filteredNavItems.map()]": (item_0)=>{
                    const isActive = pathname === item_0.href;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: item_0.href,
                        className: `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${isActive ? "bg-primary/10 text-primary" : "text-slate-600 hover:bg-slate-50 hover:text-primary"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `material-symbols-outlined text-[22px] transition-colors ${isActive ? "fill-1" : "group-hover:text-primary"}`,
                                children: item_0.icon
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/layout.tsx",
                                lineNumber: 206,
                                columnNumber: 255
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `text-sm ${isActive ? "font-bold" : "font-medium"}`,
                                children: item_0.label
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/layout.tsx",
                                lineNumber: 206,
                                columnNumber: 403
                            }, this),
                            isActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(191,23,55,0.4)]"
                            }, void 0, false, {
                                fileName: "[project]/src/app/admin/layout.tsx",
                                lineNumber: 206,
                                columnNumber: 507
                            }, this)
                        ]
                    }, item_0.href, true, {
                        fileName: "[project]/src/app/admin/layout.tsx",
                        lineNumber: 206,
                        columnNumber: 18
                    }, this);
                }
            })["AdminLayout[filteredNavItems.map()]"];
            $[30] = pathname;
            $[31] = t19;
        } else {
            t19 = $[31];
        }
        t4 = filteredNavItems.map(t19);
        $[5] = pathname;
        $[6] = settings?.logoUrl;
        $[7] = settings?.storeName;
        $[8] = user;
        $[9] = T0;
        $[10] = t10;
        $[11] = t3;
        $[12] = t4;
        $[13] = t5;
        $[14] = t6;
        $[15] = t7;
        $[16] = t8;
        $[17] = t9;
    } else {
        T0 = $[9];
        t10 = $[10];
        t3 = $[11];
        t4 = $[12];
        t5 = $[13];
        t6 = $[14];
        t7 = $[15];
        t8 = $[16];
        t9 = $[17];
    }
    let t11;
    if ($[32] !== t3 || $[33] !== t4) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            className: t3,
            children: t4
        }, void 0, false, {
            fileName: "[project]/src/app/admin/layout.tsx",
            lineNumber: 241,
            columnNumber: 11
        }, this);
        $[32] = t3;
        $[33] = t4;
        $[34] = t11;
    } else {
        t11 = $[34];
    }
    let t12;
    if ($[35] !== initials) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "size-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs uppercase",
            children: initials
        }, void 0, false, {
            fileName: "[project]/src/app/admin/layout.tsx",
            lineNumber: 250,
            columnNumber: 11
        }, this);
        $[35] = initials;
        $[36] = t12;
    } else {
        t12 = $[36];
    }
    const t13 = user?.fullName || "Admin User";
    let t14;
    if ($[37] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs font-bold text-slate-900 truncate",
            children: t13
        }, void 0, false, {
            fileName: "[project]/src/app/admin/layout.tsx",
            lineNumber: 259,
            columnNumber: 11
        }, this);
        $[37] = t13;
        $[38] = t14;
    } else {
        t14 = $[38];
    }
    const t15 = user?.role || "manager";
    let t16;
    if ($[39] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[10px] text-slate-500 truncate lowercase",
            children: t15
        }, void 0, false, {
            fileName: "[project]/src/app/admin/layout.tsx",
            lineNumber: 268,
            columnNumber: 11
        }, this);
        $[39] = t15;
        $[40] = t16;
    } else {
        t16 = $[40];
    }
    let t17;
    if ($[41] !== t14 || $[42] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col overflow-hidden max-w-[100px]",
            children: [
                t14,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/admin/layout.tsx",
            lineNumber: 276,
            columnNumber: 11
        }, this);
        $[41] = t14;
        $[42] = t16;
        $[43] = t17;
    } else {
        t17 = $[43];
    }
    let t18;
    if ($[44] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "material-symbols-outlined text-[18px]",
            children: "logout"
        }, void 0, false, {
            fileName: "[project]/src/app/admin/layout.tsx",
            lineNumber: 285,
            columnNumber: 11
        }, this);
        $[44] = t18;
    } else {
        t18 = $[44];
    }
    let t19;
    if ($[45] !== logout) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: logout,
            className: "ml-auto text-slate-400 hover:text-red-500 transition-colors",
            title: "Se d\xE9connecter",
            children: t18
        }, void 0, false, {
            fileName: "[project]/src/app/admin/layout.tsx",
            lineNumber: 292,
            columnNumber: 11
        }, this);
        $[45] = logout;
        $[46] = t19;
    } else {
        t19 = $[46];
    }
    let t20;
    if ($[47] !== t12 || $[48] !== t17 || $[49] !== t19) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-4 mt-auto border-t border-slate-100",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-slate-50 rounded-xl p-3 flex items-center gap-3",
                children: [
                    t12,
                    t17,
                    t19
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/admin/layout.tsx",
                lineNumber: 300,
                columnNumber: 66
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/admin/layout.tsx",
            lineNumber: 300,
            columnNumber: 11
        }, this);
        $[47] = t12;
        $[48] = t17;
        $[49] = t19;
        $[50] = t20;
    } else {
        t20 = $[50];
    }
    let t21;
    if ($[51] !== t11 || $[52] !== t20 || $[53] !== t5 || $[54] !== t6) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
            className: t5,
            children: [
                t6,
                t11,
                t20
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/admin/layout.tsx",
            lineNumber: 310,
            columnNumber: 11
        }, this);
        $[51] = t11;
        $[52] = t20;
        $[53] = t5;
        $[54] = t6;
        $[55] = t21;
    } else {
        t21 = $[55];
    }
    let t22;
    if ($[56] !== children) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1 flex flex-col min-w-0 overflow-hidden relative",
            children: children
        }, void 0, false, {
            fileName: "[project]/src/app/admin/layout.tsx",
            lineNumber: 321,
            columnNumber: 11
        }, this);
        $[56] = children;
        $[57] = t22;
    } else {
        t22 = $[57];
    }
    let t23;
    if ($[58] !== t21 || $[59] !== t22 || $[60] !== t7) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t7,
            children: [
                t21,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/admin/layout.tsx",
            lineNumber: 329,
            columnNumber: 11
        }, this);
        $[58] = t21;
        $[59] = t22;
        $[60] = t7;
        $[61] = t23;
    } else {
        t23 = $[61];
    }
    let t24;
    if ($[62] !== t23 || $[63] !== t8 || $[64] !== t9) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t8,
            style: t9,
            children: t23
        }, void 0, false, {
            fileName: "[project]/src/app/admin/layout.tsx",
            lineNumber: 339,
            columnNumber: 11
        }, this);
        $[62] = t23;
        $[63] = t8;
        $[64] = t9;
        $[65] = t24;
    } else {
        t24 = $[65];
    }
    let t25;
    if ($[66] !== T0 || $[67] !== t10 || $[68] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(T0, {
            allowedRoles: t10,
            children: t24
        }, void 0, false, {
            fileName: "[project]/src/app/admin/layout.tsx",
            lineNumber: 349,
            columnNumber: 11
        }, this);
        $[66] = T0;
        $[67] = t10;
        $[68] = t24;
        $[69] = t25;
    } else {
        t25 = $[69];
    }
    return t25;
}
_s(AdminLayout, "qD6CrPgVl0WQ+M6db6zGM75tGP0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$context$2f$SettingsContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSettings"]
    ];
});
_c = AdminLayout;
function _AdminLayoutUseEffect() {
    document.documentElement.classList.add("light");
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
}
function _AdminLayoutAnonymous(n) {
    return n[0];
}
var _c;
__turbopack_context__.k.register(_c, "AdminLayout");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_app_b89bb163._.js.map