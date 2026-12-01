import { SponsorsFull } from "@/components/sections/sponsors-full";
import { PageHero } from "@/components/shared/page-hero";
import { pageCopy } from "@/config/copy";
import { createMetadata } from "@/lib/metadata";

const copy = pageCopy.sponsors;

export const metadata = createMetadata(
  copy.metaTitle,
  copy.metaDescription,
  "/sponsors",
);

export default function SponsorsPage() {
  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.heading} lede={copy.lede} />
      <SponsorsFull />
    </>
  );
}
