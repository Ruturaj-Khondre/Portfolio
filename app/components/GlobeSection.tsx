"use client";

import React from "react";
import Globe from "@/components/ui/globe";
import { FaGithub, FaLinkedin, FaMapMarkerAlt, FaLink } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { RiTwitterXFill } from "react-icons/ri";
import { IconArrowUpRight } from "@tabler/icons-react";

const socialLinks = [
  {
    name: "GitHub",
    handle: "@RuturajKhondre",
    icon: <FaGithub className="text-lg" />,
    url: "https://github.com/RuturajKhondre",
  },
  {
    name: "LinkedIn",
    handle: "in/ruturaj-khondre",
    icon: <FaLinkedin className="text-lg" />,
    url: "https://www.linkedin.com/in/ruturaj-khondre",
  },
  {
    name: "Email",
    handle: "contact@ruturaj.dev",
    icon: <SiGmail className="text-lg" />,
    url: "mailto:contact@ruturaj.dev",
  },
  {
    name: "X / Twitter",
    handle: "@RuturajKhondre",
    icon: <RiTwitterXFill className="text-lg" />,
    url: "https://x.com/RuturajKhondre",
  },
];

export default function GlobeSection() {
  return (
    <section className="relative py-20 bg-[#060608] border-t border-zinc-900 overflow-hidden font-editorial">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Location & Globe Panel */}
          <div className="relative bg-[#0c0c10] border border-zinc-800 overflow-hidden min-h-[360px] flex flex-col justify-between">
            <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#e11d2e] z-20" />

            <div className="p-6 sm:p-8 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-[#e11d2e] text-base" />
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8b8d98]">
                    Base Coordinates
                  </p>
                  <p className="font-display uppercase text-2xl text-[#f5f2eb] leading-tight mt-0.5">
                    Pune / Kolhapur, India
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest border border-zinc-800 bg-[#060608] px-2.5 py-1 text-[#8b8d98]">
                IST UTC+5:30
              </span>
            </div>

            <div className="relative w-full h-[250px] sm:h-[280px]">
              <div className="absolute -bottom-[120px] sm:-bottom-[140px] left-1/2 -translate-x-1/2 w-[380px] sm:w-[440px] h-[380px] sm:h-[440px]">
                <Globe className="top-0" />
              </div>
              <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#0c0c10] to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Direct Channels Panel */}
          <div className="relative bg-[#0c0c10] border border-zinc-800 p-6 sm:p-8 flex flex-col justify-between">
            <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#e11d2e] z-20" />

            <div>
              <div className="flex items-center gap-3 mb-6">
                <FaLink className="text-[#e11d2e] text-sm" />
                <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#ff1e2e]">
                  Direct Channels
                </span>
              </div>
              <h2 className="font-display uppercase text-3xl sm:text-4xl text-[#f5f2eb] mb-6">
                Connect & Verify
              </h2>

              <div className="divide-y divide-zinc-900 border-y border-zinc-900">
                {socialLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4 px-2 hover:bg-[#060608] transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span className="w-10 h-10 bg-[#060608] border border-zinc-800 group-hover:border-[#e11d2e] flex items-center justify-center text-[#f5f2eb] group-hover:text-[#ff1e2e] transition-colors">
                        {item.icon}
                      </span>
                      <div>
                        <p className="font-display uppercase text-lg text-[#f5f2eb] leading-none">
                          {item.name}
                        </p>
                        <p className="text-xs font-mono text-[#8b8d98] mt-1">
                          {item.handle}
                        </p>
                      </div>
                    </div>
                    <IconArrowUpRight className="w-4 h-4 text-[#8b8d98] group-hover:text-[#ff1e2e] transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8b8d98] mt-6">
              Open to SOC Analyst, Network Security & Cloud/DevSecOps roles.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
