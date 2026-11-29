"use client";

import { useState } from "react";
import Link from "next/link";

interface BailData {
  typeBien: string;
  autreTypeBien: string;
  bailleurNom: string;
  bailleurAdresse: string;
  bailleurCodePostal: string;
  bailleurVille: string;
  preneurNom: string;
  preneurAdresse: string;
  preneurCodePostal: string;
  preneurVille: string;
  bienAdresse: string;
  bienCodePostal: string;
  bienVille: string;
  bienDescription: string;
  bienSurface: string;
  loyerMensuel: string;
  charges: string;
  depotGarantie: string;
  dateDebut: string;
  dureeType: "indeterminee" | "determinee";
  dureeMois: string;
  preavisMois: string;
  paiementJour: string;
}

const EMPTY: BailData = {
  typeBien: "garage",
  autreTypeBien: "",
  bailleurNom: "",
  bailleurAdresse: "",
  bailleurCodePostal: "",
  bailleurVille: "",
  preneurNom: "",
  preneurAdresse: "",
  preneurCodePostal: "",
  preneurVille: "",
  bienAdresse: "",
  bienCodePostal: "",
  bienVille: "",
  bienDescription: "",
  bienSurface: "",
  loyerMensuel: "",
  charges: "",
  depotGarantie: "",
  dateDebut: "",
  dureeType: "indeterminee",
  dureeMois: "12",
  preavisMois: "1",
  paiementJour: "5",
};

function f(val: string, fallback: string) {
  return val.trim() || fallback;
}

