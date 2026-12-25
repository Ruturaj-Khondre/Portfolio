import React from "react";
import Link from "next/link";
import { IconArrowLeft } from "@tabler/icons-react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import NoirPageHeader from "../components/NoirPageHeader";
import NoirFeatureCard from "../components/NoirFeatureCard";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Projects | Ruturaj Khondre",
  description:
    "Applied AI, Machine Learning, and Cybersecurity engineering projects.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#060608] text-[#f5f2eb] font-editorial">
      <Nav />

      <main>
        <NoirPageHeader
          kicker="Case Files // Applied Engineering"
          title="Projects Archive"
          subtitle="Hands-on systems engineered across AI research, real-time computer vision, and proactive network security."
          image="/darknet/hero-projects.jpg"
        />

        <section className="max-w-[1280px] mx-auto px-5 sm:px-6 py-16 sm:py-20">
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

          <div className="mt-16 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-700 text-[#f5f2eb] font-mono font-bold text-xs uppercase tracking-[0.16em] hover:border-[#f5f2eb] transition-colors"
            >
              <IconArrowLeft className="w-4 h-4" />
              Back Home
            </Link>
            <Link
              href="/journey"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#e11d2e] hover:bg-[#ff1e2e] text-white font-mono font-bold text-xs uppercase tracking-[0.16em] transition-colors"
            >
              Explore ITISS Journey
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
