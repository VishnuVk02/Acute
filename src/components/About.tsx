"use client";

import { motion } from "framer-motion";
import { Code, CheckCircle2, Award, Zap, Users } from "lucide-react";
import { CHARACTERS } from "@/data/portfolioData";

export default function About() {
  const primaryChar = CHARACTERS[0]; // Vishnu Kumar

  return (
    <section id="about" className="py-10 md:py-14 px-4 relative">
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 text-xs font-orbitron font-bold tracking-widest text-[var(--text-accent)] uppercase mb-2 px-3 py-1 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)]">
            <Users size={14} className="text-[var(--text-accent)]" />
            01 // ABOUT OUR TEAM
          </div>
          <h2 className="font-orbitron font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-main)] tracking-tight">
            ENGINEERING HIGH-IMPACT GROUP DIGITAL EXPERIENCES
          </h2>
        </motion.div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-5"
          >
            <p className="text-lg sm:text-xl font-light text-[var(--text-main)] leading-relaxed">
              We are a <strong className="font-semibold text-[var(--text-accent)]">Team of 3 Developers</strong> passionate about building futuristic, interactive, and ultra-smooth web applications.
            </p>

            <p className="text-[var(--text-muted)] text-sm sm:text-base leading-relaxed">
              Working together as a collaborative group, we leverage modern React ecosystems, Next.js App Router, TypeScript, and GSAP animation engines to craft engaging digital products. Every line of code is engineered with passion, team collaboration, and responsive glassmorphism design.
            </p>

            {/* Core Values Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-2">
              {[
                "Pixel-perfect glass visual design",
                "Clean modular TypeScript architecture",
                "Automated 4s GSAP card intervals",
                "Responsive multi-device layout",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <CheckCircle2 className="text-[var(--text-accent)] shrink-0" size={16} />
                  <span className="text-xs sm:text-sm font-medium text-[var(--text-main)]">{item}</span>
                </div>
              ))}
            </div>

            {/* Philosophy Quote Card */}
            <div className="p-5 rounded-2xl bg-black/20 backdrop-blur-md border border-[var(--glass-border)] border-l-4 border-l-[var(--text-accent)]">
              <p className="italic text-[var(--text-main)] text-xs sm:text-sm leading-relaxed">
                "Great software is crafted through teamwork—combining visual creativity, clean code structure, and continuous learning."
              </p>
              <div className="mt-2 font-orbitron text-xs font-bold text-[var(--text-accent)] tracking-wider uppercase">
                — TRIANGLE COLLABORATIVE TEAM
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col space-y-4"
          >
            {/* Project Team Summary Card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-7 text-[var(--text-main)] relative overflow-hidden flex-1 flex flex-col justify-between">
              <div className="absolute top-0 right-0 p-6 text-[var(--text-accent)]/10 pointer-events-none">
                <Code size={100} />
              </div>

              <h3 className="font-orbitron font-bold text-base text-[var(--text-accent)] tracking-wider mb-5">
                GROUP PROJECT OVERVIEW
              </h3>

              <div className="grid grid-cols-2 gap-4 relative z-10">
                {primaryChar.stats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col p-3 rounded-2xl bg-black/20 border border-[var(--glass-border)]">
                    <span className="font-orbitron font-bold text-2xl sm:text-3xl text-[var(--text-accent)]">
                      {stat.value}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)] font-medium tracking-wide mt-1">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl glass-panel flex flex-col gap-1.5">
                <Zap className="text-[var(--text-accent)]" size={20} />
                <span className="font-orbitron font-bold text-xs text-[var(--text-main)]">TEAM CREATIVITY</span>
                <span className="text-[11px] text-[var(--text-muted)]">3 members bringing ideas together</span>
              </div>
              <div className="p-4 rounded-2xl glass-panel flex flex-col gap-1.5">
                <Award className="text-[var(--text-accent)]" size={20} />
                <span className="font-orbitron font-bold text-xs text-[var(--text-main)]">PREMIUM MOTION</span>
                <span className="text-[11px] text-[var(--text-muted)]">Smooth GSAP & glass light sheen</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
