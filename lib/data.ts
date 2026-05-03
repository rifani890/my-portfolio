export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  coverUrl: string;
  tech: string[];
  category: "web" | "mobile" | "design" | "all";
  demoUrl: string;
  githubUrl: string;
  featured: boolean;
}

export interface SkillCategory {
  label: string;
  accent: "yellow" | "red" | "blue";
  skills: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  color: string;
  initials: string;
}

export const projects: Project[] = [
  {
    slug: "brutalist-shop",
    title: "Brutalist Shop",
    description:
      "Platform e-commerce dengan desain neo-brutalist yang memukau. Sistem cart, checkout, dan manajemen produk lengkap.",
    longDescription:
      "Platform e-commerce modern dengan pendekatan desain neo-brutalism. Dilengkapi dengan fitur cart, checkout flow, manajemen produk, dan dashboard admin.",
    coverUrl: "https://picsum.photos/600/400?random=1",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    category: "web",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    slug: "pulse-dashboard",
    title: "Pulse Dashboard",
    description:
      "Dashboard analitik real-time untuk bisnis SaaS. Visualisasi data dengan chart interaktif dan laporan otomatis.",
    longDescription:
      "Dashboard analitik komprehensif dengan data real-time, chart interaktif, laporan otomatis, dan integrasi dengan berbagai sumber data.",
    coverUrl: "https://picsum.photos/600/400?random=2",
    tech: ["React", "Node.js", "Express", "Chart.js"],
    category: "web",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    slug: "taskflow-mobile",
    title: "TaskFlow Mobile",
    description:
      "Aplikasi manajemen tugas untuk iOS dan Android dengan sync cloud, reminder, dan kolaborasi tim.",
    longDescription:
      "Aplikasi produktivitas lintas platform dengan fitur manajemen tugas, kalender, sync cloud real-time, dan kolaborasi tim.",
    coverUrl: "https://picsum.photos/600/400?random=3",
    tech: ["React Native", "Expo", "Firebase"],
    category: "mobile",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
  {
    slug: "designsystem-kit",
    title: "DesignSystem Kit",
    description:
      "Sistem desain komprehensif dengan 80+ komponen, token warna, tipografi, dan dokumentasi interaktif.",
    longDescription:
      "Library komponen UI lengkap dengan sistem desain yang terdokumentasi dengan baik, termasuk Storybook, dark mode, dan aksesibilitas.",
    coverUrl: "https://picsum.photos/600/400?random=4",
    tech: ["React", "Storybook", "Figma", "TypeScript"],
    category: "design",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
  {
    slug: "codebase-ai",
    title: "Codebase AI",
    description:
      "Tools AI untuk menganalisis codebase, generate dokumentasi otomatis, dan memberi saran refactoring.",
    longDescription:
      "Aplikasi berbasis AI yang mampu menganalisis repository GitHub, menghasilkan dokumentasi otomatis, dan memberikan saran refactoring kode.",
    coverUrl: "https://picsum.photos/600/400?random=5",
    tech: ["Next.js", "OpenAI", "Vercel AI SDK", "tRPC"],
    category: "web",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    slug: "fintrack-mobile",
    title: "FinTrack Mobile",
    description:
      "Aplikasi pelacak keuangan personal dengan kategorisasi otomatis, budget planner, dan laporan bulanan.",
    longDescription:
      "Aplikasi keuangan personal yang membantu pengguna melacak pengeluaran, merencanakan budget, dan menganalisis pola keuangan.",
    coverUrl: "https://picsum.photos/600/400?random=6",
    tech: ["Flutter", "Dart", "Supabase"],
    category: "mobile",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
];

export const skills: SkillCategory[] = [
  {
    label: "Frontend",
    accent: "yellow",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux"],
  },
  {
    label: "Backend",
    accent: "red",
    skills: ["Node.js", "Express", "Prisma", "PostgreSQL", "tRPC", "REST API"],
  },
  {
    label: "Tools & Others",
    accent: "blue",
    skills: ["Git", "Figma", "Docker", "Vercel", "Linux", "Postman"],
  },
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    role: "Senior Frontend Engineer",
    company: "TechCorp Indonesia",
    period: "Jan 2024 – Sekarang",
    description: [
      "Memimpin pengembangan frontend untuk platform SaaS dengan 50k+ pengguna aktif.",
      "Meningkatkan performa aplikasi hingga 40% melalui code splitting dan optimasi render.",
      "Membangun design system reusable yang digunakan di 5+ produk internal.",
    ],
    color: "#FFE500",
    initials: "TC",
  },
  {
    id: "exp-2",
    role: "Fullstack Developer",
    company: "Startup Nusantara",
    period: "Jun 2022 – Des 2023",
    description: [
      "Mengembangkan aplikasi marketplace UMKM dari nol hingga launch dengan 10k pengguna.",
      "Implementasi sistem pembayaran terintegrasi (Midtrans, GoPay, OVO).",
      "Mentoring 3 junior developer dalam best practices React dan TypeScript.",
    ],
    color: "#FF2D20",
    initials: "SN",
  },
  {
    id: "exp-3",
    role: "Frontend Developer",
    company: "Digital Agency Pro",
    period: "Jan 2021 – Mei 2022",
    description: [
      "Membangun landing page dan web app untuk 20+ klien dari berbagai industri.",
      "Berkolaborasi dengan tim desainer untuk implementasi pixel-perfect UI.",
      "Mengoptimalkan SEO dan Core Web Vitals untuk klien e-commerce.",
    ],
    color: "#0057FF",
    initials: "DA",
  },
  {
    id: "exp-4",
    role: "Junior Web Developer",
    company: "Freelance & Komunitas",
    period: "2019 – Des 2020",
    description: [
      "Mengerjakan proyek freelance untuk klien lokal (profil perusahaan, toko online).",
      "Aktif berkontribusi di komunitas developer lokal dan open source.",
      "Membangun portofolio pribadi dan belajar modern JavaScript frameworks.",
    ],
    color: "#0a0a0a",
    initials: "FR",
  },
];
