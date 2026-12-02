import { ProgrammeFull } from "@/components/sections/programme-full";
import { PageHero } from "@/components/shared/page-hero";
import { pageCopy } from "@/config/copy";
import { createMetadata } from "@/lib/metadata";

const copy = pageCopy.programme;

export const metadata = createMetadata(
  copy.metaTitle,
  copy.metaDescription,
  "/programme",
);

export default function ProgrammePage() {
  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.heading} lede={copy.lede} />
      <ProgrammeFull />
    </>
  );
}
