import { motion } from "motion/react";
import { equipment } from "../data/equipmentData";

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

function EquipmentCard({ card }) {
  return (
      <motion.div className="equip-card h-full" variants={item}>
        <div className="equip-icon">{card.icon}</div>

        <h4>{card.title}</h4>

        <ul>
          {card.items.map((gear) => (
              <li key={gear.name}>
                {gear.name}
                <span className="label-small">{gear.label}</span>
              </li>
          ))}
        </ul>
      </motion.div>
  );
}

export default function Equipment() {
  return (
      <section id="equipment">
        <div className="container">
          <motion.div
              className="section-header"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
          >
            <div>
              <div className="section-tag">/06 — The kit</div>
              <h2 className="section-title">
                What I <em>shoot</em> with
              </h2>
            </div>

            <div className="section-meta">
              Lean, mobile-friendly and tested across 2,000+ deliverables.
              Customise rows below to match your real gear.
            </div>
          </motion.div>

          <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="grid grid-cols-3 grid-rows-2 gap-6 items-stretch"
          >
            {/* Card 1 */}
            <EquipmentCard card={equipment[0]} />

            {/* Center Image */}
            <motion.div
                variants={item}
                className="row-span-2 equipment-imageh-full overflow-hidden rounded-lg"
            >
              <img
                  src="/equipment/equipment.png"
                  alt="Equipment Showcase"
                  className="h-full w-full object-cover"
              />
            </motion.div>

            {/* Card 2 */}
            <EquipmentCard card={equipment[1]} />

            {/* Card 3 */}
            <EquipmentCard card={equipment[2]} />

            {/* Card 4 */}
            <EquipmentCard card={equipment[3]} />
          </motion.div>
        </div>
      </section>
  );
}