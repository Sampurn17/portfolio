export type Project = {
  id: string;
  name: string;
  category: string;
  color: "yellow" | "blue" | "accent";
  description: string;
  image: { src: string; alt: string; width: number; height: number };
  links: readonly { label: string; href: string }[];
};

export const profile = {
  name: "Sampurn Samadder",
  email: "sampurn.samadder@gmail.com",
  github: "https://github.com/Sampurn17",
  linkedin: "https://www.linkedin.com/in/sampurn-samadder",
};

export const portrait = {
  src: "/images/sampurn-seated.png",
  alt: "Sampurn Samadder sitting in a black office chair, playing with a yo-yo",
  width: 1728,
  height: 2304,
};

export const projects: readonly Project[] = [
  {
    id: "kiln",
    name: "Kiln",
    category: "AI App Builder",
    color: "yellow",
    description: "Live AI app builder on Next.js 16, React 19, Prisma 7, and PostgreSQL that turns prompts into 5–6 file React apps in ~20s with Sandpack preview, Cline SDK atomic patching, SSE streaming, Clerk auth, and Arcjet rate limits.",
    image: { src: "/images/projects/kiln.png", alt: "Kiln AI app builder workspace with live Sandpack preview", width: 940, height: 560 },
    links: [
      { label: "Live App", href: "https://kiln-rho.vercel.app/" },
      { label: "GitHub", href: "https://github.com/Sampurn17" },
    ],
  },
  {
    id: "iiit-una-voice",
    name: "IIIT Una Voice Assistant",
    category: "Voice Agent & RAG",
    color: "blue",
    description: "Full-duplex conversational voice agent over FastAPI WebSockets orchestrating Deepgram Nova-3 STT, GPT-4o-mini, and Aura-2 TTS with instant barge-in and Pinecone + Cohere RAG across 11+ campus PDFs (1.5–3s turn latency).",
    image: { src: "/images/projects/iituvoiceassist.png", alt: "IIIT Una Voice Assistant full-duplex voice agent interface", width: 954, height: 620 },
    links: [
      { label: "GitHub", href: "https://github.com/Sampurn17" },
    ],
  },
  {
    id: "book-your-trip",
    name: "Book Your Trip",
    category: "Distributed Booking",
    color: "accent",
    description: "Multi-role bus, train, and flight booking platform with atomic compare-and-set seat inventory, idempotency keys, dynamic pricing, MongoDB rollback transactions, and AWS EC2/S3 CI/CD (k6 tested at 500 concurrent VUs, p95 < 300ms).",
    image: { src: "/images/projects/bookyourtrip.png", alt: "Book Your Trip multi-role bus, train, and flight booking platform", width: 960, height: 600 },
    links: [
      { label: "GitHub", href: "https://github.com/Sampurn17" },
    ],
  },
  {
    id: "nagar-setu",
    name: "NagarSetu",
    category: "Civic-Tech Platform",
    color: "blue",
    description: "Full-stack civic complaint platform enabling citizens to geo-tag municipal issues with live Socket.IO tracking and a role-based admin triage dashboard. Built with React.js, Node.js, Express.js, MongoDB Atlas, Socket.IO, Leaflet, Recharts, Cloudinary, JWT, and Zod.",
    image: { src: "/images/projects/nagarsetu.png", alt: "NagarSetu smart civic complaint management system", width: 960, height: 600 },
    links: [
      { label: "Live Demo", href: "https://nagar-setu-black.vercel.app/" },
      { label: "GitHub", href: "https://github.com/Sampurn17/nagar-setu" },
    ],
  },
];

export const experience = [
  {
    period: "Aug 2025 – Oct 2025",
    title: "ModelSuite.ai",
    place: "AI Software Development Engineer Intern · Remote",
    detail: "Cut p95 AI workflow latency from 4.8s to 2.3s and token costs ~25%. LLM tagging and routing cut agency review time ~35% across 15+ creator accounts.",
  },
  {
    period: "2023 – 2027",
    title: "Indian Institute of Information Technology, Una",
    place: "B.Tech in Electronics & Communication Engineering",
    detail: "Admitted via JEE Main 2023 (95.88 percentile, top 4.1% of 1.3M+ candidates)",
  },
] as const;

