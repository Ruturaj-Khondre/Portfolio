import React from "react";
import Link from "next/link";
import Image from "next/image";
import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";
import { journeyChapters } from "@/data/journey";

export default function JourneyTeaser() {
  return (
    <section
      id="journey"
      className="relative py-24 bg-[#060608] border-t border-zinc-900 overflow-hidden font-editorial"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-zinc-900 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-8 bg-[#e11d2e]" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#ff1e2e]">
                CDAC ACTS Pune • PGCP-ITISS
              </span>
            </div>
            <h2 className="font-display uppercase text-4xl sm:text-5xl md:text-6xl text-[#f5f2eb] leading-none">
              The ITISS Journey
            </h2>
            <p className="text-[#8b8d98] text-base sm:text-lg mt-4 max-w-2xl">
              540+ hours distilled into six high-impact chapters across Enterprise Networking, OS Hardening, Perimeter Defense, SOC/SIEM, Cloud/Kubernetes, and IaC Automation.
            </p>
          </div>

          <Link
            href="/journey"
            className="inline-flex items-center gap-2 bg-[#e11d2e] hover:bg-[#ff1e2e] text-white px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-[0.16em] transition-colors shrink-0 self-start md:self-auto"
          >
            Open Full Journey
            <IconArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 6-Chapter Tactical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {journeyChapters.map((chapter) => (
            <Link
              key={chapter.id}
              href={`/journey#${chapter.id}`}
              className="group relative bg-[#0c0c10] border border-zinc-800 hover:border-[#e11d2e]/70 transition-all duration-300 overflow-hidden flex flex-col"
            >
              <span className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#e11d2e] z-20" />

              {/* Artwork Thumbnail */}
              <div className="relative w-full aspect-[16/9] bg-black overflow-hidden">
                <Image
                  src={chapter.image}
                  alt={chapter.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center noir-img-zoom group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-[#0c0c10]/20 to-transparent" />

                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-[#060608]/90 border border-zinc-700 px-2.5 py-1">
                  <span className="text-[11px] font-mono font-bold text-[#ff1e2e]">
                    {chapter.number}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#f5f2eb]">
                    {chapter.hours}
                  </span>
                </div>

                <div className="absolute top-3 right-3 p-1.5 bg-[#060608]/85 border border-zinc-800 text-[#f5f2eb] group-hover:bg-[#e11d2e] group-hover:border-[#e11d2e] transition-colors">
                  <IconArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Card Details */}
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#ff1e2e]">
                    {chapter.pillar}
                  </p>
                  <h3 className="font-display uppercase text-2xl text-[#f5f2eb] group-hover:text-white mt-1.5 leading-[1.12]">
                    {chapter.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8b8d98] mt-2.5 line-clamp-2 leading-relaxed">
                    {chapter.interviewerImpact}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-zinc-900">
                  {chapter.tools.slice(0, 4).map((tool) => (
                    <span
                      key={tool}
                      className="text-[10px] font-mono uppercase tracking-wider text-[#f5f2eb]/75 bg-[#060608] border border-zinc-800 px-2 py-0.5"
                    >
                      {tool}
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
}
