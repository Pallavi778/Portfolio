/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { GraduationCap, Award, Calendar, BookOpen, CheckCircle } from "lucide-react";
import { EDUCATION_DATA } from "../data";

export function Education() {
  return (
    <section id="education" className="py-24 px-4 md:px-8 max-w-6xl mx-auto z-10 relative">
      <div className="flex flex-col items-center text-center space-y-4 mb-16">
        <div className="flex items-center gap-2 px-3 py-1 bg-brand-pink/10 rounded-full text-brand-pink text-xs font-mono select-none">
          <GraduationCap size={14} />
          <span>ACADEMIC FOUNDATION</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight text-white leading-none">
          Education <span className="text-gradient-primary">Journey</span>
        </h2>
        <div className="h-1 w-20 bg-linear-to-r from-brand-blue to-brand-purple rounded-full" />
        <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest mt-2">
          ENGINEERING DEGREE • SPECIALIZATIONS • COURSEWORK
        </p>
      </div>

      <div className="max-w-4xl mx-auto relative border-l border-zinc-700/50 pl-6 md:pl-10 space-y-12">
        {/* Academic Timeline Milestone Node - B.Tech */}
        <div className="relative">
          {/* Glowing pulse indicator dot on timeline */}
          <span className="absolute -left-[31px] md:-left-[47px] top-1.5 flex h-5 w-5 items-center justify-center bg-[#020617]">
            <span className="absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-30 animate-ping" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-blue" />
          </span>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl glass-panel p-6 md:p-8 bg-zinc-950/20 border-white/5 relative overflow-hidden text-left hover:border-brand-blue/20 transition-colors"
          >
            {/* Background absolute decor */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-full blur-2xl pointer-events-none" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-[10.5px] font-mono font-bold uppercase select-none">
                  B.Tech (Bachelor of Technology)
                </span>
                <h3 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight mt-1.5">
                  Information Technology
                </h3>
              </div>

              <div className="flex flex-col items-start md:items-end font-mono text-xs text-zinc-400 space-y-1 shrink-0">
                <span className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-brand-pink" />
                  Expected Graduation: 2027
                </span>
                <span className="flex items-center gap-1.5 text-brand-blue">
                  <Award size={13} />
                  Current CGPA: 8.41 / 10
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-zinc-300 font-sans text-sm md:text-base leading-relaxed">
                Pursuing undergraduate studies at <strong className="text-zinc-100">{EDUCATION_DATA.college}</strong>, building a strong conceptual toolkit in software development, computational algorithms, and system methodologies.
              </p>

              {/* Coursework segment */}
              <div className="border-t border-white/5 pt-5 space-y-3">
                <h4 className="text-xs font-mono uppercase text-zinc-400 flex items-center gap-1.5 font-bold tracking-wider">
                  <BookOpen size={13} className="text-brand-purple" />
                  Key Coursework Focus Areas
                </h4>
                
                <div className="flex flex-wrap gap-2">
                  {EDUCATION_DATA.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-zinc-950/40 text-zinc-300 border border-white/5 hover:border-brand-purple/20 transition-colors flex items-center gap-1.5"
                    >
                      <CheckCircle size={10} className="text-brand-purple" />
                      <span>{course}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Class 12 Milestones */}
        <div className="relative">
          <span className="absolute -left-[31px] md:-left-[47px] top-1.5 flex h-5 w-5 items-center justify-center bg-[#020617]">
            <span className="relative inline-flex rounded-full h-3 w-3 bg-zinc-600" />
          </span>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-3xl glass-panel p-6 md:p-8 bg-zinc-950/20 border-white/5 relative overflow-hidden text-left hover:border-zinc-700/50 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-zinc-800 text-zinc-300 text-[10.5px] font-mono font-bold uppercase select-none">
                  High School (Class XII)
                </span>
                <h3 className="text-lg md:text-xl font-display font-bold text-white tracking-tight mt-1.5">
                  Navayuga Radiance Sr. Sec. School
                </h3>
              </div>

              <div className="flex flex-col items-start md:items-end font-mono text-xs text-zinc-400 space-y-1 shrink-0">
                <span className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-zinc-500" />
                  Completed: 2022
                </span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <Award size={13} />
                  Result: 92%
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Class 10 Milestones */}
        <div className="relative">
          <span className="absolute -left-[31px] md:-left-[47px] top-1.5 flex h-5 w-5 items-center justify-center bg-[#020617]">
            <span className="relative inline-flex rounded-full h-3 w-3 bg-zinc-600" />
          </span>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-3xl glass-panel p-6 md:p-8 bg-zinc-950/20 border-white/5 relative overflow-hidden text-left hover:border-zinc-700/50 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-zinc-800 text-zinc-300 text-[10.5px] font-mono font-bold uppercase select-none">
                  Secondary School (Class X)
                </span>
                <h3 className="text-lg md:text-xl font-display font-bold text-white tracking-tight mt-1.5">
                  Navayuga Radiance Sr. Sec. School
                </h3>
              </div>

              <div className="flex flex-col items-start md:items-end font-mono text-xs text-zinc-400 space-y-1 shrink-0">
                <span className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-zinc-500" />
                  Completed: 2020
                </span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <Award size={13} />
                  Result: 90%
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
