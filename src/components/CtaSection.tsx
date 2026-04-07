"use client";

import Link from "next/link";
import { ArrowRightIcon } from "./icons";

const articles = [
  {
    tag: "SARMs Research",
    title: "Mechanism of Action: Selective Androgen Receptor Modulators",
    excerpt:
      "An overview of how SARMs achieve tissue-selective binding and what distinguishes receptor-selective modulators from classical androgens in preclinical literature.",
    href: "#",
  },
  {
    tag: "Peptide Science",
    title: "Amino Acid Sequence Analysis in Research Peptide Compounds",
    excerpt:
      "Understanding peptide structure, receptor affinity data, and how published in vitro studies characterize mechanism of action for research compounds.",
    href: "#",
  },
  {
    tag: "Regulatory",
    title: "The Research Chemical Regulatory Landscape in 2026",
    excerpt:
      "An educational overview of FDA, DEA, and FTC frameworks governing research chemicals. What researchers need to understand about the legal context.",
    href: "#",
  },
];

export function CtaSection() {
  return (
    <section className="py-16 md:py-24" style={{ borderTop: "1px solid var(--border-soft)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div className="max-w-xl">
            <p
              className="text-[11px] font-mono font-semibold uppercase tracking-widest mb-3"
              style={{ color: "var(--brand)" }}
            >
              Research Library
            </p>
            <h2
              className="text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em]"
              style={{ color: "var(--text-main)" }}
            >
              Educational resources for researchers.
            </h2>
          </div>
          <Link
            href="#"
            className="hidden md:inline-flex items-center gap-1.5 text-[14px] font-medium"
            style={{ color: "var(--brand)" }}
          >
            All articles
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {articles.map((article) => (
            <Link
              key={article.title}
              href={article.href}
              className="group flex flex-col gap-4 p-6 rounded-2xl transition-all duration-200"
              style={{
                border: "1px solid var(--border-soft)",
                backgroundColor: "var(--background-main)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-sub)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-soft)";
              }}
            >
              <span
                className="text-[11px] font-mono font-semibold uppercase tracking-wider w-fit px-2.5 py-1 rounded-full"
                style={{
                  backgroundColor: "var(--brand-light)",
                  color: "var(--brand)",
                }}
              >
                {article.tag}
              </span>
              <h3
                className="text-[16px] font-semibold leading-snug tracking-[-0.01em]"
                style={{ color: "var(--text-main)" }}
              >
                {article.title}
              </h3>
              <p
                className="text-[14px] leading-relaxed flex-1"
                style={{ color: "var(--text-soft)" }}
              >
                {article.excerpt}
              </p>
              <span
                className="inline-flex items-center gap-1.5 text-[13px] font-medium mt-auto"
                style={{ color: "var(--brand)" }}
              >
                Read article
                <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>

        <p
          className="mt-8 text-[12px] text-center max-w-3xl mx-auto leading-relaxed"
          style={{ color: "var(--text-sub)" }}
        >
          Articles discuss scientific literature for informational purposes only. References to published studies do not
          constitute claims of human efficacy. All compounds are for laboratory research purposes only.
        </p>
      </div>
    </section>
  );
}
