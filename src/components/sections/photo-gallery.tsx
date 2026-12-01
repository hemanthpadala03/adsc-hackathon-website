import Image from "next/image";

import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { galleryCopy } from "@/config/copy";
import { galleryPhotos } from "@/config/gallery";

/**
 * Renders nothing while src/config/gallery.ts is empty.
 * On wide screens a tall (portrait) photo fills the right column beside two stacked
 * landscape photos; on narrow screens every photo simply stacks.
 */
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
          lede={galleryCopy.lede}
        />
        {/* One Reveal for the whole grid so all photos fade in together. */}
        <Reveal className="mt-12">
          <ul className="grid gap-6 md:grid-cols-2">
            {galleryPhotos.map((photo) => {
              const tall = photo.height > photo.width;
              return (
                <li
                  key={photo.src}
                  className={tall ? "md:col-start-2 md:row-span-2 md:row-start-1" : undefined}
                >
                  <figure className="flex h-full flex-col">
                    <div
                      className={`zoom-frame relative rounded-xl shadow-sm ${tall ? "md:min-h-0 md:flex-1" : ""}`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw"
                        className={`h-auto w-full ${tall ? "md:absolute md:inset-0 md:h-full md:object-cover" : ""}`}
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
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
