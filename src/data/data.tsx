import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import {
  AcademicCapIcon,
  DevicePhoneMobileIcon,
  EnvelopeIcon,
  GlobeEuropeAfricaIcon,
  MapPinIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import React from 'react';

import type {
  About,
  Certification,
  Course,
  Hero,
  HomepageMeta,
  PortfolioItem,
  Social,
} from '@/data/types';
import morraCineseImage from '@/images/portfolio/Morra-Cinese-View.webp';
import octomindImage from '@/images/portfolio/octomind.webp';
import synapsyImage from '@/images/portfolio/synapsy.webp';
import todoAppImage from '@/images/portfolio/ToDo-App.webp';
import vistodaImage from '@/images/portfolio/vistoda.webp';
import profilepic from '@/images/profilepic.webp';

// Page meta data
export const homePageMeta: HomepageMeta = {
  title: 'Davide Martinico | Sviluppatore Full-Stack',

  description:
    'Portfolio di Davide Martinico, sviluppatore full-stack con PHP, Laravel, MySQL, React e Next.js. Lavora a HopySuite presso Ariele Global Services. Genova.',
};

// Section definition
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Contact: 'contact',
  Certifications: 'certifications',
  Portfolio: 'portfolio',
  Skills: 'skills',
  SoftSkills: 'softskills',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

// Hero section
export const heroData: Hero = {
  name: `Davide Martinico`,
  subtitle: 'Full-Stack Developer',
  tagline: "Applicazioni web complete, dal database all'interfaccia",
  cvLinks: [
    { href: '/cv-dark.pdf', text: 'Versione scura' },
    { href: '/cv-light.pdf', text: 'Versione chiara' },
  ],
  contact: { href: `#${SectionId.Contact}`, text: 'Scrivimi' },
};

// About section
export const aboutData: About = {
  profileImageSrc: profilepic,
  description: (
    <>
      <p>
        Full-Stack Developer con esperienza pratica nello sviluppo di applicazioni web e sistemi
        SaaS. Uso PHP, MySQL, JavaScript, TypeScript, React e Next.js, con attenzione alla qualità
        del codice e alle interfacce pulite.
      </p>
      <p>
        Lavoro come Software Developer presso Ariele Global Services, dove mi occupo dello sviluppo
        full stack di{' '}
        <a
          className="py-1 font-semibold text-mint-300 underline decoration-mint-400/40 underline-offset-2 transition-colors hover:text-mint-200 hover:decoration-mint-300"
          href="https://www.hopysuite.com/"
          rel="noopener noreferrer"
          target="_blank"
        >
          HopySuite
        </a>
        , una piattaforma di property management: integrazioni API, processi automatizzati e
        gestione dei dati.
      </p>
      <p>
        Sono curioso per natura: mi piace capire come funzionano le cose, trovare soluzioni eleganti
        e scrivere codice che sia facile da leggere quanto da mantenere. Sempre aperto a nuove sfide
        e collaborazioni.
      </p>
    </>
  ),

  aboutItems: [
    {
      label: 'Formazione',
      text: 'Corso Full Stack Web Developer presso Musa Formazione',
      Icon: AcademicCapIcon,
    },
    { label: 'Studi', text: 'Diploma - Tecnico dei Sistemi Energetici', Icon: AcademicCapIcon },
    { label: 'Lingue', text: 'Italiano (madrelingua), Inglese (B2)', Icon: GlobeEuropeAfricaIcon },
    {
      label: 'Interessi',
      text: 'Informatica, Giardinaggio, Manga, Viaggi, Musica (Batteria), Cucina',
      Icon: SparklesIcon,
    },
    { label: 'Città', text: 'Genova - IT', Icon: MapPinIcon },
  ],
};

// Portfolio section
export const portfolioItems: PortfolioItem[] = [
  {
    title: 'Synapsy',
    description: 'Finanze personali.',
    stack: [
      { group: 'frontend', technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind'] },
      { group: 'backend', technologies: ['PHP', 'Laravel', 'PostgreSQL'] },
      { group: 'mobile', technologies: ['PWA', 'React Native', 'Expo'] },
    ],
    url: 'https://synapsy-dev.vercel.app/',
    codeUrl: 'https://github.com/davide017017/Synapsy',
    image: synapsyImage,
    imageClass: 'object-cover object-center',
  },
  {
    title: 'VistoDa',
    description: 'Archivio di film e serie TV.',
    stack: [
      { group: 'frontend', technologies: ['JavaScript', 'Bootstrap'] },
      { group: 'backend', technologies: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL'] },
      { group: 'mobile', technologies: ['PWA'] },
    ],
    url: 'https://vistoda.netlify.app/',
    codeUrl: 'https://github.com/davide017017/VistoDa',
    image: vistodaImage,
    imageClass: 'object-cover object-center',
  },
  {
    title: 'OctoMind',
    description: 'Esplora utenti e repository GitHub.',
    stack: [
      { group: 'frontend', technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'] },
      { group: 'backend', technologies: ['Python', 'FastAPI'] },
    ],
    url: 'https://octomind.netlify.app/',
    codeUrl: 'https://github.com/davide017017/OctoMind',
    image: octomindImage,
    imageClass: 'object-cover object-center',
  },
  {
    title: 'Morra Cinese',
    description: 'Carta, pietra o forbici contro il computer.',
    stack: [{ group: 'frontend', technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind'] }],
    url: 'https://morra-cinese-davide017017.netlify.app/',
    codeUrl: 'https://github.com/davide017017/Morra-Cinese',
    image: morraCineseImage,
    imageClass: 'object-cover object-center',
  },
  {
    title: 'ToDo-App',
    description: 'Liste di attività salvate nel browser.',
    stack: [{ group: 'frontend', technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind'] }],
    url: 'https://todo-app-davide-martinco.netlify.app/',
    codeUrl: 'https://github.com/davide017017/ToDo-App',
    image: todoAppImage,
    imageClass: 'object-cover object-center',
  },
];

// Contact section
export const contactData = {
  headerText: 'Contatti',
  items: [
    {
      text: '+39 340 349 6620',
      href: 'tel:+393403496620',
      Icon: DevicePhoneMobileIcon,
      srLabel: 'Numero di telefono',
    },
    {
      text: 'davide017@hotmail.it',
      href: 'mailto:davide017@hotmail.it',
      Icon: EnvelopeIcon,
      srLabel: 'Email',
    },
    {
      text: 'Genova, Italia',
      href: 'https://www.google.ca/maps/place/Genova+GE/@44.4460902,8.9567474,12z/data=!4m6!3m5!1s0x12d34152dcd49aad:0x236a84f11881620a!8m2!3d44.4071448!4d8.9347381!16zL20vMGhrbmY?entry=ttu',
      Icon: MapPinIcon,
      srLabel: 'Posizione',
    },
  ],
};

// Social items
export const socialLinks: Social[] = [
  { label: 'GitHub', href: 'https://github.com/davide017017', icon: faGithub },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/davide-martinico-017x017/',
    icon: faLinkedin,
  },
];

// Certifications — featured badge (in evidenza)
export const featuredCertifications: Certification[] = [
  {
    title: 'IT Specialist – HTML & CSS',
    issuer: 'Certiport',
    date: '2025-07-15',
    pdfUrl: '/assets/certifications/html-css.pdf',
  },
  {
    title: 'IT Specialist – JavaScript',
    issuer: 'Certiport',
    date: '2025-12-04',
    pdfUrl: '/assets/certifications/javascript.pdf',
  },
  {
    title: 'PHP Developer Fundamentals',
    issuer: 'TESI Automazione',
    date: '2026-04-03',
    pdfUrl: '/assets/certifications/ic-php.pdf',
  },
];

// Corsi — badge di completamento, verificabili online
export const courses: Course[] = [
  {
    title: 'Claude Code in Action',
    issuer: 'Anthropic (Claude Academy)',
    date: '2027-01',
    verifyUrl: 'https://academy.claude.com/verify/81ccca37ec393d411d2b097804e411bb',
    badgeUrl: '/assets/certifications/anthropic/claude-academy-badge-claude-code-in-action.webp',
  },
  {
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic (Claude Academy)',
    date: '2027-01',
    verifyUrl: 'https://academy.claude.com/verify/ae3f4a1f852170110b518db102ded6e1',
    badgeUrl:
      '/assets/certifications/anthropic/claude-academy-badge-ai-fluency-framework-foundations.webp',
  },
  {
    title: 'Get Started with Codex',
    issuer: 'OpenAI Academy',
    date: '2027-01',
    verifyUrl: 'https://oaiacademy.credential.net/def9282a-6ee3-4288-9812-cbe877931096',
    badgeUrl: '/assets/certifications/openai/openai-academy-badge-get-started-with-codex.webp',
  },
];

// Certifications — altri attestati (PDF, per carosello/modal)
export const certificationPdfs: Certification[] = [
  {
    title: 'Certificato Corso Back-End Web Developer',
    issuer: 'Musa Formazione',
    date: '2025-08-27',
    pdfUrl: '/assets/certifications/musa-formazione/Certificato_Corso_Back-End_Web_Developer.pdf',
  },
  {
    title: 'Certificato Corso Front-End Web Developer',
    issuer: 'Musa Formazione',
    date: '2025-01-13',
    pdfUrl: '/assets/certifications/musa-formazione/Certificato_Corso_Front-End_Web_Developer.pdf',
  },
  {
    title: 'Certificato: Introduzione a Git e GitHub',
    issuer: 'Musa Formazione',
    date: '2025-01-18',
    pdfUrl: '/assets/certifications/musa-formazione/Certificato_Introduzione_a_Git_e_GtHub.pdf',
  },
  {
    title: 'Certificato: Programmazione a oggetti',
    issuer: 'Musa Formazione',
    date: '2024-08-05',
    pdfUrl:
      '/assets/certifications/musa-formazione/Certificato_Programmazione_orientata_agli_oggetti.pdf',
  },
  {
    title: 'Attestato corso base Sistema Operativo Microsoft Windows per PC',
    issuer: 'Musa Formazione',
    date: '2024-07-31',
    pdfUrl:
      '/assets/certifications/musa-formazione/Attestato corso base Sistema Operativo Microsoft Windows per PC.pdf',
  },
  {
    title: 'Certificato: Teoria dei database',
    issuer: 'Musa Formazione',
    date: '2025-08-22',
    pdfUrl: '/assets/certifications/musa-formazione/Certificato_Teoria_dei_database.pdf',
  },
  {
    title: 'Certificato: Il mondo del web',
    issuer: 'Musa Formazione',
    date: '2024-08-06',
    pdfUrl: '/assets/certifications/musa-formazione/Certificato_Il_mondo_del_web.pdf',
  },
  {
    title: "Attestato di partecipazione - Introduzione all'informatica",
    issuer: 'Musa Formazione',
    date: '2024-08-02',
    pdfUrl:
      "/assets/certifications/musa-formazione/Attestato_di_partecipazione_al_corso_introduzione_all'informatica.pdf",
  },
];
