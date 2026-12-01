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

## Registration and payments (in-house)

Registration runs on this site: a form (`/participation/register`), a Postgres database and Stripe's
hosted checkout. Card details never reach our server. The feature stays **closed** until you open it.

### One-time setup

1. **Database.** Create a Postgres database (for example Neon, EU region, via the Vercel Marketplace).
   Put its connection string in `.env.local` as `DATABASE_URL`, then run `npm run db:init` once.
2. **Stripe.** Create a Stripe account for the club (test mode needs no verification). Copy the test
   secret key to `STRIPE_SECRET_KEY`.
3. **Webhook.** In Stripe, add the endpoint `https://<your-domain>/api/stripe/webhook` for the events
   `checkout.session.completed` and `checkout.session.async_payment_succeeded`. Copy its signing
   secret to `STRIPE_WEBHOOK_SECRET`.
4. **Email (optional).** Set `RESEND_API_KEY` and `EMAIL_FROM` to send confirmation emails.
5. **Vercel.** Add the same variables in Project Settings, Environment Variables. Never commit them.
6. **Open registration.** Set `REGISTRATION_OPEN=true` and redeploy. Remove it to close again.

| Variable                | Needed for            |
| ----------------------- | --------------------- |
| `DATABASE_URL`          | storing registrations |
| `STRIPE_SECRET_KEY`     | creating checkouts    |
| `STRIPE_WEBHOOK_SECRET` | confirming payments   |
| `REGISTRATION_OPEN`     | `true` opens the form |
| `RESEND_API_KEY`        | confirmation email    |
| `EMAIL_FROM`            | confirmation email    |

Price, ticket name and the internal capacity cap are in `src/config/registration.ts`.
Payouts go to the bank account saved in the Stripe account. Never put an IBAN or any key in this
repository, because it is public.

### Before opening

- Publish the real privacy notice and imprint (`/privacy`, `/imprint`). They are placeholders now.
- Switch Stripe from test mode to live keys, and create a live webhook.
- Lower the capacity cap if volunteers and members share the 199-person venue limit.
- Update the FAQ entries about price and registration, and the "Still to be confirmed" list.
- Add a rate limit for `/participation/register` in the Vercel Firewall.

### How personal data is protected

- Card data is handled only by Stripe. We store no card numbers.
- Queries are parameterised and input is validated again on the server.
- Webhooks are accepted only with a valid Stripe signature.
- The honeypot field and the unique email index limit bots and duplicates.
- Personal data is never logged, and Stripe metadata holds only an opaque id.
- Security headers are set in `next.config.ts`.

You remain responsible for the stored names, emails and dietary needs. Keep the database in the EU,
restrict who can open it, keep the keys secret, delete data once it is no longer needed, and report a
breach to the data protection authority within 72 hours.

## Pictures

- `public/images/campus-skyline.svg` (hero) and `campus-scene.svg` (home page) are illustrations in the
  official RWTH colours, generated for this project. They are not photos of real places or people.
- Real photos go in `src/config/gallery.ts` (see the comment there). The gallery stays hidden until
  the list has entries. Only publish photos the club owns or has permission to use.
