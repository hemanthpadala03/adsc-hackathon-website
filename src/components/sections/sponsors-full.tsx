import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Tilt } from "@/components/shared/tilt";
import { sponsorsCopy, sponsorsReasons } from "@/config/copy";
import { sponsorSlots } from "@/config/event";
import { siteConfig } from "@/config/site";

/** Long version for the Sponsors page: why partner, all slots, contact. */
export function SponsorsFull() {
  const copy = sponsorsCopy.full;

  return (
    <>
      <section aria-labelledby="sponsors-full-heading" className="py-20 md:py-28">
        <Container>
          <SectionHeading
            id="sponsors-full-heading"
            eyebrow={copy.eyebrow}
            title={copy.title}
            lede={copy.lede}
          />
          <dl className="mt-12 grid gap-10 md:grid-cols-3">
            {sponsorsReasons.map((reason) => (
              <div key={reason.title} className="border-l-2 border-turquoise pl-5">
                <dt className="font-serif text-2xl text-foreground">{reason.title}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {reason.description}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
      <section aria-labelledby="sponsors-slots-heading" className="py-20 md:py-28">
        <Container>
          <h2
            id="sponsors-slots-heading"
            className="font-serif text-3xl text-foreground"
          >
            Confirmed partners
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {sponsorSlots.map((slot) => (
              <li key={slot.id}>
                <Tilt className="rounded-lg">
                  <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-foreground/25 surface bg-white/85 text-sm text-muted-foreground">
                    {slot.label}
                  </div>
                </Tilt>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-muted-foreground">
            {siteConfig.contactEmail ? (
              <>
                Partnership enquiries:{" "}
                <a
                  className="font-medium text-link underline underline-offset-4"
                  href={`mailto:${siteConfig.contactEmail}`}
                >
                  {siteConfig.contactEmail}
                </a>
              </>
            ) : (
              "A partnership contact will be published here soon."
            )}
          </p>
        </Container>
      </section>
    </>
  );
}
