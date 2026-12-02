import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { StatusPill } from "@/components/shared/status-pill";
import { participationCopy, participationSteps } from "@/config/copy";
import { capacityPolicy, unconfirmedDetails } from "@/config/event";
import { formatTicketPrice, isRegistrationOpen } from "@/config/registration";
import { RegistrationCta } from "@/features/registration/registration-cta";

/** Long version for the Participation page: how it works, capacity note, open items. */
export function ParticipationFull() {
  const copy = participationCopy.full;

  return (
    <>
      <section aria-labelledby="participation-full-heading" className="py-20 md:py-28">
        <Container>
          <SectionHeading
            id="participation-full-heading"
            eyebrow={copy.eyebrow}
            title={copy.title}
            lede={copy.lede}
          />
          <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {participationSteps.map((step, index) => (
              <li key={step.title} className="border-t border-foreground/15 pt-6">
                <span className="font-serif text-3xl text-turquoise-50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section
        aria-labelledby="participation-status-heading"
        className="bg-muted/60 py-20 md:py-28"
      >
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <h2
              id="participation-status-heading"
              className="font-serif text-3xl text-foreground"
            >
              Registration
            </h2>
            <StatusPill>
              {isRegistrationOpen()
                ? "Registration is open"
                : "Registration is not open yet"}
            </StatusPill>
            {isRegistrationOpen() ? (
              <p className="text-foreground">
                Participation fee: <strong>{formatTicketPrice()}</strong>
              </p>
            ) : null}
            <div>
              <RegistrationCta />
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              {capacityPolicy.publicStatement}
            </p>
          </div>
          <div>
            <h3 className="font-serif text-2xl text-foreground">
              Still to be confirmed
            </h3>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              {unconfirmedDetails.map((detail) => (
                <li
                  key={detail}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <span className="text-foreground">{detail}</span>
                  <span className="text-muted-foreground">Coming soon</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
