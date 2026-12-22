import { Container } from "@/components/shared/container";
import { MoreLink } from "@/components/shared/more-link";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Tilt } from "@/components/shared/tilt";
import { challengesCopy } from "@/config/copy";
import { challenges } from "@/config/event";

/** Short version for the home page: featured challenges only, summary text. */
export function ChallengesTeaser() {
  const copy = challengesCopy.teaser;
  const featured = challenges.filter((challenge) => challenge.featured);

  return (
    <section aria-labelledby="challenges-heading" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          id="challenges-heading"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lede={copy.lede}
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {featured.map((challenge, index) => (
            <li key={challenge.id}>
              <Reveal delay={index * 100} className="h-full">
                <Tilt className="h-full rounded-xl">
                  <div className="h-full rounded-xl border border-dashed border-foreground/25 surface bg-white/85 p-6">
                    <p className="text-xs font-medium tracking-wide text-eyebrow uppercase">
                      {challenge.statusLabel}
                    </p>
                    <h3 className="mt-3 font-serif text-2xl text-foreground">
                      {challenge.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {challenge.summary}
                    </p>
                  </div>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ul>
        <MoreLink href="/challenges">{copy.linkLabel}</MoreLink>
      </Container>
    </section>
  );
}
