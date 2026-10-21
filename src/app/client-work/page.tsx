import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import styles from "./client-work.module.css";
import ClientWorkGrid from "./ClientWorkGrid";

const PROJECTS = [
  {
    key: "security-engineer-portfolio-cw",
    title: "Security Engineer Portfolio",
    description: "A ground-up redesign of a cloud security engineer's portfolio: a hologram portrait, a 32-lab case-study archive, and a calm dark UI that lets the work lead.",
    category: "COLLAB",
    tagList: ["Next.js", "Tailwind", "Framer Motion"],
    year: "2026",
    href: "/case-study/security-engineer-portfolio",
    imgSrc: "/images/projects/security-engineer-portfolio/desktop.webp",
    featured: false,
  },
  {
    key: "dice-portfolio-cw",
    title: "Dice Portfolio",
    description: "Worked with a brand and product designer to turn his design into a real, working website — then added extra touches beyond what was originally asked for.",
    category: "COLLAB",
    tagList: ["React", "Tailwind"],
    year: "2026",
    href: "/case-study/dice-portfolio",
    imgSrc: "/images/projects/dice-portfolio/desktop.png",
    featured: false,
  },
  {
    key: "skillzbloom-cw",
    title: "SkillzBloom",
    description: "Helped build a platform that helps students track their learning. I built the entire Skills section plus a reusable design system used across the app.",
    category: "TEAM PROJECT",
    tagList: ["TypeScript", "Tailwind"],
    year: "2025",
    href: "/case-study/skillzbloom",
    imgSrc: "/images/projects/skillzbloom/desktop.png",
    featured: false,
  },
  {
    key: "chronovault-cw",
    title: "ChronoVault",
    description: "A digital time-capsule idea that lets people lock away files or messages until a future date. I built the interface from a collaborator's design, bringing the whole idea to life on screen.",
    category: "COLLAB",
    tagList: ["React", "Framer Motion"],
    year: "2026",
    href: "/case-study/chronovault",
    imgSrc: "/images/projects/chronovault/chronovault.png",
    featured: false,
  },
  {
    key: "thrifty-cw",
    title: "Thrifty",
    description: "An online clothing store frontend — I built out a collaborator's design into a real, working shopping experience.",
    category: "COLLAB",
    tagList: ["React", "Next.js"],
    year: "2026",
    href: "/case-study/thrifty",
    imgSrc: "/images/projects/thrifty/desktop.png",
    featured: false,
  },
  {
    key: "pomodoro-desktop-cw",
    title: "Pomodoro Desktop",
    description: "A focus timer and daily planner in one desktop-sized app. I'm building a collaborator's design: plan your day, start a session from a task, and watch the day's progress. Still in progress.",
    category: "COLLAB · IN PROGRESS",
    tagList: ["React", "TypeScript", "Tailwind"],
    year: "2026",
    href: "/case-study/pomodoro-desktop",
    imgSrc: "/images/projects/pomodoro-desktop/timer.webp",
    featured: false,
  },
];

export default function ClientWork() {
  return (
    <div className="flex min-h-screen bg-[radial-gradient(1400px_900px_at_15%_-10%,#1c1522_0%,#120e17_55%)] font-grotesk text-ink">
      <Nav />

      <div id="main-content" className="min-w-0 flex-1">
        {/* HEADER */}
        <section className="relative mx-auto max-w-[1200px] overflow-hidden px-8 pt-16 pb-10 max-[700px]:px-5 max-[700px]:pt-5 max-[700px]:pb-6">
          <Link href="/work" className="text-[13px] text-ink/50 no-underline hover:text-accent">
            ← Back to work
          </Link>
          <div className="mt-6 mb-4 overflow-hidden">
            <div
              className={`${styles.curtainRise} inline-block font-mono text-xs tracking-[0.1em] text-ink/40`}
              style={{ animationDuration: "0.7s" }}
            >
              <span className="text-accent">01</span> — COLLABORATIONS
            </div>
          </div>
          <div className="overflow-hidden">
            <h1
              className={`${styles.curtainRise} m-0 mb-3 text-[clamp(28px,4.2vw,44px)] leading-[1.15] font-bold`}
              style={{ animationDuration: "0.8s", animationDelay: "0.08s" }}
            >
              Delivered. Shipped. <span className="text-accent">Still in production.</span>
            </h1>
          </div>
          <div className="overflow-hidden">
            <p
              className={`${styles.curtainRise} m-0 max-w-[560px] text-[15px] text-ink/55`}
              style={{ animationDuration: "0.8s", animationDelay: "0.16s" }}
            >
              Not solo work. Every one of these meant teaming up with someone who knows their
              own craft.
            </p>
          </div>
        </section>

        {/* GRID */}
        <section className="mx-auto max-w-[1200px] px-8 pt-2 pb-24 max-[700px]:px-5 max-[700px]:pb-16">
          <ClientWorkGrid projects={PROJECTS} />
        </section>

        <Footer />
      </div>
    </div>
  );
}
