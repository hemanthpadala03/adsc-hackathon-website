import type { GalleryPhoto } from "@/types/content";

/**
 * Real photos for the home page gallery. The section stays hidden while this list is empty.
 *
 * To add a photo:
 * 1. Put the file in public/images/ (JPG or WebP, ideally under 500 KB).
 * 2. Add an entry below with its real width and height in pixels.
 * 3. Write alt text that describes what the photo shows.
 *
 * Only use photos the club owns or has written permission to publish. Campus and
 * RWTH images are usually copyrighted, and people who are recognisable in a photo
 * must agree to its publication. Never add stock photos or invented captions.
 */
export const galleryPhotos: GalleryPhoto[] = [];
