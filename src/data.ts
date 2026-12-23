import type { ImageMetadata } from "astro";
import threeDShot from "./images/projects/3d_portfolio.png";
import astroShot from "./images/projects/astro.png";
import ejeShot from "./images/projects/eje.png";
import enairaShot from "./images/projects/enaira.png";
import escaladeShot from "./images/projects/escaladeapartment.png";
import fiberShot from "./images/projects/fiber.png";
import geniusShot from "./images/projects/genius.png";
import gotoShot from "./images/projects/goto.png";
import hoobankShot from "./images/projects/hoobank.png";
import jadooShot from "./images/projects/jadoo.png";
import shoppyShot from "./images/projects/shoppy.png";
import solanaShot from "./images/projects/solana-wallet-tracker.png";
import vorgeShot from "./images/projects/vorge.png";
import whipcareShot from "./images/projects/whipcare.png";

export const SITE = {
  name: "Charles Ugbor",
  role: "Fullstack Software Engineer",
  title: "Charles Ugbor — Fullstack Software Engineer",
  description:
    "Charles Ugbor is a Fullstack Software Engineer building fast, accessible web apps with React, Next.js, Vue, and Astro.",
  timeZone: "Africa/Lagos",
};

export interface NavLink {
  title: string;
  url: string;
}

export const navLinks: NavLink[] = [
  { title: "Work", url: "/projects/" },
  { title: "Experience", url: "/#experience" },
  { title: "Tools", url: "/tools/" },
  { title: "Blog", url: "/blog/" },
  { title: "Contact", url: "/#contact" },
];

export interface Tool {
  title: string;
  icon: string;
}

export interface ToolCategory {
  label: string;
  items: Tool[];
}

export const toolCategories: ToolCategory[] = [
  {
    label: "Languages",
    items: [
      { title: "JavaScript", icon: "javascript" },
      { title: "TypeScript", icon: "typescript" },
      { title: "Go", icon: "go" },
      { title: "Rust", icon: "rust" },
      { title: "Solidity", icon: "solidity" },
    ],
  },
  {
    label: "Frontend",
    items: [
      { title: "React", icon: "react" },
      { title: "Next.js", icon: "nextdotjs" },
      { title: "Vue", icon: "vuedotjs" },
      { title: "Nuxt", icon: "nuxt" },
      { title: "Astro", icon: "astro" },
      { title: "Tailwind CSS", icon: "tailwindcss" },
      { title: "Bootstrap", icon: "bootstrap" },
    ],
  },
  {
    label: "Backend",
    items: [
      { title: "Node.js", icon: "nodedotjs" },
      { title: "Express", icon: "express" },
      { title: "NestJS", icon: "nestjs" },
      { title: "Axum", icon: "rust" },
      { title: "Prisma", icon: "prisma" },
    ],
  },
  {
    label: "Databases & CMS",
    items: [
      { title: "PostgreSQL", icon: "postgresql" },
      { title: "MongoDB", icon: "mongodb" },
      { title: "Sanity", icon: "sanity" },
      { title: "Strapi", icon: "strapi" },
    ],
  },
  {
    label: "DevOps & Tooling",
    items: [
      { title: "Git", icon: "git" },
      { title: "GitHub", icon: "github" },
      { title: "Docker", icon: "docker" },
      { title: "Linux", icon: "linux" },
      { title: "Cypress", icon: "cypress" },
    ],
  },
];

export const futureTools: Tool[] = [
  {
    title: "Kubernetes",
    icon: "kubernetes",
  },
  {
    title: "Redis",
    icon: "redis",
  },
  {
    title: "Grafana",
    icon: "grafana",
  },
  {
    title: "Swift",
    icon: "swift",
  },
];

export interface Experience {
  company: string;
  role: string;
  period: string; // e.g. "2022 — 2024" or "2024 — Present"
  location?: string;
  current?: boolean;
  description: string;
  url?: string;
  techStack?: string[];
}

