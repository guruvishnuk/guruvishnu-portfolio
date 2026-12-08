export interface KnowledgeItem {
  id: string;
  category: 'about' | 'experience' | 'skills' | 'projects' | 'education' | 'certifications' | 'contact';
  keywords: string[];
  title: string;
  summary: string;
  details: string[];
  actionLinks?: { label: string; url?: string; sectionId?: string }[];
}

export const RESUME_DATA = {
  name: "Guruvishnu B Kajagar",
  title: "Frontend Developer / React.js Specialist",
  location: "Pune, India (Available immediately for Pune, Bangalore, or Remote roles)",
  email: "guruvishnukajagar@gmail.com",
  phone: "+91-9686715615",
  github: "https://github.com/guruvishnuk",
  linkedin: "https://linkedin.com/in/guruvishnu-kajagar",
  portfolio: "https://guruvishnuk.dev",
  summary: "React.js developer with production experience at CandorWorks, building UIs for an India-to-global trade logistics platform and a talent evaluation product. Skilled in reducing redundant API calls, optimizing bundle size, and delivering reusable component libraries that accelerate feature development. Strong in React Hooks, REST API integration, performance optimization, and responsive design. Available immediately for frontend or full-stack roles in Pune, Bangalore, or Remote.",
  education: {
    degree: "B.E. Computer Science & Engineering",
    institution: "VTU Belagavi (Visvesvaraya Technological University)",
    period: "2021 – 2025",
    location: "Belagavi, Karnataka"
  },
  experience: [
    {
      company: "CandorWorks",
      period: "Oct 2025 – Present",
      roles: [
        {
          role: "Frontend Developer — Alacrity, India-to-Global Import/Export Platform",
          period: "May 2025 – Present",
          highlights: [
            "Reduced redundant API calls by implementing debounced search using useCallback + useRef on shipment and product listing pages, improving perceived performance for end users.",
            "Optimized initial bundle size by eliminating prop-drilling via Context API, memoizing renders with useMemo & React.memo, and lazy-loading route-level components.",
            "Led UI redesign of the Alacrity trade platform, modernizing component layouts and ensuring WCAG-compliant, accessible interfaces for complex import/export workflows.",
            "Integrated REST APIs for real-time shipment tracking, customs data, and trade document workflows using Axios with centralized error handling and loading state management via React Hooks."
          ]
        },
        {
          role: "Frontend Developer — Assessment & Talent Evaluation Platform",
          period: "Feb 2025 – May 2025",
          highlights: [
            "Reduced feature development time by building a modular React component library of reusable functional components using Hooks (useState, useEffect), minimizing redundant code.",
            "Resolved API integration issues with minimal downtime while integrating REST APIs via Axios for real-time data handling against Python & PostgreSQL backend services.",
            "Improved page load speed through WordPress theme customization, custom CSS, and plugin optimization for content-driven pages.",
            "Reduced average bug resolution time using Chrome DevTools for systematic root-cause analysis in collaboration with the backend team.",
            "Ensured cross-browser compatibility across major browsers with mobile-first responsive design using Flexbox, CSS Grid, and media queries.",
            "Managed code via Git & GitHub with feature branching across a cross-functional team in an Agile sprint workflow."
          ]
        }
      ]
    }
  ],
  projects: [
    {
      name: "CodeLab",
      subtitle: "Interactive Coding Platform & Python Playground",
      tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "NextAuth v5", "CodeMirror", "Three.js", "FastAPI", "SQLAlchemy 2", "Alembic", "PostgreSQL (Supabase)", "Pytest", "GitHub Actions"],
      demoUrl: "https://codelab-amber.vercel.app",
      githubUrl: "https://github.com/guruvishnuk/codelab",
      details: [
        "Built a full-stack learning platform with Next.js 14 App Router, CodeMirror Python editor, curated concept notes, automated test evaluation, submission history/diffing, and `.py` export.",
        "Implemented Google & GitHub OAuth 2.0 via NextAuth v5 + Jose JWT and a FastAPI + SQLAlchemy 2 + Alembic backend connected to Supabase PostgreSQL (hosted on Render).",
        "Configured GitHub Actions CI running Flake8, Pytest, and TypeScript checks on pull requests and pushes."
      ]
    },
    {
      name: "ShreevaFashions (Saree Application)",
      subtitle: "Full-Stack Storefront, WhatsApp Lead Capture & Admin Portal",
      tech: ["React 19", "TypeScript", "Vite", "React Router v7", "Tailwind CSS v4", "FastAPI", "Pydantic", "SQLite"],
      githubUrl: "https://github.com/guruvishnuk/Saree-Application",
      details: [
        "Built a storefront (`/`, `/collection`, `/saree/:id`) with category, price, color, and keyword filtering, image zoom lightbox, view/like tracking, and prefilled WhatsApp inquiry modals.",
        "Engineered a FastAPI + SQLite backend with Pydantic schemas, multi-image file uploads, and an `/admin` portal for catalog CRUD, stock toggles, and lead status updates."
      ]
    },
    {
      name: "Employee Management System (EMS)",
      subtitle: "Spring Boot REST API + React 19 & TypeScript Directory",
      tech: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "MySQL", "Lombok", "Maven", "React 19", "TypeScript", "Tailwind CSS v4", "shadcn/ui"],
      githubUrl: "https://github.com/guruvishnuk/EMS",
      details: [
        "Implemented a Spring Boot REST API (`/api/employees`) with layered Controller, Service, DTO/Mapper, JPA Repository, and MySQL persistence.",
        "Built a React 19 + TypeScript + shadcn/ui frontend with employee search/filter, add/edit/delete workflows, Sonner toasts, and Vite `/api` dev proxy."
      ]
    },
    {
      name: "Interactive Developer Portfolio",
      subtitle: "3D-Enhanced Personal Web Application",
      tech: ["React 19", "TypeScript", "Vite", "Three.js", "Motion", "GSAP", "Lenis", "Tailwind CSS v4", "React Hook Form", "Zod", "Express 5", "Nodemailer"],
      demoUrl: "https://guruvishnu-portfolio.vercel.app",
      githubUrl: "https://github.com/guruvishnuk/guruvishnu-portfolio",
      details: [
        "Engineered an interactive portfolio with React 19, TypeScript, Vite manual chunk splitting, Light/Dark theme support, Live Resume PDF export, and live GitHub & Dev.to API hooks with sessionStorage caching.",
        "Built a client-friendly project inquiry workflow validated with React Hook Form + Zod and delivered via Express / Vercel serverless Nodemailer SMTP."
      ]
    },
    {
      name: "Fresh-Bites",
      subtitle: "Recipe & Ingredient-Kit Web Application",
      tech: ["React 18", "TypeScript", "Vite", "React Router v6", "Tailwind CSS v4", "Framer Motion", "Three.js / R3F", "Radix UI", "Vercel"],
      demoUrl: "https://fresh-bites-foodrecipe.vercel.app",
      githubUrl: "https://github.com/guruvishnuk/FreshBites_Foodrecipe",
      details: [
        "Built a responsive food recipe and ingredient-kit ordering web app using React 18, TypeScript, Vite, Tailwind CSS v4, Framer Motion, and Three.js/R3F.",
        "Implemented dish exploration, ingredient views, and mobile-first navigation deployed on Vercel."
      ]
    },
    {
      name: "Secure E-Voting System",
      subtitle: "Django & Iris Recognition Election Platform",
      tech: ["Python", "Django 4.2", "Pillow", "xhtml2pdf", "Tailwind CSS", "Chart.js", "SQLite / PostgreSQL"],
      githubUrl: "https://github.com/guruvishnuk/Secure-e-voting-system-using-iris-recognization",
      details: [
        "Built a Django 4.2 e-voting platform using Pillow for iris biometric verification, custom middleware/email backend, and Chart.js tallying.",
        "Implemented admin election controls and downloadable PDF result reports via xhtml2pdf."
      ]
    }
  ],
  skills: {
    frontend: ["React.js (18/19, Hooks, Context API, useMemo, useCallback, useRef)", "Next.js (14/16, App Router, SSR, SSG, NextAuth v5 OAuth)", "React Router (v6/v7)", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Tailwind CSS (v3/v4)", "shadcn/ui & Radix UI", "Responsive Design (Flexbox, Grid, Media Queries)", "Performance Optimization & Lazy Loading"],
    animation: ["Three.js", "React Three Fiber", "React Three Drei", "GSAP", "Motion / Framer Motion", "Lenis (Smooth Scroll)", "CodeMirror"],
    buildAndForms: ["Vite (5/6/8)", "React Hook Form", "Zod (Schema Validation)", "Recharts & Chart.js", "ESLint & Oxlint"],
    cms: ["WordPress Core", "Theme Development & Customization", "Plugin Optimization", "Custom CSS", "ACF (Advanced Custom Fields)"],
    api: ["RESTful API Integration", "GitHub & Dev.to REST APIs", "Axios", "Fetch API", "Postman", "Debounced Search", "AbortController & Caching"],
    backend: ["Python (FastAPI, Uvicorn, Pydantic, Django 4.2)", "SQLAlchemy 2 & Alembic", "Java (Core Java, Java 8, Spring Boot, Spring Data JPA, Hibernate, Lombok, Maven)", "Node.js & Express 5 (Nodemailer SMTP)", "PostgreSQL (Supabase)", "MySQL", "SQLite"],
    tools: ["Git & GitHub", "GitHub Actions CI/CD", "Pytest & Flake8", "Vercel, Render & Supabase", "Chrome DevTools", "IntelliJ IDEA & VS Code", "Agile/Scrum", "WCAG Accessibility"]
  },
  certifications: [
    {
      title: "Full-Stack Development Training",
      issuer: "J Spiders",
      period: "Feb 2025 – Jul 2025",
      description: "Completed structured training covering Core Java, Java 8 (Stream API, Lambda, Multithreading), SQL, and front-end technologies (React.js, HTML, CSS, JavaScript). Built and deployed multiple front-end projects reinforcing DOM manipulation, ES6+ features, and responsive UI design.",
      awards: ["Best Coder of the Week (Java)", "Certificate of Excellence"]
    },
    {
      title: "Naukri Quiz Competition",
      issuer: "Naukri",
      description: "Certified for demonstrated problem-solving and logical reasoning skills."
    }
  ],
  achievements: [
    "Naukri Quiz Competition – Certified for demonstrated problem-solving and logical reasoning skills.",
    "Awarded Best Coder of the Week (Java) and received Certificate of Excellence at J Spiders training."
  ]
};

