import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Imprint",
  "Provider information for the ADSC Hackathon website.",
  "/imprint",
);

export default function ImprintPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Imprint"
        lede="The provider details have not been added yet."
      />
      <section className="py-16 md:py-24">
        <Container className="max-w-2xl space-y-4">
          <p className="text-lg text-muted-foreground">
            This website is run by the {siteConfig.organiser}. The legal details of the
            club, including its address, representatives and register entry, will be
            added here by the organisers before registration opens.
          </p>
        </Container>
      </section>
    </>
  );
}
