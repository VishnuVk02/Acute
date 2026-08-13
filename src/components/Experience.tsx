"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle } from "lucide-react";
import { EXPERIENCE, ExperienceItem } from "@/data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-10 md:py-14 px-4 relative">
      <div className="max-w-[1040px] mx-auto">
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
            04 // CAREER PATH
          </div>
          <h2 className="font-orbitron font-extrabold text-2xl sm:text-3xl text-[var(--text-main)] tracking-tight mb-2">
            EXPERIENCE & MILESTONES
          </h2>
          <p className="text-[var(--text-muted)] text-xs sm:text-sm">
            A chronological timeline of engineering roles, leadership milestones, and project deliveries.
          </p>
        </motion.div>

        {/* Vertical Timeline Structure */}
        <div className="relative pl-6 sm:pl-8 md:pl-0">
          {/* Timeline Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--text-accent)] via-teal-500/40 to-transparent -translate-x-1/2" />

          <div className="space-y-8 sm:space-y-10">
            {EXPERIENCE.map((item: ExperienceItem, index: number) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.year + item.role}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 top-1.5 -translate-x-1/2 z-10 w-5 h-5 rounded-full bg-[var(--text-accent)] border-2 border-[var(--bg-main)] shadow-md flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-black" />
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block w-1/2" />

                  {/* Timeline Glass Card */}
                  <div className={`w-full md:w-1/2 ${isEven ? "md:pr-8" : "md:pl-8"}`}>
                    <div className="glass-panel rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
                      {/* Year Badge */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--text-accent)] text-black font-orbitron font-bold text-[11px] tracking-wider mb-3 w-fit">
                        <Calendar size={12} />
                        {item.year}
                      </div>

                      <h3 className="font-orbitron font-bold text-base sm:text-lg text-[var(--text-main)] mb-1">
                        {item.role}
                      </h3>
                      <div className="text-xs font-semibold text-[var(--text-accent)] tracking-wide uppercase mb-3 flex items-center gap-1.5">
                        <Briefcase size={13} />
                        {item.company}
                      </div>

                      <p className="text-[var(--text-muted)] text-xs sm:text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Highlights */}
                      <div className="space-y-1.5 pt-3 border-t border-[var(--glass-border)]">
                        {item.highlights.map((highlight, hIdx) => (
                          <div key={hIdx} className="flex items-center gap-2 text-xs font-medium text-[var(--text-main)]">
                            <CheckCircle size={13} className="text-[var(--text-accent)] shrink-0" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
