import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { setupData } from "../data/setupsData";
import { getYouTubeEmbedUrl } from "../utils/getYouTubeEmbedUrl";
import { useInViewport } from "../hooks/useInViewport";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

function SetupCard({ setup }) {
  const { ref, isNear } = useInViewport({ rootMargin: "1200px" });
  const embedUrl = getYouTubeEmbedUrl(setup.link);
  const orientation = setup.type === "wide" ? "horizontal" : "vertical";

  return (
    <div ref={ref} className={`setup-card ${orientation} ${setup.gradClass}`}>
      {embedUrl ? (
        isNear && (
          <iframe
            src={embedUrl}
            title={setup.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              border: "none",
            }}
          />
        )
      ) : (
        <div className="caption-wrap">
          <div className="caption-title">{setup.title}</div>
        </div>
      )}
    </div>
  );
}

export default function ShootSetups() {
  const widesRef = useRef(null);
  const shortsRef = useRef(null);
  const widesInView = useInView(widesRef, { once: true, margin: "-40px" });
  const shortsInView = useInView(shortsRef, { once: true, margin: "-40px" });

  const wideItems = setupData.filter((s) => s.type === "wide");
  const shortItems = setupData.filter((s) => s.type === "short");

  return (
    <section id="setups" className="setups-bg">
      <div className="container">
        <motion.div
          className="section-header"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <div>
            <div className="section-tag">/05 — Production</div>
            <h2 className="section-title">Shoot <em>setups</em> &amp; locations</h2>
          </div>
          <div className="section-meta">
            Tested setups I shoot from — different lighting, backdrops and aspect ratios
            for whatever brief lands.
          </div>
        </motion.div>

        {/* Row 1 — wide (16:9) videos */}
        <div ref={widesRef} className="setup-wides-grid">
          {wideItems.map((setup, i) => (
            <motion.div
              key={setup.id}
              initial={{ opacity: 0, y: 20 }}
              animate={widesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <SetupCard setup={setup} />
            </motion.div>
          ))}
        </div>

        {/* Row 2 — short (9:16) videos, horizontal scroll */}
        <div ref={shortsRef} className="setup-shorts-row">
          {shortItems.map((setup, i) => (
            <motion.div
              key={setup.id}
              style={{ flexShrink: 0 }}
              initial={{ opacity: 0, y: 20 }}
              animate={shortsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: i * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <SetupCard setup={setup} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
