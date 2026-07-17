import { motion } from "framer-motion";

const links = [
  { label: "GitHub", href: "https://github.com/milanar292", icon: "⌥" },
  { label: "LinkedIn", href: "https://linkedin.com/in/REPLACE_ME", icon: "in" },
  { label: "Email", href: "mailto:REPLACE_ME@example.com", icon: "✉" },
];

export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-28">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="font-mono text-xs uppercase tracking-[0.25em] text-copper mb-4"
      >
        Contact
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-4 max-w-xl"
      >
        Let's talk about building something
      </motion.h2>
      <p className="text-muted max-w-lg mb-12">
        Open to Product Development Engineer roles, internships, and conversations about
        embedded systems, AI-assisted development, or hackathon war stories.
      </p>

      <div className="flex flex-wrap gap-4">
        {links.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            whileHover={{ y: -3 }}
            className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-border bg-surface shadow-card hover:border-copper transition-colors"
          >
            <span className="font-mono text-copper">{link.icon}</span>
            <span className="font-medium">{link.label}</span>
          </motion.a>
        ))}

        <motion.a
          href="/resume.pdf"
          download
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.24 }}
          whileHover={{ y: -3 }}
          className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-copper text-white shadow-card font-medium"
        >
          Download Resume ↓
        </motion.a>
      </div>
    </section>
  );
}
