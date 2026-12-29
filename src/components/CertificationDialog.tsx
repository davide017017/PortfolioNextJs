import Image from 'next/image';
import { FC, KeyboardEvent, memo, MouseEvent, useCallback, useEffect, useRef } from 'react';

import type { Certification } from '@/data/types';
import { encodePath, formatDate, previewFromPdf } from '@/utils/certifications';

interface CertificationDialogProps {
  cert: Certification;
  position: number;
  total: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const TITLE_ID = 'certification-dialog-title';

const actionClass =
  'inline-flex min-h-[28px] min-w-[28px] items-center justify-center rounded border border-ide-bg-500 px-2 py-1 font-mono text-xs text-code-white-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mint-400';

/** Usa <dialog> nativo: blocco del focus ed Esc sono gestiti dal browser. */
const CertificationDialog: FC<CertificationDialogProps> = memo(
  ({ cert, position, total, onClose, onNext, onPrev }) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) dialog.showModal();
      closeRef.current?.focus();
    }, []);

    const close = useCallback(() => dialogRef.current?.close(), []);

    const onBackdropClick = useCallback(
      (e: MouseEvent<HTMLDialogElement>) => {
        if (e.target === e.currentTarget) close();
      },
      [close],
    );

    const onKeyDown = useCallback(
      (e: KeyboardEvent<HTMLDialogElement>) => {
        if (e.key === 'ArrowLeft') onPrev();
        if (e.key === 'ArrowRight') onNext();
      },
      [onNext, onPrev],
    );

    return (
      <dialog
        aria-labelledby={TITLE_ID}
        className="m-auto w-[calc(100%-2rem)] max-w-5xl rounded-xl border border-ide-bg-600 bg-ide-bg-800 p-0 text-code-white shadow-2xl backdrop:bg-ide-bg-900/80 backdrop:backdrop-blur-sm"
        onClick={onBackdropClick}
        onClose={onClose}
        onKeyDown={onKeyDown}
        ref={dialogRef}
      >
        <div className="p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-code-white" id={TITLE_ID}>
                {cert.title}
              </h3>
              <p className="font-mono text-xs text-code-white-muted">
                {cert.issuer} • {formatDate(cert.date)}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <a
                className={`${actionClass} hover:border-sky-soft-400/60 hover:text-sky-soft-300`}
                href={encodePath(cert.pdfUrl)}
                rel="noopener noreferrer"
                target="_blank"
              >
                Apri PDF
              </a>
              <a
                className={`${actionClass} hover:border-mint-400/60 hover:text-mint-300`}
                download
                href={encodePath(cert.pdfUrl)}
              >
                Download
              </a>
              <button
                aria-label="Chiudi"
                className={`${actionClass} hover:border-peach-400/60 hover:text-peach-300`}
                onClick={close}
                ref={closeRef}
                type="button"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-ide-bg-600 bg-ide-bg-900">
            <Image
              alt={`Anteprima: ${cert.title}`}
              className="mx-auto h-auto max-h-[70vh] w-full object-contain"
              height={1131}
              key={cert.pdfUrl}
              sizes="(min-width: 1024px) 992px, 100vw"
              src={encodePath(previewFromPdf(cert.pdfUrl))}
              width={1600}
            />
          </div>

          <div className="mt-3 flex items-center justify-between">
            <button
              aria-label="Attestato precedente"
              className={`${actionClass} hover:border-mint-400/60 hover:text-mint-300`}
              onClick={onPrev}
              type="button"
            >
              ←
            </button>
            <span aria-live="polite" className="font-mono text-xs text-code-white-dim">
              {position} / {total}
            </span>
            <button
              aria-label="Attestato successivo"
              className={`${actionClass} hover:border-mint-400/60 hover:text-mint-300`}
              onClick={onNext}
              type="button"
            >
              →
            </button>
          </div>
        </div>
      </dialog>
    );
  },
);

CertificationDialog.displayName = 'CertificationDialog';
export default CertificationDialog;
