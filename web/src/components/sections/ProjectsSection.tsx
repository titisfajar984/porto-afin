import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, MapPin, Calendar, CheckCircle2, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem, type Lang } from '../../data/portfolio';
import { ParallaxCard, ScrollReveal, DottedSpacer } from '../motion/ParallaxPrimitives';

const FILTERS: Array<{ id: 'all' | 'research' | 'industry' | 'field'; label: { id: string; en: string } }> = [
  { id: 'all', label: { id: 'Semua (6)', en: 'All (6)' } },
  { id: 'research', label: { id: 'Riset', en: 'Research' } },
  { id: 'industry', label: { id: 'Industri & Magang', en: 'Industry' } },
  { id: 'field', label: { id: 'Survei Lapangan', en: 'Field Survey' } },
];

export function ProjectsSection({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<'all' | 'research' | 'industry' | 'field'>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    setActivePhotoIdx(0);
  }, [activeProject]);

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject]);

  return (
    <>
      <section id="projects" className="border-b border-[var(--border-wireframe)]">
        {/* Header + Filter Controls */}
        <ScrollReveal className="flex flex-col justify-between gap-5 border-b border-[var(--border-wireframe)] p-6 sm:p-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs font-semibold text-[#EC4899] dark:text-[var(--accent-lime)]">
              Projects 24' -&gt; 26'
            </span>
            <h2 className="mt-2 text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
              <span className="text-[var(--text-primary)]">
                {lang === 'id' ? 'Riset & Pengalaman Industri ' : 'Research & Industry '}
              </span>
              <span className="text-[var(--text-muted-heading)]">
                {lang === 'id'
                  ? 'dengan dokumentasi nyata dari lab dan lapangan.'
                  : 'backed by verified lab and field documentation.'}
              </span>
            </h2>
          </div>

          {/* Filter Pill Bar */}
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => {
              const isActive = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`relative z-0 min-h-[44px] cursor-pointer rounded-full px-4 text-xs font-bold transition-colors ${
                    isActive
                      ? 'text-[#0F172A]'
                      : 'border border-[var(--border-wireframe)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 z-0 rounded-full bg-[var(--accent-lime)]"
                    />
                  )}
                  <span className="relative z-10">{f.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* 3-Column Parallax Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, delay: idx * 0.04 }}
                className="border-b border-[var(--border-wireframe)] p-5 sm:odd:border-r lg:odd:border-r-0 lg:border-r lg:[&:nth-child(3n)]:border-r-0"
              >
                <ParallaxCard
                  maxTilt={7}
                  onClick={() => setActiveProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                  aria-label={project.title[lang]}
                  className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-wireframe)] bg-[var(--bg-card)] p-4 shadow-xs hover:border-[var(--text-primary)]"
                >
                  <div>
                    {/* Thumbnail with Parallax Zoom + Floating View Pill */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[var(--bg-subtle)]">
                      <img
                        src={project.thumbnail}
                        alt={project.title[lang]}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-90" />

                      {/* Floating Category Pill */}
                      <span className="absolute top-3 left-3 rounded-full bg-[var(--accent-lime)] px-3 py-1 text-[11px] font-bold text-[#0F172A] shadow-sm">
                        {project.categoryLabel[lang]}
                      </span>

                      {/* Floating Hover View Pill (Dribbble Reference Signature) */}
                      <span
                        style={{ transform: 'translateZ(36px)' }}
                        className="ios-glass absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-[var(--text-primary)] shadow-md transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'id' ? 'Lihat Detail' : 'View'}</span>
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div className="mt-4">
                      <div className="font-mono-tech flex items-center justify-between text-[11px] font-medium text-[var(--text-muted-heading)]">
                        <span>{project.period}</span>
                        <span>{project.gallery.length} foto</span>
                      </div>
                      <h3 className="mt-1.5 line-clamp-2 text-lg font-bold leading-snug text-[var(--text-primary)]">
                        {project.title[lang]}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                        {project.shortDesc[lang]}
                      </p>
                    </div>
                  </div>

                  {/* Tags Footer */}
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech rounded-full border border-[var(--border-wireframe)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </ParallaxCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[var(--border-wireframe)] bg-[var(--bg-card)] p-5 shadow-2xl sm:p-8"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
                className="sticky top-0 float-right flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[var(--border-wireframe)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-lime)] hover:text-[#0F172A]"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-lime)] px-3.5 py-1 text-xs font-bold text-[#0F172A]">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activeProject.categoryLabel[lang]}</span>
              </span>

              <h3
                id="modal-project-title"
                className="mt-4 pr-10 text-xl font-bold leading-snug text-[var(--text-primary)] sm:text-3xl"
              >
                {activeProject.title[lang]}
              </h3>

              <div className="mt-3 flex flex-wrap gap-4 text-xs font-medium text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#EC4899]" aria-hidden="true" />
                  <span>{activeProject.period}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                  <span>{activeProject.location}</span>
                </span>
              </div>

              {/* Active Gallery Image */}
              <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--border-wireframe)] bg-[var(--bg-subtle)]">
                <img
                  src={activeProject.gallery[activePhotoIdx] ?? activeProject.thumbnail}
                  alt={activeProject.title[lang]}
                  className="max-h-[380px] w-full object-contain bg-black/5 dark:bg-black/30"
                />
              </div>

              {/* Photo Thumbnails Strip */}
              {activeProject.gallery.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {activeProject.gallery.map((imgUrl, idx) => (
                    <button
                      key={imgUrl}
                      type="button"
                      onClick={() => setActivePhotoIdx(idx)}
                      className={`h-16 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
                        idx === activePhotoIdx
                          ? 'border-[var(--accent-lime)] scale-105'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img src={imgUrl} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <p className="mt-6 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {activeProject.fullDesc[lang]}
              </p>

              <div className="mt-6 rounded-2xl border border-[var(--border-wireframe)] bg-[var(--bg-subtle)] p-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                  {lang === 'id' ? 'Capaian & Metode Utama' : 'Key Methods & Outcomes'}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.highlights.map((hl) => (
                    <li
                      key={hl.en}
                      className="flex items-start gap-2.5 text-xs font-medium text-[var(--text-primary)] sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-green)]"
                        aria-hidden="true"
                      />
                      <span>{hl[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <DottedSpacer label={lang === 'id' ? '04 // PENGAJARAN, ORGANISASI & PENDIDIKAN' : '04 // TEACHING, LEADERSHIP & EDUCATION'} />
    </>
  );
}
