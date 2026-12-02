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
export const galleryPhotos: GalleryPhoto[] = [
  // Stand-in stock photos (Pexels licence). Replace with ADSC's own photos when available.
  {
    src: "/images/students-laptop-group.jpg",
    alt: "Three students sit around a table outdoors, smiling as they look at a laptop and a notebook.",
    width: 1600,
    height: 1067,
    caption: "Stand-in photo",
    credit: "William Fortunato / Pexels",
  },
  {
    src: "/images/team-meeting-table.jpg",
    alt: "A woman smiles across a meeting table at two colleagues with laptops, in a bright room with large windows.",
    width: 1400,
    height: 700,
    caption: "Stand-in photo",
  },
  {
    src: "/images/students-outdoor-table.jpg",
    alt: "Two students at an outdoor table share a laptop and notes, one pointing as they talk.",
    width: 1000,
    height: 1500,
    caption: "Stand-in photo",
    credit: "Armin Rimoldi / Pexels",
  },
];
