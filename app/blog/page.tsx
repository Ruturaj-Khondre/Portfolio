import React from "react";
import Link from "next/link";
import Image from "next/image";
import { IconArrowLeft, IconArrowUpRight } from "@tabler/icons-react";
import { formatPostDate, getAllPosts } from "@/lib/blog";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import NoirPageHeader from "../components/NoirPageHeader";
import NoirFeatureCard from "../components/NoirFeatureCard";

export const metadata = {
  title: "Daily Updates | Ruturaj Khondre",
  description:
    "Daily engineering logs, cybersecurity dispatches, and threat research.",
};

export default function BlogPage() {
  const posts = getAllPosts();
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <div className="min-h-screen bg-[#060608] text-[#f5f2eb] font-editorial">
      <Nav />

      <main>
        <NoirPageHeader
          kicker="Field Dispatches // Security Logs"
          title="Daily Updates"
          subtitle="Daily engineering logs, packet-hunting notes, and deep dives across AI, networking, and cybersecurity."
          image="/darknet/hero-blog.jpg"
        />

        <section className="max-w-[1280px] mx-auto px-5 sm:px-6 py-16 sm:py-20">
          {featured && (
            <NoirFeatureCard
              index={0}
              code={`LOG // ${String(posts.length).padStart(2, "0")}`}
              title={featured.title}
              meta={`${formatPostDate(featured.date)} • ${featured.readTime}`}
              description={featured.excerpt}
              image={featured.coverImage || "/darknet/hero-blog.jpg"}
              href={`/blog/${featured.slug}`}
              ctaLabel="Read Dispatch"
              tags={featured.tags}
            />
          )}

          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {rest.map((post, idx) => (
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
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
                        {formatPostDate(post.date)} • {post.readTime}
                      </p>
                      <h2 className="font-display uppercase text-2xl text-[#f5f2eb] group-hover:text-[#ff1e2e] transition-colors mt-2 leading-tight">
                        {post.title}
                      </h2>
                      <p className="text-sm text-[#8b8d98] mt-3 line-clamp-3 leading-relaxed">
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
