import React from "react";
import Link from "next/link";
import Image from "next/image";
import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";
import type { BlogPost } from "@/lib/blog";
import NoirFeatureCard from "./NoirFeatureCard";

interface DailyUpdatesProps {
  posts: BlogPost[];
}

function formatShortDate(dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function DailyUpdates({ posts }: DailyUpdatesProps) {
  const featuredPost = posts[0];
  const secondaryPosts = posts.slice(1, 3);

  if (!featuredPost) return null;

  return (
    <section
      id="daily-updates"
      className="relative py-24 bg-[#060608] border-t border-zinc-900 overflow-hidden font-editorial"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-zinc-900 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-8 bg-[#e11d2e]" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#ff1e2e]">
                Field Dispatches
              </span>
            </div>
            <h2 className="font-display uppercase text-4xl sm:text-5xl md:text-6xl text-[#f5f2eb] leading-none">
              Daily Updates
            </h2>
            <p className="text-[#8b8d98] text-base sm:text-lg mt-4">
              Security lab notes, packet-hunting logs, and engineering dispatches.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#f5f2eb] hover:text-[#ff1e2e] transition-colors shrink-0"
          >
            All Dispatches <IconArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Featured Latest Dispatch */}
        <NoirFeatureCard
          index={0}
          code={`LOG // ${String(posts.length).padStart(2, "0")}`}
          title={featuredPost.title}
          meta={`${formatShortDate(featuredPost.date)} • ${featuredPost.readTime}`}
          description={featuredPost.excerpt}
          image={featuredPost.coverImage || "/darknet/hero-blog.jpg"}
          href={`/blog/${featuredPost.slug}`}
          ctaLabel="Read Dispatch"
          tags={featuredPost.tags}
        />

        {/* Secondary 2-Column Editorial Grid */}
        {secondaryPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {secondaryPosts.map((post, idx) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group relative bg-[#0c0c10] border border-zinc-800 hover:border-[#e11d2e]/70 transition-colors overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/9] w-full bg-black overflow-hidden">
                  <Image
                    src={post.coverImage || "/darknet/hero-blog.jpg"}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover noir-img-zoom group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-[#060608]/90 border border-zinc-700 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#f5f2eb]">
                    LOG // {String(posts.length - (idx + 1)).padStart(2, "0")}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8b8d98]">
                      {formatShortDate(post.date)} • {post.readTime}
                    </p>
                    <h3 className="font-display uppercase text-2xl sm:text-3xl text-[#f5f2eb] group-hover:text-[#ff1e2e] transition-colors mt-2 leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#8b8d98] mt-3 line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-zinc-900 flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#f5f2eb] group-hover:text-[#ff1e2e] transition-colors">
                    <span>Read Dispatch</span>
                    <IconArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
