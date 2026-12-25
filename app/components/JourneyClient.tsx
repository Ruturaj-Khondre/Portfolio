"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  IconArrowRight,
  IconCheck,
  IconChevronDown,
  IconChevronUp,
  IconTerminal2,
  IconShieldCheck,
  IconArrowUpRight,
} from "@tabler/icons-react";
import { journeyChapters, stackPipeline } from "@/data/journey";

export default function JourneyClient() {
  const [selectedId, setSelectedId] = useState<string>("all");
  const [openBlueprints, setOpenBlueprints] = useState<Record<string, boolean>>({
    "enterprise-networks": true,
  });

  const visibleChapters =
    selectedId === "all"
      ? journeyChapters
      : journeyChapters.filter((ch) => ch.id === selectedId);

  const toggleBlueprint = (id: string) => {
    setOpenBlueprints((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="bg-[#060608] font-editorial">
      {/* Sticky Chapter Filter & Jump Bar */}
      <div className="sticky top-[72px] z-30 bg-[#060608]/95 backdrop-blur-xl border-b border-zinc-900">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4 overflow-x-auto">
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSelectedId("all")}
              className={`px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] border transition-colors ${
                selectedId === "all"
                  ? "bg-[#e11d2e] border-[#e11d2e] text-white font-bold"
                  : "bg-[#0c0c10] border-zinc-800 text-[#8b8d98] hover:text-white hover:border-zinc-600"
              }`}
            >
              All 06 Chapters
            </button>

            {journeyChapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedId(ch.id)}
                className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.12em] border transition-colors shrink-0 ${
                  selectedId === ch.id
                    ? "bg-[#e11d2e] border-[#e11d2e] text-white font-bold"
                    : "bg-[#0c0c10] border-zinc-800 text-[#8b8d98] hover:text-white hover:border-zinc-600"
                }`}
              >
                {ch.number} {ch.shortTitle}
              </button>
            ))}
          </div>

          <span className="hidden xl:inline-block text-[11px] font-mono uppercase tracking-[0.16em] text-[#8b8d98] shrink-0">
            Showing {String(visibleChapters.length).padStart(2, "0")} / 06 Modules
          </span>
        </div>
      </div>

      {/* Illuminated Vertical Crimson Timeline */}
      <section className="relative max-w-[1280px] mx-auto px-5 sm:px-6 py-16 sm:py-20">
        {/* Continuous vertical spine on desktop */}
        <div
          className="hidden lg:block absolute left-[50px] top-20 bottom-20 w-[2px] pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, #e11d2e 0%, rgba(225,29,46,0.45) 60%, rgba(39,39,47,0.4) 100%)",
          }}
        />

        <div className="space-y-16 lg:space-y-24">
          {visibleChapters.map((chapter) => {
            const isBlueprintOpen = Boolean(openBlueprints[chapter.id]);
            return (
              <article
                key={chapter.id}
                id={chapter.id}
                className="relative lg:pl-20 scroll-mt-36"
              >
                {/* Timeline Chapter Node */}
                <div className="hidden lg:flex absolute left-[28px] top-8 w-11 h-11 bg-[#060608] border-2 border-[#e11d2e] items-center justify-center font-display text-lg text-[#f5f2eb] shadow-[0_0_20px_rgba(225,29,46,0.35)]">
                  {chapter.number}
                </div>

                {/* Tactical Chapter Dossier Container */}
                <div className="relative bg-[#0c0c10] border border-zinc-800 hover:border-zinc-700 transition-colors overflow-hidden">
                  {/* Corner Brackets */}
                  <span className="pointer-events-none absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-[#e11d2e] z-20" />
                  <span className="pointer-events-none absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-[#e11d2e] z-20" />

                  {/* Chapter Visual Banner */}
                  <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-black overflow-hidden border-b border-zinc-800 group">
                    <Image
                      src={chapter.image}
                      alt={`Chapter ${chapter.number}: ${chapter.title}`}
                      fill
                      sizes="(max-width: 1280px) 100vw, 1180px"
                      className="object-cover object-center noir-img-zoom group-hover:scale-[1.04]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-[#0c0c10]/35 to-transparent" />

                    {/* Module Stamp Top Left */}
                    <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap items-center gap-2 z-10">
                      <span className="bg-[#e11d2e] text-white px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-[0.16em]">
                        CH {chapter.number} // {chapter.pillar}
                      </span>
                      <span className="bg-[#060608]/90 border border-zinc-700 text-[#f5f2eb] px-3 py-1 text-[11px] font-mono uppercase tracking-[0.14em] backdrop-blur-sm">
                        {chapter.hours} • {chapter.module}
                      </span>
                    </div>

                    {/* Watermark Index */}
                    <div className="hidden sm:block absolute bottom-2 right-6 font-display text-8xl md:text-9xl text-white/10 leading-none select-none pointer-events-none">
                      {chapter.number}
                    </div>
                  </div>

                  {/* Chapter Body */}
                  <div className="p-6 sm:p-8 lg:p-10">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
                      <div className="lg:max-w-3xl">
                        <h2 className="font-display uppercase text-3xl sm:text-4xl md:text-5xl text-[#f5f2eb] leading-[1.05]">
                          {chapter.title}
                        </h2>
                        <p className="text-[#f5f2eb]/75 text-base sm:text-lg leading-relaxed mt-4">
                          {chapter.summary}
                        </p>
                      </div>
                    </div>

                    {/* Interviewer Impact Callout */}
                    <div className="mt-8 bg-[#060608] border border-zinc-800 border-l-4 border-l-[#e11d2e] p-5 flex items-start gap-4">
                      <IconShieldCheck className="w-6 h-6 text-[#ff1e2e] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#ff1e2e] mb-1">
                          Why Interviewers Care
                        </p>
                        <p className="text-sm sm:text-[15px] text-[#f5f2eb]/90 leading-relaxed">
                          {chapter.interviewerImpact}
                        </p>
                      </div>
                    </div>

                    {/* Two-Column Breakdown: Competencies + Enterprise Toolset */}
                    <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-8">
                        <h3 className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#8b8d98] mb-4 flex items-center gap-2">
                          <span className="w-2 h-2 bg-[#e11d2e]" />
                          High-Impact Competencies Mastered
                        </h3>
                        <ul className="space-y-3">
                          {chapter.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-3 text-sm sm:text-[15px] text-[#f5f2eb]/85 leading-relaxed"
                            >
                              <IconCheck className="w-4 h-4 text-[#e11d2e] shrink-0 mt-1" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-4">
                        <h3 className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#8b8d98] mb-4 flex items-center gap-2">
                          <span className="w-2 h-2 bg-[#e11d2e]" />
                          Enterprise Toolset
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {chapter.tools.map((tool) => (
                            <span
                              key={tool}
                              className="border border-zinc-800 bg-[#060608] text-[#f5f2eb]/90 px-2.5 py-1.5 text-[11px] font-mono uppercase tracking-wider hover:border-[#e11d2e]/60 transition-colors"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Interactive Lab Blueprint Toggle */}
                    <div className="mt-9 border border-zinc-800 bg-[#060608]">
                      <button
                        type="button"
                        onClick={() => toggleBlueprint(chapter.id)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-zinc-900/50 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <IconTerminal2 className="w-5 h-5 text-[#ff1e2e] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#8b8d98]">
                              Hands-On Lab Blueprint
                            </p>
                            <p className="text-sm sm:text-base font-bold text-[#f5f2eb] truncate">
                              {chapter.labBlueprint.title}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#ff1e2e] shrink-0">
                          {isBlueprintOpen ? "Hide" : "Inspect"}
                          {isBlueprintOpen ? (
                            <IconChevronUp className="w-4 h-4" />
                          ) : (
                            <IconChevronDown className="w-4 h-4" />
                          )}
                        </span>
                      </button>

                      {isBlueprintOpen && (
                        <div className="border-t border-zinc-800">
                          <div className="px-5 py-2.5 bg-[#0c0c10] border-b border-zinc-800 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 bg-[#e11d2e]" />
                              <span className="w-2.5 h-2.5 bg-zinc-600" />
                              <span className="w-2.5 h-2.5 bg-zinc-700" />
                            </div>
                            <span className="text-[11px] font-mono text-[#8b8d98]">
                              {chapter.labBlueprint.filename}
                            </span>
                          </div>
                          <div className="p-5 overflow-x-auto bg-[#060608]">
                            <pre className="font-mono text-xs sm:text-sm leading-relaxed text-[#f5f2eb]/90">
                              <code>{chapter.labBlueprint.code}</code>
                            </pre>
                          </div>
                          <p className="px-5 py-3 text-xs text-[#8b8d98] border-t border-zinc-900 bg-[#0a0a0d]">
                            {chapter.labBlueprint.caption}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* End-to-End Infrastructure & Security Pipeline Matrix */}
      <section className="border-t border-zinc-900 bg-[#0a0a0e] bg-halftone-subtle py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#ff1e2e] mb-2">
                // End-to-End Capability Stack
              </p>
              <h2 className="font-display uppercase text-4xl sm:text-5xl text-[#f5f2eb] leading-none">
                From Packet Wire to Automated Cloud
              </h2>
            </div>
            <p className="text-sm text-[#8b8d98] max-w-md">
              Six connected engineering layers trained hands-on during PGCP-ITISS at CDAC ACTS Pune.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 border border-zinc-800 bg-[#060608]">
            {stackPipeline.map((item, idx) => (
              <div
                key={item.step}
                className={`p-5 relative ${
                  idx !== 0 ? "border-t sm:border-t-0 lg:border-l border-zinc-800" : ""
                } ${idx % 2 === 1 ? "sm:border-l border-zinc-800" : ""} ${
                  idx >= 2 ? "sm:border-t lg:border-t-0 border-zinc-800" : ""
                } hover:bg-[#0c0c10] transition-colors`}
              >
                <span className="font-display text-3xl text-[#e11d2e] leading-none">
                  {item.step}
                </span>
                <h3 className="font-display uppercase text-lg text-[#f5f2eb] mt-3">
                  {item.layer}
                </h3>
                <p className="text-xs font-mono text-[#8b8d98] mt-2 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Action Strip */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 bg-[#e11d2e] hover:bg-[#ff1e2e] text-white px-7 py-3.5 text-xs font-mono font-bold uppercase tracking-[0.16em] transition-colors"
            >
              Inspect Applied Projects
              <IconArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/labs"
              className="inline-flex items-center gap-2 border border-zinc-700 hover:border-[#f5f2eb] text-[#f5f2eb] px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-[0.16em] transition-colors"
            >
              Security Labs
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 border border-zinc-700 hover:border-[#e11d2e] hover:text-[#ff1e2e] text-[#f5f2eb] px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-[0.16em] transition-colors"
            >
              Schedule Interview
              <IconArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
