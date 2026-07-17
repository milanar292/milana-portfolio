import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-28">
      <div className="grid md:grid-cols-[200px_1fr] gap-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-[0.25em] text-copper h-fit md:sticky md:top-28"
        >
          About
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink/90"
        >
          <p>
            I'm a final-year Electrical and Electronics Engineering student, still early in
            my journey but genuinely curious about how software, embedded systems, and
            hardware come together to solve real problems.
          </p>
          <p>
            I'm interested in software development, AI-assisted development, embedded
            systems, and product development more broadly. I enjoy participating in
            hackathons because they force fast learning — understanding a problem,
            exploring ideas, and building something working within a short window of time.
          </p>
          <p>
            I don't consider myself an expert in any of this yet. What I bring is a habit of
            learning new technologies as I need them, a willingness to be wrong and correct
            course quickly, and a belief that engineering, at its core, is about solving
            problems people actually have.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
