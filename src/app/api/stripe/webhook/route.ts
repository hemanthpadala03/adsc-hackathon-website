import type Stripe from "stripe";

import { markPaid } from "@/features/registration/db";
import { sendConfirmationEmail } from "@/features/registration/email";
import { getStripe } from "@/features/registration/stripe";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Stripe calls this endpoint when a payment succeeds. The signature is verified
 * against the raw body, so only genuine Stripe events are accepted.
 */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !process.env.STRIPE_SECRET_KEY) {
    return new Response("Webhook is not configured", { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return new Response("Missing signature", { status: 400 });
  }

  const body = await request.text();
  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, signature, secret);
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  if (
    event.type === "checkout.session.completed" ||
    event.type === "checkout.session.async_payment_succeeded"
  ) {
    const session = event.data.object;
    const registrationId = session.metadata?.registration_id;

    if (
      session.payment_status === "paid" &&
      registrationId &&
      UUID.test(registrationId)
    ) {
      try {
        const person = await markPaid(registrationId, session.id);
        if (person) {
          await sendConfirmationEmail(person.email, person.name);
        }
      } catch {
        // A non-2xx response makes Stripe retry later.
        console.error("Could not record a payment.");
        return new Response("Could not record payment", { status: 500 });
      }
    }
  }

  return Response.json({ received: true });
}
