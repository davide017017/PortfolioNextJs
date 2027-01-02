import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import type { StaticImageData } from 'next/image';
import type { ForwardRefExoticComponent, JSX, RefAttributes, SVGProps } from 'react';

// Meta
export interface HomepageMeta {
  title: string;
  description: string;
}

// Hero
export interface Hero {
  name: string;
  subtitle?: string;
  tagline?: string; // una riga breve (es. stack principale)
  cvLinks: HeroLink[];
  contact: HeroLink;
}

export interface HeroLink {
  href: string;
  text: string;
}

// About
export interface About {
  profileImageSrc?: string | StaticImageData;
  description: React.ReactNode;
  aboutItems: AboutItem[];
}

export interface AboutItem {
  label: string;
  text: string;
  Icon?: ForwardRefExoticComponent<Omit<SVGProps<SVGSVGElement>, 'ref'>>;
}

// Skills
export interface Skills {
  name: string;
  icon: JSX.Element;
  tooltip: string;
  url: string;
}

// Portfolio
export interface StackGroup {
  group: 'frontend' | 'backend' | 'mobile';
  technologies: string[];
}

export interface PortfolioItem {
  title: string;
  description: string;
  stack: StackGroup[];
  url: string;
  /** Repository pubblico; se manca, la card non mostra "Codice" */
  codeUrl?: string;
  image: string | StaticImageData;
  /** Classi Tailwind per l'inquadratura (fit, posizione, zoom) */
  imageClass: string;
}

// Contact
export interface ContactItem {
  text: string;
  href?: string;
  Icon: IconComponent;
  srLabel: string;
}

export type IconComponent = ForwardRefExoticComponent<
  Omit<SVGProps<SVGSVGElement>, 'ref'> & {
    title?: string | undefined;
    titleId?: string | undefined;
  } & RefAttributes<SVGSVGElement>
>;

// Social
export interface Social {
  label: string;
  href: string;
  icon: IconDefinition;
}

// Corsi con badge di completamento (non certificazioni)
export interface Course {
  title: string;
  issuer: string;
  /** Anno e mese: 'AAAA-MM' */
  date: string;
  /** Pagina pubblica di verifica (non richiede l'accesso) */
  verifyUrl: string;
  /** Badge con sfondo trasparente, percorso in public/ */
  badgeUrl: string;
}

// Certifications
export interface Certification {
  title: string;
  issuer: string;
  date: string;
  /** Percorso in public/. Accanto al PDF devono esserci -preview.webp e -thumb.webp */
  pdfUrl: string;
}
