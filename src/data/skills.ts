import { SkillCategory } from '../types/portfolio';

export const skillsData: SkillCategory[] = [
  // Core Ring (Frontend & Programming)
  {
    ring: 'Core',
    name: 'React.js & Hooks',
    iconName: 'Atom',
    description: 'React 18/19, React Hooks, Component-Level State, Lazy Loading & Accessibility-Aware UI',
    level: 'Primary Specialty',
    context: 'Daily driver at CandorWorks (Alacrity trade platform), RAG Copilot, and 3D Portfolio.',
  },
  {
    ring: 'Core',
    name: 'TypeScript & JS (ES6+)',
    iconName: 'FileCode2',
    description: 'Strict Typing, Interfaces, Async/Await, Promises & Clean API Contracts',
    level: 'Proficient',
    context: 'Used across CandorWorks frontends, Interactive 3D Portfolio, and full-stack apps.',
  },
  {
    ring: 'Core',
    name: 'Tailwind CSS & Vite',
    iconName: 'Layout',
    description: 'HTML5, CSS3, Tailwind CSS, Vite & Responsive Mobile-First Layouts',
    level: 'Proficient',
    context: 'Rapid, maintainable UI systems with smooth animations and modern design tokens.',
  },
  {
    ring: 'Core',
    name: 'Core Java & Python',
    iconName: 'Code',
    description: 'Object-Oriented Programming, Core Java Fundamentals, Python & Scripting',
    level: 'Strong Core',
    context: '8-month QSpiders/JSpiders Java Full Stack training + Python/FastAPI AI backends.',
  },

  // Backend & Database Ring
  {
    ring: 'Backend',
    name: 'FastAPI & REST APIs',
    iconName: 'Server',
    description: 'FastAPI, RESTful Services, Axios, Loading/Error State Management & Multipart Uploads',
    level: 'Full-Stack Projects',
    context: 'Built the Compliance & Contract Intelligence Copilot backend and integrated APIs at CandorWorks.',
  },
  {
    ring: 'Backend',
    name: 'PostgreSQL & pgvector',
    iconName: 'Database',
    description: 'PostgreSQL, pgvector, Vector Similarity Search, MySQL, SQLite & SQL',
    level: 'Proficient',
    context: '384-dim BAAI embeddings stored in pgvector for hybrid semantic + keyword retrieval.',
  },
  {
    ring: 'Backend',
    name: 'RAG & Hybrid Retrieval',
    iconName: 'BrainCircuit',
    description: 'PDF/DOCX Ingestion, Chunking, Sentence-Transformers, Reciprocal Rank Fusion (RRF) & Reranking',
    level: 'AI / ML Specialty',
    context: 'End-to-end RAG pipeline with cross-encoder reranking and page-level source citations.',
  },
  {
    ring: 'Backend',
    name: 'LLM Integration (Groq & Gemini)',
    iconName: 'Sparkles',
    description: 'Groq-hosted LLMs, Gemini API, Context-Grounded Q&A & Citation Verification',
    level: 'AI / ML Specialty',
    context: 'Powered Compliance Copilot with Groq and this portfolio assistant with Gemini SDK.',
  },

  // Craft Ring (3D, Motion & Tools)
  {
    ring: 'Craft',
    name: 'Three.js & GSAP / Motion',
    iconName: 'Box',
    description: 'Three.js, React Three Fiber, GSAP, Framer Motion & Lenis Smooth Scroll',
    level: 'Interactive Craft',
    context: 'Interactive 3D WebGL scenes, skills-orbit visualizer, and fluid micro-interactions.',
  },
  {
    ring: 'Craft',
    name: 'Git, GitHub & Docker',
    iconName: 'GitBranch',
    description: 'Git, GitHub, Docker, Postman, VS Code & XAMPP',
    level: 'Daily Workflow',
    context: 'Version control, containerized services, API testing, and root-cause debugging.',
  },
];
