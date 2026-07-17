import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 grain-bg opacity-[0.35] pointer-events-none" />

      {/* Signature: an oscilloscope-style trace, the one bold visual moment on the page */}
      <svg
        className="absolute bottom-0 left-0 w-full h-[40%] opacity-70"
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M0,220 L120,220 L150,120 L190,260 L220,220 L340,220 L370,150 L410,230 L440,220 L600,220 L630,90 L670,260 L700,220 L900,220 L930,140 L970,220 L1200,220"
          fill="none"
          stroke="var(--teal)"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
      </svg>

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs uppercase tracking-[0.25em] text-copper mb-6"
        >
          EEE Student · Applying to Innovin Labs
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.08] max-w-3xl"
        >
          Milana Rose Jose —{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-copper to-teal">
            Aspiring Product Development Engineer
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-muted text-base md:text-lg leading-relaxed"
        >
          Passionate about building practical engineering solutions through continuous
          learning, hackathons, and AI-assisted product development.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#projects"
            className="px-6 py-3 rounded-full bg-copper text-white font-medium text-sm hover:opacity-90 transition-opacity shadow-card"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full border border-border text-ink font-medium text-sm hover:border-copper transition-colors"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
