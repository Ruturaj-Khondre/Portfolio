"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconMenu2, IconX, IconArrowUpRight } from "@tabler/icons-react";

const navItems = [
  { name: "Journey", href: "/journey", badge: true },
  { name: "Projects", href: "/projects" },
  { name: "Labs", href: "/labs" },
  { name: "Skills", href: "/skills" },
  { name: "Daily Updates", href: "/blog" },
];

export default function Nav() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-[#060608]/92 backdrop-blur-xl border-b border-zinc-900 font-editorial">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 h-[72px] flex items-center justify-between gap-4">
        {/* Left: Brand Identity */}
        <Link
          href="/"
          onClick={() => setIsMobileMenuOpen(false)}
          className="flex items-center gap-3 group shrink-0"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full bg-[#e11d2e] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 bg-[#e11d2e]" />
          </span>
          <span className="font-display uppercase text-2xl sm:text-[26px] tracking-wide text-[#f5f2eb] group-hover:text-[#ff1e2e] transition-colors">
            Ruturaj Khondre
          </span>
          <span className="hidden xl:inline-flex items-center border border-zinc-800 bg-[#0c0c10] px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.18em] text-[#8b8d98]">
            ITISS // SEC
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative px-3.5 py-2 text-[13px] font-mono uppercase tracking-[0.12em] transition-colors flex items-center gap-2 ${
                  active
                    ? "text-[#ff1e2e]"
                    : "text-[#f5f2eb]/80 hover:text-white"
                }`}
              >
                {item.badge && (
                  <span className="w-1.5 h-1.5 bg-[#e11d2e]" />
                )}
                <span>{item.name}</span>
                {active && (
                  <span className="absolute inset-x-3.5 -bottom-[19px] h-[2px] bg-[#e11d2e]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Contact CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 bg-[#e11d2e] hover:bg-[#ff1e2e] text-white px-4 py-2 text-xs font-mono font-bold uppercase tracking-[0.14em] transition-colors"
          >
            Contact
            <IconArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          className="lg:hidden p-2 border border-zinc-800 bg-[#0c0c10] text-[#f5f2eb] hover:border-[#e11d2e] hover:text-[#ff1e2e] transition-colors z-[60]"
        >
          {isMobileMenuOpen ? (
            <IconX className="w-5 h-5" />
          ) : (
            <IconMenu2 className="w-5 h-5" />
          )}
        </button>
      </div>
      </header>

      {/* Mobile Fullscreen Overlay (outside header so backdrop-blur does not clip fixed height) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[72px] z-40 bg-[#060608]/98 bg-tactical-grid flex flex-col justify-between p-8 lg:hidden overflow-y-auto font-editorial">
          <div className="flex flex-col gap-5 mt-4">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`font-display uppercase text-4xl pb-3 border-b border-zinc-900 transition-colors ${
                pathname === "/"
                  ? "text-[#ff1e2e]"
                  : "text-[#f5f2eb] hover:text-[#ff1e2e]"
              }`}
            >
              00 // Home
            </Link>

            {navItems.map((item, idx) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-display uppercase text-4xl pb-3 border-b border-zinc-900 transition-colors flex items-center justify-between ${
                  isActive(item.href)
                    ? "text-[#ff1e2e]"
                    : "text-[#f5f2eb] hover:text-[#ff1e2e]"
                }`}
              >
                <span>
                  0{idx + 1} // {item.name}
                </span>
                {item.badge && (
                  <span className="text-[11px] font-mono bg-[#e11d2e] text-white px-2 py-1 tracking-widest">
                    CDAC
                  </span>
                )}
              </Link>
            ))}

            <Link
              href="/#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 bg-[#e11d2e] text-white px-6 py-4 text-sm font-mono font-bold uppercase tracking-[0.16em]"
            >
              Get In Touch
              <IconArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="text-xs font-mono text-[#8b8d98] uppercase tracking-widest mt-10">
            CDAC ACTS Pune • PGCP-ITISS August 2026
          </p>
        </div>
      )}
    </>
  );
}
