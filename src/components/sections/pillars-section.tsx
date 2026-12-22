import { Container } from "@/components/shared/container";
import { pillarsCopy } from "@/config/copy";
import { pillars } from "@/config/event";
import { PillarJourney } from "@/features/pillars/pillar-journey";

export function PillarsSection() {
  return (
    <section aria-labelledby="pillars-heading" className="py-20 md:py-28">
      <Container>
        <PillarJourney
          id="pillars-heading"
          eyebrow={pillarsCopy.eyebrow}
          title={pillarsCopy.title}
          pillars={pillars}
        />
      </Container>
    </section>
  );
}
