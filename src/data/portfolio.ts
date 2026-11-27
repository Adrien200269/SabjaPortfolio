export interface ProjectItem {
  id: string;
  title: string;
  framework: string;
  description: string;
  liveUrl: string;
  githubUrl: string;
  tech: string[];
  accent: string;
  year: string;
}

export interface SketchItem {
  id: string;
  title: string;
  character: string;
  anime: string;
  date: string;
  imageUrl: string;
  notes: string;
  tags: string[];
}

export interface SkillItem {
  name: string;
  category: "frontend" | "3d" | "mobile" | "design";
  description: string;
  pillColor: string;
}

export const PROFILE = {
  name: "Sabja Shrestha",
  alias: "Sabja",
  handle: "Adrien200269",
  role: "BCsIT Student & Creative Developer",
  internshipRole: "Front-End Developer Intern",
  internshipCompany: "Going Genius",
  college: "Softwarica College of IT & E-Commerce",
  university: "Coventry University (UK)",
  location: "Kathmandu, Nepal",
  timezone: "Asia/Kathmandu",
  email: "shresthasabja0@gmail.com",
  phone: "+977 9841271385",
  phoneRaw: "+9779841271385",
  github: "https://github.com/Adrien200269",
  linkedin: "https://www.linkedin.com/in/sabja-shrestha-a8104b340/",
  instagram: "https://www.instagram.com/adrien.stha/?hl=en",
  pinterest: "https://www.pinterest.com/yourmomfavnoodles",
  bio: "Hey, I'm Sabja — a developer, artist, and acoustic guitarist based in Kathmandu. I bridge logic and aesthetics through software engineering at Softwarica College and traditional ink & graphite sketching on my dot-grid spiral notebook.",
  motto: "Logic in code, emotion in graphite.",
  githubContributions: "231 contributions in 2026",
  quote:
    "Passionate about turning creative concepts into functional, interactive software that delights users.",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "kamghar",
    title: "Kamghar",
    framework: "Next.js",
    description:
      "Modern application built with Next.js and continuously deployed on Vercel.",
    liveUrl: "https://kamghar.vercel.app/",
    githubUrl: "https://github.com/Adrien200269/KamGhar",
    tech: ["Next.js", "React", "TypeScript"],
    accent: "#C84B31",
    year: "2026",
  },
  {
    id: "black-clover-portal",
    title: "Black Clover Portal",
    framework: "Next.js",
    description:
      "Modern application built with Next.js and continuously deployed on Vercel.",
    liveUrl: "https://black-clover-portal.vercel.app/",
    githubUrl: "https://github.com/Adrien200269/black-clover-portal",
    tech: ["Next.js", "React", "TypeScript"],
    accent: "#16A34A",
    year: "2026",
  },
  {
    id: "real-madrid-cf",
    title: "Real Madrid CF",
    framework: "Next.js",
    description:
      "Modern application built with Next.js and continuously deployed on Vercel.",
    liveUrl: "https://real-madrid-cf.vercel.app/",
    githubUrl: "https://github.com/Adrien200269/real-madrid-cf",
    tech: ["Next.js", "React", "TypeScript"],
    accent: "#D97706",
    year: "2026",
  },
  {
    id: "obsidian-apparel",
    title: "Obsidian Apparel",
    framework: "Next.js",
    description:
      "Modern application built with Next.js and continuously deployed on Vercel.",
    liveUrl: "https://obsidian-apparel.vercel.app/",
    githubUrl: "https://github.com/Adrien200269/obsidian_apparel",
    tech: ["Next.js", "React", "TypeScript"],
    accent: "#27272A",
    year: "2026",
  },
  {
    id: "football-live-hub",
    title: "Football Live Hub",
    framework: "Next.js",
    description:
      "Modern application built with Next.js and continuously deployed on Vercel.",
    liveUrl: "https://football-live-hub.vercel.app/",
    githubUrl: "https://github.com/Adrien200269/football-live-hub",
    tech: ["Next.js", "React", "TypeScript"],
    accent: "#0284C7",
    year: "2026",
  },
  {
    id: "shinede-nails",
    title: "Shinede Nails",
    framework: "Next.js",
    description:
      "Modern application built with Next.js and continuously deployed on Vercel.",
    liveUrl: "https://shinede-nails.vercel.app/",
    githubUrl: "https://github.com/Adrien200269/ShineDe-Nails",
    tech: ["Next.js", "React", "TypeScript"],
    accent: "#DB2777",
    year: "2026",
  },
  {
    id: "recipe-maker",
    title: "Recipe Maker",
    framework: "Next.js",
    description:
      "An intelligent recipe discovery and meal planning web application powered by Next.js with rich interactive ingredient guides.",
    liveUrl: "https://recipe-maker-ydwa.vercel.app/",
    githubUrl: "https://github.com/Adrien200269/recipe_maker",
    tech: ["Next.js", "React", "TypeScript"],
    accent: "#16A34A",
    year: "2026",
  },
  {
    id: "one-piece",
    title: "One Piece",
    framework: "Vite",
    description:
      "Modern application built with Vite and continuously deployed on Vercel.",
    liveUrl: "https://one-piece-eight-silk.vercel.app/",
    githubUrl: "https://github.com/Adrien200269/one-piece",
    tech: ["Vite", "React", "TypeScript"],
    accent: "#EA580C",
    year: "2026",
  },
  {
    id: "one-punch-man",
    title: "One Punch Man",
    framework: "Vite",
    description:
      "Modern application built with Vite and continuously deployed on Vercel.",
    liveUrl: "https://one-punch-man-three.vercel.app/",
    githubUrl: "https://github.com/Adrien200269/one-punch-man",
    tech: ["Vite", "React", "TypeScript"],
    accent: "#CA8A04",
    year: "2026",
  },
  {
    id: "jojo-bizarre-adventure",
    title: "Jojo Bizarre Adventure",
    framework: "Vite",
    description:
      "Modern application built with Vite and continuously deployed on Vercel.",
    liveUrl: "https://jojo-bizarre-adventure-nine.vercel.app/",
    githubUrl: "https://github.com/Adrien200269/jojo-bizarre-adventure",
    tech: ["Vite", "React", "TypeScript"],
    accent: "#9333EA",
    year: "2026",
  },
  {
    id: "hunterxhunter",
    title: "HunterXHunter",
    framework: "Vite",
    description:
      "Modern application built with Vite and continuously deployed on Vercel.",
    liveUrl: "https://hunterxhunter-gamma.vercel.app/",
    githubUrl: "https://github.com/Adrien200269/HunterXHunter",
    tech: ["Vite", "React", "TypeScript"],
    accent: "#15803D",
    year: "2026",
  },
  {
    id: "bhakundo",
    title: "Bhakundo",
    framework: "Vite",
    description:
      "Modern application built with Vite and continuously deployed on Vercel.",
    liveUrl: "https://bhakundo-roan.vercel.app/",
    githubUrl: "https://github.com/Adrien200269/bhakundo",
    tech: ["Vite", "React", "TypeScript"],
    accent: "#0D9488",
    year: "2026",
  },
  {
    id: "network",
    title: "Network",
    framework: "Web",
    description:
      "Modern application built with React and continuously deployed on Vercel.",
    liveUrl: "https://network-topaz-eight.vercel.app/",
    githubUrl: "https://github.com/Adrien200269/network",
    tech: ["React", "Web"],
    accent: "#2563EB",
    year: "2026",
  },
  {
    id: "whisper-box",
    title: "Whisper Box",
    framework: "Vite",
    description:
      "An anonymous messaging platform created with React and Vite, allowing users to send and receive messages securely in real-time.",
    liveUrl: "https://whisperbox-xi.vercel.app/",
    githubUrl: "https://github.com/Adrien200269/whisperbox",
    tech: ["React", "Vite", "JavaScript"],
    accent: "#7C3AED",
    year: "2026",
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: "Next.js",
    category: "frontend",
    description: "Building fast, SEO-friendly full-stack apps with App Router and Server Components.",
    pillColor: "#1A1410",
  },
  {
    name: "React",
    category: "frontend",
    description: "Crafting interactive, component-driven user interfaces with hooks and state.",
    pillColor: "#0284C7",
  },
  {
    name: "TypeScript",
    category: "frontend",
    description: "Writing type-safe, scalable code that catches errors before they happen.",
    pillColor: "#2563EB",
  },
  {
    name: "Three.js",
    category: "3d",
    description: "Creating ambient 3D particle scenes, interactive shaders, and spatial web experiences.",
    pillColor: "#7C3AED",
  },
  {
    name: "GSAP & Motion",
    category: "3d",
    description: "Choreographing smooth scroll-triggered animations and tactile micro-interactions.",
    pillColor: "#16A34A",
  },
  {
    name: "Figma",
    category: "design",
    description: "Translating pixel-perfect designs and prototypes into real, working UI.",
    pillColor: "#C84B31",
  },
  {
    name: "Kotlin",
    category: "mobile",
    description: "Developing native Android applications with modern, expressive Kotlin.",
    pillColor: "#9333EA",
  },
  {
    name: "Node.js",
    category: "mobile",
    description: "Powering server-side logic, APIs and tooling with JavaScript everywhere.",
    pillColor: "#15803D",
  },
];

