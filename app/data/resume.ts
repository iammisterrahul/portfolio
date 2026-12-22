export const profile = {
  name: "Rahul Rajan",
  title: "Senior Frontend Developer",
  stack: "React.js · Next.js · TypeScript",
  location: "Bengaluru, India (from Jan 2027)",
  city: "Bengaluru",
  region: "Karnataka",
  /** Shown in the hero badge and contact section. */
  availability: "Available from Jan 2027",
  workPreference: "Open to Remote and UAE / Qatar / Kuwait / Oman",
  country: "IN",
  phone: "+91 8469666988",
  email: "vattamparambilrahulrajan@gmail.com",
  linkedin: "https://linkedin.com/in/rahul-rajan117",
  linkedinLabel: "linkedin.com/in/rahul-rajan117",
  // Set to enable the link (leave empty to hide). Full URL.
  github: "https://github.com/iammisterrahul",
  githubLabel: "github.com/iammisterrahul",
  /** Short intro for the hero; the full summary is in About. */
  tagline:
    "5+ years building production web apps with React.js, Next.js and TypeScript: enterprise CRMs, SaaS products, an LLM platform MVP and a Web3 platform frontend built from scratch. Former frontend team lead of 5 developers.",
  summary:
    "Frontend developer with 5+ years of experience building production web apps with React.js, Next.js and TypeScript, including enterprise CRMs, SaaS products, an LLM platform MVP and a Web3 platform frontend built from scratch. Former frontend team lead of 5 developers. Strong on reusable component architecture, API and payment integrations, and performance. Before software, 5 years in operations (shop-floor management, purchasing, inventory), which brings a practical, client- and deadline-focused approach.",
  /**
   * Hero portrait, one per theme — the same photo on a dark and a light
   * background, so each blends into its own theme's frame.
   */
  photo: "/rahul-rajan.webp",
  photoLight: "/rahul-rajan-light.webp",
  /** JPEG copy for link previews and structured data (no WebP support there). */
  photoOg: "/rahul-rajan-og.jpg",
  /**
   * Google Docs resume: paste the doc's share link (or just its ID). The site
   * links to Google's PDF export, so visitors always get the doc's current
   * version. The doc must be shared as "Anyone with the link can view".
   * Leave empty to hide every "Download resume" button.
   */
  resumeGoogleDoc: "https://docs.google.com/document/d/13YMRBCeBZDWqzmUqdL1bxHIPWvttm3FqNi-HDaoMBAE/edit",
} as const;

/** PDF download URL for the Google Docs resume, or "" when none is set. */
export const resumeUrl = (() => {
  const raw: string = profile.resumeGoogleDoc.trim();
  if (!raw) return "";
  const id = raw.match(/\/d\/([\w-]+)/)?.[1] ?? raw;
  return `https://docs.google.com/document/d/${id}/export?format=pdf`;
})();

/**
 * Site-wide config used for SEO (canonical URLs, Open Graph, sitemap, etc.).
 * IMPORTANT: set NEXT_PUBLIC_SITE_URL to your real deployed domain — the
 * fallback below is only a placeholder for local development.
 */
export const siteConfig = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rahulrajan.com").replace(
    /\/$/,
    "",
  ),
  name: "Rahul Rajan — Portfolio",
  shortName: "Rahul Rajan",
  locale: "en_US",
  ogImageAlt: "Rahul Rajan — Senior Frontend Developer",
} as const;

export const stats = [
  { value: "5+", label: "Years experience" },
  { value: "6", label: "Companies" },
  { value: "8+", label: "Projects shipped" },
  { value: "25%", label: "UI engagement lift" },
] as const;

