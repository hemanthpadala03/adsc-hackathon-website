import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { highlightsCopy } from "@/config/copy";
import { highlights } from "@/config/event";

export function HighlightsSection() {
  return (
    <section aria-labelledby="highlights-heading" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          id="highlights-heading"
          eyebrow={highlightsCopy.eyebrow}
          title={highlightsCopy.title}
        />
        <dl className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 120}
              className="h-full rounded-r-lg border-l-2 border-turquoise py-1 pl-5 hover:border-rwth-50 hover:bg-white/10"
            >
              <dt className="font-serif text-2xl text-foreground">{item.title}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
