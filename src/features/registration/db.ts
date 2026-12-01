import "server-only";

import { neon } from "@neondatabase/serverless";

import type { RegistrationInput } from "@/features/registration/schema";

/**
 * Data access layer for registrations. Server only.
 * Every query is parameterised, so user input is never concatenated into SQL.
 * Never log rows or parameters: they contain personal data.
 */

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }
  return neon(url);
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export async function isAlreadyPaid(email: string): Promise<boolean> {
  const sql = getSql();
  const rows = await sql.query(
    "SELECT 1 FROM registrations WHERE email = $1 AND status = 'paid' LIMIT 1",
    [email],
  );
  return rows.length > 0;
}

type ReserveResult = { kind: "reserved"; id: string } | { kind: "full" };

/**
 * Creates (or refreshes) a pending registration, holding a place for a limited time.
 * The capacity check happens in the same statement as the insert. Paid places and
 * unexpired reservations from other people count towards the cap. Under heavy
 * simultaneous load the cap can be exceeded by a few places, so keep a small margin.
 */
export async function reservePlace(
  input: RegistrationInput,
  capacity: number,
  reservationMinutes: number,
): Promise<ReserveResult> {
  const sql = getSql();
  const rows = await sql.query(
    `INSERT INTO registrations
       (name, email, organisation, field_of_study, experience_level, dietary_needs,
        consent_at, status, reserved_until)
     SELECT $1, $2, $3, $4, $5, $6, now(), 'pending', now() + make_interval(mins => $7::int)
     WHERE (
       SELECT count(*) FROM registrations
       WHERE email <> $2
         AND (status = 'paid' OR (status = 'pending' AND reserved_until > now()))
     ) < $8::int
     ON CONFLICT (email) DO UPDATE SET
       name = EXCLUDED.name,
       organisation = EXCLUDED.organisation,
       field_of_study = EXCLUDED.field_of_study,
       experience_level = EXCLUDED.experience_level,
       dietary_needs = EXCLUDED.dietary_needs,
       consent_at = EXCLUDED.consent_at,
       status = 'pending',
       reserved_until = EXCLUDED.reserved_until
     WHERE registrations.status <> 'paid'
     RETURNING id`,
    [
      input.name,
      input.email,
      input.organisation,
      input.fieldOfStudy,
      input.experienceLevel,
      input.dietaryNeeds,
      reservationMinutes,
      capacity,
    ],
  );

  const id = rows[0]?.id;
  return typeof id === "string" ? { kind: "reserved", id } : { kind: "full" };
}

export async function attachStripeSession(
  id: string,
  sessionId: string,
): Promise<void> {
  const sql = getSql();
  await sql.query("UPDATE registrations SET stripe_session_id = $2 WHERE id = $1", [
    id,
    sessionId,
  ]);
}

/**
 * Marks a registration as paid. Returns the person only the first time, so the
 * confirmation email is sent once even if Stripe delivers the event twice.
 */
export async function markPaid(
  id: string,
  sessionId: string,
): Promise<{ name: string; email: string } | null> {
  const sql = getSql();
  const rows = await sql.query(
    `UPDATE registrations
       SET status = 'paid', paid_at = now(), stripe_session_id = $2, reserved_until = NULL
     WHERE id = $1 AND status <> 'paid'
     RETURNING name, email`,
    [id, sessionId],
  );
  const row = rows[0];
  if (!row) return null;
  return { name: String(row.name), email: String(row.email) };
}
