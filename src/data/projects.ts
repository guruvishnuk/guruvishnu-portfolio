import { Project } from '../types/portfolio';

export const projectsData: Project[] = [
  {
    id: 'codelab',
    title: 'CodeLab',
    subtitle: 'Full-Stack Interactive Coding Platform & In-Browser Python Evaluator',
    period: '2026',
    lighthouseScore: 97,
    featured: true,
    challenge:
      'Learners needed a single workspace with curated topic notes, an in-browser Python editor, automated test evaluation, and progress tracking.',
    approach:
      'Built a Next.js 14 App Router + TypeScript frontend (CodeMirror Python editor, NextAuth v5 Google/GitHub OAuth, Three.js visuals) backed by FastAPI, SQLAlchemy 2, Alembic, and Supabase PostgreSQL with GitHub Actions CI.',
    result:
      'Deployed live across Vercel, Render, and Supabase with Swagger API docs, submission history diffing, `.py` export, and learner/admin dashboards.',
    techStack: [
      'Next.js 14',
      'TypeScript',
      'FastAPI',
      'PostgreSQL (Supabase)',
      'SQLAlchemy + Alembic',
      'NextAuth v5',
      'CodeMirror',
      'GitHub Actions',
    ],
    liveUrl: 'https://codelab-amber.vercel.app',
    githubUrl: 'https://github.com/guruvishnuk/codelab',
    mockupType: 'codelab',
    metrics: [
      { label: 'Frontend', value: 'Vercel' },
      { label: 'Backend API', value: 'Render (FastAPI)' },
      { label: 'CI Checks', value: 'Pytest + Flake8 + TSC' },
    ],
  },
  {
    id: 'fresh-bites',
    title: 'Fresh Bites',
    subtitle: 'Responsive Food Recipe & Ingredient-Kit Ordering Web App',
    period: '2025',
    lighthouseScore: 96,
    featured: true,
    challenge:
      'Menu browsing and dish exploration on mobile needed fast page transitions, clear ingredient views, and smooth interactive UI.',
    approach:
      'Built with React 18, TypeScript, Vite, React Router v6, Tailwind CSS v4, Framer Motion, Radix UI, Three.js/R3F, and QR code support.',
    result:
      'Deployed on Vercel with responsive mobile navigation, dish & ingredient views, and ready-to-cook kit ordering.',
    techStack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS v4',
      'React Router',
      'Framer Motion',
      'Three.js / R3F',
      'Radix UI',
    ],
    liveUrl: 'https://fresh-bites-foodrecipe.vercel.app',
    githubUrl: 'https://github.com/guruvishnuk/FreshBites_Foodrecipe',
    mockupType: 'freshbites',
    metrics: [
      { label: 'Hosting', value: 'Vercel' },
      { label: 'UI Motion', value: 'Framer + R3F' },
      { label: 'Mobile Layout', value: 'Responsive' },
    ],
  },
  {
    id: 'secure-voting',
    title: 'Secure E-Voting System',
    subtitle: 'Django & Iris-Recognition Biometric Election Platform',
    period: '2024 - 2025',
    lighthouseScore: 94,
    featured: true,
    challenge:
      'Preventing duplicate voting and ensuring tamper-resistant ballot submission with a straightforward voter flow.',
    approach:
      'Built in Python and Django 4.2 using Pillow for iris image processing, custom Django middleware & email backend, Chart.js analytics, and xhtml2pdf for certified result exports.',
    result:
      'Delivered voter authentication, real-time vote tallying, admin election management, and downloadable PDF election reports.',
    techStack: [
      'Python',
      'Django 4.2',
      'Pillow',
      'xhtml2pdf',
      'Tailwind CSS',
      'Chart.js',
      'SQLite / PostgreSQL',
    ],
    githubUrl:
      'https://github.com/guruvishnuk/Secure-e-voting-system-using-iris-recognization',
    mockupType: 'voting',
    metrics: [
      { label: 'Backend', value: 'Django 4.2' },
      { label: 'Biometrics', value: 'Iris + Pillow' },
      { label: 'Reports', value: 'PDF Export' },
    ],
  },
  {
    id: 'shreeva-fashions',
    title: 'ShreevaFashions',
    subtitle: 'Full-Stack Saree Catalog, WhatsApp Lead Capture & Admin Portal',
    period: '2026',
    lighthouseScore: 95,
    featured: true,
    challenge:
      'A boutique catalog needed fast category/price/color filtering, zoomable galleries, direct WhatsApp inquiries, and an owner admin portal without heavy CMS overhead.',
    approach:
      'Built a React 19 + React Router v7 + Tailwind CSS v4 storefront paired with a Python FastAPI + Pydantic + SQLite backend supporting multi-image uploads and static asset serving.',
    result:
      'Includes customer storefront (`/`, `/collection`, `/saree/:id`), lightbox zoom, view/like tracking, prefilled WhatsApp inquiry modals, and an `/admin` CRUD dashboard.',
    techStack: [
      'React 19',
      'Vite',
      'React Router v7',
      'Tailwind CSS v4',
      'FastAPI',
      'Pydantic',
      'SQLite',
    ],
    githubUrl: 'https://github.com/guruvishnuk/Saree-Application',
    mockupType: 'freshbites',
    metrics: [
      { label: 'Backend', value: 'FastAPI + SQLite' },
      { label: 'Lead Flow', value: 'WhatsApp Modal' },
      { label: 'Admin', value: 'CRUD + Uploads' },
    ],
  },
  {
    id: 'ems-fullstack',
    title: 'Employee Management System (EMS)',
    subtitle: 'Java Spring Boot REST API + React 19 & TypeScript Directory',
    period: '2026',
    lighthouseScore: 96,
    featured: true,
    challenge:
      'Managing employee records cleanly across a typed frontend and relational database with full CRUD operations and instant UI feedback.',
    approach:
      'Built a Spring Boot REST API (`/api/employees`) with Spring Data JPA, Hibernate, Lombok DTOs/Mappers, and MySQL, connected via Vite proxy to a React 19 + TypeScript + shadcn/ui frontend.',
    result:
      'End-to-end typed CRUD workflows with search/filter, edit modals, confirmation dialogs, and Sonner toast notifications.',
    techStack: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'MySQL',
      'Lombok',
      'React 19',
      'TypeScript',
      'shadcn/ui',
    ],
    githubUrl: 'https://github.com/guruvishnuk/EMS',
    mockupType: 'codelab',
    metrics: [
      { label: 'API', value: 'Spring Boot REST' },
      { label: 'Database', value: 'MySQL + JPA' },
      { label: 'UI', value: 'React 19 + shadcn/ui' },
    ],
  },
  {
    id: 'interactive-portfolio',
    title: 'Interactive Developer Portfolio',
    subtitle: 'React 19 + TypeScript Portfolio with Live GitHub/Dev.to & SMTP Inquiry',
    period: '2026',
    lighthouseScore: 98,
    featured: true,
    challenge:
      'Turning a static resume into an interactive, honest engineering showcase backed by live APIs and a simple client contact pipeline.',
    approach:
      'Built with React 19, TypeScript, Vite manual chunks, Motion/GSAP/Lenis, live GitHub & Dev.to hooks (AbortController + sessionStorage cache), and Zod + Nodemailer SMTP.',
    result:
      'Includes Light/Dark mode, Live Resume PDF export, expandable implementation walkthrough cards, and client-friendly project inquiry delivery.',
    techStack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS v4',
      'Motion + GSAP',
      'React Hook Form + Zod',
      'Express + Nodemailer',
    ],
    liveUrl: 'https://guruvishnu-portfolio.vercel.app',
    githubUrl: 'https://github.com/guruvishnuk/guruvishnu-portfolio',
    mockupType: 'codelab',
    metrics: [
      { label: 'Deployment', value: 'Vercel' },
      { label: 'Validation', value: 'RHF + Zod' },
      { label: 'Email', value: 'Nodemailer SMTP' },
    ],
  },
];