export type SkillGroup = { category: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      "React.js",
      "Next.js (SSR/SSG)",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "i18n (multilingual Next.js)",
      "Vue.js",
    ],
  },
  {
    category: "State & Forms",
    items: ["Redux", "Zustand", "TanStack Query", "React Hook Form + Zod"],
  },
  {
    category: "UI",
    items: [
      "Tailwind CSS",
      "shadcn/ui",
      "Material UI",
      "Framer Motion",
      "Responsive & cross-browser",
      "Figma",
    ],
  },
  {
    category: "Backend & Data",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "WebSockets (Socket.io)",
      "PostgreSQL / Supabase",
      "MongoDB",
      "MySQL",
      "Payment gateways",
      "Webhooks",
    ],
  },
  {
    category: "Performance",
    items: ["Lighthouse audits", "Code splitting", "Lazy loading", "Chrome DevTools profiling"],
  },
  {
    category: "Tools",
    items: ["Git", "CI/CD", "Docker", "Vercel", "AWS EC2", "Jira", "Agile / Scrum"],
  },
  {
    category: "AI coding tools",
    items: ["Claude Code", "Cursor", "Copilot"],
  },
  {
    category: "Web3",
    items: ["Web3.js", "Wallet integration", "Smart contracts", "Solidity"],
  },
];

/** Flat list used by the marquee strip. */
export const marqueeSkills: string[] = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "Web3.js",
  "TanStack Query",
  "Zustand",
  "shadcn/ui",
  "Framer Motion",
  "Socket.io",
  "PostgreSQL",
  "Docker",
  "REST APIs",
];

export type Experience = {
  role: string;
  company: string;
  mode?: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "React Developer",
    company: "Niiyo Technology",
    mode: "Remote",
    period: "Jun 2025 – Dec 2026",
    points: [
      "Built and maintained two enterprise products, Neem Connect (web platform and CRM) and CTS CRM, in React.js and Next.js.",
      "Created reusable UI modules shared across both products, cutting repeated one-off code.",
      "Integrated payment gateways end to end with the backend team.",
      "Shipped AI-powered CRM features from requirements to release, turning client requests into technical tasks and delivering them in Agile sprints.",
    ],
  },
  {
    role: "Frontend Developer (Contract)",
    company: "Revving.ai",
    mode: "Remote",
    period: "Dec 2024 – Feb 2025",
    points: [
      "Built the MVP frontend of an LLM deployment platform in Next.js and Tailwind CSS within a 3-month contract.",
      "Set up the reusable component library the rest of the product was built on, and integrated the backend APIs.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Maple Tech Space",
    mode: "Thrissur, Kerala",
    period: "Dec 2023 – Nov 2024",
    points: [
      "Built responsive client web apps in React.js and Next.js, turning Figma designs into pixel-perfect, cross-browser UI.",
      "Raised UI engagement by 25% with Tailwind CSS and UX best practices.",
      "Led performance work with Lighthouse audits, code splitting and lazy loading.",
    ],
  },
  {
    role: "Full-stack Developer",
    company: "Mazimatic",
    mode: "Dubai, UAE (Onsite)",
    period: "Jun 2023 – Oct 2023",
    points: [
      "Built the frontend of mazi.game, a real-time Web3 gaming platform, from scratch (Next.js).",
      "Implemented real-time interactions, wallet connections, NFT integration and on-chain operations, with a focus on security.",
    ],
  },
  {
    role: "Full-stack Developer (Frontend Team Lead)",
    company: "Lampros Tech Labs",
    mode: "Ahmedabad, Gujarat",
    period: "Nov 2021 – Jun 2023",
    points: [
      "Led a team of 5 frontend developers: guided developers, reviewed code and coordinated delivery with the backend and blockchain teams.",
      "Built dashboards, REST APIs and decentralized authentication for blockchain products (React.js, Node.js, Django, Solidity).",
    ],
  },
  {
    role: "Associate Software Developer",
    company: "Gopanear LLP",
    mode: "Surat, Gujarat",
    period: "Jun 2021 – Nov 2021",
    points: [
      "Built reusable Vue.js components and integrated third-party APIs in an Agile team with regular code reviews.",
    ],
  },
];

/** Pre-software career, shown compactly under the timeline. */
export const earlierCareer: Experience[] = [
  {
    role: "Stock Analyst",
    company: "Sumilon",
    mode: "Surat, Gujarat",
    period: "2020 – 2021",
    points: [
      "Tracked stock levels and kept inventory records; handled purchase orders and supplier follow-ups.",
    ],
  },
  {
    role: "Machine Shop Manager",
    company: "Shiv Engineering Works",
    period: "2016 – 2020",
    points: [
      "Ran daily shop-floor production and supervised workers and shifts.",
      "Handled customer quotations and delivery schedules, vendor purchasing and inventory.",
    ],
  },
];