// Companies / clients worked with, shown as an experience timeline
// (separate from the personal Projects grid). Newest first.
export const experience: Experience[] = [
  {
    company: "Keble",
    role: "Senior Frontend Engineer",
    period: "Dec 2024 — Present",
    location: "Remote",
    current: true,
    description:
      "Building property search, wallet, and dashboard features — plus admin interfaces for transactions and listings — for a real estate investment platform, with a focus on reusable components and performance.",
    url: "https://www.keble.co/",
    techStack: ["Next.js", "Zustand", "Tailwind CSS"],
  },
  {
    company: "Ignite.dev",
    role: "Frontend Engineer",
    period: "Sep 2023 — Dec 2024",
    location: "Remote",
    description:
      "Engineered the product landing page and admin dashboard, integrated Strapi for content management, and set up end-to-end testing with Cypress.",
    url: "https://www.ignite.dev",
    techStack: ["Next.js", "Strapi", "Cypress", "TypeScript", "Tailwind CSS"],
  },
  {
    company: "Tech Project on Budget (TPOB)",
    role: "Frontend Engineer",
    period: "Aug 2023 — Oct 2023",
    location: "Lagos, NG",
    description:
      "Built the product landing page and admin dashboard, shipping reusable components and adopting high-performance libraries to speed up delivery.",
    techStack: ["React", "Tailwind CSS"],
  },
  {
    company: "Darsh",
    role: "Lead Frontend Engineer",
    period: "Mar 2022 — Jan 2023",
    location: "Lagos, NG",
    description:
      "Led frontend development of the web app — delivering responsive, Figma-faithful UI and reusable templates, and driving code review, testing, and deployment.",
    techStack: ["React", "Tailwind CSS"],
  },
];

export interface Project {
  name: string;
  img: ImageMetadata;
  url?: string;
  github?: string;
  desc: string;
  techStack: string[];
}

export interface FeaturedProject extends Project {
  /** Colour field behind the screenshot, taken from the product's own branding. */
  tint: string;
}

export const projects: FeaturedProject[] = [
  {
    name: "Vorge",
    tint: "#1e3a5f",
    img: vorgeShot,
    url: "https://www.vorge.io/",
    desc: "Vorge replaces the Word documents, copy-pasted spreadsheets and one-off PDFs your team uses today with a structured, multi-user platform — built for refineries, mines, ports, and other critical infrastructure operators.",
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "GSAP"],
  },
  {
    name: "Escalade Apartment",
    tint: "#2f6b2a",
    img: escaladeShot,
    desc: "Escalade Homes offers beautifully designed apartments that blend elegance, simplicity, and peace of mind.",
    techStack: ["Next.js", "Tailwind CSS", "Firebase", "Paystack"],
  },
  {
    name: "Whipcare",
    tint: "#f08a52",
    img: whipcareShot,
    url: "https://whipcare.app/",
    desc: "From mechanics to detailers, get connected to top-rated professionals seamlessly.",
    techStack: ["Next.js", "Tailwind CSS"],
  },
  {
    name: "Goto",
    tint: "#6d4fd6",
    img: gotoShot,
    url: "https://goto.trulynedum.dev/",
    github: "https://github.com/CharlesChinedum/Goto",
    desc: "Goto is a tiny CLI tool that lets you bookmark directories with short names, then jump to them instantly from anywhere.",
    techStack: ["Go", "Shell Wrapper", "Next.js", "Tailwind CSS"],
  },
  {
    name: "Genius",
    tint: "#c2478f",
    img: geniusShot,
    url: "https://genius-umber-seven.vercel.app/",
    desc: "Create content using AI 10x faster. Features include image, video, audio, code generation and AI chatbot.",
    techStack: ["Next.js", "Tailwind CSS"],
  },
  {
    name: "Eje Farms",
    tint: "#1f9d4d",
    img: ejeShot,
    url: "https://ejefarms.io/",
    desc: "At Ejefarms, we take immense pride in being a versatile and innovative company with a diverse portfolio of principal business activities.",
    techStack: ["Next.js", "Tailwind CSS"],
  },
  {
    name: "Sol Wallet Tracker",
    tint: "#0f8f72",
    img: solanaShot,
    url: "https://solana-wallet-tracker-lime.vercel.app",
    github: "https://github.com/CharlesChinedum/solana-wallet-tracker",
    desc: "Input a Solana wallet address to track its transactions. Built this project while learning Axum.",
    techStack: ["Rust", "Axum", "Solana", "Next.js"],
  },
];

