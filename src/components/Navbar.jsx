import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext.jsx";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "backdrop-blur-md bg-bg/70 border-b border-border" : ""
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#top" className="font-display font-semibold text-lg tracking-tight text-ink">
          MRJ<span className="text-copper">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-muted">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-copper transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        <button
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="relative h-8 w-14 rounded-full border border-border bg-surface flex items-center px-1 transition-colors"
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="h-6 w-6 rounded-full bg-copper flex items-center justify-center text-[10px]"
            style={{ marginLeft: theme === "dark" ? "0%" : "calc(100% - 24px)" }}
          >
            {theme === "dark" ? "☾" : "☀"}
          </motion.span>
        </button>
      </nav>
    </motion.header>
  );
}
