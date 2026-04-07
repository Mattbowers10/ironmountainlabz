import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon, FlaskIcon } from "./icons";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden pt-24 md:pt-36 pb-16 md:pb-24">
      {/* Hero background image */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          priority
          className="object-cover object-center"
          style={{
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.1) 85%, transparent 100%)",
          }}
        />
        {/* Dark overlay to ensure text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,11,13,0.45) 0%, rgba(10,11,13,0.3) 50%, rgba(10,11,13,0.85) 100%)",
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
        {/* Research badge */}
        <div className="flex justify-center mb-6 animate-fade-in">
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[12px] font-mono font-semibold uppercase tracking-widest"
            style={{
              backgroundColor: "var(--brand-light)",
              color: "var(--brand)",
              border: "1px solid color-mix(in srgb, var(--brand) 20%, transparent)",
            }}
          >
            <FlaskIcon className="w-3.5 h-3.5" />
            For Laboratory Research Only
          </span>
        </div>

        {/* Headline */}
        <h1
          className="text-[clamp(2.25rem,6vw,4rem)] font-semibold leading-[1.1] tracking-[-0.04em] mb-6 animate-fade-in-up"
          style={{ color: "var(--text-main)", animationDelay: "0.05s" }}
        >
          Research-Grade Compounds.{" "}
          <span style={{ color: "var(--brand)" }}>Forged</span>{" "}
          for Precision.
        </h1>

        {/* Subheadline */}
        <p
          className="text-[clamp(1rem,2.5vw,1.2rem)] leading-relaxed max-w-2xl mx-auto mb-10 animate-fade-in-up"
          style={{ color: "var(--text-soft)", animationDelay: "0.1s" }}
        >
          Premium research chemicals for laboratory and scientific investigation. Every compound
          backed by third-party Certificates of Analysis. SARMs, peptides, botanical extracts, and more.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in-up"
          style={{ animationDelay: "0.15s" }}
        >
          <Link
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[15px] font-medium transition-opacity duration-150 hover:opacity-90"
            style={{
              backgroundColor: "var(--background-invert)",
              color: "var(--text-invert)",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            }}
          >
            Browse Research Compounds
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
            View COA Library
          </Link>
        </div>

        {/* Trust signal row */}
        <div
          className="flex flex-wrap items-center justify-center gap-6 mt-12 animate-fade-in"
          style={{ animationDelay: "0.25s" }}
        >
          {[
            "Third-Party Lab Tested",
            "≥98% Purity Standards",
            "COA on Every Product",
            "21+ Research Verification",
          ].map((signal) => (
            <span
              key={signal}
              className="flex items-center gap-1.5 text-[13px] font-medium"
              style={{ color: "var(--text-sub)" }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: "var(--brand)" }}
              />
              {signal}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
