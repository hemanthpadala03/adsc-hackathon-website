import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";

import { Container } from "@/components/shared/container";
import { FieldIllustration } from "@/components/shared/field-illustration";
import { Motto } from "@/components/shared/motto";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,var(--rwth)_0%,var(--rwth)_55%,var(--petrol)_100%)] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_55%_at_90%_15%,rgba(0,152,161,0.55),transparent),radial-gradient(40%_50%_at_80%_100%,rgba(87,171,39,0.35),transparent)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1.5 bg-[linear-gradient(90deg,var(--rwth),var(--turquoise),var(--green))]"
      />
      <Container className="relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="reveal">
          <p className="text-sm font-medium tracking-wide text-turquoise-25">
            {siteConfig.organiser} · {siteConfig.university}
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            {siteConfig.name}
          </h1>
          <Motto tone="inverse" className="mt-5 text-3xl sm:text-4xl md:text-4xl" />
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-rwth-10">
            A large-scale, interdisciplinary hackathon about technology that serves
            people and the planet. Approximately 24 hours, practical challenges, and
            teams from every discipline and every level of experience.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/about"
              className={cn(
                buttonVariants({ size: "xl" }),
                "bg-white text-rwth hover:bg-white/90",
              )}
            >
              Explore Hackathon
              <ArrowRight aria-hidden />
            </Link>
            <Link
              href="/sponsors"
              className={cn(
                buttonVariants({ variant: "outline", size: "xl" }),
                "border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white",
              )}
            >
              Become a Partner
            </Link>
          </div>
          <p className="mt-6 text-sm text-rwth-25">
            Date, venue and registration will be announced here once confirmed.
          </p>
        </div>
        <div className="hidden lg:block" aria-hidden>
          <FieldIllustration />
        </div>
      </Container>
    </section>
  );
}
