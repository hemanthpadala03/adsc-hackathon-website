import Link from "next/link";

import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { formatTicketPrice, isRegistrationOpen } from "@/config/registration";
import { isDatabaseConfigured } from "@/features/registration/db";
import { RegisterForm } from "@/features/registration/register-form";
import { isStripeConfigured } from "@/features/registration/stripe";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Register",
  "Register for the ADSC Hackathon.",
  "/participation/register",
);

export default function RegisterPage() {
  const open = isRegistrationOpen();

  return (
    <>
      <PageHero
        eyebrow="Register"
        title="Register for the hackathon"
        lede={
          open
            ? "Fill in the form, then pay on the next page to confirm your place."
            : "Registration is not open yet."
        }
      />
      <section className="py-16 md:py-24">
        <Container className="max-w-2xl">
          {open ? (
            <>
              {!isDatabaseConfigured() || !isStripeConfigured() ? (
                <p
                  role="note"
                  className="mb-8 rounded-lg border border-petrol/40 bg-rwth/25 px-4 py-3 text-sm text-foreground"
                >
                  <strong>Preview.</strong> This form is not connected to payments yet,
                  so nothing you enter is saved and no payment is taken.
                </p>
              ) : null}
              <p className="mb-8 text-muted-foreground">
                Participation fee:{" "}
                <strong className="text-foreground">{formatTicketPrice()}</strong>. Your
                place is held for 30 minutes while you pay.
              </p>
              <RegisterForm priceLabel={formatTicketPrice()} />
            </>
          ) : (
            <div className="space-y-4">
              <p className="text-lg text-muted-foreground">
                We will publish the registration here as soon as it opens.
              </p>
              <Link
                href="/participation"
                className="text-sm font-medium text-rwth-50 underline underline-offset-4"
              >
                Back to participation
              </Link>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
