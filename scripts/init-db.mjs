// Creates the registrations table. Safe to run more than once.
// Usage: put DATABASE_URL in .env.local, then run `npm run db:init`.
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set. Add it to .env.local first.");
  process.exit(1);
}

const sql = neon(url);

const statements = [
  `CREATE TABLE IF NOT EXISTS registrations (
     id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
     created_at timestamptz NOT NULL DEFAULT now(),
     name text NOT NULL,
     email text NOT NULL UNIQUE,
     organisation text NOT NULL,
     field_of_study text NOT NULL,
     experience_level text NOT NULL,
     dietary_needs text NOT NULL DEFAULT '',
     consent_at timestamptz NOT NULL,
     status text NOT NULL CHECK (status IN ('pending', 'paid')),
     reserved_until timestamptz,
     stripe_session_id text,
     paid_at timestamptz
   )`,
  `CREATE INDEX IF NOT EXISTS registrations_status_idx
     ON registrations (status, reserved_until)`,
];

for (const statement of statements) {
  await sql.query(statement);
}
console.log("Database is ready.");
