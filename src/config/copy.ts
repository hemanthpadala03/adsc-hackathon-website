import type { PageCopy, SectionCopy } from "@/types/content";

import { siteConfig } from "@/config/site";

/**
 * All headings, intro lines and short paragraphs live here, so wording can be
 * edited without touching components. Lists (challenges, FAQ, ...) are in event.ts.
 * Each topic has a `teaser` (home page) and a `full` (own page) version.
 */

export const heroCopy = {
  intro:
    "A large-scale, interdisciplinary hackathon about technology that serves people and the planet. Approximately 24 hours, practical challenges, and teams from every discipline and every level of experience.",
  note: "Date, venue and registration will be announced here once confirmed.",
  primaryCta: { label: "Explore Hackathon", href: "/about" },
  secondaryCta: { label: "Become a Partner", href: "/sponsors" },
};

export const aboutCopy: SectionCopy & { paragraphs: string[] } = {
  eyebrow: "Vision",
  title: "Technology with a purpose beyond the demo",
  paragraphs: [
    `${siteConfig.name} brings together students, researchers and practitioners to work on problems where data and technology can make a tangible difference, with sustainability at the centre.`,
    `It is organised by the ${siteConfig.organiser} at ${siteConfig.university}, and aims to connect academia, industry and society around shared, practical challenges.`,
    "Teams are mixed on purpose. Engineers, designers, scientists and people new to hackathons all have something to contribute.",
  ],
};

export const venueCopy = {
  eyebrow: "The Venue",
  title: "RWTH Aachen",
  locations: [
    {
      name: "Couven Hall",
      description: "Short descriptioon on what the room will be used for.",
      address: "Kármánstraße 17–19, 52062 Aachen",
      image: "/images/couven-halle.jpg",
      mapsUrl: "https://maps.app.goo.gl/uYJssCueFYPXkwtX8",
    },
    {
      name: "SemiTemp",
      description: "Short descriptioon on what the room will be used for.",
      address: "Schinkelstraße 15, 52062 Aachen",
      image: "/images/semi-temp.jpg",
      mapsUrl: "https://maps.app.goo.gl/5BbHTPxH5nmunoBAA",
    },
  ],
};

export const pillarsCopy: SectionCopy = { eyebrow: "Themes", title: "Four pillars" };

export const highlightsCopy: SectionCopy = {
  eyebrow: "Format",
  title: "What to expect",
};

export const challengesCopy: { teaser: SectionCopy; full: SectionCopy } = {
  teaser: {
    eyebrow: "Challenges",
    title: "Briefs will be announced here",
    lede: "Real problems with a path to impact. None are confirmed yet, so these are placeholders.",
    linkLabel: "All challenges",
  },
  full: {
    eyebrow: "All challenges",
    title: "The briefs",
    lede: "Every challenge will be listed here with its problem, who it is for and what a useful result looks like. None are confirmed yet, so the entries are placeholders and not real tasks.",
  },
};

export const programmeCopy: { teaser: SectionCopy; full: SectionCopy } = {
  teaser: {
    eyebrow: "Programme",
    title: "Fri-Sat, \n2-3 April 2027",
    lede: "@ Couven Hall and SemiTemp, RWTH Aachen",
    linkLabel: "Programme page",
  },
  full: {
    eyebrow: "Programme",
    title: "The full schedule",
    lede: "The programme has not been published. No session times are shown until the organising team confirms them.",
  },
};

export const programmeStages = ["Opening", "Hacking", "Presentations", "Closing"];

export const sponsorsCopy: { teaser: SectionCopy; full: SectionCopy } = {
  teaser: {
    eyebrow: "Partners",
    title: "Partners and sponsors",
    lede: "No partners have been confirmed yet.",
    linkLabel: "Partnering with us",
  },
  full: {
    eyebrow: "Partners",
    title: "Partner with the hackathon",
    lede: "No partners have been confirmed yet. If your organisation would like to support a hackathon on sustainable technology, we would like to hear from you.",
  },
};

export const sponsorsReasons = [
  {
    title: "Academia",
    description: "Work alongside students and researchers from RWTH Aachen University.",
  },
  {
    title: "Industry",
    description: "Put a real problem in front of motivated, interdisciplinary teams.",
  },
  {
    title: "Society",
    description:
      "Support technology that is aimed at sustainability and tangible impact.",
  },
];

