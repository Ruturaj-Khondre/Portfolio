"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";
import WordRotate from "@/components/ui/word-rotate";
import Dither from "@/components/ui/dither";

export default function Intro() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center bg-[#060608] overflow-hidden pt-28 pb-20 font-editorial"
    >
      {/* Crimson-Tinted Interactive WebGL Dither Background */}
      <div className="absolute inset-0 z-0 opacity-65">
        <Dither
          waveColor={[0.55, 0.06, 0.09]}
          disableAnimation={false}
          enableMouseInteraction={true}
          mouseRadius={0.28}
          colorNum={4}
          waveAmplitude={0.28}
          waveFrequency={2.6}
          waveSpeed={0.04}
        />
      </div>

      {/* Tactical Obsidian Vignettes */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 25% 50%, rgba(6,6,8,0.88) 0%, rgba(6,6,8,0.6) 60%, rgba(6,6,8,0.92) 100%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#060608] via-[#060608]/80 to-transparent pointer-events-none z-10" />

      {/* Asymmetric Split Editorial Hero */}
      <div className="relative z-20 max-w-[1280px] mx-auto px-5 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Bold Positioning Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 border border-[#e11d2e]/40 bg-[#0c0c10]/90 px-3.5 py-1.5 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 bg-[#e11d2e] animate-pulse" />
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#f5f2eb] font-bold">
                CDAC ACTS Pune • PGCP-ITISS August 2026
              </span>
            </div>

            <h1 className="font-display uppercase text-6xl sm:text-7xl md:text-8xl leading-[0.94] tracking-normal text-[#f5f2eb]">
              Ruturaj <br />
              <span className="text-[#e11d2e]">Khondre</span>
            </h1>

            <div className="mt-4 min-h-[42px] sm:min-h-[48px] flex items-center">
              <WordRotate
                className="font-mono uppercase tracking-[0.12em] text-base sm:text-xl md:text-2xl font-bold text-[#f5f2eb]/90"
                words={[
                  "Network Security Engineer",
                  "Infrastructure & DevSecOps",
                  "SOC & Threat Analyst",
                ]}
                duration={3000}
              />
            </div>

            <p className="mt-5 text-[#f5f2eb]/70 text-base sm:text-lg max-w-xl leading-relaxed">
              Engineering resilient enterprise networks, hardened Windows/Linux systems, blue-team SIEM detection pipelines, and automated cloud infrastructure from packet wire to Terraform.
            </p>

            {/* Dual Sharp CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/journey"
                className="inline-flex items-center gap-2 bg-[#e11d2e] hover:bg-[#ff1e2e] text-white px-7 py-4 text-xs sm:text-sm font-mono font-bold uppercase tracking-[0.16em] transition-colors"
              >
                Explore ITISS Journey
                <IconArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 border border-zinc-600 bg-[#0c0c10]/80 hover:border-[#f5f2eb] text-[#f5f2eb] px-6 py-4 text-xs sm:text-sm font-mono font-bold uppercase tracking-[0.16em] transition-colors"
              >
                View Case Files
                <IconArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right: Framed Tactical Noir Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative bg-[#0c0c10] border border-zinc-800 p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
              <span className="pointer-events-none absolute -top-px -left-px w-5 h-5 border-t-2 border-l-2 border-[#e11d2e] z-20" />
              <span className="pointer-events-none absolute -bottom-px -right-px w-5 h-5 border-b-2 border-r-2 border-[#e11d2e] z-20" />

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <Image
                  src="/darknet/journey-hero.jpg"
                  alt="Cybersecurity and infrastructure command nexus"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/85 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 bg-[#060608]/90 border border-zinc-700 px-2.5 py-1 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#e11d2e]" />
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#f5f2eb]">
                    DOSSIER // ACTIVE
                  </span>
                </div>
              </div>

              {/* 3-Column Live Spec Readout */}
              <div className="grid grid-cols-3 border-t border-zinc-800 mt-2.5 pt-2.5 text-center">
                <div className="px-2">
                  <p className="font-display text-2xl text-[#f5f2eb] leading-none">
                    540+
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#ff1e2e] mt-1">
                    HRS ITISS
                  </p>
                </div>
                <div className="px-2 border-x border-zinc-800">
                  <p className="font-display text-2xl text-[#f5f2eb] leading-none">
                    SOC
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#8b8d98] mt-1">
                    BLUE TEAM
                  </p>
                </div>
                <div className="px-2">
                  <p className="font-display text-2xl text-[#f5f2eb] leading-none">
                    IAC
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#8b8d98] mt-1">
                    CLOUD & K8S
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
