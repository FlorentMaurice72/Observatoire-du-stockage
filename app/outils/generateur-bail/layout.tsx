import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Générateur de bail de location — espace de stockage, garage, box",
  alternates: { canonical: "https://observatoire-du-stockage.fr/outils/generateur-bail" },
  description:
    "Générez un contrat de location d'espace de stockage, garage ou box à personnaliser et imprimer. Modèle indicatif à adapter avec un professionnel.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
