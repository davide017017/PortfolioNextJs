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
  actions: HeroActionItem[];
}

interface HeroActionItem {
  href: string;
  text: string;
  primary?: boolean;
  Icon?: ForwardRefExoticComponent<Omit<SVGProps<SVGSVGElement>, 'ref'>>;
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
export interface PortfolioItem {
  title: string;
  description: string;
  url: string;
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

// Certifications
export interface Certification {
  title: string;
  issuer: string;
  date: string;
  /** Percorso in public/. Accanto al PDF devono esserci -preview.webp e -thumb.webp */
  pdfUrl: string;
}
