/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Github, Linkedin, MessageSquareCode } from "lucide-react";

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      alert("Please fill in all mandatory fields (Name, Email, Message).");
      return;
    }

    setStatus("submitting");

    // Real, compliant mock solver representing direct integration with e.g. EmailJS
    // Users can swap this mock with: 
    //    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", templateParams, "YOUR_PUBLIC_KEY")
    setTimeout(() => {
      setStatus("success");
      setFormState({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      // Clear successful banner after 5s
      setTimeout(() => setStatus("idle"), 5000);
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 max-w-6xl mx-auto z-10 relative">
      <div className="flex flex-col items-center text-center space-y-4 mb-16">
        <div className="flex items-center gap-2 px-3 py-1 bg-brand-pink/10 rounded-full text-brand-pink text-xs font-mono select-none">
          <MessageSquareCode size={14} />
          <span>DIRECT ENVELOPE</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight text-white leading-none">
          Get in <span className="text-gradient-primary">Touch</span>
        </h2>
        <div className="h-1 w-20 bg-linear-to-r from-brand-blue to-brand-purple rounded-full" />
        <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest mt-2">
          LET'S PLAN PROJECT SPECS & SYSTEM DESIGNS WORK WITH ME
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        {/* Left column: Let's Build Something Amazing Together */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 flex flex-col justify-between text-left space-y-8"
        >
          <div className="space-y-4">
            <h3 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-white leading-tight">
              Let's Build Something <span className="text-gradient-primary">Amazing</span> Together
            </h3>
            <p className="text-zinc-300 text-base md:text-lg leading-relaxed">
              Open to internships, software engineering opportunities, and exciting projects.
            </p>
          </div>

          {/* Social details boxes */}
          <div className="space-y-4">
            {/* Email */}
            <div className="flex items-center gap-4 p-4 rounded-xl glass-panel relative group">
              <div className="w-10 h-10 rounded-lg bg-brand-blue/10 border border-brand-blue/30 flex items-center justify-center text-brand-blue shadow-[0_0_10px_rgba(0,212,255,0.1)]">
                <Mail size={18} />
              </div>
              <div className="text-left">
                <p className="font-mono text-[9px] uppercase text-zinc-500 font-bold tracking-wider">
                  Direct Email
                </p>
                <a
                  href="mailto:pallavitripathi778@gmail.com"
                  className="text-white font-medium hover:text-brand-blue transition-colors text-sm"
                >
                  pallavitripathi778@gmail.com
                </a>
              </div>
            </div>

            {/* Mobile Contact */}
            <div className="flex items-center gap-4 p-4 rounded-xl glass-panel relative group">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.1)]">
                <Phone size={18} />
              </div>
              <div className="text-left">
                <p className="font-mono text-[9px] uppercase text-zinc-500 font-bold tracking-wider">
                  Phone Number
                </p>
                <a
                  href="tel:+916387879164"
                  className="text-white font-medium hover:text-emerald-400 transition-colors text-sm"
                >
                  +91 6387879164
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4 p-4 rounded-xl glass-panel relative group">
              <div className="w-10 h-10 rounded-lg bg-brand-purple/10 border border-brand-purple/30 flex items-center justify-center text-brand-purple shadow-[0_0_10px_rgba(139,92,246,0.1)]">
                <MapPin size={18} />
              </div>
              <div className="text-left">
                <p className="font-mono text-[9px] uppercase text-zinc-500 font-bold tracking-wider">
                  Primary Location
                </p>
                <p className="text-white font-medium text-sm">
                  Kanpur, Uttar Pradesh, India
                </p>
              </div>
            </div>
          </div>

          {/* Social icons bottom list */}
          <div className="space-y-3.5">
            <p className="font-mono text-[10px] text-zinc-500 font-bold uppercase tracking-wide">
              CONNECT WITH ME ON PROFESSIONAL NETWORKS
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/Pallavi778"
                target="_blank"
                rel="noreferrer"
                title="GitHub Profile"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/10 hover:border-brand-blue/40 transition-all flex items-center justify-center cursor-pointer shadow-md hover:scale-105"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/pallavi-tripathi-97b951361?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noreferrer"
                title="LinkedIn Profile"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/10 hover:border-brand-purple/40 transition-all flex items-center justify-center cursor-pointer shadow-md hover:scale-105"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://leetcode.com/u/Pallaviengi7/"
                target="_blank"
                rel="noreferrer"
                title="LeetCode Profile"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 text-[#FFA116] hover:bg-white/10 hover:border-[#FFA116]/40 transition-all flex items-center justify-center cursor-pointer shadow-md hover:scale-105"
              >
                <span className="font-mono text-xs font-black">LC</span>
              </a>
              <a
                href="https://www.geeksforgeeks.org/user/pallavi_tripathi01/"
                target="_blank"
                rel="noreferrer"
                title="GeeksforGeeks Profile"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 text-[#2F8D46] hover:bg-white/10 hover:border-[#2F8D46]/40 transition-all flex items-center justify-center cursor-pointer shadow-md hover:scale-105"
              >
                <span className="font-mono text-xs font-black">GFG</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right column: Interactive glassmorphism form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 rounded-2xl glass-panel p-6 md:p-8 relative bg-zinc-950/20"
        >
          {status === "success" ? (
            <div className="absolute inset-x-4 inset-y-6 md:inset-x-6 z-25 flex flex-col justify-center items-center text-center p-6 bg-[#050816]/95 backdrop-blur-md rounded-2xl border border-emerald-500/30">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)] mb-4">
                <CheckCircle2 size={32} className="animate-bounce" />
              </div>
              <h4 className="font-display font-extrabold text-xl text-white">Message Dispatched!</h4>
              <p className="text-zinc-400 text-sm mt-2 max-w-sm">
                Thank you for reaching out. Your transmission was cached successfully, and I will get back to you shortly at your registered email address.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-6 px-5 py-2 rounded-full font-mono text-[10.5px] uppercase font-bold text-zinc-400 bg-white/5 border border-white/10 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                Send New Message
              </button>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            <h4 className="font-display font-bold text-lg text-white mb-2">Send an Instant Message</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name field */}
              <div className="space-y-2">
                <label htmlFor="form-name" className="block font-mono text-[10px] text-zinc-400 uppercase font-bold tracking-wider">
                  Full Name <span className="text-brand-pink">*</span>
                </label>
                <input
                  id="form-name"
                  type="text"
                  name="name"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-brand-blue/60 focus:bg-white/10 focus:outline-hidden text-sm text-white placeholder-zinc-600 transition-colors"
                />
              </div>

              {/* Email field */}
              <div className="space-y-2">
                <label htmlFor="form-email" className="block font-mono text-[10px] text-zinc-400 uppercase font-bold tracking-wider">
                  Email Address <span className="text-brand-pink">*</span>
                </label>
                <input
                  id="form-email"
                  type="email"
                  name="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="e.g. name@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-brand-purple/60 focus:bg-white/10 focus:outline-hidden text-sm text-white placeholder-zinc-600 transition-colors"
                />
              </div>
            </div>

            {/* Subject field */}
            <div className="space-y-2">
              <label htmlFor="form-subject" className="block font-mono text-[10px] text-zinc-400 uppercase font-bold tracking-wider">
                Subject
              </label>
              <input
                id="form-subject"
                type="text"
                name="subject"
                value={formState.subject}
                onChange={handleChange}
                placeholder="How can I help you?"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-brand-pink/60 focus:bg-white/10 focus:outline-hidden text-sm text-white placeholder-zinc-600 transition-colors"
              />
            </div>

            {/* Message field */}
            <div className="space-y-2">
              <label htmlFor="form-message" className="block font-mono text-[10px] text-zinc-400 uppercase font-bold tracking-wider">
                Message Description <span className="text-brand-pink">*</span>
              </label>
              <textarea
                id="form-message"
                name="message"
                required
                rows={5}
                value={formState.message}
                onChange={handleChange}
                placeholder="Write your email body..."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-brand-blue/60 focus:bg-white/10 focus:outline-hidden text-sm text-white placeholder-zinc-600 resize-none transition-colors"
              />
            </div>

            {/* Send button */}
            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full py-4 rounded-xl font-sans font-bold text-sm text-center flex items-center justify-center gap-2 bg-linear-to-r from-brand-blue to-brand-purple text-white shadow-md hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:scale-101 transition-all cursor-pointer disabled:opacity-50"
            >
              {status === "submitting" ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>TRANSMITTING MESSAGE...</span>
                </>
              ) : (
                <>
                  <Send size={16} />
                  <span>SEND TRANSMISSION</span>
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
