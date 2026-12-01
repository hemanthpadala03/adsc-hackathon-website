import { FaqList } from "@/components/sections/faq-list";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { faqCopy } from "@/config/copy";
import { faqs } from "@/config/event";

/** Long version for the FAQ page: every question. */
export function FaqFull() {
  const copy = faqCopy.full;

  return (
    <section aria-labelledby="faq-full-heading" className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading
          id="faq-full-heading"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lede={copy.lede}
        />
        <FaqList items={faqs} />
      </Container>
    </section>
  );
}
