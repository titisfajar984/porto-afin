import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Users, FlaskConical, Languages, Sparkles, Check } from 'lucide-react';
import {
  TEACHING_EXPERIENCES,
  ORGANIZATIONS,
  EDUCATION,
  SOFT_SKILLS,
  type Lang,
} from '../../data/portfolio';
import { ScrollReveal, ParallaxCard, DottedSpacer } from '../motion/ParallaxPrimitives';

type ProfileTab = 'education' | 'softskills' | 'languages';

export function ExperienceAndEducation({ lang }: { lang: Lang }) {
  const [tab, setTab] = useState<ProfileTab>('education');

  return (
    <>
      <section id="experience" className="border-b border-[var(--border-wireframe)]">
        {/* Dual Light vs Dark Contrast Cards (Inspired by Dribbble Reference Pricing Cards) */}
        <div className="grid grid-cols-1 border-b border-[var(--border-wireframe)] lg:grid-cols-2">
          {/* Light Card: 4x Laboratory Teaching Assistantships */}
          <div className="border-b border-[var(--border-wireframe)] p-5 sm:p-8 lg:border-r lg:border-b-0">
            <ParallaxCard
              maxTilt={4}
              className="flex h-full flex-col justify-between rounded-3xl border border-[var(--border-wireframe)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-lime)] px-3.5 py-1 text-xs font-bold text-[#0F172A]">
                    <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Asisten Praktikum UNAIR' : 'UNAIR Teaching Assistant'}</span>
                  </span>
                  <span className="font-mono-tech text-xs font-semibold text-[var(--text-muted-heading)]">
                    2025 - 2026
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {lang === 'id'
                    ? '4 Mata Kuliah Praktikum Laboratorium & Lapangan'
                    : '4 Laboratory & Field Teaching Assistantships'}
                </h2>

                <div className="mt-6 space-y-4">
                  {TEACHING_EXPERIENCES.map((item) => (
                    <div
                      key={item.role.en}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-[var(--text-primary)]">
                          {item.role[lang]}
                        </h3>
                        <span className="font-mono-tech rounded-full bg-[var(--bg-card)] px-2.5 py-0.5 text-[11px] font-semibold text-[#EC4899] dark:text-[var(--accent-lime)]">
                          {item.students}
                        </span>
                      </div>
                      <p className="font-mono-tech mt-1 text-[11px] text-[var(--text-muted-heading)]">
                        {item.period}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.focus[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </ParallaxCard>
          </div>

          {/* High-Contrast Dark Card: Leadership & International Conferences */}
          <div className="p-5 sm:p-8">
            <ParallaxCard
              maxTilt={4}
              className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#111111] p-6 text-white shadow-xl dark:bg-[#05080F] sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-[var(--accent-lime)]">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Kepemimpinan & Konferensi' : 'Leadership & Symposia'}</span>
                  </span>
                  <span className="font-mono-tech text-xs font-semibold text-slate-400">
                    2023 - 2026
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
                  {lang === 'id'
                    ? 'HIMBIO UNAIR, Konferensi Internasional & Pengabdian'
                    : 'Student Leadership, International Symposia & Outreach'}
                </h2>

                <div className="mt-6 space-y-3.5">
                  {ORGANIZATIONS.map((org) => (
                    <div
                      key={org.org}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-white">{org.org}</h3>
                        <span className="font-mono-tech text-[11px] font-semibold text-[var(--accent-lime)]">
                          {org.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-pink-300">
                        {org.role[lang]} · {org.location}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {org.summary[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </ParallaxCard>
          </div>
        </div>

        {/* Tabbed Education, Soft Skills & Language Panel */}
        <ScrollReveal className="p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h3 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              {lang === 'id'
                ? 'Latar Belakang Pendidikan, Bahasa & Soft Skills'
                : 'Academic Background, Languages & Soft Skills'}
            </h3>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'education', icon: GraduationCap, label: { id: 'Pendidikan', en: 'Education' } },
                  { id: 'softskills', icon: Sparkles, label: { id: 'Soft Skills', en: 'Soft Skills' } },
                  { id: 'languages', icon: Languages, label: { id: 'Bahasa & ELPT', en: 'Languages' } },
                ] as const
              ).map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`relative z-0 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-bold transition-colors ${
                      active
                        ? 'text-[#0F172A]'
                        : 'border border-[var(--border-wireframe)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="profile-tab-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 z-0 rounded-full bg-[var(--accent-lime)]"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                    <span className="relative z-10">{t.label[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {tab === 'education' && (
              <motion.div
                key="education"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2"
              >
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.school}
                    className="rounded-2xl border border-[var(--border-wireframe)] bg-[var(--bg-subtle)] p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech rounded-full bg-[var(--accent-lime)] px-3 py-1 text-xs font-bold text-[#0F172A]">
                        {edu.score}
                      </span>
                      <span className="font-mono-tech text-xs font-medium text-[var(--text-muted-heading)]">
                        {edu.period}
                      </span>
                    </div>
                    <h4 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                      {edu.school}
                    </h4>
                    <p className="text-sm font-semibold text-[#EC4899] dark:text-[var(--accent-lime)]">
                      {edu.degree[lang]}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {edu.details[lang]}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {tab === 'softskills' && (
              <motion.div
                key="softskills"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3"
              >
                {SOFT_SKILLS[lang].map((sk) => (
                  <div
                    key={sk}
                    className="flex items-center gap-3 rounded-2xl border border-[var(--border-wireframe)] bg-[var(--bg-subtle)] p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-lime)] text-[#0F172A]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-bold text-[var(--text-primary)]">{sk}</span>
                  </div>
                ))}
              </motion.div>
            )}

            {tab === 'languages' && (
              <motion.div
                key="languages"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2"
              >
                <div className="rounded-2xl border border-[var(--border-wireframe)] bg-[var(--bg-subtle)] p-6">
                  <span className="font-mono-tech text-xs font-semibold text-[#EC4899] dark:text-[var(--accent-lime)]">
                    NATIVE FLUENCY
                  </span>
                  <h4 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                    Bahasa Indonesia (Native)
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {lang === 'id'
                      ? 'Komunikasi ilmiah, penulisan laporan survei AMDAL, publikasi artikel, serta penyampaian materi praktikum dan seminar.'
                      : 'Scientific reporting, AMDAL survey documentation, manuscript writing, and academic workshop facilitation.'}
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--border-wireframe)] bg-[var(--bg-subtle)] p-6">
                  <span className="font-mono-tech text-xs font-semibold text-[#F97316]">
                    CERTIFIED ELPT
                  </span>
                  <h4 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                    English (Basic - ELPT Certified)
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {lang === 'id'
                      ? 'Memiliki sertifikasi English Language Proficiency Test (ELPT) serta pengalaman membaca literatur biologis, protokol lab, dan konferensi internasional (ICB3 & KAJS).'
                      : 'Holds an English Language Proficiency Test (ELPT) credential with hands-on conference experience at ICB3 and KAJS.'}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </ScrollReveal>
      </section>

      <DottedSpacer label={lang === 'id' ? '05 // SERTIFIKAT & TANYA JAWAB' : '05 // CERTIFICATES & FAQ'} />
    </>
  );
}
