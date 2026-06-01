/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Briefcase, Calendar, CheckCircle2, Award } from "lucide-react";
import { EXPERIENCE_DATA } from "../data";

export function Experience() {
  return (
    <section id="experience" className="py-24 px-4 md:px-8 max-w-6xl mx-auto z-10 relative">
      <div className="flex flex-col items-center text-center space-y-4 mb-20">
        <div className="flex items-center gap-2 px-3 py-1 bg-brand-blue/10 rounded-full text-brand-blue text-xs font-mono select-none">
          <Briefcase size={14} />
          <span>CAREER TIMELINE</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight text-white leading-none">
          Work <span className="text-gradient-primary">Experience</span>
        </h2>
        <div className="h-1 w-20 bg-linear-to-r from-brand-blue to-brand-purple rounded-full" />
        <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest mt-2">
          INTERNSHIPS & SYSTEM ENGINEERING CONTRIBUTIONS
        </p>
      </div>

      {/* Timeline core wrapper */}
      <div className="relative max-w-3xl mx-auto">
        {/* Glow center vertical line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-brand-blue via-brand-purple to-zinc-800 -translate-x-1/2 pointer-events-none" />

        <div className="space-y-16">
          {EXPERIENCE_DATA.map((exp, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div key={exp.id} className="relative flex flex-col md:flex-row items-stretch">
                {/* Timeline center hub dot */}
                <div 
                  className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 z-20 flex items-center justify-center w-7 h-7 rounded-full bg-slate-950 border-2 border-brand-blue shadow-[0_0_15px_rgba(30,212,255,0.6)]"
                >
                  <Briefcase size={12} className="text-brand-blue" />
                </div>

                {/* Left side node spacing (for desktop centering check) */}
                <div className={`w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 ${isEven ? "md:text-right" : "md:order-2 md:text-left"}`}>
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="rounded-2xl glass-panel p-6 md:p-8 space-y-4 hover:border-brand-purple/40 hover:shadow-[0_10px_30px_rgba(139,92,246,0.1)] transition-all"
                  >
                    <div className="flex flex-col gap-1">
                      {/* Interval duration */}
                      <span className={`font-mono text-xs text-brand-purple font-medium flex items-center gap-1.5 ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                        <Calendar size={12} />
                        {exp.duration}
                      </span>
                      
                      {/* Role title */}
                      <h3 className="font-display font-extrabold text-xl text-white">
                        {exp.role}
                      </h3>

                      {/* Company banner */}
                      <h4 className="text-brand-blue font-bold text-sm tracking-wide">
                        {exp.company}
                      </h4>
                    </div>

                    {/* Bullet list of achievements */}
                    <ul className={`space-y-2.5 pt-2 text-left ${isEven ? "md:text-right" : "md:text-left"}`}>
                      {exp.responsibilities.map((resp, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2 text-sm text-zinc-300">
                          <CheckCircle2 size={16} className="text-brand-purple mt-0.5 shrink-0" />
                          <span className="leading-relaxed">{resp}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tag Drawer */}
                    <div className={`flex flex-wrap gap-1.5 pt-4 border-t border-white/5 ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                      {exp.skillsGained.map((skill) => (
                        <span 
                          key={skill}
                          className="px-2 py-0.5 text-[9px] uppercase font-mono rounded bg-brand-blue/5 text-brand-blue border border-brand-blue/10"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
                
                {/* Empty spacing on desktop to keep timeline centered */}
                <div className="hidden md:block w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
