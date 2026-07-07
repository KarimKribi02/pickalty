import { Metadata } from "next";

export const metadata: Metadata = {
  title: "À Propos de Pickalty | Premium Bikes & E-Bikes Maroc",
  description: "Découvrez Pickalty, votre expert en vélos et E-Bikes premium au Maroc. Showroom, service technique certifié et passion pour le cyclisme et la mobilité durable.",
  keywords: [
    "expert velo maroc",
    "boutique velo electrique maroc",
    "showroom pickalty",
    "histoire pickalty",
    "service après-vente velo maroc",
    "mobilité durable maroc",
    "pickalty bikes"
  ],
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
