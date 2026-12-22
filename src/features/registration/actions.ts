"use server";

import { redirect } from "next/navigation";

import { isRegistrationOpen, registrationConfig } from "@/config/registration";
import { isDatabaseConfigured, saveRegistration } from "@/features/registration/db";
import { sendConfirmationEmail } from "@/features/registration/email";
import { fieldNames, registrationSchema } from "@/features/registration/schema";

export type RegisterState = {
  message?: string;
  fieldErrors?: Partial<Record<(typeof fieldNames)[number], string>>;
  values?: Record<string, string>;
};

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

/**
 * Validates the form, saves the registration in the database, then shows the thank-you page.
 * Next.js Server Actions already reject cross-site requests, and validation runs again
 * here on the server, so nothing from the browser is trusted.
 */
export async function registerAction(
  _previous: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  if (!isRegistrationOpen()) {
    return { message: "Registration is not open yet." };
  }

  // Honeypot: real people never see or fill this field. Bots often do.
  if (text(formData, "website") !== "") {
    redirect(`${registrationConfig.path}/success`);
  }

  const raw = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    organisation: text(formData, "organisation"),
    fieldOfStudy: text(formData, "fieldOfStudy"),
    experienceLevel: text(formData, "experienceLevel"),
    dietaryNeeds: text(formData, "dietaryNeeds"),
    consent: formData.get("consent"),
  };
  const values = Object.fromEntries(
    Object.entries(raw)
      .filter(([key]) => key !== "consent")
      .map(([key, value]) => [key, String(value)]),
  );

  const parsed = registrationSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: NonNullable<RegisterState["fieldErrors"]> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && (fieldNames as readonly string[]).includes(key)) {
        const name = key as (typeof fieldNames)[number];
        fieldErrors[name] ??= issue.message;
      }
    }
    return { fieldErrors, values, message: "Please check the highlighted fields." };
  }

  if (!isDatabaseConfigured()) {
    console.error("Registration is open but the database is not configured.");
    return {
      values,
      message: "Registration is temporarily unavailable. Please try again later.",
    };
  }

  try {
    const result = await saveRegistration(parsed.data, registrationConfig.capacity);
    if (result === "duplicate") {
      return { values, message: "This email address is already registered." };
    }
    if (result === "full") {
      return {
        values,
        message:
          "Registration is full. Please check back later in case places free up.",
      };
    }
  } catch (error) {
    console.error(
      "Registration failed:",
      error instanceof Error ? error.name : "unknown error",
    );
    return {
      values,
      message: "Something went wrong on our side. Please try again in a moment.",
    };
  }

  // The place is saved. Email is optional and never fails the registration.
  await sendConfirmationEmail(parsed.data.email, parsed.data.name);

  // redirect() throws by design, so it must stay outside the try block.
  redirect(`${registrationConfig.path}/success`);
}
