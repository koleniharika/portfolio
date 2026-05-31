import { motion } from "motion/react";

export default function Marketing() {
  return (
    <section className="hidden lg:block relative w-full h-screen bg-black">

      {/* Poster — object-contain so the full image is visible, black fills the rest */}
      <img
        src="/marketing/marketing.jpeg"
        alt="Niharika Kole — UGC Creator and Video Editor portfolio showcase"
        className="absolute inset-0 w-full h-full object-contain object-center"
        fetchPriority="high"
        decoding="async"
      />

      {/* Bottom fade so scroll text stays legible */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-10" />

      {/* Scroll indicator — overlaid on the image, z-20 */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.span
          className="block text-white/55 text-[9px] tracking-[0.3em] uppercase"
          style={{ fontFamily: '"JetBrains Mono", monospace' }}
          animate={{ opacity: [0.35, 0.8, 0.35] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          Scroll to explore
        </motion.span>

        <motion.div
          className="w-px bg-white/40 origin-top"
          style={{ height: "20px" }}
          animate={{ scaleY: [0.5, 1, 0.5], opacity: [0.25, 0.65, 0.25] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
        />
      </motion.div>

    </section>
  );
}
