import { MetricCard } from '../types/portfolio';

export const metricsData: MetricCard[] = [
  {
    id: 'debounced-search',
    project: 'Alacrity · CandorWorks',
    label: 'Fewer Redundant API Calls',
    headline: 'Debounced Search',
    detail:
      'Stopped shipment and product search inputs from firing an API request on every keystroke.',
    category: 'performance',
    implementation: {
      problem:
        'Typing a query in the shipment or product listing search bar triggered a REST API call on every single letter, causing unnecessary network load and flickering table results.',
      steps: [
        'Stored the active timeout ID inside useRef so it persists across re-renders without triggering extra renders.',
        'Wrapped the search handler in useCallback to clear the previous timer and wait until typing pauses before calling the Axios endpoint.',
        'Managed loading and error states cleanly so users see immediate feedback while results update.',
      ],
      outcome:
        'Only one API call fires after the user finishes typing instead of one per character, keeping search smooth and predictable.',
      techUsed: ['React Hooks', 'useCallback', 'useRef', 'Axios'],
    },
  },
  {
    id: 'bundle-rerenders',
    project: 'Alacrity · CandorWorks',
    label: 'Renders & Initial Bundle',
    headline: 'Lazy Routes & Memoization',
    detail:
      'Removed prop-drilling with Context API, memoized repeated renders, and lazy-loaded route components.',
    category: 'performance',
    implementation: {
      problem:
        'Passing shared state down multiple component layers caused extra re-renders, and loading every route upfront slowed initial page load.',
      steps: [
        'Moved shared trade workflow state into React Context API instead of passing props through intermediate components.',
        'Memoized derived data and heavy child rows using useMemo and React.memo so unchanged sections skip re-rendering.',
        'Split route-level components with lazy loading so each page only downloads the code it needs.',
      ],
      outcome:
        'Cleaner component structure, lighter initial JavaScript payload, and smoother UI interactions.',
      techUsed: ['Context API', 'useMemo', 'React.memo', 'Code Splitting'],
    },
  },
  {
    id: 'reusable-ui',
    project: 'Assessment Platform · CandorWorks',
    label: 'Reusable Component Library',
    headline: 'Modular React UI',
    detail:
      'Built shared form, modal, timer, and navigation components with React Hooks and Tailwind CSS.',
    category: 'velocity',
    implementation: {
      problem:
        'Assessment screens (candidate test timer, question navigation, modals, and forms) needed consistent styling and behavior without rewriting UI logic on every page.',
      steps: [
        'Designed reusable functional components driven by clear TypeScript/React props and Hooks (useState, useEffect).',
        'Standardized spacing, button states, modals, and form inputs using Tailwind CSS utility patterns.',
        'Included real-time autosave and timer state handling directly inside clean, self-contained hooks.',
      ],
      outcome:
        'New screens can reuse tested UI building blocks instead of duplicating markup, reducing UI bugs across pages.',
      techUsed: ['React.js', 'useState / useEffect', 'Tailwind CSS', 'Radix UI'],
    },
  },
  {
    id: 'api-debugging',
    project: 'Alacrity & Assessment · CandorWorks',
    label: 'API Integration & Debugging',
    headline: 'Axios + Chrome DevTools',
    detail:
      'Integrated REST endpoints with centralized error handling and traced cross-browser & state bugs to root cause.',
    category: 'quality',
    implementation: {
      problem:
        'Real-time shipment tracking, customs workflows, and Python/PostgreSQL assessment APIs required reliable loading states, error recovery, and consistent rendering across browsers.',
      steps: [
        'Tested API request/response payloads in Postman first, then wired them with Axios and centralized loading/error state handling.',
        'Used Chrome DevTools (Network tab, Console, and Elements inspector) to trace payload mismatches, stale state updates, and CSS overflow issues.',
        'Fixed responsive layout differences across desktop and mobile using Flexbox, CSS Grid, and media queries.',
      ],
      outcome:
        'Reliable data flows between React and backend services with faster turnaround when diagnosing UI or API issues.',
      techUsed: ['Axios', 'REST APIs', 'Chrome DevTools', 'Postman'],
    },
  },
  {
    id: 'accessibility-wordpress',
    project: 'CandorWorks Platforms',
    label: 'Accessible UI & Page Speed',
    headline: 'WCAG UI + WordPress Tuning',
    detail:
      'Redesigned trade workflow screens for accessibility and optimized WordPress themes, custom CSS, and plugins.',
    category: 'quality',
    implementation: {
      problem:
        'Complex import/export forms needed clearer visual hierarchy and keyboard support, while content-driven WordPress pages carried extra theme/plugin overhead.',
      steps: [
        'Modernized Alacrity layouts using semantic HTML, clear form labels, accessible focus states, and readable contrast.',
        'Customized WordPress themes with lean custom CSS instead of heavy visual overrides.',
        'Audited active plugins and trimmed unnecessary scripts on content pages.',
      ],
      outcome:
        'Cleaner, WCAG-friendly interfaces for trade users and noticeably faster content-driven pages.',
      techUsed: ['Semantic HTML', 'WCAG Accessibility', 'WordPress', 'Custom CSS'],
    },
  },
  {
    id: 'portfolio-architecture',
    project: 'Personal Projects · Portfolio & Fresh-Bites',
    label: 'End-to-End Frontend Build',
    headline: 'Vite Chunks + Zod + Caching',
    detail:
      'Built this portfolio with Vite manual chunks, live GitHub API caching, and schema-validated SMTP forms.',
    category: 'performance',
    implementation: {
      problem:
        'Bundling 3D/animation/icon libraries together slows first paint, and uncached GitHub API calls hit public rate limits quickly.',
      steps: [
        'Configured Vite manualChunks (react-vendor, motion-vendor, lucide-icons) so vendor code caches separately.',
        'Added sessionStorage TTL caching and AbortController cleanup inside custom hooks (useGithubStats, useDevto) to avoid redundant requests.',
        'Validated contact inputs with React Hook Form + Zod and connected them to a Nodemailer SMTP API route.',
      ],
      outcome:
        'Fast, modular React 19 + TypeScript setup with real API data and clean form validation.',
      techUsed: ['React 19', 'TypeScript', 'Vite', 'Zod + RHF'],
    },
  },
];
