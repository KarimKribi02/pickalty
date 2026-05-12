import type { Metadata } from "next";
import "./globals.css";

import { Inter } from "next/font/google";
import { ThemeProvider } from "./components/ThemeProvider";
import PublicShell from "./components/PublicShell";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { CompareProvider } from "./context/CompareContext";
import { SettingsProvider } from "./context/SettingsContext";
import { AuthProvider } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";
import NotificationOverlay from "./components/NotificationOverlay";
import ScrollToTop from "./components/ScrollToTop";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://moltrottinette.com"),

  title: {
    default: "MOL Trottinette – Trottinette Électrique au Maroc",
    template: "%s | MOL Trottinette",
  },

  description:
    "Achetez votre trottinette électrique au Maroc chez MOL Trottinette. Dualtron, Ducati, Ecoxtream, Urban Glide, OKAI et plus. Livraison rapide partout au Maroc.",

  keywords: [
    // general
    "trottinette électrique maroc",
    "mol trottinette",
    "achat trottinette maroc",
    "trottinette électrique prix maroc",
    "trottinette livraison maroc",
    // marques
    "dualtron maroc",
    "ducati trottinette maroc",
    "ecoxtream maroc",
    "evoscoot maroc",
    "hezzo maroc",
    "joyor maroc",
    "kukirin maroc",
    "max wheel maroc",
    "okai maroc",
    "rock-i maroc",
    "urban glide maroc",
  ],

  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: "https://moltrottinette.com",
    siteName: "MOL Trottinette",
    title: "MOL Trottinette – Trottinette Électrique au Maroc",
    description:
      "Large choix de trottinettes électriques au Maroc. Dualtron, Teverun, Kaabo. Livraison rapide.",
    images: [
      {
        url: "/og-image.jpg", // 1200×630px — zidha f /public
        width: 1200,
        height: 630,
        alt: "MOL Trottinette – Trottinettes électriques au Maroc",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "MOL Trottinette – Trottinette Électrique au Maroc",
    description: "Large choix de trottinettes électriques au Maroc.",
    images: ["/og-image.jpg"],
  },

  alternates: {
    canonical: "https://moltrottinette.com",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme before React hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var theme = saved === 'dark' || saved === 'light' ? saved : (prefersDark ? 'dark' : 'light');
                  document.documentElement.classList.add(theme);
                } catch(e) {}
              })();
            `,
          }}
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.variable} antialiased`} suppressHydrationWarning>
        <ThemeProvider>
          <NotificationProvider>
            <SettingsProvider>
              <AuthProvider>
                <WishlistProvider>
                  <CompareProvider>
                    <CartProvider>
                      <PublicShell>{children}</PublicShell>
                      <NotificationOverlay />
                      <ScrollToTop />
                    </CartProvider>
                  </CompareProvider>
                </WishlistProvider>
              </AuthProvider>
            </SettingsProvider>
          </NotificationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}