import React from "react";
import Image from "next/image";

export interface HeaderStat {
  label: string;
  value: string;
  detail?: string;
}

interface NoirPageHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
  image: string;
  tags?: string[];
  meta?: string;
  stats?: HeaderStat[];
}

export default function NoirPageHeader({
  kicker,
  title,
  subtitle,
  image,
  tags,
  meta,
  stats,
}: NoirPageHeaderProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#060608] border-b border-zinc-900 pt-32 sm:pt-36 md:pt-40">
      {/* Noir Background Artwork */}
      <Image
        src={image}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-50"
      />

      {/* Original Atmospheric Vignette & Tactical Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 70% 35%, rgba(225,29,46,0.18) 0%, rgba(17,32,40,0.45) 45%, rgba(6,6,8,0.96) 100%)",
        }}
      />
      <div className="absolute inset-0 bg-tactical-grid opacity-35 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#060608] via-[#060608]/80 to-transparent pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-6 pb-12 sm:pb-16">
        <div className="flex items-center gap-3 mb-5">
          <span className="h-[2px] w-8 bg-[#e11d2e]" />
          <span className="text-xs sm:text-[13px] font-mono uppercase tracking-[0.22em] text-[#ff1e2e] font-bold">
            {kicker}
          </span>
        </div>

        <h1 className="font-display uppercase text-5xl sm:text-6xl md:text-7xl lg:text-[78px] leading-[0.98] tracking-normal text-[#f5f2eb] max-w-5xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-5 text-[#f5f2eb]/75 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}

        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-6">
            {tags.map((tag) => (
              <span
                key={tag}
                className="border border-zinc-700 bg-[#0c0c10]/90 text-[#f5f2eb] px-3 py-1 text-[11px] font-mono uppercase tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {meta && (
          <p className="mt-5 text-xs sm:text-sm font-mono uppercase tracking-[0.14em] text-[#8b8d98]">
            {meta}
          </p>
        )}

        {/* Integrated Telemetry Stat Bar */}
        {stats && stats.length > 0 && (
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-zinc-800 bg-[#0c0c10]/90 backdrop-blur-md">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`p-5 sm:p-6 ${
                  idx % 2 === 1 ? "border-l border-zinc-800" : ""
                } ${idx >= 2 ? "border-t lg:border-t-0 lg:border-l border-zinc-800" : ""}`}
              >
                <div className="font-display text-3xl sm:text-4xl text-[#f5f2eb] leading-none flex items-baseline gap-2">
                  <span>{stat.value}</span>
                  <span className="w-1.5 h-1.5 bg-[#e11d2e] inline-block" />
                </div>
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#ff1e2e] mt-2">
                  {stat.label}
                </p>
                {stat.detail && (
                  <p className="text-xs text-[#8b8d98] mt-1">{stat.detail}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
