import Link from "next/link";
import { ArrowRightIcon, ShieldCheckIcon, CertificateIcon, MicroscopeIcon } from "@/components/icons";

const qualityPillars = [
  {
    icon: <CertificateIcon className="w-5 h-5" />,
    title: "Certificate of Analysis",
    description:
      "Every product ships with a third-party COA from ISO 17025-accredited laboratories confirming identity, purity, and absence of contaminants.",
  },
  {
    icon: <MicroscopeIcon className="w-5 h-5" />,
    title: "HPLC & Mass Spec Verified",
    description:
      "High-performance liquid chromatography and mass spectrometry analysis confirms ≥98% purity for all research compounds before release.",
  },
  {
    icon: <ShieldCheckIcon className="w-5 h-5" />,
    title: "No Proprietary Blends",
    description:
      "Exact molecular weight, CAS number, and structural formula disclosed for every compound. Full transparency, no black-box formulations.",
  },
];

export function AnthropicSpotlight() {
  return (
    <section className="py-16 md:py-24" style={{ borderTop: "1px solid var(--border-soft)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: content */}
          <div>
            <p
              className="text-[11px] font-mono font-semibold uppercase tracking-widest mb-3"
              style={{ color: "var(--brand)" }}
            >
              Purity Standards
            </p>
            <h2
              className="text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em] mb-5"
              style={{ color: "var(--text-main)" }}
            >
              Research-grade quality you can verify.
            </h2>
            <p
              className="text-[16px] leading-relaxed mb-8"
              style={{ color: "var(--text-soft)" }}
            >
              Iron Mountain Labz maintains strict quality standards for all research compounds.
              Independent laboratory verification is not optional — it is the baseline. Every
              batch is tested before it reaches our catalog.
            </p>

            <div className="flex flex-col gap-5 mb-8">
              {qualityPillars.map((pillar) => (
                <div key={pillar.title} className="flex gap-4">
                  <div
                    className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      backgroundColor: "var(--brand-light)",
                      color: "var(--brand)",
                    }}
                  >
                    {pillar.icon}
                  </div>
                  <div>
                    <h3
                      className="text-[15px] font-semibold mb-1"
                      style={{ color: "var(--text-main)" }}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className="text-[14px] leading-relaxed"
                      style={{ color: "var(--text-soft)" }}
                    >
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="#"
              className="inline-flex items-center gap-2 text-[14px] font-medium transition-colors duration-150"
              style={{ color: "var(--brand)" }}
            >
              Browse COA Library
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          {/* Right: purity card visual */}
          <div className="relative">
            <div
              className="rounded-3xl p-8 relative overflow-hidden"
              style={{
                border: "1px solid var(--border-soft)",
                backgroundColor: "var(--background-soft)",
              }}
            >
              {/* Decorative brand gradient */}
              <div
                className="absolute top-0 right-0 w-48 h-48 rounded-full -translate-y-1/4 translate-x-1/4 pointer-events-none"
                style={{
                  background: "radial-gradient(circle, color-mix(in srgb, var(--brand) 15%, transparent), transparent 70%)",
                }}
                aria-hidden="true"
              />

              <p
                className="text-[11px] font-mono font-semibold uppercase tracking-widest mb-6"
                style={{ color: "var(--text-sub)" }}
              >
                Sample COA Summary
              </p>

              {/* Compound card */}
              <div
                className="rounded-2xl p-5 mb-4"
                style={{
                  backgroundColor: "var(--background-main)",
                  border: "1px solid var(--border-soft)",
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p
                      className="text-[18px] font-semibold tracking-tight"
                      style={{ color: "var(--text-main)" }}
                    >
                      RAD-140
                    </p>
                    <p
                      className="text-[12px] font-mono"
                      style={{ color: "var(--text-sub)" }}
                    >
                      CAS: 1182367-47-0
                    </p>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                    style={{
                      backgroundColor: "color-mix(in srgb, #22c55e 15%, transparent)",
                      color: "#16a34a",
                    }}
                  >
                    PASS
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Purity", value: "99.1%" },
                    { label: "MW", value: "393.83 g/mol" },
                    { label: "Formula", value: "C₂₀H₁₆ClN₅O₂" },
                    { label: "Lab", value: "ISO 17025 Cert." },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl p-3"
                      style={{
                        backgroundColor: "var(--background-soft)",
                        border: "1px solid var(--border-soft)",
                      }}
                    >
                      <p
                        className="text-[10px] font-mono uppercase tracking-wider mb-1"
                        style={{ color: "var(--text-sub)" }}
                      >
                        {item.label}
                      </p>
                      <p
                        className="text-[14px] font-semibold"
                        style={{ color: "var(--text-main)" }}
                      >
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p
                className="text-[11px] leading-snug text-center"
                style={{ color: "var(--text-sub)" }}
              >
                For research purposes only. Not approved for human consumption.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
