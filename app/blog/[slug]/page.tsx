import React from "react";
import { formatPostDate, getAllPosts, getPostBySlug } from "@/lib/blog";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import NoirPageHeader from "../../components/NoirPageHeader";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: `${post.title} | Daily Updates`,
    description: post.excerpt,
  };
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPost(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === params.slug);
  const post = await getPostBySlug(params.slug);

  if (!post || currentIndex === -1) {
    notFound();
  }

  const logNumber = String(allPosts.length - currentIndex).padStart(2, "0");
  const newerPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const olderPost =
    currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-[#060608] text-[#f5f2eb] font-editorial">
      <Nav />

      <main>
        <NoirPageHeader
          kicker={`LOG ${logNumber} // DAILY UPDATE`}
          title={post.title}
          image={post.coverImage || "/darknet/hero-blog.jpg"}
          tags={post.tags}
          meta={`${formatPostDate(post.date)} • ${post.author} • ${post.readTime}`}
        />

        <section className="max-w-[980px] mx-auto px-5 sm:px-6 py-12 sm:py-16">
          <article className="relative bg-[#0c0c10] border border-zinc-800 p-6 sm:p-10 md:p-14">
            <span className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#e11d2e]" />
            <span className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#e11d2e]" />

            <Link
              href="/blog"
              className="inline-flex items-center text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#8b8d98] hover:text-[#ff1e2e] mb-8 transition-colors group"
            >
              <IconArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              All Dispatches
            </Link>

            {post.coverImage && (
              <div className="relative w-full aspect-[16/9] overflow-hidden mb-12 border border-zinc-800 bg-black">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 980px) 100vw, 880px"
                  className="object-cover"
                />
              </div>
            )}

            <div
              className="prose prose-invert prose-lg max-w-none
                prose-headings:font-display prose-headings:uppercase prose-headings:tracking-wide prose-headings:text-[#f5f2eb]
                prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b prose-h2:border-zinc-800
                prose-h3:text-2xl prose-h3:text-[#f5f2eb]
                prose-p:text-[#f5f2eb]/80 prose-p:leading-[1.78]
                prose-a:text-[#f5f2eb] prose-a:font-medium prose-a:no-underline prose-a:border-b-2 prose-a:border-[#e11d2e] hover:prose-a:text-[#ff1e2e]
                prose-strong:text-[#f5f2eb]
                prose-code:text-[#ff6b78] prose-code:bg-[#060608] prose-code:px-1.5 prose-code:py-0.5 prose-code:border prose-code:border-zinc-800 prose-code:before:content-none prose-code:after:content-none
                prose-pre:bg-[#060608] prose-pre:border prose-pre:border-zinc-800 prose-pre:rounded-none
                prose-li:text-[#f5f2eb]/80
                prose-blockquote:border-l-4 prose-blockquote:border-l-[#e11d2e] prose-blockquote:bg-[#060608] prose-blockquote:py-3 prose-blockquote:px-6 prose-blockquote:text-[#f5f2eb] prose-blockquote:not-italic"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="mt-14 pt-6 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4 text-xs font-mono uppercase tracking-[0.14em] text-[#8b8d98]">
              <span>
                Logged by <strong className="text-[#f5f2eb]">{post.author}</strong> •{" "}
                {formatPostDate(post.date)}
              </span>
              <Link
                href="/#contact"
                className="text-[#f5f2eb] font-bold border-b-2 border-[#e11d2e] hover:text-[#ff1e2e] transition-colors"
              >
                Get in Touch
              </Link>
            </div>

            <div className="mt-10 pt-8 border-t border-zinc-800 flex flex-col sm:flex-row justify-between gap-4">
              {olderPost ? (
                <Link
                  href={`/blog/${olderPost.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-zinc-700 hover:border-[#e11d2e] text-[#f5f2eb] hover:text-[#ff1e2e] font-mono font-bold text-xs uppercase tracking-[0.14em] transition-colors"
                >
                  <IconArrowLeft className="w-4 h-4" />
                  Older Dispatch
                </Link>
              ) : (
                <div />
              )}

              {newerPost && (
                <Link
                  href={`/blog/${newerPost.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#e11d2e] hover:bg-[#ff1e2e] text-white font-mono font-bold text-xs uppercase tracking-[0.14em] transition-colors sm:ml-auto"
                >
                  Newer Dispatch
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
