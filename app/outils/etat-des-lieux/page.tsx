"use client";

import { useState } from "react";
import Link from "next/link";

type EtatValue = "bon" | "moyen" | "mauvais" | "na";

interface ElementEtat {
  etat: EtatValue;
  commentaire: string;
}

interface EdlData {
  typeEdl: "entree" | "sortie";
  date: string;
  bailleurNom: string;
  preneurNom: string;
  adresse: string;
  codePostal: string;
  ville: string;
  clesRemises: string;
  remarquesGenerales: string;
  elements: Record<string, ElementEtat>;
}

const SECTIONS: { title: string; elements: string[] }[] = [
  {
    title: "Accès et porte",
    elements: ["Porte / rideau métallique", "Serrure / verrou / cadenas", "Fermeture (mécanisme)", "Poignée / tirant"],
  },
  {
    title: "Sol",
    elements: ["État général du sol", "Propreté du sol", "Fissures / dégradations"],
  },
  {
    title: "Murs et plafond",
    elements: ["État des murs", "État du plafond", "Traces d'humidité / moisissures", "Peinture / revêtement"],
  },
  {
    title: "Éclairage et électricité",
    elements: ["Point d'éclairage", "Interrupteur", "Prises électriques"],
  },
  {
    title: "Ventilation et étanchéité",
    elements: ["Ventilation / aération", "Étanchéité (infiltrations)"],
  },
];

const ALL_ELEMENTS = SECTIONS.flatMap((s) => s.elements);

const DEFAULT_ELEMENT: ElementEtat = { etat: "bon", commentaire: "" };

function initElements(): Record<string, ElementEtat> {
  return Object.fromEntries(ALL_ELEMENTS.map((e) => [e, { ...DEFAULT_ELEMENT }]));
}

const EMPTY: EdlData = {
  typeEdl: "entree",
  date: "",
  bailleurNom: "",
  preneurNom: "",
  adresse: "",
  codePostal: "",
  ville: "",
  clesRemises: "2",
  remarquesGenerales: "",
  elements: initElements(),
};

const ETAT_LABELS: Record<EtatValue, { label: string; color: string; print: string }> = {
  bon: { label: "Bon", color: "bg-green-50 text-green-700 border-green-200", print: "Bon" },
  moyen: { label: "Moyen", color: "bg-amber-50 text-amber-700 border-amber-200", print: "Moyen" },
  mauvais: { label: "Mauvais", color: "bg-red-50 text-red-700 border-red-200", print: "Mauvais" },
  na: { label: "N/A", color: "bg-slate-50 text-slate-500 border-slate-200", print: "N/A" },
};

