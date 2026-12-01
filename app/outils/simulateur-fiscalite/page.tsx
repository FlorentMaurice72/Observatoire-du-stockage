"use client";

import { useState, useMemo } from "react";

const TMI_OPTIONS = [
  { label: "11 %", value: 0.11 },
  { label: "30 %", value: 0.30 },
  { label: "41 %", value: 0.41 },
  { label: "45 %", value: 0.45 },
];

const PS_RATE = 0.172; // prélèvements sociaux
const MICRO_ABATTEMENT = 0.30;
const MICRO_PLAFOND = 15000;
const DEFICIT_PLAFOND = 10700;

function parseNum(s: string) {
  return parseFloat(s.replace(/\s/g, "").replace(",", ".")) || 0;
}

function fmt(n: number) {
  return n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export default function SimulateurFiscalitePage() {
  const [revenus, setRevenus] = useState("");
  const [travaux, setTravaux] = useState("");
  const [interets, setInterets] = useState("");
  const [assurance, setAssurance] = useState("");
  const [gestion, setGestion] = useState("");
  const [taxeFonciere, setTaxeFonciere] = useState("");
  const [autresCharges, setAutresCharges] = useState("");
  const [tmi, setTmi] = useState(0.30);

  const result = useMemo(() => {
    const r = parseNum(revenus);
    if (r <= 0) return null;

    const totalCharges =
      parseNum(travaux) +
      parseNum(interets) +
      parseNum(assurance) +
      parseNum(gestion) +
      parseNum(taxeFonciere) +
      parseNum(autresCharges);

    // Micro-foncier
    const microEligible = r <= MICRO_PLAFOND;
    const microBase = r * (1 - MICRO_ABATTEMENT);
    const microImpot = microBase * tmi;
    const microPS = microBase * PS_RATE;
    const microTotal = microImpot + microPS;

    // Régime réel
    const reelBase = r - totalCharges;
    const deficit = reelBase < 0 ? Math.min(Math.abs(reelBase), DEFICIT_PLAFOND) : 0;
    const reelImpot = reelBase > 0 ? reelBase * tmi : 0;
    const reelPS = reelBase > 0 ? reelBase * PS_RATE : 0;
    const economieDeficit = deficit * tmi;
    const reelTotal = reelImpot + reelPS - economieDeficit;

    const gain = microTotal - reelTotal;
    const meilleur: "micro" | "reel" | "neutre" = gain > 10 ? "reel" : gain < -10 ? "micro" : "neutre";

    return {
      r,
      totalCharges,
      tauxCharges: totalCharges / r,
      micro: { base: microBase, impot: microImpot, ps: microPS, total: microTotal, eligible: microEligible },
      reel: { base: reelBase, impot: reelImpot, ps: reelPS, deficit, economieDeficit, total: reelTotal },
      gain: Math.abs(gain),
      meilleur,
    };
  }, [revenus, travaux, interets, assurance, gestion, taxeFonciere, autresCharges, tmi]);

  const fieldClass = "w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200";
  const labelClass = "block text-xs font-semibold text-slate-600 mb-1";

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
            Micro-foncier ou régime réel ?
          </h1>
          <p className="mt-3 text-slate-600 text-sm md:text-base leading-relaxed">
            Comparez les deux régimes fiscaux pour vos revenus locatifs de garages, box et caves.
            Renseignez vos revenus et charges pour obtenir une simulation instantanée.
          </p>
        </div>
      </section>

      {/* Formulaire */}
      <section className="bg-[#f8f9fa] py-12 border-b border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Colonne gauche — Revenus & TMI */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
              <h2 className="text-sm font-bold text-[#1a1a2e] uppercase tracking-wider">Revenus & fiscalité</h2>

              <div>
                <label className={labelClass}>Revenus fonciers bruts annuels (€)</label>
                <input type="number" min="0" value={revenus} onChange={(e) => setRevenus(e.target.value)} placeholder="ex. 8 400" className={fieldClass} />
                <p className="mt-1 text-xs text-slate-400">Total des loyers encaissés sur l'année</p>
              </div>

              <div>
                <label className={labelClass}>Tranche marginale d'imposition (TMI)</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  {TMI_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setTmi(opt.value)}
                      className={`py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                        tmi === opt.value
                          ? "bg-[#1e3a5f] text-white border-[#1e3a5f]"
                          : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-slate-400">Prélèvements sociaux (17,2 %) appliqués automatiquement</p>
              </div>
            </div>

            {/* Colonne droite — Charges */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
              <h2 className="text-sm font-bold text-[#1a1a2e] uppercase tracking-wider">Charges déductibles (régime réel)</h2>

              <div>
                <label className={labelClass}>Travaux et réparations (€)</label>
                <input type="number" min="0" value={travaux} onChange={(e) => setTravaux(e.target.value)} placeholder="0" className={fieldClass} />
              </div>
              <div>
                <label className={labelClass}>Intérêts d'emprunt (€)</label>
                <input type="number" min="0" value={interets} onChange={(e) => setInterets(e.target.value)} placeholder="0" className={fieldClass} />
              </div>
              <div>
                <label className={labelClass}>Assurance PNO (€)</label>
                <input type="number" min="0" value={assurance} onChange={(e) => setAssurance(e.target.value)} placeholder="0" className={fieldClass} />
              </div>
              <div>
                <label className={labelClass}>Frais de gestion / agence (€)</label>
                <input type="number" min="0" value={gestion} onChange={(e) => setGestion(e.target.value)} placeholder="0" className={fieldClass} />
              </div>
              <div>
                <label className={labelClass}>Taxe foncière — part propriétaire (€)</label>
                <input type="number" min="0" value={taxeFonciere} onChange={(e) => setTaxeFonciere(e.target.value)} placeholder="0" className={fieldClass} />
              </div>
              <div>
                <label className={labelClass}>Autres charges déductibles (€)</label>
                <input type="number" min="0" value={autresCharges} onChange={(e) => setAutresCharges(e.target.value)} placeholder="0" className={fieldClass} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Résultat */}
      {result && (
        <section className="bg-white py-10 border-b border-slate-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6" id="result-print">

            {/* Verdict */}
            {result.meilleur !== "neutre" && (
              <div className={`mb-6 rounded-xl border p-5 flex items-center gap-4 ${
                result.meilleur === "reel"
                  ? "bg-green-50 border-green-200"
                  : "bg-blue-50 border-blue-200"
              }`}>
                <span className="text-3xl">{result.meilleur === "reel" ? "✅" : "📋"}</span>
                <div>
                  <p className={`font-bold text-base ${result.meilleur === "reel" ? "text-green-800" : "text-blue-800"}`}>
                    Le régime réel est {result.meilleur === "reel" ? "plus avantageux" : "moins avantageux"} dans votre situation
                  </p>
                  <p className={`text-sm mt-0.5 ${result.meilleur === "reel" ? "text-green-700" : "text-blue-700"}`}>
                    {result.meilleur === "reel"
                      ? `Économie estimée : ${fmt(result.gain)} € / an par rapport au micro-foncier`
                      : `Le micro-foncier vous ferait économiser environ ${fmt(result.gain)} € / an`}
                  </p>
                </div>
              </div>
            )}

            {!result.micro.eligible && (
              <div className="mb-4 bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
                Vos revenus dépassent le plafond de {fmt(MICRO_PLAFOND)} € / an — le micro-foncier n'est pas accessible.
                Le régime réel s'applique obligatoirement.
              </div>
            )}

            {/* Tableau comparatif */}
            <h2 className="text-lg font-bold text-[#1a1a2e] mb-4">Comparaison des deux régimes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">

              {/* Micro-foncier */}
              <div className={`rounded-xl border p-5 ${!result.micro.eligible ? "opacity-40" : "border-slate-200"}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-[#1a1a2e]">Micro-foncier</h3>
                  {!result.micro.eligible && (
                    <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Non éligible</span>
                  )}
                </div>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Revenus bruts</span><span className="font-medium">{fmt(result.r)} €</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Abattement 30 %</span><span className="font-medium text-green-600">− {fmt(result.r * 0.30)} €</span>
                  </div>
                  <div className="flex justify-between text-slate-600 border-t border-slate-100 pt-2">
                    <span>Base imposable</span><span className="font-semibold">{fmt(result.micro.base)} €</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Impôt ({(tmi * 100).toFixed(0)} %)</span><span className="font-medium text-red-500">− {fmt(result.micro.impot)} €</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Prélèvements sociaux (17,2 %)</span><span className="font-medium text-red-500">− {fmt(result.micro.ps)} €</span>
                  </div>
                  <div className="flex justify-between font-bold text-[#1a1a2e] border-t border-slate-200 pt-2.5 text-base">
                    <span>Total prélèvements</span><span className="text-red-600">{fmt(result.micro.total)} €</span>
                  </div>
                </div>
              </div>

              {/* Régime réel */}
              <div className={`rounded-xl border p-5 ${result.meilleur === "reel" ? "border-green-300 bg-green-50/30" : "border-slate-200"}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-[#1a1a2e]">Régime réel</h3>
                  {result.meilleur === "reel" && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">Recommandé</span>
                  )}
                </div>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Revenus bruts</span><span className="font-medium">{fmt(result.r)} €</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Charges déductibles</span><span className="font-medium text-green-600">− {fmt(result.totalCharges)} €</span>
                  </div>
                  <div className="flex justify-between text-slate-600 border-t border-slate-100 pt-2">
                    <span>Base imposable</span>
                    <span className={`font-semibold ${result.reel.base < 0 ? "text-green-600" : ""}`}>
                      {result.reel.base < 0 ? `Déficit ${fmt(Math.abs(result.reel.base))} €` : `${fmt(result.reel.base)} €`}
                    </span>
                  </div>
                  {result.reel.deficit > 0 && (
                    <div className="flex justify-between text-slate-600">
                      <span>Économie déficit foncier (≤ {fmt(DEFICIT_PLAFOND)} €)</span>
                      <span className="font-medium text-green-600">− {fmt(result.reel.economieDeficit)} €</span>
                    </div>
                  )}
                  {result.reel.base > 0 && (
                    <>
                      <div className="flex justify-between text-slate-600">
                        <span>Impôt ({(tmi * 100).toFixed(0)} %)</span><span className="font-medium text-red-500">− {fmt(result.reel.impot)} €</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Prélèvements sociaux (17,2 %)</span><span className="font-medium text-red-500">− {fmt(result.reel.ps)} €</span>
                      </div>
                    </>
                  )}
                  <div className="flex justify-between font-bold text-[#1a1a2e] border-t border-slate-200 pt-2.5 text-base">
                    <span>Total prélèvements</span>
                    <span className={result.reel.total <= 0 ? "text-green-600" : "text-red-600"}>{fmt(Math.max(0, result.reel.total))} €</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Synthèse charges */}
            <div className="bg-[#f8f9fa] rounded-xl border border-slate-100 p-5 mb-5 text-sm">
              <div className="flex justify-between text-slate-600 mb-1">
                <span>Total charges déductibles</span>
                <span className="font-semibold">{fmt(result.totalCharges)} € ({(result.tauxCharges * 100).toFixed(0)} % des revenus)</span>
              </div>
              <div className="text-xs text-slate-400 mt-2">
                {result.tauxCharges > MICRO_ABATTEMENT
                  ? `Vos charges (${(result.tauxCharges * 100).toFixed(0)} %) dépassent l'abattement micro-foncier (30 %) → le régime réel est généralement plus avantageux.`
                  : `Vos charges (${(result.tauxCharges * 100).toFixed(0)} %) sont inférieures à l'abattement micro-foncier (30 %) → le micro-foncier est généralement plus avantageux.`}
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
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="text-lg font-bold text-[#1a1a2e]">Comprendre les deux régimes</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white rounded-xl border border-slate-100 p-5 text-sm text-slate-600 leading-relaxed space-y-2">
              <h3 className="font-bold text-[#1a1a2e]">Micro-foncier</h3>
              <p>Accessible si vos revenus fonciers bruts ne dépassent pas <strong className="text-[#1a1a2e]">15 000 € / an</strong>.</p>
              <p>Un abattement forfaitaire de <strong className="text-[#1a1a2e]">30 %</strong> est appliqué automatiquement. Aucune justification de charges n'est requise.</p>
              <p>Simple à déclarer, mais pas toujours optimal si vos charges réelles sont élevées.</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 p-5 text-sm text-slate-600 leading-relaxed space-y-2">
              <h3 className="font-bold text-[#1a1a2e]">Régime réel</h3>
              <p>Vous déduisez vos charges réelles et justifiées : travaux, intérêts d'emprunt, assurances, frais de gestion, taxe foncière.</p>
              <p>En cas de déficit foncier (charges &gt; revenus), il est imputable sur le revenu global dans la limite de <strong className="text-[#1a1a2e]">10 700 € / an</strong>.</p>
              <p>Obligatoire si vos revenus dépassent 15 000 € / an.</p>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-xs text-amber-800 leading-relaxed">
            <strong>Important :</strong> Cette simulation est fournie à titre indicatif et ne tient pas compte de toutes les situations particulières
            (SCI, démembrement, régimes spéciaux, déductibilité partielle de certaines charges).
            Consultez un expert-comptable ou un conseiller fiscal avant toute décision.
          </div>
        </div>
      </section>
    </>
  );
}
