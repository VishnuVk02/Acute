"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/portfolioData";

export default function Services() {
  const [expandedId, setExpandedId] = useState<string | null>("web-dev");

  return (
    <section id="services" className="py-10 md:py-14 px-4 relative">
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
            <span className="w-2 h-2 rounded-full bg-[var(--text-accent)]" />
            05 // SERVICES OFFERED
          </div>
          <h2 className="font-orbitron font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-main)] tracking-tight">
            WHAT I CAN BUILD FOR YOU
          </h2>
        </motion.div>

        {/* Services Glass Cards List */}
        <div className="space-y-4">
          {SERVICES.map((service: ServiceItem, index: number) => {
            const isExpanded = expandedId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                onClick={() => setExpandedId(isExpanded ? null : service.id)}
                className={`rounded-3xl p-5 sm:p-7 cursor-pointer transition-all duration-400 glass-panel ${
                  isExpanded
                    ? "border-[var(--text-accent)] shadow-[0_0_30px_rgba(33,241,168,0.15)] bg-black/40"
                    : "hover:border-[var(--glass-border-glow)]"
                }`}
              >
                {/* Header Row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 sm:gap-8">
                    <span
                      className={`font-orbitron font-bold text-xl sm:text-2xl tracking-widest transition-transform duration-300 ${
                        isExpanded ? "text-[var(--text-accent)] scale-110" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {service.number}
                    </span>
                    <h3
                      className={`font-orbitron font-bold text-base sm:text-xl uppercase tracking-wide transition-colors ${
                        isExpanded ? "text-[var(--text-accent)]" : "text-[var(--text-main)]"
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isExpanded
                        ? "bg-[var(--text-accent)] text-black rotate-90"
                        : "bg-white/10 text-[var(--text-main)] hover:bg-[var(--text-accent)] hover:text-black"
                    }`}
                  >
                    <ArrowRight size={16} />
                  </div>
                </div>

                {/* Short Description */}
                <div className="mt-3 pl-10 sm:pl-16">
                  <p
                    className={`text-xs sm:text-sm font-normal ${
                      isExpanded ? "text-[var(--text-main)]" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {service.shortDesc}
                  </p>
                </div>

                {/* Expanded Details Panel */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden mt-5 pt-5 border-t border-[var(--glass-border)] pl-10 sm:pl-16"
                    >
                      <p className="text-[var(--text-main)] text-xs sm:text-sm leading-relaxed mb-4">
                        {service.fullDesc}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {service.deliverables.map((item, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-2 text-xs font-medium text-[var(--text-main)]">
                            <div className="w-4 h-4 rounded-full bg-[var(--text-accent)]/20 flex items-center justify-center shrink-0">
                              <Check size={10} className="text-[var(--text-accent)]" />
                            </div>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
