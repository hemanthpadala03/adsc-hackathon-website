import { Container } from "@/components/shared/container";
import { MoreLink } from "@/components/shared/more-link";
import { SectionHeading } from "@/components/shared/section-heading";
import { Tilt } from "@/components/shared/tilt";
import { sponsorsCopy } from "@/config/copy";
import { sponsorSlots } from "@/config/event";

/** Short version for the home page: a compact strip of partner slots. */
export function SponsorsTeaser() {
  const copy = sponsorsCopy.teaser;

  return (
    <section aria-labelledby="sponsors-heading" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          id="sponsors-heading"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lede={copy.lede}
        />
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {sponsorSlots.map((slot) => (
            <li key={slot.id}>
              <Tilt className="rounded-lg">
                <div className="flex h-20 items-center justify-center rounded-lg border border-dashed border-foreground/25 surface bg-white/85 text-sm text-muted-foreground">
                  {slot.label}
                </div>
              </Tilt>
            </li>
          ))}
        </ul>
        <MoreLink href="/sponsors">{copy.linkLabel}</MoreLink>
      </Container>
    </section>
  );
}
