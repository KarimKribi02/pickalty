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
    default: "MOL Trottinette – Vente & Réparation Trottinette Électrique au Maroc",
    template: "%s | MOL Trottinette",
  },

  description:
    "MOL Trottinette : Le spécialiste de la trottinette électrique au Maroc. Vente, entretien et réparation de marques premium : Dualtron, Ducati, Ecoxtream, Urban Glide, OKAI. Livraison express à Marrakech et partout au Maroc.",

  keywords: [
    // Marrakech / Local
    "trottinette électrique marrakech",
    "magasin trottinette marrakech",
    "réparation trottinette marrakech",
    "vente trottinette marrakech",
    "mol trottinette marrakech",
    "showroom trottinette marrakech",
    "entretien trottinette marrakech",
    // marques
    "dualtron",
    "ducati trottinette",
    "ecoxtream",
    "evoscoot",
    "hezzo",
    "joyor",
    "kukirin",
    "max wheel",
    "okai",
    "rock-i",
    "urban glide",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "MOL Trottinette",
              "image": "https://moltrottinette.ma/icon.png",
              "@id": "https://moltrottinette.ma",
              "url": "https://moltrottinette.ma",
              "telephone": "+212600000000",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Marrakech, Maroc",
                "addressLocality": "Marrakech",
                "postalCode": "40000",
                "addressCountry": "MA"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 31.6295,
                "longitude": -7.9811
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "09:00",
                "closes": "19:00"
              },
              "sameAs": [
                "https://www.facebook.com/moltrottinette",
                "https://www.instagram.com/moltrottinette"
              ]
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "url": "https://moltrottinette.ma",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://moltrottinette.ma/produits?search={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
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