export interface TerminalCommand {
  cmd: string;
  label: string;
  query: string;
  description: string;
}

export const TERMINAL_COMMANDS: TerminalCommand[] = [
  { cmd: 'help', label: 'help', query: 'help', description: 'Show terminal command guide' },
  { cmd: '--summary', label: './whoami.sh', query: 'Tell me about Guruvishnu in 60 seconds', description: 'Display developer profile overview' },
  { cmd: '--candorworks', label: 'cat experience.log', query: 'What is his experience at CandorWorks?', description: 'View production record at CandorWorks' },
  { cmd: '--skills', label: 'cat skills.json', query: 'What React & Frontend skills does he have?', description: 'List technical stack & React skills' },
  { cmd: '--projects', label: 'cat projects.md', query: 'Tell me about his portfolio, Fresh-Bites & E-Voting projects', description: 'Inspect deployed web applications' },
  { cmd: '--education', label: 'cat education.txt', query: 'What is his education?', description: 'VTU Belagavi degree & J Spiders awards' },
  { cmd: '--contact', label: 'ping contact', query: 'How can I contact or hire him?', description: 'Get email, phone & availability' },
];

export const QUICK_QUESTIONS = [
  "Tell me about Guruvishnu in 60 seconds",
  "What is his experience at CandorWorks?",
  "What React & Frontend skills does he have?",
  "Tell me about his portfolio & Fresh-Bites projects",
  "What is his education?",
  "How can I contact or hire him?"
];
