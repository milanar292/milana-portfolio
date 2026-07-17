import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const badgeStyles = {
  copper: "bg-copper-soft text-copper border-copper/30",
  teal: "bg-teal/10 text-teal border-teal/30",
  muted: "bg-border/40 text-muted border-border",
};

function List({ title, items }) {
  if (!items?.length) return null;
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-muted mb-2">{title}</p>
      <ul className="space-y-1.5 list-disc list-inside text-sm text-ink/85">
        {items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

export default function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="rounded-2xl border border-border bg-surface shadow-card overflow-hidden"
    >
      <div className="p-7">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="text-muted text-sm mt-1">{project.subtitle}</p>
            )}
          </div>
          <span
            className={`font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border ${badgeStyles[project.badgeTone] || badgeStyles.muted}`}
          >
            {project.badge}
          </span>
        </div>

        <p className="mt-4 text-ink/85 leading-relaxed">{project.description}</p>

        {project.hasScreenshots && (
          <div className="mt-5 rounded-xl border border-dashed border-border bg-bg/40 h-40 flex items-center justify-center">
            <span className="font-mono text-xs text-muted">[ project screenshots placeholder ]</span>
          </div>
        )}

        {project.hasCertificate && (
          <div className="mt-5 rounded-xl border border-dashed border-border bg-bg/40 h-32 flex items-center justify-center">
            <span className="font-mono text-xs text-muted">[ certificate image placeholder ]</span>
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border text-sm font-medium hover:border-copper transition-colors"
            >
              Repository ↗
            </a>
          )}
          <button
            onClick={() => setOpen((o) => !o)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bg/60 border border-border text-sm font-medium hover:border-copper transition-colors"
          >
            {open ? "Show less" : "Show details"}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="border-t border-border"
          >
            <div className="p-7 grid sm:grid-cols-2 gap-6">
              <List title="Features" items={project.features} />

              {project.workedWith && (
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-muted mb-2">
                    Worked With
                  </p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {project.workedWith.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full text-xs border border-border text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-muted">{project.workedWithNote}</p>
                </div>
              )}

              {project.problem && (
                <div className="sm:col-span-2 grid sm:grid-cols-2 gap-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-muted mb-2">
                      Problem
                    </p>
                    <p className="text-sm text-ink/85">{project.problem}</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-muted mb-2">
                      Solution
                    </p>
                    <p className="text-sm text-ink/85">{project.solution}</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-muted mb-2">
                      Current Progress
                    </p>
                    <p className="text-sm text-ink/85">{project.currentProgress}</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-muted mb-2">
                      Future Scope
                    </p>
                    <p className="text-sm text-ink/85">{project.futureScope}</p>
                  </div>
                </div>
              )}

              <List title="Current Features" items={project.currentFeatures} />
              <List title="Future Roadmap" items={project.futureRoadmap} />
              <List title="Problems Being Solved" items={project.problemsSolved} />

              <List title="Lessons Learned" items={project.lessons} />
              <List title="Challenges" items={project.challenges} />
              <List title="Future Improvements" items={project.futureImprovements} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
