import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { aboutCopy } from "@/config/copy";

export function AboutSection() {
  return (
    <section aria-labelledby="about-heading" className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <SectionHeading
          id="about-heading"
          eyebrow={aboutCopy.eyebrow}
          title={aboutCopy.title}
        />
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          {aboutCopy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Container>
    </section>
  );
}
