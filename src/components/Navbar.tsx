"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Sun, Moon, Zap, Palette } from "lucide-react";
import { useTheme, ThemeMode } from "@/context/ThemeContext";

const NAV_ITEMS = [
  { label: "HOME", href: "#hero" },
  { label: "ABOUT", href: "#about" },
  { label: "SKILLS", href: "#skills" },
  { label: "PROJECTS", href: "#projects" },
  { label: "SERVICES", href: "#services" },
  { label: "CONNECT", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mounted, setMounted] = useState(true);
  const { theme, setTheme, toggleTheme } = useTheme();

  useEffect(() => {
    // setMounted(true);
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentTheme = mounted ? theme : "dark";

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  const getThemeIcon = () => {
    if (currentTheme === "dark") return <Moon size={16} className="text-[#21F1A8]" />;
    if (currentTheme === "light") return <Sun size={16} className="text-amber-500" />;
    return <Zap size={16} className="text-cyan-400" />;
  };

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 transition-all duration-300">
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`w-full max-w-[1020px] h-[60px] glass-pill px-5 sm:px-7 flex items-center justify-between shadow-2xl transition-all duration-300 ${
            scrolled ? "backdrop-blur-2xl bg-[var(--glass-bg)] border-[var(--glass-border-glow)]" : ""
          }`}
        >
          {/* Logo / Brand */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#hero");
            }}
            className="flex items-center gap-2.5 font-orbitron font-black text-xl sm:text-2xl tracking-widest text-[var(--text-main)] group"
          >
            <span className="w-4 h-4 rounded-full bg-[var(--text-accent)] shadow-[0_0_12px_var(--text-accent)] group-hover:scale-125 transition-transform duration-300" />
            <span className="group-hover:text-[var(--text-accent)] transition-colors duration-200">ACUTE</span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-5 lg:space-x-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`relative font-orbitron font-semibold text-xs tracking-wider uppercase transition-all duration-200 py-1 hover:-translate-y-0.5 ${
                    isActive
                      ? "text-[var(--text-accent)] font-bold"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[var(--text-accent)] rounded-full shadow-[0_0_8px_var(--text-accent)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Theme Switcher Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              title={`Current Theme: ${currentTheme.toUpperCase()} (Click to toggle)`}
              className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center gap-2 font-orbitron text-[11px] font-bold text-[var(--text-main)] transition-all duration-200 shadow-sm"
              suppressHydrationWarning
            >
              {getThemeIcon()}
              <span className="hidden sm:inline capitalize" suppressHydrationWarning>{currentTheme}</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="md:hidden text-[var(--text-main)] p-2 focus:outline-none transition-colors"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[var(--bg-main)]/95 backdrop-blur-2xl flex flex-col justify-center items-center px-6 md:hidden"
          >
            <div className="flex flex-col space-y-5 text-center">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="font-orbitron text-xl font-bold text-[var(--text-main)] hover:text-[var(--text-accent)] tracking-widest flex items-center justify-center gap-2"
                >
                  {item.label}
                  <ArrowUpRight size={18} className="text-[var(--text-accent)]" />
                </motion.a>
              ))}

              <div className="pt-6 flex justify-center gap-3">
                {(["dark", "light", "cyber"] as ThemeMode[]).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => {
                      setTheme(mode);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-4 py-2 rounded-full font-orbitron text-xs font-bold uppercase border transition-all ${
                      theme === mode
                        ? "bg-[var(--text-accent)] text-black border-transparent"
                        : "bg-white/5 text-[var(--text-muted)] border-white/10"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