export const SKETCHES: SketchItem[] = [
  {
    id: "sketch-geto",
    title: "Suguru Geto",
    character: "Suguru Geto",
    anime: "Jujutsu Kaisen",
    date: "OCT 2026",
    imageUrl: "/images/sketches/geto-suguru.jpg",
    notes: "Ballpoint ink and crosshatch sketch of Suguru Geto with his subtle smirk in my dot-grid spiral notebook.",
    tags: ["geto", "jjk", "ink"],
  },
  {
    id: "sketch-eren",
    title: "Eren Yeager",
    character: "Eren Yeager",
    anime: "Attack on Titan",
    date: "OCT 2026",
    imageUrl: "/images/sketches/eren-yeager.jpg",
    notes: "Profile view study of Eren Yeager (Season 4). Focusing on jawline anatomy, sharp gaze, and fine-line hair flow.",
    tags: ["eren", "aot", "profile"],
  },
  {
    id: "sketch-luffy",
    title: "Monkey D. Luffy",
    character: "Monkey D. Luffy",
    anime: "One Piece",
    date: "OCT 2026",
    imageUrl: "/images/sketches/luffy.jpg",
    notes: "Straw Hat Luffy with his determined grin! Mechanical pencil and ballpoint shading study on dot-grid paper.",
    tags: ["luffy", "onepiece", "manga"],
  },
  {
    id: "sketch-rengoku",
    title: "Kyojuro Rengoku",
    character: "Kyojuro Rengoku",
    anime: "Demon Slayer",
    date: "OCT 2026",
    imageUrl: "/images/sketches/rengoku.jpg",
    notes: "Flame Hashira Kyojuro Rengoku during the Mugen Train climax. Drawn with mechanical pen on spiral notebook.",
    tags: ["rengoku", "demonslayer", "ink"],
  },
  {
    id: "sketch-light",
    title: "Maniacal Laugh Study",
    character: "Expression Study",
    anime: "Death Note / Anime Study",
    date: "OCT 2026",
    imageUrl: "/images/sketches/light-expression.jpg",
    notes: "Upward angle dynamic expression study. Capturing neck muscle tension, open jaw perspective, and deep shadow contrast.",
    tags: ["expression", "perspective", "shadows"],
  },
];

