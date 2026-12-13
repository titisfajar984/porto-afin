import { useState, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  MapPin,
  Download,
  ArrowRight,
  Microscope,
  Dna,
  FlaskConical,
  Award,
} from 'lucide-react';
import { PROFILE, type Lang } from '../../data/portfolio';
import { ParallaxCard } from '../motion/ParallaxPrimitives';
import type { SpecimenKind } from '../three/BiologicalScene';

const BiologicalScene = lazy(() =>
  import('../three/BiologicalScene').then((m) => ({ default: m.BiologicalScene }))
);

interface HeroSectionProps {
  lang: Lang;
  isDark: boolean;
}

const SPECIMENS: Array<{ id: SpecimenKind; label: string }> = [
  { id: 'dna', label: 'DNA Helix 3D' },
  { id: 'bacteria', label: 'Bacteria (NIH 3D)' },
  { id: 'cell', label: 'Cell (NIH 3D)' },
];

export function HeroSection({ lang, isDark }: HeroSectionProps) {
  const [specimen, setSpecimen] = useState<SpecimenKind>('dna');
  const h = PROFILE.heroHeadline[lang];

  return (
    <section
      id="top"
      className="relative grid grid-cols-1 border-b border-[var(--border-wireframe)] lg:grid-cols-12"
    >
      {/* Left Column: Two-Tone Editorial Headline + Dual CTAs */}
      <div className="flex flex-col justify-between border-b border-[var(--border-wireframe)] p-5 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0 lg:p-12">
        <div>
          {/* Electric Lime Greeting Pill + Status */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-lime)] px-3.5 py-1.5 text-xs font-bold text-[#0F172A] shadow-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PROFILE.greeting[lang]}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-wireframe)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent-green)]" />
              <span>{PROFILE.availability[lang]}</span>
            </span>
          </motion.div>

          {/* Two-Tone Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.35rem]"
          >
            <span className="text-[var(--text-primary)]">{h.strong1} </span>
            <span className="text-[var(--text-muted-heading)]">{h.muted1} </span>
            <span className="text-[var(--text-primary)]">{h.strong2} </span>
            <span className="text-[var(--text-muted-heading)]">{h.muted2}</span>
          </motion.h1>

          {/* Concise Bio */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {PROFILE.heroBio[lang]}
          </motion.p>

          {/* Dual CTAs + CV Download */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href="#contact"
              className="cta-gradient inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-bold shadow-md transition-transform hover:scale-[1.02]"
            >
              <span>{lang === 'id' ? 'Hubungi Saya' : 'Contact Me'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#projects"
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111111] px-6 text-sm font-bold text-white transition-transform hover:scale-[1.02] hover:bg-slate-800 dark:bg-white dark:text-[#090D16] dark:hover:bg-slate-200"
            >
              <span>{lang === 'id' ? 'Lihat Riset & Proyek' : 'See My Portfolio'}</span>
            </a>

            <a
              href={lang === 'id' ? PROFILE.cvIdUrl : PROFILE.cvCompactUrl}
              download
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--border-wireframe)] bg-[var(--bg-card)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'id' ? 'Unduh CV (PDF)' : 'Download CV'}</span>
            </a>
          </motion.div>
        </div>

        {/* Bottom Location & Alma Mater Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-wireframe)] pt-5 text-xs text-[var(--text-secondary)]"
        >
          <span className="inline-flex items-center gap-1.5 font-medium">
            <MapPin className="h-3.5 w-3.5 text-[#EC4899]" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </span>
          <span className="font-mono-tech font-medium text-[var(--text-primary)]">
            UNAIR Biology · GPA 3.55/4.00
          </span>
        </motion.div>
      </div>

      {/* Right Column: Layered 3D Specimen + Cutout Portrait + Parallax Floating Cards */}
      <div className="relative flex min-h-[460px] flex-col justify-between overflow-hidden bg-[var(--bg-subtle)] p-5 sm:min-h-[540px] sm:p-8 lg:col-span-6">
        {/* Background Wireframe Subgrid */}
        <div
          aria-hidden="true"
          className="dotted-spacer pointer-events-none absolute inset-0 opacity-45"
        />

        {/* Top Row: Location Pill & 3D Specimen Switcher */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-lime)] px-3 py-1 text-xs font-bold text-[#0F172A] shadow-sm">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Surabaya, ID</span>
          </span>

          <div
            role="group"
            aria-label="3D Biological Specimen Selector"
            className="ios-glass flex flex-wrap items-center gap-1 rounded-full p-1"
          >
            {SPECIMENS.map((item) => {
              const active = specimen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSpecimen(item.id)}
                  className={`min-h-[36px] cursor-pointer rounded-full px-3 text-[11px] font-semibold transition-all ${
                    active
                      ? 'bg-[var(--accent-lime)] text-[#0F172A] shadow-sm'
                      : 'text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Stage: Split/Layered Interactive 3D Specimen + Cutout Portrait */}
        <div className="relative my-4 grid flex-1 grid-cols-1 items-center gap-3 sm:grid-cols-12">
          {/* Interactive 3D Canvas Stage */}
          <div className="relative z-10 h-[220px] w-full sm:col-span-6 sm:h-[360px]">
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center text-xs text-[var(--text-secondary)]">
                  Loading 3D Specimen...
                </div>
              }
            >
              <BiologicalScene specimen={specimen} isDark={isDark} />
            </Suspense>
          </div>

          {/* Portrait Card with Parallax Hover */}
          <div className="relative z-20 flex items-center justify-center sm:col-span-6">
            <ParallaxCard
              maxTilt={6}
              className="group relative flex w-full max-w-[260px] flex-col items-center justify-end overflow-visible rounded-3xl sm:max-w-[280px]"
            >
              <motion.img
                src={PROFILE.portraitMain}
                alt="Muhammad Afin, S.Si"
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none relative z-10 h-[280px] w-auto object-contain drop-shadow-[0_22px_32px_rgba(15,23,42,0.28)] transition-transform duration-300 group-hover:scale-[1.03] sm:h-[360px]"
              />

              {/* Floating Parallax Highlight Card 1 (White / Glass) */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                style={{ transform: 'translateZ(36px)' }}
                className="ios-glass absolute top-10 -left-2 z-20 max-w-[185px] rounded-2xl p-2.5 shadow-lg sm:-left-10"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EC4899]/15 text-[#EC4899]">
                    <Microscope className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold text-[var(--text-primary)]">
                      {lang === 'id' ? 'Skripsi & 16S rRNA NGS' : 'Thesis & 16S rRNA NGS'}
                    </p>
                    <p className="text-[10px] text-[var(--text-secondary)]">
                      {lang === 'id' ? '120 Tanaman Wijen · Scopus' : '120 Sesame Plants · Scopus'}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Parallax Highlight Card 2 (Electric Bio-Lime) */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                style={{ transform: 'translateZ(44px)' }}
                className="absolute -right-2 bottom-2 z-20 max-w-[195px] rounded-2xl border border-slate-900/10 bg-[var(--accent-lime)] p-2.5 text-[#0F172A] shadow-lg sm:-right-4"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-[var(--accent-lime)]">
                    <Dna className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold">
                      {lang === 'id' ? '4x Asisten Lab UNAIR' : '4x UNAIR Lab Assistant'}
                    </p>
                    <p className="text-[10px] font-medium text-slate-800">
                      {lang === 'id' ? 'Molekuler, Hayati & Botani' : 'Molecular, Flora & Fauna'}
                    </p>
                  </div>
                </div>
              </motion.div>
            </ParallaxCard>
          </div>
        </div>

        {/* Bottom Interactive Hint */}
        <div className="relative z-20 flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <FlaskConical className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
            <span>
              {lang === 'id'
                ? 'Geser model 3D atau ganti spesimen di atas'
                : 'Drag 3D specimen or switch models above'}
            </span>
          </span>
          <span className="font-mono-tech inline-flex items-center gap-1">
            <Award className="h-3.5 w-3.5 text-[var(--accent-green)]" aria-hidden="true" />
            <span>S.Si 2026</span>
          </span>
        </div>
      </div>
    </section>
  );
}
