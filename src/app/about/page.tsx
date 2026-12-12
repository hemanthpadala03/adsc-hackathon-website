import { AboutSection, VenueSection } from "@/components/sections/about-section";
import { HighlightsSection } from "@/components/sections/highlights-section";
import { PillarsSection } from "@/components/sections/pillars-section";
import { PageHero } from "@/components/shared/page-hero";
import { pageCopy } from "@/config/copy";
import { createMetadata } from "@/lib/metadata";

const copy = pageCopy.about;

export const metadata = createMetadata(copy.metaTitle, copy.metaDescription, "/about");

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.heading} lede={copy.lede} />
      <AboutSection />
      <VenueSection />
      <PillarsSection />
      <HighlightsSection />
    </>
  );
}
