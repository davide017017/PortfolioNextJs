import classNames from 'classnames';
import { FC, memo } from 'react';
import {
  SiCss3,
  SiDocker,
  SiFastapi,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';

import { SectionId } from '../../data/data';
import type { Skills } from '../../data/types';
import { useTilt } from '../../utils/useTilt';
import Section from '../Layout/Section';

type Accent = 'mint' | 'lavender';

const accentClasses: Record<Accent, { icon: string; hover: string; heading: string }> = {
  mint: {
    icon: 'text-mint-300',
    hover: 'hover:border-mint-400/50 hover:shadow-[0_0_24px_-6px_rgba(168,216,185,0.45)]',
    heading: 'text-mint-300',
  },
  lavender: {
    icon: 'text-lavender-300',
    hover: 'hover:border-lavender-400/50 hover:shadow-[0_0_24px_-6px_rgba(184,179,233,0.45)]',
    heading: 'text-lavender-300',
  },
};

const frontend: Skills[] = [
  {
    name: 'HTML5',
    icon: <SiHtml5 />,
    tooltip: 'Linguaggio di markup per pagine web',
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
  },
  {
    name: 'CSS3',
    icon: <SiCss3 />,
    tooltip: 'Stile e layout per il web',
    url: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  },
  {
    name: 'JavaScript',
    icon: <SiJavascript />,
    tooltip: 'Linguaggio di scripting lato client',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  },
  {
    name: 'Blade',
    icon: <SiLaravel />,
    tooltip: 'Motore di template Laravel',
    url: 'https://laravel.com/docs/blade',
  },
  {
    name: 'React',
    icon: <SiReact />,
    tooltip: 'Libreria JS per interfacce utente dinamiche',
    url: 'https://react.dev/',
  },
  {
    name: 'Next.js',
    icon: <SiNextdotjs />,
    tooltip: 'Framework React per app server-side',
    url: 'https://nextjs.org/',
  },
  {
    name: 'TypeScript',
    icon: <SiTypescript />,
    tooltip: 'Superset tipizzato di JavaScript',
    url: 'https://www.typescriptlang.org/',
  },
  {
    name: 'Tailwind',
    icon: <SiTailwindcss />,
    tooltip: 'Utility CSS framework moderno',
    url: 'https://tailwindcss.com/',
  },
];

const backend: Skills[] = [
  {
    name: 'PHP',
    icon: <SiPhp />,
    tooltip: 'Linguaggio server-side per il web',
    url: 'https://www.php.net/',
  },
  {
    name: 'Laravel',
    icon: <SiLaravel />,
    tooltip: 'Framework PHP per applicazioni web',
    url: 'https://laravel.com/',
  },
  {
    name: 'Python',
    icon: <SiPython />,
    tooltip: 'Linguaggio per backend e automazioni',
    url: 'https://www.python.org/',
  },
  {
    name: 'FastAPI',
    icon: <SiFastapi />,
    tooltip: 'Framework Python per API REST',
    url: 'https://fastapi.tiangolo.com/',
  },
  {
    name: 'MySQL',
    icon: <SiMysql />,
    tooltip: 'Database relazionale',
    url: 'https://www.mysql.com/',
  },
  {
    name: 'PostgreSQL',
    icon: <SiPostgresql />,
    tooltip: 'Database relazionale open source',
    url: 'https://www.postgresql.org/',
  },
  {
    name: 'Node.js',
    icon: <SiNodedotjs />,
    tooltip: 'Esecuzione JS lato server',
    url: 'https://nodejs.org/',
  },
  {
    name: 'Docker',
    icon: <SiDocker />,
    tooltip: 'Containerizzazione e deployment',
    url: 'https://www.docker.com/',
  },
  {
    name: 'Git',
    icon: <SiGit />,
    tooltip: 'Versionamento del codice',
    url: 'https://git-scm.com/doc',
  },
];

const SkillCard: FC<{ skill: Skills; accent: Accent }> = memo(({ skill, accent }) => {
  const tiltRef = useTilt<HTMLAnchorElement>();

  return (
    <li className="group relative">
      <a
        aria-label={`Vai alla documentazione di ${skill.name}`}
        className={classNames(
          'flex h-full min-h-[80px] w-full flex-col items-center justify-center gap-1.5 rounded-xl border border-ide-bg-600 bg-ide-bg-800 transition-[border-color,box-shadow] duration-300 lg:min-h-[112px] lg:gap-2.5',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-mint-400',
          accentClasses[accent].hover,
        )}
        href={skill.url}
        ref={tiltRef}
        rel="noopener noreferrer"
        target="_blank"
      >
        <span
          className={classNames(
            accentClasses[accent].icon,
            '[&>svg]:h-6 [&>svg]:w-6 lg:[&>svg]:h-9 lg:[&>svg]:w-9',
          )}
        >
          {skill.icon}
        </span>
        <span className="font-mono text-[11px] text-code-white lg:text-sm">{skill.name}</span>
      </a>

      <div className="pointer-events-none absolute left-1/2 top-full z-10 mt-1.5 hidden w-max max-w-[calc(100%+2rem)] -translate-x-1/2 text-center lg:block rounded border border-ide-bg-600 bg-ide-bg-900 px-2 py-1 font-mono text-xs text-code-white-muted opacity-0 shadow-md transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
        {skill.tooltip}
      </div>
    </li>
  );
});
SkillCard.displayName = 'SkillCard';

const Skills: FC = memo(() => {
  const renderGroup = (title: string, items: Skills[], accent: Accent, columns: string) => (
    <div className="flex flex-col rounded-2xl border border-ide-bg-600 bg-ide-bg-800/50 p-4 sm:p-5 lg:p-8">
      <h3
        className={classNames(
          'mb-3 font-mono text-xs uppercase tracking-wider sm:text-sm lg:mb-6 lg:text-base',
          accentClasses[accent].heading,
        )}
      >
        <span aria-hidden="true" className="text-code-white-dim">
          {'// '}
        </span>
        {title}
      </h3>
      <ul className={classNames('grid flex-1 auto-rows-fr gap-2 pb-6 sm:gap-3 lg:gap-4', columns)}>
        {items.map(skill => (
          <SkillCard accent={accent} key={skill.name} skill={skill} />
        ))}
      </ul>
    </div>
  );

  return (
    <Section sectionId={SectionId.Skills} sectionTitle="competenze_tecniche">
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:gap-10 xl:grid-cols-2">
        {/* Colonne scelte sul numero di voci (8 e 9): nessuna riga resta incompleta */}
        {renderGroup('Frontend', frontend, 'mint', 'grid-cols-2 min-[380px]:grid-cols-4')}
        {renderGroup('Backend & Dev Tools', backend, 'lavender', 'grid-cols-3')}
      </div>
    </Section>
  );
});

Skills.displayName = 'Skills';
export default Skills;
