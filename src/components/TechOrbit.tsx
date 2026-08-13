"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { CHARACTERS } from "@/data/portfolioData";

const ORBIT_ICONS = [
  { name: "React", icon: "⚛️" },
  { name: "Next.js", icon: "▲" },
  { name: "TypeScript", icon: "TS" },
  { name: "Node.js", icon: "🟢" },
  { name: "Tailwind", icon: "💨" },
  { name: "Framer", icon: "⚡" },
  { name: "GraphQL", icon: "🌐" },
  { name: "PostgreSQL", icon: "🐘" },
];

export default function TechOrbit() {
  const [isHovered, setIsHovered] = useState(false);
  const character = CHARACTERS[0]; // Vishnu

  return (
    <div className="relative w-full max-w-[500px] h-[320px] sm:h-[380px] mx-auto flex items-center justify-center">
      {/* Outer Orbital Ring Line */}
      <div
        className={`absolute w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] rounded-full border-2 border-dashed transition-colors duration-500 ${
          isHovered ? "border-[var(--text-accent)]" : "border-[var(--glass-border)]"
        }`}
      />

      {/* Orbiting Tech Badges */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
          isHovered ? "[animation-play-state:paused]" : ""
        } animate-spin-slow`}
      >
        {ORBIT_ICONS.map((tech, index) => {
          const angle = (index * 360) / ORBIT_ICONS.length;
          const radiusSm = 150;

          return (
            <div
              key={tech.name}
              className="absolute flex items-center justify-center"
              style={{
                transform: `rotate(${angle}deg) translate(${radiusSm}px) rotate(-${angle}deg)`,
              }}
            >
              <motion.div
                whileHover={{ scale: 1.2 }}
                className="w-9 h-9 sm:w-11 sm:h-11 rounded-full glass-pill text-[var(--text-main)] border border-[var(--glass-border-glow)] shadow-lg flex items-center justify-center font-orbitron font-bold text-xs cursor-pointer transition-shadow hover:shadow-[0_0_15px_var(--text-accent)]"
                title={tech.name}
              >
                <span>{tech.icon}</span>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Central Character Avatar Circle */}
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        animate={{ scale: isHovered ? 1.05 : 1 }}
        className="relative z-10 w-28 h-28 sm:w-36 sm:h-36 rounded-full glass-panel border-4 border-[var(--text-accent)] shadow-2xl flex items-center justify-center overflow-hidden cursor-pointer"
      >
        <Image
          src={character.colouredImg}
          alt={character.name}
          width={140}
          height={140}
          className="object-contain max-h-[120px] sm:max-h-[150px] translate-y-2"
        />
      </motion.div>
    </div>
  );
}
