"use client";

import React from "react";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { projects } from "@/data/projects";
import NoirFeatureCard from "./NoirFeatureCard";

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative py-24 bg-[#08080b] border-t border-zinc-900 overflow-hidden font-editorial"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-zinc-900 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-8 bg-[#e11d2e]" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#ff1e2e]">
                Case Files
              </span>
            </div>
            <h2 className="font-display uppercase text-4xl sm:text-5xl md:text-6xl text-[#f5f2eb] leading-none">
              Selected Projects
            </h2>
            <p className="text-[#8b8d98] text-base sm:text-lg mt-4">
              Applied engineering across AI, Computer Vision, and Network Security.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#f5f2eb] hover:text-[#ff1e2e] transition-colors shrink-0"
          >
            All Case Files <IconArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Original Obsidian & Crimson Noir Dossier Cards */}
        <div className="space-y-8 md:space-y-10">
          {projects.map((project, index) => (
            <NoirFeatureCard
              key={project.slug}
              index={index}
              code={`PRJ // ${String(index + 1).padStart(2, "0")}`}
              title={project.title}
              meta={`${project.role} • ${project.duration}`}
              description={project.overview}
              image={project.coverImage}
              href={`/projects/${project.slug}`}
              ctaLabel="Inspect Dossier"
              tags={project.technologies}
              externalUrl={project.githubUrl}
              externalLabel="GitHub"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
