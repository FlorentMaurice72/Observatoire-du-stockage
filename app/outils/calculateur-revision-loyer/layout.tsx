import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calculateur de révision de loyer IRL / ICC — garage, box, cave",
  alternates: { canonical: "https://observatoire-du-stockage.fr/outils/calculateur-revision-loyer" },
  description:
    "Calculez le nouveau loyer après révision annuelle selon l'indice IRL ou ICC publié par l'INSEE. Outil gratuit pour propriétaires de garages, box et caves.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
