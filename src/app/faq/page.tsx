import { FaqFull } from "@/components/sections/faq-full";
import { PageHero } from "@/components/shared/page-hero";
import { pageCopy } from "@/config/copy";
import { createMetadata } from "@/lib/metadata";

const copy = pageCopy.faq;

export const metadata = createMetadata(copy.metaTitle, copy.metaDescription, "/faq");

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.heading} lede={copy.lede} />
      <FaqFull />
    </>
  );
}