export const NOW_ITEMS = {
  status: "CURRENTLY INTERNING AT GOING GENIUS · OPEN TO FULL-STACK COLLABS",
  workingOn: [
    "Front-End Developer Internship at Going Genius — shipping production React & Next.js interfaces.",
    "Building interactive 3D & retro-inspired web experiences with Next.js, Three.js, and Tailwind CSS.",
    "Deploying real-time web apps on Vercel (Blissful Cakes, Whisper Box, Recipe Maker).",
  ],
  studying: [
    "Pursuing BCsIT at Softwarica College of IT & E-Commerce (Coventry University, UK).",
    "Deepening TypeScript architecture, native Android (Kotlin), and Node.js backend patterns.",
  ],
  listeningAndSketching: [
    "On repeat: Daniel Caesar — 'Who Knows' while sketching late at night in Kathmandu.",
    "Filling dot-grid spiral notebooks with ballpoint anime studies (JJK, AoT, One Piece, Demon Slayer) & practicing fingerstyle guitar.",
  ],
};

export const OS_THEMES = [
  {
    id: "cream",
    name: "Cream Default",
    desktopBg: "#E6D7BA",
    windowBg: "#FAF3E3",
    titleBarBg: "#D6BE96",
    accent: "#B86B00",
    text: "#1A1410",
    barBg: "#1A1410",
  },
  {
    id: "kathmandu",
    name: "Kathmandu Dusk",
    desktopBg: "#D9C3B0",
    windowBg: "#FDF4ED",
    titleBarBg: "#C89B7B",
    accent: "#C84B31",
    text: "#1E1410",
    barBg: "#241612",
  },
  {
    id: "matcha",
    name: "Matcha Studio",
    desktopBg: "#C9D4C0",
    windowBg: "#F4F7EF",
    titleBarBg: "#A4B898",
    accent: "#2D6A4F",
    text: "#142018",
    barBg: "#16241B",
  },
  {
    id: "midnight",
    name: "Midnight Ink",
    desktopBg: "#1E1B26",
    windowBg: "#2A2535",
    titleBarBg: "#3D354D",
    accent: "#A855F7",
    text: "#F5F0FA",
    barBg: "#0E0C12",
  },
  {
    id: "terracotta",
    name: "Terracotta Press",
    desktopBg: "#DFC5BA",
    windowBg: "#FBF1EC",
    titleBarBg: "#CE937D",
    accent: "#9E2A2B",
    text: "#21120E",
    barBg: "#26120E",
  },
] as const;

export type OsThemeId = (typeof OS_THEMES)[number]["id"];
