export interface Character {
  id: string;
  name: string;
  role: string;
  tagline: string;
  description: string;
  colouredImg: string;
  silhouteImg: string;
  skills: string[];
  stats: { label: string; value: string }[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  category: "Frontend" | "Backend" | "Design & Tools";
  iconName: string;
  level: number;
}

export interface ExperienceItem {
  year: string;
  role: string;
  company: string;
  description: string;
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
}

export const CHARACTERS: Character[] = [
  {
    id: "vishnu",
    name: "VISHNU KUMAR",
    role: "FULL STACK COLLABORATOR",
    tagline: "Building modern web experiences & interactive group digital platforms.",
    description: "Collaborating on Next.js, React & TypeScript web architecture, crafting clean responsive interfaces and integrating dynamic web components.",
    colouredImg: "/coloured/vk coloured.png",
    silhouteImg: "/silhoutes/vk silhoute.png",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Git"],
    stats: [
      { label: "Team Size", value: "3" },
      { label: "Group Project", value: "2026" },
      { label: "Dedication", value: "100%" }
    ]
  },
  {
    id: "sathish",
    name: "SATHISH T",
    role: "FRONTEND & MOTION DEVELOPER",
    tagline: "Specializing in micro-animations, glass visuals & UI styling.",
    description: "Designing dynamic visual components, GSAP timeline animations, and modern glassmorphic web cards for our group project.",
    colouredImg: "/coloured/st coloured.png",
    silhouteImg: "/silhoutes/st silhoute.png",
    skills: ["GSAP", "JavaScript", "React", "CSS Glassmorphism", "HTML5"],
    stats: [
      { label: "UI Cards", value: "100%" },
      { label: "Animations", value: "GSAP" },
      { label: "Collaboration", value: "Active" }
    ]
  },
  {
    id: "alex",
    name: "ALEX MORGAN",
    role: "SYSTEMS & BACKEND DEVELOPER",
    tagline: "Structuring project data, database schemas & responsive layouts.",
    description: "Configuring server endpoints, state management flow, and responsive component structures across all device screen sizes.",
    colouredImg: "/coloured/vk coloured.png",
    silhouteImg: "/silhoutes/st silhoute.png",
    skills: ["Node.js", "PostgreSQL", "REST APIs", "Tailwind CSS", "TypeScript"],
    stats: [
      { label: "Architecture", value: "Clean" },
      { label: "Components", value: "Modular" },
      { label: "Learning", value: "Continuous" }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "nexus-ai",
    title: "NEXUS INTERACTIVE DASHBOARD",
    category: "Group Web Project",
    description: "A collaborative web project featuring responsive glassmorphic cards, dynamic theme customization, and smooth GSAP UI transitions.",
    image: "/coloured/vk coloured.png",
    technologies: ["Next.js 16", "TypeScript", "Tailwind CSS", "GSAP"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true
  },
  {
    id: "cyber-vault",
    title: "CYBER GLASS SHOWCASE",
    category: "Team Project",
    description: "A glassmorphic interactive web showcase built by our 3-member team with custom card color themes and automated interval cycling.",
    image: "/coloured/st coloured.png",
    technologies: ["React", "TypeScript", "Tailwind CSS", "GSAP"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true
  },
  {
    id: "orbit-studio",
    title: "ORBIT VISUAL ECOSYSTEM",
    category: "Frontend Exploration",
    description: "An interactive portfolio showcase with orbital skill wheels, custom light sheen effects, and responsive card layouts.",
    image: "/coloured/vk coloured.png",
    technologies: ["Next.js", "Zustand", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true
  }
];

export const SKILLS: SkillItem[] = [
  { name: "HTML5", category: "Frontend", iconName: "Code2", level: 90 },
  { name: "CSS3 / Modern CSS", category: "Frontend", iconName: "Palette", level: 90 },
  { name: "JavaScript (ES6+)", category: "Frontend", iconName: "FileCode", level: 88 },
  { name: "TypeScript", category: "Frontend", iconName: "FileSpreadsheet", level: 85 },
  { name: "React 19", category: "Frontend", iconName: "Atom", level: 88 },
  { name: "Next.js 16", category: "Frontend", iconName: "Layers", level: 86 },
  { name: "Tailwind CSS v4", category: "Frontend", iconName: "Wind", level: 92 },
  { name: "GSAP & Motion", category: "Frontend", iconName: "Zap", level: 85 },
  { name: "Node.js", category: "Backend", iconName: "Server", level: 80 },
  { name: "Express.js", category: "Backend", iconName: "Cpu", level: 78 },
  { name: "Git & GitHub", category: "Design & Tools", iconName: "GitBranch", level: 90 },
  { name: "UI / UX Design", category: "Design & Tools", iconName: "Layout", level: 88 }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    year: "2026",
    role: "ACUTE GROUP PROJECT",
    company: "TEAM OF 3 DEVELOPERS",
    description: "Collaboratively building an interactive, glassmorphic portfolio web platform using Next.js 16, GSAP, and Tailwind CSS.",
    highlights: ["3-member collaborative team", "Full glassmorphism visual engine", "Automated 4s card interval cycle"]
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "web-dev",
    number: "01",
    title: "WEB DEVELOPMENT",
    shortDesc: "Responsive web applications engineered with Next.js, React & TypeScript.",
    fullDesc: "Modern, highly responsive web platforms with clean modular architecture, fast loading times, and glassmorphic designs.",
    deliverables: ["Custom Next.js setup", "Responsive Tailwind layouts", "GSAP animations", "Clean TypeScript components"]
  },
  {
    id: "ui-ux",
    number: "02",
    title: "UI / UX IMPLEMENTATION",
    shortDesc: "Transforming visual designs into pixel-perfect glassmorphic web layouts.",
    fullDesc: "Translating brand guidelines into semantic, accessible, and smooth CSS/Tailwind components with rich hover & motion states.",
    deliverables: ["Pixel-perfect Tailwind components", "Responsive mobile-first layouts", "Design tokens & UI styling"]
  }
];
