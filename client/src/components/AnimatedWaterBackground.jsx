import React from 'react';

export default function AnimatedWaterBackground({ intensity = 'normal' }) {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 select-none">
      {/* Deep Aqua & Cyan Ambient Radial Glows */}
      <div className="absolute -top-32 left-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] transform -translate-x-1/2" />
      <div className="absolute top-1/3 -right-32 w-[550px] h-[550px] bg-sky-600/10 rounded-full blur-[140px]" />
      <div className="absolute bottom-0 left-1/3 w-[700px] h-[450px] bg-teal-500/10 rounded-full blur-[130px]" />

      {/* Subtle Flowing Water Wave Silhouettes at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48 opacity-25 overflow-hidden">
        <svg 
          className="absolute bottom-0 w-[200%] h-36 animate-wave-slow text-cyan-900/30 fill-current" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          <path d="M0,0 C150,90 350,-40 500,50 C650,140 900,10 1200,40 L1200,120 L0,120 Z"></path>
        </svg>

        <svg 
          className="absolute bottom-0 w-[200%] h-28 animate-wave-fast text-sky-800/20 fill-current" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          <path d="M0,30 C200,100 400,-10 600,60 C800,130 1000,20 1200,70 L1200,120 L0,120 Z"></path>
        </svg>
      </div>

      {/* Delicate floating micro-particles simulating water droplets */}
      <div className="absolute top-20 left-[15%] w-2 h-2 rounded-full bg-cyan-400/30 blur-[0.5px] animate-pulse" />
      <div className="absolute top-48 right-[20%] w-3 h-3 rounded-full bg-sky-400/25 blur-[0.5px] animate-ping duration-1000" />
      <div className="absolute top-[65%] left-[8%] w-1.5 h-1.5 rounded-full bg-teal-300/40 blur-[0.5px] animate-pulse" />
    </div>
  );
}
