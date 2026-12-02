import { ParticipationFull } from "@/components/sections/participation-full";
import { PageHero } from "@/components/shared/page-hero";
import { pageCopy } from "@/config/copy";
import { createMetadata } from "@/lib/metadata";

const copy = pageCopy.participation;

export const metadata = createMetadata(
  copy.metaTitle,
  copy.metaDescription,
  "/participation",
);

export default function ParticipationPage() {
  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.heading} lede={copy.lede} />
      <ParticipationFull />
    </>
  );
}
