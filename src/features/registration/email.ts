import "server-only";

import { siteConfig } from "@/config/site";

/**
 * Sends the confirmation email through Resend's HTTP API. Optional: without
 * RESEND_API_KEY and EMAIL_FROM nothing is sent and registration still works.
 * Never log the recipient or the message.
 */
export async function sendConfirmationEmail(to: string, name: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    console.warn("Confirmation email skipped: email is not configured.");
    return;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        subject: `Your registration for the ${siteConfig.name}`,
        text: [
          `Hi ${name},`,
          "",
          `Thank you for registering for the ${siteConfig.name}. We received your payment and your place is confirmed.`,
          "",
          "We will email you the date, venue and programme as soon as they are confirmed.",
          "",
          siteConfig.organiser,
        ].join("\n"),
      }),
    });
    if (!response.ok) {
      console.error("Confirmation email failed with status", response.status);
    }
  } catch {
    console.error("Confirmation email request failed.");
  }
}
