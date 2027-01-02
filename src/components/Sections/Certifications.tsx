import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import { FC, KeyboardEvent, memo, useCallback, useRef, useState } from 'react';

import CertificationDialog from '@/components/CertificationDialog';
import Section from '@/components/Layout/Section';
import { certificationPdfs, courses, featuredCertifications, SectionId } from '@/data/data';
import type { Certification } from '@/data/types';
import {
  encodePath,
  formatDate,
  formatMonth,
  previewFromPdf,
  thumbFromPdf,
} from '@/utils/certifications';
import { useTilt } from '@/utils/useTilt';

const total = certificationPdfs.length;

// Sotto lg: riga compatta (miniatura a sinistra). lg+: card verticale
const FeaturedCard: FC<{ cert: Certification }> = memo(({ cert }) => {
  const tiltRef = useTilt<HTMLDivElement>();

  return (
    <div
      className="group flex h-full w-full flex-col items-center rounded-2xl border border-ide-bg-600 bg-ide-bg-800 p-3 transition-[border-color,box-shadow] duration-300 hover:border-lavender-400/50 hover:shadow-[0_0_32px_-8px_rgba(184,179,233,0.5)] lg:p-5 lg:text-center"
      ref={tiltRef}
    >
      <a
        className="flex w-full items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender-400 lg:flex-col lg:gap-0"
        href={encodePath(cert.pdfUrl)}
        rel="noopener noreferrer"
        target="_blank"
      >
        <div className="w-24 shrink-0 overflow-hidden rounded-lg border border-ide-bg-600 bg-ide-bg-900 sm:w-32 lg:w-64 lg:max-w-full">
          <Image
            alt=""
            className="h-auto w-full object-contain"
            height={247}
            loading="eager"
            src={previewFromPdf(cert.pdfUrl)}
            width={320}
          />
        </div>

        <span className="flex min-w-0 flex-1 flex-col items-start lg:mt-4 lg:flex-none lg:items-center">
          <span className="text-sm font-semibold text-code-white sm:text-base">{cert.title}</span>
          <span className="mt-1 font-mono text-xs text-code-white-muted">
            {cert.issuer} • {formatDate(cert.date)}
          </span>

          <span className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-lavender-300 opacity-70 transition-opacity group-hover:opacity-100 lg:mt-3">
            apri_pdf
            <ArrowTopRightOnSquareIcon aria-hidden="true" className="h-3.5 w-3.5" />
          </span>
        </span>
      </a>
    </div>
  );
});
FeaturedCard.displayName = 'FeaturedCard';

const arrowClass =
  'min-h-[28px] min-w-[28px] rounded border border-ide-bg-500 px-2 py-1 font-mono text-xs text-code-white-muted transition-colors hover:border-mint-400/60 hover:text-mint-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-mint-400';

