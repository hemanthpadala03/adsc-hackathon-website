import { Container } from "@/components/shared/container";
import { MoreLink } from "@/components/shared/more-link";
import { SectionHeading } from "@/components/shared/section-heading";
import { StageTimeline } from "@/components/shared/stage-timeline";
import { programmeCopy, programmeStages } from "@/config/copy";
import { schedule } from "@/config/event";

/** Short version for the home page: stage names only, or the first sessions once confirmed. */
export function ProgrammeTeaser() {
  const copy = programmeCopy.teaser;
  const upcoming = schedule.slice(0, 4);

  return (
    <section aria-labelledby="programme-heading" className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading
            id="programme-heading"
            eyebrow={copy.eyebrow}
            title={copy.title}
            lede={copy.lede}
          />
          <MoreLink href="/programme">{copy.linkLabel}</MoreLink>
        </div>
        {upcoming.length > 0 ? (
          <ol className="space-y-4" aria-label="Programme overview">
            {upcoming.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between rounded-lg border border-border px-5 py-4"
              >
                <span className="font-medium text-foreground">{item.title}</span>
                <span className="text-sm text-muted-foreground">
                  {item.time ?? "Time to be confirmed"}
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <StageTimeline stages={programmeStages} />
        )}
      </Container>
    </section>
  );
}
