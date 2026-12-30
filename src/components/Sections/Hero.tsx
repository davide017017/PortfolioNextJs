import { ArrowDownTrayIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import classNames from 'classnames';
import { FC, FocusEvent, memo, useCallback, useEffect, useRef, useState } from 'react';

import { heroData, SectionId } from '../../data/data';
import type { HeroLink } from '../../data/types';
import Section from '../Layout/Section';
import Socials from '../Socials';

const CV_MENU_ID = 'cv-menu';

// hover = inversione sfondo/testo; nessun movimento
const buttonClass =
  'flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded border px-2 font-mono text-sm transition-[background-color,color] sm:px-4 duration-150 ease-[ease] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ide-bg-800';

/** Pulsante "CV" con la scelta della versione. Esc, clic fuori o scelta lo chiudono. */
const CvMenu: FC<{ links: HeroLink[] }> = memo(({ links }) => {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggle = useCallback(() => setOpen(value => !value), []);

  const closeAndRefocus = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  // Uscendo con Tab il menu non resta aperto
  const onBlur = useCallback((e: FocusEvent<HTMLDivElement>) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAndRefocus();
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, closeAndRefocus]);

  return (
    <div className="relative" onBlur={onBlur} ref={wrapperRef}>
      <button
        aria-controls={open ? CV_MENU_ID : undefined}
        aria-expanded={open}
        className={classNames(
          buttonClass,
          'w-full border-mint-400 text-mint-400 hover:bg-mint-400 hover:text-ide-bg-900 focus-visible:ring-mint-400',
        )}
        onClick={toggle}
        ref={buttonRef}
        type="button"
      >
        CV
        <ChevronDownIcon
          aria-hidden="true"
          className={classNames('h-4 w-4 transition-transform duration-150', open && 'rotate-180')}
        />
      </button>

      {open && (
        <ul
          className="absolute left-0 top-full mt-2 w-max min-w-full rounded border border-ide-bg-600 bg-ide-bg-700 p-1 shadow-lg shadow-black/50 md:left-auto md:right-0"
          id={CV_MENU_ID}
        >
          {links.map(({ href, text }) => (
            <li key={href}>
              <a
                className="flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded px-3 font-mono text-sm text-code-white transition-colors hover:bg-ide-bg-600 hover:text-mint-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mint-400"
                href={href}
                onClick={closeAndRefocus}
                rel="noopener noreferrer"
                target="_blank"
              >
                <ArrowDownTrayIcon aria-hidden="true" className="h-4 w-4 text-mint-400" />
                {text}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
CvMenu.displayName = 'CvMenu';

/**
 * Hero compatta a tutta larghezza (~15vh su md+):
 * - sinistra: nome · sottotitolo + tagline (una riga; su mobile può andare a capo)
 * - destra: social (solo icone) sopra i pulsanti CV e contatto
 * Su mobile: identità sopra, poi i due pulsanti e i social sulla stessa riga.
 */
const Hero: FC = memo(() => {
  const { name, subtitle, tagline, cvLinks, contact } = heroData;

  return (
    <Section className="shrink-0" noPadding sectionId={SectionId.Hero}>
      {/* z-50 e niente overflow-hidden: il menu CV deve uscire dalla testata e coprire la TabBar */}
      <div className="relative z-50 w-full border-b border-ide-bg-600 bg-gradient-to-b from-ide-bg-900 to-ide-bg-800">
        {/* Pattern a puntini sottile */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(230,237,243,0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_90%)]"
        />

        <div className="relative z-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 px-4 py-3 sm:px-6 md:h-[15vh] md:min-h-[100px] md:content-center md:gap-x-6 md:gap-y-1.5 md:py-2 lg:px-10">
          {/* Identità */}
          <div className="col-span-2 min-w-0 md:col-span-1 md:row-span-2">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <h1 className="text-xl font-bold tracking-tight text-code-white sm:text-2xl lg:text-3xl">
                {name}
              </h1>
              {subtitle && (
                <>
                  <span aria-hidden="true" className="hidden text-code-white-dim sm:inline">
                    ·
                  </span>
                  <p className="font-mono text-sm text-lavender-300 sm:text-base lg:text-lg">
                    {subtitle}
                  </p>
                </>
              )}
            </div>

            {tagline && (
              <p className="mt-1 font-mono text-xs text-code-white-muted sm:text-sm md:whitespace-nowrap">
                {tagline}
              </p>
            )}
          </div>

          <div className="order-last -mr-2 md:order-none md:mr-0 md:justify-self-end">
            <Socials />
          </div>

          {/* Azioni */}
          <div className="grid grid-cols-2 gap-2 md:col-start-2 md:flex">
            <CvMenu links={cvLinks} />
            <a
              className={classNames(
                buttonClass,
                'border-lavender-400 text-lavender-400 hover:bg-lavender-400 hover:text-ide-bg-900 focus-visible:ring-lavender-400',
              )}
              href={contact.href}
            >
              {contact.text}
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
});

Hero.displayName = 'Hero';

export default Hero;
