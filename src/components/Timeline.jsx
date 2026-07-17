import { motion } from "framer-motion";
import { timeline } from "../data/timeline.js";

const ROW_HEIGHT = 132;
const PAD_X = [16, 44]; // trace alternates between two x positions, like a PCB route

function buildPath(count) {
  let d = `M ${PAD_X[0]} 0`;
  for (let i = 0; i < count - 1; i++) {
    const fromX = PAD_X[i % 2];
    const toX = PAD_X[(i + 1) % 2];
    const midY = i * ROW_HEIGHT + ROW_HEIGHT * 0.62;
    const nextY = (i + 1) * ROW_HEIGHT;
    d += ` L ${fromX} ${midY} L ${toX} ${midY} L ${toX} ${nextY}`;
  }
  return d;
}

export default function Timeline() {
  const height = (timeline.length - 1) * ROW_HEIGHT + 20;
  const path = buildPath(timeline.length);

  return (
    <section id="journey" className="max-w-6xl mx-auto px-6 py-28">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="font-mono text-xs uppercase tracking-[0.25em] text-copper mb-4"
      >
        Learning Journey
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-16 max-w-xl"
      >
        Traced like a circuit — one connection leading to the next
      </motion.h2>

      <div className="relative grid grid-cols-[60px_1fr] gap-6 md:gap-10">
        <svg
          width="60"
          height={height}
          viewBox={`0 0 60 ${height}`}
          className="absolute left-0 top-1"
          aria-hidden="true"
        >
          <motion.path
            d={path}
            fill="none"
            stroke="var(--copper)"
            strokeWidth="2"
            strokeLinecap="square"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
          {timeline.map((_, i) => (
            <motion.rect
              key={i}
              x={PAD_X[i % 2] - 5}
              y={i * ROW_HEIGHT - 5}
              width="10"
              height="10"
              fill="var(--bg)"
              stroke="var(--copper)"
              strokeWidth="2"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.15 + i * 0.18 }}
              style={{ transformOrigin: `${PAD_X[i % 2]}px ${i * ROW_HEIGHT}px` }}
            />
          ))}
        </svg>

        <div className="col-start-2 flex flex-col" style={{ gap: `${ROW_HEIGHT - 76}px` }}>
          {timeline.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.18 }}
              className="min-h-[76px]"
            >
              <p className="font-display text-lg font-semibold tracking-tight">{item.label}</p>
              <p className="text-sm text-muted mt-1 max-w-md">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
