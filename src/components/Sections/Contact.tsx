import { FC, memo } from 'react';

import { contactData, SectionId } from '../../data/data';
import { ContactItem } from '../../data/types';
import Section from '../Layout/Section';

const Contact: FC = memo(() => {
  const { headerText, items } = contactData;
  const command = `> ${headerText.toLowerCase()}`;

  return (
    <Section sectionId={SectionId.Contact}>
      <div className="mx-auto w-full overflow-hidden rounded-xl lg:max-w-3xl border border-mint-400/60 bg-ide-bg-800 shadow-[0_0_40px_-12px_rgba(168,216,185,0.4)]">
        {/* Barra finestra terminale */}
        <div className="flex items-center gap-2 border-b border-ide-bg-600 bg-ide-bg-700 px-4 py-2.5">
          <span aria-hidden="true" className="h-3 w-3 rounded-full bg-peach-400/80" />
          <span aria-hidden="true" className="h-3 w-3 rounded-full bg-lavender-400/80" />
          <span aria-hidden="true" className="h-3 w-3 rounded-full bg-mint-400/80" />
          <span className="ml-2 font-mono text-xs text-code-white-dim">contact.sh</span>
        </div>

        <div className="p-4 sm:p-6 lg:p-10">
          {/* Titolo con effetto typing (keyframes in globalStyles.scss) */}
          <h2 className="mb-4 flex items-center font-mono text-lg font-semibold text-mint-300 sm:text-xl lg:mb-8 lg:text-3xl">
            <span className="sr-only">{headerText}</span>
            <span
              aria-hidden="true"
              className="typing-text"
              style={{ '--typing-chars': command.length } as React.CSSProperties}
            >
              {command}
            </span>
            <span aria-hidden="true" className="ml-0.5 animate-blink text-mint-400">
              _
            </span>
          </h2>

          <dl className="flex flex-col gap-1 sm:gap-2 lg:gap-4">
            {items.map(({ text, href, Icon, srLabel }: ContactItem) => (
              <div key={srLabel}>
                <dt className="sr-only">{srLabel}</dt>
                <dd>
                  <a
                    className="group flex items-center gap-3 rounded-md px-2 py-2 font-mono text-sm text-code-white transition-colors hover:bg-ide-bg-700 hover:text-mint-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-mint-400 sm:text-base lg:gap-4 lg:px-4 lg:py-3 lg:text-lg"
                    href={href}
                    rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                    target={href?.startsWith('http') ? '_blank' : undefined}
                  >
                    <span aria-hidden="true" className="text-code-white-dim">
                      $
                    </span>
                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-mint-400 lg:h-6 lg:w-6"
                    />
                    <span className="break-all">{text}</span>
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
});

Contact.displayName = 'Contact';
export default Contact;
