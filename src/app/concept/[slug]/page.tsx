import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ImageSlot from "@/components/ImageSlot";
import ScreenGallery from "@/components/ScreenGallery";
import Reveal from "@/components/Reveal";
import { CONCEPTS } from "@/lib/concepts";

const chromeDot = "h-[7px] w-[7px] rounded-full bg-ink/20";
const chromeBar =
  "relative flex items-center gap-1.5 rounded-t-xl border border-b-0 border-accent/15 bg-band px-3.5 py-2.5";

export async function generateStaticParams() {
  return Object.keys(CONCEPTS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cp = CONCEPTS[slug];
  if (!cp) return {};

  const description = cp.description;
  const image = cp.gallery?.desktop[0]?.src;

  return {
    title: cp.title,
    description,
    openGraph: {
      title: cp.title,
      description,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: cp.title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function ConceptPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cp = CONCEPTS[slug];
  if (!cp) notFound();

  const comingSoon = cp.sections.length === 0;

  return (
    <div className="flex min-h-screen bg-[radial-gradient(1400px_900px_at_15%_-10%,#1c1522_0%,#120e17_55%)] font-grotesk text-ink">
      <Nav />

      <div id="main-content" className="min-w-0 flex-1">
        {/* HERO */}
        <section className="mx-auto max-w-[1000px] px-8 pt-16 pb-12 max-md:px-5 max-md:pt-5 max-md:pb-8">
          <Link href="/concepts" className="text-small text-ink/50 no-underline hover:text-accent">
            ← Back to concepts
          </Link>
          <Reveal>
            <div className="my-6 font-mono text-label text-accent max-md:my-4">
              {cp.category} · {cp.year}
              {cp.status && ` · ${cp.status}`}
            </div>
            <h1 className="m-0 mb-6 text-display leading-[1.1] font-semibold max-md:mb-4">
              {cp.title}
            </h1>
            {(cp.tagList.length > 0 || cp.liveUrl) && (
              <div className="flex flex-wrap items-center gap-5 border-t border-accent/12 pt-6 max-md:gap-3 max-md:pt-4">
                {cp.tagList.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {cp.tagList.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-ink/15 px-2.5 py-1 font-mono text-label text-ink/55"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                {cp.liveUrl && (
                  <a
                    href={cp.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1.5 text-small text-accent no-underline hover:underline"
                  >
                    Visit the live site →
                  </a>
                )}
              </div>
            )}
          </Reveal>
        </section>

        {comingSoon ? (
          <section className="mx-auto max-w-[1000px] px-8 pb-24 max-md:px-5 max-md:pb-16">
            <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-accent/25 p-10 text-center">
              <span className="font-mono text-h2 text-accent/60">+</span>
              <span className="font-mono text-small tracking-[0.06em] text-ink/45">
                Full write-up coming soon.
              </span>
            </div>
          </section>
        ) : (
          <>
            {/* GALLERY */}
            <div className="mx-auto max-w-[1000px] px-8 max-md:px-5">
              {cp.gallery ? (
                <ScreenGallery title={cp.title} gallery={cp.gallery} priority />
              ) : (
                <>
                  <div className={chromeBar}>
                    <span className={chromeDot} />
                    <span className={chromeDot} />
                    <span className={chromeDot} />
                  </div>
                  <ImageSlot
                    alt={`${cp.title} hero screenshot`}
                    placeholder="Drop hero screenshot"
                    shape="rect"
                    className="block h-[480px] w-full rounded-b-xl border border-t-0 border-accent/15 max-md:h-[220px]"
                  />
                </>
              )}
            </div>

            {/* SECTIONS */}
            <section className="mx-auto max-w-[1000px] px-8 py-18 max-md:px-5 max-md:py-10">
              <div className="flex flex-col">
                {cp.sections.map((s, i) => (
                  <Reveal key={s.heading}>
                    <div
                      className={`grid grid-cols-[48px_1fr] gap-5 border-t border-accent/12 py-6 max-md:grid-cols-[28px_1fr] max-md:gap-3 max-md:py-4 ${
                        i === cp.sections.length - 1 ? "border-b" : ""
                      }`}
                    >
                      <span className="font-mono text-small text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <div className="mb-1.5 text-lead font-semibold">
                          {s.heading}
                        </div>
                        <div className="max-w-[640px] text-small leading-[1.7] text-ink/62">
                          {s.body}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            {cp.features && (
              <section className="mx-auto max-w-250 px-8 pb-18 max-md:px-5 max-md:pb-10">
                <Reveal>
                  <div className="mb-5 font-mono text-label tracking-widest text-ink/40 max-md:mb-3.5">
                    <span className="text-accent">
                      {String(cp.sections.length + 1).padStart(2, "0")}
                    </span>{" "}
                    — FEATURES UP CLOSE
                  </div>
                  <ScreenGallery title={`${cp.title} features`} gallery={cp.features} />
                </Reveal>
              </section>
            )}
          </>
        )}

        {/* BACK TO CONCEPTS */}
        <Link
          href="/concepts"
          className="group block border-t border-accent/12 bg-band px-8 py-14 no-underline transition-colors duration-250 hover:bg-accent/5 max-md:px-5 max-md:py-9"
        >
          <div className="mx-auto flex max-w-[1000px] flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-label tracking-[0.08em] text-accent">MORE CONCEPTS</span>
            <span className="flex items-center gap-3.5">
              <span className="text-h3 font-semibold text-ink">
                Back to all concepts
              </span>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-lead text-bg transition-[transform,box-shadow] duration-300 [@media(hover:hover)]:group-hover:[animation:arrowPulse_0.6s_cubic-bezier(0.16,1,0.3,1)_1] max-md:h-9 max-md:w-9">
                →
              </span>
            </span>
          </div>
        </Link>

        <Footer />
      </div>
    </div>
  );
}
