/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Code, LayoutGrid, Terminal, Database, Wrench } from "lucide-react";

export function Skills() {
  const categories = [
    {
      label: "Programming Languages",
      icon: <Code size={20} className="text-brand-blue" />,
      skills: ["C++", "JavaScript"],
      color: "border-t-brand-blue shadow-[0_4px_20px_rgba(0,212,255,0.05)] hover:shadow-[0_4px_30px_rgba(0,212,255,0.15)]",
      glowColor: "bg-brand-blue/10",
      textColor: "text-brand-blue bg-brand-blue/5 border-brand-blue/20"
    },
    {
      label: "Frontend Development",
      icon: <LayoutGrid size={20} className="text-brand-purple" />,
      skills: ["HTML", "CSS", "React", "Tailwind CSS", "Bootstrap"],
      color: "border-t-brand-purple shadow-[0_4px_20px_rgba(139,92,246,0.05)] hover:shadow-[0_4px_30px_rgba(139,92,246,0.15)]",
      glowColor: "bg-brand-purple/10",
      textColor: "text-brand-purple bg-brand-purple/5 border-brand-purple/20"
    },
    {
      label: "Backend Development",
      icon: <Terminal size={20} className="text-brand-pink" />,
      skills: ["Node.js", "Express.js"],
      color: "border-t-brand-pink shadow-[0_4px_20px_rgba(236,72,153,0.05)] hover:shadow-[0_4px_30px_rgba(236,72,153,0.15)]",
      glowColor: "bg-brand-pink/10",
      textColor: "text-brand-pink bg-brand-pink/5 border-brand-pink/20"
    },
    {
      label: "Database & Storage",
      icon: <Database size={20} className="text-emerald-400" />,
      skills: ["MongoDB", "MySQL"],
      color: "border-t-emerald-500 shadow-[0_4px_20px_rgba(16,185,129,0.05)] hover:shadow-[0_4px_30px_rgba(16,185,129,0.15)]",
      glowColor: "bg-emerald-500/10",
      textColor: "text-emerald-400 bg-emerald-500/5 border-emerald-500/20"
    },
    {
      label: "Development Tools",
      icon: <Wrench size={20} className="text-brand-amber" />,
      skills: ["Git", "GitHub", "Postman", "VS Code"],
      color: "border-t-brand-amber shadow-[0_4px_20px_rgba(245,158,11,0.05)] hover:shadow-[0_4px_30px_rgba(245,158,11,0.15)]",
      glowColor: "bg-brand-amber/10",
      textColor: "text-brand-amber bg-brand-amber/5 border-brand-amber/20"
    }
  ];

  return (
    <section id="skills" className="py-24 px-4 md:px-8 max-w-6xl mx-auto z-10 relative">
      <div className="flex flex-col items-center text-center space-y-4 mb-16">
        <div className="flex items-center gap-2 px-3 py-1 bg-brand-purple/10 rounded-full text-brand-purple text-xs font-mono select-none">
          <Code size={14} />
          <span>CAPABILITIES SUMMARY</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight text-white leading-none">
          Technical <span className="text-gradient-primary">Skills</span>
        </h2>
        <div className="h-1 w-20 bg-linear-to-r from-brand-blue to-brand-purple rounded-full" />
        <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest mt-2">
          LANGUAGES • FRAMEWORKS • DATABASES • ECOSYSTEM
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, catIdx) => (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: catIdx * 0.08 }}
            key={cat.label}
            className={`rounded-2xl glass-panel p-6 border-t-4 ${cat.color} bg-zinc-950/20 relative overflow-hidden transition-all duration-300 group`}
          >
            {/* Ambient Background Radial Glow */}
            <div className={`absolute -right-16 -top-16 w-32 h-32 rounded-full opacity-5 group-hover:opacity-10 blur-3xl pointer-events-none transition-all duration-300 ${cat.glowColor}`} />

            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-white/5">
              {cat.icon}
              <h3 className="font-display font-bold text-base text-zinc-100 group-hover:text-white transition-colors">
                {cat.label}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className={`px-3 py-1.5 rounded-lg text-sm font-semibold border font-sans tracking-wide transition-all duration-300 hover:scale-105 ${cat.textColor}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
