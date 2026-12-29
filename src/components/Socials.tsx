import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import { FC, memo } from 'react';

import { socialLinks } from '../data/data';

/** `compact`: solo icone piccole (Hero). Default: icona + label (Footer). */
const Socials: FC<{ compact?: boolean }> = memo(({ compact = false }) => (
  <div className={classNames('flex justify-center', compact ? 'gap-x-1' : 'gap-x-4')}>
    {socialLinks.map(({ label, icon, href }) => (
      <a
        aria-label={label}
        className={classNames(
          'flex flex-col items-center justify-center rounded-md text-code-white-muted transition duration-300 hover:text-mint-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-mint-400',
          compact ? 'p-1.5' : 'p-2',
        )}
        href={href}
        key={label}
        rel="noopener noreferrer"
        target="_blank"
        title={compact ? label : undefined}
      >
        <FontAwesomeIcon className={compact ? 'h-5 w-5' : 'mb-1 h-7 w-7'} icon={icon} />
        {!compact && <span className="font-mono text-xs">{label}</span>}
      </a>
    ))}
  </div>
));

Socials.displayName = 'Socials';
export default Socials;