export const playground: Project[] = [
  {
    name: "Shoppy Dashboard",
    img: shoppyShot,
    url: "https://shoppy-dashboard-project.netlify.app/",
    github: "https://github.com/CharlesChinedum/shoppy-dashboard",
    desc: "Shoppy dashboard is a multi-functional dashboard built with React, Syncfusion and Tailwind CSS.",
    techStack: ["React", "Tailwind CSS", "Syncfusion"],
  },
  {
    name: "Jadoo",
    img: jadooShot,
    url: "https://jadoo-travel-agency-project.netlify.app/",
    github: "https://github.com/CharlesChinedum/jadoo-travel-agency",
    desc: "Jadoo is a travel agency dedicated to providing smooth travel experiences.",
    techStack: ["React", "Tailwind CSS"],
  },
  {
    name: "Enaira",
    img: enairaShot,
    url: "https://enaira-project.netlify.app/",
    github: "https://github.com/CharlesChinedum/e-naira",
    desc: "Enaira is a platform that provides smooth purchase of data and airtime.",
    techStack: ["React", "Tailwind CSS"],
  },
  {
    name: "3D Portfolio",
    img: threeDShot,
    url: "https://threed-portfolio-spcy.onrender.com/",
    github: "https://github.com/CharlesChinedum/3d-portfolio",
    desc: "Used this project to explore working with 3d objects on the web and threejs.",
    techStack: ["React", "Tailwind CSS", "Three.js", "EmailJS"],
  },
  {
    name: "Astro Website",
    img: astroShot,
    url: "https://astro-website-project.netlify.app/",
    github: "https://github.com/CharlesChinedum/astro-website",
    desc: "This is a project I built up to solidify my knowledge of Astro. (It has a mini blog integrated into it).",
    techStack: ["Astro"],
  },
  {
    name: "Fiber",
    img: fiberShot,
    url: "https://my-fiber-project.netlify.app/",
    github: "https://github.com/CharlesChinedum/Fiber",
    desc: "Fiber is a portfolio builder. This project is a landing page for Fiber.",
    techStack: ["HTML", "CSS"],
  },
  {
    name: "Hoobank",
    img: hoobankShot,
    url: "https://modern-bank-webapp.netlify.app/",
    github: "https://github.com/CharlesChinedum/Modern-Bank-WebApp",
    desc: "Hoobank is a next generation payment method. This project is a landing page for Hoobank. It was crafted using React and Tailwind CSS.",
    techStack: ["React", "Tailwind CSS"],
  },
];

export const LINKS = {
  github: "https://github.com/CharlesChinedum",
  twitter: "https://twitter.com/trulynedum",
  linkedin: "https://www.linkedin.com/in/charles-ugbor-40b1121a7",
  email: "charleschinedum2@gmail.com",
  calendly: "https://calendly.com/charleschinedum2/30min",
  resume: "/resume.pdf",
};

export const socials = [
  { title: "GitHub", icon: "simple-icons:github", url: LINKS.github },
  { title: "X (Twitter)", icon: "simple-icons:x", url: LINKS.twitter },
  { title: "LinkedIn", icon: "simple-icons:linkedin", url: LINKS.linkedin },
];

export interface Domain {
  title: string;
  description: string;
  animation: "property" | "wallet" | "plant";
}

export const domains: Domain[] = [
  {
    title: "Real estate",
    description:
      "Property search, listings and dashboards for the buyers and investors on a property platform.",
    animation: "property",
  },
  {
    title: "Fintech",
    description:
      "Wallets, transaction monitoring and the admin tools that keep money movements readable.",
    animation: "wallet",
  },
  {
    title: "Critical infrastructure",
    description:
      "Structured, multi-user risk assessments for refineries, mines and ports.",
    animation: "plant",
  },
];

/** Bookmarks for the site's command menu, modelled on the Goto CLI. */
export const bookmarks = [
  { name: "home", label: "Home", url: "/" },
  ...navLinks.map(({ title, url }) => ({
    name: title.toLowerCase(),
    label: title,
    url,
  })),
  { name: "resume", label: "Résumé (PDF)", url: LINKS.resume },
  { name: "call", label: "Book a call", url: LINKS.calendly },
  { name: "github", label: "GitHub", url: LINKS.github },
  { name: "linkedin", label: "LinkedIn", url: LINKS.linkedin },
  { name: "twitter", label: "X (Twitter)", url: LINKS.twitter },
];
