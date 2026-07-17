import { motion } from "framer-motion";
import { skillGroups, exposureItems } from "../data/skills.js";

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-28">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="font-mono text-xs uppercase tracking-[0.25em] text-copper mb-4"
      >
        Skills
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-14 max-w-xl"
      >
        Tools I actually use, and what I'm learning next
      </motion.h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-2xl border border-border bg-surface p-6 shadow-card"
          >
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
              {group.label}
            </h3>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li key={item} className="text-ink font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-8 rounded-2xl border border-dashed border-border p-6"
      >
        <h3 className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
          Exposure — worked with, not proficient in
        </h3>
        <div className="flex flex-wrap gap-2">
          {exposureItems.map((item) => (
            <span
              key={item}
              className="px-3 py-1 rounded-full text-sm border border-border text-muted"
            >
              {item}
            </span>
          ))}
        </div>
        <p className="text-sm text-muted mt-3">
          Encountered these while contributing to the SolYield project. I can speak to how
          they were used, but wouldn't call myself proficient in them.
        </p>
      </motion.div>
    </section>
  );
}
