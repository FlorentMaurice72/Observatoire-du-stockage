import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Simulateur micro-foncier vs régime réel — location garage, box, cave",
  alternates: { canonical: "https://observatoire-du-stockage.fr/outils/simulateur-fiscalite" },
  description:
    "Comparez l'imposition en micro-foncier et en régime réel pour vos revenus locatifs de garages, box et caves. Simulateur gratuit, résultat instantané.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