const Certifications: FC = memo(() => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  // Posizione di scroll e indice sono proporzionali: così anche il primo e l'ultimo
  // attestato sono raggiungibili dai puntini.
  const goTo = useCallback((i: number) => {
    const next = (i + total) % total;
    setIndex(next);
    const list = listRef.current;
    if (!list) return;
    const max = list.scrollHeight - list.clientHeight;
    list.scrollTo({ top: (next / (total - 1)) * max, behavior: 'smooth' });
  }, []);

  const onScroll = useCallback(() => {
    const list = listRef.current;
    if (!list || open) return;
    const max = list.scrollHeight - list.clientHeight;
    if (max > 0) setIndex(Math.round((list.scrollTop / max) * (total - 1)));
  }, [open]);

  const openAt = useCallback((i: number) => {
    openerRef.current = itemRefs.current[i];
    setIndex(i);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus();
  }, []);

  const showPrev = useCallback(() => setIndex(i => (i - 1 + total) % total), []);
  const showNext = useCallback(() => setIndex(i => (i + 1) % total), []);

  const onListKeyDown = useCallback((e: KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    const current = itemRefs.current.findIndex(el => el === document.activeElement);
    const target = itemRefs.current[current + (e.key === 'ArrowDown' ? 1 : -1)];
    if (current === -1 || !target) return;
    e.preventDefault();
    target.focus();
  }, []);

  return (
    <Section sectionId={SectionId.Certifications} sectionTitle="certificazioni">
      <ul className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-8">
        {featuredCertifications.map(cert => (
          <li key={cert.pdfUrl}>
            <FeaturedCard cert={cert} />
          </li>
        ))}
      </ul>

      <div className="mt-6 lg:mt-8">
        <h3 className="mb-3 font-mono text-sm text-lavender-300">
          <span aria-hidden="true" className="text-code-white-dim">
            {'// '}
          </span>
          corsi
        </h3>
        <ul aria-label="Corsi" className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-8">
          {courses.map(course => (
            <li
              className="flex items-center gap-3 rounded-xl border border-ide-bg-600 bg-ide-bg-800 p-3"
              key={course.verifyUrl}
            >
              <Image
                alt=""
                className="h-14 w-14 shrink-0"
                height={56}
                src={course.badgeUrl}
                width={56}
              />
              {/* Tra lg e 2xl le tre colonne sono strette: "Verifica" va sotto il testo */}
              <div className="flex min-w-0 flex-1 items-center justify-between gap-3 lg:max-2xl:flex-col lg:max-2xl:items-start lg:max-2xl:gap-2">
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-code-white">
                    {course.title}
                  </span>
                  <span className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-code-white-muted">
                    <span>{course.issuer}</span>
                    <span className="rounded bg-mint-400/10 px-1.5 py-[2px] text-[10px] text-mint-300">
                      {formatMonth(course.date)}
                    </span>
                  </span>
                </span>
                <a
                  aria-label={`Verifica ${course.title} (apre in una nuova scheda)`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded font-mono text-xs text-lavender-300 opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender-400"
                  href={course.verifyUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Verifica
                  <ArrowTopRightOnSquareIcon aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-6 lg:mt-12">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-mono text-sm text-lavender-300">
            <span aria-hidden="true" className="text-code-white-dim">
              {'// '}
            </span>
            altri_attestati (PDF)
          </h3>
          <div className="flex items-center gap-2">
            <button
              aria-label="Precedente"
              className={arrowClass}
              onClick={() => goTo(index - 1)}
              type="button"
            >
              ↑
            </button>
            <button
              aria-label="Successivo"
              className={arrowClass}
              onClick={() => goTo(index + 1)}
              type="button"
            >
              ↓
            </button>
          </div>
        </div>

        <ul
          aria-label="Altri attestati"
          className="flex h-[50vh] flex-col gap-3 overflow-y-auto rounded-xl p-0.5 pr-2 md:pr-8"
          onKeyDown={onListKeyDown}
          onScroll={onScroll}
          ref={listRef}
        >
          {certificationPdfs.map((cert, i) => (
            <li key={cert.pdfUrl}>
              <button
                aria-haspopup="dialog"
                className={`group relative flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-mint-400/60 ${
                  i === index
                    ? 'border-mint-400/60 bg-ide-bg-700 ring-1 ring-mint-400/30'
                    : 'border-ide-bg-600 bg-ide-bg-800 hover:border-ide-bg-500'
                }`}
                onClick={() => openAt(i)}
                ref={el => {
                  itemRefs.current[i] = el;
                }}
                type="button"
              >
                <span className="flex h-[72px] w-[120px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-ide-bg-900 ring-1 ring-ide-bg-600 lg:h-[96px] lg:w-[160px]">
                  <Image
                    alt=""
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    height={96}
                    src={encodePath(thumbFromPdf(cert.pdfUrl))}
                    width={160}
                  />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-code-white">{cert.title}</span>
                  <span className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-code-white-muted">
                    <span>{cert.issuer}</span>
                    <span className="rounded bg-mint-400/10 px-1.5 py-[2px] text-[10px] text-mint-300">
                      {formatDate(cert.date)}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="mt-2 hidden items-center gap-2 font-mono text-[11px] text-mint-300 opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:inline-flex"
                  >
                    apri_anteprima →
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="pointer-events-none absolute bottom-0 right-0 top-10 hidden items-center md:flex">
          <div className="pointer-events-auto flex flex-col items-center">
            {certificationPdfs.map((cert, i) => (
              <button
                aria-current={i === index ? 'true' : undefined}
                aria-label={`Vai a: ${cert.title}`}
                className="group/dot flex h-6 w-6 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-mint-400"
                key={cert.pdfUrl}
                onClick={() => goTo(i)}
                type="button"
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-all ${
                    i === index
                      ? 'scale-110 bg-mint-400 ring-2 ring-mint-400/30'
                      : 'bg-code-white-dim group-hover/dot:bg-code-white-muted'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {open && (
        <CertificationDialog
          cert={certificationPdfs[index]}
          onClose={close}
          onNext={showNext}
          onPrev={showPrev}
          position={index + 1}
          total={total}
        />
      )}
    </Section>
  );
});

Certifications.displayName = 'Certifications';
export default Certifications;
