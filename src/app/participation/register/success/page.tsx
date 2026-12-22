import Link from "next/link";

import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Thank you",
  "Thank you for registering for sustAInIT.",
  "/participation/register/success",
);

export default function RegistrationSuccessPage() {
  return (
    <>
      <PageHero eyebrow="Register" title="Thank you" lede="You are registered." />
      <section className="py-16 md:py-24">
        <Container className="max-w-2xl space-y-4">
          <p className="text-lg text-muted-foreground">
            Your place is saved and there is nothing to pay. We will email you the date,
            venue and programme as soon as they are confirmed.
          </p>
          <Link
            href="/"
            className="text-sm font-medium text-rwth underline underline-offset-4"
          >
            Back to the home page
          </Link>
        </Container>
      </section>
    </>
  );
}
