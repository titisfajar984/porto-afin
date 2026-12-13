import { useState } from 'react';
import { motion } from 'framer-motion';
import { Microscope, Dna, BarChart3, Camera, CheckCircle2, ArrowRight } from 'lucide-react';
import {
  PROFILE,
  TOOL_SEGMENTS,
  TOOL_CARDS,
  VALUE_PILLS,
  type Lang,
} from '../../data/portfolio';
import { ScrollReveal, ParallaxCard, DottedSpacer } from '../motion/ParallaxPrimitives';

const TOOL_ICONS = [Microscope, BarChart3, Camera];

export function AboutAndTools({ lang }: { lang: Lang }) {
  const [activeSegId, setActiveSegId] = useState<string>(TOOL_SEGMENTS[0].id);
  const activeSeg = TOOL_SEGMENTS.find((s) => s.id === activeSegId) ?? TOOL_SEGMENTS[0];
  const ah = PROFILE.aboutHeadline[lang];

  // Build SVG donut ring geometry
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  let cumulativePct = 0;

  return (
    <>
      <section id="about" className="border-b border-[var(--border-wireframe)]">
        {/* Top 2-Column Split: Interactive Competency Ring + About Narrative */}
        <div className="grid grid-cols-1 border-b border-[var(--border-wireframe)] lg:grid-cols-12">
          {/* Left: Interactive Segmented Ring Chart */}
          <ScrollReveal className="relative flex flex-col items-center justify-center border-b border-[var(--border-wireframe)] bg-[var(--bg-subtle)] p-6 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
            <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
              <svg viewBox="0 0 220 220" className="h-full w-full -rotate-90">
                {TOOL_SEGMENTS.map((seg) => {
                  const segLength = (seg.pct / 100) * circumference;
                  const gap = 8;
                  const dashArray = `${Math.max(0, segLength - gap)} ${circumference}`;
                  const dashOffset = -((cumulativePct / 100) * circumference);
                  cumulativePct += seg.pct;
                  const isSelected = seg.id === activeSegId;

                  return (
                    <motion.circle
                      key={seg.id}
                      cx="110"
                      cy="110"
                      r={radius}
                      fill="transparent"
                      stroke={seg.color}
                      strokeWidth={isSelected ? 24 : 18}
                      strokeLinecap="round"
                      strokeDasharray={dashArray}
                      strokeDashoffset={dashOffset}
                      className="cursor-pointer transition-all duration-300"
                      onMouseEnter={() => setActiveSegId(seg.id)}
                      onClick={() => setActiveSegId(seg.id)}
                      whileHover={{ scale: 1.02 }}
                    />
                  );
                })}
              </svg>

              {/* Center Display */}
              <div className="absolute inset-10 flex flex-col items-center justify-center rounded-full border border-[var(--border-wireframe)] bg-[var(--bg-card)] p-4 text-center shadow-sm">
                <span className="font-mono-tech text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
                  {activeSeg.pct}%
                </span>
                <span className="mt-1 text-xs font-bold text-[var(--text-primary)]">
                  {activeSeg.label[lang]}
                </span>
                <span className="mt-1 text-[10px] text-[var(--text-secondary)]">
                  {lang === 'id' ? 'Klik / hover segmen' : 'Click / hover ring'}
                </span>
              </div>

              {/* Floating Tool Badges */}
              <span className="ios-glass absolute top-2 left-2 flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-primary)] shadow-md">
                <Dna className="h-5 w-5 text-[#EC4899]" aria-hidden="true" />
              </span>
              <span className="ios-glass absolute right-2 bottom-2 flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-primary)] shadow-md">
                <Microscope className="h-5 w-5 text-[#F97316]" aria-hidden="true" />
              </span>
            </div>

            {/* Active Segment Legend Pill */}
            <div className="mt-6 w-full max-w-sm rounded-2xl border border-[var(--border-wireframe)] bg-[var(--bg-card)] p-4 text-center">
              <div className="mb-2 flex flex-wrap justify-center gap-1.5">
                {TOOL_SEGMENTS.map((seg) => (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => setActiveSegId(seg.id)}
                    className={`min-h-[36px] cursor-pointer rounded-full px-3 text-[11px] font-semibold transition-all ${
                      seg.id === activeSegId
                        ? 'bg-[#111111] text-white dark:bg-[var(--accent-lime)] dark:text-[#090D16]'
                        : 'border border-[var(--border-wireframe)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {seg.pct}%
                  </button>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {activeSeg.desc[lang]}
              </p>
            </div>
          </ScrollReveal>

          {/* Right: Two-Tone Bio & CTA */}
          <ScrollReveal delay={0.1} className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
            <div>
              <span className="font-mono-tech inline-flex items-center rounded-full border border-[var(--border-wireframe)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)]">
                {lang === 'id' ? '02 // PROFIL & KEAHLIAN' : '02 // ABOUT & WORKFLOW'}
              </span>

              <h2 className="mt-5 text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
                <span className="text-[var(--text-primary)]">{ah.strong1} </span>
                <span className="text-[var(--text-muted-heading)]">{ah.muted1}</span>
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {PROFILE.aboutParagraphs[lang].map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#competencies"
                className="cta-gradient inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-bold shadow-md transition-transform hover:scale-[1.02]"
              >
                <span>{lang === 'id' ? 'Eksplorasi Kompetensi' : 'Explore Competencies'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                PyMOL · PyRx · SPSS · GraphPad · 16S rRNA NGS
              </span>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom 3-Column Tool & Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3">
          {TOOL_CARDS.map((card, idx) => {
            const Icon = TOOL_ICONS[idx % TOOL_ICONS.length];
            return (
              <div
                key={card.badge}
                className="border-b border-[var(--border-wireframe)] p-5 sm:p-7 md:border-r md:border-b-0 md:last:border-r-0"
              >
                <ParallaxCard
                  maxTilt={5}
                  className="group rounded-2xl border border-[var(--border-wireframe)] bg-[var(--bg-card)] p-5 shadow-xs hover:border-[var(--text-primary)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-lime)] text-[#0F172A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-tech rounded-full border border-[var(--border-wireframe)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                    {card.title[lang]}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {card.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-medium text-[var(--text-secondary)] sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-green)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </ParallaxCard>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tilted Value-Prop Pill Cloud (from Dribbble Image 2 Collage) */}
      <section className="overflow-hidden border-b border-[var(--border-wireframe)] bg-[var(--bg-subtle)] px-4 py-8 sm:px-8 sm:py-10">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {VALUE_PILLS.map((pill, idx) => {
            const toneClass =
              pill.tone === 'lime'
                ? 'bg-[var(--accent-lime)] text-[#0F172A] border-slate-900/15'
                : pill.tone === 'dark'
                  ? 'bg-[#111111] text-white border-white/15 dark:bg-white dark:text-[#090D16]'
                  : 'bg-[var(--bg-card)] text-[var(--text-primary)] border-[var(--border-wireframe)]';
            return (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.9, rotate: pill.tilt * 2 }}
                whileInView={{ opacity: 1, scale: 1, rotate: pill.tilt }}
                whileHover={{ scale: 1.07, rotate: 0, y: -4 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: idx * 0.04 }}
                className={`cursor-default rounded-full border px-4 py-2 text-xs font-bold shadow-xs sm:text-sm ${toneClass}`}
              >
                {pill.text[lang]}
              </motion.span>
            );
          })}
        </div>
      </section>

      <DottedSpacer label={lang === 'id' ? '02 // KOMPETENSI UTAMA' : '02 // CORE COMPETENCIES'} />
    </>
  );
}
