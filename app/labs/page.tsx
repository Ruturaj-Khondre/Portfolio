import React from "react";
import Link from "next/link";
import Image from "next/image";
import { IconArrowLeft, IconArrowUpRight } from "@tabler/icons-react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import NoirPageHeader from "../components/NoirPageHeader";
import { labProjects } from "@/data/labs";

export const metadata = {
  title: "Network & Security Labs | Ruturaj Khondre",
  description:
    "Hands-on Packet Tracer topologies, Cisco IOS CLI mastery, and Layer-2 protocol analysis labs.",
};

export default function LabsPage() {
  return (
    <div className="min-h-screen bg-[#060608] text-[#f5f2eb] font-editorial">
      <Nav />

      <main>
        <NoirPageHeader
          kicker="Simulation & Forensics"
          title="Network Labs"
          subtitle="Hands-on Cisco Packet Tracer topologies, IOS device hardening, and ARP/Ethernet frame dissections."
          image="/darknet/blog-packet-hunting.jpg"
        />

        <section className="max-w-[1280px] mx-auto px-5 sm:px-6 py-16 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover opacity-80 group-hover:opacity-100 noir-img-zoom group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-[#0c0c10]/20 to-transparent" />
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
                    <h2 className="font-display uppercase text-2xl text-[#f5f2eb] group-hover:text-[#ff1e2e] transition-colors mt-2 leading-tight">
                      {lab.title}
                    </h2>
                    <p className="text-sm text-[#8b8d98] mt-3 line-clamp-3 leading-relaxed">
                      {lab.overview}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-zinc-900">
                    {lab.technologies.map((tech) => (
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
              CDAC ITISS Journey
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