export const participationCopy: { teaser: SectionCopy; full: SectionCopy } = {
  teaser: {
    eyebrow: "Participate",
    title: "Join a team",
    lede: "All experience levels are welcome, and interdisciplinary teams are encouraged.",
    linkLabel: "How participation works",
  },
  full: {
    eyebrow: "Participate",
    title: "How participation works",
    lede: "Different levels of technical experience are welcome, and interdisciplinary teams are encouraged. You work with others on a practical challenge for approximately 24 hours.",
  },
};

export const participationSteps = [
  {
    title: "Register",
    description:
      "Registration is not open yet. The link will appear here once a platform is confirmed.",
  },
  {
    title: "Form a team",
    description:
      "The format is team-based. How teams are formed has not been published.",
  },
  {
    title: "Work on a challenge",
    description:
      "Approximately 24 hours of active hacking on a practical, impact-driven brief.",
  },
  {
    title: "Present the result",
    description:
      "How and when results are presented will be added once the programme is confirmed.",
  },
];

export const faqCopy: { teaser: SectionCopy; full: SectionCopy } = {
  teaser: {
    eyebrow: "FAQ",
    title: "Questions",
    lede: "Answers cover only what is confirmed.",
    linkLabel: "All questions",
  },
  full: {
    eyebrow: "FAQ",
    title: "Questions",
    lede: "Answers cover only what is confirmed. Everything else is marked as not yet announced.",
  },
};

export const pageCopy: Record<
  "about" | "challenges" | "programme" | "sponsors" | "faq" | "participation",
  PageCopy
> = {
  about: {
    metaTitle: "About",
    metaDescription: `The vision behind ${siteConfig.name}: sustainability, emerging technology and real-world impact.`,
    eyebrow: "About",
    heading: siteConfig.motto,
    lede: siteConfig.description,
  },
  challenges: {
    metaTitle: "Challenges",
    metaDescription:
      "Practical, impact-driven challenges for sustAInIT. Briefs will be announced.",
    eyebrow: "Challenges",
    heading: "Real problems, practical briefs",
    lede: "Teams work on challenges with tangible impact. Briefs have not been published yet.",
  },
  programme: {
    metaTitle: "Programme",
    metaDescription:
      "The sustAInIT programme. The schedule has not been published yet.",
    eyebrow: "Programme",
    heading: "Fri-Sat, 2-3 April 2027",
    lede: "Immerse yourself in a 36-hour weekend of creativity and collaboration—packed with workshops, networking, and an intensive 24-hour hacking sprint where interdisciplinary teams turn bold ideas into practical, sustainable solutions.",
  },
  sponsors: {
    metaTitle: "Sponsors and partners",
    metaDescription:
      "Partner with sustAInIT. Sponsors have not been announced yet.",
    eyebrow: "Sponsors",
    heading: "Support sustainable technology",
    lede: "The hackathon connects academia, industry and society. Partnership details and confirmed partners will be listed here.",
  },
  faq: {
    metaTitle: "FAQ",
    metaDescription:
      "Frequently asked questions about sustAInIT, based on confirmed information.",
    eyebrow: "FAQ",
    heading: "Frequently asked questions",
    lede: "What is confirmed, and what is still open.",
  },
  participation: {
    metaTitle: "Participation",
    metaDescription:
      "Who can take part in sustAInIT and how registration will work. Registration is not open yet.",
    eyebrow: "Participate",
    heading: "Take part",
    lede: "All experience levels are welcome and interdisciplinary teams are encouraged. Registration opens once the platform is confirmed.",
  },
};

export const campusCopy = {
  eyebrow: "On campus",
  title: "Made by students, for everyone",
  lede: "The hackathon grows out of the Aachen Data Science Club, a student club at RWTH Aachen University. Expect people from many fields, laptops open and ideas moving fast.",
  alt: "Illustration of five students with laptops at a long table in a bright hall with arched windows. Icons for code, a leaf and a lightbulb float above them.",
  caption: "Illustration",
};

export const galleryCopy = {
  eyebrow: "The people",
  title: "Built by people, together",
  lede: "A hackathon is mostly conversation: students, researchers and practitioners from different fields working through one problem at the same table. These photos are stand-ins until we add our own from ADSC events.",
};

export const partnerBandCopy = {
  label: "Partners and supporters",
  note: "Placeholder logos. Confirmed partners will appear here.",
};
