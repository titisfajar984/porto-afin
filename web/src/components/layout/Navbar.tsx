import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, ArrowUpRight, Globe } from 'lucide-react';
import { PROFILE, type Lang } from '../../data/portfolio';

interface NavbarProps {
  lang: Lang;
  setLang: (l: Lang) => void;
  isDark: boolean;
  toggleTheme: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'about', label: { id: 'Tentang', en: 'About' } },
  { id: 'competencies', label: { id: 'Kompetensi', en: 'Skills' } },
  { id: 'projects', label: { id: 'Proyek', en: 'Projects' } },
  { id: 'experience', label: { id: 'Pengalaman', en: 'Experience' } },
  { id: 'certificates', label: { id: 'Sertifikat', en: 'Certificates' } },
];

export function Navbar({
  lang,
  setLang,
  isDark,
  toggleTheme,
  activeSection,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-7xl px-3 sm:top-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="ios-glass flex items-center justify-between rounded-2xl px-3 py-2 sm:rounded-full sm:px-4 sm:py-2"
      >
        {/* Left Avatar + Brand */}
        <a
          href="#top"
          className="flex min-h-[44px] items-center gap-2.5 rounded-full pr-2 transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-lime)]"
        >
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-lime)] p-0.5 shadow-sm">
            <img
              src={PROFILE.avatar}
              alt="Muhammad Afin"
              className="h-full w-full rounded-full object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#22C55E] dark:border-slate-900"
            />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-[var(--text-primary)]">
              {PROFILE.brand}
            </span>
            <span className="font-mono-tech hidden text-[10px] font-medium text-[var(--text-muted-heading)] sm:block">
              S.Si · Biology
            </span>
          </div>
        </a>

        {/* Center Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative z-0 min-h-[44px] cursor-pointer rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent-lime)] ${
                  isActive
                    ? 'text-[var(--text-on-lime)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 z-0 rounded-full bg-[var(--accent-lime)]"
                  />
                )}
                <span className="relative z-10">{item.label[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Language Switcher */}
          <button
            type="button"
            onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
            aria-label={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
            className="font-mono-tech flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1 rounded-full border border-[var(--border-wireframe)] bg-[var(--bg-card)]/80 px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang.toUpperCase()}</span>
          </button>

          {/* Theme Toggle (Light / Night Mode) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Night Mode'}
            className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[var(--border-wireframe)] bg-white/95 text-[#0F172A] shadow-xs transition-all hover:scale-105 hover:border-[#0F172A] dark:bg-slate-800/95 dark:text-[#E5FF00] dark:hover:border-[var(--accent-lime)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  <Sun className="h-4 w-4 text-[#E5FF00]" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  <Moon className="h-4 w-4 text-[#0F172A]" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Desktop CTA */}
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#111111] px-5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] hover:bg-slate-800 dark:bg-[var(--accent-lime)] dark:text-[#090D16] dark:hover:bg-[var(--accent-lime-hover)] sm:inline-flex"
          >
            <span>{lang === 'id' ? 'Hubungi Saya' : 'Hire Me'}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
            className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[var(--border-wireframe)] bg-[var(--bg-card)]/80 text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Frosted Glass Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="ios-glass mt-2 overflow-hidden rounded-2xl p-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl px-4 text-left text-sm font-semibold transition-colors ${
                    activeSection === item.id
                      ? 'bg-[var(--accent-lime)] text-[var(--text-on-lime)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--bg-card-alt)]'
                  }`}
                >
                  <span>{item.label[lang]}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-60" />
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="cta-gradient mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold"
              >
                <span>{lang === 'id' ? 'Hubungi Muhammad Afin' : 'Contact Muhammad Afin'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
