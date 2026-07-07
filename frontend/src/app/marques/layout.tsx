import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nos Marques Premium | Pickalty",
  description: "Explorez les meilleures marques de vélos et E-Bikes disponibles chez Pickalty. Trek, Giant, Specialized, Scott, Cannondale, Cube, Orbea et bien d'autres.",
  keywords: [
    "marques velo maroc",
    "trek maroc",
    "giant maroc",
    "specialized maroc",
    "scott maroc",
    "cannondale maroc",
    "cube maroc",
    "orbea maroc",
    "meilleure marque velo electrique maroc",
    "pickalty marques"
  ],
};

export default function MarquesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
