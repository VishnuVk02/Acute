"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Terminal } from "lucide-react";
import { CHARACTERS } from "@/data/portfolioData";
import gsap from "gsap";

const CARD_CONFIGS = [
  {
    // Card 1: Vishnu Kumar
    // bg: "#171717",
    // textColor: "#21F1A8",
    // glowColor: "rgba(33, 241, 168, 0.35)",
    // subPanelBg: "rgba(0, 0, 0, 0.55)",
    // subPanelBorder: "rgba(33, 241, 168, 0.25)",
    // badgeBg: "rgba(33, 241, 168, 0.15)",
    // buttonBg: "#21F1A8",
    // buttonText: "#171717",
    bg: "#171717",
    textColor: "#21F1A8",
    glowColor: "rgba(33, 241, 168, 0.32)",
    subPanelBg: "rgba(0, 0, 0, 0.58)",
    subPanelBorder: "rgba(33, 241, 168, 0.28)",
    badgeBg: "rgba(33, 241, 168, 0.12)",
    buttonBg: "#21F1A8",
    buttonText: "#171717",
  },
  {
    // Card 2: Sathish T
    // bg: "#E4FD97",
    // textColor: "#2D3E2C",
    // //glowColor: "rgba(45, 62, 44, 0.35)",
    // glowColor: "rgba(45, 62, 44, 0.28)",
    // subPanelBg: "rgba(255, 255, 255, 0.55)",
    // subPanelBorder: "rgba(45, 62, 44, 0.25)",
    // badgeBg: "rgba(45, 62, 44, 0.15)",
    // buttonBg: "#2D3E2C",
    // buttonText: "#E4FD97",
    // Card 2: Sathish T - BLUE
    bg: "#171C24",
    textColor: "#60A5FA",
    glowColor: "rgba(96, 165, 250, 0.32)",
    subPanelBg: "rgba(0, 0, 0, 0.58)",
    subPanelBorder: "rgba(96, 165, 250, 0.28)",
    badgeBg: "rgba(96, 165, 250, 0.12)",
    buttonBg: "#60A5FA",
    buttonText: "#111827",
  },
  {
    // Card 3: Alex Morgan
    // bg: "#FFC6A8",
    // textColor: "#741A2F",
    // glowColor: "rgba(116, 26, 47, 0.35)",
    // subPanelBg: "rgba(255, 255, 255, 0.55)",
    // subPanelBorder: "rgba(116, 26, 47, 0.25)",
    // badgeBg: "rgba(116, 26, 47, 0.15)",
    // buttonBg: "#741A2F",
    // buttonText: "#FFC6A8",
    bg: "#211A27",
    textColor: "#C084FC",
    glowColor: "rgba(192, 132, 252, 0.32)",
    subPanelBg: "rgba(0, 0, 0, 0.58)",
    subPanelBorder: "rgba(192, 132, 252, 0.28)",
    badgeBg: "rgba(192, 132, 252, 0.12)",
    buttonBg: "#C084FC",
    buttonText: "#1F1328",
  },
];

