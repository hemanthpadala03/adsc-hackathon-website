# ADSC Hackathon website

Website for the hackathon organised by the Aachen Data Science Club (ADSC) at RWTH Aachen University.
Motto: **Innovate. Sustain. Inspire.**

The official event name, date, venue, programme, speakers, sponsors, challenges, registration platform and
pricing are **not final**. The site uses "ADSC Hackathon" as a provisional name and shows "Coming soon"
for everything unconfirmed. `sustAInIT` is a working theme, not the confirmed name.

## Stack

Next.js 16 (App Router, Cache Components), React 19, TypeScript (strict), Tailwind CSS 4,
shadcn/ui (Base UI) and Lucide icons.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script                 | Purpose          |
| ---------------------- | ---------------- |
| `npm run lint`         | ESLint           |
| `npm run typecheck`    | `tsc --noEmit`   |
| `npm run build`        | Production build |
| `npm run format`       | Prettier (write) |
| `npm run format:check` | Prettier (check) |

## Where to edit content

All editable content is centralised in `src/config/`:

- `site.ts` – name, motto, theme label, contact email.
- `event.ts` – pillars, highlights, challenges, schedule, sponsor slots, FAQ, capacity policy.
- `registration.ts` – registration URL. Leave `url` as `null` until a platform is confirmed; the
  registration button then stays disabled.
- `navigation.ts`, `social.ts` – navigation and social links.

**Capacity:** the venue limit of 199 includes participants, volunteers and ADSC members. Never publish
it as the number of participant places.

## Structure

```
src/app/            routes (/, about, challenges, programme, sponsors, faq, participation)
src/components/     ui (shadcn), layout, sections, shared
src/features/       independent modules (registration; dashboards, submissions etc. later)
src/config, lib, types
```

## Branches and deployment

`feature/initial-website` → `dev` → `main`. CI (`.github/workflows/ci.yml`) runs lint, typecheck and
build. Deploy with Vercel's GitHub integration: `main` is production, other branches get previews.
Optionally set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) to the final domain.

## Registration (in-house, free)

Registration runs on this site: a form (`/participation/register`) that saves straight to a Postgres
database. Taking part is free, so there is no payment step. It stays **closed** until you open it.

### One-time setup

1. **Database.** Create a Postgres database (for example Neon, EU region, via the Vercel Marketplace).
   Put its connection string in `.env.local` as `DATABASE_URL`, then run `npm run db:init` once.
2. **Email (optional).** Set `RESEND_API_KEY` and `EMAIL_FROM` to send confirmation emails.
3. **Vercel.** Add the same variables in Project Settings, Environment Variables. Never commit them.
4. **Open registration.** Set `REGISTRATION_OPEN=true` and redeploy. Remove it to close again.

| Variable            | Needed for            |
| ------------------- | --------------------- |
| `DATABASE_URL`      | storing registrations |
| `REGISTRATION_OPEN` | `true` opens the form |
| `RESEND_API_KEY`    | confirmation email    |
| `EMAIL_FROM`        | confirmation email    |

The internal capacity cap is in `src/config/registration.ts`. Registrations are in the `registrations`
table: open it in the Neon console to view or export them. To cancel one, set its `status` to
`cancelled`, which frees the place. Never put a key in this repository, because it is public.

### Before opening

- Publish the real privacy notice and imprint (`/privacy`, `/imprint`). They are placeholders now.
- Lower the capacity cap if volunteers and members share the 199-person venue limit.
- Add a rate limit for `/participation/register` in the Vercel Firewall.

### How personal data is protected

- Queries are parameterised and input is validated again on the server.
- The honeypot field and the unique email index limit bots and duplicates.
- Personal data is never logged.
- Security headers are set in `next.config.ts`.

You remain responsible for the stored names, emails and dietary needs. Keep the database in the EU,
restrict who can open it, keep the keys secret, delete data once it is no longer needed, and report a
breach to the data protection authority within 72 hours.

## Pictures

- `public/images/campus-skyline.svg` (hero) and `campus-scene.svg` (home page) are illustrations in the
  official RWTH colours, generated for this project. They are not photos of real places or people.
- Real photos go in `src/config/gallery.ts` (see the comment there). The gallery stays hidden until
  the list has entries. Only publish photos the club owns or has permission to use.
