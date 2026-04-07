import Link from "next/link";
import { ArrowRightIcon } from "./icons";

interface CategoryCard {
  name: string;
  description: string;
  compoundCount: string;
  featured: string[];
  note?: string;
  highlighted?: boolean;
  href: string;
}

const categories: CategoryCard[] = [
  {
    name: "SARMs",
    description:
      "Selective androgen receptor modulators for laboratory receptor binding and tissue selectivity research. Non-steroidal structure. Full COA from accredited labs.",
    compoundCount: "12+ compounds",
    featured: ["RAD-140", "LGD-4033", "MK-677", "Ostarine", "Cardarine", "YK-11"],
    href: "#",
  },
  {
    name: "Peptides",
    description:
      "Research-grade amino acid sequences for in vitro receptor assay, cellular signaling, and preclinical investigation. Purity ≥98% verified by HPLC and mass spectrometry.",
    compoundCount: "20+ compounds",
    featured: ["BPC-157", "TB-500", "Follistatin", "Semax", "DSIP", "CJC-1295"],
    highlighted: true,
    note: "Most comprehensive catalog",
    href: "#",
  },
  {
    name: "Botanicals & Extracts",
    description:
      "Kratom alkaloid extracts, CBD isolates, cannabinoid compounds, and other standardized botanical research materials with full traceability and third-party lab documentation.",
    compoundCount: "15+ compounds",
    featured: ["Maeng Da", "Red Bali", "CBD Isolate", "CBG", "CBN", "Delta-8"],
    href: "#",
  },
];

export function PricingPreview() {
  return (
    <section className="py-16 md:py-24" style={{ borderTop: "1px solid var(--border-soft)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p
              className="text-[11px] font-mono font-semibold uppercase tracking-widest mb-3"
              style={{ color: "var(--brand)" }}
            >
              Shop by Category
            </p>
            <h2
              className="text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em]"
              style={{ color: "var(--text-main)" }}
            >
              Browse research compound categories.
            </h2>
          </div>
          <Link
            href="#"
            className="hidden md:inline-flex items-center gap-1.5 text-[14px] font-medium"
            style={{ color: "var(--brand)" }}
          >
            All products
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>

        {/* Category cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="relative flex flex-col gap-5 p-6 rounded-2xl"
              style={{
                border: cat.highlighted
                  ? "1px solid var(--brand)"
                  : "1px solid var(--border-soft)",
                backgroundColor: "var(--background-main)",
                boxShadow: cat.highlighted ? "0 0 0 1px color-mix(in srgb, var(--brand) 15%, transparent)" : undefined,
              }}
            >
              {cat.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span
                    className="px-3 py-1 rounded-full text-[11px] font-semibold"
                    style={{
                      backgroundColor: "var(--brand)",
                      color: "var(--background-main)",
                    }}
                  >
                    {cat.note}
                  </span>
                </div>
              )}

              <div>
                <h3
                  className="text-[22px] font-semibold tracking-tight mb-1"
                  style={{ color: "var(--text-main)" }}
                >
                  {cat.name}
                </h3>
                <p
                  className="text-[12px] font-mono"
                  style={{ color: "var(--text-sub)" }}
                >
                  {cat.compoundCount}
                </p>
              </div>

              <p
                className="text-[14px] leading-relaxed"
                style={{ color: "var(--text-soft)" }}
              >
                {cat.description}
              </p>

              {/* Compound tags */}
              <div className="flex flex-wrap gap-1.5">
                {cat.featured.map((compound) => (
                  <span
                    key={compound}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-medium"
                    style={{
                      backgroundColor: "var(--background-soft)",
                      color: "var(--text-soft)",
                      border: "1px solid var(--border-soft)",
                    }}
                  >
                    {compound}
                  </span>
                ))}
              </div>

              <Link
                href={cat.href}
                className="mt-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-[14px] font-medium transition-opacity duration-150 hover:opacity-90"
                style={
                  cat.highlighted
                    ? {
                        backgroundColor: "var(--background-invert)",
                        color: "var(--text-invert)",
                      }
                    : {
                        backgroundColor: "var(--background-main)",
                        color: "var(--text-main)",
                        border: "1px solid var(--border-sub)",
                      }
                }
              >
                Browse {cat.name}
              </Link>
            </div>
          ))}
        </div>

        {/* Research disclaimer */}
        <p
          className="mt-8 text-[12px] text-center max-w-3xl mx-auto leading-relaxed"
          style={{ color: "var(--text-sub)" }}
        >
          All products are for laboratory research purposes only. Not for human consumption,
          animal use, or any purpose other than scientific investigation. Customers must be 21+ and
          agree to research-only terms at checkout.
        </p>
      </div>
    </section>
  );
}
