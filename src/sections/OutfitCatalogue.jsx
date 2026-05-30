import { motion } from "motion/react";
import { outfits, catalogueCta } from "../data/outfitsData";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const ArrowSvg = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path
      d="M2 6h8m0 0L7 3m3 3L7 9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Single outfit card.
 * - gradient class (of-1…of-10) is always the background
 * - when `src` is set, the image is rendered inside .outfit-img
 *   via backgroundImage — this reuses the existing CSS
 *   (background-size: cover; background-position: center; transition: transform)
 *   so hover zoom and rounded-corner inset work exactly as before
 */
function OutfitCard({ outfit }) {
  return (
    <div className={`outfit-card ${outfit.gradClass}`}>
      <div className="phone-frame" />
      <div
        className="outfit-img"
        style={outfit.src ? { backgroundImage: `url(${outfit.src})` } : undefined}
      />
      <div className="outfit-label">{outfit.label}</div>
    </div>
  );
}

export default function OutfitCatalogue() {
  return (
    <section id="outfits" className="outfits-bg">
      <div className="container">
        <motion.div
          className="section-header"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <div>
            <div className="section-tag">/04 — Wardrobe</div>
            <h2 className="section-title">Outfit <em>catalogue</em></h2>
          </div>
          <div className="section-meta">
            Looks I can shoot in — from casual UGC vibes to formal corporate, ethnic and
            fashion-forward editorial. Swipe to browse.
          </div>
        </motion.div>

        <motion.div
          className="outfit-scroll-wrap"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <div className="scroll-hint">Scroll →</div>
          <div className="outfit-scroll">
            {outfits.map((outfit, i) => (
              <OutfitCard key={i} outfit={outfit} />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="catalogue-cta-row"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <div className="catalogue-cta-text">
            {catalogueCta.text}&nbsp;
            <em style={{ color: "var(--accent)" }}>{catalogueCta.highlight}</em>&nbsp;
            {catalogueCta.suffix}
          </div>
          <a
            href={catalogueCta.btnHref}
            className="catalogue-cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            {catalogueCta.btnLabel}
            <span className="arrow"><ArrowSvg /></span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
