import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export function StartBuildingCta() {
  return (
    <section
      className="py-20 md:py-28 px-6 text-center"
      style={{ borderTop: "1px solid var(--border-soft)" }}
    >
      <div className="max-w-3xl mx-auto">
        <p
          className="text-[11px] font-mono font-semibold uppercase tracking-widest mb-4"
          style={{ color: "var(--brand)" }}
        >
          Ready to Order
        </p>
        <h2
          className="text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-tight tracking-[-0.03em] mb-5"
          style={{ color: "var(--text-main)" }}
        >
          Research-grade compounds,{" "}
          <span style={{ color: "var(--brand)" }}>forged</span> for precision.
        </h2>
        <p
          className="text-[16px] leading-relaxed mb-8 max-w-xl mx-auto"
          style={{ color: "var(--text-soft)" }}
        >
          Every compound backed by a third-party Certificate of Analysis. Researchers 21+ can
          browse our full catalog and order with confidence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
          <Link
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[15px] font-medium transition-opacity duration-150 hover:opacity-90"
            style={{
              backgroundColor: "var(--brand)",
              color: "#ffffff",
              boxShadow: "0 1px 3px rgba(0,0,0,0.12)",
            }}
          >
            Browse Full Catalog
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
          <Link
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[15px] font-medium transition-opacity duration-150 hover:opacity-90"
            style={{
              backgroundColor: "var(--background-main)",
              color: "var(--text-main)",
              border: "1px solid var(--border-sub)",
            }}
          >
            Quickstart →
          </Link>
        </div>

        <p
          className="text-[12px] leading-relaxed max-w-2xl mx-auto"
          style={{ color: "var(--text-sub)" }}
        >
          For laboratory research purposes only. Not for human consumption. Age 21+ required.
          By purchasing, you confirm compliance with all applicable federal, state, and local regulations.
        </p>
      </div>
    </section>
  );
}
