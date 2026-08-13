"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  FileCode,
  FileSpreadsheet,
  Atom,
  Layers,
  Wind,
  Zap,
  Server,
  Cpu,
  Database,
  HardDrive,
  GitBranch,
  Layout,
  LucideIcon,
} from "lucide-react";
import { SKILLS, SkillItem } from "@/data/portfolioData";
import TechOrbit from "./TechOrbit";

const ICON_MAP: Record<string, LucideIcon> = {
  Code2,
  Palette,
  FileCode,
  FileSpreadsheet,
  Atom,
  Layers,
  Wind,
  Zap,
  Server,
  Cpu,
  Database,
  HardDrive,
  GitBranch,
  Layout,
};

export default function Skills() {
  return (
    <section id="skills" className="py-10 md:py-14 px-4 relative">
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
          <div className="inline-flex items-center gap-2 text-xs font-orbitron font-bold tracking-widest text-[var(--text-accent)] uppercase mb-2 px-3 py-1 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)]">
            <span className="w-2 h-2 rounded-full bg-[var(--text-accent)]" />
            02 // TECHNICAL STACK
          </div>
          <h2 className="font-orbitron font-extrabold text-2xl sm:text-3xl text-[var(--text-main)] tracking-tight mb-2">
            SKILLS & TECHNOLOGY ECOSYSTEM
          </h2>
          <p className="text-[var(--text-muted)] text-xs sm:text-sm">
            Engineered with modern battle-tested frameworks, dynamic interactive libraries, and high-performance server architectures.
          </p>
        </motion.div>

        {/* Circular Orbital Showcase */}
        <div className="mb-8">
          <TechOrbit />
        </div>

        {/* Glassmorphic Tech Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {SKILLS.map((skill: SkillItem, index: number) => {
            const IconComponent = ICON_MAP[skill.iconName] || Code2;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: index * 0.03 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-card-interactive rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-xl bg-black/20 text-[var(--text-accent)] border border-[var(--glass-border)]">
                    <IconComponent size={20} />
                  </div>
                  <span className="text-[10px] font-orbitron font-semibold text-[var(--text-muted)] px-2 py-0.5 rounded-full bg-black/20 border border-[var(--glass-border)] uppercase">
                    {skill.category}
                  </span>
                </div>

                <div>
                  <h3 className="font-orbitron font-bold text-xs sm:text-sm text-[var(--text-main)] mb-2">
                    {skill.name}
                  </h3>

                  {/* Level Bar */}
                  <div className="w-full h-1.5 bg-black/30 rounded-full overflow-hidden border border-[var(--glass-border)]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.1 }}
                      className="h-full bg-gradient-to-r from-[var(--text-accent)] to-teal-300 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
