import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CornerDownRight } from 'lucide-react';
import { COMPETENCIES, type Lang } from '../../data/portfolio';
import { ScrollReveal, DottedSpacer } from '../motion/ParallaxPrimitives';

export function CompetenciesSection({ lang }: { lang: Lang }) {
  const [selectedCode, setSelectedCode] = useState(COMPETENCIES[0].code);
  const current = COMPETENCIES.find((c) => c.code === selectedCode) ?? COMPETENCIES[0];

  return (
    <>
      <section id="competencies" className="border-b border-[var(--border-wireframe)]">
        {/* Split Header */}
        <ScrollReveal className="grid grid-cols-1 border-b border-[var(--border-wireframe)] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
              <span className="text-[var(--text-primary)]">
                {lang === 'id'
                  ? 'Bukan sekadar teori laboratorium, '
                  : 'Beyond textbook protocols, '}
              </span>
              <span className="text-[var(--text-muted-heading)]">
                {lang === 'id'
                  ? 'fokus pada hasil riset terukur & ketahanan ekosistem.'
                  : 'delivering measurable experimental & ecological impact.'}
              </span>
            </h2>
          </div>
          <div className="mt-4 flex items-end lg:col-span-4 lg:mt-0 lg:justify-end">
            <span className="font-mono-tech text-xs font-semibold text-[var(--text-secondary)]">
              {lang === 'id' ? 'Pilih bidang keahlian' : 'Select domain to inspect'}
            </span>
          </div>
        </ScrollReveal>

        {/* 2-Column Interactive Selector & Spotlight Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Vertical Selector */}
          <div className="divide-y divide-[var(--border-wireframe)] border-b border-[var(--border-wireframe)] lg:col-span-5 lg:border-r lg:border-b-0">
            {COMPETENCIES.map((item) => {
              const isActive = item.code === selectedCode;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setSelectedCode(item.code)}
                  className={`relative flex min-h-[76px] w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors ${
                    isActive
                      ? 'bg-[var(--bg-subtle)]'
                      : 'hover:bg-[var(--bg-subtle)]/60'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="competency-active-bar"
                      className="absolute top-0 bottom-0 left-0 w-1.5 bg-[var(--accent-lime)]"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <div>
                    <span className="font-mono-tech block text-xs font-semibold text-[#EC4899] dark:text-[var(--accent-lime)]">
                      {item.code}
                    </span>
                    <span className="mt-1 block text-base font-bold text-[var(--text-primary)] sm:text-lg">
                      {item.title[lang]}
                    </span>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isActive
                        ? 'translate-x-1 text-[var(--text-primary)]'
                        : 'text-[var(--text-muted-heading)]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Animated Spotlight Card */}
          <div className="p-5 sm:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-wireframe)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--accent-lime)] px-3.5 py-1 text-xs font-bold text-[#0F172A]">
                      {current.pill[lang]}
                    </span>
                    <span className="font-mono-tech text-xs font-semibold text-[var(--text-muted-heading)]">
                      {current.code}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                    {current.title[lang]}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {current.summary[lang]}
                  </p>

                  {/* 2-Column Deliverables with Corner Arrows */}
                  <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[var(--border-wireframe)] pt-6 sm:grid-cols-2">
                    {current.deliverables.map((deliv) => (
                      <div
                        key={deliv.en}
                        className="flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] sm:text-sm"
                      >
                        <CornerDownRight
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EC4899] dark:text-[var(--accent-lime)]"
                          aria-hidden="true"
                        />
                        <span>{deliv[lang]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href="#contact"
                  className="cta-gradient mt-8 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-bold shadow-md transition-transform hover:scale-[1.01]"
                >
                  <span>
                    {lang === 'id' ? 'Diskusikan Kolaborasi atau Posisi' : 'Discuss a Role or Project'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <DottedSpacer label={lang === 'id' ? '03 // RISET & PROYEK TERPILIH' : '03 // RESEARCH & PROJECTS'} />
    </>
  );
}
