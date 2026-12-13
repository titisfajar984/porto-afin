import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Plus, Minus, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { CERTIFICATES, FAQS, type Lang } from '../../data/portfolio';
import { ScrollReveal, ParallaxCard, DottedSpacer } from '../motion/ParallaxPrimitives';

export function CertificatesAndFaq({ lang }: { lang: Lang }) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<string>(FAQS[0].code);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % CERTIFICATES.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  return (
    <>
      {/* Certificates Gallery (12 Extracted Certificates from Page 14) */}
      <section id="certificates" className="border-b border-[var(--border-wireframe)] p-6 sm:p-10">
        <ScrollReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-lime)] px-3.5 py-1 text-xs font-bold text-[#0F172A]">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'id' ? '12 Sertifikat & Kredensial' : '12 Verified Credentials'}</span>
            </span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-4xl">
              <span className="text-[var(--text-primary)]">
                {lang === 'id' ? 'Arsip Sertifikat ' : 'Certificates & '}
              </span>
              <span className="text-[var(--text-muted-heading)]">
                {lang === 'id'
                  ? 'dari praktikum, magang & konferensi.'
                  : 'from lab assistantships, internships & symposia.'}
              </span>
            </h2>
          </div>
          <p className="text-xs font-medium text-[var(--text-secondary)]">
            {lang === 'id' ? 'Klik sertifikat untuk memperbesar' : 'Click any certificate to inspect'}
          </p>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CERTIFICATES.map((cert, idx) => (
            <ParallaxCard
              key={cert.id}
              maxTilt={6}
              onClick={() => setLightboxIdx(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxIdx(idx);
                }
              }}
              aria-label={cert.title[lang]}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-wireframe)] bg-[var(--bg-card)] p-2.5 shadow-xs hover:border-[var(--text-primary)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[var(--bg-subtle)]">
                <img
                  src={cert.image}
                  alt={cert.title[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="ios-glass absolute right-2 bottom-2 flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-primary)] opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-2.5 px-1">
                <span className="font-mono-tech block text-[10px] font-semibold text-[#EC4899] dark:text-[var(--accent-lime)]">
                  {cert.category[lang]}
                </span>
                <p className="mt-0.5 truncate text-xs font-bold text-[var(--text-primary)]">
                  {cert.title[lang]}
                </p>
              </div>
            </ParallaxCard>
          ))}
        </div>
      </section>

      {/* Lightbox Modal for Certificates */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="relative w-full max-w-3xl rounded-3xl border border-white/15 bg-[#111827] p-4 text-white shadow-2xl sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <span className="font-mono-tech text-xs text-[var(--accent-lime)]">
                    {CERTIFICATES[lightboxIdx].category[lang]}
                  </span>
                  <h3 className="text-sm font-bold sm:text-base">
                    {CERTIFICATES[lightboxIdx].title[lang]}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                  className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-white/20 hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex items-center justify-center overflow-hidden rounded-2xl bg-black/50">
                <img
                  src={CERTIFICATES[lightboxIdx].image}
                  alt={CERTIFICATES[lightboxIdx].title[lang]}
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + CERTIFICATES.length) % CERTIFICATES.length
                    )
                  }
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-4 text-xs font-semibold hover:bg-white/10"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Prev</span>
                </button>
                <span className="font-mono-tech text-xs text-slate-300">
                  {lightboxIdx + 1} / {CERTIFICATES.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % CERTIFICATES.length)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-4 text-xs font-semibold hover:bg-white/10"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAQ Accordion Section (01// - 04//) */}
      <section className="grid grid-cols-1 border-b border-[var(--border-wireframe)] lg:grid-cols-12">
        <ScrollReveal className="border-b border-[var(--border-wireframe)] p-6 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
          <span className="font-mono-tech text-xs font-semibold text-[#EC4899] dark:text-[var(--accent-lime)]">
            FAQ // RECRUITER BRIEF
          </span>
          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
            <span className="text-[var(--text-primary)]">
              {lang === 'id' ? 'Pertanyaan Umum ' : 'Quick Answers '}
            </span>
            <span className="text-[var(--text-muted-heading)]">
              {lang === 'id'
                ? 'seputar kesiapan kerja & kompetensi lab.'
                : 'for recruiters & research collaborators.'}
            </span>
          </h2>
        </ScrollReveal>

        <div className="divide-y divide-[var(--border-wireframe)] lg:col-span-7">
          {FAQS.map((faq) => {
            const isOpen = openFaq === faq.code;
            return (
              <div key={faq.code} className="p-5 sm:px-8 sm:py-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? '' : faq.code)}
                  className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-start gap-3 sm:items-center">
                    <span className="font-mono-tech pt-0.5 text-xs font-bold text-[#EC4899] dark:text-[var(--accent-lime)] sm:pt-0">
                      {faq.code}
                    </span>
                    <span className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                      {faq.question[lang]}
                    </span>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-wireframe)] text-[var(--text-primary)]">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 pl-9 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                        {faq.answer[lang]}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      <DottedSpacer label={lang === 'id' ? '06 // HUBUNGI MUHAMMAD AFIN' : '06 // CONNECT & FOOTER'} />
    </>
  );
}
