"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  IMLLogo,
  ChevronDownIcon,
  MenuIcon,
  XIcon,
} from "./icons";

interface DropdownItem {
  label: string;
  description: string;
  href: string;
}

interface NavGroup {
  label: string;
  items: DropdownItem[];
}

const navGroups: NavGroup[] = [
  {
    label: "Products",
    items: [
      { label: "SARMs", description: "Selective androgen receptor modulators for laboratory research", href: "#" },
      { label: "Peptides", description: "Research-grade peptide compounds with full COA documentation", href: "#" },
      { label: "Cannabis Extracts", description: "Hemp-derived cannabinoid compounds for research applications", href: "#" },
      { label: "Kratom", description: "Botanical alkaloid extracts for scientific study", href: "#" },
      { label: "Nootropics", description: "Cognitive research compounds for laboratory investigation", href: "#" },
    ],
  },
  {
    label: "Research",
    items: [
      { label: "COA Library", description: "Third-party certificates of analysis for all compounds", href: "#" },
      { label: "Research Articles", description: "Peer-reviewed preclinical study references and summaries", href: "#" },
      { label: "Compound Index", description: "CAS numbers, molecular weights, and structural data", href: "#" },
    ],
  },
];

const navLinks = [
  { label: "About", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Contact", href: "#" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled
          ? "color-mix(in srgb, var(--background-main) 92%, transparent)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border-soft)" : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <IMLLogo className="w-8 h-8" />
            <span
              className="text-[15px] font-semibold tracking-tight"
              style={{ color: "var(--text-main)" }}
            >
              Iron Mountain Labz
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" ref={dropdownRef}>
            {navGroups.map((group) => (
              <div key={group.label} className="relative">
                <button
                  className="flex items-center gap-1 px-3 py-2 text-[14px] font-medium rounded-lg transition-colors duration-150"
                  style={{ color: "var(--text-soft)" }}
                  onMouseEnter={() => setActiveDropdown(group.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                  onClick={() =>
                    setActiveDropdown(activeDropdown === group.label ? null : group.label)
                  }
                >
                  {group.label}
                  <ChevronDownIcon
                    className="w-3.5 h-3.5 transition-transform duration-150"
                    style={{
                      transform:
                        activeDropdown === group.label ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  />
                </button>

                {activeDropdown === group.label && (
                  <div
                    className="absolute top-full left-0 mt-1 w-72 rounded-2xl overflow-hidden"
                    style={{
                      backgroundColor: "var(--background-main)",
                      border: "1px solid var(--border-soft)",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                    }}
                    onMouseEnter={() => setActiveDropdown(group.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <div className="p-2">
                      {group.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="flex flex-col gap-0.5 px-3 py-2.5 rounded-xl transition-colors duration-150"
                          style={{ color: "var(--text-main)" }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.backgroundColor =
                              "var(--background-soft)";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                          }}
                        >
                          <span className="text-[13px] font-medium">{item.label}</span>
                          <span
                            className="text-[12px] leading-snug"
                            style={{ color: "var(--text-sub)" }}
                          >
                            {item.description}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-3 py-2 text-[14px] font-medium rounded-lg transition-colors duration-150"
                style={{ color: "var(--text-soft)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--text-main)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--text-soft)";
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <Link
              href="#"
              className="hidden md:inline-flex items-center px-4 py-2 rounded-full text-[14px] font-medium transition-opacity duration-150 hover:opacity-90"
              style={{
                backgroundColor: "var(--background-invert)",
                color: "var(--text-invert)",
              }}
            >
              Shop Now
            </Link>

            <button
              className="md:hidden p-2 rounded-lg"
              style={{ color: "var(--text-sub)" }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <XIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t"
          style={{
            backgroundColor: "var(--background-main)",
            borderColor: "var(--border-soft)",
          }}
        >
          <div className="px-6 py-4 flex flex-col gap-1">
            {navGroups.map((group) => (
              <div key={group.label}>
                <p
                  className="text-[11px] font-semibold uppercase tracking-widest px-3 pt-4 pb-1"
                  style={{ color: "var(--text-sub)" }}
                >
                  {group.label}
                </p>
                {group.items.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block px-3 py-2 text-[14px] font-medium rounded-lg"
                    style={{ color: "var(--text-soft)" }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="border-t mt-3 pt-3" style={{ borderColor: "var(--border-soft)" }}>
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block px-3 py-2 text-[14px] font-medium rounded-lg"
                  style={{ color: "var(--text-soft)" }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="#"
                className="mt-3 flex items-center justify-center px-4 py-2.5 rounded-full text-[14px] font-medium"
                style={{
                  backgroundColor: "var(--background-invert)",
                  color: "var(--text-invert)",
                }}
                onClick={() => setMobileOpen(false)}
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
