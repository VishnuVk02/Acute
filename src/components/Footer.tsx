"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="glass-panel border-t border-[var(--glass-border)] py-6 px-4">
      <div className="max-w-[1240px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-2 text-xs font-orbitron text-[var(--text-muted)]">
          <span className="font-bold text-[var(--text-accent)]">© 2026 VISHNU KUMAR</span>
          <span className="hidden sm:inline text-[var(--text-muted)]">|</span>
          <span>BUILT WITH NEXT.JS 16, GSAP & TAILWIND CSS</span>
        </div>

        {/* Right: Back to top button */}
        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill text-[var(--text-accent)] font-orbitron font-bold text-xs tracking-wider uppercase border border-[var(--glass-border-glow)] hover:bg-[var(--text-accent)] hover:text-black transition-all duration-200 group"
          aria-label="Back to Top"
        >
          <span>BACK TO TOP</span>
          <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
