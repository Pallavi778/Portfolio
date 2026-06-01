/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Github, ExternalLink, Code2, GraduationCap, Linkedin, Trophy, Star, Award, Check } from "lucide-react";
import { CODING_PROFILES_DATA, ACHIEVEMENTS_DATA } from "../data";

export function CodingProfiles() {
  const getIcon = (platform: string) => {
    switch (platform) {
      case "GitHub":
        return <Github size={24} className="text-[#F0F6FC]" />;
      case "LeetCode":
        return <Code2 size={24} className="text-[#FFA116]" />;
      case "GeeksforGeeks":
        return <GraduationCap size={24} className="text-[#2F8D46]" />;
      case "LinkedIn":
        return <Linkedin size={24} className="text-[#0A66C2]" />;
      default:
        return <ExternalLink size={24} />;
    }
  };

  const getGlowColor = (platform: string) => {
    switch (platform) {
      case "GitHub":
        return "hover:shadow-[0_0_25px_rgba(255,255,255,0.08)] hover:border-white/30";
      case "LeetCode":
        return "hover:shadow-[0_0_25px_rgba(255,161,22,0.15)] hover:border-[#FFA116]/30";
      case "GeeksforGeeks":
        return "hover:shadow-[0_0_25px_rgba(47,141,70,0.15)] hover:border-[#2F8D46]/30";
      case "LinkedIn":
        return "hover:shadow-[0_0_25px_rgba(10,102,194,0.15)] hover:border-[#0A66C2]/30";
      default:
        return "hover:shadow-[0_0_20px_rgba(0,212,255,0.1)]";
    }
  };

  const renderAchievementIcon = (type: string) => {
    switch (type) {
      case "trophy":
        return (
          <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Trophy size={18} className="animate-pulse" />
          </div>
        );
      case "award":
        return (
          <div className="w-10 h-10 rounded-full bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
            <Award size={18} />
          </div>
        );
      case "code":
        return (
          <div className="w-10 h-10 rounded-full bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue">
            <Code2 size={18} />
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 rounded-full bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple">
            <Star size={18} />
          </div>
        );
    }
  };

  return (
    <section id="dsa" className="py-24 px-4 md:px-8 max-w-6xl mx-auto z-10 relative">
      <div className="flex flex-col items-center text-center space-y-4 mb-16">
        <div className="flex items-center gap-2 px-3 py-1 bg-brand-blue/10 rounded-full text-brand-blue text-xs font-mono select-none">
          <Code2 size={14} />
          <span>PROBLEM SOLVING STANDARDS</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight text-white leading-none">
          DSA & <span className="text-gradient-primary">Problem Solving</span>
        </h2>
        <div className="h-1 w-20 bg-linear-to-r from-brand-blue to-brand-purple rounded-full" />
        <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest mt-2">
          LEETCODE • GEEKSFORGEEKS • ALGORITHMIC HIGHLIGHTS
        </p>
      </div>

      {/* Intro pitch about problem solving */}
      <div className="max-w-3xl mx-auto rounded-2xl glass-panel p-6 mb-12 text-center border-l-4 border-l-brand-blue bg-zinc-950/20">
        <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
          I regularly participate in coding challenges to strengthen my problem-solving abilities and design optimal solutions under space and time constraints. With an aggregate score of <strong>300+ Solved Questions</strong> across LeetCode and GeeksforGeeks utilizing <strong>C++</strong>, I enjoy translating computational puzzles into performant structures.
        </p>
      </div>

      {/* Coding Profiles Grids */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {CODING_PROFILES_DATA.map((prof, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            key={prof.id}
            className={`rounded-2xl glass-panel p-6 flex flex-col justify-between transition-all duration-300 relative group overflow-hidden ${getGlowColor(
              prof.platform
            )} bg-zinc-950/10`}
          >
            {/* Platform watermark stamp */}
            <div className="absolute top-4 right-4 opacity-15 group-hover:scale-110 group-hover:opacity-30 transition-all pointer-events-none">
              {getIcon(prof.platform)}
            </div>

            <div className="space-y-5 text-left">
              <div>
                <span className="font-mono text-[9px] text-zinc-500 font-bold uppercase tracking-wider">
                  {prof.platform} Core
                </span>
                <h3 className="font-display font-bold text-base text-zinc-200 group-hover:text-white truncate">
                  @{prof.username}
                </h3>
              </div>

              {/* Stats container */}
              <div className="grid grid-cols-3 gap-1 py-3 border-y border-white/5 bg-white/[0.01] rounded-lg px-2">
                {prof.statistics.map((stat, sIdx) => (
                  <div key={sIdx} className="text-center flex flex-col justify-center items-center">
                    <span className="font-display text-xs md:text-sm font-extrabold text-white">
                      {stat.value}
                    </span>
                    <span className="text-[7.5px] font-mono uppercase text-zinc-400 mt-1 truncate max-w-full text-center">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Link button */}
            <a
              href={prof.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg font-mono text-[10px] font-bold tracking-wider uppercase text-zinc-300 border border-white/10 bg-white/5 hover:text-white hover:bg-white/10 hover:border-brand-blue/30 transition-all cursor-pointer"
            >
              <span>Verify Profile</span>
              <ExternalLink size={10} />
            </a>
          </motion.div>
        ))}
      </div>

      {/* Achievement cards proving algorithms competency */}
      <div className="border-t border-white/5 pt-12">
        <h3 className="text-xl md:text-2xl font-display font-bold text-white text-left mb-6 flex items-center gap-2">
          <span>Problem Solving Achievements</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACHIEVEMENTS_DATA.map((ach, idx) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              key={ach.id}
              className="rounded-2xl glass-panel p-5 flex flex-col justify-between hover:border-brand-blue/20 hover:shadow-[0_8px_30px_rgba(0,192,255,0.05)] transition-all duration-300 bg-zinc-950/20 relative group"
            >
              <div className="space-y-3 text-left">
                {renderAchievementIcon(ach.iconType)}
                <div>
                  <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest font-semibold block">
                    {ach.issuer}
                  </span>
                  <h4 className="font-display font-bold text-base text-zinc-150 group-hover:text-brand-blue transition-colors mt-1">
                    {ach.title}
                  </h4>
                </div>
                <p className="text-zinc-300 text-xs md:text-sm leading-relaxed">
                  {ach.description}
                </p>
              </div>

              <div className="border-t border-white/5 pt-3 mt-4 flex items-center gap-1.5 text-[9px] font-mono text-zinc-400 group-hover:text-brand-blue transition-colors">
                <Check size={10} className="text-emerald-400" />
                <span>VERIFIED ALGORITHMIC MERIT</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
