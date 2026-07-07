import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catalogue Vélos & E-Bikes Premium | Pickalty",
  description: "Découvrez notre large gamme de vélos et E-Bikes premium au Maroc. Les meilleures marques au meilleur prix : Trek, Giant, Specialized, Scott, Cannondale et plus encore.",
  keywords: [
    "catalogue velo maroc",
    "prix velo electrique maroc",
    "marques velo electrique",
    "accessoires velo maroc",
    "pièces détachées velo maroc",
    "velo electrique adulte maroc",
    "vtt maroc",
    "city bike maroc",
    "e-bike maroc",
    "pickalty boutique velo"
  ],
};

export default function ProduitsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
