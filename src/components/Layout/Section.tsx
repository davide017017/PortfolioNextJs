import classNames from 'classnames';
import { FC, memo, PropsWithChildren } from 'react';

import { SectionId } from '../../data/data';

const Section: FC<
  PropsWithChildren<{
    sectionId: SectionId;
    sectionTitle?: string;
    noPadding?: boolean;
    wide?: boolean;
    /** Margini ridotti, per le pagine che devono stare in una schermata */
    compact?: boolean;
    className?: string;
  }>
> = memo(
  ({
    children,
    sectionId,
    sectionTitle,
    noPadding = false,
    wide = false,
    compact = false,
    className,
  }) => {
    return (
      <section
        className={classNames(className, {
          'px-4 py-4 sm:px-5 sm:py-6 lg:px-8 lg:py-8': !noPadding && !compact,
          'px-4 py-3 sm:px-5 lg:px-8': !noPadding && compact,
        })}
        id={sectionId}
      >
        <div
          className={classNames(
            !noPadding && 'mx-auto',
            !noPadding && (wide ? 'max-w-[1600px]' : 'max-w-screen-xl'),
          )}
        >
          {sectionTitle && <SectionTitle compact={compact} title={sectionTitle} />}
          {children}
        </div>
      </section>
    );
  },
);

/** Titolo stile prompt terminale: `> nome_sezione_` con cursore lampeggiante */
export const SectionTitle: FC<{ title: string; compact?: boolean }> = memo(
  ({ title, compact = false }) => (
    <h2
      className={classNames(
        'font-mono text-lg font-semibold text-mint-300 sm:text-xl lg:text-2xl',
        compact ? 'mb-2' : 'mb-4 lg:mb-6',
      )}
    >
      <span aria-hidden="true" className="mr-2 text-code-white-dim">
        &gt;
      </span>
      {title}
      <span aria-hidden="true" className="ml-0.5 animate-blink text-mint-400">
        _
      </span>
    </h2>
  ),
);

Section.displayName = 'Section';
SectionTitle.displayName = 'SectionTitle';
export default Section;
