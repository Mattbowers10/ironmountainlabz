"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon, ArrowRightIcon } from "@/components/icons";

interface Product {
  name: string;
  cas: string;
  formula: string;
  mw: string;
  purity: string;
  category: string;
  categoryColor: string;
  mechanism: string;
  description: string;
  href: string;
}

const products: Product[] = [
  {
    name: "RAD-140 (Testolone)",
    cas: "1182367-47-0",
    formula: "C₂₀H₁₆ClN₅O₂",
    mw: "393.83 g/mol",
    purity: "99.1%",
    category: "SARM",
    categoryColor: "#3b82f6",
    mechanism: "Selective androgen receptor modulator. Demonstrates tissue-selective binding affinity in AR assays. Studied in preclinical skeletal muscle and bone tissue models.",
    description: "RAD-140 is under preclinical investigation for tissue-selective androgen receptor binding properties. Published in vitro data indicates selectivity for anabolic tissues over classical steroid targets.",
    href: "#",
  },
  {
    name: "LGD-4033 (Ligandrol)",
    cas: "1165910-22-4",
    formula: "C₁₄H₁₂F₆N₂O",
    mw: "338.25 g/mol",
    purity: "98.7%",
    category: "SARM",
    categoryColor: "#3b82f6",
    mechanism: "Non-steroidal SARM with high androgen receptor binding affinity. Studied for tissue-selective anabolic activity in animal models without classical androgenic effects.",
    description: "LGD-4033 exhibits high affinity for the androgen receptor with demonstrated selectivity in preclinical models. Molecular mechanism has been characterized in published peer-reviewed literature.",
    href: "#",
  },
  {
    name: "BPC-157",
    cas: "137525-51-0",
    formula: "C₆₂H₉₈N₁₆O₂₂",
    mw: "1419.53 g/mol",
    purity: "98.5%",
    category: "Peptide",
    categoryColor: "#8b5cf6",
    mechanism: "15-amino acid peptide sequence. Investigated in cellular signaling and tissue response modeling studies. Receptor affinity and mechanism characterized in in vitro assays.",
    description: "BPC-157 is a pentadecapeptide under research investigation. Published preclinical data documents cellular receptor interactions and in vitro activity profiles. COA from ISO-accredited lab provided.",
    href: "#",
  },
  {
    name: "Ostarine (MK-2866)",
    cas: "841205-47-8",
    formula: "C₁₉H₁₄F₃N₃O₃",
    mw: "389.33 g/mol",
    purity: "99.3%",
    category: "SARM",
    categoryColor: "#3b82f6",
    mechanism: "Non-steroidal selective androgen receptor modulator. Demonstrates preferential activity in skeletal muscle and bone tissue models. AR-selective binding kinetics documented.",
    description: "Ostarine binds to the androgen receptor with tissue selectivity documented in preclinical studies. Non-steroidal structure differentiates it from classical androgen receptor agonists.",
    href: "#",
  },
  {
    name: "Follistatin-344",
    cas: "80449-31-6",
    formula: "Polypeptide",
    mw: "~37,000 Da",
    purity: "98.2%",
    category: "Peptide",
    categoryColor: "#8b5cf6",
    mechanism: "Activin-binding glycoprotein investigated for myostatin inhibition in animal models. Studied in muscle tissue culture and preclinical in vivo models. High-risk category — enhanced COA required.",
    description: "Follistatin-344 is under preclinical investigation in muscle tissue biology. Published research characterizes its interaction with activin signaling pathways in cell culture models.",
    href: "#",
  },
  {
    name: "CBD Isolate (99%+)",
    cas: "13956-29-1",
    formula: "C₂₁H₃₀O₂",
    mw: "314.47 g/mol",
    purity: "99.6%",
    category: "Cannabinoid",
    categoryColor: "#10b981",
    mechanism: "Phytocannabinoid with CB1/CB2 receptor affinity. Investigated in endocannabinoid system research and receptor binding studies. Hemp-derived isolate with residual solvent and heavy metal testing.",
    description: "CBD isolate for laboratory research applications. Third-party tested for cannabinoid profile, residual solvents, heavy metals, microbials, and mycotoxins. Full COA available for every batch.",
    href: "#",
  },
  {
    name: "Maeng Da Kratom Extract",
    cas: "N/A (botanical)",
    formula: "Standardized alkaloids",
    mw: "Mitragynine: 398.5 g/mol",
    purity: "Standardized 45:1",
    category: "Botanical",
    categoryColor: "#f59e0b",
    mechanism: "Mitragyna speciosa alkaloid extract. Primary alkaloids include mitragynine and 7-hydroxymitragynine. HPLC-standardized alkaloid concentration. Studied for opioid receptor binding mechanisms.",
    description: "Maeng Da kratom extract standardized for alkaloid concentration by HPLC analysis. Full traceability from botanical source through extraction and testing. For laboratory research only.",
    href: "#",
  },
  {
    name: "MK-677 (Ibutamoren)",
    cas: "159634-47-6",
    formula: "C₂₇H₃₆N₄O₅S",
    mw: "624.77 g/mol",
    purity: "98.9%",
    category: "GH Secretagogue",
    categoryColor: "#ef4444",
    mechanism: "Ghrelin receptor agonist and growth hormone secretagogue. Stimulates GH and IGF-1 release through ghrelin receptor activation. Preclinical data documents bone density parameters in animal models.",
    description: "MK-677 is a non-peptide ghrelin receptor agonist under preclinical investigation. Note: GH secretagogues carry enhanced compliance requirements. Zero tolerance for dosing language. Research use only.",
    href: "#",
  },
];

