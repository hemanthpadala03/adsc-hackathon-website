import { Container } from "@/components/shared/container";
import { SpectrumRule } from "@/components/shared/spectrum-rule";
import { Typewriter } from "@/components/shared/typewriter";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lede: string;
};

export function PageHero({ eyebrow, title, lede }: PageHeroProps) {
  return (
    <section className="text-foreground">
      <Container className="py-16 md:py-24">
        <p className="text-sm font-medium tracking-wide text-link">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight break-words sm:text-5xl md:text-6xl">
          <Typewriter text={title} />
        </h1>
        <SpectrumRule className="mt-6" />
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {lede}
        </p>
      </Container>
    </section>
  );
}
