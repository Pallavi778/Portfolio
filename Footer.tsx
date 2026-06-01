/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { FileText, Download, Eye, CheckCircle2, CloudDownload, Sparkles } from "lucide-react";

export function Resume() {
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }, 2000);
  };

  return (
    <section id="resume" className="py-24 px-4 md:px-8 max-w-6xl mx-auto z-10 relative">
      <div className="flex flex-col items-center text-center space-y-4 mb-16">
        <div className="flex items-center gap-2 px-3 py-1 bg-brand-purple/10 rounded-full text-brand-purple text-xs font-mono select-none">
          <FileText size={14} />
          <span>PORTFOLIO CREDENTIALS</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight text-white leading-none">
          My <span className="text-gradient-primary">Resume</span>
        </h2>
        <div className="h-1 w-20 bg-linear-to-r from-brand-blue to-brand-purple rounded-full" />
        <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest mt-2">
          CURRICULUM VITAE & TECHNICAL BLUEPRINT
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Resume action metrics */}
        <div className="lg:col-span-5 flex flex-col text-left space-y-6">
          <div className="space-y-3">
            <span className="font-mono text-xs text-brand-blue font-bold uppercase tracking-wider">
              RECRUITMENT READY
            </span>
            <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white leading-tight">
              Looking for a Capable, Resourceful Developer?
            </h3>
          </div>

          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            My resume lists my detailed academic marks, previous software engineering internship highlights, university project accolades, and extensive algorithmic problems coverage. 
          </p>

          <div className="space-y-3.5 pt-2">
            <div className="flex items-center gap-3 text-zinc-300 text-sm">
              <CheckCircle2 size={18} className="text-brand-blue shrink-0" />
              <span>B.Tech in Information Technology (Expected 2027)</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-300 text-sm">
              <CheckCircle2 size={18} className="text-brand-blue shrink-0" />
              <span>Full Stack developer (React, Node.js, Express, MongoDB)</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-300 text-sm">
              <CheckCircle2 size={18} className="text-brand-blue shrink-0" />
              <span>300+ Leetcode/GFG solved Data Structures & Algorithms</span>
            </div>
          </div>

          {/* Download CTA Panel */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={handleDownload}
              disabled={downloading}
              className={`flex-1 px-6 py-4 rounded-xl font-sans font-bold text-sm text-center flex items-center justify-center gap-2.5 transition-all shadow-md group ${
                copied
                  ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                  : "bg-linear-to-r from-brand-blue to-brand-purple text-white hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:scale-102 cursor-pointer"
              }`}
            >
              {downloading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Preparing PDF...</span>
                </>
              ) : copied ? (
                <>
                  <CheckCircle2 size={18} />
                  <span>Downloaded Successfully!</span>
                </>
              ) : (
                <>
                  <CloudDownload size={18} className="group-hover:-translate-y-0.5 transition-transform" />
                  <span>Download Resume</span>
                </>
              )}
            </button>

            <a
              href="#resume-preview"
              className="px-6 py-4 rounded-xl font-sans font-semibold text-sm text-center text-zinc-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              <Eye size={18} />
              <span>View Resume</span>
            </a>
          </div>
        </div>

        {/* Right column: Beautiful animated miniature resume document preview */}
        <div id="resume-preview" className="lg:col-span-7 relative flex items-center justify-center">
          {/* Glowing backdrops */}
          <div className="absolute w-[80%] h-[80%] bg-brand-purple/15 rounded-full blur-[80px] pointer-events-none" />

          {/* Miniature interactive preview document */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full max-w-[420px] aspect-[1/1.4] bg-[#0d1326] border border-white/15 rounded-2xl p-6 md:p-8 shadow-[0_30px_60px_rgba(0,0,0,0.8)] relative text-left overflow-hidden group hover:border-brand-blue/40 transition-colors"
          >
            {/* Header section overlay */}
            <div className="flex justify-between items-start mb-6 pb-4 border-b border-white/5">
              <div>
                <h4 className="font-display font-extrabold text-lg text-white">Pallavi Tripathi</h4>
                <p className="font-mono text-[9px] text-brand-blue uppercase tracking-wider font-semibold">
                  Information Technology Student
                </p>
              </div>
              <Sparkles size={16} className="text-brand-pink select-none animate-pulse" />
            </div>

            {/* Document body columns mock */}
            <div className="space-y-4">
              {/* Box 1: Academics */}
              <div className="space-y-1.5">
                <span className="font-mono text-[8px] text-zinc-500 uppercase font-bold tracking-widest block border-b border-white/5 pb-0.5">
                  EDUCATION & STUDIES
                </span>
                <div className="flex justify-between items-start text-[10px]">
                  <div>
                    <h5 className="font-bold text-zinc-200">B.Tech in Information Technology</h5>
                    <p className="text-zinc-500 text-[8.5px] leading-snug">Dr. Ambedkar Institute of Technology for Divyangjan, Kanpur</p>
                  </div>
                  <span className="font-mono text-brand-blue font-medium text-[8px] shrink-0 font-bold">CGPA 8.41 (2023-Present)</span>
                </div>
              </div>

              {/* Box 2: Core Experience */}
              <div className="space-y-1.5">
                <span className="font-mono text-[8px] text-zinc-500 uppercase font-bold tracking-widest block border-b border-white/5 pb-0.5">
                  PROFESSIONAL HIGHLIGHTS
                </span>
                <div className="text-[10px] space-y-1">
                  <div className="flex justify-between font-bold text-zinc-200">
                    <span>Intern – Virtual Labs (National Project)</span>
                    <span className="font-mono text-[8px] text-zinc-500">Jan 2024 – Apr 2024</span>
                  </div>
                  <p className="text-[9px] text-brand-purple font-medium">IIT Kanpur</p>
                  <p className="text-zinc-400 text-[9px] leading-relaxed">
                    Developed an interactive aspirin synthesis simulation for the National Virtual Labs initiative under MHRD.
                  </p>
                </div>
              </div>

              {/* Box 3: Academic/Personal Projects */}
              <div className="space-y-1.5">
                <span className="font-mono text-[8px] text-zinc-500 uppercase font-bold tracking-widest block border-b border-white/5 pb-0.5">
                  SELECTED PROJECTS (HTML5, REACT & WEB)
                </span>
                <div className="text-[10px] space-y-1.5">
                  <div>
                    <h6 className="font-bold text-zinc-300">Virtual Lab – Aspirin Synthesis Simulation</h6>
                    <p className="text-zinc-400 text-[9px] leading-relaxed">
                      Built a web-based simulation replicating aspirin synthesis with step-by-step animations.
                    </p>
                  </div>
                  <div>
                    <h6 className="font-bold text-zinc-300">Task Tracker App</h6>
                    <p className="text-zinc-400 text-[9px] leading-relaxed">
                      Created a responsive task tracker frontend using React.js, HTML, CSS, and JavaScript.
                    </p>
                  </div>
                  <div>
                    <h6 className="font-bold text-zinc-300">Parkinson’s Disease Diagnosis</h6>
                    <p className="text-zinc-400 text-[9px] leading-relaxed">
                      Applied SVM and Random Forest on UCI dataset to predict Parkinson's disease with high accuracy.
                    </p>
                  </div>
                </div>
              </div>

              {/* Box 4: Capabilities */}
              <div className="space-y-1.5">
                <span className="font-mono text-[8px] text-zinc-500 uppercase font-bold tracking-widest block border-b border-white/5 pb-0.5">
                  TECHNICAL SKILL MATRIX
                </span>
                <div className="flex flex-wrap gap-1">
                  {["C++", "JavaScript", "HTML", "CSS", "React.js", "Node.js", "Git", "GitHub", "VS Code"].map((pill) => (
                    <span
                      key={pill}
                      className="px-1.5 py-0.5 text-[7px] font-mono rounded bg-white/5 text-zinc-300 border border-white/10"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom credential stamp */}
            <div className="absolute bottom-3 left-6 right-6 border-t border-white/5 pt-2.5 flex items-center justify-between text-[8px] font-mono text-zinc-500">
              <span>DOCUMENT REF #4835-A8D5-9F93</span>
              <span>SIGNED BY PALLAVI TRIPATHI</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
