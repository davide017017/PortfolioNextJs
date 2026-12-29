import { FC, memo } from 'react';
import { FaComment, FaPeopleCarry, FaUserClock } from 'react-icons/fa';
import { GiBrain } from 'react-icons/gi';
import { GrTroubleshoot } from 'react-icons/gr';
import { LuRocket } from 'react-icons/lu';

import { SectionId } from '../../data/data';
import Section from '../Layout/Section';

const SoftSkills: FC = memo(() => {
  const sizeIcon = 18;
  const softSkillsData = [
    {
      id: 1,
      name: 'Comunicazione',
      icon: <FaComment size={sizeIcon} />,
      description:
        'Mi esprimo con chiarezza, ascolto attivamente e adatto il mio stile comunicativo a chi ho davanti.',
    },
    {
      id: 2,
      name: 'Risoluzione dei problemi',
      icon: <GrTroubleshoot size={sizeIcon} />,
      description:
        'Mi piace affrontare ostacoli con approccio pratico e creativo, cercando sempre la soluzione più efficace.',
    },
    {
      id: 3,
      name: 'Lavoro di squadra',
      icon: <FaPeopleCarry size={sizeIcon} />,
      description:
        'Credo nella collaborazione: condividere idee e supportarsi porta sempre a risultati migliori.',
    },
    {
      id: 4,
      name: 'Adattabilità',
      icon: <LuRocket size={sizeIcon} />,
      description:
        'Mi adatto facilmente a contesti nuovi e sfide impreviste, con voglia di imparare e migliorarmi.',
    },
    {
      id: 5,
      name: 'Gestione del tempo',
      icon: <FaUserClock size={sizeIcon} />,
      description:
        'Mi organizzo in modo autonomo, stabilisco priorità e rispetto le scadenze con costanza.',
    },
    {
      id: 6,
      name: 'Pensiero critico',
      icon: <GiBrain size={sizeIcon} />,
      description:
        'Valuto le situazioni in modo analitico e prendo decisioni basate su logica ed esperienza.',
    },
  ];

  const sortedSoftSkills = [...softSkillsData].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <Section
      className="pt-0 sm:pt-0 lg:pt-0"
      sectionId={SectionId.SoftSkills}
      sectionTitle="soft_skills"
    >
      {/* Card compatte: 2 colonne su mobile, 3 su lg */}
      <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3 lg:gap-4">
        {sortedSoftSkills.map(softSkill => (
          <li
            className="flex min-w-0 flex-col gap-1.5 rounded-lg border border-ide-bg-600 bg-ide-bg-800 p-2.5 transition-colors duration-300 hover:border-peach-400/40 sm:p-3 lg:gap-2 lg:p-5"
            key={softSkill.id}
          >
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-peach-300 [&>svg]:h-4 [&>svg]:w-4 lg:[&>svg]:h-5 lg:[&>svg]:w-5">
                {softSkill.icon}
              </span>
              <span className="font-mono text-xs leading-tight text-code-white sm:text-sm lg:text-base">
                {softSkill.name}
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-code-white-muted sm:text-xs lg:text-sm">
              {softSkill.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
});

SoftSkills.displayName = 'SoftSkills';
export default SoftSkills;
