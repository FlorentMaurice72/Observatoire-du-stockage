import type { Metadata } from "next";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import NewsletterBlock from "@/components/ui/NewsletterBlock";

export const metadata: Metadata = {
  title: "Outils pour investisseurs et exploitants — calculateurs, checklists, guides",
  alternates: { canonical: "https://observatoire-du-stockage.fr/outils" },
  description:
    "Calculateurs, checklists, modèles et guides pratiques pour analyser et gérer des espaces de stockage en France.",
};

const outils: { icon: string; title: string; description: string; features: string[]; status: string; href?: string; badge?: string; highlight?: boolean }[] = [
  {
    icon: "⚙️",
    title: "GestionPark",
    description:
      "Application de gestion de boxes en location : tableau de bord multi-biens, import CSV bancaire, suivi des paiements, quittances automatiques et rentabilité par bien. L'outil que nous utilisons et recommandons.",
    features: ["Tableau de bord & KPIs", "Import CSV bancaire", "Quittances PDF automatiques"],
    status: "Disponible",
    href: "/outils/gestion-locative",
    badge: "Notre application",
    highlight: true,
  },
  {
    icon: "🧮",
    title: "Calculateur de rentabilité",
    description:
      "Estimez la rentabilité brute et nette d'un espace de stockage en intégrant le prix d'achat, les loyers observés, les charges, la vacance et la fiscalité.",
    features: ["Rentabilité brute et nette", "Simulation de vacance", "Impact fiscal estimé"],
    status: "Disponible",
    href: "/outils/calculateur-rentabilite",
  },
  {
    icon: "✅",
    title: "Checklist d'acquisition",
    description:
      "Une liste structurée des points à vérifier avant d'acquérir un espace de stockage : état du bien, situation locative, documents à réclamer, questions à poser.",
    features: ["Points techniques à vérifier", "Documents à demander", "Questions clés au vendeur"],
    status: "Disponible",
    href: "/outils/checklist-acquisition",
  },
  {
    icon: "📊",
    title: "Modèle de suivi locatif",
    description:
      "Un tableau de bord pour suivre vos baux, loyers, taux d'occupation et dépenses par bien ou par lot.",
    features: ["Suivi des baux et échéances", "Tableau de taux d'occupation", "Synthèse des flux"],
    status: "Disponible",
    href: "/outils/suivi-locatif",
  },
  {
    icon: "📐",
    title: "Guide d'analyse d'un projet",
    description:
      "Un guide structuré pour analyser méthodiquement un projet d'acquisition : localisation, demande locative, prix, charges, risques.",
    features: ["Grille d'analyse", "Méthodologie structurée", "Points de vigilance"],
    status: "Disponible",
    href: "/outils/guide-analyse-projet",
  },
  {
    icon: "📋",
    title: "Modèle de contrat commenté",
    description:
      "Une trame de contrat de location avec annotations sur les clauses essentielles et les points à adapter selon le contexte.",
    features: ["Clauses essentielles annotées", "Points de vigilance", "À adapter par un professionnel"],
    status: "Disponible",
    href: "/outils/modele-contrat-commente",
  },
  {
    icon: "🗺️",
    title: "Carte des analyses locales",
    description:
      "Une carte interactive pour accéder aux analyses de marché par ville et département, avec indicateurs de dynamisme locatif.",
    features: ["Analyses par géographie", "Indicateurs locaux", "Données comparatives"],
    status: "Disponible",
    href: "/outils/carte-analyses-locales",
  },
  {
    icon: "📈",
    title: "Révision de loyer IRL / ICC",
    description:
      "Calculez le nouveau loyer après révision annuelle selon l'indice IRL ou ICC publié par l'INSEE. Renseignez le loyer actuel et les deux valeurs d'indice.",
    features: ["IRL et ICC", "Calcul instantané", "Résultat imprimable"],
    status: "Disponible",
    href: "/outils/calculateur-revision-loyer",
  },
  {
    icon: "🧾",
    title: "Micro-foncier vs régime réel",
    description:
      "Comparez les deux régimes fiscaux pour vos revenus locatifs de garages, box et caves. Simulez l'imposition selon votre TMI et vos charges réelles.",
    features: ["Comparaison instantanée", "Déficit foncier pris en compte", "Résultat imprimable"],
    status: "Disponible",
    href: "/outils/simulateur-fiscalite",
  },
  {
    icon: "📄",
    title: "Générateur de bail",
    description:
      "Générez un contrat de location personnalisé pour un garage, box ou cave. Renseignez les parties, le bien, le loyer et les conditions, puis imprimez ou exportez en PDF.",
    features: ["Personnalisation complète", "Aperçu en temps réel", "Impression / export PDF"],
    status: "Disponible",
    href: "/outils/generateur-bail",
  },
  {
    icon: "🔍",
    title: "État des lieux",
    description:
      "Créez une fiche d'état des lieux d'entrée ou de sortie pour un espace de stockage. Évaluez chaque élément et générez un document imprimable signable.",
    features: ["Entrée et sortie", "Grille par section", "Document imprimable"],
    status: "Disponible",
    href: "/outils/etat-des-lieux",
  },
];

export default function OutilsPage() {
  return (
    <>
      <section className="bg-white border-b border-slate-100 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Outils"
            title="Ressources pratiques pour investisseurs et exploitants"
            description="Des outils concrets pour analyser des projets, suivre son exploitation et prendre des décisions éclairées."
          />
        </div>
      </section>

      {/* Outils */}
      <section className="bg-[#f8f9fa] py-12 md:py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {outils.map((outil) => {
              const card = (
                <div key={outil.title} className={`rounded-xl border shadow-sm p-6 h-full transition-all ${outil.highlight ? "bg-[#f0f4ff] border-[#1e3a5f] shadow-md ring-1 ring-[#1e3a5f]/10" : outil.href ? "bg-white border-slate-200 hover:border-blue-200 hover:shadow-md" : "bg-white border-slate-100"}`}>
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{outil.icon}</span>
                    <div className="flex items-center gap-2">
                      {outil.badge && (
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full border bg-indigo-50 text-indigo-700 border-indigo-100">
                          {outil.badge}
                        </span>
                      )}
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
                        outil.status === "Disponible"
                          ? "bg-green-50 text-green-700 border-green-100"
                          : outil.status === "En développement"
                          ? "bg-blue-50 text-blue-700 border-blue-100"
                          : "bg-slate-100 text-slate-500 border-slate-200"
                      }`}>
                        {outil.status}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-bold text-[#1a1a2e] text-base mb-2">{outil.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{outil.description}</p>
                  <ul className="space-y-1.5">
                    {outil.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="w-4 h-4 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">·</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  {outil.href && (
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <span className="text-xs font-semibold text-blue-700 flex items-center gap-1">
                        Accéder à l'outil
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  )}
                </div>
              );
              return outil.href ? (
                <Link key={outil.title} href={outil.href}>{card}</Link>
              ) : (
                <div key={outil.title}>{card}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA newsletter */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-xl font-bold text-[#1a1a2e] mb-3">Restez informé des mises à jour</h2>
          <p className="text-slate-600 text-sm leading-relaxed mb-6">
            Inscrivez-vous à la newsletter pour être informé dès qu'une nouvelle ressource ou mise à jour est disponible.
          </p>
          <Link
            href="/newsletter"
            className="inline-flex items-center gap-2 bg-[#1e3a5f] text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-[#162d4a] transition-colors"
          >
            S'inscrire à la newsletter
          </Link>
        </div>
      </section>

      <NewsletterBlock />
    </>
  );
}
