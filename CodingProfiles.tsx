/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ExternalLink, Github, FolderGit2, Home, FlaskConical, Sparkles, ShoppingBag } from "lucide-react";
import { PROJECTS_DATA } from "../data";

// Procedural high-fidelity mockup visual components representing project screens
interface MockupProps {
  projectId: string;
}

function ProjectProceduralMockup({ projectId }: MockupProps) {
  switch (projectId) {
    case "roomease-hub":
      return (
        <div className="w-full h-full relative flex items-center justify-center overflow-hidden p-6 text-white bg-linear-to-b from-[#0f172a] to-[#020617] scale-100 group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-radial-gradient from-brand-blue/20 via-transparent to-transparent opacity-50 pointer-events-none" />
          <div className="w-full max-w-[280px] rounded-xl glass-panel p-4 border-white/10 shadow-2xl text-left translate-y-3 mt-auto">
            <span className="text-[9px] text-brand-blue font-mono font-medium tracking-wide uppercase">MATCHING COMPATIBILITY: 98%</span>
            <h5 className="font-display font-medium text-sm text-white truncate mt-1">Hacker-Space Flatmate Matching</h5>
            <div className="flex gap-1.5 mt-2">
              <span className="text-[8px] px-1.5 py-0.5 rounded-sm bg-white/5 border border-white/5 text-zinc-300">Quiet Studio</span>
              <span className="text-[8px] px-1.5 py-0.5 rounded-sm bg-white/5 border border-white/5 text-zinc-300">C++ Coding</span>
            </div>
          </div>
          <Home className="absolute top-4 right-4 text-brand-blue/20 scale-150 pointer-events-none" size={48} />
        </div>
      );

    case "aspirin-lab":
      return (
        <div className="w-full h-full relative flex items-center justify-center overflow-hidden p-6 text-white bg-linear-to-b from-[#180828] to-[#090214] scale-100 group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-radial-gradient from-brand-pink/20 via-transparent to-transparent opacity-50 pointer-events-none" />
          <div className="w-full max-w-[280px] rounded-xl glass-panel p-4 border-white/10 shadow-2xl text-left translate-y-3 mt-auto">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[8px] text-brand-pink font-mono uppercase tracking-wider">Reaction Progress</span>
              <span className="text-[8px] font-mono font-bold text-emerald-400">SYNC SUCCESS</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-linear-to-r from-brand-pink to-brand-purple w-[90%]" />
            </div>
            <p className="text-[10px] text-zinc-300 mt-2">Crystallization phase finalized</p>
          </div>
          <FlaskConical className="absolute top-4 right-4 text-brand-pink/20 scale-150 pointer-events-none" size={48} />
        </div>
      );

    case "dev-portfolio":
      return (
        <div className="w-full h-full relative flex items-center justify-center overflow-hidden p-6 text-white bg-linear-to-b from-[#0d091e] to-[#04020a] scale-100 group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-radial-gradient from-brand-purple/20 via-transparent to-transparent opacity-50 pointer-events-none" />
          <div className="w-full max-w-[280px] rounded-xl glass-panel p-4 border-white/10 shadow-2xl text-left translate-y-3 mt-auto">
            <span className="text-[9px] text-brand-purple font-mono uppercase">Portfolio Engine</span>
            <h5 className="font-display font-medium text-xs text-white truncate mt-1">Pallavi Tripathi v2.0</h5>
            <div className="border-t border-white/5 pt-2 mt-2 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-brand-green animate-pulse" />
              <span className="text-[8px] text-zinc-400 font-mono">300+ DSA Solutions Live</span>
            </div>
          </div>
          <Sparkles className="absolute top-4 right-4 text-brand-purple/20 scale-150 pointer-events-none" size={48} />
        </div>
      );

    case "shopvibe-ecom":
      return (
        <div className="w-full h-full relative flex items-center justify-center overflow-hidden p-6 text-white bg-linear-to-b from-[#1c1204] to-[#0a0601] scale-100 group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-radial-gradient from-brand-amber/20 via-transparent to-transparent opacity-50 pointer-events-none" />
          <div className="w-full max-w-[280px] rounded-xl glass-panel p-4 border-white/10 shadow-2xl text-left translate-y-3 mt-auto">
            <span className="text-[8px] text-brand-amber font-mono">CHECKOUT CORE</span>
            <div className="flex items-center gap-2 mt-2 pt-2 border-t border-white/5">
              <div className="w-5 h-5 rounded bg-white/15 flex items-center justify-center text-[10px]">🎒</div>
              <div className="flex-1">
                <p className="text-[9px] font-bold text-white line-clamp-1">Product Hub Checkout</p>
                <p className="text-[7px] text-zinc-400">Express endpoints integrated</p>
              </div>
            </div>
          </div>
          <ShoppingBag className="absolute top-4 right-4 text-brand-amber/20 scale-150 pointer-events-none" size={48} />
        </div>
      );

    default:
      return (
        <div className="w-full h-full relative flex items-center justify-center bg-linear-to-b from-[#0f172a] to-[#020617] scale-100 group-hover:scale-105 transition-transform duration-500 text-white">
          <FolderGit2 size={48} className="text-zinc-600 animate-pulse" />
        </div>
      );
  }
}

