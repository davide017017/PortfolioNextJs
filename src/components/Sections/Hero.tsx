import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import classNames from 'classnames';
import { FC, memo } from 'react';

import { heroData, SectionId } from '../../data/data';
import Section from '../Layout/Section';
import Socials from '../Socials';

/**
 * Hero compatta a tutta larghezza (~20vh su md+), layout orizzontale:
 * - sinistra: nome · sottotitolo + tagline (una riga)
 * - destra: social (solo icone) + bottoni CV/azioni su una riga (1×3)
 * Su mobile si impila: identità sopra, bottoni sotto (a capo se non ci stanno).
 */
const Hero: FC = memo(() => {
  const { name, subtitle, tagline, actions } = heroData;

  return (
    <Section className="shrink-0" noPadding sectionId={SectionId.Hero}>
      <div className="relative w-full overflow-hidden border-b border-ide-bg-600 bg-gradient-to-b from-ide-bg-900 to-ide-bg-800">
        {/* Pattern a puntini sottile */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(230,237,243,0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_90%)]"
        />

        <div className="relative z-10 flex flex-col gap-3 px-4 py-3 sm:px-6 md:h-[20vh] md:min-h-[100px] md:flex-row md:items-center md:justify-between md:gap-6 md:py-2 lg:px-10">
          {/* SINISTRA — identità */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <h1 className="text-xl font-bold tracking-tight text-code-white sm:text-2xl lg:text-3xl">
                {name}
              </h1>
              {subtitle && (
                <>
                  <span aria-hidden="true" className="text-code-white-dim">
                    ·
                  </span>
                  <p className="font-mono text-sm text-lavender-300 sm:text-base lg:text-lg">
                    {subtitle}
                  </p>
                </>
              )}
            </div>

            {tagline && (
              <p className="mt-1 truncate font-mono text-xs text-code-white-muted sm:text-sm">
                {tagline}
              </p>
            )}
          </div>

          {/* DESTRA — social + azioni */}
          <div className="flex min-w-0 shrink-0 items-center gap-3 md:flex-col md:items-end md:gap-2">
            <div className="hidden md:block">
              <Socials compact />
            </div>

            <div className="flex min-w-0 flex-1 flex-wrap gap-2 md:flex-none md:flex-nowrap lg:grid lg:grid-cols-3">
              {actions.map(({ href, text, primary, Icon }) => {
                const isExternal = !href.startsWith('#');

                return (
                  <a
                    className={classNames(
                      // hover = inversione sfondo/testo; nessun movimento
                      'flex min-h-[28px] grow items-center justify-center gap-1.5 whitespace-nowrap rounded border px-2 py-1 font-mono text-xs sm:px-3 sm:py-1.5',
                      'transition-[background-color,color] duration-150 ease-[ease]',
                      'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ide-bg-800',
                      primary
                        ? 'border-mint-400 text-mint-400 hover:bg-mint-400 hover:text-ide-bg-900 focus-visible:ring-mint-400'
                        : 'border-lavender-400 text-lavender-400 hover:bg-lavender-400 hover:text-ide-bg-900 focus-visible:ring-lavender-400',
                    )}
                    href={href}
                    key={text}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    target={isExternal ? '_blank' : undefined}
                  >
                    <span>{text}</span>

                    {Icon && <Icon aria-hidden="true" className="h-4 w-4" />}

                    {isExternal && (
                      <ArrowTopRightOnSquareIcon
                        aria-hidden="true"
                        className="hidden h-3.5 w-3.5 lg:block"
                      />
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
});

Hero.displayName = 'Hero';

export default Hero;
