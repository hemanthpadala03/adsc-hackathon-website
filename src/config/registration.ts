/**
 * Registration and payment run in-house:
 * - the form and database live in this project (src/features/registration),
 * - card payment is taken on Stripe's hosted checkout page, so card details
 *   never reach this server.
 *
 * Registration stays closed until the environment variable REGISTRATION_OPEN
 * is "true" (see README). Components read this file; never hard-code values.
 *
 * Do NOT put bank details (IBAN) or any secret here: this repository is public.
 */
export const registrationConfig = {
  /** Set only to send people to an external platform instead. Leave null for the in-house flow. */
  url: null as string | null,
  providerName: null as string | null,
  /** In-house registration page. */
  path: "/participation/register",
  openLabel: "Register",
  closedLabel: "Registration opening soon",
  ticket: {
    name: "ADSC Hackathon participation",
    priceCents: 2000,
    currency: "eur",
  },
  /**
   * Internal hard cap on paid plus reserved places. Never shown publicly.
   * The venue limit (199) also covers volunteers and ADSC members, so lower
   * this if the room is shared with them.
   */
  capacity: 199,
  /** Unpaid places are held for this many minutes (Stripe sessions last at least 30). */
  reservationMinutes: 30,
};

export function isRegistrationOpen(): boolean {
  return process.env.REGISTRATION_OPEN === "true";
}

export function formatTicketPrice(): string {
  const { priceCents, currency } = registrationConfig.ticket;
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(priceCents / 100);
}