export type Project = {
  name: string;
  description: string;
  tags: string[];
  /** Live site. Omit when it is offline: the card then renders without a link. */
  url?: string;
  /** Marks independent client/freelance work. */
  freelance?: boolean;
  /** Homepage screenshot in /public/projects (1600×1000). Omit to show the illustrated banner. */
  image?: string;
  imageAlt?: string;
};

export const projects: Project[] = [
  {
    name: "Neem Connect",
    description:
      "Web platform and CRM built with React.js and Next.js, with payment gateway and AI-powered features.",
    tags: ["Next.js", "React.js", "AI", "Payments"],
    url: "https://neemconnect.com/en-ca",
    image: "/projects/neem-connect.webp",
    imageAlt: "Neem Connect homepage for finding home improvement contractors",
  },
  {
    name: "The Canadian Home",
    description:
      "Real estate platform frontend and CRM interfaces built with Next.js and Tailwind CSS, focused on SEO, performance and responsive UI.",
    tags: ["Next.js", "Tailwind CSS", "SEO", "CRM"],
    url: "https://thecanadianhome.com",
  },
  {
    name: "AgentRoof",
    description:
      "Migrated a legacy Vue.js application to Next.js, which modernized the architecture and improved UI performance.",
    tags: ["Next.js", "Migration", "Performance"],
    url: "https://agentroof.com/",
    image: "/projects/agentroof.webp",
    imageAlt: "AgentRoof homepage offering real estate websites and CRM for realtors",
  },
  {
    name: "Web Does It",
    description:
      "Website for my own web studio: business websites, web apps and CRMs, with an interactive project cost estimator.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    url: "https://webdoesit.com/",
    image: "/projects/web-does-it.webp",
    imageAlt: "Web Does It homepage: business websites online in 14 days",
    freelance: true,
  },
  {
    name: "The Tidy Turtle",
    description:
      "Marketing website for a professional cleaning service based in Kochi, built with Next.js.",
    tags: ["Next.js", "Tailwind CSS", "SEO"],
    url: "https://thetidyturtle.in/",
    image: "/projects/the-tidy-turtle.webp",
    imageAlt: "The Tidy Turtle cleaning service homepage with a free-quote call to action",
    freelance: true,
  },
  {
    name: "EU Placement",
    description:
      "Job portal to search for jobs and share hiring requirements, built with Next.js and React.js.",
    tags: ["Next.js", "React.js", "Job Portal"],
    url: "https://www.euplacement.com/",
    image: "/projects/eu-placement.webp",
    imageAlt: "EU Placement homepage offering full-time jobs in Europe",
    freelance: true,
  },
  {
    name: "mazi.game",
    description:
      "Frontend of a real-time Web3 gaming platform, built from scratch with wallet connections, NFT integration and on-chain operations.",
    tags: ["Next.js", "Web3.js", "NFT"],
  },
  {
    name: "Tonsto",
    description:
      "Productivity web app built with Vanilla JavaScript, Bootstrap, HTML, and CSS.",
    tags: ["JavaScript", "Bootstrap", "HTML5", "CSS3"],
    url: "https://tonsto.com/",
    image: "/projects/tonsto.webp",
    imageAlt: "Tonsto homepage for down payment assistance",
  },
  {
    name: "Learna",
    description:
      "Revamped an existing learning platform using Tailwind CSS and Handlebars.",
    tags: ["Tailwind CSS", "Handlebars", "Revamp"],
    url: "https://www.learna.ac.uk/",
    image: "/projects/learna.webp",
    imageAlt: "Learna homepage for flexible online education",
  },
];

export const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "MKICS, Bharuch, Gujarat",
    period: "2013 – 2016",
  },
];

export const languages = ["English", "Hindi", "Malayalam"];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
