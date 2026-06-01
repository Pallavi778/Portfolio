/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { User, BookOpen, MessageSquare, Terminal } from "lucide-react";

interface CounterProps {
  value: number;
  suffix?: string;
  isOrdinal?: boolean;
}

function AnimatedCounter({ value, suffix = "", isOrdinal = false }: CounterProps) {
  const [currentValue, setCurrentValue] = useState(0);
  const counterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (end === 0) return;

    const duration = 1.5; // seconds
    const totalSteps = 60;
    const stepDuration = (duration * 1000) / totalSteps;
    const increment = end / totalSteps;

    let timer: NodeJS.Timeout;

    const count = () => {
      start += increment;
      if (start >= end) {
        setCurrentValue(end);
      } else {
        setCurrentValue(Math.floor(start));
        timer = setTimeout(count, stepDuration);
      }
    };

    // Simple delay before starting the countdown
    const startTimeout = setTimeout(count, 300);

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(timer);
    };
  }, [value]);

  return (
    <span className="font-display text-3xl md:text-4xl font-extrabold text-brand-blue tracking-tight">
      {currentValue}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="py-24 px-4 md:px-8 max-w-6xl mx-auto z-10 relative">
      <div className="flex flex-col items-center text-center space-y-4 mb-16">
        <div className="flex items-center gap-2 px-3 py-1 bg-brand-blue/10 rounded-full text-brand-blue text-xs font-mono select-none">
          <User size={14} />
          <span>PORTFOLIO DIRECTORY</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight text-white leading-none">
          About <span className="text-gradient-primary">Me</span>
        </h2>
        <div className="h-1 w-20 bg-linear-to-r from-brand-blue to-brand-purple rounded-full" />
        <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest mt-2">
          ACADEMIC & CODE DEVELOPMENT JOURNEY
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Side: Long Description Glassmorphic Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 rounded-2xl glass-panel p-8 md:p-10 flex flex-col justify-between relative overflow-hidden"
        >
          {/* Subtle glow decorative background element */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-pink/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Terminal className="text-brand-pink animate-pulse" size={20} />
              <span className="font-mono text-xs text-brand-pink font-bold uppercase tracking-wider">whoami.sh</span>
            </div>

            <div className="space-y-4 text-zinc-300 leading-relaxed text-base md:text-lg">
              <p>
                Hello! I am <span className="text-white font-semibold">Pallavi Tripathi</span>, a highly motivated final-year B.Tech student majoring in Information Technology. I am deeply interested in Software Engineering, Full Stack Development, and algorithmic Problem Solving.
              </p>
              <p>
                Over the course of my engineering journey, I have focused on building highly optimized, responsive web architectures and mastering Data Structures and Algorithms. My academic background coupled with real-world project experience has fueled my passion for continuous learning and writing clean, scalable codebase.
              </p>
              <p>
                I thrive at designing accessible frontends, configuring robust database management pipelines, and debugging logical frameworks. I'm actively seeking software engineering internships and developer roles to contribute immediately.
              </p>
            </div>
          </div>

          <div className="border-t border-white/5 pt-6 mt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 font-mono text-[10px] uppercase rounded bg-white/5 border border-white/10 text-zinc-300">
                Full Stack
              </span>
              <span className="px-3 py-1 font-mono text-[10px] uppercase rounded bg-white/5 border border-white/10 text-zinc-300">
                DSA Pro
              </span>
              <span className="px-3 py-1 font-mono text-[10px] uppercase rounded bg-white/5 border border-white/10 text-zinc-300">
                Problem Solving
              </span>
              <span className="px-3 py-1 font-mono text-[10px] uppercase rounded bg-white/5 border border-white/10 text-zinc-300">
                Continuous Learning
              </span>
            </div>
            
            <span className="font-mono text-xs text-brand-blue flex items-center gap-1.5 justify-self-end">
              <BookOpen size={14} /> B.Tech Information Technology (2027)
            </span>
          </div>
        </motion.div>

        {/* Right Side: Quick Stats Bento Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {/* Card 1: DSA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-2xl glass-panel p-6 flex flex-col justify-center items-center text-center relative group"
            style={{ borderLeft: "4px solid #00D4FF" }}
          >
            <div className="absolute inset-0 bg-brand-blue/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <AnimatedCounter value={300} suffix="+" />
            <h4 className="text-white text-sm font-semibold tracking-wide mt-3">DSA Problems Solved</h4>
            <p className="text-zinc-400 text-xs mt-1 font-medium">LeetCode & GFG Practice</p>
          </motion.div>

          {/* Card 2: CGPA Merit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-2xl glass-panel p-6 flex flex-col justify-center items-center text-center relative group"
            style={{ borderLeft: "4px solid #8B5CF6" }}
          >
            <div className="absolute inset-0 bg-brand-purple/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="font-display text-3xl md:text-4xl font-extrabold text-brand-purple tracking-tight">8.41</span>
            <h4 className="text-white text-sm font-semibold tracking-wide mt-3">Cumulative CGPA</h4>
            <p className="text-zinc-400 text-xs mt-1 font-medium">Academic Top Tier</p>
          </motion.div>

          {/* Card 3: Technologies */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="rounded-2xl glass-panel p-6 flex flex-col justify-center items-center text-center relative group"
            style={{ borderLeft: "4px solid #EC4899" }}
          >
            <div className="absolute inset-0 bg-brand-pink/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <AnimatedCounter value={8} suffix="+" />
            <h4 className="text-white text-sm font-semibold tracking-wide mt-3">Technologies Learned</h4>
            <p className="text-zinc-400 text-xs mt-1 font-medium">Languages & Databases</p>
          </motion.div>

          {/* Card 4: Years of Coding Experience */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="rounded-2xl glass-panel p-6 flex flex-col justify-center items-center text-center relative group"
            style={{ borderLeft: "4px solid #F59E0B" }}
          >
            <div className="absolute inset-0 bg-brand-amber/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <AnimatedCounter value={4} suffix="" />
            <h4 className="text-white text-sm font-semibold tracking-wide mt-3">Years of Experience</h4>
            <p className="text-zinc-400 text-xs mt-1 font-medium">Continuous study & building</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
