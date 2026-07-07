'use client';

import { usePathname } from 'next/navigation';
import { Suspense } from 'react';
import Header from './Header';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileBottomNav from './MobileBottomNav';

export default function PublicShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isHome = pathname === '/';
    const shouldHideShell = pathname?.startsWith('/admin') || pathname?.startsWith('/portal');

    return (
        <div className="flex flex-col min-h-screen bg-[#f6f6f6] print:bg-white text-slate-800">
            {!shouldHideShell && (
                <Suspense fallback={<div className="h-20 bg-[#f6f6f6] animate-pulse" />}>
                    <Header />
                </Suspense>
            )}
            {!shouldHideShell && (
                <Suspense fallback={<div className="h-10 bg-[#f6f6f6] animate-pulse" />}>
                    <Navbar />
                </Suspense>
            )}
            <main className="flex-grow pb-16 lg:pb-0 print:pb-0">
                {children}
            </main>
            {!shouldHideShell && (
                <Suspense fallback={<div className="h-40 bg-[#f6f6f6] animate-pulse" />}>
                    <Footer />
                </Suspense>
            )}
            {!shouldHideShell && <MobileBottomNav />}
        </div>
    );
}
