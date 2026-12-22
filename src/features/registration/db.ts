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

/**
 * Saves a confirmed registration. There is no limit on places. Returns false when the
 * email address is already registered. Someone whose registration was set to 'cancelled'
 * can register again.
 */
export async function saveRegistration(input: RegistrationInput): Promise<boolean> {
  const sql = getSql();
  const rows = await sql.query(
    `INSERT INTO registrations
       (name, email, organisation, field_of_study, experience_level, dietary_needs,
        consent_at, status)
     VALUES ($1, $2, $3, $4, $5, $6, now(), 'confirmed')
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
    ],
  );
  return rows.length > 0;
}
