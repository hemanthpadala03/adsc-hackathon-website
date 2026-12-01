import "server-only";

import Stripe from "stripe";

import { registrationConfig } from "@/config/registration";
import { getSiteUrl } from "@/lib/site-url";

let client: Stripe | null = null;

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is not set");
  }
  client ??= new Stripe(key);
  return client;
}

/**
 * Creates a Stripe-hosted checkout page for one place.
 * Only the registration id travels as metadata, never personal data.
 */
export async function createCheckoutSession(registrationId: string, email: string) {
  const { ticket, reservationMinutes, path } = registrationConfig;
  const siteUrl = getSiteUrl();
  // Stripe requires a session to live at least 30 minutes.
  const lifetimeSeconds = Math.max(reservationMinutes, 30) * 60 + 60;

  return getStripe().checkout.sessions.create({
    mode: "payment",
    customer_email: email,
    client_reference_id: registrationId,
    metadata: { registration_id: registrationId },
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: ticket.currency,
          unit_amount: ticket.priceCents,
          product_data: { name: ticket.name },
        },
      },
    ],
    expires_at: Math.floor(Date.now() / 1000) + lifetimeSeconds,
    success_url: `${siteUrl}${path}/success`,
    cancel_url: `${siteUrl}${path}`,
  });
}
