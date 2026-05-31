import { motion } from "motion/react";
import { aboutData } from "../data/aboutData";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function About() {
  return (
    <section id="about" aria-label="About Niharika Kole — UGC Creator and Video Editor">
      <div className="container">
        <div className="about-grid">
          <motion.div
            className="about-img"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <img
              src={aboutData.profileImage}
              alt="Niharika Kole — UGC Creator and Freelance Video Editor from India"
              width="800"
              height="800"
    
              decoding="async"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </motion.div>

          <motion.div
            className="about"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="section-tag">/09 — About</div>
            <h2 className="section-title" style={{ marginBottom: 40 }}>
              Hi, I'm <em>Niharika</em>.
            </h2>
            <p>
  I've spent the last <em>6+ years</em> making content people actually stop to
  watch — <em>2,000+ videos delivered</em>, 20 million views, a long list of
  founders who came back for the next one, and a track record of lifting
  engagement by <em>30%</em> and profile visits by <em>35%</em>.
</p>

<p>
  I started as a teenager editing reels on my phone and grew into a one-person
  content studio: I script, shoot, perform, edit and design — so brands can
  move fast without juggling four freelancers.
</p>

<p>
  Today I work with D2C founders, app teams and startups across the globe.
  I'm multilingual, have an educational background in marketing with a
  <em> BBA-MBA degree</em>, and I'm the kind of collaborator who genuinely
  cares whether your reel converts — not just whether it looks good.
</p>

<p>
  I'm also proficient in multiple industry-grade software and AI tools, and
  I'm constantly upskilling myself and levelling up my setup.
</p>

<p>
  Always looking forward to building meaningful brand stories and connecting
  with ambitious founders worldwide.
</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
