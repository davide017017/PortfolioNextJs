import { ChevronDoubleUpIcon } from '@heroicons/react/24/solid';
import { FC, memo, MouseEvent } from 'react';

import { SectionId } from '../../data/data';
import Socials from '../Socials';

const currentYear = new Date().getFullYear();

// Il Footer vive dentro il pannello scrollabile delle tab: "torna su" scorre quel pannello
const scrollPanelToTop = (e: MouseEvent<HTMLAnchorElement>) => {
  const panel = e.currentTarget.closest('[role="tabpanel"]');
  if (!panel) return;
  e.preventDefault();
  panel.scrollTo({ top: 0, behavior: 'smooth' });
};

const Footer: FC = memo(() => (
  <footer className="relative mt-8 shrink-0 border-t border-ide-bg-600 bg-ide-bg-800 px-4 pb-6 pt-12 sm:px-8 sm:pb-8 sm:pt-14">
    <div className="absolute inset-x-0 -top-5 flex justify-center">
      <a
        aria-label="Torna su"
        className="rounded-full border border-ide-bg-600 bg-ide-bg-700 p-2 text-mint-300 transition-colors hover:border-mint-400/60 hover:text-mint-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-mint-400"
        href={`/#${SectionId.Hero}`}
        onClick={scrollPanelToTop}
      >
        <ChevronDoubleUpIcon className="h-5 w-5 sm:h-6 sm:w-6" />
      </a>
    </div>
    <div className="flex flex-col items-center gap-6">
      <Socials />
      <span className="font-mono text-xs text-code-white-dim">
        © {currentYear} Davide Martinico
      </span>
    </div>
  </footer>
));

Footer.displayName = 'Footer';
export default Footer;
