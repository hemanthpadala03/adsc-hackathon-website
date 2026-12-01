import { ChallengesFull } from "@/components/sections/challenges-full";
import { PageHero } from "@/components/shared/page-hero";
import { pageCopy } from "@/config/copy";
import { createMetadata } from "@/lib/metadata";

const copy = pageCopy.challenges;

export const metadata = createMetadata(
  copy.metaTitle,
  copy.metaDescription,
  "/challenges",
);

export default function ChallengesPage() {
  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.heading} lede={copy.lede} />
      <ChallengesFull />
    </>
  );
}
