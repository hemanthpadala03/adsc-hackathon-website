import Image from "next/image";

import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { galleryCopy } from "@/config/copy";
import { galleryPhotos } from "@/config/gallery";

/** Renders nothing while src/config/gallery.ts is empty. */
export function PhotoGallery() {
  if (galleryPhotos.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="gallery-heading" className="bg-muted/60 py-20 md:py-28">
      <Container>
        <SectionHeading
          id="gallery-heading"
          eyebrow={galleryCopy.eyebrow}
          title={galleryCopy.title}
        />
        <ul className="mt-12 columns-1 gap-6 sm:columns-2">
          {galleryPhotos.map((photo, index) => (
            <li key={photo.src} className="mb-6 break-inside-avoid">
              <Reveal delay={index * 120}>
                <figure>
                  <div className="zoom-frame rounded-xl shadow-sm">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                  {photo.caption || photo.credit ? (
                    <figcaption className="mt-2 text-sm text-muted-foreground">
                      {photo.caption}
                      {photo.caption && photo.credit ? " · " : ""}
                      {photo.credit ? `Photo: ${photo.credit}` : null}
                    </figcaption>
                  ) : null}
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
