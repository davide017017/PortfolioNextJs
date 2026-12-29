import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Image from 'next/image';
import Link from 'next/link';
import { FC, memo, useEffect, useState } from 'react';

import Section from '@/components/Layout/Section';
import { portfolioItems, SectionId } from '@/data/data';
import type { PortfolioItem } from '@/data/types';
import { useTilt } from '@/utils/useTilt';

type Glow = 'mint' | 'peach';

const glowStyles: Record<Glow, { card: string; halo: string; cta: string }> = {
  mint: {
    card: 'hover:border-mint-400/50 hover:shadow-[0_0_36px_-8px_rgba(168,216,185,0.5)] focus-visible:ring-mint-400',
    halo: 'bg-[radial-gradient(80%_60%_at_50%_0%,rgba(168,216,185,0.18),transparent_70%)]',
    cta: 'border-mint-400/50 text-mint-300',
  },
  peach: {
    card: 'hover:border-peach-400/50 hover:shadow-[0_0_36px_-8px_rgba(244,184,160,0.5)] focus-visible:ring-peach-400',
    halo: 'bg-[radial-gradient(80%_60%_at_50%_0%,rgba(244,184,160,0.18),transparent_70%)]',
    cta: 'border-peach-400/50 text-peach-300',
  },
};

const PortfolioCard: FC<{ item: PortfolioItem; glow: Glow }> = memo(({ item, glow }) => {
  const tiltRef = useTilt<HTMLAnchorElement>();
  const styles = glowStyles[glow];

  return (
    <Link
      aria-label={`Apri progetto: ${item.title}`}
      className={classNames(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ide-bg-600 bg-ide-bg-800',
        'transition-[border-color,box-shadow] duration-300',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ide-bg-900',
        styles.card,
      )}
      href={item.url}
      ref={tiltRef}
      rel="noopener noreferrer"
      target="_blank"
    >
      {/* Alone pastello in hover */}
      <span
        aria-hidden="true"
        className={classNames(
          'pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100',
          styles.halo,
        )}
      />

      <div className="relative h-32 w-full shrink-0 overflow-hidden border-b border-ide-bg-600 bg-ide-bg-900 xl:h-28 2xl:h-40">
        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]">
          <Image
            alt={`Anteprima di ${item.title}`}
            className={item.imageClass}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 40vw, 100vw"
            src={item.image}
          />
        </div>

        <div className="absolute inset-0 hidden flex-col justify-end bg-gradient-to-t from-ide-bg-900/90 via-ide-bg-900/30 to-transparent p-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:flex">
          <span
            className={classNames(
              'w-fit rounded-md border bg-ide-bg-900/70 px-2 py-0.5 font-mono text-[13px] backdrop-blur-sm',
              styles.cta,
            )}
          >
            vai_al_progetto
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-3 py-2.5">
        <h3 className="flex items-center justify-between gap-2 text-sm font-semibold text-code-white 2xl:text-base">
          {item.title}
          <ArrowTopRightOnSquareIcon
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-code-white-muted"
          />
        </h3>
        <p className="mt-1 text-[13px] leading-snug text-code-white-muted 2xl:text-sm">
          {item.description}
        </p>
      </div>
    </Link>
  );
});
PortfolioCard.displayName = 'PortfolioCard';

const gridClass =
  'grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 2xl:gap-4';

const SkeletonCard: FC = memo(() => (
  <li className="animate-pulse overflow-hidden rounded-2xl border border-ide-bg-600 bg-ide-bg-800">
    <div className="h-32 bg-ide-bg-700 xl:h-28 2xl:h-40" />
    <div className="px-3 py-2.5">
      <div className="h-5 w-2/3 rounded bg-ide-bg-600" />
      <div className="mt-2 h-12 rounded bg-ide-bg-700" />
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
            <li key={item.url}>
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
