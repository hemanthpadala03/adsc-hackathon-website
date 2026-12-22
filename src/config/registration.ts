/**
 * Registration is free and runs in-house: the form and the database access live in this
 * project (src/features/registration). Submitting the form saves the place straight away.
 *
 * Registration stays closed until the environment variable REGISTRATION_OPEN
 * is "true" (see README). Components read this file; never hard-code values.
 *
 * Do NOT put any secret here: this repository is public.
 */
export const registrationConfig = {
  /** Set only to send people to an external platform instead. Leave null for the in-house flow. */
  url: null as string | null,
  providerName: null as string | null,
  /** In-house registration page. */
  path: "/participation/register",
  openLabel: "Register",
  closedLabel: "Registration opening soon",
  feeLabel: "Free",
  /**
   * Internal hard cap on registered places. Never shown publicly.
   * The venue limit (199) also covers volunteers and ADSC members, so lower
   * this if the room is shared with them.
   */
  capacity: 199,
};

/**
 * Registration is open when REGISTRATION_OPEN is "true", closed when it is "false".
 * When it is unset, Vercel preview deployments show it as open so reviewers can see the
 * form. Production stays closed until REGISTRATION_OPEN is "true".
 */
export function isRegistrationOpen(): boolean {
  const setting = process.env.REGISTRATION_OPEN;
  if (setting === "true") return true;
  if (setting === "false") return false;
  return process.env.VERCEL_ENV === "preview";
}
