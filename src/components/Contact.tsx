"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, CheckCircle2, Code2, Globe, Share2 } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Web Development",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", service: "Web Development", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="py-10 md:py-14 px-4 relative overflow-hidden">
      {/* Dynamic Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[var(--text-accent)]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1240px] mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-8"
        >
          <div className="inline-flex items-center gap-2 text-xs font-orbitron font-bold tracking-widest text-[var(--text-accent)] uppercase mb-2 px-3 py-1 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)]">
            <span className="w-2 h-2 rounded-full bg-[var(--text-accent)]" />
            06 // CONNECT WITH US
          </div>
          <h2 className="font-orbitron font-extrabold text-2xl sm:text-4xl text-[var(--text-main)] tracking-tight uppercase mb-2 leading-tight">
            HAVE A PROJECT IN MIND? <br />
            <span className="text-[var(--text-accent)]">LET'S BUILD SOMETHING GREAT.</span>
          </h2>
          <p className="text-[var(--text-muted)] text-xs sm:text-sm max-w-xl mx-auto">
            Ready to bring your digital vision to life? Send a message to discuss project scope, timeline, and custom development packages.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Contact Cards & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col space-y-4"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-7 relative overflow-hidden">
              <h3 className="font-orbitron font-bold text-lg text-[var(--text-accent)] tracking-wider mb-5 uppercase">
                GET IN TOUCH
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-2xl bg-black/20 text-[var(--text-accent)] border border-[var(--glass-border)] shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-[11px] font-orbitron text-[var(--text-muted)] uppercase tracking-wider block">EMAIL US</span>
                    <a href="mailto:vishnu.kumar@example.com" className="text-[var(--text-main)] hover:text-[var(--text-accent)] text-xs sm:text-sm font-semibold transition-colors">
                      vishnu.kumar@example.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-2xl bg-black/20 text-[var(--text-accent)] border border-[var(--glass-border)] shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-[11px] font-orbitron text-[var(--text-muted)] uppercase tracking-wider block">LOCATION</span>
                    <span className="text-[var(--text-main)] text-xs sm:text-sm font-semibold">
                      India (Available Globally for Remote Projects)
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-6 pt-5 border-t border-[var(--glass-border)]">
                <span className="text-[11px] font-orbitron text-[var(--text-muted)] uppercase tracking-wider block mb-3">SOCIAL CONNECT</span>
                <div className="flex items-center gap-2.5">
                  {[
                    { label: "GitHub", icon: Code2, href: "https://github.com" },
                    { label: "LinkedIn", icon: Globe, href: "https://linkedin.com" },
                    { label: "Twitter", icon: Share2, href: "https://twitter.com" },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-black/20 text-[var(--text-main)] hover:bg-[var(--text-accent)] hover:text-black border border-[var(--glass-border)] transition-all duration-200"
                      aria-label={social.label}
                    >
                      <social.icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 flex flex-col items-center justify-center text-center space-y-3"
              >
                <div className="w-14 h-14 rounded-full bg-[var(--text-accent)] text-black flex items-center justify-center font-bold">
                  <CheckCircle2 size={30} />
                </div>
                <h3 className="font-orbitron font-bold text-xl text-[var(--text-accent)] uppercase">
                  MESSAGE SENT SUCCESSFULLY!
                </h3>
                <p className="text-[var(--text-muted)] text-xs max-w-md">
                  Thank you for reaching out. I will review your message and reply within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-orbitron font-bold text-[var(--text-muted)] uppercase tracking-wider mb-1.5">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl glass-input text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-orbitron font-bold text-[var(--text-muted)] uppercase tracking-wider mb-1.5">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl glass-input text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-orbitron font-bold text-[var(--text-muted)] uppercase tracking-wider mb-1.5">
                    SERVICE REQUIRED
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl glass-input text-xs"
                  >
                    <option value="Web Development" className="bg-[var(--bg-main)] text-[var(--text-main)]">Full Stack Web Development</option>
                    <option value="UI/UX Implementation" className="bg-[var(--bg-main)] text-[var(--text-main)]">UI / UX Design Implementation</option>
                    <option value="Motion & Animations" className="bg-[var(--bg-main)] text-[var(--text-main)]">Motion & Interactive Experience</option>
                    <option value="API Backend" className="bg-[var(--bg-main)] text-[var(--text-main)]">API & Cloud Systems</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-orbitron font-bold text-[var(--text-muted)] uppercase tracking-wider mb-1.5">
                    PROJECT DETAILS *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell me about your project scope, goals, and target timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl glass-input text-xs resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[var(--text-accent)] hover:brightness-110 text-black font-orbitron font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 border border-[var(--text-accent)]/40 shadow-lg transition-all duration-200 group"
                >
                  <span>SEND MESSAGE</span>
                  <Send size={15} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
