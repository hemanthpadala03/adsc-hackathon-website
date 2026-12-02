export type NavItem = {
  href: string;
  label: string;
};

export type Pillar = {
  index: string;
  title: string;
  description: string;
};

export type Highlight = {
  title: string;
  description: string;
};

/**
 * Short version (`summary`) is used by home-page teasers.
 * Long version (`description`) is used by the Challenges page.
 * `featured` decides which items the home page teaser shows.
 */
export type Challenge = {
  id: string;
  title: string;
  statusLabel: string;
  summary: string;
  description: string;
  featured: boolean;
};

export type ScheduleItem = {
  id: string;
  time: string | null;
  title: string;
  description: string;
};

export type SponsorSlot = {
  id: string;
  label: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  /** Shown in the home-page preview when true. */
  featured?: boolean;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type SectionCopy = {
  eyebrow: string;
  title: string;
  lede?: string;
  linkLabel?: string;
};

export type PageCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  lede: string;
};

/** A real photograph. Only add photos the club owns or has permission to publish. */
export type GalleryPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  credit?: string;
};
