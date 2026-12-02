/**
 * Logos for the moving partner band on the home page.
 *
 * These are PLACEHOLDERS. No partner has been confirmed yet, so the band shows generic
 * marks. To use a real partner: put the logo in public/images/partners/, then replace the
 * entry with { name: "Partner name", src: "/images/partners/file.svg", width, height }.
 * Only add a logo once the partner has agreed to be listed.
 */
export type PartnerLogo = {
  name: string;
  /** Leave out to show a generated placeholder mark. */
  src?: string;
  width?: number;
  height?: number;
};

export const partnerLogos: PartnerLogo[] = [
  { name: "Partner 01" },
  { name: "Partner 02" },
  { name: "Partner 03" },
  { name: "Partner 04" },
  { name: "Partner 05" },
  { name: "Partner 06" },
  { name: "Partner 07" },
  { name: "Partner 08" },
];
