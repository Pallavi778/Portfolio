/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight, Download, FileText, Send, Terminal, Cpu } from "lucide-react";

interface FloatingIconProps {
  name: string;
  className: string;
  delay: number;
  color: string;
  bgGlow: string;
}

function FloatingBadge({ name, className, delay, color, bgGlow }: FloatingIconProps) {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [-10, 10, -10] }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay,
      }}
      className={`absolute ${className} flex items-center justify-center p-3 rounded-2xl glass-panel shadow-lg select-none group cursor-pointer`}
      style={{
        boxShadow: `0 8px 30px rgba(0,0,0,0.5), 0 0 15px ${bgGlow}`,
        borderColor: "rgba(255, 255, 255, 0.15)",
      }}
    >
      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-all duration-300" />
      <span className="font-mono font-bold text-xs uppercase" style={{ color: color }}>
        {name}
      </span>
    </motion.div>
  );
}

export function Hero() {
  const handleScroll = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen relative flex flex-col justify-center pt-24 pb-12 overflow-hidden px-4 md:px-8 max-w-6xl mx-auto z-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Content Column */}
        <div className="lg:col-span-7 flex flex-col text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel text-brand-blue font-mono text-xs w-fit shadow-md"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue"></span>
            </span>
            <span>OPEN FOR INTERNSHIPS & ROLES</span>
          </motion.div>

          {/* Large Headline */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white leading-none"
            >
              Hi, I'm <span className="text-gradient-primary inline-block">Pallavi</span> 👋
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl md:text-4xl font-display font-bold text-brand-purple tracking-tight glow-text-purple"
            >
              Full Stack Developer & Problem Solver
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-zinc-300 text-base md:text-lg leading-relaxed max-w-xl"
          >
            Final-year Information Technology student passionate about building scalable web applications, solving Data Structures and Algorithms problems, and creating user-focused digital products.
          </motion.p>

          {/* Action Call buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            {/* Resume button */}
            <button
              onClick={() => handleScroll("resume")}
              className="px-6 py-3.5 rounded-full font-sans font-semibold tracking-wide text-zinc-300 bg-white/5 border border-white/10 hover:border-brand-purple/40 hover:bg-white/10 hover:text-white transition-all cursor-pointer flex items-center gap-2 shadow-md hover:scale-105"
            >
              <FileText size={18} />
              <span>Resume</span>
            </button>

            {/* View Projects */}
            <button
              onClick={() => handleScroll("projects")}
              className="px-6 py-3.5 rounded-full font-sans font-semibold tracking-wide bg-linear-to-r from-brand-blue via-brand-purple to-brand-pink text-white hover:shadow-[0_0_25px_rgba(0,212,255,0.4)] hover:scale-105 transition-all duration-300 cursor-pointer flex items-center gap-2 group shadow-md"
            >
              <span>View Projects</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Contact Me */}
            <button
              onClick={() => handleScroll("contact")}
              className="px-6 py-3.5 rounded-full font-sans font-semibold tracking-wide text-zinc-300 bg-white/5 border border-white/10 hover:border-brand-blue/40 hover:bg-white/10 hover:text-white transition-all cursor-pointer flex items-center gap-2 shadow-md hover:scale-105"
            >
              <span>Contact</span>
            </button>
          </motion.div>
        </div>

        {/* Right Side Visual Illustration Column */}
        <div className="lg:col-span-5 relative flex items-center justify-center h-[400px] lg:h-[500px]">
          {/* Futuristic mechanical circular visual */}
          <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full border border-zinc-700/30 flex items-center justify-center opacity-60">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-2 rounded-full border border-dashed border-brand-blue/30 scale-100"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
              className="absolute inset-8 rounded-full border border-zinc-700/40"
            />
            <div className="absolute inset-16 rounded-full bg-linear-to-tr from-brand-bg to-brand-sec border border-white/5 shadow-2xl flex items-center justify-center">
              {/* Inner core displaying mock lines code */}
              <div className="text-left font-mono text-[9px] text-brand-blue/40 leading-tight select-none">
                <p>&lt;it&gt;</p>
                <p>&nbsp;&nbsp;name: 'Pallavi'</p>
                <p>&nbsp;&nbsp;role: 'IT Developer'</p>
                <p>&nbsp;&nbsp;status: 'Graduating'</p>
                <p>&nbsp;&nbsp;npm_run: 'build'</p>
                <p>&lt;/it&gt;</p>
              </div>
            </div>
          </div>

          {/* Abstract styled circular avatar glow core */}
          <div className="absolute w-44 h-44 rounded-full bg-linear-to-tr from-brand-blue/20 via-brand-purple/20 to-brand-pink/20 blur-xl animate-pulse" />

          {/* Glowing central orb portraying Pallavi's technical identity */}
          <div className="relative w-44 h-44 rounded-full bg-gradient-to-br from-indigo-900/40 via-purple-950/40 to-slate-900/60 border border-white/10 flex flex-col items-center justify-center p-6 text-center shadow-[0_0_50px_rgba(139,92,246,0.3)] group overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-b from-brand-blue/5 to-transparent opacity-30" />
            <Cpu size={44} className="text-brand-blue mb-2 animate-bounce" />
            <span className="font-display font-medium text-sm text-white select-none">Pallavi</span>
            <span className="font-mono text-[10px] text-zinc-400 select-none">IT STUDENT</span>
            <div className="absolute bottom-0 w-full h-1 bg-linear-to-r from-brand-blue via-brand-purple to-brand-pink" />
          </div>

          {/* Floating tech icons */}
          <FloatingBadge
            name="React"
            className="top-4 left-1/2 -translate-x-1/2"
            delay={0}
            color="#00D4FF"
            bgGlow="rgba(0, 212, 255, 0.4)"
          />

          <FloatingBadge
            name="Node"
            className="top-[35%] left-0"
            delay={1.5}
            color="#10B981"
            bgGlow="rgba(16, 185, 129, 0.3)"
          />

          <FloatingBadge
            name="Express"
            className="bottom-4 left-8"
            delay={0.8}
            color="#EC4899"
            bgGlow="rgba(236, 72, 153, 0.3)"
          />

          <FloatingBadge
            name="MongoDB"
            className="bottom-12 right-6"
            delay={2.5}
            color="#F59E0B"
            bgGlow="rgba(245, 158, 11, 0.3)"
          />

          <FloatingBadge
            name="JS"
            className="top-1/4 right-0"
            delay={3.2}
            color="#8B5CF6"
            bgGlow="rgba(139, 92, 246, 0.3)"
          />

          <FloatingBadge
            name="C++"
            className="top-[60%] right-0 md:right-8"
            delay={2}
            color="#3B82F6"
            bgGlow="rgba(59, 130, 246, 0.3)"
          />
        </div>
      </div>
    </section>
  );
}
