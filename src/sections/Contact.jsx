import { motion } from "motion/react";
import { contactData } from "../data/contactData";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-label="Contact Niharika Kole">
      <div className="container">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <h2>
            Let's make<br />
            something <em>good.</em>
          </h2>
          <a href={`mailto:${contactData.email}`} className="email" aria-label={`Email Niharika Kole at ${contactData.email}`}>
            {contactData.email}
          </a>
          <div className="socials">
            {contactData.socials.map((s) => {
              return (
                  <a
                      key={s.label}
                      href={s.link}
                      target="_blank"
                      rel="noopener noreferrer me"
                      aria-label={`Niharika Kole on ${s.label.replace(' ↗', '')}`}
                  >
                    {s.label}
                  </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
