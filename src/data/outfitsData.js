/**
 * Section 04 — Wardrobe / Outfit Catalogue
 *
 * HOW TO ADD IMAGES
 * ─────────────────
 * 1. Drop images into:  public/wardrobe/
 *      e.g.  public/wardrobe/look-01.webp
 *
 * 2. Set the `src` field:
 *      src: "/wardrobe/look-01.webp"
 *
 * 3. Leave src: "" to show the gradient colour swatch instead.
 */

export const outfits = [
  { gradClass: "of-1",  label: "Look 01 · Black Party Dress",   src: "/images/one.webp" },
  { gradClass: "of-2",  label: "Look 02 · Purple Casual Wear",  src: "/images/two.webp" },
  { gradClass: "of-3",  label: "Look 03 · Formal Office Blazer",      src: "/images/three.webp" },
  { gradClass: "of-4",  label: "Look 04 · Pink Floral Top",  src: "/images/four.webp" },
  { gradClass: "of-5",  label: "Look 05 · Red Sleeveless Top",   src: "/images/five.webp" },
  { gradClass: "of-6",  label: "Look 06 · Yellow Crop Top",  src: "/images/six.webp" },
  { gradClass: "of-7",  label: "Look 07 · White Spaghetti Top",    src: "/images/seven.webp" },

];

export const catalogueCta = {
  text: "10 looks here — and another",
  highlight: "40+",
  suffix: "in the full catalogue.",
  btnLabel: "View entire catalogue",
  btnHref: "https://drive.google.com/file/d/1x0CFyxIKKpvK3xXcKlA3AWnTOw4xCe0n/view?usp=sharing",
};
