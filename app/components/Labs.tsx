"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";
import { labProjects } from "@/data/labs";

const Labs = () => {
  return (
    <section
      id="labs"
      className="relative py-24 bg-[#060608] border-t border-zinc-900 overflow-hidden font-editorial"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-zinc-900 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-8 bg-[#e11d2e]" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#ff1e2e]">
                Packet Tracer & CLI
              </span>
            </div>
            <h2 className="font-display uppercase text-4xl sm:text-5xl md:text-6xl text-[#f5f2eb] leading-none">
              Network Labs
            </h2>
            <p className="text-[#8b8d98] text-base sm:text-lg mt-4">
              Simulated topologies, Cisco IOS CLI drills, and Layer-2 packet analysis.
            </p>
          </div>

          <Link
            href="/labs"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#f5f2eb] hover:text-[#ff1e2e] transition-colors shrink-0"
          >
            Explore All Labs <IconArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3-Column Obsidian Lab Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {labProjects.map((lab, idx) => (
            <Link
              key={lab.slug}
              href={`/labs/${lab.slug}`}
              className="group relative bg-[#0c0c10] border border-zinc-800 hover:border-[#e11d2e]/70 transition-colors overflow-hidden flex flex-col"
            >
              <span className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#e11d2e] z-20" />

              <div className="relative aspect-[16/10] w-full bg-black overflow-hidden">
                <Image
                  src={lab.coverImage}
                  alt={lab.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover opacity-75 group-hover:opacity-100 noir-img-zoom group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-[#0c0c10]/30 to-transparent" />
                <span className="absolute top-3 left-3 bg-[#060608]/90 border border-zinc-700 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#f5f2eb]">
                  LAB // 0{idx + 1}
                </span>
                <span className="absolute top-3 right-3 p-1.5 bg-[#060608]/85 border border-zinc-800 text-[#f5f2eb] group-hover:bg-[#e11d2e] group-hover:border-[#e11d2e] transition-colors">
                  <IconArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8b8d98]">
                    {lab.rol} • {lab.duration}
                  </p>
                  <h3 className="font-display uppercase text-2xl text-[#f5f2eb] group-hover:text-[#ff1e2e] transition-colors mt-2 leading-tight">
                    {lab.title}
                  </h3>
                  <p className="text-sm text-[#8b8d98] mt-2.5 line-clamp-2 leading-relaxed">
                    {lab.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-zinc-900">
                  {lab.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono uppercase tracking-wider text-[#f5f2eb]/80 bg-[#060608] border border-zinc-800 px-2 py-0.5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Labs;
