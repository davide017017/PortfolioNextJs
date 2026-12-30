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
      description: 'Mi esprimo con chiarezza e ascolto chi ho davanti.',
    },
    {
      id: 2,
      name: 'Risoluzione dei problemi',
      icon: <GrTroubleshoot size={sizeIcon} />,
      description: 'Affronto gli ostacoli con approccio pratico e creativo.',
    },
    {
      id: 3,
      name: 'Lavoro di squadra',
      icon: <FaPeopleCarry size={sizeIcon} />,
      description: 'Condividere idee e supportarsi porta a risultati migliori.',
    },
    {
      id: 4,
      name: 'Adattabilità',
      icon: <LuRocket size={sizeIcon} />,
      description: 'Mi adatto facilmente a contesti nuovi e sfide impreviste.',
    },
    {
      id: 5,
      name: 'Gestione del tempo',
      icon: <FaUserClock size={sizeIcon} />,
      description: 'Stabilisco le priorità e rispetto le scadenze.',
    },
    {
      id: 6,
      name: 'Pensiero critico',
      icon: <GiBrain size={sizeIcon} />,
      description: 'Analizzo le situazioni e decido con logica ed esperienza.',
    },
  ];

  const sortedSoftSkills = [...softSkillsData].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <Section className="pt-0" compact sectionId={SectionId.SoftSkills} sectionTitle="soft_skills">
      {/* Card basse: 2 colonne su mobile, 3 da sm in su */}
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {sortedSoftSkills.map(softSkill => (
          <li
            className="flex min-w-0 flex-col gap-1 rounded-lg border border-ide-bg-600 bg-ide-bg-800 p-2 transition-colors duration-300 hover:border-peach-400/40 sm:p-2.5"
            key={softSkill.id}
          >
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-peach-300 [&>svg]:h-4 [&>svg]:w-4">
                {softSkill.icon}
              </span>
              <span className="font-mono text-xs leading-tight text-code-white sm:text-sm">
                {softSkill.name}
              </span>
            </div>
            <p className="text-xs leading-snug text-code-white-muted">{softSkill.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
});

SoftSkills.displayName = 'SoftSkills';
export default SoftSkills;
