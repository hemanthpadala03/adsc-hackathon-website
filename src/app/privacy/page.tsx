import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Privacy notice",
  "How the ADSC Hackathon website handles personal data.",
  "/privacy",
);

const collected = [
  "Name and email address",
  "University or organisation, and field of study",
  "Experience level",
  "Dietary needs (optional, free text)",
  "The time you agreed to this notice",
  "Whether your payment was received",
];

const services = [
  {
    name: "Stripe",
    purpose:
      "takes the payment on its own page. Card details are never sent to this website.",
  },
  { name: "Neon (database)", purpose: "stores the registration details listed above." },
  { name: "Vercel", purpose: "hosts this website." },
  { name: "Resend", purpose: "sends the confirmation email." },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy notice"
        lede="The full privacy notice has not been published yet. Registration stays closed until it is."
      />
      <section className="py-16 md:py-24">
        <Container className="max-w-2xl space-y-12">
          <div>
            <h2 className="font-serif text-2xl text-foreground">
              What registration collects
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
              {collected.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-foreground">Services involved</h2>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              {services.map((service) => (
                <li key={service.name}>
                  <strong className="text-foreground">{service.name}</strong>{" "}
                  {service.purpose}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-sm text-muted-foreground">
            Still to be added by the organisers: the responsible body and contact, the
            legal basis, how long data is kept, and how to request access or deletion.
          </p>
        </Container>
      </section>
    </>
  );
}
