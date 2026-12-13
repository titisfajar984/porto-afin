import { useState, useEffect } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { type Lang } from './data/portfolio';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { StatsAndPartners } from './components/sections/StatsAndPartners';
import { AboutAndTools } from './components/sections/AboutAndTools';
import { CompetenciesSection } from './components/sections/CompetenciesSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ExperienceAndEducation } from './components/sections/ExperienceAndEducation';
import { CertificatesAndFaq } from './components/sections/CertificatesAndFaq';
import { ContactAndFooter } from './components/sections/ContactAndFooter';

const SECTION_IDS = ['about', 'competencies', 'projects', 'experience', 'certificates', 'contact'];

export default function App() {
  const [lang, setLang] = useState<Lang>('id');
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = localStorage.getItem('afin-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [activeSection, setActiveSection] = useState<string>('about');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('afin-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('afin-theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        {/* Top Scroll Progress Accent */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#E5FF00] via-[#EC4899] to-[#F97316]"
        />

        {/* iPhone Frosted Glass Navbar */}
        <Navbar
          lang={lang}
          setLang={setLang}
          isDark={isDark}
          toggleTheme={() => setIsDark((d) => !d)}
          activeSection={activeSection}
        />

        {/* Architectural Wireframe Canvas */}
        <main className="mx-auto mt-3 max-w-7xl border-x border-t border-[var(--border-wireframe)] sm:mt-4">
          <HeroSection lang={lang} isDark={isDark} />
          <StatsAndPartners lang={lang} />
          <AboutAndTools lang={lang} />
          <CompetenciesSection lang={lang} />
          <ProjectsSection lang={lang} />
          <ExperienceAndEducation lang={lang} />
          <CertificatesAndFaq lang={lang} />
          <ContactAndFooter lang={lang} />
        </main>
      </div>
    </MotionConfig>
  );
}
