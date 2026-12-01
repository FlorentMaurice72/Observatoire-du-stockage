"use client";

import { useState, useMemo } from "react";

type Indice = "IRL" | "ICC";

export default function CalculateurRevisionLoyerPage() {
  const [loyer, setLoyer] = useState("");
  const [indice, setIndice] = useState<Indice>("IRL");
  const [ancienIndice, setAncienIndice] = useState("");
  const [nouveauIndice, setNouveauIndice] = useState("");

  const result = useMemo(() => {
    const l = parseFloat(loyer.replace(",", "."));
    const ancien = parseFloat(ancienIndice.replace(",", "."));
    const nouveau = parseFloat(nouveauIndice.replace(",", "."));
    if (!l || !ancien || !nouveau || ancien <= 0) return null;
    const nouveauLoyer = (l * nouveau) / ancien;
    const augmentation = nouveauLoyer - l;
    const pct = ((nouveau - ancien) / ancien) * 100;
    return { nouveauLoyer, augmentation, pct };
  }, [loyer, ancienIndice, nouveauIndice]);

  const fmt = (n: number) =>
    n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <>
      <style>{`@media print { body * { visibility: hidden; } #result-print, #result-print * { visibility: visible; } #result-print { position: absolute; top: 0; left: 0; width: 100%; } }`}</style>

      {/* Hero */}
      <section className="bg-white border-b border-slate-100 py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
            Outil gratuit
          </span>
          <h1 className="mt-5 text-2xl md:text-3xl font-bold text-[#1a1a2e]">
            Calculateur de révision de loyer IRL / ICC
          </h1>
          <p className="mt-3 text-slate-600 text-sm md:text-base leading-relaxed">
            Calculez le nouveau loyer après révision annuelle selon l'indice de référence publié par l'INSEE.
            Renseignez les valeurs de votre bail et obtenez le résultat instantanément.
          </p>
        </div>
      </section>

      {/* Formulaire */}
      <section className="bg-[#f8f9fa] py-12 border-b border-slate-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-6">

            {/* Loyer actuel */}
            <div>
              <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">
                Loyer actuel mensuel (€)
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={loyer}
                onChange={(e) => setLoyer(e.target.value)}
                placeholder="ex. 120"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>

            {/* Type d'indice */}
            <div>
              <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">
                Indice de référence
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(["IRL", "ICC"] as Indice[]).map((i) => (
                  <button
                    key={i}
                    onClick={() => setIndice(i)}
                    className={`py-3 rounded-xl border text-sm font-semibold transition-all ${
                      indice === i
                        ? "bg-[#1e3a5f] text-white border-[#1e3a5f]"
                        : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    {i === "IRL" ? "IRL — Indice de référence des loyers" : "ICC — Indice du coût de la construction"}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-slate-500">
                {indice === "IRL"
                  ? "L'IRL s'applique aux baux d'habitation. Pour les garages, l'IRL peut s'appliquer si le bail le prévoit."
                  : "L'ICC s'applique aux baux commerciaux et à usage mixte. Publié chaque trimestre par l'INSEE."}
              </p>
            </div>

            {/* Indices */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">
                  Valeur ancienne de l'indice
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={ancienIndice}
                  onChange={(e) => setAncienIndice(e.target.value)}
                  placeholder={indice === "IRL" ? "ex. 143.69" : "ex. 2 180"}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
                <p className="mt-1 text-xs text-slate-400">Indice à la date de signature ou dernière révision</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">
                  Nouvelle valeur de l'indice
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={nouveauIndice}
                  onChange={(e) => setNouveauIndice(e.target.value)}
                  placeholder={indice === "IRL" ? "ex. 147.52" : "ex. 2 240"}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
                <p className="mt-1 text-xs text-slate-400">Dernier indice publié par l'INSEE</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 bg-slate-50 rounded-lg p-3">
              Retrouvez les valeurs actuelles de l'IRL et de l'ICC sur{" "}
              <span className="font-medium text-slate-600">insee.fr</span> rubrique Statistiques &rsaquo; Indices &rsaquo; Loyers.
            </p>
          </div>
        </div>
      </section>

      {/* Résultat */}
      {result && (
        <section className="bg-white py-10 border-b border-slate-100">
          <div className="max-w-2xl mx-auto px-4 sm:px-6" id="result-print">
            <h2 className="text-lg font-bold text-[#1a1a2e] mb-5">Résultat de la révision</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-[#f8f9fa] rounded-xl border border-slate-100 p-5 text-center">
                <p className="text-xs text-slate-500 mb-1">Loyer actuel</p>
                <p className="text-2xl font-bold text-[#1a1a2e]">{fmt(parseFloat(loyer.replace(",", ".")))} €</p>
              </div>
              <div className="bg-blue-50 rounded-xl border border-blue-100 p-5 text-center">
                <p className="text-xs text-blue-600 mb-1">Nouveau loyer</p>
                <p className="text-2xl font-bold text-[#1e3a5f]">{fmt(result.nouveauLoyer)} €</p>
              </div>
              <div className={`rounded-xl border p-5 text-center ${result.augmentation >= 0 ? "bg-amber-50 border-amber-100" : "bg-green-50 border-green-100"}`}>
                <p className={`text-xs mb-1 ${result.augmentation >= 0 ? "text-amber-600" : "text-green-600"}`}>
                  {result.augmentation >= 0 ? "Augmentation" : "Diminution"}
                </p>
                <p className={`text-2xl font-bold ${result.augmentation >= 0 ? "text-amber-700" : "text-green-700"}`}>
                  {result.augmentation >= 0 ? "+" : ""}{fmt(result.augmentation)} €
                </p>
                <p className={`text-xs mt-1 font-medium ${result.augmentation >= 0 ? "text-amber-500" : "text-green-500"}`}>
                  {result.pct >= 0 ? "+" : ""}{result.pct.toFixed(2)} %
                </p>
              </div>
            </div>

            <div className="bg-[#f8f9fa] rounded-xl border border-slate-100 p-5 mb-5">
              <h3 className="text-sm font-semibold text-[#1a1a2e] mb-3">Détail du calcul</h3>
              <div className="space-y-2 text-sm text-slate-600">
                <div className="flex justify-between">
                  <span>Formule</span>
                  <span className="font-mono text-xs text-slate-500">Loyer actuel × (Nouvel indice ÷ Ancien indice)</span>
                </div>
                <div className="flex justify-between">
                  <span>Indice utilisé</span>
                  <span className="font-semibold text-[#1a1a2e]">{indice}</span>
                </div>
                <div className="flex justify-between">
                  <span>Ancien indice</span>
                  <span className="font-semibold text-[#1a1a2e]">{ancienIndice}</span>
                </div>
                <div className="flex justify-between">
                  <span>Nouvel indice</span>
                  <span className="font-semibold text-[#1a1a2e]">{nouveauIndice}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200">
                  <span className="font-semibold">Nouveau loyer</span>
                  <span className="font-bold text-[#1e3a5f]">{fmt(result.nouveauLoyer)} € / mois</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Soit sur 12 mois</span>
                  <span className="font-bold text-[#1e3a5f]">{fmt(result.nouveauLoyer * 12)} € / an</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className="w-full flex items-center justify-center gap-2 bg-[#1e3a5f] text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-[#162d4a] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Imprimer / Enregistrer en PDF
            </button>
          </div>
        </section>
      )}

      {/* Explications */}
      <section className="bg-[#f8f9fa] py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="text-lg font-bold text-[#1a1a2e]">Comment fonctionne la révision de loyer ?</h2>

          <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-3 text-sm text-slate-600 leading-relaxed">
            <p>
              La révision de loyer permet d'ajuster annuellement le montant du loyer en fonction de l'évolution d'un indice de référence publié par l'INSEE.
              Elle n'est possible que si une <strong className="text-[#1a1a2e]">clause d'indexation</strong> figure dans le bail.
            </p>
            <p>
              <strong className="text-[#1a1a2e]">IRL (Indice de Référence des Loyers)</strong> — Publié chaque trimestre, il s'applique principalement aux baux d'habitation.
              Pour les garages loués accessoirement à un logement, l'IRL est souvent utilisé par convention.
            </p>
            <p>
              <strong className="text-[#1a1a2e]">ICC (Indice du Coût de la Construction)</strong> — Utilisé pour les baux commerciaux et certains baux mixtes.
              Il est publié trimestriellement par l'INSEE.
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-xs text-amber-800 leading-relaxed">
            <strong>Important :</strong> Ce calculateur est fourni à titre indicatif. La révision de loyer est soumise aux conditions de votre bail.
            Consultez un professionnel (notaire, avocat, agent immobilier) pour toute question juridique.
            Vérifiez les indices directement sur <strong>insee.fr</strong>.
          </div>
        </div>
      </section>
    </>
  );
}
