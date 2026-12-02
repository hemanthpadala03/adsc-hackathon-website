import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { challengesCopy } from "@/config/copy";
import { challenges } from "@/config/event";

/** Long version for the Challenges page: every challenge, full description. */
export function ChallengesFull() {
  const copy = challengesCopy.full;

  return (
    <section aria-labelledby="challenges-full-heading" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          id="challenges-full-heading"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lede={copy.lede}
        />
        <ol className="mt-12 divide-y divide-border border-y border-border">
          {challenges.map((challenge, index) => (
            <li
              key={challenge.id}
              className="grid gap-4 py-10 md:grid-cols-[8rem_1fr] md:gap-10"
            >
              <span className="font-serif text-4xl text-turquoise-50">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="text-xs font-medium tracking-wide text-turquoise-50 uppercase">
                  {challenge.statusLabel}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-foreground">
                  {challenge.title}
                </h3>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed text-foreground">
                  {challenge.summary}
                </p>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                  {challenge.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
