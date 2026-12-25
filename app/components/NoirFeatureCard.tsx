import React from "react";
import Link from "next/link";
import Image from "next/image";
import { IconArrowUpRight, IconBrandGithub } from "@tabler/icons-react";

interface NoirFeatureCardProps {
  index: number;
  code: string;
  title: string;
  meta: string;
  description: string;
  image: string;
  href: string;
  ctaLabel: string;
  tags?: string[];
  externalUrl?: string;
  externalLabel?: string;
}

export default function NoirFeatureCard({
  index,
  code,
  title,
  meta,
  description,
  image,
  href,
  ctaLabel,
  tags,
  externalUrl,
  externalLabel = "Source",
}: NoirFeatureCardProps) {
  const isReversed = index % 2 === 1;

  return (
    <article className="group relative bg-[#0c0c10] border border-zinc-800/90 hover:border-[#e11d2e]/70 transition-colors duration-300 overflow-hidden font-editorial">
      {/* Subtle Corner Tactical Brackets */}
      <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#e11d2e] z-20" />
      <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#e11d2e] z-20" />

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Noir Artwork Column (7/12) */}
        <Link
          href={href}
          aria-label={`${code}: ${title}`}
          className={`relative block lg:col-span-7 aspect-[16/9] lg:aspect-auto lg:min-h-[370px] bg-black overflow-hidden ${
            isReversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <Image
            src={image}
            alt={`${code}: ${title}`}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center noir-img-zoom group-hover:scale-[1.08]"
          />

          {/* Subtle Diagonal Blend Into Obsidian Panel */}
          <div
            className={`absolute inset-0 pointer-events-none ${
              isReversed
                ? "bg-gradient-to-l from-transparent via-transparent to-[#0c0c10]/70"
                : "bg-gradient-to-r from-transparent via-transparent to-[#0c0c10]/70"
            }`}
          />

          {/* Stamped Monospace Index Tag */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-[#060608]/90 border border-zinc-700 px-3 py-1 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 bg-[#e11d2e]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#f5f2eb] font-bold">
              {code}
            </span>
          </div>
        </Link>

        {/* Dossier Content Column (5/12) */}
        <div
          className={`relative lg:col-span-5 p-6 sm:p-8 lg:p-9 flex flex-col justify-between bg-[#0c0c10] ${
            isReversed
              ? "lg:order-1 border-t lg:border-t-0 lg:border-r border-zinc-800"
              : "lg:order-2 border-t lg:border-t-0 lg:border-l border-zinc-800"
          }`}
        >
          {/* Vertical Crimson Accent Spine */}
          <div className="absolute left-0 top-6 bottom-6 w-[2px] bg-[#e11d2e]/40 group-hover:bg-[#e11d2e] transition-colors hidden lg:block" />

          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#8b8d98]">
              {meta}
            </p>

            <h3 className="font-display uppercase text-2xl sm:text-3xl lg:text-[32px] leading-[1.1] text-[#f5f2eb] mt-3">
              <Link
                href={href}
                className="group-hover:text-[#ff1e2e] transition-colors duration-200"
              >
                {title}
              </Link>
            </h3>

            <p className="text-[#f5f2eb]/70 text-sm sm:text-[15px] leading-[1.65] mt-4 line-clamp-3">
              {description}
            </p>

            {tags && tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-5">
                {tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="border border-zinc-800 bg-[#060608] text-[#8b8d98] text-[10px] font-mono uppercase tracking-wider px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-7 pt-5 border-t border-zinc-900">
            <Link
              href={href}
              className="inline-flex items-center gap-1.5 bg-[#e11d2e] hover:bg-[#ff1e2e] text-white px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-[0.14em] transition-colors"
            >
              {ctaLabel}
              <IconArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-zinc-700 hover:border-[#f5f2eb] text-[#f5f2eb] px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <IconBrandGithub className="w-3.5 h-3.5" />
                {externalLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
