"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";
import { PROJECTS, Project } from "@/data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="py-10 md:py-14 px-4 relative">
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-orbitron font-bold tracking-widest text-[var(--text-accent)] uppercase mb-2 px-3 py-1 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)]">
              <span className="w-2 h-2 rounded-full bg-[var(--text-accent)]" />
              03 // FEATURED WORK
            </div>
            <h2 className="font-orbitron font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-main)] tracking-tight">
              PORTFOLIO SHOWCASE
            </h2>
          </div>
          <p className="text-[var(--text-muted)] max-w-md text-xs sm:text-sm">
            Selected full stack web applications, design systems, and interactive digital products built for performance and visual impact.
          </p>
        </motion.div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {PROJECTS.map((project: Project, index: number) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group glass-card-interactive rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between"
            >
              {/* Project Card Image Banner */}
              <div className="relative h-[220px] sm:h-[250px] w-full bg-black/30 card-radial-spotlight overflow-hidden flex items-center justify-center border-b border-[var(--glass-border)]">
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.4 }}
                  className="relative w-full h-full flex items-center justify-center p-5"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={300}
                    height={220}
                    className="object-contain max-h-[190px] drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
                  />
                </motion.div>

                {/* Category Pill Tag */}
                <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full glass-pill text-[var(--text-accent)] font-orbitron text-[11px] font-bold tracking-wider border border-[var(--glass-border-glow)]">
                  {project.category}
                </div>
              </div>

              {/* Project Content Body */}
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-orbitron font-bold text-lg sm:text-xl text-[var(--text-main)] mb-2 group-hover:text-[var(--text-accent)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[var(--text-muted)] text-xs sm:text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-black/20 text-[var(--text-main)] border border-[var(--glass-border)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-[var(--glass-border)]">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-orbitron font-bold text-[var(--text-accent)] group-hover:text-[var(--text-main)] uppercase tracking-wider transition-colors"
                  >
                    <span>VIEW PROJECT</span>
                    <ArrowUpRight size={15} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>

                  <div className="flex items-center gap-2 text-[var(--text-muted)]">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--text-accent)] transition-colors p-1.5 rounded-full hover:bg-white/10"
                      aria-label="GitHub Repository"
                    >
                      <Code2 size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
