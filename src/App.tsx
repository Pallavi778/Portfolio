/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BackgroundEffects } from "./components/BackgroundEffects";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { CodingProfiles } from "./components/CodingProfiles";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Resume } from "./components/Resume";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-brand-bg text-white overflow-x-hidden antialiased select-none">
      {/* Immersive background glowing particles and grids */}
      <BackgroundEffects />

      {/* Floating high-fidelity menu bar */}
      <Navbar />

      <main className="relative z-10 space-y-12 md:space-y-16">
        {/* Section 1: Hero Section displaying primary bio, resume/projects triggers and floating stack cards */}
        <Hero />

        {/* Section 2: Biography profile detailing academics, statistics, and animated counters */}
        <About />

        {/* Section 3: Technical Skills matrix classified into languages, frontend, backend, database, and tools */}
        <Skills />

        {/* Section 4: Alternating left-right premium Showcase Projects displaying simulated mockups and problem statements */}
        <Projects />

        {/* Section 5: Algorithmic competency profiles statistics and verified coding achievement cards */}
        <CodingProfiles />

        {/* Section 6: Timeline format Academic Education background and core coursework focus */}
        <Education />

        {/* Section 7: Career history milestones, leadership roles, and research timelines at IIT Kanpur */}
        <Experience />

        {/* Section 8: Highly visible interactive simulated CV document preview with double CTA layout */}
        <Resume />

        {/* Section 9: Glassmorphism contact envelope submission form with direct dial and professional links */}
        <Contact />
      </main>

      {/* Section 10: Footnote footer copyright, quick route mirrors, and verified social redirection lines */}
      <Footer />
    </div>
  );
}
