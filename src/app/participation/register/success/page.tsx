import Link from "next/link";

import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Thank you",
  "Thank you for registering for the ADSC Hackathon.",
  "/participation/register/success",
);

export default function RegistrationSuccessPage() {
  return (
    <>
      <PageHero
        eyebrow="Register"
        title="Thank you"
        lede="We are processing your payment."
      />
      <section className="py-16 md:py-24">
        <Container className="max-w-2xl space-y-4">
          <p className="text-lg text-muted-foreground">
            Once your payment is confirmed you will receive an email. Some payment
            methods take a little longer than cards. If you have heard nothing after a
            day, please contact us.
          </p>
          <Link
            href="/"
            className="text-sm font-medium text-rwth-50 underline underline-offset-4"
          >
            Back to the home page
          </Link>
        </Container>
      </section>
    </>
  );
}
