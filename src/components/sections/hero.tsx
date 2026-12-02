import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";

import { Container } from "@/components/shared/container";
import { FlowLines } from "@/components/shared/flow-lines";
import { Typewriter } from "@/components/shared/typewriter";
import { buttonVariants } from "@/components/ui/button";
import { heroCopy } from "@/config/copy";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden text-white">
      <FlowLines className="pointer-events-none absolute inset-x-0 bottom-0 h-72 w-full select-none md:h-96" />
      <Container className="relative z-10 pt-20 pb-40 md:pt-28 md:pb-56">
        <div className="reveal max-w-3xl">
          <p className="text-sm font-medium tracking-wide text-rwth-25">
            {siteConfig.organiser} · {siteConfig.university}
          </p>
          <h1 className="mt-5 font-wordmark text-6xl leading-[1.05] font-bold tracking-tight sm:text-7xl lg:text-8xl">
            <Typewriter text={siteConfig.name} highlight={[4, 6]} />
          </h1>
          <p className="mt-5 text-2xl font-medium text-rwth-25 sm:text-3xl">
            {siteConfig.tagline}
          </p>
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
