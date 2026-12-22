import Link from "next/link";

import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { isRegistrationOpen, registrationConfig } from "@/config/registration";
import { isDatabaseConfigured } from "@/features/registration/db";
import { RegisterForm } from "@/features/registration/register-form";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Register",
  "Register for sustAInIT.",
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
            ? "Taking part is free. Fill in the form to save your place."
            : "Registration is not open yet."
        }
      />
      <section className="py-16 md:py-24">
        <Container className="max-w-2xl">
          {open ? (
            <>
              {!isDatabaseConfigured() ? (
                <p
                  role="note"
                  className="surface mb-8 rounded-lg border border-petrol/40 bg-white/85 px-4 py-3 text-sm text-foreground"
                >
                  <strong>Preview.</strong> This form is not connected to the database
                  yet, so nothing you enter is saved.
                </p>
              ) : null}
              <p className="mb-8 text-muted-foreground">
                Participation fee:{" "}
                <strong className="text-foreground">
                  {registrationConfig.feeLabel}
                </strong>
              </p>
              <RegisterForm />
            </>
          ) : (
            <div className="space-y-4">
              <p className="text-lg text-muted-foreground">
                We will publish the registration here as soon as it opens.
              </p>
              <Link
                href="/participation"
                className="text-sm font-medium text-link underline underline-offset-4"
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
