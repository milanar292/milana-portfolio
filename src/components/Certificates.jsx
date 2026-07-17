import { motion } from "framer-motion";
import { certificates } from "../data/certificates.js";

export default function Certificates() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-28">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="font-mono text-xs uppercase tracking-[0.25em] text-copper mb-4"
      >
        Certificates
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-14 max-w-xl"
      >
        Hackathon milestones
      </motion.h2>

      <div className="grid sm:grid-cols-2 gap-6">
        {certificates.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-border bg-surface p-7 shadow-card relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-copper/10 rounded-full blur-2xl" />
            <p className="font-mono text-[11px] uppercase tracking-widest text-teal mb-3">
              {cert.detail}
            </p>
            <h3 className="font-display text-lg font-semibold mb-2">{cert.title}</h3>
            <p className="text-sm text-muted">{cert.note}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