export default function Hero() {
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  // 4-Second Automatic Card Expansion Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCardIndex((prev) => (prev + 1) % CHARACTERS.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // GSAP animation for smooth width expansion
  useEffect(() => {
    if (!cardsContainerRef.current) return;
    const cards = cardsContainerRef.current.querySelectorAll(".hero-card-item");

    gsap.to(cards, {
      duration: 0.75,
      ease: "power3.inOut",
    });
  }, [activeCardIndex]);

  const handleCardClick = (index: number) => {
    setActiveCardIndex(index);
  };

  return (
    <section id="hero" className="relative pt-20 pb-8 md:pt-24 md:pb-10 px-2 sm:px-4 overflow-hidden">
      {/* Dynamic Ambient Background Glow Mesh */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[950px] h-[400px] bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-cyan-500/10 blur-3xl rounded-full -z-10 pointer-events-none" />

      {/* Increased total width container */}
      <div className="w-full max-w-[1600px] mx-auto">
        {/* Fixed Height Cards Container (70vh Screen Range) */}
        <div
          ref={cardsContainerRef}
          className="relative h-[72vh] min-h-[600px] max-h-[780px] w-full flex flex-col md:flex-row gap-4 lg:gap-6 justify-center items-stretch overflow-hidden"
        >
          {CHARACTERS.map((character, index) => {
            const isActive = activeCardIndex === index;
            const config = CARD_CONFIGS[index];

            return (
              <motion.div
                key={character.id}
                layout
                onClick={() => handleCardClick(index)}
                transition={{
                  layout: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                }}
                style={{
                  backgroundColor: config.bg,
                  color: config.textColor,

                  // Clean border
                  borderColor: isActive
                    ? config.textColor
                    : "rgba(255, 255, 255, 0.12)",

                  // Soft professional shadow
                  boxShadow: isActive
                    ? `
      0 20px 40px rgba(0, 0, 0, 0.35),
      0 8px 20px ${config.glowColor},
      0 0 35px rgba(33, 241, 168, 0.12)
    `
                    : `
      0 10px 25px rgba(0, 0, 0, 0.20),
      0 2px 8px rgba(0, 0, 0, 0.12)
    `,
                }}
                className={`hero-card-item relative h-full rounded-3xl md:rounded-[36px] overflow-hidden cursor-pointer backdrop-blur-xl border transition-all duration-700 ${isActive
                  ? "flex-1 md:flex-[3.2] w-full"
                  : "flex-1 md:flex-[1.4] hover:opacity-95 px-0"
                  }`}
              >
                {/* Radial Glass Spotlight Layer */}
                <div className="absolute inset-0 card-radial-spotlight pointer-events-none" />

                {/* Light Shining Effect Sweep on Active Expansion */}
                {isActive && (
                  <div key={`shine-${activeCardIndex}`} className="glass-shine-sweep" />
                )}

                {/* Card Content Layout - Zero Bottom Padding */}
                <div
                  className={`relative z-10 h-full flex flex-col justify-between overflow-hidden ${isActive ? "pt-5 px-5 sm:pt-6 sm:px-6 lg:pt-7 lg:px-7 pb-0" : "p-0"
                    }`}
                >
                  {/* EXPANDED ACTIVE CARD STATE */}
                  {isActive ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      className="h-full flex flex-col justify-between pb-0"
                    >
                      {/* Name Header - Centered with Rich Drop Shadow */}
                      <div className="w-full text-center mb-3 flex justify-center items-center">
                        <motion.h2
                          initial={{ y: -10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.1, duration: 0.4 }}
                          style={{ color: config.textColor,
                            textShadow: `0 0 8px ${config.glowColor},
                                        0 0 18px ${config.glowColor},
                                        0 4px 10px rgba(0, 0, 0, 0.45)`,
                           }}
                          className="font-orbitron font-black text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-widest uppercase leading-tight drop-shadow-[0_6px_16px_rgba(0,0,0,0.7)] text-center"
                        >
                          {character.name}
                        </motion.h2>
                      </div>

                      {/* Split Grid Layout - Bigger Coloured Image */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end flex-1 h-full overflow-hidden pb-0">
                        {/* Left: Scaled Coloured Image Sitting Flush on Bottom */}
                        <div className="md:col-span-6 flex justify-center items-end relative h-full w-full overflow-visible pb-0 mb-0">
                          <div className="relative z-10 flex justify-center items-end w-full h-full pb-0 mb-0">
                            <Image
                              src={character.colouredImg}
                              alt={character.name}
                              width={600}
                              height={800}
                              priority
                              style={{ transition: "none" }}
                              // className="object-contain object-bottom h-[58vh] min-h-[500px] max-h-[560px] w-auto scale-100 origin-bottom filter drop-shadow-2xl align-bottom mb-0"
                            className={`object-contain object-bottom h-[58vh] min-h-[500px] max-h-[560px] w-auto origin-bottom filter drop-shadow-2xl align-bottom mb-0 ${
  index === 1 ? "scale-[1.10]" : "scale-100"
}`}
                            />
                          </div>
                        </div>

                        {/* Right: Glass Sub-Panel Details */}
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.25, duration: 0.4 }}
                          style={{
                            backgroundColor: config.subPanelBg,
                            borderColor: config.subPanelBorder,
                            color: config.textColor,
                          }}
                          className="md:col-span-6 self-center backdrop-blur-2xl border rounded-3xl p-5 lg:p-6 flex flex-col justify-between h-fit max-h-[60vh] shadow-[0_18px_35px_rgba(45,62,44,0.20)]"
                        >
                          <div>
                            <div
                              style={{
                                backgroundColor: config.badgeBg,
                                color: config.textColor,
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-orbitron text-xs font-bold tracking-wider mb-3 border border-current/20"
                            >
                              <Terminal size={14} />
                              {character.role}
                            </div>
                            <p className="text-xs sm:text-sm font-normal leading-relaxed mb-4 opacity-95">
                              {character.description}
                            </p>

                            {/* Tech Badges */}
                            <div className="flex flex-wrap gap-1.5 mb-4">
                              {character.skills.map((skill) => (
                                <span
                                  key={skill}
                                  style={{
                                    borderColor: config.subPanelBorder,
                                  }}
                                  className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-black/20 backdrop-blur-md border opacity-90 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_12px_currentColor] hover:opacity-100"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* CTA Button */}
                          <a
                            href="#contact"
                            style={{
                              backgroundColor: config.buttonBg,
                              color: config.buttonText,
                            }}
                            className="inline-flex items-center justify-between w-full px-5 py-3 rounded-xl font-orbitron font-bold text-xs lg:text-sm tracking-wider uppercase transition-all duration-300 group shadow-md hover:brightness-110 hover:shadow-[0_0_20px_currentColor] hover:-translate-y-0.5"                          >
                            <span>GET IN TOUCH WITH TEAM</span>
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                          </a>
                        </motion.div>
                      </div>
                    </motion.div>
                  ) : (
                    /* COLLAPSED CARD STATE - Bigger Silhouette sitting Flush on Bottom */
                    <div className="h-full w-full flex items-end justify-center pb-0 mb-0 overflow-hidden">
                      <div className="relative w-full h-full flex items-end justify-center pb-0 mb-0 overflow-hidden">
                        <Image
                          src={character.silhouteImg}
                          alt={`${character.name} Silhouette`}
                          width={600}
                          height={800}
                          priority
                          style={{ transition: "none" }}
                          className="object-contain object-bottom h-[64vh] min-h-[560px] max-h-[580px] w-auto scale-105 origin-bottom filter drop-shadow-2xl align-bottom mb-0 translate-y-1"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Hero Interactive Selector Buttons */}
        <div className="mt-5 flex justify-center items-center gap-3">
          {CHARACTERS.map((char, i) => {
            const config = CARD_CONFIGS[i];
            const isSelected = activeCardIndex === i;
            return (
              <button
                key={char.id}
                onClick={() => handleCardClick(i)}
                style={{
                  backgroundColor: isSelected ? config.bg : "var(--glass-bg)",
                  color: isSelected ? config.textColor : "var(--text-muted)",
                  borderColor: isSelected ? config.glowColor : "var(--glass-border)",
                }}
                className={`px-4 py-2 rounded-full font-orbitron text-xs font-bold border transition-all duration-300 shadow-sm ${isSelected ? "scale-105 shadow-md" : "hover:text-[var(--text-main)]"
                  }`}
              >
                {char.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
