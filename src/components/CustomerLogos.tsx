const trustSignals = [
  { label: "ISO 17025 Accredited", sub: "Third-Party Testing" },
  { label: "HPLC Verified", sub: "Purity Analysis" },
  { label: "Mass Spectrometry", sub: "Identity Confirmed" },
  { label: "≥98% Purity", sub: "Guaranteed Per Batch" },
  { label: "No Fillers", sub: "Pure Research Compounds" },
  { label: "Full Traceability", sub: "Batch Documentation" },
  { label: "Secure Packaging", sub: "Tamper-Evident Seals" },
  { label: "Fast Dispatch", sub: "Same-Day Processing" },
];

export function CustomerLogos() {
  return (
    <section className="py-14 md:py-20" style={{ borderTop: "1px solid var(--border-soft)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p
          className="text-[12px] font-mono font-semibold uppercase tracking-widest text-center mb-10"
          style={{ color: "var(--text-sub)" }}
        >
          Quality Assurance Standards
        </p>

        {/* Scrolling marquee */}
        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div
            className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{
              background: "linear-gradient(to right, var(--background-main), transparent)",
            }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{
              background: "linear-gradient(to left, var(--background-main), transparent)",
            }}
          />

          <div className="flex gap-4 animate-marquee w-max">
            {[...trustSignals, ...trustSignals].map((signal, i) => (
              <div
                key={i}
                className="shrink-0 flex flex-col items-center justify-center px-6 py-4 rounded-2xl min-w-[160px]"
                style={{
                  border: "1px solid var(--border-soft)",
                  backgroundColor: "var(--background-soft)",
                }}
              >
                <p
                  className="text-[13px] font-semibold text-center leading-tight"
                  style={{ color: "var(--text-main)" }}
                >
                  {signal.label}
                </p>
                <p
                  className="text-[11px] mt-1 text-center"
                  style={{ color: "var(--text-sub)" }}
                >
                  {signal.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
