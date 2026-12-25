import React from "react";
import { getLabBySlug, labProjects } from "@/data/labs";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { IconArrowLeft, IconArrowRight, IconBrandGithub } from "@tabler/icons-react";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import NoirPageHeader from "../../components/NoirPageHeader";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const project = getLabBySlug(params.slug);
  if (!project) return { title: "Lab Not Found" };
  return {
    title: `${project.title} | Labs`,
    description: project.subtitle,
  };
}

export async function generateStaticParams() {
  return labProjects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function LabPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const currentIndex = labProjects.findIndex((p) => p.slug === params.slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = labProjects[currentIndex];
  const prevLab = currentIndex > 0 ? labProjects[currentIndex - 1] : null;
  const nextLab =
    currentIndex < labProjects.length - 1 ? labProjects[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-[#060608] text-[#f5f2eb] font-editorial">
      <Nav />

      <main>
        <NoirPageHeader
          kicker={`LAB 0${currentIndex + 1} // NETWORK LAB`}
          title={project.title}
          subtitle={project.subtitle}
          image={project.coverImage}
          tags={project.technologies}
          meta={`${project.rol} • ${project.duration}`}
        />

        <section className="max-w-[1160px] mx-auto px-5 sm:px-6 py-12 sm:py-16">
          <article className="relative bg-[#0c0c10] border border-zinc-800 p-6 sm:p-10 md:p-14">
            <span className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#e11d2e]" />
            <span className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#e11d2e]" />

            <Link
              href="/labs"
              className="inline-flex items-center text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#8b8d98] hover:text-[#ff1e2e] mb-8 transition-colors group"
            >
              <IconArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              All Network Labs
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-12">
                <section>
                  <h2 className="font-display uppercase text-3xl text-[#f5f2eb] mb-4 pb-2 border-b-2 border-[#e11d2e] inline-block">
                    Overview
                  </h2>
                  <p className="text-[#f5f2eb]/80 text-lg leading-[1.75] mt-2">
                    {project.overview}
                  </p>
                </section>

                <section>
                  <h2 className="font-display uppercase text-3xl text-[#f5f2eb] mb-6 pb-2 border-b-2 border-[#e11d2e] inline-block">
                    Methodology
                  </h2>
                  <div className="space-y-4 mt-2">
                    {project.methodology.map((step, idx) => (
                      <div
                        key={step.title}
                        className="bg-[#060608] border border-zinc-800 border-l-4 border-l-[#e11d2e] p-6 relative overflow-hidden"
                      >
                        <div className="absolute right-4 -top-2 font-display text-7xl text-white/5 pointer-events-none select-none">
                          0{idx + 1}
                        </div>
                        <h3 className="font-display uppercase text-xl text-[#f5f2eb] mb-2 relative z-10">
                          0{idx + 1}. {step.title}
                        </h3>
                        <p className="text-[#8b8d98] leading-relaxed relative z-10">
                          {step.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {project.images && project.images.length > 0 && (
                  <section>
                    <h2 className="font-display uppercase text-3xl text-[#f5f2eb] mb-6 pb-2 border-b-2 border-[#e11d2e] inline-block">
                      Visual Walkthrough
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                      {project.images.map((img, idx) => (
                        <div
                          key={img}
                          className="relative aspect-video overflow-hidden border border-zinc-800 bg-black"
                        >
                          <Image
                            src={img}
                            alt={`${project.title} screenshot ${idx + 1}`}
                            fill
                            sizes="(max-width: 768px) 100vw, 400px"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                <section>
                  <h2 className="font-display uppercase text-3xl text-[#f5f2eb] mb-6 pb-2 border-b-2 border-[#e11d2e] inline-block">
                    CLI Output
                  </h2>
                  <div className="border border-zinc-800 bg-[#060608] overflow-hidden mt-2">
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#101015] border-b border-zinc-800">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 bg-[#e11d2e]" />
                        <span className="w-2.5 h-2.5 bg-zinc-600" />
                        <span className="w-2.5 h-2.5 bg-zinc-700" />
                      </div>
                      <span className="text-xs text-[#8b8d98] font-mono">
                        {project.codeSnippet.filename}
                      </span>
                    </div>
                    <div className="p-5 overflow-x-auto">
                      <pre className="font-mono text-sm leading-relaxed text-[#f5f2eb]/90">
                        <code>{project.codeSnippet.code}</code>
                      </pre>
                    </div>
                  </div>
                </section>
              </div>

              <aside className="space-y-6">
                <div className="bg-[#060608] border border-zinc-800 p-6">
                  <h3 className="font-display uppercase text-xl text-[#f5f2eb] mb-4">
                    Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 border border-zinc-700 bg-[#0c0c10] text-[#f5f2eb] text-[11px] font-mono uppercase tracking-wider"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-[#060608] border border-zinc-800 p-6">
                  <h3 className="font-display uppercase text-xl text-[#f5f2eb] mb-4">
                    Key Outcomes
                  </h3>
                  <ul className="space-y-3">
                    {project.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-[#8b8d98] leading-relaxed"
                      >
                        <span className="w-2 h-2 mt-1.5 bg-[#e11d2e] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 bg-[#e11d2e] hover:bg-[#ff1e2e] text-white font-mono font-bold text-xs uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2"
                  >
                    <IconBrandGithub className="w-4 h-4" />
                    View Repository
                  </a>
                )}
              </aside>
            </div>

            <div className="mt-16 pt-8 border-t border-zinc-800 flex flex-col sm:flex-row justify-between gap-4">
              {prevLab ? (
                <Link
                  href={`/labs/${prevLab.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-zinc-700 hover:border-[#e11d2e] text-[#f5f2eb] hover:text-[#ff1e2e] font-mono font-bold text-xs uppercase tracking-[0.14em] transition-colors"
                >
                  <IconArrowLeft className="w-4 h-4" />
                  {prevLab.title}
                </Link>
              ) : (
                <div />
              )}

              {nextLab && (
                <Link
                  href={`/labs/${nextLab.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#e11d2e] hover:bg-[#ff1e2e] text-white font-mono font-bold text-xs uppercase tracking-[0.14em] transition-colors sm:ml-auto"
                >
                  {nextLab.title}
                  <IconArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </article>
        </section>
      </main>

      <Footer />
    </div>
  );
}
