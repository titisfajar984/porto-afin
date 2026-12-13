import { useState } from 'react';
import {
  Mail,
  MessageCircle,
  ArrowUpRight,
  Copy,
  Check,
  Download,
} from 'lucide-react';
import { PROFILE, type Lang } from '../../data/portfolio';

function LinkedInIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function ContactAndFooter({ lang }: { lang: Lang }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const socialCards = [
    {
      name: 'LinkedIn',
      handle: PROFILE.linkedinHandle,
      desc: { id: 'Profil akademik & profesional', en: 'Academic & professional profile' },
      href: PROFILE.linkedinUrl,
      icon: LinkedInIcon,
    },
    {
      name: 'Instagram',
      handle: PROFILE.instagramHandle,
      desc: { id: 'Dokumentasi visual & proyek kreatif', en: 'Visual stories & field snapshots' },
      href: PROFILE.instagramUrl,
      icon: InstagramIcon,
    },
    {
      name: 'Email',
      handle: PROFILE.email,
      desc: { id: 'Rekrutmen, QA/QC & kolaborasi riset', en: 'Recruitment, QA/QC & research inquiries' },
      href: `mailto:${PROFILE.email}`,
      icon: Mail,
    },
    {
      name: 'WhatsApp',
      handle: PROFILE.phoneDisplay,
      desc: { id: 'Respon cepat Surabaya / Blitar', en: 'Direct fast contact (Surabaya / Blitar)' },
      href: PROFILE.phoneHref,
      icon: MessageCircle,
    },
  ];

  return (
    <section id="contact">
      {/* 4-Column Social & Contact Wireframe Grid */}
      <div className="grid grid-cols-1 border-b border-[var(--border-wireframe)] sm:grid-cols-2 lg:grid-cols-4">
        {socialCards.map((card) => {
          const Icon = card.icon;
          return (
            <a
              key={card.name}
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group flex flex-col justify-between border-b border-[var(--border-wireframe)] p-6 transition-colors hover:bg-[var(--bg-subtle)] sm:odd:border-r lg:border-r lg:border-b-0 lg:last:border-r-0"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-wireframe)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors group-hover:bg-[var(--accent-lime)] group-hover:text-[#0F172A]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--text-muted-heading)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-6">
                <h3 className="text-base font-bold text-[var(--text-primary)]">{card.name}</h3>
                <p className="font-mono-tech mt-0.5 truncate text-xs font-medium text-[#EC4899] dark:text-[var(--accent-lime)]">
                  {card.handle}
                </p>
                <p className="mt-2 text-xs text-[var(--text-secondary)]">{card.desc[lang]}</p>
              </div>
            </a>
          );
        })}
      </div>

      {/* High-Contrast Dark Architectural Footer */}
      <footer className="bg-[#111111] px-6 pt-12 pb-6 text-white dark:bg-[#05080F] sm:px-10 sm:pt-16">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Col 1: Bio + Copy Email */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-12 w-12 overflow-hidden rounded-full bg-[var(--accent-lime)] p-0.5">
                <img
                  src={PROFILE.avatar}
                  alt="Muhammad Afin"
                  className="h-full w-full rounded-full object-cover"
                />
              </span>
              <div>
                <p className="text-base font-bold text-white">{PROFILE.name}</p>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                  <span>{PROFILE.availability[lang]}</span>
                </span>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-300 sm:text-sm">
              {PROFILE.address}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="cta-gradient inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 text-xs font-bold shadow-md"
              >
                <span>{lang === 'id' ? 'Kirim Email' : 'Email Me'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/15"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-lime)]" />
                    <span className="text-[var(--accent-lime)]">
                      {lang === 'id' ? 'Email Tersalin!' : 'Copied!'}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{lang === 'id' ? 'Salin Email' : 'Click to copy'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-2">
            <h4 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-slate-400">
              {lang === 'id' ? 'Navigasi' : 'Sections'}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li><a href="#about" className="hover:text-[var(--accent-lime)]">About</a></li>
              <li><a href="#competencies" className="hover:text-[var(--accent-lime)]">Competencies</a></li>
              <li><a href="#projects" className="hover:text-[var(--accent-lime)]">Projects</a></li>
              <li><a href="#experience" className="hover:text-[var(--accent-lime)]">Experience</a></li>
              <li><a href="#certificates" className="hover:text-[var(--accent-lime)]">Certificates</a></li>
            </ul>
          </div>

          {/* Col 3: Resume Downloads */}
          <div className="md:col-span-3">
            <h4 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-slate-400">
              {lang === 'id' ? 'Dokumen CV' : 'Resume PDFs'}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <a
                  href={PROFILE.cvIdUrl}
                  download
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent-lime)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>CV Muhammad Afin (ID)</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.cvCompactUrl}
                  download
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent-lime)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Muhammad Afin CV (ATS)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Connect */}
          <div className="md:col-span-2">
            <h4 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-slate-400">
              Connect
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent-lime)]"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent-lime)]"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.phoneHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent-lime)]"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Display Wordmark (Dribbble Reference Signature) */}
        <div className="overflow-hidden py-6 sm:py-8">
          <p
            aria-hidden="true"
            className="select-none text-center text-[13vw] font-extrabold leading-[0.88] tracking-tighter text-white/10 sm:text-[10vw] lg:text-[8.5rem]"
          >
            Muhammad Afin.
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 Muhammad Afin, S.Si. All Rights Reserved.</p>
          <p className="font-mono-tech">Surabaya, Indonesia · Universitas Airlangga</p>
        </div>
      </footer>
    </section>
  );
}
