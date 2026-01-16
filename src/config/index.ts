import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Muhammad Ibrahim Afzal | AI Engineer & Software Developer",
  author: "Muhammad Ibrahim Afzal",
  description:
    "Portfolio of Muhammad Ibrahim Afzal, an AI Engineer specializing in intelligent automation, Flutter mobile apps, and modern web technologies including Next.js and Tailwind CSS.",
  lang: "en",
  siteLogo: "/images/avatar.jpg",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Projects", href: "#projects" },
    { text: "About", href: "#about" },
  ],
  socialLinks: [
    { text: "GitHub", href: "https://github.com/ibrahimafzalmalik" },
    { text: "Twitter", href: "https://x.com/MIbrahimAfzal" },
    { text: "LinkedIn", href: "https://www.linkedin.com/in/mibrahimafzal/" },
    { text: "Youtube", href: "https://www.youtube.com/@ibrahimafzalmalik" },
    { text: "Coursera", href: "https://www.coursera.org/learner/ibrahimafzalmalik" },
  ],
  socialImage: "/zen-og.png",
  canonicalURL: "https://ibrahimafzalseportfolio.vercel.app/",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "M Ibrahim Afzal",
    specialty: "AI Engineer | Software Engineer",
    summary:
      "AI Engineer with professional experience in building and deploying AI-driven systems, mobile applications, and modern web solutions. Currently working full-time at Globewyze on live, production-level AI projects with real business impact.",
    email: "ibrahimafzal00@hotmail.com",
  },
  experience: [
    {
      company: "Globewyze Inc.",
      position: "AI Engineer (Full-Time)",
      startDate: "Nov 2025",
      endDate: "Present",
      summary: [
        "Working full-time on live, production-level AI systems used by real clients across multiple companies.",
        "Designing and implementing AI-driven workflows for accounting and business automation.",
        "Actively using Python, Claude Code, Cline Bot, and LLM-based pipelines in real-world deployments.",
        "Contributing to multiple company projects simultaneously, collaborating with cross-functional teams.",
        "Building and maintaining modern front-end interfaces using Next.js and Tailwind CSS.",
        "Operating in a professional Agile environment, participating in planning, reviews, and delivery cycles.",
      ],
    },
    {
      company: "Evamp & Saanga",
      position: "Flutter Developer Intern",
      startDate: "Jun 2024",
      endDate: "Aug 2024",
      summary: [
        "Developed AR Magic Lens, a Flutter-based mobile application using Dart and Firebase.",
        "Integrated backend services and ensured smooth UI/UX for mobile users.",
        "Delivered a working MVP within internship duration using Agile practices.",
      ],
    },
  ],
  projects: [
    {
      name: "AR Magic Lens",
      summary: "An augmented reality mobile application developed with Flutter and Firebase, enabling interactive object recognition and pronunciation learning for children.",
      image: "/images/projects/ar-magic-lens.png",
    },
    {
      name: "NUML University Website",
      summary: "A full-stack university website built using HTML, CSS, JavaScript, and MS SQL Server with database-driven features to improve student interaction and content management.",
      image: "/images/projects/numl-website.png",
    },
  ],
  about: {
    description: `
      I am an AI Engineer with professional experience in building, deploying, and maintaining AI-driven software solutions. My background in software engineering, combined with hands-on industry work, allows me to develop systems that are both technically robust and business-oriented.

      Currently, I work full-time at Globewyze Inc., where I contribute to live AI projects used by multiple companies. My role involves designing intelligent automation pipelines, working with large language models, and developing scalable front-end and back-end solutions using modern technologies.

      I have experience across AI systems, mobile app development, and web technologies, with a strong focus on clean architecture, maintainable code, and real-world problem solving. I continuously learn and experiment with emerging tools to stay aligned with industry best practices.
    `,
    image: "/images/about.jpg",
  },
};

// #5755ff
