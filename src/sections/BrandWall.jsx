import { useState } from "react";
import { motion } from "motion/react";
import { brands } from "../data/brandsData";
import { brandLogos } from "../data/brandLogosData";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

function BrandLogoItem({ logo }) {
  const [imgErr, setImgErr] = useState(false);
  return (
    <a
      href={logo.site}
      target="_blank"
      rel="noopener noreferrer"
      className="brand-logo-item"
    >
      {!imgErr && logo.src ? (
        <img src={logo.src} alt={logo.name} onError={() => setImgErr(true)} />
      ) : (
        <span className="brand-logo-text">{logo.name}</span>
      )}
    </a>
  );
}

const doubled = [...brandLogos, ...brandLogos];

export default function BrandWall() {
  return (
    <section id="brands" className="brand-bg">
      <div className="container">
        <motion.div
          className="section-header"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <div>
            <div className="section-tag" style={{ color: "var(--accent)" }}>
              /07 — In good company
            </div>
            <h2 className="section-title">Brands &amp; <em>founders</em> I've created for</h2>
          </div>
          <div className="section-meta">
            250+ companies across India, US, UK and Australia. From early-stage founders
            to category leaders.
          </div>
        </motion.div>
      </div>

      <motion.div
        className="brand-wall"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
      >
        {brands.map((brand) => (
          <motion.a
            href={brand.link}
            key={brand.name}
            target="_blank"
            rel="noopener noreferrer"
            className="brand-cell"
            variants={item}
          >
            <div className="name serif">{brand.name}</div>
          </motion.a>
        ))}
      </motion.div>

      {/* Brand logo carousel — add logo files to public/brands/ to populate */}
      <div className="brand-logo-carousel">
        <div className="brand-logo-track">
          {doubled.map((logo, i) => (
            <BrandLogoItem key={`${logo.id}-${i}`} logo={logo} />
          ))}
        </div>
      </div>
    </section>
  );
}
