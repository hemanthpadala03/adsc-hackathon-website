import Image from "next/image";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { campusCopy } from "@/config/copy";

/** Lively illustration of students hacking together. It is an illustration, not a photo. */
export function CampusSection() {
  return (
    <section aria-labelledby="campus-heading" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          id="campus-heading"
          eyebrow={campusCopy.eyebrow}
          title={campusCopy.title}
          lede={campusCopy.lede}
        />
        <figure className="mt-12">
          <Image
            src="/images/campus-scene.svg"
            alt={campusCopy.alt}
            width={960}
            height={540}
            unoptimized
            className="mx-auto h-auto w-full max-w-4xl rounded-3xl shadow-[0_24px_60px_-32px_rgba(0,84,159,0.5)]"
          />
          <figcaption className="mt-3 text-center text-sm text-muted-foreground">
            {campusCopy.caption}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
