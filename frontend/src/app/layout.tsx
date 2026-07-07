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
  metadataBase: new URL("https://pickalty.ma"),

  title: {
    default: "Pickalty – Vente de Vélos & Vélos Électriques Premium au Maroc",
    template: "%s | Pickalty",
  },

  description:
    "Pickalty : Le spécialiste du vélo et vélo électrique premium au Maroc. Vente, accessoires, pièces détachées et entretien de marques mondiales : Trek, Giant, Specialized, Cannondale, Cube. Livraison rapide partout au Maroc.",

  keywords: [
    "vélo électrique maroc",
    "vélo électrique casablanca",
    "vélos électriques maroc",
    "achat vélo maroc",
    "vtt maroc",
    "vélo de ville maroc",
    "vélo pliant maroc",
    "accessoires cyclisme maroc",
    "pickalty",
    "trek maroc",
    "giant maroc",
    "specialized maroc",
    "cube maroc",
    "cannondale maroc",
    "orbea maroc",
    "pièces détachées vélo maroc"
  ],

  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: "https://pickalty.ma",
    siteName: "Pickalty",
    title: "Pickalty",
    description:
      "Large choix de vélos et vélos électriques premium au Maroc. Trek, Giant, Specialized, Cannondale, Cube. Livraison rapide.",
    images: [
      {
        url: "/og-image.jpg", // 1200×630px
        width: 1200,
        height: 630,
        alt: "Pickalty",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Pickalty",
    description: "Large choix de vélos et vélos électriques premium au Maroc.",
    images: ["/og-image.jpg"],
  },

  alternates: {
    canonical: "https://pickalty.ma",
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
                  document.documentElement.classList.add('light');
                  document.documentElement.classList.remove('dark');
                  localStorage.setItem('theme', 'light');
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
              "name": "Pickalty",
              "image": "https://pickalty.ma/icon.png",
              "@id": "https://pickalty.ma",
              "url": "https://pickalty.ma",
              "telephone": "+212612345678",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Rue de la Technologie, Casablanca, Maroc",
                "addressLocality": "Casablanca",
                "postalCode": "20000",
                "addressCountry": "MA"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 33.5731,
                "longitude": -7.5898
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
                "closes": "20:00"
              },
              "sameAs": [
                "https://www.facebook.com/pickalty",
                "https://www.instagram.com/pickalty"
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
              "url": "https://pickalty.ma",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://pickalty.ma/produits?search={search_term_string}",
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