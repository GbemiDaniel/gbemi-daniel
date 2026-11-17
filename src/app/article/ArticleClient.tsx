"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ImageSlot from "@/components/ImageSlot";
import PlatformBadge, { platformName } from "@/components/PlatformBadge";
import type { Article } from "@/lib/writing";

export default function ArticleClient({ article }: { article: Article }) {
  const [showShadow, setShowShadow] = useState(true);

  useEffect(() => {
    const checkScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      setShowShadow(!nearBottom);
    };
    window.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const [firstPara, ...restParagraphs] = article.paragraphs;
  const dropCap = firstPara[0];
  const firstParaRest = firstPara.slice(1);

  return (
    <div className="flex min-h-screen bg-bg font-grotesk text-ink">
      <Nav />

      <div id="main-content" className="min-w-0 flex-1">
        <section className="mx-auto max-w-[760px] px-8 pt-16 max-md:px-5 max-md:pt-5">
          <Link href="/blog" className="text-small text-ink/50 no-underline hover:text-accent">
            ← Writing
          </Link>

          <div className="mt-7 mb-4.5 flex flex-wrap items-center gap-2.5 font-mono text-label text-accent max-md:mt-5 max-md:mb-3">
            <span className="rounded-full border border-accent/35 px-2.5 py-1">{article.tag}</span>
            <span className="flex items-center text-ink/50">
              <PlatformBadge platform={article.platform} size={13} />
            </span>
            <span className="text-ink/40">
              {article.date} · {article.readTime} read
            </span>
          </div>

          <h1 className="font-serif-italic m-0 mb-5 text-display leading-[1.2] font-normal italic max-md:mb-3">
            {article.title}
          </h1>
          <p className="font-serif-italic m-0 mb-7 max-w-[560px] text-lead leading-[1.5] font-normal text-ink/55 italic max-md:mb-4">
            {article.excerpt}
          </p>

          <div className="mb-8 flex items-center gap-2.5 max-md:mb-5">
            <ImageSlot alt="Gbemi Daniel" placeholder="Photo" shape="circle" className="h-8 w-8" />
            <span className="text-small text-ink/60">Gbemi Daniel</span>
          </div>

          <ImageSlot
            alt={article.title}
            placeholder="Drop cover image"
            src={article.coverImage}
            shape="rounded"
            radius={16}
            sizes="(max-width: 767px) calc(100vw - 40px), 696px"
            className="h-[340px] w-full max-md:h-[180px]"
          />
        </section>

        <section className="relative mx-auto max-w-[680px] px-8 pt-10 max-md:px-5 max-md:pt-6">
          <p className="m-0 mb-5.5 text-body leading-[1.75] text-ink/75">
            <span className="font-serif-italic float-left pr-2.5 text-display leading-[0.75] text-accent italic max-md:pr-2">
              {dropCap}
            </span>
            {firstParaRest}
          </p>
          {restParagraphs.map((para, i) => (
            <p
              key={i}
              className="m-0 mb-5.5 text-body leading-[1.75] text-ink/75"
            >
              {para}
            </p>
          ))}
          <div className="mt-9 flex items-center gap-4 max-md:mt-6">
            <span className="font-script text-h2 font-bold text-accent/75">Gbemi</span>
            <span className="h-px flex-1 bg-accent/12" />
          </div>
        </section>

        <section className="mx-auto max-w-[680px] px-8 pt-4 pb-24 max-md:px-5 max-md:pb-14">
          <div className="rounded-2xl border border-accent/20 p-8 text-center max-md:p-5">
            <div className="mb-2.5 font-mono text-label tracking-[0.08em] text-ink/45">
              THIS IS A PREVIEW
            </div>
            <p className="m-0 mb-5 text-small leading-relaxed text-ink/60">
              Read the rest of this piece on {platformName(article.platform)} — where it was
              originally posted.
            </p>
            <a
              href={article.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full border border-accent/30 py-2 pr-6 pl-2 no-underline transition-colors duration-300 hover:border-accent"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-body text-bg transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
              <span className="font-mono text-small font-bold tracking-[0.08em] text-accent">
                CONTINUE READING
              </span>
            </a>
          </div>
        </section>

        <Footer />
      </div>

      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 h-[90px] bg-gradient-to-b from-transparent to-[rgba(11,8,16,0.55)] transition-opacity duration-300"
        style={{ opacity: showShadow ? 1 : 0 }}
      />
    </div>
  );
}
