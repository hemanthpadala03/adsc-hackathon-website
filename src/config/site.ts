/**
 * Public identity for the hackathon website.
 * Change the name, motto and theme label here when the organisers confirm them.
 *
 */
export const siteConfig = {
  name: "sustAInIT",
  tagline: "Interdisciplinary Hackathon for Sustainable Innovation",
  organiser: "Aachen Data Science Club",
  organiserShort: "ADSC",
  university: "RWTH Aachen University",
  motto: "Innovate. Sustain. Inspire.",
  themeLabel: "sustAInIT",
  description:
    "A large-scale interdisciplinary hackathon organised by the Aachen Data Science Club at RWTH Aachen University. Teams spend approximately 24 hours on practical challenges shaped by sustainability, emerging technology and real-world impact.",
  /** Confirmed date and venue. `startsAt` is the start of the first day, for the countdown. */
  dateLabel: "2–3 April 2027",
  venueLabel: "Couven Hall and SemiTemp, RWTH Aachen",
  startsAt: "2027-04-02T00:00:00+02:00",
  contactEmail: null as string | null,
} as const;
