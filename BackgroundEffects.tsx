@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@600;700;800;900&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Poppins", "Inter", sans-serif;
  
  --color-brand-bg: #050816;
  --color-brand-sec: #0A1228;
  --color-brand-blue: #00D4FF;
  --color-brand-purple: #8B5CF6;
  --color-brand-pink: #EC4899;
  --color-brand-amber: #F59E0B;
}

/* Base resets & animations */
@layer base {
  html {
    scroll-behavior: smooth;
    background-color: #050816;
    color: #FFFFFF;
    font-family: var(--font-sans);
  }
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #050816;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #00D4FF 0%, #8B5CF6 100%);
  border-radius: 9999px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(180deg, #00D4FF 20%, #EC4899 100%);
}

/* Glassmorphic card custom utilities */
.glass-panel {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.glass-panel-hover {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.glass-panel-hover:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(0, 212, 255, 0.4);
  box-shadow: 0 10px 40px -10px rgba(0, 212, 255, 0.15);
  transform: translateY(-4px);
}

/* Glowing text */
.glow-text-blue {
  text-shadow: 0 0 15px rgba(0, 212, 255, 0.5);
}

.glow-text-purple {
  text-shadow: 0 0 15px rgba(139, 92, 246, 0.5);
}

/* Subtle futuristic background components */
.grid-overlay {
  background-size: 40px 40px;
  background-image: linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
}

/* Custom linear text gradient */
.text-gradient-primary {
  background: linear-gradient(135deg, #00D4FF 0%, #8B5CF6 50%, #EC4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.text-gradient-secondary {
  background: linear-gradient(45deg, #F59E0B 0%, #EC4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Soft Neon Floating Blobs */
@keyframes pulseGlow {
  0%, 100% {
    transform: scale(1) translate(0px, 0px);
    opacity: 0.15;
  }
  33% {
    transform: scale(1.15) translate(30px, -20px);
    opacity: 0.25;
  }
  66% {
    transform: scale(0.9) translate(-15px, 40px);
    opacity: 0.18;
  }
}

.blob-blue {
  background: radial-gradient(circle, rgba(0, 212, 255, 0.4) 0%, rgba(5, 8, 22, 0) 70%);
  animation: pulseGlow 15s infinite ease-in-out;
}

.blob-purple {
  background: radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, rgba(5, 8, 22, 0) 70%);
  animation: pulseGlow 18s infinite ease-in-out 2s;
}

.blob-pink {
  background: radial-gradient(circle, rgba(236, 72, 153, 0.4) 0%, rgba(5, 8, 22, 0) 70%);
  animation: pulseGlow 22s infinite ease-in-out 4s;
}

/* Float animation for technology bubbles */
@keyframes floatUpAndDown {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-12px);
  }
}

.float-slow {
  animation: floatUpAndDown 6s infinite ease-in-out;
}

.float-medium {
  animation: floatUpAndDown 4s infinite ease-in-out;
}

.float-fast {
  animation: floatUpAndDown 3s infinite ease-in-out;
}