function formatDate(iso: string) {
  if (!iso) return "___________";
  const d = new Date(iso);
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

function typeBienLabel(data: BailData) {
  if (data.typeBien === "autre") return data.autreTypeBien || "espace de stockage";
  return data.typeBien;
}

function DocumentPreview({ data }: { data: BailData }) {
  const bailleur = f(data.bailleurNom, "[Nom du bailleur]");
  const preneur = f(data.preneurNom, "[Nom du preneur]");
  const bien = typeBienLabel(data);
  const adresseBien = [
    f(data.bienAdresse, "[Adresse du bien]"),
    [data.bienCodePostal, data.bienVille].filter(Boolean).join(" ") || "[Ville]",
  ].join(", ");
  const loyer = data.loyerMensuel ? `${data.loyerMensuel} €` : "[montant] €";
  const charges = data.charges ? `${data.charges} €` : "0 €";
  const depot = data.depotGarantie ? `${data.depotGarantie} €` : "[montant] €";

  return (
    <div id="bail-document" className="font-serif text-[13px] leading-relaxed text-gray-900 space-y-5">
      <div className="text-center border-b border-gray-300 pb-5 mb-5">
        <h1 className="text-lg font-bold uppercase tracking-wide">Contrat de location</h1>
        <p className="text-sm text-gray-600 mt-1">{bien.charAt(0).toUpperCase() + bien.slice(1)} — usage non commercial</p>
      </div>

      <div>
        <p className="font-bold text-sm mb-2">ENTRE LES SOUSSIGNÉS :</p>
        <p>
          <strong>Le Bailleur :</strong> {bailleur},
          demeurant {f(data.bailleurAdresse, "[adresse]")}, {data.bailleurCodePostal} {data.bailleurVille || "[ville]"}.
        </p>
        <p className="mt-2">
          <strong>Le Preneur :</strong> {preneur},
          demeurant {f(data.preneurAdresse, "[adresse]")}, {data.preneurCodePostal} {data.preneurVille || "[ville]"}.
        </p>
        <p className="mt-3 italic text-gray-600">Ci-après dénommés collectivement « les parties ».</p>
      </div>

      <div>
        <p className="font-bold text-sm mb-2 uppercase">Il a été convenu ce qui suit :</p>
      </div>

      <div>
        <p className="font-bold text-sm mb-1">Article 1 — Objet du contrat</p>
        <p>
          Le Bailleur donne en location au Preneur, qui accepte, {data.typeBien === "autre" ? "un" : "un"} {bien}{data.bienSurface ? ` d'une surface approximative de ${data.bienSurface} m²` : ""}, situé :
        </p>
        <p className="mt-1 pl-4">{adresseBien}</p>
        {data.bienDescription && (
          <p className="mt-1 pl-4 italic">{data.bienDescription}</p>
        )}
        <p className="mt-2">
          Le bien loué est destiné exclusivement au stockage de biens personnels ou professionnels du preneur. Toute activité commerciale, artisanale ou de logement y est formellement interdite.
        </p>
      </div>

      <div>
        <p className="font-bold text-sm mb-1">Article 2 — Durée</p>
        {data.dureeType === "indeterminee" ? (
          <p>
            Le présent contrat est conclu pour une durée indéterminée, à compter du {formatDate(data.dateDebut)}.
            Il pourra être résilié par l&apos;une ou l&apos;autre des parties sous réserve du respect d&apos;un préavis de {data.preavisMois || "1"} mois, notifié par lettre recommandée avec accusé de réception.
          </p>
        ) : (
          <p>
            Le présent contrat est conclu pour une durée déterminée de {data.dureeMois || "12"} mois, à compter du {formatDate(data.dateDebut)}, soit jusqu&apos;au {data.dateDebut ? formatDate(new Date(new Date(data.dateDebut).setMonth(new Date(data.dateDebut).getMonth() + Number(data.dureeMois || 12))).toISOString().split("T")[0]) : "___________"}.
            À l&apos;échéance, le contrat prendra fin de plein droit, sauf reconduction expressément convenue entre les parties.
          </p>
        )}
      </div>

      <div>
        <p className="font-bold text-sm mb-1">Article 3 — Loyer et charges</p>
        <p>
          Le loyer mensuel est fixé à <strong>{loyer}</strong> (hors charges).
          Les charges forfaitaires s&apos;élèvent à <strong>{charges}</strong> par mois.
          Le loyer et les charges sont payables le {data.paiementJour || "5"} de chaque mois, par virement bancaire ou tout autre mode convenu entre les parties.
        </p>
        <p className="mt-2">
          Le loyer pourra être révisé une fois par an à la date anniversaire du contrat, selon l&apos;indice de référence des loyers (IRL) publié par l&apos;INSEE.
        </p>
      </div>

      <div>
        <p className="font-bold text-sm mb-1">Article 4 — Dépôt de garantie</p>
        <p>
          À la signature du présent contrat, le Preneur versera au Bailleur un dépôt de garantie d&apos;un montant de <strong>{depot}</strong>.
          Ce dépôt sera restitué dans un délai d&apos;un mois suivant la restitution des clés, déduction faite des sommes dues au titre des dégradations éventuelles.
        </p>
      </div>

      <div>
        <p className="font-bold text-sm mb-1">Article 5 — Obligations du Preneur</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Payer le loyer et les charges aux échéances convenues.</li>
          <li>User paisiblement du bien loué conformément à sa destination.</li>
          <li>Ne pas sous-louer le bien sans accord écrit préalable du Bailleur.</li>
          <li>Ne pas entreposer de matières dangereuses, inflammables ou illicites.</li>
          <li>Restituer le bien en bon état d&apos;entretien à l&apos;issue du contrat.</li>
          <li>Souscrire une assurance couvrant les risques liés à l&apos;occupation du bien.</li>
        </ul>
      </div>

      <div>
        <p className="font-bold text-sm mb-1">Article 6 — Obligations du Bailleur</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Délivrer le bien loué en bon état.</li>
          <li>Assurer la jouissance paisible du bien pendant toute la durée du contrat.</li>
          <li>Effectuer les réparations nécessaires, à l&apos;exclusion de celles incombant au Preneur.</li>
        </ul>
      </div>

      <div>
        <p className="font-bold text-sm mb-1">Article 7 — Résiliation</p>
        <p>
          En cas de manquement grave par l&apos;une des parties à ses obligations contractuelles, notamment en cas de non-paiement du loyer, le contrat pourra être résilié de plein droit après mise en demeure restée sans effet dans un délai de 15 jours.
        </p>
      </div>

      <div>
        <p className="font-bold text-sm mb-1">Article 8 — Élection de domicile et litiges</p>
        <p>
          Les parties élisent domicile à leurs adresses respectives ci-dessus. En cas de litige, les parties s&apos;engagent à rechercher une solution amiable avant tout recours juridictionnel. À défaut, le tribunal compétent sera celui du lieu de situation du bien.
        </p>
      </div>

      <div>
        <p className="font-bold text-sm mb-1">Article 9 — Dispositions diverses</p>
        <p>
          Le présent contrat est soumis au droit français. Toute modification devra faire l&apos;objet d&apos;un avenant écrit signé par les deux parties. Le présent contrat est établi en deux exemplaires originaux, un pour chaque partie.
        </p>
      </div>

      <div className="pt-6 border-t border-gray-300">
        <p className="mb-6">Fait à _____________, le {formatDate(data.dateDebut) !== "___________" ? formatDate(data.dateDebut) : "___________"}</p>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="font-bold text-sm mb-1">Le Bailleur</p>
            <p className="text-sm text-gray-600">{bailleur}</p>
            <p className="mt-8 text-sm">Signature :</p>
            <div className="border-b border-gray-400 mt-8"></div>
          </div>
          <div>
            <p className="font-bold text-sm mb-1">Le Preneur</p>
            <p className="text-sm text-gray-600">{preneur}</p>
            <p className="mt-8 text-sm">Signature :</p>
            <div className="border-b border-gray-400 mt-8"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-600 mb-1">{label}</label>
      {children}
    </div>
  );
}

const inputCls = "w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-[#1a1a2e] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition";

export default function GenerateurBailPage() {
  const [data, setData] = useState<BailData>(EMPTY);

  function set(field: keyof BailData, value: string) {
    setData((d) => ({ ...d, [field]: value }));
  }

  return (
    <>
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #bail-document, #bail-document * { visibility: visible; }
          #bail-document {
            position: fixed; top: 0; left: 0;
            width: 100%; padding: 2cm;
            font-size: 12pt; line-height: 1.6;
          }
        }
      `}</style>

      {/* Header */}
      <section className="bg-white border-b border-slate-100 py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-5">
            <Link href="/" className="hover:text-slate-600">Accueil</Link>
            <span>›</span>
            <Link href="/outils" className="hover:text-slate-600">Outils</Link>
            <span>›</span>
            <span className="text-slate-600">Générateur de bail</span>
          </nav>
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
            Outil gratuit
          </span>
          <h1 className="mt-4 text-2xl md:text-3xl font-bold text-[#1a1a2e]">Générateur de bail de location</h1>
          <p className="mt-2 text-slate-500 text-sm max-w-2xl">
            Remplissez le formulaire pour générer un contrat de location personnalisé, puis imprimez-le ou exportez-le en PDF.
          </p>
          <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 max-w-2xl">
            <p className="text-xs text-amber-800 leading-relaxed">
              <strong>Avertissement :</strong> Ce document est fourni à titre indicatif. Il ne constitue pas un conseil juridique. Adaptez-le à votre situation et consultez un professionnel (notaire, avocat, agent immobilier) avant toute signature.
            </p>
          </div>
        </div>
      </section>

      {/* Contenu */}
      <section className="bg-[#f8f9fa] py-10 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

            {/* Formulaire */}
            <div className="space-y-6 print:hidden">

              {/* Type de bien */}
              <div className="bg-white rounded-xl border border-slate-100 p-5">
                <h2 className="font-bold text-[#1a1a2e] text-sm mb-4">Type de bien</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["garage", "box", "cave", "autre"].map((t) => (
                    <button
                      key={t}
                      onClick={() => set("typeBien", t)}
                      className={`py-2 rounded-lg border text-xs font-semibold capitalize transition-all ${data.typeBien === t ? "bg-[#1e3a5f] text-white border-[#1e3a5f]" : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                {data.typeBien === "autre" && (
                  <div className="mt-3">
                    <Field label="Précisez">
                      <input className={inputCls} placeholder="ex. : local, entrepôt…" value={data.autreTypeBien} onChange={e => set("autreTypeBien", e.target.value)} />
                    </Field>
                  </div>
                )}
              </div>

              {/* Bailleur */}
              <div className="bg-white rounded-xl border border-slate-100 p-5">
                <h2 className="font-bold text-[#1a1a2e] text-sm mb-4">Bailleur (propriétaire)</h2>
                <div className="space-y-3">
                  <Field label="Nom complet / Raison sociale">
                    <input className={inputCls} placeholder="Jean Dupont" value={data.bailleurNom} onChange={e => set("bailleurNom", e.target.value)} />
                  </Field>
                  <Field label="Adresse">
                    <input className={inputCls} placeholder="12 rue de la Paix" value={data.bailleurAdresse} onChange={e => set("bailleurAdresse", e.target.value)} />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Code postal">
                      <input className={inputCls} placeholder="75001" value={data.bailleurCodePostal} onChange={e => set("bailleurCodePostal", e.target.value)} />
                    </Field>
                    <Field label="Ville">
                      <input className={inputCls} placeholder="Paris" value={data.bailleurVille} onChange={e => set("bailleurVille", e.target.value)} />
                    </Field>
                  </div>
                </div>
              </div>

              {/* Preneur */}
              <div className="bg-white rounded-xl border border-slate-100 p-5">
                <h2 className="font-bold text-[#1a1a2e] text-sm mb-4">Preneur (locataire)</h2>
                <div className="space-y-3">
                  <Field label="Nom complet">
                    <input className={inputCls} placeholder="Marie Martin" value={data.preneurNom} onChange={e => set("preneurNom", e.target.value)} />
                  </Field>
                  <Field label="Adresse">
                    <input className={inputCls} placeholder="8 avenue des Fleurs" value={data.preneurAdresse} onChange={e => set("preneurAdresse", e.target.value)} />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Code postal">
                      <input className={inputCls} placeholder="69001" value={data.preneurCodePostal} onChange={e => set("preneurCodePostal", e.target.value)} />
                    </Field>
                    <Field label="Ville">
                      <input className={inputCls} placeholder="Lyon" value={data.preneurVille} onChange={e => set("preneurVille", e.target.value)} />
                    </Field>
                  </div>
                </div>
              </div>

              {/* Bien loué */}
              <div className="bg-white rounded-xl border border-slate-100 p-5">
                <h2 className="font-bold text-[#1a1a2e] text-sm mb-4">Bien loué</h2>
                <div className="space-y-3">
                  <Field label="Adresse du bien">
                    <input className={inputCls} placeholder="45 rue du Commerce" value={data.bienAdresse} onChange={e => set("bienAdresse", e.target.value)} />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Code postal">
                      <input className={inputCls} placeholder="13001" value={data.bienCodePostal} onChange={e => set("bienCodePostal", e.target.value)} />
                    </Field>
                    <Field label="Ville">
                      <input className={inputCls} placeholder="Marseille" value={data.bienVille} onChange={e => set("bienVille", e.target.value)} />
                    </Field>
                  </div>
                  <Field label={`Surface approximative (m²) — optionnel`}>
                    <input className={inputCls} placeholder="ex. : 15" type="number" min="1" value={data.bienSurface} onChange={e => set("bienSurface", e.target.value)} />
                  </Field>
                  <Field label="Description complémentaire — optionnel">
                    <input className={inputCls} placeholder="ex. : box n°12, niveau -1, accès par digicode" value={data.bienDescription} onChange={e => set("bienDescription", e.target.value)} />
                  </Field>
                </div>
              </div>

              {/* Conditions financières */}
              <div className="bg-white rounded-xl border border-slate-100 p-5">
                <h2 className="font-bold text-[#1a1a2e] text-sm mb-4">Conditions financières</h2>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Loyer mensuel (€ HC)">
                      <input className={inputCls} placeholder="80" type="number" min="0" value={data.loyerMensuel} onChange={e => set("loyerMensuel", e.target.value)} />
                    </Field>
                    <Field label="Charges forfaitaires (€/mois)">
                      <input className={inputCls} placeholder="0" type="number" min="0" value={data.charges} onChange={e => set("charges", e.target.value)} />
                    </Field>
                  </div>
                  <Field label="Dépôt de garantie (€)">
                    <input className={inputCls} placeholder="160" type="number" min="0" value={data.depotGarantie} onChange={e => set("depotGarantie", e.target.value)} />
                  </Field>
                  <Field label="Paiement le … du mois">
                    <input className={inputCls} placeholder="5" type="number" min="1" max="28" value={data.paiementJour} onChange={e => set("paiementJour", e.target.value)} />
                  </Field>
                </div>
              </div>

              {/* Durée */}
              <div className="bg-white rounded-xl border border-slate-100 p-5">
                <h2 className="font-bold text-[#1a1a2e] text-sm mb-4">Durée du contrat</h2>
                <div className="space-y-3">
                  <Field label="Date de début">
                    <input className={inputCls} type="date" value={data.dateDebut} onChange={e => set("dateDebut", e.target.value)} />
                  </Field>
                  <div className="grid grid-cols-2 gap-2">
                    {(["indeterminee", "determinee"] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => set("dureeType", t)}
                        className={`py-2 rounded-lg border text-xs font-semibold transition-all ${data.dureeType === t ? "bg-[#1e3a5f] text-white border-[#1e3a5f]" : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"}`}
                      >
                        {t === "indeterminee" ? "Durée indéterminée" : "Durée déterminée"}
                      </button>
                    ))}
                  </div>
                  {data.dureeType === "determinee" ? (
                    <Field label="Durée (mois)">
                      <input className={inputCls} placeholder="12" type="number" min="1" value={data.dureeMois} onChange={e => set("dureeMois", e.target.value)} />
                    </Field>
                  ) : (
                    <Field label="Préavis de résiliation (mois)">
                      <input className={inputCls} placeholder="1" type="number" min="1" max="6" value={data.preavisMois} onChange={e => set("preavisMois", e.target.value)} />
                    </Field>
                  )}
                </div>
              </div>

              <button
                onClick={() => window.print()}
                className="w-full bg-[#1e3a5f] text-white font-bold py-3.5 rounded-xl hover:bg-[#162d4a] transition-colors text-sm flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Imprimer / Télécharger en PDF
              </button>
            </div>

            {/* Aperçu */}
            <div className="sticky top-6">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Aperçu du document</span>
                  <button
                    onClick={() => window.print()}
                    className="text-xs font-semibold text-blue-700 hover:underline print:hidden flex items-center gap-1"
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    Imprimer
                  </button>
                </div>
                <div className="p-6 max-h-[80vh] overflow-y-auto">
                  <DocumentPreview data={data} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
