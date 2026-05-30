import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { aiCards } from "../data/aiWorkData";
import { aiCarouselData } from "../data/aiCarouselData";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const doubled = [...aiCarouselData, ...aiCarouselData];

/* ── Lightbox ──────────────────────────────────────────────────────────── */

function AILightbox({ item, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="ai-lightbox-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="ai-lightbox-box"
        initial={{ opacity: 0, scale: 0.88, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.88, y: 16 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.src}
          alt={item.title}
          className="ai-lightbox-img"
          draggable={false}
        />

        <button
          className="ai-lightbox-close"
          onClick={onClose}
          aria-label="Close"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
            <path
              d="M18 6L6 18M6 6l12 12"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </motion.div>
    </motion.div>,
    document.body
  );
}

/* ── Section ───────────────────────────────────────────────────────────── */

export default function AIWork() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <>
      <section className="ai-section" id="ai-work">
        <div className="container">
          <motion.div
            className="section-header"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <div>
              <div className="section-tag">/02 — New frontier</div>
              <h2 className="section-title">AI-augmented <em>workflows</em></h2>
            </div>
            <div className="section-meta">
              I use AI tools to speed up the boring parts — scripting, image gen, voice cloning —
              without losing the human touch that makes content actually convert.
            </div>
          </motion.div>

          <div className="ai-grid">
            {aiCards.map((card, i) => (
              <motion.div
                key={card.num}
                className="ai-card"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="ai-num">{card.num}</div>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
                <div className="ai-tools">{card.tools}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Image carousel — full bleed */}
        {aiCarouselData.length > 0 && (
          <div className="ai-carousel">
            <div className="ai-carousel-track">
              {doubled.map((item, i) => (
                <div
                  key={`${item.id}-${i}`}
                  className="ai-carousel-item"
                  onClick={() => setSelectedItem(item)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${item.title}`}
                  onKeyDown={(e) => e.key === "Enter" && setSelectedItem(item)}
                >
                  <img src={item.src} alt={item.title} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Lightbox portal — rendered outside the section to avoid overflow clipping */}
      <AnimatePresence>
        {selectedItem && (
          <AILightbox
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
