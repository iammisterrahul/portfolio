export const profile = {
  name: "Rahul Rajan",
  title: "Senior Frontend Developer",
  stack: "React.js · Next.js · TypeScript",
  location: "Thrissur, Kerala, India",
  city: "Thrissur",
  region: "Kerala",
  country: "IN",
  phone: "+91 8469666988",
  email: "vattamparambilrahulrajan@gmail.com",
  linkedin: "https://linkedin.com/in/rahul-rajan117",
  linkedinLabel: "linkedin.com/in/rahul-rajan117",
  // Set these to enable the links (leave empty to hide). Full URLs.
  github: "https://github.com/iammisterrahul",
  githubLabel: "github.com/iammisterrahul",
  twitter: "",
  twitterLabel: "",
  summary:
    "Frontend developer with 5+ years of experience building scalable, interactive web applications with React.js, Next.js, TypeScript, JavaScript (ES6+), HTML5 and CSS3. I build reusable, maintainable component architectures, work closely with backend teams on API integration, and tune applications for fast loading and responsiveness. I have delivered enterprise CRM, SaaS, AI and fintech products, including one built from scratch.",
  /**
   * Hero portrait, one per theme — the two files are the same illustration on
   * different backgrounds, so each blends into its own theme's frame.
   */
  photo: "/rahul-rajan.png",
  photoLight: "/rahul-rajan-light.webp",
} as const;

/**
 * Site-wide config used for SEO (canonical URLs, Open Graph, sitemap, etc.).
 * IMPORTANT: set NEXT_PUBLIC_SITE_URL to your real deployed domain — the
 * fallback below is only a placeholder for local development.
 */
export const siteConfig = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rahulrajan.dev").replace(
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
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Vue.js",
    ],
  },
  {
    category: "State & Data",
    items: ["Redux", "REST APIs", "Supabase", "PostgreSQL", "Push notifications"],
  },
  {
    category: "Styling & UI",
    items: ["Tailwind CSS", "Material UI", "Next UI", "Bootstrap", "Figma"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "Python"],
  },
  {
    category: "DevOps & Cloud",
    items: ["Git", "GitHub", "GitLab", "Bitbucket", "CI/CD pipelines", "AWS (EC2)"],
  },
  {
    category: "Performance",
    items: ["Lighthouse audits", "Code splitting", "Lazy loading", "Chrome DevTools"],
  },
  {
    category: "Ways of working",
    items: ["Agile / Scrum", "Jira", "Code reviews", "Claude Code", "Copilot", "Cursor"],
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
  "Smart Contracts",
  "Express.js",
  "Material UI",
  "Python",
  "Figma",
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
    period: "Jun 2025 – Present",
    points: [
      "Develop and maintain enterprise products: Neem Connect (web platform and CRM) and CTS CRM, using React.js and Next.js.",
      "Built scalable, reusable UI modules that are shared across product areas.",
      "Integrated payment gateways end to end with the backend team.",
      "Delivered AI-powered features and frontend improvements, from requirements to release.",
    ],
  },
  {
    role: "Frontend Developer (Contract)",
    company: "Revving.ai",
    mode: "Remote",
    period: "Dec 2024 – Feb 2025",
    points: [
      "Built the MVP of an LLM deployment platform with Next.js and Tailwind CSS.",
      "Designed a reusable component library as the base for a scalable frontend.",
      "Worked with backend developers to integrate APIs, and improved performance and responsiveness.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Maple Tech Space",
    mode: "Thrissur, Kerala",
    period: "Dec 2023 – Nov 2024",
    points: [
      "Developed responsive, high-performance web applications with React.js and Next.js.",
      "Improved UI engagement by 25% with Tailwind CSS and UX best practices.",
      "Ran performance work with Lighthouse audits and cross-browser testing.",
      "Worked with UI/UX and backend teams to build designs pixel-perfect and integrate them cleanly.",
    ],
  },
  {
    role: "Full-stack Developer",
    company: "Mazimatic",
    mode: "Dubai, UAE (Onsite)",
    period: "Jun 2023 – Oct 2023",
    points: [
      "Built mazi.game, a real-time Web3 gaming platform, from scratch, owning both the frontend and backend architecture (Next.js, Node.js).",
      "Built real-time interactions, wallet connections, NFT integration and on-chain operations, with a focus on application security.",
    ],
  },
  {
    role: "Full-stack Developer (Frontend Team Lead)",
    company: "Lampros Tech Labs",
    mode: "Ahmedabad, Gujarat",
    period: "Nov 2021 – Jun 2023",
    points: [
      "Led the frontend team: guided developers, reviewed code and coordinated delivery with the backend and blockchain teams.",
      "Built blockchain-based applications with React.js, Node.js, Python and Solidity.",
      "Developed dashboards, REST APIs and decentralized authentication systems, and managed full-stack integrations.",
    ],
  },
  {
    role: "Associate Software Developer",
    company: "Gopanear LLP",
    mode: "Surat, Gujarat",
    period: "Jun 2021 – Nov 2021",
    points: [
      "Built reusable Vue.js components, integrated third-party APIs, and improved performance across devices.",
      "Took part in Agile development and code reviews.",
    ],
  },
];

export type Project = {
  name: string;
  description: string;
  tags: string[];
  url: string;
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
      "A real-time Web3 gaming platform built from scratch, with wallet connections, NFT integration and on-chain operations.",
    tags: ["Web3.js", "NFT", "Node.js", "Next.js"],
    url: "https://mazi.game/",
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
    degree: "Bachelor's in Computer Application (BCA)",
    school: "MKICS, Bharuch, Gujarat",
    period: "May 2013 – April 2016",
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
