import { motion } from "framer-motion";

export default function WhyIBuild() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-28 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="rounded-3xl border border-border bg-surface px-8 py-16 shadow-card relative overflow-hidden"
      >
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-teal/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-copper/10 rounded-full blur-3xl" />

        <p className="font-mono text-xs uppercase tracking-[0.25em] text-copper mb-6">
          Why I Build
        </p>
        <p className="font-display text-2xl md:text-3xl font-semibold leading-snug tracking-tight max-w-2xl mx-auto">
          I enjoy learning by building. Hackathons taught me how to quickly understand
          problems, explore ideas, collaborate, and continuously improve solutions. Every
          project has helped me become a better engineer.
        </p>
      </motion.div>
    </section>
  );
}
