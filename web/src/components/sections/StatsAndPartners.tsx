import { motion } from 'framer-motion';
import { Building2, FlaskConical, Leaf, Bird, BookOpen, Film } from 'lucide-react';
import { STATS, PARTNERS, type Lang } from '../../data/portfolio';
import { ScrollReveal, DottedSpacer } from '../motion/ParallaxPrimitives';

const PARTNER_ICONS = [BookOpen, Leaf, FlaskConical, Bird, Building2, Film];

export function StatsAndPartners({ lang }: { lang: Lang }) {
  return (
    <>
      {/* 4-Column Architectural Stats Strip */}
      <section aria-label="Key Metrics" className="grid grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.value}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="group flex flex-col justify-between border-b border-[var(--border-wireframe)] p-5 transition-colors hover:bg-[var(--bg-subtle)] sm:p-7 odd:border-r lg:border-r lg:last:border-r-0"
          >
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                {stat.value}
              </span>
              <span className="font-mono-tech text-base font-bold text-[#EC4899] dark:text-[var(--accent-lime)] sm:text-xl">
                {stat.suffix}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {stat.label[lang]}
            </p>
          </motion.div>
        ))}
      </section>

      <DottedSpacer label={lang === 'id' ? '01 // REKAM JEJAK & MITRA' : '01 // TRUSTED EXPERIENCE'} />

      {/* Academic & Industry Partners 3x2 Wireframe Grid */}
      <section className="grid grid-cols-1 border-b border-[var(--border-wireframe)] lg:grid-cols-12">
        <ScrollReveal className="flex flex-col justify-between border-b border-[var(--border-wireframe)] p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0">
          <div>
            <div className="flex -space-x-2">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--bg-primary)] bg-[var(--accent-lime)] text-xs font-bold text-[#0F172A]"
                >
                  {['Lab', 'QA', 'Bio'][i]}
                </span>
              ))}
            </div>
            <h2 className="mt-5 text-xl font-bold leading-snug text-[var(--text-primary)] sm:text-2xl">
              {lang === 'id'
                ? 'Dipercaya di laboratorium akademik, industri, dan survei lapangan.'
                : 'Proven across academic laboratories, industry QA, and field surveys.'}
            </h2>
          </div>

          <div className="mt-6 flex items-center gap-3 border-t border-[var(--border-wireframe)] pt-4">
            <span className="font-mono-tech rounded-full bg-[var(--accent-lime)] px-3 py-1 text-xs font-bold text-[#0F172A]">
              4x Lab TA
            </span>
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              {lang === 'id' ? '4 Magang & Proyek Industri' : '4 Internships & Field Projects'}
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
          {PARTNERS.map((partner, idx) => {
            const Icon = PARTNER_ICONS[idx % PARTNER_ICONS.length];
            return (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group flex flex-col justify-between border-b border-[var(--border-wireframe)] p-6 transition-colors hover:bg-[var(--bg-subtle)] sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(n+4)]:border-b-0"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-wireframe)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors group-hover:border-[#0F172A] group-hover:bg-[var(--accent-lime)] group-hover:text-[#0F172A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono-tech text-[11px] font-medium text-[var(--text-muted-heading)]">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-5">
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">{partner.name}</h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">{partner.role[lang]}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