function formatDate(iso: string) {
  if (!iso) return "___________";
  return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

function DocumentPreview({ data }: { data: EdlData }) {
  return (
    <div id="edl-document" className="font-serif text-[12px] leading-relaxed text-gray-900 space-y-4">
      <div className="text-center border-b border-gray-300 pb-4">
        <h1 className="text-base font-bold uppercase tracking-wide">
          État des lieux d&apos;{data.typeEdl === "entree" ? "entrée" : "sortie"}
        </h1>
        <p className="text-xs text-gray-600 mt-1">
          {data.adresse ? `${data.adresse}, ${data.codePostal} ${data.ville}` : "[Adresse du bien]"}
        </p>
        <p className="text-xs text-gray-500 mt-1">Établi le {formatDate(data.date)}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 text-xs">
        <div>
          <p className="font-bold mb-1">Bailleur</p>
          <p>{data.bailleurNom || "[Nom du bailleur]"}</p>
        </div>
        <div>
          <p className="font-bold mb-1">Preneur</p>
          <p>{data.preneurNom || "[Nom du preneur]"}</p>
        </div>
      </div>

      <div className="text-xs">
        <p><strong>Clés remises :</strong> {data.clesRemises || "___"} exemplaire(s)</p>
      </div>

      {SECTIONS.map((section) => (
        <div key={section.title}>
          <p className="font-bold text-xs bg-gray-100 px-2 py-1 rounded mb-1 uppercase tracking-wide">{section.title}</p>
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-1 pr-2 font-medium text-gray-600 w-1/2">Élément</th>
                <th className="text-left py-1 pr-2 font-medium text-gray-600 w-1/6">État</th>
                <th className="text-left py-1 font-medium text-gray-600">Observations</th>
              </tr>
            </thead>
            <tbody>
              {section.elements.map((el) => {
                const item = data.elements[el] ?? DEFAULT_ELEMENT;
                return (
                  <tr key={el} className="border-b border-gray-100">
                    <td className="py-1 pr-2">{el}</td>
                    <td className="py-1 pr-2 font-medium">{ETAT_LABELS[item.etat].print}</td>
                    <td className="py-1 text-gray-600">{item.commentaire || ""}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ))}

      {data.remarquesGenerales && (
        <div>
          <p className="font-bold text-xs bg-gray-100 px-2 py-1 rounded mb-1 uppercase tracking-wide">Remarques générales</p>
          <p className="text-xs text-gray-700 leading-relaxed">{data.remarquesGenerales}</p>
        </div>
      )}

      <div className="pt-4 border-t border-gray-300">
        <p className="text-xs mb-6">
          Les soussignés certifient que le présent état des lieux a été établi contradictoirement et reflète fidèlement l&apos;état du bien au moment de la remise {data.typeEdl === "entree" ? "des clés" : "du bien"}.
        </p>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="font-bold text-xs mb-1">Le Bailleur</p>
            <p className="text-xs text-gray-600">{data.bailleurNom || "[Nom]"}</p>
            <p className="mt-6 text-xs">Signature :</p>
            <div className="border-b border-gray-400 mt-6"></div>
          </div>
          <div>
            <p className="font-bold text-xs mb-1">Le Preneur</p>
            <p className="text-xs text-gray-600">{data.preneurNom || "[Nom]"}</p>
            <p className="mt-6 text-xs">Signature :</p>
            <div className="border-b border-gray-400 mt-6"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EtatSelector({ value, onChange }: { value: EtatValue; onChange: (v: EtatValue) => void }) {
  return (
    <div className="flex gap-1">
      {(["bon", "moyen", "mauvais", "na"] as EtatValue[]).map((v) => (
        <button
          key={v}
          onClick={() => onChange(v)}
          className={`px-2 py-1 rounded border text-xs font-medium transition-all ${value === v ? ETAT_LABELS[v].color + " font-bold" : "bg-white text-slate-400 border-slate-200 hover:border-slate-300"}`}
        >
          {ETAT_LABELS[v].label}
        </button>
      ))}
    </div>
  );
}

const inputCls = "w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-[#1a1a2e] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-600 mb-1">{label}</label>
      {children}
    </div>
  );
}

export default function EtatDesLieuxPage() {
  const [data, setData] = useState<EdlData>(EMPTY);

  function set<K extends keyof EdlData>(field: K, value: EdlData[K]) {
    setData((d) => ({ ...d, [field]: value }));
  }

  function setElement(el: string, patch: Partial<ElementEtat>) {
    setData((d) => ({
      ...d,
      elements: { ...d.elements, [el]: { ...d.elements[el], ...patch } },
    }));
  }

  return (
    <>
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #edl-document, #edl-document * { visibility: visible; }
          #edl-document {
            position: fixed; top: 0; left: 0;
            width: 100%; padding: 1.5cm;
            font-size: 10pt; line-height: 1.5;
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
            <span className="text-slate-600">État des lieux</span>
          </nav>
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
            Outil gratuit
          </span>
          <h1 className="mt-4 text-2xl md:text-3xl font-bold text-[#1a1a2e]">Générateur d&apos;état des lieux</h1>
          <p className="mt-2 text-slate-500 text-sm max-w-2xl">
            Remplissez le formulaire pour générer une fiche d&apos;état des lieux d&apos;entrée ou de sortie, puis imprimez-la.
          </p>
          <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 max-w-2xl">
            <p className="text-xs text-amber-800 leading-relaxed">
              <strong>Avertissement :</strong> Ce document est fourni à titre indicatif. Adaptez-le à votre situation. Un état des lieux contradictoire doit être signé par les deux parties en présence.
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

              {/* Type */}
              <div className="bg-white rounded-xl border border-slate-100 p-5">
                <h2 className="font-bold text-[#1a1a2e] text-sm mb-4">Type d&apos;état des lieux</h2>
                <div className="grid grid-cols-2 gap-2">
                  {(["entree", "sortie"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => set("typeEdl", t)}
                      className={`py-2.5 rounded-lg border text-sm font-semibold transition-all ${data.typeEdl === t ? "bg-[#1e3a5f] text-white border-[#1e3a5f]" : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"}`}
                    >
                      {t === "entree" ? "Entrée" : "Sortie"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Informations générales */}
              <div className="bg-white rounded-xl border border-slate-100 p-5">
                <h2 className="font-bold text-[#1a1a2e] text-sm mb-4">Informations générales</h2>
                <div className="space-y-3">
                  <Field label="Date de l'état des lieux">
                    <input className={inputCls} type="date" value={data.date} onChange={e => set("date", e.target.value)} />
                  </Field>
                  <Field label="Nom du bailleur">
                    <input className={inputCls} placeholder="Jean Dupont" value={data.bailleurNom} onChange={e => set("bailleurNom", e.target.value)} />
                  </Field>
                  <Field label="Nom du preneur">
                    <input className={inputCls} placeholder="Marie Martin" value={data.preneurNom} onChange={e => set("preneurNom", e.target.value)} />
                  </Field>
                  <Field label="Adresse du bien">
                    <input className={inputCls} placeholder="45 rue du Commerce" value={data.adresse} onChange={e => set("adresse", e.target.value)} />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Code postal">
                      <input className={inputCls} placeholder="13001" value={data.codePostal} onChange={e => set("codePostal", e.target.value)} />
                    </Field>
                    <Field label="Ville">
                      <input className={inputCls} placeholder="Marseille" value={data.ville} onChange={e => set("ville", e.target.value)} />
                    </Field>
                  </div>
                  <Field label="Nombre de clés remises">
                    <input className={inputCls} type="number" min="0" max="10" placeholder="2" value={data.clesRemises} onChange={e => set("clesRemises", e.target.value)} />
                  </Field>
                </div>
              </div>

              {/* Sections */}
              {SECTIONS.map((section) => (
                <div key={section.title} className="bg-white rounded-xl border border-slate-100 p-5">
                  <h2 className="font-bold text-[#1a1a2e] text-sm mb-4">{section.title}</h2>
                  <div className="space-y-4">
                    {section.elements.map((el) => {
                      const item = data.elements[el] ?? DEFAULT_ELEMENT;
                      return (
                        <div key={el}>
                          <p className="text-xs font-medium text-slate-700 mb-1.5">{el}</p>
                          <EtatSelector value={item.etat} onChange={(v) => setElement(el, { etat: v })} />
                          {item.etat !== "na" && (
                            <input
                              className={`${inputCls} mt-2 text-xs`}
                              placeholder="Observations (optionnel)"
                              value={item.commentaire}
                              onChange={e => setElement(el, { commentaire: e.target.value })}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Remarques */}
              <div className="bg-white rounded-xl border border-slate-100 p-5">
                <h2 className="font-bold text-[#1a1a2e] text-sm mb-4">Remarques générales</h2>
                <textarea
                  className={`${inputCls} resize-none`}
                  rows={3}
                  placeholder="Observations complémentaires, réserves émises…"
                  value={data.remarquesGenerales}
                  onChange={e => set("remarquesGenerales", e.target.value)}
                />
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
                <div className="p-5 max-h-[80vh] overflow-y-auto">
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
