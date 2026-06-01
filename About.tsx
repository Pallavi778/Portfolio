/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Code, Terminal } from "lucide-react";

interface NavItem {
  label: string;
  id: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "DSA", id: "dsa" },
  { label: "Education", id: "education" },
  { label: "Experience", id: "experience" },
  { label: "Resume", id: "resume" },
  { label: "Contact", id: "contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Monitor Scroll for Glass background style
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Monitor Active section on viewport scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px", // Focus center content of viewport
        threshold: 0,
      }
    );

    NAV_ITEMS.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8 py-4 ${
          scrolled ? "pt-3" : "pt-6"
        }`}
      >
        <div 
          className={`max-w-6xl mx-auto rounded-full transition-all duration-300 glass-panel flex items-center justify-between px-6 md:px-8 py-3 ${
            scrolled 
              ? "bg-brand-bg/60 border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" 
              : "bg-transparent border-transparent"
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "home")}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-linear-to-tr from-brand-blue to-brand-purple flex items-center justify-center text-white font-mono font-bold leading-none shadow-[0_0_15px_rgba(0,212,255,0.4)]">
              <Code size={18} />
            </div>
            <span className="font-display font-bold tracking-wider text-white text-lg flex items-center gap-1 group-hover:text-brand-blue transition-colors">
              PALLAVI <span className="text-brand-blue text-xs font-mono select-none mt-0.5">&lt;IT/&gt;</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeId === item.id 
                    ? "text-brand-blue" 
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {activeId === item.id && (
                  <motion.span
                    layoutId="navbar-indicator"
                    className="absolute inset-0 bg-white/5 rounded-full border border-brand-blue/30"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </a>
            ))}
          </nav>

          {/* Call To Action button on Desktop */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "contact")}
              className="relative group overflow-hidden px-5 py-2.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase border border-brand-blue/40 text-brand-blue hover:text-white transition-all uppercase"
            >
              <span className="absolute inset-0 w-full h-full bg-linear-to-r from-brand-blue via-brand-purple to-brand-pink translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out -z-10" />
              HIRE ME
            </a>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-400 hover:text-white focus:outline-hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-24 mx-4 p-6 rounded-2xl glass-panel bg-brand-bg/95 border-white/10 z-40 lg:hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
          >
            <div className="flex flex-col gap-4">
              {NAV_ITEMS.map((item, index) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`py-3 px-4 rounded-xl text-base font-medium transition-all ${
                    activeId === item.id
                      ? "bg-brand-blue/10 text-brand-blue border-l-4 border-brand-blue"
                      : "text-zinc-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
              <div className="border-t border-white/10 pt-4 mt-2">
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, "contact")}
                  className="w-full block text-center py-4 rounded-xl font-mono font-bold uppercase tracking-wider text-sm bg-linear-to-r from-brand-blue to-brand-purple text-white shadow-lg"
                >
                  Hire Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
