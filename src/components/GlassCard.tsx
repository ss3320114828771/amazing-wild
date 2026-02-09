import React, { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'emerald' | 'blue' | 'purple' | 'amber';
}

const GlassCard = ({ children, className = "", glowColor = "emerald" }: GlassCardProps) => {
  // Map colors to Tailwind glow classes
  const glowStyles = {
    emerald: "group-hover:shadow-[0_0_50px_-12px_rgba(16,185,129,0.5)] border-emerald-500/20",
    blue: "group-hover:shadow-[0_0_50px_-12px_rgba(59,130,246,0.5)] border-blue-500/20",
    purple: "group-hover:shadow-[0_0_50px_-12px_rgba(168,85,247,0.5)] border-purple-500/20",
    amber: "group-hover:shadow-[0_0_50px_-12px_rgba(245,158,11,0.5)] border-amber-500/20",
  };

  return (
    <div className={`group relative transition-all duration-500 ${className}`}>
      {/* 3D "Depth" Layer - A slight offset background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-[2.5rem] blur-sm translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />

      {/* Main Glass Body */}
      <div className={`
        relative h-full w-full
        bg-white/5 backdrop-blur-2xl
        border border-white/10
        rounded-[2.5rem]
        p-8
        overflow-hidden
        transition-all duration-500
        group-hover:-translate-y-2
        group-hover:bg-white/10
        ${glowStyles[glowColor]}
      `}>
        
        {/* Animated Gradient Shine Effect */}
        <div className="absolute -inset-full top-0 block w-1/2 h-full z-10 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-25deg] group-hover:animate-[shine_1.5s_ease-in-out]" />

        {/* Inner Content */}
        <div className="relative z-20">
          {children}
        </div>

        {/* Subtle Bottom Glow Ring */}
        <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-${glowColor}-500/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700`} />
      </div>
    </div>
  );
};

export default GlassCard;