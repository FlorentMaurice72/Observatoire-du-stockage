import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Générateur d'état des lieux — espace de stockage, garage, box",
  alternates: { canonical: "https://observatoire-du-stockage.fr/outils/etat-des-lieux" },
  description:
    "Créez une fiche d'état des lieux d'entrée ou de sortie pour un garage, box ou espace de stockage. Document imprimable, à adapter selon le bien.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
