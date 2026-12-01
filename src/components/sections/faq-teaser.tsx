import { FaqList } from "@/components/sections/faq-list";
import { Container } from "@/components/shared/container";
import { MoreLink } from "@/components/shared/more-link";
import { SectionHeading } from "@/components/shared/section-heading";
import { faqCopy } from "@/config/copy";
import { faqs } from "@/config/event";

/** Short version for the home page: featured questions only. */
export function FaqTeaser() {
  const copy = faqCopy.teaser;

  return (
    <section aria-labelledby="faq-heading" className="bg-muted/60 py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <SectionHeading
            id="faq-heading"
            eyebrow={copy.eyebrow}
            title={copy.title}
            lede={copy.lede}
          />
          <MoreLink href="/faq">{copy.linkLabel}</MoreLink>
        </div>
        <FaqList items={faqs.filter((item) => item.featured)} />
      </Container>
    </section>
  );
}
