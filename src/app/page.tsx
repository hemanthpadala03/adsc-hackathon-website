import { AboutSection } from "@/components/sections/about-section";
import { CampusSection } from "@/components/sections/campus-section";
import { ChallengesTeaser } from "@/components/sections/challenges-teaser";
import { FaqTeaser } from "@/components/sections/faq-teaser";
import { Hero } from "@/components/sections/hero";
import { HighlightsSection } from "@/components/sections/highlights-section";
import { ParticipationTeaser } from "@/components/sections/participation-teaser";
import { PhotoGallery } from "@/components/sections/photo-gallery";
import { PillarsSection } from "@/components/sections/pillars-section";
import { ProgrammeTeaser } from "@/components/sections/programme-teaser";
import { SponsorsTeaser } from "@/components/sections/sponsors-teaser";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <CampusSection />
      <PillarsSection />
      <HighlightsSection />
      <PhotoGallery />
      <ChallengesTeaser />
      <ProgrammeTeaser />
      <SponsorsTeaser />
      <ParticipationTeaser />
      <FaqTeaser />
    </>
  );
}
