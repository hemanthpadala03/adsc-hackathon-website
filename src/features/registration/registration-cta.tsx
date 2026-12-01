import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button";
import { isRegistrationOpen, registrationConfig } from "@/config/registration";

type RegistrationCtaProps = {
  size?: "default" | "xl";
  variant?: "default" | "outline";
  className?: string;
};

/**
 * Single registration entry point. It reads `registrationConfig` only.
 * - external `url` set: opens that link in a new tab,
 * - otherwise, when registration is open: goes to the in-house form,
 * - otherwise: a disabled, non-interactive state.
 */
export function RegistrationCta({
  size = "xl",
  variant = "default",
  className,
}: RegistrationCtaProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (registrationConfig.url) {
    return (
      <a
        href={registrationConfig.url}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {registrationConfig.openLabel}
        <ArrowUpRight aria-hidden />
      </a>
    );
  }

  if (isRegistrationOpen()) {
    return (
      <Link href={registrationConfig.path} className={classes}>
        {registrationConfig.openLabel}
      </Link>
    );
  }

  return (
    <span
      role="link"
      aria-disabled="true"
      className={cn(classes, "cursor-not-allowed opacity-70")}
    >
      {registrationConfig.closedLabel}
    </span>
  );
}
