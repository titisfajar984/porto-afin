import { motion } from 'framer-motion';
import {
  Sparkles,
  MapPin,
  Download,
  ArrowRight,
  Microscope,
  Dna,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { PROFILE, type Lang } from '../../data/portfolio';
import { ParallaxCard } from '../motion/ParallaxPrimitives';

interface HeroSectionProps {
  lang: Lang;
  isDark: boolean;
}

export function HeroSection({ lang }: HeroSectionProps) {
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

      {/* Right Column: Clean Modern Half-Body Transparent Portrait Stage */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-[var(--bg-subtle)] px-5 pt-5 pb-0 sm:px-8 sm:pt-8 lg:col-span-6 lg:px-12 lg:pt-12">
        {/* Background Wireframe Dots + Ambient Glow */}
        <div
          aria-hidden="true"
          className="dotted-spacer pointer-events-none absolute inset-0 opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#E5FF00]/25 via-[#EC4899]/15 to-[#F97316]/20 blur-3xl"
        />

        {/* Top Row: Location & Verified Pill */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-lime)] px-3.5 py-1 text-xs font-bold text-[#0F172A] shadow-sm">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Surabaya, ID</span>
          </span>

          <span className="ios-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold text-[var(--text-primary)]">
            <Award className="h-3.5 w-3.5 text-[var(--accent-green)]" aria-hidden="true" />
            <span>KAJS &amp; UNAIR Biology</span>
          </span>
        </div>

        {/* Center Stage: Half-Body Transparent Portrait Aligned Exact with Bold Headline */}
        <div className="relative mt-6 flex flex-1 items-start justify-center">
          <ParallaxCard
            maxTilt={5}
            className="group relative flex w-full flex-col items-center justify-start overflow-visible"
          >
            {/* Subtle Architectural Arch Backdrop */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 w-[72%] max-w-[360px] rounded-t-[200px] border border-b-0 border-[var(--border-wireframe)] bg-gradient-to-b from-[var(--bg-card)]/85 to-transparent shadow-inner"
            />

            {/* Half-Body Cutout Portrait (Top of Head Aligned with Left Bold Headline) */}
            <motion.img
              src={PROFILE.portraitMain}
              alt="Muhammad Afin, S.Si"
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none relative z-10 h-[440px] w-auto object-contain object-top drop-shadow-[0_24px_34px_rgba(15,23,42,0.28)] transition-transform duration-300 group-hover:scale-[1.02] sm:h-[550px] lg:h-[630px]"
            />

            {/* Floating Parallax Card 1 (Far Left of Head/Shoulder, Zero Face Overlap) */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              style={{ transform: 'translateZ(36px)' }}
              className="ios-glass absolute top-12 left-0 z-20 max-w-[170px] rounded-2xl p-2.5 shadow-lg sm:-left-2 lg:-left-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EC4899]/15 text-[#EC4899]">
                  <Microscope className="h-4 w-4" aria-hidden="true" />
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

            {/* Floating Parallax Card 2 (Bottom-Right) */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              style={{ transform: 'translateZ(44px)' }}
              className="absolute right-0 bottom-6 z-20 max-w-[205px] rounded-2xl border border-slate-900/10 bg-[var(--accent-lime)] p-3 text-[#0F172A] shadow-lg sm:-right-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-[var(--accent-lime)]">
                  <Dna className="h-4 w-4" aria-hidden="true" />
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

            {/* Floating Badge 3 (Bottom-Left, Clear of Right Card) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              style={{ transform: 'translateZ(28px)' }}
              className="ios-glass absolute bottom-20 left-0 z-20 hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold text-[var(--text-primary)] shadow-md sm:inline-flex"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-green)]" aria-hidden="true" />
              <span>{lang === 'id' ? 'Lab & Lapangan' : 'Lab & Field Ready'}</span>
            </motion.div>
          </ParallaxCard>
        </div>
      </div>
    </section>
  );
}