export function Projects() {
  return (
    <section id="projects" className="py-24 px-4 md:px-8 max-w-6xl mx-auto z-10 relative">
      <div className="flex flex-col items-center text-center space-y-4 mb-16">
        <div className="flex items-center gap-2 px-3 py-1 bg-brand-pink/10 rounded-full text-brand-pink text-xs font-mono select-none">
          <FolderGit2 size={14} />
          <span>PORTFOLIO SHOWCASE</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight text-white leading-none">
          Featured <span className="text-gradient-primary">Projects</span>
        </h2>
        <div className="h-1 w-20 bg-linear-to-r from-brand-blue to-brand-purple rounded-full" />
        <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest mt-2">
          ACADEMIC PROJECTS & COMPLETED DEPLOYMENTS
        </p>
      </div>

      {/* Alternating Left-Right Layout Stack */}
      <div className="space-y-16 lg:space-y-24">
        {PROJECTS_DATA.map((project, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              key={project.id}
              className={`flex flex-col lg:flex-row ${
                isEven ? "" : "lg:flex-row-reverse"
              } gap-8 lg:gap-12 items-stretch rounded-3xl glass-panel p-6 md:p-8 bg-zinc-950/15 border-white/5 relative overflow-hidden`}
              style={{
                boxShadow: "0 15px 45px -15px rgba(0,0,0,0.7)",
              }}
            >
              {/* Left Column: Premium Procedural Image Box */}
              <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden min-h-[240px] md:min-h-[300px] border border-white/10 relative group bg-zinc-950">
                <ProjectProceduralMockup projectId={project.id} />
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-black/80 font-mono text-[9px] font-bold text-zinc-300 uppercase tracking-widest border border-white/10 z-20">
                  {project.category}
                </span>
                {/* Border line dynamic hover glow */}
                <div className="absolute inset-0 border border-brand-blue/0 group-hover:border-brand-blue/30 rounded-2xl transition-all duration-300 pointer-events-none" />
              </div>

              {/* Right Column: Detailed Pitch and Recruiter Details */}
              <div className="w-full lg:w-1/2 flex flex-col justify-between text-left space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span className="text-[10px] text-brand-purple font-mono uppercase tracking-widest font-extrabold">FEATURED PROJECT 0{idx + 1}</span>
                    <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white tracking-tight">
                      {project.name}
                    </h3>
                  </div>

                  <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                    {project.longDescription}
                  </p>

                  {/* Problem Solved section (Extremely powerful for Technical Recruiters) */}
                  <div className="bg-white/5 border border-white/5 rounded-xl p-4 space-y-1.5">
                    <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-wider font-bold">RECRUITER POINT • Problem Solved</span>
                    <p className="text-zinc-300 text-xs md:text-sm italic leading-relaxed">
                      "{project.problemSolved}"
                    </p>
                  </div>
                </div>

                {/* Bottom Tech BADGES + LINKS */}
                <div className="space-y-5 pt-4 border-t border-white/5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[10px] uppercase font-mono rounded-md bg-white/5 text-zinc-300 border border-white/10 font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Repository Link */}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-lg font-mono text-xs uppercase tracking-wider text-zinc-300 bg-white/5 border border-white/15 hover:bg-white/10 hover:text-white transition-all flex items-center justify-center gap-1.5 hover:scale-102"
                    >
                      <Github size={14} />
                      <span>Code Repository</span>
                    </a>

                    {/* Live Demo Link */}
                    {project.liveUrl !== "#" ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-2.5 rounded-lg font-mono text-xs uppercase tracking-wider text-black bg-brand-blue hover:shadow-[0_0_20px_rgba(0,192,255,0.4)] hover:bg-sky-400 font-bold transition-all flex items-center justify-center gap-1.5 hover:scale-102"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={14} />
                      </a>
                    ) : (
                      <span className="px-5 py-2.5 rounded-lg font-mono text-xs uppercase tracking-wider text-zinc-500 bg-zinc-900 border border-zinc-800 flex items-center gap-1.5 cursor-not-allowed select-none">
                        <span>Portfolio Live</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
