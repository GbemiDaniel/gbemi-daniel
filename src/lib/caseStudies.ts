export type CaseStudySection = {
  heading: string;
  body: string;
};

export type Screen = {
  src: string;
  /** Page name shown in the switcher, e.g. "Home", "Shop", "Dashboard". */
  label: string;
};

export type Gallery = {
  desktop: Screen[];
  /** Optional — the device toggle only appears when this has screens. */
  mobile?: Screen[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  stack: string[];
  year: string;
  /** Shown after the year, e.g. "In progress", for builds that aren't finished yet. */
  status?: string;
  liveUrl?: string;
  /**
   * Screens per device. Add a page by appending to a list — the page
   * switcher appears automatically once a device has more than one.
   */
  gallery?: Gallery;
  /** Close-ups of specific features, shown as their own gallery after the write-up. */
  features?: Gallery;
  sections: CaseStudySection[];
};

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "security-engineer-portfolio": {
    slug: "security-engineer-portfolio",
    title: "Security Engineer Portfolio",
    category: "Collab",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    year: "2026",
    liveUrl: "https://okoh-bernard-portfolio.vercel.app/",
    gallery: {
      desktop: [
        { src: "/images/projects/security-engineer-portfolio/desktop.webp", label: "Home" },
        { src: "/images/projects/security-engineer-portfolio/work.webp", label: "Work" },
        { src: "/images/projects/security-engineer-portfolio/case-study.webp", label: "Case study" },
      ],
      mobile: [{ src: "/images/projects/security-engineer-portfolio/mobile.webp", label: "Home" }],
    },
    sections: [
      {
        heading: "The Brief",
        body: "A cloud security and DevSecOps engineer already had a portfolio, but it read like a list of credentials. The redesign was a full rebuild around his actual work: thirty-two hands-on labs, each one finding a misconfiguration, proving the risk, fixing it and validating the fix.",
      },
      {
        heading: "Thinking & Approach",
        body: "The site is built to make that find, prove, fix, validate arc visible. The Work page groups every lab by discipline (identity, network, compute, storage, CI/CD and more) with Cloud and DevSecOps filters, and each case study follows one template: objective, what he found, what he did, validation, and a before-and-after result.",
      },
      {
        heading: "Visual Identity",
        body: "The earlier terminal-green look is gone. The redesign sits on a deep navy ground with a teal-to-violet accent, a hologram portrait that assembles once on load in the hero, and a pill navigation with a sliding glass lens that follows the page you are on.",
      },
      {
        heading: "Custom Components",
        body: "The lens button pair moves like a single piece of glass by mouse, touch and keyboard. Lab content is written as markdown and rendered through one case-study template, so adding a lab means adding a file. Motion respects reduced-motion settings throughout.",
      },
      {
        heading: "Outcome",
        body: "Still being finished: the remaining work is content and polish rather than structure. The site already reads as a working engineer's archive, with every lab one click from the proof.",
      },
    ],
  },
  "dice-portfolio": {
    slug: "dice-portfolio",
    title: "Dice Portfolio",
    category: "Collab",
    stack: ["React", "Tailwind CSS", "Responsive UI Systems"],
    year: "2026",
    liveUrl: "https://dice-portfolio.vercel.app/",
    gallery: {
      desktop: [{ src: "/images/projects/dice-portfolio/desktop.png", label: "Home" }],
      mobile: [
        { src: "/images/projects/dice-portfolio/mobile.png", label: "Home" },
        { src: "/images/projects/dice-portfolio/mobile-loader.png", label: "Loader" },
      ],
    },
    sections: [
      {
        heading: "The Brief",
        body: "A brand and product designer needed his own visual direction — the identity he'd already defined for himself — translated into a real, responsive site, not just a static comp.",
      },
      {
        heading: "Thinking & Approach",
        body: "The job here wasn't originating a look, it was fidelity: making sure every spacing decision, type choice, and motion cue matched his own direction exactly, across every screen size.",
      },
      {
        heading: "Custom Components",
        body: "Once the fidelity work was solid, I extended the build with interaction patterns beyond the original brief — small motion and hover details that weren't asked for, but showed the difference between a coded comp and a finished product.",
      },
      {
        heading: "Outcome",
        body: "A site that reads as exactly what he designed, plus a few things he didn't expect.",
      },
    ],
  },
  skillzbloom: {
    slug: "skillzbloom",
    title: "SkillzBloom",
    category: "Team Project",
    stack: ["TypeScript", "Tailwind CSS", "Clerk Auth"],
    year: "2025",
    liveUrl: "https://skillz-bloom-jade.vercel.app/skills",
    gallery: {
      desktop: [{ src: "/images/projects/skillzbloom/desktop.png", label: "Home" }],
      mobile: [{ src: "/images/projects/skillzbloom/mobile.png", label: "Home" }],
    },
    sections: [
      {
        heading: "The Brief",
        body: "Part of a small team building a platform to help students track their own learning. My piece: the Skills module — where a user sees what they've learned, what they're working on, and how they're progressing.",
      },
      {
        heading: "Thinking & Approach",
        body: "Working inside a team meant the module couldn't just work well on its own — it had to feel like it belonged to the same product everyone else was building, reviewed through shared pull requests.",
      },
      {
        heading: "Custom Components",
        body: "A reusable card system (acquired-skills tracker, in-progress feed, proficiency dashboard) built to drop into other parts of the app without rework.",
      },
      {
        heading: "Outcome",
        body: "A module owned start to finish, shipped into a real shared codebase.",
      },
    ],
  },
  chronovault: {
    slug: "chronovault",
    title: "ChronoVault",
    category: "Collab",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    year: "2026",
    liveUrl: "https://chronovault-mvp.vercel.app",
    gallery: {
      desktop: [
        { src: "/images/projects/chronovault/chronovault.png", label: "Home" },
        { src: "/images/projects/chronovault/dashboard.png", label: "Dashboard" },
        { src: "/images/projects/chronovault/create-capsule.png", label: "Create Capsule" },
        { src: "/images/projects/chronovault/capsule-locked-success.png", label: "Capsule Locked" },
      ],
      mobile: [
        { src: "/images/projects/chronovault/mobile-chronovault.png", label: "Home" },
        { src: "/images/projects/chronovault/mobile-dashboard.png", label: "Dashboard" },
        { src: "/images/projects/chronovault/mobile-create-capsule.png", label: "Create Capsule" },
        { src: "/images/projects/chronovault/mobile-capsule-locked-success.png", label: "Capsule Locked" },
      ],
    },
    features: {
      desktop: [
        { src: "/images/projects/chronovault/features/activity-ledger.png", label: "Activity Ledger" },
        { src: "/images/projects/chronovault/features/dashboard-with-filtered-locked-capsules.png", label: "Capsule Filters" },
        { src: "/images/projects/chronovault/features/notifications.png", label: "Notifications" },
      ],
      mobile: [
        { src: "/images/projects/chronovault/features/mobile-activity-ledger.png", label: "Activity Ledger" },
        { src: "/images/projects/chronovault/features/mobile-dashbaord-with-filtered-time-capsules.png", label: "Capsule Filters" },
        { src: "/images/projects/chronovault/features/mobile-notification.png", label: "Notifications" },
        { src: "/images/projects/chronovault/features/mobile-connect-wallet.png", label: "Connect Wallet" },
      ],
    },
    sections: [
      {
        heading: "The Brief",
        body: "A collaborator had an idea and a Figma design for a Web3 'time capsule' — a way to lock away digital assets and memories until a future date. The interface needed to make an abstract, technical concept feel tangible, even a little emotional.",
      },
      {
        heading: "Thinking & Approach",
        body: "The real challenge was performance without losing atmosphere: a full ambient starfield running behind every interaction, without ever feeling sluggish.",
      },
      {
        heading: "Custom Components",
        body: "A dual-vault system for private time-locks or scheduled inheritances, hydration-triggered zoom mounts, state-synchronized spotlight effects, and a space canvas built entirely in CSS keyframes to hold 60fps.",
      },
      {
        heading: "Outcome",
        body: "A concept that started as a Figma file now runs, live, in the browser.",
      },
    ],
  },
  thrifty: {
    slug: "thrifty",
    title: "Thrifty",
    category: "Collab",
    stack: ["React", "Next.js", "Tailwind CSS"],
    year: "2026",
    gallery: {
      desktop: [{ src: "/images/projects/thrifty/desktop.png", label: "Home" }],
      mobile: [{ src: "/images/projects/thrifty/mobile.png", label: "Home" }],
    },
    sections: [
      {
        heading: "The Brief",
        body: "Turning a collaborator's ecommerce design into a real storefront — built to hold up at catalog scale, not just for a handful of demo products.",
      },
      {
        heading: "Thinking & Approach",
        body: "Ecommerce lives or dies on information architecture: how products group, how categories nest, how a shopper actually finds what they want. Those decisions shaped the component structure from the start.",
      },
      {
        heading: "Custom Components",
        body: "A scalable product-card and category system designed to keep working whether the catalog has ten items or ten thousand.",
      },
      {
        heading: "Outcome",
        body: "A shopping experience that feels premium without feeling templated.",
      },
    ],
  },
  handshakers: {
    slug: "handshakers",
    title: "Handshakers",
    category: "Independent",
    stack: ["Next.js", "Supabase", "Tailwind CSS"],
    year: "2026",
    liveUrl: "https://handshakers.vercel.app",
    gallery: {
      desktop: [
        { src: "/images/projects/handshakers/desktop.png", label: "Home" },
        { src: "/images/projects/handshakers/dashboard.png", label: "Dashboard" },
        { src: "/images/projects/handshakers/workspace.png", label: "Workspace" },
      ],
      mobile: [
        { src: "/images/projects/handshakers/mobile.png", label: "Home" },
        { src: "/images/projects/handshakers/mobile-dashboard.png", label: "Dashboard" },
        { src: "/images/projects/handshakers/mobile-workspace.png", label: "Workspace" },
      ],
    },
    features: {
      desktop: [
        { src: "/images/projects/handshakers/features/relay-timeline.png", label: "Relay Timeline" },
        { src: "/images/projects/handshakers/features/timeline.png", label: "Team Timeline" },
        { src: "/images/projects/handshakers/features/task-aggregator.png", label: "Task Aggregator" },
        { src: "/images/projects/handshakers/features/payout-calculator.png", label: "Payout Calculator" },
        { src: "/images/projects/handshakers/features/auth.png", label: "Sign In" },
      ],
      mobile: [
        { src: "/images/projects/handshakers/features/mobile-relay-timeline-feature.png", label: "Relay Timeline" },
        { src: "/images/projects/handshakers/features/mobile-timeline.png", label: "Team Timeline" },
        { src: "/images/projects/handshakers/features/mobile-task-aggregator.png", label: "Task Aggregator" },
        { src: "/images/projects/handshakers/features/mobile-payout-calculator.png", label: "Payout Calculator" },
        { src: "/images/projects/handshakers/features/mobile-auth.png", label: "Sign In" },
        { src: "/images/projects/handshakers/features/mobile-payout-report.png", label: "Payout Report" },
      ],
    },
    sections: [
      {
        heading: "The Brief",
        body: "Handshakers started from a specific, real problem: teams that share a single account on a platform — a common setup for contractor pools — have no fair way to split what that account earns. Whoever logs the most convincingly wins, not whoever actually worked the hours. I wanted a tool that made the split honest by construction, not by trust.",
      },
      {
        heading: "Thinking & Approach",
        body: "The payout math itself is simple — each person's share of the total logged time, applied against whatever the platform actually reported paying out, so a shortfall adjusts everyone down proportionally instead of landing on one person. The harder problem was making the underlying log impossible to game. Every entry is a relay: a new log's start time locks to the previous one's stop time, so there's no way to log a gap that inflates your hours or a range that overlaps someone else's.",
      },
      {
        heading: "Custom Components",
        body: "Two people sharing one clock meant collisions were the real engineering problem, not the UI. A live presence channel broadcasts when someone's actively typing a stop time, so teammates see the field lock in real time instead of racing to submit first — and because a UI lock alone isn't enough, every submission also runs a pre-flight check against the database's actual latest entry before writing, aborting with a timeline-collision warning if someone snuck a log in first.",
      },
      {
        heading: "Outcome",
        body: "A shared account that used to run on trust now runs on a timeline nobody can quietly bend.",
      },
    ],
  },
  "pomodoro-desktop": {
    slug: "pomodoro-desktop",
    title: "Pomodoro Desktop",
    category: "Collab",
    stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
    year: "2026",
    status: "In progress",
    liveUrl: "https://pomodoro-desktop.vercel.app/",
    gallery: {
      desktop: [
        { src: "/images/projects/pomodoro-desktop/timer.webp", label: "Timer" },
        { src: "/images/projects/pomodoro-desktop/dashboard.webp", label: "Dashboard" },
        { src: "/images/projects/pomodoro-desktop/my-day.webp", label: "My Day" },
        { src: "/images/projects/pomodoro-desktop/task-sheet.webp", label: "Task Sheet" },
      ],
    },
    sections: [
      {
        heading: "The Brief",
        body: "A product designer had an idea: a focus timer and a daily planner usually live in two different apps, so the plan and the work never meet. His answer was one desktop-sized app where you plan the day, start a focus session straight from a task, and see the day's progress without leaving. The idea and the design are his; I'm building it.",
      },
      {
        heading: "Thinking & Approach",
        body: "I'm working from his high-fidelity mockups, and the build is layered. The business rules (session cycles, streaks, queue order, quick-add parsing) are plain TypeScript with no React or storage in them, so they can be tested on their own. All data stays on the device in local storage behind a single storage layer, and one shared timer lives above every screen, so moving between pages never interrupts a running session.",
      },
      {
        heading: "Custom Components",
        body: "My Day takes a one-line quick add: write something like \"Call Sam tomorrow 3pm 25m #work\" and the date, time, estimate and tag are pulled out of it. The Dashboard builds today's plan from your queue, with a milestone checklist for the current task, a focus pulse against your daily goal and a mini timer. The timer page is a full-window countdown ring with focus, short break and long break modes, and Space starts and pauses it.",
      },
      {
        heading: "Where it stands",
        body: "Working today: My Day, the Dashboard, the shared timer with breaks, the Task Sheet board and settings. Still ahead: the Analysis screen is built but empty until it has real session data, and accounts, integrations and AI suggestions are placeholders for later. The live build is open to try, but it's still changing.",
      },
    ],
  },
};