export type HighlightItem = {
  stat: string;
  role: string;
  title: string;
  detail: string;
};

export const leadership: readonly HighlightItem[] = [
  {
    stat: "120+",
    role: "Event Coordinator",
    title: "Innovation Expo",
    detail: "Online registrations, 60+ offline participants, 20+ school students.",
  },
  {
    stat: "200+",
    role: "Event Coordinator",
    title: "Ard-win-o",
    detail: "Arduino debugging contest across multiple rounds.",
  },
];

export const achievements: readonly HighlightItem[] = [
  {
    stat: "400+",
    role: "Problem Solving",
    title: "DSA problems",
    detail: "Solved on LeetCode and GeeksforGeeks.",
  },
  {
    stat: "Top 26%",
    role: "Hackathon",
    title: "Adobe University Hackathon",
    detail: "Reached Round 2.",
  },
  {
    stat: "Ranked 3rd",
    role: "Hackathon",
    title: "IIIT Una Hackathon",
    detail: "Auto-Triage Maintenance Portal: An AI-powered web/WhatsApp portal that turns resident photo reports into prioritized, deduplicated maintenance tickets with live SLA tracking and a heat map.",
  },
];

export type TechStackItem = {
  name: string;
  icon: string;
};

export type TechStackGroup = {
  category: string;
  items: readonly TechStackItem[];
};

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

export const techStack: readonly TechStackGroup[] = [
  {
    category: "Languages",
    items: [
      { name: "Python", icon: `${DEVICON}/python/python-original.svg` },
      { name: "TypeScript", icon: `${DEVICON}/typescript/typescript-original.svg` },
      { name: "JavaScript", icon: `${DEVICON}/javascript/javascript-original.svg` },
      { name: "C++", icon: `${DEVICON}/cplusplus/cplusplus-original.svg` },
      { name: "HTML5", icon: `${DEVICON}/html5/html5-original.svg` },
      { name: "CSS3", icon: `${DEVICON}/css3/css3-original.svg` },
      { name: "PostgreSQL", icon: `${DEVICON}/postgresql/postgresql-original.svg` },
    ],
  },
  {
    category: "Frameworks & Backend",
    items: [
      { name: "React", icon: `${DEVICON}/react/react-original.svg` },
      { name: "Next.js", icon: `${DEVICON}/nextjs/nextjs-original.svg` },
      { name: "Node.js", icon: `${DEVICON}/nodejs/nodejs-original.svg` },
      { name: "Express.js", icon: `${DEVICON}/express/express-original.svg` },
      { name: "FastAPI", icon: `${DEVICON}/fastapi/fastapi-original.svg` },
      { name: "Tailwind CSS", icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
    ],
  },
  {
    category: "Databases & ORMs",
    items: [
      { name: "MongoDB", icon: `${DEVICON}/mongodb/mongodb-original.svg` },
      { name: "MySQL", icon: `${DEVICON}/mysql/mysql-original.svg` },
      { name: "Redis", icon: `${DEVICON}/redis/redis-original.svg` },
      { name: "Supabase", icon: `${DEVICON}/supabase/supabase-original.svg` },
      { name: "Prisma", icon: `${DEVICON}/prisma/prisma-original.svg` },
      { name: "SQLAlchemy", icon: `${DEVICON}/sqlalchemy/sqlalchemy-original.svg` },
    ],
  },
  {
    category: "Cloud, Auth & Tools",
    items: [
      { name: "AWS", icon: `${DEVICON}/amazonwebservices/amazonwebservices-original-wordmark.svg` },
      { name: "Docker", icon: `${DEVICON}/docker/docker-original.svg` },
      { name: "Git", icon: `${DEVICON}/git/git-original.svg` },
      { name: "GitHub Actions", icon: `${DEVICON}/githubactions/githubactions-original.svg` },
      { name: "Clerk", icon: "https://cdn.simpleicons.org/clerk/6C47FF" },
      { name: "Jest", icon: `${DEVICON}/jest/jest-plain.svg` },
      { name: "Linux", icon: `${DEVICON}/linux/linux-original.svg` },
      { name: "Gemini", icon: "https://cdn.simpleicons.org/googlegemini/4285F4" },
    ],
  },
];