export function CustomerStoriesCarousel() {
  const [index, setIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setCardsPerPage(1);
      else if (window.innerWidth < 1024) setCardsPerPage(2);
      else setCardsPerPage(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, products.length - cardsPerPage);
  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(maxIndex, i + 1));

  return (
    <section className="py-16 md:py-24" style={{ borderTop: "1px solid var(--border-soft)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div className="max-w-xl">
            <p
              className="text-[11px] font-mono font-semibold uppercase tracking-widest mb-3"
              style={{ color: "var(--brand)" }}
            >
              Research Catalog
            </p>
            <h2
              className="text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em]"
              style={{ color: "var(--text-main)" }}
            >
              Featured research compounds.
            </h2>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={prev}
              disabled={index === 0}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-150"
              style={{
                border: "1px solid var(--border-sub)",
                color: index === 0 ? "var(--text-sub)" : "var(--text-main)",
                opacity: index === 0 ? 0.4 : 1,
              }}
              aria-label="Previous"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              disabled={index >= maxIndex}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-150"
              style={{
                border: "1px solid var(--border-sub)",
                color: index >= maxIndex ? "var(--text-sub)" : "var(--text-main)",
                opacity: index >= maxIndex ? 0.4 : 1,
              }}
              aria-label="Next"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden">
          <div
            className="flex gap-4 transition-transform duration-300 ease-out"
            style={{
              transform: `translateX(calc(-${index} * (100% / ${cardsPerPage} + 16px / ${cardsPerPage})))`,
            }}
          >
            {products.map((product) => (
              <div
                key={product.name}
                className="shrink-0 rounded-2xl p-5 flex flex-col gap-4 transition-all duration-200"
                style={{
                  width: `calc(${100 / cardsPerPage}% - ${(16 * (cardsPerPage - 1)) / cardsPerPage}px)`,
                  border: "1px solid var(--border-soft)",
                  backgroundColor: "var(--background-main)",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.03)",
                }}
              >
                {/* Category badge */}
                <div className="flex items-center justify-between">
                  <span
                    className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                    style={{
                      backgroundColor: `${product.categoryColor}18`,
                      color: product.categoryColor,
                    }}
                  >
                    {product.category}
                  </span>
                  <span
                    className="text-[11px] font-mono"
                    style={{ color: "var(--text-sub)" }}
                  >
                    {product.purity} pure
                  </span>
                </div>

                {/* Name + CAS */}
                <div>
                  <h3
                    className="text-[17px] font-semibold tracking-[-0.02em] mb-0.5"
                    style={{ color: "var(--text-main)" }}
                  >
                    {product.name}
                  </h3>
                  <p
                    className="text-[11px] font-mono"
                    style={{ color: "var(--text-sub)" }}
                  >
                    CAS: {product.cas} · MW: {product.mw}
                  </p>
                </div>

                {/* Mechanism */}
                <p
                  className="text-[13px] leading-relaxed flex-1"
                  style={{ color: "var(--text-soft)" }}
                >
                  {product.mechanism}
                </p>

                {/* Research disclaimer */}
                <div
                  className="rounded-xl px-3 py-2"
                  style={{
                    backgroundColor: "var(--background-soft)",
                    border: "1px solid var(--border-soft)",
                  }}
                >
                  <p
                    className="text-[11px] leading-snug"
                    style={{ color: "var(--text-sub)" }}
                  >
                    Research use only. Not for human consumption. COA available.
                  </p>
                </div>

                <Link
                  href={product.href}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium w-fit transition-colors duration-150"
                  style={{ color: "var(--brand)" }}
                >
                  View compound details
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile nav */}
        <div className="flex md:hidden items-center justify-center gap-3 mt-6">
          <button
            onClick={prev}
            disabled={index === 0}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              border: "1px solid var(--border-sub)",
              opacity: index === 0 ? 0.4 : 1,
            }}
          >
            <ChevronLeftIcon className="w-4 h-4" style={{ color: "var(--text-main)" }} />
          </button>
          <span
            className="text-[13px]"
            style={{ color: "var(--text-sub)" }}
          >
            {index + 1} / {maxIndex + 1}
          </span>
          <button
            onClick={next}
            disabled={index >= maxIndex}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              border: "1px solid var(--border-sub)",
              opacity: index >= maxIndex ? 0.4 : 1,
            }}
          >
            <ChevronRightIcon className="w-4 h-4" style={{ color: "var(--text-main)" }} />
          </button>
        </div>
      </div>
    </section>
  );
}
