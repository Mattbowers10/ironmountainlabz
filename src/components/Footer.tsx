"use client";

import Link from "next/link";
import { IMLLogo, InstagramIcon, TwitterXIcon, FacebookIcon, StatusDotIcon } from "./icons";

const footerLinks = [
  {
    heading: "Products",
    links: [
      { label: "SARMs", href: "#" },
      { label: "Peptides", href: "#" },
      { label: "Cannabis Extracts", href: "#" },
      { label: "Kratom & Botanicals", href: "#" },
      { label: "Nootropics", href: "#" },
      { label: "Combination Kits", href: "#" },
    ],
  },
  {
    heading: "Research",
    links: [
      { label: "COA Library", href: "#" },
      { label: "Compound Index", href: "#" },
      { label: "Research Articles", href: "#" },
      { label: "Mechanism of Action", href: "#" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About IML", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Wholesale", href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms of Service", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Research Use Policy", href: "#" },
      { label: "Shipping Policy", href: "#" },
      { label: "Refund Policy", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border-soft)" }}>
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <IMLLogo className="w-7 h-7" />
              <span
                className="text-[14px] font-semibold tracking-tight"
                style={{ color: "var(--text-main)" }}
              >
                Iron Mountain Labz
              </span>
            </Link>
            <p
              className="text-[13px] leading-relaxed mb-5 max-w-xs"
              style={{ color: "var(--text-sub)" }}
            >
              Premium research-grade compounds for laboratory and scientific investigation.
              Every product backed by third-party Certificate of Analysis.
            </p>
            <div className="flex items-center gap-1 mb-5">
              <StatusDotIcon className="w-2 h-2" style={{ color: "#22c55e" }} />
              <span className="text-[12px]" style={{ color: "var(--text-sub)" }}>
                All systems operational
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="#"
                className="p-2 rounded-lg transition-opacity hover:opacity-70"
                style={{ color: "var(--text-sub)" }}
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="p-2 rounded-lg transition-opacity hover:opacity-70"
                style={{ color: "var(--text-sub)" }}
                aria-label="X / Twitter"
              >
                <TwitterXIcon className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="p-2 rounded-lg transition-opacity hover:opacity-70"
                style={{ color: "var(--text-sub)" }}
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.heading} className="col-span-1">
              <p
                className="text-[11px] font-semibold uppercase tracking-widest mb-3"
                style={{ color: "var(--text-main)" }}
              >
                {col.heading}
              </p>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] transition-colors duration-150"
                      style={{ color: "var(--text-sub)" }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.color = "var(--text-main)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.color = "var(--text-sub)";
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Compliance disclaimer */}
      <div
        className="border-t"
        style={{
          borderColor: "var(--border-soft)",
          backgroundColor: "var(--background-soft)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <p
            className="text-[11px] leading-relaxed mb-4"
            style={{ color: "var(--text-sub)" }}
          >
            <strong style={{ color: "var(--text-soft)" }}>RESEARCH USE ONLY DISCLAIMER:</strong>{" "}
            All products sold by Iron Mountain Labz are intended for laboratory research purposes
            only and are not approved for human consumption, veterinary use, or any other use. The
            information contained on this website is provided for informational purposes and is not
            intended as medical advice. Products are not evaluated by the FDA and are not intended
            to diagnose, treat, cure, or prevent any disease. Customers assume full responsibility
            for the lawful use of these products in accordance with all applicable federal, state,
            and local regulations. By purchasing from this site, you confirm you are 21 years of
            age or older and that products are for legitimate laboratory research purposes only.
          </p>
          <div
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3"
          >
            <p
              className="text-[11px]"
              style={{ color: "var(--text-sub)" }}
            >
              © {new Date().getFullYear()} Iron Mountain Labz. All rights reserved.
            </p>
            <p
              className="text-[11px]"
              style={{ color: "var(--text-sub)" }}
            >
              Not for human consumption · For laboratory research use only · Age 21+ required
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
