"use client";

import Link from "next/link";
import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { registerAction, type RegisterState } from "@/features/registration/actions";
import { experienceLevels } from "@/features/registration/schema";

const initialState: RegisterState = {};

const inputClass =
  "h-11 w-full rounded-lg border border-border bg-white/5 px-3 text-base text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
};

function Field({ id, label, error, hint, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: string) {
  return (
    [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
      .filter(Boolean)
      .join(" ") || undefined
  );
}

export function RegisterForm({ priceLabel }: { priceLabel: string }) {
  const [state, formAction, pending] = useActionState(registerAction, initialState);
  const errors = state.fieldErrors ?? {};
  const values = state.values ?? {};

  return (
    <form action={formAction} noValidate className="space-y-6">
      {state.message ? (
        <p
          role="alert"
          className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-foreground"
        >
          {state.message}
        </p>
      ) : null}

      <Field id="name" label="Full name" error={errors.name}>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          defaultValue={values.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy("name", errors.name)}
          className={inputClass}
        />
      </Field>

      <Field id="email" label="Email address" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          defaultValue={values.email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describedBy("email", errors.email)}
          className={inputClass}
        />
      </Field>

      <Field
        id="organisation"
        label="University or organisation"
        error={errors.organisation}
      >
        <input
          id="organisation"
          name="organisation"
          type="text"
          autoComplete="organization"
          required
          maxLength={150}
          defaultValue={values.organisation}
          aria-invalid={Boolean(errors.organisation)}
          aria-describedby={describedBy("organisation", errors.organisation)}
          className={inputClass}
        />
      </Field>

      <Field id="fieldOfStudy" label="Field of study" error={errors.fieldOfStudy}>
        <input
          id="fieldOfStudy"
          name="fieldOfStudy"
          type="text"
          required
          maxLength={150}
          defaultValue={values.fieldOfStudy}
          aria-invalid={Boolean(errors.fieldOfStudy)}
          aria-describedby={describedBy("fieldOfStudy", errors.fieldOfStudy)}
          className={inputClass}
        />
      </Field>

      <Field
        id="experienceLevel"
        label="Experience level"
        error={errors.experienceLevel}
      >
        <select
          id="experienceLevel"
          name="experienceLevel"
          required
          defaultValue={values.experienceLevel ?? ""}
          aria-invalid={Boolean(errors.experienceLevel)}
          aria-describedby={describedBy("experienceLevel", errors.experienceLevel)}
          className={inputClass}
        >
          <option value="" disabled>
            Choose one
          </option>
          {experienceLevels.map((level) => (
            <option key={level.value} value={level.value}>
              {level.label}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id="dietaryNeeds"
        label="Dietary needs (optional)"
        error={errors.dietaryNeeds}
        hint="Only share what we need to cater for you. This can reveal health or religious information, so we handle it with extra care."
      >
        <textarea
          id="dietaryNeeds"
          name="dietaryNeeds"
          rows={3}
          maxLength={300}
          defaultValue={values.dietaryNeeds}
          aria-invalid={Boolean(errors.dietaryNeeds)}
          aria-describedby={describedBy("dietaryNeeds", errors.dietaryNeeds, "hint")}
          className={`${inputClass} h-auto py-2`}
        />
      </Field>

      {/* Honeypot for bots. Hidden from people and assistive technology. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy("consent", errors.consent)}
            className="mt-1 size-5 accent-rwth"
          />
          <label htmlFor="consent" className="text-sm leading-relaxed text-foreground">
            I have read the{" "}
            <Link href="/privacy" className="text-rwth-50 underline underline-offset-4">
              privacy notice
            </Link>{" "}
            and agree that my details are stored to organise the event.
          </label>
        </div>
        {errors.consent ? (
          <p id="consent-error" className="text-sm text-destructive">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="space-y-3">
        <Button type="submit" size="xl" disabled={pending}>
          {pending ? "Please wait…" : `Continue to payment (${priceLabel})`}
        </Button>
        <p className="text-sm text-muted-foreground">
          You will pay on Stripe&apos;s secure page. Your card details never reach this
          website.
        </p>
      </div>
    </form>
  );
}
