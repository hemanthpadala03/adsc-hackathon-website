import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { StageTimeline } from "@/components/shared/stage-timeline";
import { programmeCopy, programmeStages } from "@/config/copy";
import { schedule } from "@/config/event";

/** Long version for the Programme page: full timeline with descriptions. */
export function ProgrammeFull() {
  const copy = programmeCopy.full;

  return (
    <section aria-labelledby="programme-full-heading" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          id="programme-full-heading"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lede={copy.lede}
        />
        {schedule.length > 0 ? (
          <ol className="mt-12 space-y-8 border-l border-foreground/15 pl-8">
            {schedule.map((item) => (
              <li key={item.id}>
                <p className="text-sm font-medium text-eyebrow">
                  {item.time ?? "Time to be confirmed"}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        ) : (
          <div className="mt-12 max-w-2xl">
            <StageTimeline stages={programmeStages} />
          </div>
        )}
      </Container>
    </section>
  );
}
