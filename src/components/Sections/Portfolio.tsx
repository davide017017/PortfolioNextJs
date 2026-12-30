import { ArrowTopRightOnSquareIcon, CodeBracketIcon } from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Image from 'next/image';
import { FC, memo, useEffect, useState } from 'react';

import Section from '@/components/Layout/Section';
import { portfolioItems, SectionId } from '@/data/data';
import type { PortfolioItem, StackGroup } from '@/data/types';
import { useTilt } from '@/utils/useTilt';

type Glow = 'mint' | 'peach';

const glowStyles: Record<Glow, { card: string; halo: string; cta: string; ring: string }> = {
  mint: {
    card: 'hover:border-mint-400/50 hover:shadow-[0_0_36px_-8px_rgba(168,216,185,0.5)]',
    halo: 'bg-[radial-gradient(80%_60%_at_50%_0%,rgba(168,216,185,0.18),transparent_70%)]',
    cta: 'border-mint-400/50 text-mint-300 hover:bg-mint-400 hover:text-ide-bg-900',
    ring: 'focus-visible:ring-mint-400',
  },
  peach: {
    card: 'hover:border-peach-400/50 hover:shadow-[0_0_36px_-8px_rgba(244,184,160,0.5)]',
    halo: 'bg-[radial-gradient(80%_60%_at_50%_0%,rgba(244,184,160,0.18),transparent_70%)]',
    cta: 'border-peach-400/50 text-peach-300 hover:bg-peach-400 hover:text-ide-bg-900',
    ring: 'focus-visible:ring-peach-400',
  },
};

// Stessi colori della pagina Skills per frontend e backend
const stackColors: Record<StackGroup['group'], string> = {
  frontend: 'text-mint-300',
  backend: 'text-lavender-300',
  mobile: 'text-peach-300',
};

// Le anteprime sono 1200×630 (circa 2:1): stessa proporzione, così si vedono intere
const imageBoxClass = 'relative aspect-[40/21] w-full shrink-0 border-b border-ide-bg-600';

const linkClass =
  'flex min-h-[40px] grow items-center justify-center gap-1.5 whitespace-nowrap rounded border px-2 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2';

const PortfolioCard: FC<{ item: PortfolioItem; glow: Glow }> = memo(({ item, glow }) => {
  const tiltRef = useTilt<HTMLElement>();
  const styles = glowStyles[glow];

  return (
    <article
      className={classNames(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ide-bg-600 bg-ide-bg-800',
        'transition-[border-color,box-shadow] duration-300',
        styles.card,
      )}
      ref={tiltRef}
    >
      {/* Alone pastello in hover */}
      <span
        aria-hidden="true"
        className={classNames(
          'pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100',
          styles.halo,
        )}
      />

      {/* Immagine e titolo aprono il sito */}
      <a
        aria-label={`${item.title}: apri il sito`}
        className={classNames(
          'block rounded-t-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-inset',
          styles.ring,
        )}
        href={item.url}
        rel="noopener noreferrer"
        target="_blank"
      >
        <div className={classNames(imageBoxClass, 'overflow-hidden bg-ide-bg-900')}>
          <Image
            alt={`Anteprima di ${item.title}`}
            className={classNames(
              item.imageClass,
              'transition-transform duration-500 group-hover:scale-[1.03]',
            )}
            fill
            loading="eager"
            sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            src={item.image}
          />
        </div>
        <h3 className="px-4 pt-3 text-base xl:px-3 font-semibold text-code-white">{item.title}</h3>
      </a>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-1 xl:px-3 xl:pb-3">
        <p className="text-sm leading-snug text-code-white-muted">{item.description}</p>

        <div className="mb-4 mt-3 flex flex-col gap-2.5">
          {item.stack.map(({ group, technologies }) => (
            <div key={group}>
              <h4 className={classNames('mb-1 font-mono text-[11px]', stackColors[group])}>
                <span aria-hidden="true" className="text-code-white-dim">
                  {'// '}
                </span>
                {group}
              </h4>
              <ul className="flex flex-wrap gap-1">
                {technologies.map(technology => (
                  <li
                    className={classNames(
                      'whitespace-nowrap rounded border border-ide-bg-600 bg-ide-bg-700 px-1.5 py-px font-mono text-[11px]',
                      stackColors[group],
                    )}
                    key={technology}
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-auto flex gap-2">
          <a
            aria-label={`Apri il sito di ${item.title}`}
            className={classNames(linkClass, styles.cta, styles.ring)}
            href={item.url}
            rel="noopener noreferrer"
            target="_blank"
          >
            Sito
            <ArrowTopRightOnSquareIcon aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
          {item.codeUrl && (
            <a
              aria-label={`Codice di ${item.title}`}
              className={classNames(
                linkClass,
                'border-ide-bg-500 text-code-white-muted hover:bg-ide-bg-700 hover:text-code-white',
                styles.ring,
              )}
              href={item.codeUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Codice
              <CodeBracketIcon aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
});
PortfolioCard.displayName = 'PortfolioCard';

// lg: 6 colonne con card da 2, così due card rimaste nell'ultima riga si possono centrare.
// xl+: cinque card sulla stessa riga
const gridClass =
  'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5 xl:gap-3 2xl:gap-4';
const itemClass =
  'lg:col-span-2 xl:col-span-1 lg:max-xl:[&:nth-child(3n+1):nth-last-child(2)]:col-start-2';

const SkeletonCard: FC = memo(() => (
  <li
    className={classNames(
      itemClass,
      'animate-pulse overflow-hidden rounded-2xl border border-ide-bg-600 bg-ide-bg-800',
    )}
  >
    <div className={classNames(imageBoxClass, 'bg-ide-bg-700')} />
    <div className="px-4 pb-4 pt-3 xl:px-3 xl:pb-3">
      <div className="h-6 w-1/2 rounded bg-ide-bg-600" />
      <div className="mt-1 h-5 rounded bg-ide-bg-700" />
      <div className="mb-4 mt-3 h-24 rounded bg-ide-bg-700" />
      <div className="h-10 rounded bg-ide-bg-700" />
    </div>
  </li>
));
SkeletonCard.displayName = 'SkeletonCard';

const Portfolio: FC = memo(() => {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    <Section sectionId={SectionId.Portfolio} sectionTitle="progetti" wide>
      <ul aria-busy={!ready} className={gridClass}>
        {portfolioItems.map((item, i) =>
          ready ? (
            <li className={itemClass} key={item.url}>
              <PortfolioCard glow={i % 2 === 0 ? 'mint' : 'peach'} item={item} />
            </li>
          ) : (
            <SkeletonCard key={item.url} />
          ),
        )}
      </ul>
    </Section>
  );
});
Portfolio.displayName = 'Portfolio';

export default Portfolio;
