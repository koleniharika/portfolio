import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { worksData } from "../data/worksData";
import VideoEmbed from "../components/VideoEmbed";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

/* Dynamic filters — adding a new category to worksData auto-creates a tab */
const categories = [...new Set(worksData.map((w) => w.category))];
const filterTabs = ["All", ...categories];
const counts = worksData.reduce((acc, w) => {
  acc.All = (acc.All || 0) + 1;
  acc[w.category] = (acc[w.category] || 0) + 1;
  return acc;
}, {});

export default function Work() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () =>
      active === "All"
        ? worksData
        : worksData.filter((w) => w.category.toLowerCase() === active.toLowerCase()),
    [active]
  );

  /* Split by type — shorts render first, wides render after */
  const shortItems = useMemo(() => filtered.filter((w) => w.type !== "wide"), [filtered]);
  const wideItems  = useMemo(() => filtered.filter((w) => w.type === "wide"),  [filtered]);

  return (
    <section id="work">
      <div className="container">
        <motion.div
          className="section-header"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <div>
            <div className="section-tag">/01 — Selected work</div>
            <h2 className="section-title">Every <em>format</em>, every brief</h2>
          </div>
          <div className="section-meta">
            Filter by category to see relevant work for your project — UGC reels, brand
            campaigns, education, fashion and more.
          </div>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          className="filter-tabs"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {filterTabs.map((tab) => (
            <button
              key={tab}
              className={`tab${active === tab ? " active" : ""}`}
              onClick={() => setActive(tab)}
            >
              {tab}
              <span className="count">{counts[tab] ?? 0}</span>
            </button>
          ))}
        </motion.div>

        {/* Vertical shorts grid (9:16) */}
        {shortItems.length > 0 && (
          <div className="reel-grid">
            <AnimatePresence>
              {shortItems.map((work, i) => (
                <motion.div
                  key={work.id}
                  className="reel"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.25 } }}
                  transition={{ delay: i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <VideoEmbed work={work} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Horizontal wide grid (16:9) — rendered after all shorts */}
        {wideItems.length > 0 && (
          <div className="reel-wide-grid">
            <AnimatePresence>
              {wideItems.map((work, i) => (
                <motion.div
                  key={work.id}
                  className="reel wide"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.25 } }}
                  transition={{ delay: i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <VideoEmbed work={work} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
