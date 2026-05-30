import { motion } from "motion/react";
import { testimonials } from "../data/testimonialsData";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="testi-bg">
      <div className="container">
        <motion.div
          className="section-header"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <div>
            <div className="section-tag">/08 — Reviews</div>
            <h2 className="section-title">What clients <em>say</em></h2>
          </div>
          <div className="section-meta">
            Selected reviews from founders, marketing leads and agency partners —
            Upwork, Fiverr and direct projects.
          </div>
        </motion.div>

        <motion.div
          className="testi-grid"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {testimonials.map((t) => (
            <motion.div key={t.name} className="testi-card" variants={item}>
              <div className="quote-mark">"</div>
              <div className="stars">★★★★★</div>
              <p className="quote">{t.quote}</p>
              <div className="author">
                <div className={`avatar ${t.avatarClass}`}>{t.initials}</div>
                <div className="author-info">
                  <div className="author-name">{t.name}</div>
                  <div className="author-role">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
