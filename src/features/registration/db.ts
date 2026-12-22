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

export type SaveResult = "saved" | "duplicate" | "full";

/** Any fixed number works: it only names the lock that registrations queue on. */
const CAPACITY_LOCK = 20270401;

/**
 * Saves a confirmed registration. The transaction takes a lock first, so simultaneous
 * sign-ups are counted one after the other and the cap is never exceeded.
 * Someone whose registration was set to 'cancelled' can register again.
 */
export async function saveRegistration(
  input: RegistrationInput,
  capacity: number,
): Promise<SaveResult> {
  const sql = getSql();
  const [, existing, saved] = await sql.transaction([
    sql.query("SELECT pg_advisory_xact_lock($1::bigint)", [CAPACITY_LOCK]),
    sql.query(
      "SELECT 1 FROM registrations WHERE email = $1 AND status = 'confirmed' LIMIT 1",
      [input.email],
    ),
    sql.query(
      `INSERT INTO registrations
         (name, email, organisation, field_of_study, experience_level, dietary_needs,
          consent_at, status)
       SELECT $1, $2, $3, $4, $5, $6, now(), 'confirmed'
       WHERE (SELECT count(*) FROM registrations WHERE status = 'confirmed') < $7::int
       ON CONFLICT (email) DO UPDATE SET
         name = EXCLUDED.name,
         organisation = EXCLUDED.organisation,
         field_of_study = EXCLUDED.field_of_study,
         experience_level = EXCLUDED.experience_level,
         dietary_needs = EXCLUDED.dietary_needs,
         consent_at = EXCLUDED.consent_at,
         status = 'confirmed'
       WHERE registrations.status = 'cancelled'
       RETURNING id`,
      [
        input.name,
        input.email,
        input.organisation,
        input.fieldOfStudy,
        input.experienceLevel,
        input.dietaryNeeds,
        capacity,
      ],
    ),
  ]);

  if (saved.length > 0) return "saved";
  return existing.length > 0 ? "duplicate" : "full";
}
