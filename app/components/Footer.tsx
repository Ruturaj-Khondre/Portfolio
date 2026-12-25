import React from "react";
import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="relative bg-[#060608] text-[#8b8d98] py-14 border-t border-zinc-900 font-editorial">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-[#e11d2e]" />
            <span className="font-display uppercase text-3xl tracking-wide text-[#f5f2eb]">
              Ruturaj Khondre
            </span>
          </div>
          <p className="text-sm text-[#8b8d98] max-w-sm leading-relaxed">
            CDAC PGCP-ITISS Scholar specializing in Enterprise Networking, Active Directory & Linux Hardening, SOC/SIEM Operations, and Cloud DevSecOps.
          </p>
          <div className="flex gap-3 mt-2">
            <a
              href="https://github.com/RuturajKhondre"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 bg-[#0c0c10] border border-zinc-800 hover:border-[#e11d2e] hover:text-[#ff1e2e] text-[#f5f2eb] flex items-center justify-center transition-colors"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/ruturaj-khondre"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 bg-[#0c0c10] border border-zinc-800 hover:border-[#e11d2e] hover:text-[#ff1e2e] text-[#f5f2eb] flex items-center justify-center transition-colors"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:contact@ruturaj.dev"
              aria-label="Email"
              className="w-9 h-9 bg-[#0c0c10] border border-zinc-800 hover:border-[#e11d2e] hover:text-[#ff1e2e] text-[#f5f2eb] flex items-center justify-center transition-colors"
            >
              <SiGmail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col gap-3">
          <h3 className="font-display uppercase text-lg text-[#f5f2eb] pb-2 border-b-2 border-[#e11d2e] w-fit mb-1">
            Navigation
          </h3>
          {[
            { name: "CDAC ITISS Journey", href: "/journey" },
            { name: "Projects", href: "/projects" },
            { name: "Network Labs", href: "/labs" },
            { name: "Technical Arsenal", href: "/skills" },
            { name: "Daily Updates", href: "/blog" },
          ].map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xs font-mono uppercase tracking-wider text-[#8b8d98] hover:text-[#ff1e2e] transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Resources */}
        <div className="flex flex-col gap-3">
          <h3 className="font-display uppercase text-lg text-[#f5f2eb] pb-2 border-b-2 border-[#e11d2e] w-fit mb-1">
            Resources
          </h3>
          <a
            href="https://github.com/RuturajKhondre"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono uppercase tracking-wider text-[#8b8d98] hover:text-[#ff1e2e] transition-colors"
          >
            GitHub Repositories
          </a>
          <Link
            href="/#contact"
            className="text-xs font-mono uppercase tracking-wider text-[#8b8d98] hover:text-[#ff1e2e] transition-colors"
          >
            Contact Form
          </Link>
          <p className="text-[11px] font-mono text-zinc-600 mt-3">
            ACTS Pune • PGCP-ITISS August 2026
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 mt-12 border-t border-zinc-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-zinc-600">
        <span>&copy; {new Date().getFullYear()} Ruturaj Khondre. All rights reserved.</span>
        <span className="uppercase tracking-widest">Obsidian & Crimson Edition</span>
      </div>
    </footer>
  );
};

export default Footer;
