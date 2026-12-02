import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";

import { Container } from "@/components/shared/container";
import { Motto } from "@/components/shared/motto";
import { Typewriter } from "@/components/shared/typewriter";
import { buttonVariants } from "@/components/ui/button";
import { heroCopy } from "@/config/copy";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="text-white">
      <Container className="py-20 md:py-28">
        <div className="reveal max-w-3xl">
          <p className="text-sm font-medium tracking-wide text-rwth-25">
            {siteConfig.organiser} · {siteConfig.university}
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            <Typewriter
              text={siteConfig.name}
              outlineFrom={siteConfig.name.indexOf(" ") + 1}
            />
          </h1>
          <Motto tone="inverse" className="mt-5 text-3xl sm:text-4xl md:text-4xl" />
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-rwth-10">
            {heroCopy.intro}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={heroCopy.primaryCta.href}
              className={cn(
                buttonVariants({ size: "xl" }),
                "bg-white text-rwth hover:bg-white/90",
              )}
            >
              {heroCopy.primaryCta.label}
              <ArrowRight aria-hidden />
            </Link>
            <Link
              href={heroCopy.secondaryCta.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "xl" }),
                "border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white",
              )}
            >
              {heroCopy.secondaryCta.label}
            </Link>
          </div>
          <p className="mt-6 text-sm text-rwth-25">{heroCopy.note}</p>
        </div>
      </Container>
    </section>
  );
}
