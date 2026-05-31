import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { stats } from "../data/statsData";
import { useCounterAnimation } from "../hooks/useCounterAnimation";

const revealVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

function StatItem({ target, suffix, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const count = useCounterAnimation(target, inView);

  return (
    <div className="stat-item" ref={ref}>
      <div className="num">
        {count}<sup>{suffix}</sup>
      </div>
      <div className="label">{label}</div>
    </div>
  );
}

export default function Hero() {
  return (
    <header className="hero" aria-label="Niharika Kole — UGC Creator and Freelance Video Editor India">
      <div className="container">

        {/*
          Desktop grid (md+):
            col 1-2 → Heading  |  col 3-5 row 1-2 → Video
            col 1-2 → Meta/CTA |
          Mobile:
            single column, DOM order: Heading → Video → Meta
        */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-y-8 md:gap-x-12 md:gap-y-10">

          {/* 1 — Heading (top-left) */}
          <motion.div
            className="md:col-start-1 md:col-span-2 md:row-start-1"
            variants={revealVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="hero-label">Available for projects worldwide</div>
            <h1 className="text-[3.2rem] leading-[0.95] md:text-[5rem] lg:text-[6.2rem]">
              Content that<br />
              <em>moves</em> people<br />
              &amp; <span className="underline">products</span>.
            </h1>
          </motion.div>

          {/* 2 — Featured video (right, spans both rows) */}
          <motion.div
            className="hero-video md:col-start-3 md:col-span-3 md:row-start-1 md:row-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <iframe
                src="https://www.youtube.com/embed/otGBH60a2iY?autoplay=1&mute=1&controls=1&playsinline=1&rel=0&loop=1&playlist=otGBH60a2iY"
                title="Niharika Kole — Showreel"
              allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          </motion.div>

          {/* 3 — Meta / CTA (bottom-left, right-aligned) */}
          <motion.div
            className="hero-meta md:col-start-1 md:col-span-2 md:row-start-2 md:text-right"
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p>
              I'm a content creator and visual storyteller based in India, building UGC,
              short-form video and brand campaigns for founders and growing brands worldwide.
            </p>
            <a href="#work" className="hero-cta" aria-label="See Niharika Kole's selected work">
              See selected work
              <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
                <path d="M1 6h18m0 0L14 1m5 5l-5 5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
          </motion.div>

        </div>

        <motion.div
          className="stats-strip"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          style={{ transitionDelay: "0.6s" }}
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={staggerItem}>
              <StatItem target={s.target} suffix={s.suffix} label={s.label} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </header>
  );
}
