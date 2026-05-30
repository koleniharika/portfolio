/**
 * Section 05 — Shoot Setups & Locations
 *
 * GRID LAYOUT:  4 columns, 2 rows
 *   Row 1 →  [ WIDE ][ SHORT ][ SHORT ][ SHORT ]
 *   Row 2 →  [ SHORT ][ SHORT ][ SHORT ][ WIDE ]
 *
 * Keep items in this exact order so the CSS grid auto-places them correctly.
 *
 * type: "wide"   →  16:9  horizontal card  (YouTube watch or shorts embed)
 * type: "short"  →  9:16  vertical card    (YouTube Shorts embed)
 *
 * HOW TO ADD A VIDEO
 * ──────────────────
 * Paste any YouTube URL into the `link` field:
 *   Shorts:  https://youtube.com/shorts/VIDEO_ID
 *   Videos:  https://youtube.com/watch?v=VIDEO_ID
 *
 * Leave link: "" to show the gradient placeholder.
 */

export const setupData = [
  // ── Row 1 ──────────────────────────────────────────
  { id: 1, type: "wide",  title: "Setup H · 01 — Plain white backdrop",  gradClass: "setup-h1", link: "https://youtu.be/w0QYOW42s_4?si=Y3CYqvvwkXfUiRQZ" },
  { id: 2, type: "short", title: "Setup V · 01 — Studio / black backdrop", gradClass: "setup-v1", link: "https://youtube.com/shorts/zIAPG79iHJA?si=6wfL7u4k6l9HcGrd" },
  { id: 3, type: "short", title: "Setup V · 02 — Stairs / warm afternoon", gradClass: "setup-v2", link: "https://youtube.com/shorts/aFg1mzeNLro?si=NyOIYZwjNPfj7j2B" },
  { id: 4, type: "short", title: "Setup V · 03 — Outdoor balcony",          gradClass: "setup-v3", link: "https://youtube.com/shorts/F-W1w4s5IHg?si=vG4MvOSm8e021vMD" },
  // ── Row 2 ──────────────────────────────────────────
  { id: 5, type: "short", title: "Setup V · 04 — Outdoor greenery",          gradClass: "setup-v1", link: "https://youtube.com/shorts/bMVwRLMqbMU?si=1e2IXKIcD4Mp1RG0" },
  { id: 6, type: "short", title: "Setup V · 05 — Warm indoor light",         gradClass: "setup-v2", link: "https://youtube.com/shorts/8hC2e1lswuI?si=N42Cd1D7_WBbyqOr" },
  { id: 7, type: "short", title: "Setup V · 06 — Minimal desk",              gradClass: "setup-v3", link: "https://youtube.com/shorts/uuHMalmI81E?si=roPVzE17hRRayJss" },
  { id: 8, type: "wide",  title: "Setup H · 02 — Outdoor greenery",          gradClass: "setup-h2", link: "https://youtu.be/Sq6uR0OaFAk?si=OsPaENUhC5WZvsd3" },
];
