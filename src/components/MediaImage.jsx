/**
 * Reusable image slot for thumbnail, outfit, and setup cards.
 *
 * Renders an <img> that fills its parent (position: absolute, inset: 0)
 * only when `src` is a non-empty string.
 * When `src` is empty the component renders nothing — the parent's
 * gradient CSS class acts as the visual fallback.
 *
 * HOW TO ADD IMAGES
 * -----------------
 * 1. Drop images into subfolders of /public:
 *      public/thumbnails/vertical/tv-01.webp
 *      public/thumbnails/horizontal/th-01.webp
 *      public/wardrobe/look-01.webp
 *      public/production/setup-h1.webp
 *
 * 2. Update the matching data file with the public-root path:
 *      src: "/thumbnails/vertical/tv-01.webp"
 *
 * 3. The image appears automatically — no component changes needed.
 */
export default function MediaImage({ src, alt = "", style = {} }) {
  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "center",
        display: "block",
        ...style,
      }}
    />
  );
}
