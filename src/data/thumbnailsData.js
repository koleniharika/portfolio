/**
 * Section 03 — Thumbnails & Banners
 *
 * HOW TO ADD IMAGES
 * ─────────────────
 * 1. Drop images into /public subfolders:
 *      public/thumbnails/vertical/tv-01.webp
 *      public/thumbnails/horizontal/th-01.webp
 *
 * 2. Set the `src` field to the public-root path:
 *      src: "/thumbnails/vertical/tv-01.webp"
 *
 * 3. Leave src: "" to show the gradient placeholder instead.
 *
 * The component renders the image automatically — no code changes needed.
 */

export const verticalThumbs = [
  { id: "TV · 01", gradClass: "tv-1", cat: "Education", title: "Course Breakdown",    src: "/thumbnails/vertical/ver1.webp" },
  { id: "TV · 02", gradClass: "tv-2", cat: "Lifestyle",  title: "Government Updates",  src: "/thumbnails/vertical/ver2.webp" },
  { id: "TV · 03", gradClass: "tv-3", cat: "Product",    title: "Informational Content",    src: "/thumbnails/vertical/ver3.webp" },
  { id: "TV · 04", gradClass: "tv-4", cat: "Fashion",    title: "Awareness Content", src: "/thumbnails/vertical/ver4.webp" },
  { id: "TV · 05", gradClass: "tv-5", cat: "Brand",      title: "Career Opportunities",         src: "/thumbnails/vertical/ver5.webp" },
  { id: "TV · 06", gradClass: "tv-6", cat: "Reaction",   title: "Policy Updates",   src: "/thumbnails/vertical/ver6.webp" },
];

export const horizontalThumbs = [
  { id: "TH · 01", gradClass: "th-1", cat: "YouTube", title: "Last Minute Exam Tips",   src: "/thumbnails/horizontal/hor1.webp" },
  { id: "TH · 02", gradClass: "th-2", cat: "YouTube", title: "Detailed College Documentaries",     src: "/thumbnails/horizontal/hor2.webp" },
  { id: "TH · 03", gradClass: "th-3", cat: "YouTube", title: "Educational and Informational",             src: "/thumbnails/horizontal/hor3.webp" },
  { id: "TH · 04", gradClass: "th-1", cat: "YouTube", title: "Detailed Career Breakdowns",   src: "/thumbnails/horizontal/hor4.webp" },
  { id: "TH · 05", gradClass: "th-2", cat: "YouTube", title: "Detailed Exam Strategies",     src: "/thumbnails/horizontal/hor5.webp" },
  { id: "TH · 06", gradClass: "th-3", cat: "YouTube", title: "Career Opportunities & Internships",             src: "/thumbnails/horizontal/hor6.webp" },
  { id: "TH · 07", gradClass: "th-3", cat: "YouTube", title: "Detailed Exam Strategies",             src: "/thumbnails/horizontal/hor7.webp" },
  { id: "TH · 08", gradClass: "th-3", cat: "YouTube", title: "Detailed College Breakdowns",src: "/thumbnails/horizontal/hor8.webp" },
  { id: "TH · 09", gradClass: "th-3", cat: "YouTube", title: "Forensic Science Field",src: "/thumbnails/horizontal/hor9.webp" },

];
