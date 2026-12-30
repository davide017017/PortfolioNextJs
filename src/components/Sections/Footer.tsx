import { ChevronDoubleUpIcon } from '@heroicons/react/24/solid';
import { FC, memo, MouseEvent } from 'react';

import { SectionId } from '../../data/data';

const currentYear = new Date().getFullYear();

// Il Footer vive dentro il pannello scrollabile delle tab: "torna su" scorre quel pannello
const scrollPanelToTop = (e: MouseEvent<HTMLAnchorElement>) => {
  const panel = e.currentTarget.closest('[role="tabpanel"]');
  if (!panel) return;
  e.preventDefault();
  panel.scrollTo({ top: 0, behavior: 'smooth' });
};

const Footer: FC = memo(() => (
  <footer className="mt-4 flex shrink-0 items-center justify-between gap-4 border-t border-ide-bg-600 bg-ide-bg-800 px-4 py-1 font-mono text-xs sm:px-5 lg:px-8">
    <span className="text-code-white-dim">© {currentYear} Davide Martinico</span>
    <a
      className="flex min-h-[40px] items-center gap-1.5 rounded px-2 text-mint-300 transition-colors hover:text-mint-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-mint-400"
      href={`/#${SectionId.Hero}`}
      onClick={scrollPanelToTop}
    >
      Torna su
      <ChevronDoubleUpIcon aria-hidden="true" className="h-4 w-4" />
    </a>
  </footer>
));

Footer.displayName = 'Footer';
export default Footer;
