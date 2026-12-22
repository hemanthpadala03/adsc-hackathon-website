import { Container } from "@/components/shared/container";
import { ReadingText } from "@/components/shared/reading-text";
import { SectionHeading } from "@/components/shared/section-heading";
import { Tilt } from "@/components/shared/tilt";
import { aboutCopy, venueCopy } from "@/config/copy";
import Image from "next/image";
import { Navigation } from "lucide-react";

export function AboutSection() {
  return (
    <section aria-labelledby="about-heading" className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <SectionHeading
          id="about-heading"
          eyebrow={aboutCopy.eyebrow}
          title={aboutCopy.title}
        />
        <ReadingText
          paragraphs={aboutCopy.paragraphs}
          className="space-y-5 text-xl leading-relaxed text-foreground"
        />
      </Container>
    </section>
  );
}

export function VenueSection() {
  return (
    <section
      aria-labelledby="venue-heading"
      className="border-t border-border py-20 md:py-28"
    >
      <Container className="space-y-12">
        <SectionHeading
          id="venue-heading"
          eyebrow={venueCopy.eyebrow}
          title={venueCopy.title}
        />

        <div className="grid gap-8 md:grid-cols-2">
          {venueCopy.locations.map((place) => (
            <div key={place.name} className="space-y-4">
              <Tilt className="rounded-2xl">
                <a
                  href={place.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${place.name} in Google Maps`}
                  className="surface group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-muted"
                >
                  <Image
                    src={place.image}
                    alt={place.name}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  {/* Hover darken + venue name + navigation prompt */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-6 text-center text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="text-2xl font-semibold">{place.name}</span>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-white/90">
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                      Click for navigation
                    </span>
                  </div>
                </a>
              </Tilt>

              {/* Text under the picture */}
              <div className="space-y-1.5">
                <h3 className="text-xl font-semibold text-foreground">{place.name}</h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {place.description}
                </p>
                <p className="text-sm text-muted-foreground">
                  Address: {place.address}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
