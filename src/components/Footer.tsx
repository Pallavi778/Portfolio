/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Github, Linkedin, Twitter, Mail, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-brand-sec/80 border-t border-white/5 py-12 px-4 md:px-8 mt-24 z-10">
      {/* Scroll to Top button float */}
      <button
        onClick={scrollTop}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-linear-to-tr from-brand-blue to-brand-purple text-white shadow-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform hover:shadow-[0_0_15px_rgba(0,212,255,0.4)] group"
        aria-label="Scroll to top"
      >
        <ArrowUp size={18} className="group-hover:-translate-y-1 transition-transform" />
      </button>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo and brief brand info */}
        <div className="text-center md:text-left">
          <div className="font-display font-black text-xl tracking-wider text-white">
            PALLAVI TRIPATHI <span className="text-brand-blue text-xs font-mono">&lt;CS/&gt;</span>
          </div>
          <p className="text-zinc-500 font-sans text-xs mt-1.5 max-w-xs">
            Final-Year Computer Science and Engineering student focused on building optimized, recruiter-ready software architectures.
          </p>
        </div>

        {/* Dynamic navigation mirrors */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium font-mono text-zinc-400">
          <a href="#about" className="hover:text-brand-blue transition-colors">ABOUT</a>
          <a href="#skills" className="hover:text-brand-blue transition-colors">SKILLS</a>
          <a href="#projects" className="hover:text-brand-blue transition-colors">PROJECTS</a>
          <a href="#dsa" className="hover:text-brand-blue transition-colors">DSA</a>
          <a href="#contact" className="hover:text-brand-blue transition-colors">CONTACT</a>
        </div>

        {/* Social channels bottom links */}
        <div className="flex gap-4">
          <a
            href="https://github.com/Pallavi778"
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:border-brand-blue/30 transition-colors cursor-pointer"
            aria-label="Github profile link"
          >
            <Github size={15} />
          </a>
          <a
            href="https://www.linkedin.com/in/pallavi-tripathi-97b951361?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:border-brand-purple/30 transition-colors cursor-pointer"
            aria-label="LinkedIn profile link"
          >
            <Linkedin size={15} />
          </a>
          <a
            href="mailto:pallavitripathi778@gmail.com"
            className="w-9 h-9 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:border-brand-blue/30 transition-colors cursor-pointer"
            aria-label="Email link"
          >
            <Mail size={15} />
          </a>
        </div>
      </div>

      {/* Trademark bottom stamp */}
      <div className="max-w-6xl mx-auto border-t border-white/5 pt-6 mt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-zinc-500 gap-3">
        <span>© {new Date().getFullYear()} PALLAVI TRIPATHI. ALL RIGHTS RESERVED.</span>
        <span>DESIGNED TO INSPIRE RECRUITERS & CLIENTS</span>
      </div>
    </footer>
  );
}
