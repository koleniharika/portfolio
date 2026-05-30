/**
 * Converts any YouTube Shorts or Watch URL into a looping embed URL.
 *
 * Handles:
 *   https://youtube.com/shorts/VIDEO_ID
 *   https://www.youtube.com/shorts/VIDEO_ID
 *   https://youtube.com/watch?v=VIDEO_ID
 *   https://www.youtube.com/watch?v=VIDEO_ID
 *   https://youtu.be/VIDEO_ID
 *
 * Returns null for empty / unrecognised URLs.
 *
 * NOTE: YouTube requires `playlist=VIDEO_ID` alongside `loop=1` for the
 * loop parameter to actually work inside an iframe embed.
 */
export function getYouTubeEmbedUrl(link) {
  if (!link || typeof link !== "string") return null;
  link = link.trim();

  // YouTube Shorts
  const shorts = link.match(/youtube\.com\/shorts\/([A-Za-z0-9_-]+)/);
  if (shorts) {
    const id = shorts[1];
    return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&playsinline=1&loop=1&playlist=${id}`;
  }

  // YouTube watch  (youtube.com/watch?v=... or youtu.be/...)
  const watch = link.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]+)/);
  if (watch) {
    const id = watch[1];
    return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&playsinline=1&loop=1&playlist=${id}`;
  }

  return null;
}
