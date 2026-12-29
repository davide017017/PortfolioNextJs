import classNames from 'classnames';
import { FC, memo, PropsWithChildren } from 'react';

import { SectionId } from '../../data/data';

const Section: FC<
  PropsWithChildren<{
    sectionId: SectionId;
    sectionTitle?: string;
    noPadding?: boolean;
    wide?: boolean;
    className?: string;
  }>
> = memo(({ children, sectionId, sectionTitle, noPadding = false, wide = false, className }) => {
  return (
    <section
      className={classNames(className, {
        'px-4 py-4 sm:px-5 sm:py-6 lg:px-8 lg:py-8': !noPadding,
      })}
      id={sectionId}
    >
      <div
        className={classNames(
          !noPadding && 'mx-auto',
          !noPadding && (wide ? 'max-w-[1600px]' : 'max-w-screen-xl'),
        )}
      >
        {sectionTitle && <SectionTitle title={sectionTitle} />}
        {children}
      </div>
    </section>
  );
});

/** Titolo stile prompt terminale: `> nome_sezione_` con cursore lampeggiante */
export const SectionTitle: FC<{ title: string; className?: string }> = memo(
  ({ title, className }) => (
    <h2
      className={classNames(
        'mb-4 font-mono text-lg font-semibold text-mint-300 sm:text-xl lg:mb-6 lg:text-2xl',
        className,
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
