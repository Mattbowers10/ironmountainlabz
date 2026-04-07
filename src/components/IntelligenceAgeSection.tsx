"use client";

import Link from "next/link";
import { ArrowRightIcon, FlaskIcon, MoleculeIcon, LeafIcon, MicroscopeIcon } from "@/components/icons";
import { JSX } from "react";

interface CategoryCard {
  tag: string;
  title: string;
  description: string;
  detail: string;
  icon: JSX.Element;
  href: string;
}

const categories: CategoryCard[] = [
  {
    tag: "AR Modulators",
    title: "SARMs",
    description:
      "Selective androgen receptor modulators under active preclinical investigation. Receptor-selective binding kinetics studied in in vitro assays and animal models. Non-steroidal structure with tissue-selective activity profiles documented in published literature.",
    detail: "RAD-140 · LGD-4033 · MK-677 · Ostarine · Cardarine · YK-11 · S4",
    icon: <MoleculeIcon className="w-5 h-5" />,
    href: "#",
  },
  {
    tag: "Amino Acid Sequences",
    title: "Peptides",
    description:
      "Research-grade peptide compounds with documented amino acid sequences, receptor affinity data, and published preclinical literature. Full COA from ISO-accredited third-party laboratories included with every order.",
    detail: "BPC-157 · TB-500 · Follistatin · Semax · DSIP · MOTS-C · CJC-1295",
    icon: <FlaskIcon className="w-5 h-5" />,
    href: "#",
  },
  {
    tag: "Botanical Alkaloids",
    title: "Kratom & Botanicals",
    description:
      "Mitragyna speciosa leaf alkaloid extracts and other botanical research compounds. Standardized alkaloid concentration documented by HPLC analysis. Sourced from verified botanical suppliers with full traceability.",
    detail: "Maeng Da · Red Bali · Green Malay · White Borneo · Gold Reserve",
    icon: <LeafIcon className="w-5 h-5" />,
    href: "#",
  },
  {
    tag: "Cannabinoid Research",
    title: "Cannabis Extracts",
    description:
      "Hemp-derived cannabinoid compounds including CBD, CBG, CBN, and minor cannabinoid isolates for laboratory research. Third-party tested for cannabinoid profile, residual solvents, heavy metals, and microbials.",
    detail: "CBD Isolate · CBG · CBN · Delta-8 · CBDV · THCV · Full Spectrum",
    icon: <MicroscopeIcon className="w-5 h-5" />,
    href: "#",
  },
];

export function IntelligenceAgeSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mb-12">
          <p
            className="text-[11px] font-mono font-semibold uppercase tracking-widest mb-3"
            style={{ color: "var(--brand)" }}
          >
            Research Categories
          </p>
          <h2
            className="text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em] mb-4"
            style={{ color: "var(--text-main)" }}
          >
            Every compound category.<br />Fully documented.
          </h2>
          <p
            className="text-[16px] leading-relaxed"
            style={{ color: "var(--text-soft)" }}
          >
            Iron Mountain Labz carries research-grade compounds across four primary categories.
            All products are for laboratory research purposes only — not for human consumption.
          </p>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="group relative rounded-2xl p-6 flex flex-col gap-4 transition-all duration-200"
              style={{
                border: "1px solid var(--border-soft)",
                backgroundColor: "var(--background-main)",
                boxShadow: "0 2px 4px rgba(0,0,0,0.03)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-sub)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-soft)";
              }}
            >
              {/* Tag + icon */}
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: "var(--brand-light)",
                    color: "var(--brand)",
                  }}
                >
                  {cat.icon}
                  {cat.tag}
                </span>
              </div>

              {/* Title + description */}
              <div>
                <h3
                  className="text-[20px] font-semibold tracking-[-0.02em] mb-2"
                  style={{ color: "var(--text-main)" }}
                >
                  {cat.title}
                </h3>
                <p
                  className="text-[14px] leading-relaxed"
                  style={{ color: "var(--text-soft)" }}
                >
                  {cat.description}
                </p>
              </div>

              {/* Compound list */}
              <p
                className="text-[12px] font-mono tracking-wide mt-auto"
                style={{ color: "var(--text-sub)" }}
              >
                {cat.detail}
              </p>

              {/* CTA link */}
              <Link
                href={cat.href}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors duration-150 w-fit"
                style={{ color: "var(--brand)" }}
              >
                Explore {cat.title}
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>

        {/* Research disclaimer */}
        <p
          className="mt-8 text-[12px] text-center max-w-3xl mx-auto leading-relaxed"
          style={{ color: "var(--text-sub)" }}
        >
          All products are for laboratory research purposes only. Not intended for human consumption,
          animal use, or any application other than scientific investigation. For researcher use only.
        </p>
      </div>
    </section>
  );
}
