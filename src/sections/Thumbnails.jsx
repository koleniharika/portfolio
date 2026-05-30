import { motion } from "motion/react";
import { verticalThumbs, horizontalThumbs } from "../data/thumbnailsData";
import MediaImage from "../components/MediaImage";
import { useState } from "react";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/**
 * Single thumbnail card
 */
function ThumbItem({ data, orientation, index }) {
  const [hover, setHover] = useState(false);

  // subtle zig-zag offsets
  const yOffsets = [-8, 6, -4, 10, -6, 4];
  const yOffset = yOffsets[index % yOffsets.length];

  return (
      <motion.div
          variants={item}
          style={{
            transform: `translateY(${yOffset}px)`,
          }}
          className="relative"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
      >
        {/* Outer Border */}
        <div
            className={`
          absolute rounded-[30px]
          border transition-all duration-500 ease-out
          pointer-events-none z-30

          ${
                hover
                    ? "border-white/20 scale-[1.045] opacity-100"
                    : "border-white/0 scale-100 opacity-0"
            }
        `}
            style={{
              inset: "-10px",
            }}
        />

        {/* Main Card */}
        <motion.div
            whileHover={{
              scale: 1.03,
            }}
            transition={{
              duration: 0.45,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`
          thumb-item
          ${orientation}
          ${data.gradClass}
          relative overflow-hidden
          rounded-[24px]
        `}
        >
          {/* Corner Number */}
          <div className="corner-num relative z-30">
            {data.id}
          </div>

          {/* Real Image */}
          <MediaImage src={data.src} alt={data.title} />

          {/* Hover Overlay */}
          <div
              className={`
            absolute inset-x-0 bottom-0 z-20
            bg-gradient-to-t
            from-black/90 via-black/50 to-transparent
            p-4 flex flex-col justify-end
            transition-all duration-500 ease-out

            ${
                  hover
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
              }
          `}
          >
            <div className="thumb-cat text-sm text-white/70">
              {data.cat}
            </div>

            <div className="thumb-title text-white text-lg font-medium">
              {data.title}
            </div>
          </div>
        </motion.div>
      </motion.div>
  );
}

export default function Thumbnails() {
  return (
      <section id="thumbnails" className="thumbs-section">
        <div className="container">

          {/* Section Header */}
          <motion.div
              className="section-header"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
          >
            <div>
              <div className="section-tag">
                /03 — Click-driven design
              </div>

              <h2 className="section-title">
                Thumbnails &amp; <em>banners</em>
              </h2>
            </div>

            <div className="section-meta">
              YouTube, Reels covers and LinkedIn — designed
              for stopping power and CTR. Pieces across
              vertical &amp; horizontal formats.
            </div>
          </motion.div>

          {/* ───────────────── Vertical ───────────────── */}
          <motion.div
              className="thumb-block"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
          >
            <div className="thumb-block-label">
              <h3>
                <em>Vertical</em> · 9:16
              </h3>

              <span className="mono">
              For Reels covers, Shorts, TikTok & Pinterest
            </span>
            </div>

            {/* Auto Carousel */}
            <div className="overflow-hidden w-full py-6">
              <motion.div
                  className="flex gap-6 w-max"
                  animate={{
                    x: [0, -1400],
                  }}
                  transition={{
                    x: {
                      repeat: Infinity,
                      repeatType: "loop",
                      duration: 32,
                      ease: "linear",
                    },
                  }}
              >
                {[...verticalThumbs, ...verticalThumbs].map(
                    (t, index) => (
                        <div
                            key={`${t.id}-${index}`}
                            className="flex-shrink-0 w-[260px]"
                        >
                          <ThumbItem
                              data={t}
                              orientation="vertical"
                              index={index}
                          />
                        </div>
                    )
                )}
              </motion.div>
            </div>
          </motion.div>

          {/* ───────────────── Horizontal ───────────────── */}
          <motion.div
              className="thumb-block"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
          >
            <div className="thumb-block-label">
              <h3>
                <em>Horizontal</em> · 16:9
              </h3>

              <span className="mono">
              For YouTube videos, LinkedIn banners &amp;
                podcast covers
            </span>
            </div>

            <motion.div
                className="thumb-horiz-grid"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
            >
              {horizontalThumbs.map((t, index) => (
                  <ThumbItem
                      key={t.id}
                      data={t}
                      orientation="horizontal"
                      index={index}
                  />
              ))}
            </motion.div>
          </motion.div>

        </div>
      </section>
  );
}