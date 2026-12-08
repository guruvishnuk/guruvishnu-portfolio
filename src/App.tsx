import React, { Suspense, lazy } from 'react';
import { PageShell } from './components/layout/PageShell';
import { HeroSection } from './components/hero/HeroSection';
import { TerminalBoot } from './components/terminal/TerminalBoot';
import { InteractiveRoadmap } from './components/roadmap/InteractiveRoadmap';
import { PerformanceDashboard } from './components/dashboard/PerformanceDashboard';
import { ProjectShowcase } from './components/projects/ProjectShowcase';
import { PhilosophyGrid } from './components/philosophy/PhilosophyGrid';
import { TagCloud } from './components/tags/TagCloud';
import { HireMeFlow } from './components/process/HireMeFlow';
import { ContactControlPanel } from './components/contact/ContactControlPanel';

const OrbitSystem = lazy(() =>
  import('./components/skills-orbit/OrbitSystem').then((m) => ({ default: m.OrbitSystem }))
);
const ComponentPlayground = lazy(() =>
  import('./components/playground/ComponentPlayground').then((m) => ({ default: m.ComponentPlayground }))
);
const GithubDashboard = lazy(() =>
  import('./components/github/GithubDashboard').then((m) => ({ default: m.GithubDashboard }))
);
const BlogSection = lazy(() =>
  import('./components/blog/BlogSection').then((m) => ({ default: m.BlogSection }))
);
const LiveResumeSection = lazy(() =>
  import('./components/resume/LiveResumeSection').then((m) => ({ default: m.LiveResumeSection }))
);
const AIChatWidget = lazy(() =>
  import('./components/ui/AIChatWidget').then((m) => ({ default: m.AIChatWidget }))
);

export function App() {
  return (
    <PageShell>
      <HeroSection />
      <TerminalBoot />
      <InteractiveRoadmap />
      <PerformanceDashboard />
      <Suspense fallback={null}>
        <OrbitSystem />
      </Suspense>
      <ProjectShowcase />
      <PhilosophyGrid />
      <Suspense fallback={null}>
        <ComponentPlayground />
      </Suspense>
      <Suspense fallback={null}>
        <GithubDashboard />
      </Suspense>
      <Suspense fallback={null}>
        <BlogSection />
      </Suspense>
      <TagCloud />
      <HireMeFlow />
      <ContactControlPanel />
      <Suspense fallback={null}>
        <LiveResumeSection />
      </Suspense>

      {/* Global AI Chat Widget (Acts as guide) */}
      <Suspense fallback={null}>
        <AIChatWidget />
      </Suspense>
    </PageShell>
  );
}

export default App;
