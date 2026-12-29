import classNames from 'classnames';
import Image from 'next/image';
import { FC, memo } from 'react';

import { aboutData, SectionId } from '../../data/data';
import Section from '../Layout/Section';

const About: FC = memo(() => {
  const { profileImageSrc, description, aboutItems } = aboutData;

  return (
    <Section sectionId={SectionId.About} sectionTitle="about_me">
      {/* Mobile: 1 colonna (foto, testo, pills in wrap)
          md: foto | testo, pills sotto a tutta larghezza
          lg: foto | testo | pills in colonna */}
      <div
        className={classNames(
          'grid grid-cols-1 items-start gap-4 rounded-2xl border border-ide-bg-600 bg-ide-bg-800/40 p-4 sm:p-5 lg:gap-8 lg:p-8',
          profileImageSrc
            ? 'md:grid-cols-[150px_1fr] lg:grid-cols-[190px_1fr_280px]'
            : 'lg:grid-cols-[1fr_280px]',
        )}
      >
        {profileImageSrc && (
          <div className="flex justify-center md:justify-start">
            <div className="relative aspect-square w-28 overflow-hidden rounded-2xl border border-mint-400/30 shadow-[0_0_32px_-6px_rgba(168,216,185,0.35)] sm:w-32 md:w-full">
              <Image
                alt="Foto profilo di Davide Martinico"
                className="h-full w-full object-cover"
                fill
                sizes="(min-width: 1024px) 190px, (min-width: 768px) 150px, 128px"
                src={profileImageSrc}
              />
            </div>
          </div>
        )}

        {/* Colonna testo */}
        <div className="prose prose-sm min-w-0 max-w-none text-code-white-muted prose-p:my-0 prose-strong:text-code-white sm:prose-base lg:prose-lg [&>*+*]:mt-3">
          {description}
        </div>

        {/* aboutItems come chip stile badge terminale: wrap su mobile, colonna su lg */}
        <ul
          className={classNames(
            'flex flex-wrap gap-1.5 sm:gap-2 lg:flex-col lg:flex-nowrap',
            profileImageSrc && 'md:col-span-2 lg:col-span-1',
          )}
        >
          {aboutItems.map(({ label, text, Icon }) => (
            <li
              className="flex items-start gap-1.5 rounded border border-mint-400/20 bg-ide-bg-700 px-2 py-1 font-mono text-[11px] text-code-white-muted transition-all duration-150 ease-in-out hover:translate-x-1 hover:border-mint-400/40 hover:bg-ide-bg-600 sm:gap-2 sm:px-2.5 sm:py-1.5 sm:text-xs lg:w-full"
              key={label}
            >
              {Icon && (
                <Icon
                  aria-hidden="true"
                  className="mt-px h-3.5 w-3.5 shrink-0 text-mint-400 sm:h-4 sm:w-4"
                />
              )}
              <span className="min-w-0">
                <span className="text-mint-300">{label.toLowerCase()}:</span>{' '}
                <span className="text-code-white">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
});

About.displayName = 'About';
export default About;
