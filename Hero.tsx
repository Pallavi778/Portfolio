/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";

export function BackgroundEffects() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate normalized position between -20 and 20 pixels
      const x = (e.clientX / window.innerWidth) * 40 - 20;
      const y = (e.clientY / window.innerHeight) * 40 - 20;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-brand-bg">
      {/* Dynamic light spot following the user's cursor */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full hidden md:block opacity-10 transition-transform duration-500 ease-out pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0, 212, 255, 0.4) 0%, rgba(139, 92, 246, 0.1) 40%, transparent 70%)",
          transform: `translate(${mousePosition.x * 2.5}px, ${mousePosition.y * 2.5}px) translate(-50%, -50%)`,
          left: "50%",
          top: "40%",
        }}
      />

      {/* Grid Overlay */}
      <div className="absolute inset-0 grid-overlay opacity-30" />

      {/* Radial fade to hide outer grid corners and center attention */}
      <div 
        className="absolute inset-0"
        style={{
          background: "radial-gradient(circle at 50% 50%, transparent 10%, #050816 85%)"
        }}
      />

      {/* Animated Glowing blobs */}
      <div className="absolute top-[10%] left-[10%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full blob-blue blur-[80px] md:blur-[140px] pointer-events-none" />
      <div className="absolute top-[50%] right-[5%] w-[450px] md:w-[650px] h-[450px] md:h-[650px] rounded-full blob-purple blur-[90px] md:blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[5%] left-[20%] w-[350px] md:w-[500px] h-[350px] md:h-[500px] rounded-full blob-pink blur-[80px] md:blur-[120px] pointer-events-none" />

      {/* Realistic interactive particle overlay (Subtle CSS-based moving dots to save CPU) */}
      <div className="relative w-full h-full">
        {[...Array(25)].map((_, i) => {
          const size = Math.random() * 3 + 1; // 1px to 4px
          const delay = Math.random() * 5;
          const duration = Math.random() * 8 + 12; // 12s to 20s
          const left = Math.random() * 100;
          const top = Math.random() * 100;
          return (
            <div
              key={i}
              className="absolute rounded-full bg-brand-blue/30 blur-[0.5px]"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${left}%`,
                top: `${top}%`,
                animation: `floatUpAndDown ${duration}s infinite ease-in-out ${delay}s`,
                opacity: Math.random() * 0.4 + 0.1,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
