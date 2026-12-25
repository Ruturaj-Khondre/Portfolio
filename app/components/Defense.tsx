"use client";

import React from "react";
import { InteractiveTerminal } from "@/components/ui/interactive-terminal";

const Defense = () => {
  return (
    <section
      id="defense"
      className="relative py-24 bg-[#08080b] border-t border-zinc-900 overflow-hidden font-editorial"
    >
      <div className="max-w-[1000px] mx-auto px-5 sm:px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[2px] w-6 bg-[#e11d2e]" />
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#ff1e2e]">
              Command Interface
            </span>
            <span className="h-[2px] w-6 bg-[#e11d2e]" />
          </div>
          <h2 className="font-display uppercase text-4xl sm:text-5xl md:text-6xl text-[#f5f2eb] leading-none">
            Interactive Terminal
          </h2>
          <p className="text-[#8b8d98] mt-4 text-base sm:text-lg">
            Navigate sections or inspect files straight from a simulated CLI shell.
          </p>
        </div>

        <InteractiveTerminal />

        <div className="mt-5 p-4 bg-[#0c0c10] border border-zinc-800 border-l-4 border-l-[#e11d2e] text-xs sm:text-sm font-mono text-[#8b8d98] flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <span>
            Try <code className="px-1.5 py-0.5 bg-[#060608] border border-zinc-800 text-[#ff1e2e]">help</code>
          </span>
          <span>
            <code className="px-1.5 py-0.5 bg-[#060608] border border-zinc-800 text-[#f5f2eb]">cat cdac-itiss.txt</code>
          </span>
          <span>
            <code className="px-1.5 py-0.5 bg-[#060608] border border-zinc-800 text-[#f5f2eb]">cd journey</code>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Defense;
