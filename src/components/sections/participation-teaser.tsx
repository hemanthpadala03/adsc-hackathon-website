import { Container } from "@/components/shared/container";
import { MoreLink } from "@/components/shared/more-link";
import { SectionHeading } from "@/components/shared/section-heading";
import { StatusPill } from "@/components/shared/status-pill";
import { participationCopy } from "@/config/copy";
import { isRegistrationOpen } from "@/config/registration";
import { RegistrationCta } from "@/features/registration/registration-cta";

/** Short version for the home page: one line and the registration button. */
export function ParticipationTeaser() {
  const copy = participationCopy.teaser;

  return (
    <section aria-labelledby="participation-heading" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          id="participation-heading"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lede={copy.lede}
        />
        <div className="mt-8 space-y-4">
          <StatusPill>
            {isRegistrationOpen()
              ? "Registration is open"
              : "Registration is not open yet"}
          </StatusPill>
          <div>
            <RegistrationCta />
          </div>
          <MoreLink href="/participation">{copy.linkLabel}</MoreLink>
        </div>
      </Container>
    </section>
  );
}
