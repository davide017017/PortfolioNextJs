import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { FC, memo } from 'react';

import { socialLinks } from '../data/data';

/** Solo icone, con area di tocco più ampia su telefono. */
const Socials: FC = memo(() => (
  <div className="flex justify-center md:gap-x-1">
    {socialLinks.map(({ label, icon, href }) => (
      <a
        aria-label={label}
        className="flex items-center justify-center rounded-md p-2.5 text-code-white-muted transition duration-300 hover:text-mint-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-mint-400 md:p-1.5"
        href={href}
        key={label}
        rel="noopener noreferrer"
        target="_blank"
        title={label}
      >
        <FontAwesomeIcon className="h-5 w-5" icon={icon} />
      </a>
    ))}
  </div>
));

Socials.displayName = 'Socials';
export default Socials;
