export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted">
        <p>© {new Date().getFullYear()} Milana Rose Jose. Built with React, Tailwind &amp; Framer Motion.</p>
        <p className="font-mono text-xs">Still learning, always shipping.</p>
      </div>
    </footer>
  );
}
